# Candidate Tracker

A full-stack web application for recruiters to manage job candidates. Built for **Bekerdja.id - WhatsApp AI Recruiter** technical assessment.

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)

---

## 📋 Features

### ✅ Must Have (Core Requirements)

| Feature | Description |
| ------- | ----------- |
| **View Candidates** | Display all candidates with name, phone number, position, and status |
| **Add Candidate** | Create new candidates using an input form with validation |
| **Edit Status** | Update candidate status: New → Contacted → Interested → Rejected |
| **Search & Filter** | Search by name, phone, or position; filter by status category |

### ⭐ Bonus Features (Extra Credit)

| Feature | Description |
| ------- | ----------- |
| **Delete Candidate** | Remove candidates from the database with confirmation |
| **Statistics Dashboard** | Real-time stats showing counts for each status category |
| **Responsive Design** | Fully responsive UI that works on desktop, tablet, and mobile |
| **Dark/Light Theme** | Toggle between dark and light mode (remembers your preference) |

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| ----- | ---------- | ------- |
| **Frontend** | React 18 + Vite | Modern UI with fast development |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Backend** | Node.js + Express | RESTful API server |
| **Database** | SQLite (sql.js) | Lightweight, file-based database |

---

## 🚀 Step-by-Step: How to Run the Application

### Prerequisites

Before you begin, make sure you have:

- ✅ **Node.js 18+** installed ([Download here](https://nodejs.org/))
- ✅ **npm** package manager (comes with Node.js)

You can verify your installation by running:

```powershell
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
```

---

### Step 1: Clone or Download the Repository

If using Git:

```powershell
git clone <repository-url>
cd "fullstack - test Bekerdja"
```

Or download the ZIP file and extract it to your desired location.

---

### Step 2: Install Backend Dependencies

Open a terminal/command prompt and navigate to the backend folder:

```powershell
cd backend
npm install
```

**What this does:** Downloads and installs all required packages (Express, SQLite, CORS) listed in `package.json`.

**Expected output:** You should see "added X packages" message.

---

### Step 3: Start the Backend Server

While still in the `backend` folder, run:

```powershell
npm start
```

**What this does:** Starts the Express API server on port 3001.

**Expected output:**

```text
Database initialized successfully
🚀 Server running on http://localhost:3001
📊 API endpoints available:
   GET    /api/candidates      - List candidates
   GET    /api/stats           - Get statistics
   POST   /api/candidates      - Add candidate
   PUT    /api/candidates/:id  - Update candidate
   DELETE /api/candidates/:id  - Delete candidate
```

> ⚠️ **Keep this terminal window open!** The backend server needs to stay running.

---

### Step 4: Open a NEW Terminal for Frontend

Open a **new terminal window** (don't close the backend one!) and navigate to the frontend folder:

```powershell
cd frontend
npm install
```

**What this does:** Downloads React, Vite, Tailwind CSS, and other frontend dependencies.

**Expected output:** You should see "added X packages" message.

---

### Step 5: Start the Frontend Development Server

While still in the `frontend` folder, run:

```powershell
npm run dev
```

**What this does:** Starts the Vite development server with hot-reload.

**Expected output:**

```text
VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### Step 6: Open the Application in Your Browser

Open your web browser and navigate to:

### 🌐 **<http://localhost:5173>**

You should see the Candidate Tracker application with:

- 📊 Statistics bar at the top
- 🔍 Search box and filter buttons
- ➕ "Add Candidate" button
- 📋 List of candidates (empty on first run)

---

## 📁 Project Structure

```text
fullstack - test Bekerdja/
│
├── 📄 README.md                 # This documentation file
│
├── 📂 backend/                  # Backend API Server
│   ├── package.json             # Node.js dependencies
│   ├── server.js                # Express server with API routes
│   └── database.sqlite          # SQLite database (auto-created)
│
└── 📂 frontend/                 # React Frontend Application
    ├── package.json             # React dependencies
    ├── vite.config.js           # Vite bundler configuration
    ├── tailwind.config.js       # Tailwind CSS configuration
    ├── postcss.config.js        # PostCSS configuration
    ├── index.html               # HTML entry point
    │
    └── 📂 src/                  # Source code
        ├── main.jsx             # React entry point
        ├── App.jsx              # Main application component
        ├── index.css            # Global styles + Tailwind
        │
        ├── 📂 components/       # Reusable UI components
        │   ├── CandidateList.jsx    # Displays list of candidates
        │   ├── CandidateForm.jsx    # Form to add new candidates
        │   ├── SearchFilter.jsx     # Search box and filter buttons
        │   └── StatsBar.jsx         # Statistics dashboard
        │
        └── 📂 services/         # API communication
            └── api.js           # Functions to call backend API
```

---

## 🔌 API Reference

### Endpoints

| Method | Endpoint | Description | Request Body |
| ------ | -------- | ----------- | ------------ |
| `GET` | `/api/candidates` | Get all candidates | Query: `?search=` `?status=` |
| `GET` | `/api/stats` | Get statistics | - |
| `POST` | `/api/candidates` | Create candidate | `{ name, phone, position, status }` |
| `PUT` | `/api/candidates/:id` | Update candidate | `{ name?, phone?, position?, status? }` |
| `DELETE` | `/api/candidates/:id` | Delete candidate | - |

### Status Values

Candidates can have one of these statuses:

- `New` - Newly added candidate
- `Contacted` - Recruiter has made contact
- `Interested` - Candidate shows interest
- `Rejected` - Candidate rejected or not suitable

---

## 📸 Application Features

### Dashboard View

- **Statistics Bar** - Shows total candidates and count per status
- **Search Box** - Real-time search across name, phone, and position
- **Status Filters** - Click to filter by status category
- **Add Button** - Opens form to add new candidate

### Candidate Cards

- **Avatar** - Shows first letter of candidate name
- **Details** - Name, position, and phone number
- **Status Dropdown** - Quick status change
- **Delete Button** - Remove candidate with confirmation
- **Timestamp** - Shows when candidate was added

---

## 🛠️ Troubleshooting

### Common Issues

| Problem | Solution |
| ------- | -------- |
| `EADDRINUSE: address already in use` | Port 3001 is busy. Close other terminals or use a different port |
| `npm install` fails | Delete `node_modules` folder and try again |
| Frontend can't connect to backend | Make sure backend is running on port 3001 |
| Page shows blank | Check browser console for errors (F12) |

### PowerShell Command Tips

On Windows PowerShell, use **semicolons** instead of `&&`:

```powershell
# ✅ Correct (PowerShell)
cd backend; npm start

# ❌ Won't work (PowerShell)
cd backend && npm start
```

---

## 📝 Technical Notes

- **Database**: SQLite file (`database.sqlite`) is automatically created on first server start
- **No Authentication**: This is a simple demo app without login/authentication
- **CORS Enabled**: Backend allows requests from any origin for development
- **Hot Reload**: Frontend automatically refreshes when you save changes

---

## 👤 Author

**Technical Assessment Submission**  
Position: Fullstack Engineer Intern  
Company: Bekerdja.id - WhatsApp AI Recruiter

---

## 📜 License & Copyright

© 2026 Bekerdja.id Technical Assessment

Built with ❤️ using React, Node.js, Express, and SQLite

This project was created as part of the Fullstack Engineer Intern technical assessment.
