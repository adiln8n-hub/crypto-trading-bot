import { Search, Bell, Moon, User, Calculator } from 'lucide-react';

const stats = [
    { name: 'Total M.Cap', value: '$2.44 T', change: '+2.78%', isPositive: true },
    { name: 'BTC Dom', value: '57.84%', change: '-0.37%', isPositive: false },
    { name: 'Gas', value: '14 Gwei', change: 'Low', isPositive: true },
    { name: 'Fear/Greed', value: '78', change: 'Extreme Greed', isPositive: true },
];

export default function Header() {
    return (
        <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-40 flex items-center justify-between px-8">
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2">
                {stats.map((stat) => (
                    <div key={stat.name} className="flex items-center gap-2 whitespace-nowrap border-r border-gray-100 pr-4 last:border-0 h-8">
                        <span className="text-[11px] font-medium text-gray-500 uppercase tracking-tight">{stat.name}:</span>
                        <span className="text-xs font-bold text-gray-900">{stat.value}</span>
                        <span className={`text-[10px] font-bold ${stat.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                            {stat.change}
                        </span>
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <div className="relative group hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search Coin, CA, Fund..."
                        className="bg-gray-100 border-none rounded-lg pl-10 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400 transition-all"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-white px-1.5 py-0.5 rounded border border-gray-200 text-[10px] font-bold text-gray-400">/</div>
                </div>

                <div className="flex items-center gap-2 h-10 px-1 border-r border-gray-200 pr-3">
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors">
                        <Moon className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors">
                        <Calculator className="w-5 h-5" />
                    </button>
                </div>

                <button className="flex items-center gap-2 pl-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center border border-blue-200">
                        <User className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 hidden lg:block">Al Moiz</span>
                </button>
            </div>
        </header>
    );
}
