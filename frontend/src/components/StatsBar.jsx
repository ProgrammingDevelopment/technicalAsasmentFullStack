function StatsBar({ stats, darkMode }) {
    const statItems = [
        {
            label: 'Total',
            value: stats.total,
            gradient: 'from-blue-500 to-cyan-400',
            bg: darkMode ? 'bg-blue-500/20' : 'bg-blue-100',
            icon: '📊'
        },
        {
            label: 'New',
            value: stats.new_count,
            gradient: 'from-emerald-500 to-teal-400',
            bg: darkMode ? 'bg-emerald-500/20' : 'bg-emerald-100',
            icon: '🆕'
        },
        {
            label: 'Contacted',
            value: stats.contacted_count,
            gradient: 'from-amber-500 to-orange-400',
            bg: darkMode ? 'bg-amber-500/20' : 'bg-amber-100',
            icon: '📞'
        },
        {
            label: 'Interested',
            value: stats.interested_count,
            gradient: 'from-purple-500 to-pink-400',
            bg: darkMode ? 'bg-purple-500/20' : 'bg-purple-100',
            icon: '⭐'
        },
        {
            label: 'Rejected',
            value: stats.rejected_count,
            gradient: 'from-red-500 to-rose-400',
            bg: darkMode ? 'bg-red-500/20' : 'bg-red-100',
            icon: '❌'
        },
    ];

    return (
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 md:mb-8">
            {statItems.map((item, index) => (
                <div
                    key={item.label}
                    className={`glass-card p-3 sm:p-4 md:p-6 ${item.bg} fade-in ${index === 0 ? 'col-span-2 xs:col-span-1' : ''
                        }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                >
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
                        <span className="text-sm sm:text-base">{item.icon}</span>
                        <p className="text-theme-muted text-xs sm:text-sm font-medium">{item.label}</p>
                    </div>
                    <p className={`text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent stat-number`}>
                        {item.value || 0}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default StatsBar;
