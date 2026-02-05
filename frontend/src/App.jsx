import { useState, useEffect } from 'react';
import { candidateApi } from './services/api';
import StatsBar from './components/StatsBar';
import SearchFilter from './components/SearchFilter';
import CandidateForm from './components/CandidateForm';
import CandidateList from './components/CandidateList';
import ThemeToggle from './components/ThemeToggle';

function App() {
    const [candidates, setCandidates] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [showForm, setShowForm] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        // Check localStorage or system preference
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme');
            if (saved) return saved === 'dark';
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return true;
    });

    // Apply theme to document
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [darkMode]);

    // Fetch candidates and stats
    const fetchData = async () => {
        try {
            setLoading(true);
            const [candidatesData, statsData] = await Promise.all([
                candidateApi.getAll(searchQuery, statusFilter),
                candidateApi.getStats()
            ]);
            setCandidates(candidatesData);
            setStats(statsData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [searchQuery, statusFilter]);

    // Add new candidate
    const handleAddCandidate = async (candidateData) => {
        try {
            await candidateApi.create(candidateData);
            setShowForm(false);
            fetchData();
        } catch (error) {
            console.error('Error adding candidate:', error);
        }
    };

    // Update candidate status
    const handleUpdateStatus = async (id, newStatus) => {
        try {
            await candidateApi.update(id, { status: newStatus });
            fetchData();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    // Delete candidate
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this candidate?')) {
            try {
                await candidateApi.delete(id);
                fetchData();
            } catch (error) {
                console.error('Error deleting candidate:', error);
            }
        }
    };

    const toggleTheme = () => setDarkMode(!darkMode);

    return (
        <div className="min-h-screen py-4 px-3 sm:py-6 sm:px-4 md:py-8 md:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header with Theme Toggle */}
                <header className="relative text-center mb-6 sm:mb-8 md:mb-10">
                    {/* Theme Toggle - Top Right */}
                    <div className="absolute right-0 top-0">
                        <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
                    </div>

                    <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-2 sm:mb-3 pt-10 sm:pt-0">
                        Candidate Tracker
                    </h1>
                    <p className="text-theme-muted text-sm sm:text-base md:text-lg">
                        Bekerdja.id - WhatsApp AI Recruiter
                    </p>
                </header>

                {/* Stats Bar */}
                {stats && <StatsBar stats={stats} darkMode={darkMode} />}

                {/* Search, Filter, and Add Button */}
                <div className="glass-card p-3 sm:p-4 md:p-6 mb-4 sm:mb-6">
                    <div className="flex flex-col gap-3 sm:gap-4">
                        {/* Search and Filter Row */}
                        <SearchFilter
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                            statusFilter={statusFilter}
                            setStatusFilter={setStatusFilter}
                            darkMode={darkMode}
                        />

                        {/* Add Button - Full width on mobile */}
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="btn-primary w-full sm:w-auto sm:self-end flex items-center justify-center gap-2 text-sm sm:text-base"
                        >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            {showForm ? 'Cancel' : 'Add Candidate'}
                        </button>
                    </div>
                </div>

                {/* Add Candidate Form */}
                {showForm && (
                    <CandidateForm
                        onSubmit={handleAddCandidate}
                        onCancel={() => setShowForm(false)}
                        darkMode={darkMode}
                    />
                )}

                {/* Candidate List */}
                {loading ? (
                    <div className="flex justify-center items-center py-12 sm:py-16 md:py-20">
                        <div className="spinner"></div>
                    </div>
                ) : (
                    <CandidateList
                        candidates={candidates}
                        onUpdateStatus={handleUpdateStatus}
                        onDelete={handleDelete}
                        darkMode={darkMode}
                    />
                )}

                {/* Footer */}
                <footer className="text-center mt-8 sm:mt-10 md:mt-12 py-4 border-t border-theme">
                    <p className="text-theme-muted text-xs sm:text-sm">
                        © 2026 Bekerdja.id - Technical Assessment
                    </p>
                    <p className="text-theme-muted text-xs sm:text-sm mt-1">
                        Built with ❤️ using React, Node.js, Express & SQLite
                    </p>
                </footer>
            </div>
        </div>
    );
}

export default App;
