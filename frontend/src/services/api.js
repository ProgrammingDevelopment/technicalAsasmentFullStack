const API_BASE = '/api';

export const candidateApi = {
    // Get all candidates with optional filters
    async getAll(search = '', status = 'All') {
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (status && status !== 'All') params.append('status', status);

        const response = await fetch(`${API_BASE}/candidates?${params}`);
        if (!response.ok) throw new Error('Failed to fetch candidates');
        return response.json();
    },

    // Get statistics
    async getStats() {
        const response = await fetch(`${API_BASE}/stats`);
        if (!response.ok) throw new Error('Failed to fetch statistics');
        return response.json();
    },

    // Create new candidate
    async create(candidate) {
        const response = await fetch(`${API_BASE}/candidates`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(candidate)
        });
        if (!response.ok) throw new Error('Failed to create candidate');
        return response.json();
    },

    // Update candidate
    async update(id, updates) {
        const response = await fetch(`${API_BASE}/candidates/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates)
        });
        if (!response.ok) throw new Error('Failed to update candidate');
        return response.json();
    },

    // Delete candidate
    async delete(id) {
        const response = await fetch(`${API_BASE}/candidates/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete candidate');
        return response.json();
    }
};
