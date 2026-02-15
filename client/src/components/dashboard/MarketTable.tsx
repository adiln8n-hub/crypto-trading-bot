import { Star, ChevronDown, Filter, LayoutGrid, List } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const data = [
    { id: 1, name: 'BTC', fullName: 'Bitcoin', price: '$70,768.20', h1: '0.30%', h24: '2.42%', d7: '1.71%', mCap: '$1.41 T', fdv: '$1.41 T', vol: '$44.51 B', spark: [400, 420, 410, 450, 440, 480, 500], isPositive: true },
    { id: 2, name: 'ETH', fullName: 'Ethereum', price: '$2,089.15', h1: '-0.31%', h24: '1.47%', d7: '0.49%', mCap: '$251.54 B', fdv: '$251.54 B', vol: '$23.97 B', spark: [300, 290, 310, 305, 320, 315, 330], isPositive: true },
    { id: 3, name: 'USDT', fullName: 'Tether', price: '$1.00', h1: '0.01%', h24: '0.02%', d7: '0.05%', mCap: '$112.45 B', fdv: '$112.45 B', vol: '$65.12 B', spark: [100, 100, 100, 100, 100, 100, 100], isPositive: false },
    { id: 4, name: 'BNB', fullName: 'BNB', price: '$612.45', h1: '0.12%', h24: '3.11%', d7: '-1.45%', mCap: '$92.12 B', fdv: '$92.12 B', vol: '$2.11 B', spark: [600, 620, 610, 640, 630, 650, 640], isPositive: true },
    { id: 5, name: 'SOL', fullName: 'Solana', price: '$145.67', h1: '1.45%', h24: '5.67%', d7: '12.45%', mCap: '$65.34 B', fdv: '$72.11 B', vol: '$4.56 B', spark: [140, 150, 145, 160, 155, 170, 180], isPositive: true },
];

export default function MarketTable() {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-200">
                    <button className="px-4 py-2 text-xs font-bold text-blue-600 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center gap-2">
                        All Crypto
                    </button>
                    <button className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-2">
                        <Star className="w-3.5 h-3.5" /> Watchlist
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-xs font-bold text-gray-600 border border-gray-100 transition-colors">
                        <Filter className="w-3.5 h-3.5" /> Customize Tab
                    </button>
                    <div className="w-px h-6 bg-gray-200 mx-1"></div>
                    <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
                        <button className="p-1.5 bg-white rounded shadow-sm text-blue-600"><List className="w-4 h-4" /></button>
                        <button className="p-1.5 text-gray-400 hover:text-gray-600"><LayoutGrid className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-gray-100 uppercase tracking-wider text-[10px] font-bold text-gray-400">
                            <th className="px-6 py-4 w-10"></th>
                            <th className="px-4 py-4 w-12">#</th>
                            <th className="px-4 py-4 min-w-[200px]">Asset</th>
                            <th className="px-4 py-4 text-right">Price</th>
                            <th className="px-4 py-4 text-right">1h %</th>
                            <th className="px-4 py-4 text-right">24h %</th>
                            <th className="px-4 py-4 text-right">7d %</th>
                            <th className="px-4 py-4 text-right">Market Cap</th>
                            <th className="px-4 py-4 text-right">Volume (24h)</th>
                            <th className="px-6 py-4 min-w-[120px] text-center">7d Chart</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {data.map((asset) => (
                            <tr key={asset.id} className="hover:bg-blue-50/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <Star className="w-4 h-4 text-gray-300 hover:text-orange-400 cursor-pointer" />
                                </td>
                                <td className="px-4 py-4 text-xs font-bold text-gray-400">{asset.id}</td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs text-blue-600 group-hover:scale-110 transition-transform">
                                            {asset.name[0]}
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-gray-900">{asset.name}</span>
                                            <span className="text-[10px] text-gray-500 font-medium">{asset.fullName}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-4 text-right text-sm font-bold text-blue-600">{asset.price}</td>
                                <td className={`px-4 py-4 text-right text-xs font-bold ${asset.h1.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>{asset.h1}</td>
                                <td className={`px-4 py-4 text-right text-xs font-bold ${asset.h24.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>{asset.h24}</td>
                                <td className={`px-4 py-4 text-right text-xs font-bold ${asset.d7.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>{asset.d7}</td>
                                <td className="px-4 py-4 text-right text-xs font-bold text-gray-700">{asset.mCap}</td>
                                <td className="px-4 py-4 text-right text-xs font-bold text-gray-700">{asset.vol}</td>
                                <td className="px-6 py-4">
                                    <div className="h-10 w-24 mx-auto">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={asset.spark.map((v, i) => ({ v, i }))}>
                                                <Line
                                                    type="monotone"
                                                    dataKey="v"
                                                    stroke={asset.isPositive ? '#10b981' : '#ef4444'}
                                                    strokeWidth={2}
                                                    dot={false}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 border-t border-gray-100 flex items-center justify-center">
                <button className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-colors flex items-center gap-2 group">
                    View All Assets <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                </button>
            </div>
        </div>
    );
}
