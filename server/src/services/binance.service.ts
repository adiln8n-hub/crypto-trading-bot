import axios from 'axios';
import WebSocket from 'ws';
import { Logger } from '../utils/logger';
import { EventEmitter } from 'events';

interface Candle {
    openTime: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
    closeTime: number;
}

export class BinanceService extends EventEmitter {
    private baseUrl: string;
    private wsUrl: string;
    private wsConnections: Map<string, WebSocket> = new Map();

    constructor() {
        super();
        this.baseUrl = process.env.BINANCE_BASE_URL || 'https://api.binance.com';
        this.wsUrl = process.env.BINANCE_WS_URL || 'wss://stream.binance.com:9443';
    }

    /**
     * Fetch historical candlestick data from Binance
     */
    async getCandles(
        symbol: string,
        interval: string = '5m',
        limit: number = 100
    ): Promise<Candle[]> {
        try {
            const response = await axios.get(`${this.baseUrl}/api/v3/klines`, {
                params: {
                    symbol,
                    interval,
                    limit,
                },
            });

            return response.data.map((candle: any) => ({
                openTime: candle[0],
                open: candle[1],
                high: candle[2],
                low: candle[3],
                close: candle[4],
                volume: candle[5],
                closeTime: candle[6],
            }));
        } catch (error) {
            Logger.error(`Failed to fetch candles for ${symbol}`, error);
            throw error;
        }
    }

    /**
     * Get current price for a symbol
     */
    async getCurrentPrice(symbol: string): Promise<number> {
        try {
            const response = await axios.get(`${this.baseUrl}/api/v3/ticker/price`, {
                params: { symbol },
            });
            return parseFloat(response.data.price);
        } catch (error) {
            Logger.error(`Failed to fetch price for ${symbol}`, error);
            throw error;
        }
    }

    /**
     * Subscribe to real-time price updates via WebSocket
     */
    subscribeToPriceUpdates(symbol: string, callback: (price: number) => void): void {
        const streamName = `${symbol.toLowerCase()}@trade`;
        const wsUrl = `${this.wsUrl}/ws/${streamName}`;

        if (this.wsConnections.has(symbol)) {
            Logger.warn(`Already subscribed to ${symbol}`);
            return;
        }

        const ws = new WebSocket(wsUrl);

        ws.on('open', () => {
            Logger.info(`WebSocket connected for ${symbol}`);
        });

        ws.on('message', (data: WebSocket.Data) => {
            try {
                const trade = JSON.parse(data.toString());
                const price = parseFloat(trade.p);
                callback(price);
            } catch (error) {
                Logger.error(`WebSocket message parse error for ${symbol}`, error);
            }
        });

        ws.on('error', (error: any) => {
            Logger.error(`WebSocket error for ${symbol}`, error);
        });

        ws.on('close', () => {
            Logger.warn(`WebSocket closed for ${symbol}`);
            this.wsConnections.delete(symbol);

            // Auto-reconnect after 5 seconds
            setTimeout(() => {
                Logger.info(`Attempting to reconnect WebSocket for ${symbol}`);
                this.subscribeToPriceUpdates(symbol, callback);
            }, 5000);
        });

        this.wsConnections.set(symbol, ws);
    }

    /**
     * Unsubscribe from price updates
     */
    unsubscribeFromPriceUpdates(symbol: string): void {
        const ws = this.wsConnections.get(symbol);
        if (ws) {
            ws.close();
            this.wsConnections.delete(symbol);
            Logger.info(`Unsubscribed from ${symbol}`);
        }
    }

    /**
     * Close all WebSocket connections
     */
    closeAll(): void {
        for (const [symbol, ws] of this.wsConnections) {
            ws.close();
            Logger.info(`Closed WebSocket for ${symbol}`);
        }
        this.wsConnections.clear();
    }

    /**
     * Check if symbol is valid
     */
    async isValidSymbol(symbol: string): Promise<boolean> {
        try {
            await axios.get(`${this.baseUrl}/api/v3/ticker/price`, {
                params: { symbol },
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    /**
     * Get exchange info for a symbol
     */
    async getExchangeInfo(symbol: string): Promise<any> {
        try {
            const response = await axios.get(`${this.baseUrl}/api/v3/exchangeInfo`, {
                params: { symbol },
            });
            return response.data.symbols[0];
        } catch (error) {
            Logger.error(`Failed to fetch exchange info for ${symbol}`, error);
            throw error;
        }
    }
}

export default new BinanceService();
