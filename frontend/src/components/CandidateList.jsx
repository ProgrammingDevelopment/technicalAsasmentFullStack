function CandidateList({ candidates, onUpdateStatus, onDelete, darkMode }) {
    const statusColors = {
        New: darkMode
            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
            : 'bg-emerald-100 text-emerald-700 border-emerald-300',
        Contacted: darkMode
            ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
            : 'bg-amber-100 text-amber-700 border-amber-300',
        Interested: darkMode
            ? 'bg-purple-500/20 text-purple-400 border-purple-500/30'
            : 'bg-purple-100 text-purple-700 border-purple-300',
        Rejected: darkMode
            ? 'bg-red-500/20 text-red-400 border-red-500/30'
            : 'bg-red-100 text-red-700 border-red-300'
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (candidates.length === 0) {
        return (
            <div className="glass-card p-8 sm:p-12 text-center">
                <svg
                    className="w-12 h-12 sm:w-16 sm:h-16 mx-auto text-theme-muted mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                </svg>
                <h3 className="text-lg sm:text-xl font-semibold text-theme-secondary mb-2">No Candidates Found</h3>
                <p className="text-theme-muted text-sm sm:text-base">Add your first candidate or adjust your filters</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {candidates.map((candidate, index) => (
                <div
                    key={candidate.id}
                    className="glass-card candidate-card p-4 sm:p-5 fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                >
                    {/* Header with Avatar and Delete Button */}
                    <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                            {/* Avatar */}
                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-lg flex-shrink-0">
                                {candidate.name.charAt(0).toUpperCase()}
                            </div>
                            {/* Name and Position */}
                            <div className="min-w-0 flex-1">
                                <h3 className="text-sm sm:text-lg font-semibold text-theme-primary truncate">
                                    {candidate.name}
                                </h3>
                                <p className="text-indigo-500 text-xs sm:text-sm font-medium truncate">
                                    {candidate.position}
                                </p>
                            </div>
                        </div>
                        {/* Delete Button */}
                        <button
                            onClick={() => onDelete(candidate.id)}
                            className={`p-1.5 sm:p-2 rounded-lg transition-all duration-300 flex-shrink-0 ${darkMode
                                    ? 'text-slate-400 hover:text-red-400 hover:bg-red-500/10'
                                    : 'text-gray-400 hover:text-red-600 hover:bg-red-100'
                                }`}
                            title="Delete candidate"
                            aria-label="Delete candidate"
                        >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-2 text-theme-secondary mb-3 sm:mb-4">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-theme-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span className="text-xs sm:text-sm truncate">{candidate.phone}</span>
                    </div>

                    {/* Status Dropdown and Date */}
                    <div className="flex items-center justify-between gap-2">
                        <select
                            value={candidate.status}
                            onChange={(e) => onUpdateStatus(candidate.id, e.target.value)}
                            className={`status-badge px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium border cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 ${statusColors[candidate.status]}`}
                        >
                            <option value="New">🆕 New</option>
                            <option value="Contacted">📞 Contacted</option>
                            <option value="Interested">⭐ Interested</option>
                            <option value="Rejected">❌ Rejected</option>
                        </select>
                        <span className="text-xs text-theme-muted whitespace-nowrap">
                            {formatDate(candidate.created_at)}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default CandidateList;
