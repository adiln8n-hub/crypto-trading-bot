import { Home, TrendingUp, BarChart3, Newspaper, Settings, LogOut, Wallet } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const navItems = [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Markets', icon: TrendingUp, path: '/markets' },
    { name: 'Trades', icon: BarChart3, path: '/trades' },
    { name: 'News', icon: Newspaper, path: '/news' },
    { name: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0 z-50">
            <div className="p-6 flex items-center gap-3 border-b border-gray-100">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-white w-6 h-6" />
                </div>
                <div>
                    <h1 className="text-lg font-bold text-gray-900 leading-tight">CryptoBot</h1>
                    <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">Trading Pro</p>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto mt-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-blue-50 text-blue-600"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )
                        }
                    >
                        <item.icon className="w-5 h-5" />
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-100 bg-gray-50/50">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        <Wallet className="w-3.5 h-3.5" />
                        Account Balance
                    </div>
                    <div className="text-lg font-bold text-gray-900">$10,245.80</div>
                    <div className="text-[10px] text-green-500 font-bold flex items-center gap-1 mt-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        +2.4% (24h)
                    </div>
                </div>
            </div>
        </aside>
    );
}
