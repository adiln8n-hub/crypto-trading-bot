import { TrendingUp, Activity, BarChart, Zap, ChevronRight, Info } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

// Dummy data for sparklines
const data = [
    { name: '1', value: 400 },
    { name: '2', value: 300 },
    { name: '3', value: 500 },
    { name: '4', value: 200 },
    { name: '5', value: 600 },
    { name: '6', value: 450 },
    { name: '7', value: 700 },
];

const topGainers = [
    { rank: 42, name: 'PI', fullName: 'Pi Network', price: '$0.2036', change: '+31.82%', isPositive: true },
    { rank: 38, name: 'PEPE', fullName: 'Pepe', price: '$0.00000494', change: '+29.82%', isPositive: true },
    { rank: 9, name: 'DOGE', fullName: 'Dogecoin', price: '$0.116', change: '+19.56%', isPositive: true },
    { rank: 67, name: 'MORPHO', fullName: 'Morpho', price: '$1.43', change: '+16.39%', isPositive: true },
];

export default function MarketWidgets() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Top Gainers */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="p-5 flex items-center justify-between border-b border-gray-50">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-orange-500" />
                        <h3 className="font-bold text-gray-900">Top Gainers</h3>
                    </div>
                    <button className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group">
                        See More <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </button>
                </div>
                <div className="flex-1 p-2 space-y-1">
                    {topGainers.map((coin) => (
                        <div key={coin.name} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                            <div className="flex items-center gap-4">
                                <span className="text-[10px] font-bold text-gray-400 w-4">{coin.rank}</span>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-900">{coin.name}</span>
                                    <span className="text-[10px] text-gray-500">{coin.fullName}</span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="text-sm font-bold text-gray-900">{coin.price}</span>
                                <span className={`text-[10px] font-bold ${coin.isPositive ? 'text-green-500' : 'text-red-500'}`}>{coin.change}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Total Market Cap Card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <BarChart className="w-5 h-5 text-blue-500" />
                        <h3 className="font-bold text-gray-700 text-sm">Total M.Cap</h3>
                    </div>
                    <Info className="w-4 h-4 text-gray-300" />
                </div>
                <div className="flex items-end gap-3 mb-6">
                    <div className="text-2xl font-black text-gray-900">$2.44 T</div>
                    <div className="text-xs font-bold text-green-500 pb-1 flex items-center gap-0.5">
                        <Zap className="w-3 h-3 fill-current" />
                        2.78%
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-24 opacity-20 pointer-events-none">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="#3b82f6" strokeWidth={3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-auto relative z-10">
                    <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Dominance</div>
                        <div className="text-sm font-bold text-gray-900">57.84%</div>
                        <div className="text-[10px] font-bold text-red-500">-0.37%</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">24h Volume</div>
                        <div className="text-sm font-bold text-gray-900">$177.12 B</div>
                        <div className="text-[10px] font-bold text-green-500">+20.47%</div>
                    </div>
                </div>
            </div>

            {/* Fear & Greed Card */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <Activity className="w-5 h-5 text-purple-500" />
                        <h3 className="font-bold text-gray-700 text-sm">Fear Index</h3>
                    </div>
                    <div className="bg-purple-50 text-purple-600 text-[10px] font-black px-2 py-1 rounded-md">NEW</div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center py-4 border-2 border-dashed border-gray-100 rounded-3xl mb-4 bg-gray-50/30">
                    <div className="text-4xl font-black text-blue-600 mb-1">78</div>
                    <div className="text-sm font-black text-gray-900 tracking-tight">Extreme Greed</div>
                    <div className="text-[10px] text-gray-400 font-bold mt-2">Update: 16h 23m ago</div>
                </div>

                <div className="flex items-center justify-between px-2">
                    <div className="text-center">
                        <div className="text-lg font-black text-red-500">11</div>
                        <div className="text-[9px] font-black text-gray-400 uppercase">24h ago</div>
                    </div>
                    <div className="w-px h-8 bg-gray-100"></div>
                    <div className="text-center">
                        <div className="text-lg font-black text-red-600">8</div>
                        <div className="text-[9px] font-black text-gray-400 uppercase">7d ago</div>
                    </div>
                    <div className="w-px h-8 bg-gray-100"></div>
                    <div className="text-center">
                        <div className="text-lg font-black text-orange-500">12</div>
                        <div className="text-[9px] font-black text-gray-400 uppercase">30h ago</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
