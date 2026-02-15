import { positionAPI } from '../api/client';

interface PositionsTableProps {
    positions: any[];
    onRefresh: () => void;
}

export default function PositionsTable({ positions, onRefresh }: PositionsTableProps) {
    const handleClosePosition = async (positionId: string) => {
        if (confirm('Are you sure you want to close this position?')) {
            try {
                await positionAPI.closePosition(positionId);
                onRefresh();
            } catch (error: any) {
                alert(error.response?.data?.message || 'Failed to close position');
            }
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Active Positions</h2>
                <p className="text-sm text-gray-600 mt-1">{positions.length} open position(s)</p>
            </div>

            {positions.length === 0 ? (
                <div className="px-6 py-12 text-center text-gray-500">
                    No active positions
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Symbol
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Side
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Entry Price
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Quantity
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Unrealized P&L
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {positions.map((position) => (
                                <tr key={position._id} className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                                        {position.symbol}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${position.side === 'long'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                            }`}>
                                            {position.side.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                                        ${position.entryPrice.toFixed(2)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                                        {position.quantity.toFixed(6)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className={position.unrealizedPnL >= 0 ? 'text-green-600' : 'text-red-600'}>
                                            <div className="font-semibold">
                                                ${position.unrealizedPnL.toFixed(2)}
                                            </div>
                                            <div className="text-xs">
                                                ({position.unrealizedPnLPercent.toFixed(2)}%)
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <button
                                            onClick={() => handleClosePosition(position._id)}
                                            className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded font-medium text-sm transition"
                                        >
                                            Close
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
