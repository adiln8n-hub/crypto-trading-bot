import { useState, useEffect } from 'react';
import { botAPI } from '../api/client';

interface BotConfigModalProps {
    onClose: () => void;
    onSaved: () => void;
}

export default function BotConfigModal({ onClose, onSaved }: BotConfigModalProps) {
    const [config, setConfig] = useState<any>({
        tradingPairs: ['BTCUSDT', 'ETHUSDT'],
        timeframe: '5m',
        emaFast: 5,
        emaMid: 16,
        emaSlow: 53,
        positionSizePercent: 10,
        stopLossPercent: 2,
        takeProfitPercent: 5,
        maxDailyLossPercent: 10,
        allowShorts: false,
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        botAPI.getConfig().then(res => {
            setConfig(res.data.config);
            setLoading(false);
        });
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await botAPI.updateConfig(config);
            onSaved();
            onClose();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to save configuration');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
                    <h2 className="text-2xl font-bold text-gray-900">Bot Configuration</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
                        ×
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Trading Pairs */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Trading Pairs (comma-separated)
                        </label>
                        <input
                            type="text"
                            value={config.tradingPairs.join(', ')}
                            onChange={(e) => setConfig({ ...config, tradingPairs: e.target.value.split(',').map((s: string) => s.trim()) })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            placeholder="BTCUSDT, ETHUSDT"
                        />
                    </div>

                    {/* Timeframe */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Timeframe
                        </label>
                        <select
                            value={config.timeframe}
                            onChange={(e) => setConfig({ ...config, timeframe: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="1m">1 Minute</option>
                            <option value="5m">5 Minutes</option>
                            <option value="15m">15 Minutes</option>
                            <option value="1h">1 Hour</option>
                            <option value="4h">4 Hours</option>
                            <option value="1d">1 Day</option>
                        </select>
                    </div>

                    {/* EMA Settings */}
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Fast EMA
                            </label>
                            <input
                                type="number"
                                value={config.emaFast}
                                onChange={(e) => setConfig({ ...config, emaFast: parseInt(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mid EMA
                            </label>
                            <input
                                type="number"
                                value={config.emaMid}
                                onChange={(e) => setConfig({ ...config, emaMid: parseInt(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Slow EMA
                            </label>
                            <input
                                type="number"
                                value={config.emaSlow}
                                onChange={(e) => setConfig({ ...config, emaSlow: parseInt(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    {/* Risk Settings */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Position Size (%)
                            </label>
                            <input
                                type="number"
                                value={config.positionSizePercent}
                                onChange={(e) => setConfig({ ...config, positionSizePercent: parseInt(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                min="1"
                                max="100"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Max Daily Loss (%)
                            </label>
                            <input
                                type="number"
                                value={config.maxDailyLossPercent}
                                onChange={(e) => setConfig({ ...config, maxDailyLossPercent: parseInt(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                min="1"
                                max="100"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Stop Loss (%)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={config.stopLossPercent}
                                onChange={(e) => setConfig({ ...config, stopLossPercent: parseFloat(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                min="0.1"
                                max="50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Take Profit (%)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={config.takeProfitPercent}
                                onChange={(e) => setConfig({ ...config, takeProfitPercent: parseFloat(e.target.value) })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                min="0.1"
                                max="100"
                            />
                        </div>
                    </div>

                    {/* Allow Shorts */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="allowShorts"
                            checked={config.allowShorts}
                            onChange={(e) => setConfig({ ...config, allowShorts: e.target.checked })}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="allowShorts" className="ml-2 block text-sm text-gray-700">
                            Allow Short Positions
                        </label>
                    </div>
                </div>

                <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3 sticky bottom-0 bg-white">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : 'Save Configuration'}
                    </button>
                </div>
            </div>
        </div>
    );
}
