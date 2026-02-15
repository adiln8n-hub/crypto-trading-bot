import { EMA } from 'technicalindicators';

export interface EMAResult {
    ema5: number[];
    ema16: number[];
    ema53: number[];
}

export interface TradingSignal {
    type: 'buy' | 'sell' | 'none';
    reason: string;
    price: number;
    timestamp: number;
}

export class IndicatorService {
    /**
     * Calculate EMA for given periods
     */
    calculateEMA(
        prices: number[],
        period: number
    ): number[] {
        if (prices.length < period) {
            return [];
        }

        const emaValues = EMA.calculate({
            period,
            values: prices,
        });

        return emaValues;
    }

    /**
     * Calculate multiple EMAs
     */
    calculateMultipleEMA(
        prices: number[],
        periods: { fast: number; mid: number; slow: number }
    ): EMAResult {
        return {
            ema5: this.calculateEMA(prices, periods.fast),
            ema16: this.calculateEMA(prices, periods.mid),
            ema53: this.calculateEMA(prices, periods.slow),
        };
    }

    /**
     * Detect EMA crossover signals
     */
    detectCrossover(
        emaFast: number[],
        emaMid: number[],
        currentPrice: number
    ): TradingSignal {
        if (emaFast.length < 2 || emaMid.length < 2) {
            return {
                type: 'none',
                reason: 'Insufficient data',
                price: currentPrice,
                timestamp: Date.now(),
            };
        }

        const currentFast = emaFast[emaFast.length - 1];
        const prevFast = emaFast[emaFast.length - 2];
        const currentMid = emaMid[emaMid.length - 1];
        const prevMid = emaMid[emaMid.length - 2];

        // Golden Cross: EMA 5 crosses above EMA 16
        if (prevFast <= prevMid && currentFast > currentMid) {
            return {
                type: 'buy',
                reason: 'Golden Cross - EMA 5 crossed above EMA 16',
                price: currentPrice,
                timestamp: Date.now(),
            };
        }

        // Death Cross: EMA 5 crosses below EMA 16
        if (prevFast >= prevMid && currentFast < currentMid) {
            return {
                type: 'sell',
                reason: 'Death Cross - EMA 5 crossed below EMA 16',
                price: currentPrice,
                timestamp: Date.now(),
            };
        }

        return {
            type: 'none',
            reason: 'No crossover detected',
            price: currentPrice,
            timestamp: Date.now(),
        };
    }

    /**
     * Check if Stop Loss or Take Profit is hit
     */
    checkStopLossTakeProfit(
        entryPrice: number,
        currentPrice: number,
        stopLossPercent: number,
        takeProfitPercent: number,
        side: 'long' | 'short'
    ): { hit: boolean; reason: 'stop_loss' | 'take_profit' | 'none' } {
        if (side === 'long') {
            const stopLossPrice = entryPrice * (1 - stopLossPercent / 100);
            const takeProfitPrice = entryPrice * (1 + takeProfitPercent / 100);

            if (currentPrice <= stopLossPrice) {
                return { hit: true, reason: 'stop_loss' };
            }
            if (currentPrice >= takeProfitPrice) {
                return { hit: true, reason: 'take_profit' };
            }
        } else {
            // Short position
            const stopLossPrice = entryPrice * (1 + stopLossPercent / 100);
            const takeProfitPrice = entryPrice * (1 - takeProfitPercent / 100);

            if (currentPrice >= stopLossPrice) {
                return { hit: true, reason: 'stop_loss' };
            }
            if (currentPrice <= takeProfitPrice) {
                return { hit: true, reason: 'take_profit' };
            }
        }

        return { hit: false, reason: 'none' };
    }

    /**
     * Calculate unrealized PnL
     */
    calculateUnrealizedPnL(
        entryPrice: number,
        currentPrice: number,
        quantity: number,
        side: 'long' | 'short'
    ): { pnl: number; pnlPercent: number } {
        let pnl: number;
        let pnlPercent: number;

        if (side === 'long') {
            pnl = (currentPrice - entryPrice) * quantity;
            pnlPercent = ((currentPrice - entryPrice) / entryPrice) * 100;
        } else {
            pnl = (entryPrice - currentPrice) * quantity;
            pnlPercent = ((entryPrice - currentPrice) / entryPrice) * 100;
        }

        return { pnl, pnlPercent };
    }
}

const indicatorServiceInstance = new IndicatorService();
export default indicatorServiceInstance;
