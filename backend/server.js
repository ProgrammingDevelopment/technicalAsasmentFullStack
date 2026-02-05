const express = require('express');
const cors = require('cors');
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const DB_PATH = path.join(__dirname, 'database.sqlite');
let db;

// Initialize database
async function initDb() {
  const SQL = await initSqlJs();

  // Load existing database or create new one
  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }

  // Create candidates table if not exists
  db.run(`
    CREATE TABLE IF NOT EXISTS candidates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      position TEXT NOT NULL,
      status TEXT DEFAULT 'New',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  saveDb();
  console.log('Database initialized successfully');
}

// Save database to file
function saveDb() {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_PATH, buffer);
}

// Helper function to run SELECT queries
function runQuery(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const results = [];
  while (stmt.step()) {
    results.push(stmt.getAsObject());
  }
  stmt.free();
  return results;
}

// Helper function to get single row
function getOne(sql, params = []) {
  const results = runQuery(sql, params);
  return results.length > 0 ? results[0] : null;
}

// ============ API ROUTES ============

// GET /api/candidates - Get all candidates with optional search/filter
app.get('/api/candidates', (req, res) => {
  try {
    const { search, status } = req.query;
    let query = 'SELECT * FROM candidates WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND (name LIKE ? OR phone LIKE ? OR position LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (status && status !== 'All') {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY id DESC';

    const candidates = runQuery(query, params);
    res.json(candidates);
  } catch (error) {
    console.error('Error fetching candidates:', error);
    res.status(500).json({ error: 'Failed to fetch candidates' });
  }
});

// GET /api/stats - Get statistics
app.get('/api/stats', (req, res) => {
  try {
    const stats = getOne(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) as new_count,
        SUM(CASE WHEN status = 'Contacted' THEN 1 ELSE 0 END) as contacted_count,
        SUM(CASE WHEN status = 'Interested' THEN 1 ELSE 0 END) as interested_count,
        SUM(CASE WHEN status = 'Rejected' THEN 1 ELSE 0 END) as rejected_count
      FROM candidates
    `);
    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// POST /api/candidates - Add new candidate
app.post('/api/candidates', (req, res) => {
  try {
    const { name, phone, position, status = 'New' } = req.body;

    if (!name || !phone || !position) {
      return res.status(400).json({ error: 'Name, phone, and position are required' });
    }

    const validStatuses = ['New', 'Contacted', 'Interested', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    db.run('INSERT INTO candidates (name, phone, position, status, created_at) VALUES (?, ?, ?, ?, datetime("now"))', [name, phone, position, status]);
    saveDb();

    const lastId = db.exec('SELECT last_insert_rowid()')[0].values[0][0];
    const newCandidate = getOne('SELECT * FROM candidates WHERE id = ?', [lastId]);
    res.status(201).json(newCandidate);
  } catch (error) {
    console.error('Error adding candidate:', error);
    res.status(500).json({ error: 'Failed to add candidate' });
  }
});

// PUT /api/candidates/:id - Update candidate (primarily status)
app.put('/api/candidates/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, position, status } = req.body;

    const existing = getOne('SELECT * FROM candidates WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    const validStatuses = ['New', 'Contacted', 'Interested', 'Rejected'];
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const updatedName = name || existing.name;
    const updatedPhone = phone || existing.phone;
    const updatedPosition = position || existing.position;
    const updatedStatus = status || existing.status;

    db.run('UPDATE candidates SET name = ?, phone = ?, position = ?, status = ? WHERE id = ?',
      [updatedName, updatedPhone, updatedPosition, updatedStatus, id]);
    saveDb();

    const updatedCandidate = getOne('SELECT * FROM candidates WHERE id = ?', [id]);
    res.json(updatedCandidate);
  } catch (error) {
    console.error('Error updating candidate:', error);
    res.status(500).json({ error: 'Failed to update candidate' });
  }
});

// DELETE /api/candidates/:id - Delete candidate
app.delete('/api/candidates/:id', (req, res) => {
  try {
    const { id } = req.params;

    const existing = getOne('SELECT * FROM candidates WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    db.run('DELETE FROM candidates WHERE id = ?', [id]);
    saveDb();

    res.json({ message: 'Candidate deleted successfully', id: parseInt(id) });
  } catch (error) {
    console.error('Error deleting candidate:', error);
    res.status(500).json({ error: 'Failed to delete candidate' });
  }
});

// Start server after database is initialized
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints available:`);
    console.log(`   GET    /api/candidates      - List candidates`);
    console.log(`   GET    /api/stats           - Get statistics`);
    console.log(`   POST   /api/candidates      - Add candidate`);
    console.log(`   PUT    /api/candidates/:id  - Update candidate`);
    console.log(`   DELETE /api/candidates/:id  - Delete candidate`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});
