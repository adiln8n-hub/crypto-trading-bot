interface StatsCardsProps {
    stats: any;
}

export default function StatsCards({ stats }: StatsCardsProps) {
    if (!stats) {
        return null;
    }

    const cards = [
        {
            title: 'Total Trades',
            value: stats.totalTrades || 0,
            color: 'blue',
            icon: '📊',
        },
        {
            title: 'Total P&L',
            value: `$${(stats.totalPnL || 0).toFixed(2)}`,
            color: stats.totalPnL >= 0 ? 'green' : 'red',
            icon: stats.totalPnL >= 0 ? '📈' : '📉',
        },
        {
            title: 'Win Rate',
            value: `${(stats.winRate || 0).toFixed(1)}%`,
            color: stats.winRate >= 50 ? 'green' : 'yellow',
            icon: '🎯',
        },
        {
            title: 'Avg P&L',
            value: `$${(stats.avgPnL || 0).toFixed(2)}`,
            color: stats.avgPnL >= 0 ? 'green' : 'red',
            icon: '💰',
        },
    ];

    const colorClasses = {
        blue: 'bg-blue-50 border-blue-200',
        green: 'bg-green-50 border-green-200',
        red: 'bg-red-50 border-red-200',
        yellow: 'bg-yellow-50 border-yellow-200',
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((card, index) => (
                <div
                    key={index}
                    className={`${colorClasses[card.color as keyof typeof colorClasses]} rounded-xl border p-6 transition hover:shadow-md`}
                >
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-2xl">{card.icon}</span>
                    </div>
                    <h3 className="text-sm font-medium text-gray-600 mb-1">{card.title}</h3>
                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                </div>
            ))}
        </div>
    );
}
