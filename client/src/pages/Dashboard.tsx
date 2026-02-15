import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { botAPI, tradeAPI, positionAPI } from '../api/client';
import BotControl from '../components/BotControl';
import StatsCards from '../components/StatsCards';
import PositionsTable from '../components/PositionsTable';
import TradesTable from '../components/TradesTable';
import BotConfigModal from '../components/BotConfigModal';

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [botStatus, setBotStatus] = useState({ isActive: false, isRunning: false });
    const [stats, setStats] = useState<any>(null);
    const [positions, setPositions] = useState<any[]>([]);
    const [trades, setTrades] = useState<any[]>([]);
    const [showConfigModal, setShowConfigModal] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [statusRes, statsRes, positionsRes, tradesRes] = await Promise.all([
                botAPI.getStatus(),
                tradeAPI.getStats(),
                positionAPI.getPositions({ status: 'open' }),
                tradeAPI.getTrades({ limit: 10 }),
            ]);

            setBotStatus(statusRes.data.status);
            setStats(statsRes.data.stats);
            setPositions(positionsRes.data.positions);
            setTrades(tradesRes.data.trades);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // Refresh every 5 seconds
        return () => clearInterval(interval);
    }, []);

    const handleBotToggle = async () => {
        try {
            if (botStatus.isRunning) {
                await botAPI.stop();
            } else {
                await botAPI.start();
            }
            fetchData();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to toggle bot');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                Crypto Trading Bot
                            </h1>
                            <p className="text-sm text-gray-600">Welcome, {user?.username}</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowConfigModal(true)}
                                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition"
                            >
                                ⚙️ Settings
                            </button>
                            <button
                                onClick={logout}
                                className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-medium transition"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="space-y-6">
                    {/* Bot Control */}
                    <BotControl
                        botStatus={botStatus}
                        onToggle={handleBotToggle}
                    />

                    {/* Stats Cards */}
                    <StatsCards stats={stats} />

                    {/* Active Positions */}
                    <PositionsTable
                        positions={positions}
                        onRefresh={fetchData}
                    />

                    {/* Recent Trades */}
                    <TradesTable trades={trades} />
                </div>
            </main>

            {/* Config Modal */}
            {showConfigModal && (
                <BotConfigModal
                    onClose={() => setShowConfigModal(false)}
                    onSaved={fetchData}
                />
            )}
        </div>
    );
}
