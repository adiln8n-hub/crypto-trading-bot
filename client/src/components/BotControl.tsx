interface BotControlProps {
    botStatus: { isActive: boolean; isRunning: boolean };
    onToggle: () => void;
}

export default function BotControl({ botStatus, onToggle }: BotControlProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">Bot Control</h2>
                    <p className="text-sm text-gray-600 mt-1">
                        Status: {botStatus.isRunning ? (
                            <span className="text-green-600 font-medium">● Running</span>
                        ) : (
                            <span className="text-gray-500 font-medium">● Stopped</span>
                        )}
                    </p>
                </div>
                <button
                    onClick={onToggle}
                    className={`px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105 ${botStatus.isRunning
                            ? 'bg-red-500 hover:bg-red-600 text-white'
                            : 'bg-green-500 hover:bg-green-600 text-white'
                        }`}
                >
                    {botStatus.isRunning ? '⏸️ Stop Bot' : '▶️ Start Bot'}
                </button>
            </div>
        </div>
    );
}
