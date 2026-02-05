function SearchFilter({ searchQuery, setSearchQuery, statusFilter, setStatusFilter, darkMode }) {
    const statuses = ['All', 'New', 'Contacted', 'Interested', 'Rejected'];

    return (
        <div className="flex flex-col gap-3 sm:gap-4 w-full">
            {/* Search Input */}
            <div className="relative w-full">
                <svg
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-theme-muted"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                </svg>
                <input
                    type="text"
                    placeholder="Search by name, phone, or position..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-field pl-10 sm:pl-12 text-sm sm:text-base"
                />
                {searchQuery && (
                    <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        aria-label="Clear search"
                    >
                        <svg className="w-4 h-4 text-theme-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Status Filter - Scrollable on mobile */}
            <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 -mb-2 scrollbar-hide">
                {statuses.map((status) => (
                    <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${statusFilter === status
                                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                                : darkMode
                                    ? 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 hover:text-white'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                            }`}
                    >
                        {status === 'All' && '📋 '}
                        {status === 'New' && '🆕 '}
                        {status === 'Contacted' && '📞 '}
                        {status === 'Interested' && '⭐ '}
                        {status === 'Rejected' && '❌ '}
                        {status}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SearchFilter;
