import { EventEmitter } from 'events';
import mongoose from 'mongoose';
import BotConfig, { IBotConfig } from '../models/BotConfig';
import Position from '../models/Position';
import Trade from '../models/Trade';
import binanceService from './binance.service';
import indicatorService from './indicator.service';
import riskService from './risk.service';
import { Logger } from '../utils/logger';

export class TradingService extends EventEmitter {
    private activeBots: Map<string, NodeJS.Timeout> = new Map();
    private priceCache: Map<string, number[]> = new Map();

    /**
     * Start the trading bot for a user
     */
    async startBot(userId: mongoose.Types.ObjectId): Promise<void> {
        try {
            const config = await BotConfig.findOne({ userId });

            if (!config) {
                throw new Error('Bot configuration not found');
            }

            if (!config.isActive) {
                throw new Error('Bot is not active');
            }

            const botKey = userId.toString();

            if (this.activeBots.has(botKey)) {
                Logger.warn(`Bot already running for user ${userId}`);
                return;
            }

            Logger.info(`Starting bot for user ${userId}`);

            // Subscribe to price updates for each trading pair
            for (const symbol of config.tradingPairs) {
                binanceService.subscribeToPriceUpdates(symbol, async (price: number) => {
                    await this.handlePriceUpdate(userId, symbol, price, config);
                });
            }

            // Set monitoring interval
            const interval = setInterval(() => {
                this.monitorPositions(userId, config);
            }, 5000); // Check every 5 seconds

            this.activeBots.set(botKey, interval);
            this.emit('botStarted', userId);
        } catch (error) {
            Logger.error(`Failed to start bot for user ${userId}`, error);
            throw error;
        }
    }

    /**
     * Stop the trading bot for a user
     */
    async stopBot(userId: mongoose.Types.ObjectId): Promise<void> {
        try {
            const botKey = userId.toString();
            const interval = this.activeBots.get(botKey);

            if (interval) {
                clearInterval(interval);
                this.activeBots.delete(botKey);
            }

            const config = await BotConfig.findOne({ userId });
            if (config) {
                for (const symbol of config.tradingPairs) {
                    binanceService.unsubscribeFromPriceUpdates(symbol);
                }
            }

            Logger.info(`Stopped bot for user ${userId}`);
            this.emit('botStopped', userId);
        } catch (error) {
            Logger.error(`Failed to stop bot for user ${userId}`, error);
            throw error;
        }
    }

    /**
     * Handle incoming price updates
     */
    private async handlePriceUpdate(
        userId: mongoose.Types.ObjectId,
        symbol: string,
        price: number,
        config: IBotConfig
    ): Promise<void> {
        try {
            // Update price cache
            const cacheKey = `${userId}_${symbol}`;
            let prices = this.priceCache.get(cacheKey) || [];
            prices.push(price);

            // Keep only last 200 prices for EMA calculation
            if (prices.length > 200) {
                prices = prices.slice(-200);
            }

            this.priceCache.set(cacheKey, prices);

            // Need at least 53 prices for EMA calculation
            if (prices.length < 53) {
                return;
            }

            // Calculate EMAs
            const emaResult = indicatorService.calculateMultipleEMA(prices, {
                fast: config.emaFast,
                mid: config.emaMid,
                slow: config.emaSlow,
            });

            // Detect crossover signal
            const signal = indicatorService.detectCrossover(
                emaResult.ema5,
                emaResult.ema16,
                price
            );

            // Check for open position
            const openPosition = await Position.findOne({
                userId,
                symbol,
                status: 'open',
            });

            if (signal.type === 'buy' && !openPosition) {
                await this.handleBuySignal(userId, symbol, price, config);
            } else if (signal.type === 'sell' && openPosition) {
                await this.handleSellSignal(userId, symbol, price, openPosition, 'signal');
            }
        } catch (error) {
            Logger.error(`Error handling price update for ${symbol}`, error);
        }
    }

    /**
     * Handle buy signal
     */
    private async handleBuySignal(
        userId: mongoose.Types.ObjectId,
        symbol: string,
        price: number,
        config: IBotConfig
    ): Promise<void> {
        try {
            const accountBalance = 10000; // This should come from user's account
            const { quantity, positionSize } = riskService.calculatePositionSize(
                accountBalance,
                config.positionSizePercent,
                price
            );

            // Risk check
            const riskCheck = await riskService.canPlaceTrade(
                userId,
                config,
                symbol,
                positionSize
            );

            if (!riskCheck.allowed) {
                Logger.warn(`Trade blocked: ${riskCheck.reason}`);
                return;
            }

            // Create position
            const position = await Position.create({
                userId,
                symbol,
                side: 'long',
                entryPrice: price,
                quantity,
                positionSize,
                stopLoss: price * (1 - config.stopLossPercent / 100),
                takeProfit: price * (1 + config.takeProfitPercent / 100),
                status: 'open',
                unrealizedPnL: 0,
                unrealizedPnLPercent: 0,
                openedAt: new Date(),
            });

            Logger.info(`BUY position opened for ${symbol} at ${price}`, {
                positionId: position._id,
                quantity,
                positionSize,
            });

            this.emit('positionOpened', position);
        } catch (error) {
            Logger.error(`Failed to handle buy signal for ${symbol}`, error);
        }
    }

    /**
     * Handle sell signal
     */
    private async handleSellSignal(
        userId: mongoose.Types.ObjectId,
        symbol: string,
        price: number,
        position: any,
        exitReason: 'stop_loss' | 'take_profit' | 'signal' | 'manual'
    ): Promise<void> {
        try {
            const closedAt = new Date();
            const duration = closedAt.getTime() - position.openedAt.getTime();

            // Calculate realized PnL
            const { pnl, pnlPercent } = indicatorService.calculateUnrealizedPnL(
                position.entryPrice,
                price,
                position.quantity,
                position.side
            );

            // Update position
            position.status = 'closed';
            position.exitPrice = price;
            position.closedAt = closedAt;
            await position.save();

            // Create trade record
            await Trade.create({
                userId,
                positionId: position._id,
                symbol,
                side: position.side,
                entryPrice: position.entryPrice,
                exitPrice: price,
                quantity: position.quantity,
                positionSize: position.positionSize,
                realizedPnL: pnl,
                realizedPnLPercent: pnlPercent,
                stopLoss: position.stopLoss,
                takeProfit: position.takeProfit,
                exitReason,
                openedAt: position.openedAt,
                closedAt,
                duration,
            });

            // Update daily stats
            await riskService.updateDailyStats(userId, pnl);

            Logger.info(`SELL position closed for ${symbol} at ${price}`, {
                positionId: position._id,
                pnl,
                pnlPercent,
                exitReason,
            });

            this.emit('positionClosed', { position, pnl, pnlPercent });
        } catch (error) {
            Logger.error(`Failed to handle sell signal for ${symbol}`, error);
        }
    }

    /**
     * Monitor open positions for stop loss / take profit
     */
    private async monitorPositions(
        userId: mongoose.Types.ObjectId,
        config: IBotConfig
    ): Promise<void> {
        try {
            const openPositions = await Position.find({
                userId,
                status: 'open',
            });

            for (const position of openPositions) {
                const currentPrice = await binanceService.getCurrentPrice(position.symbol);

                // Update unrealized PnL
                const { pnl, pnlPercent } = indicatorService.calculateUnrealizedPnL(
                    position.entryPrice,
                    currentPrice,
                    position.quantity,
                    position.side
                );

                position.unrealizedPnL = pnl;
                position.unrealizedPnLPercent = pnlPercent;
                await position.save();

                // Check SL/TP
                const slTpCheck = indicatorService.checkStopLossTakeProfit(
                    position.entryPrice,
                    currentPrice,
                    config.stopLossPercent,
                    config.takeProfitPercent,
                    position.side
                );

                if (slTpCheck.hit && slTpCheck.reason !== 'none') {
                    await this.handleSellSignal(
                        userId,
                        position.symbol,
                        currentPrice,
                        position,
                        slTpCheck.reason
                    );
                }
            }
        } catch (error) {
            Logger.error('Error monitoring positions', error);
        }
    }

    /**
     * Get bot status
     */
    isBotRunning(userId: mongoose.Types.ObjectId): boolean {
        return this.activeBots.has(userId.toString());
    }
}

export default new TradingService();
