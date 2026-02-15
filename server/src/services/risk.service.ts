import { IBotConfig } from '../models/BotConfig';
import Position from '../models/Position';
import DailyStat from '../models/DailyStat';
import { Logger } from '../utils/logger';
import mongoose from 'mongoose';

export interface RiskCheckResult {
    allowed: boolean;
    reason: string;
}

export class RiskService {
    /**
     * Check if a new trade is allowed based on risk parameters
     */
    async canPlaceTrade(
        userId: mongoose.Types.ObjectId,
        config: IBotConfig,
        symbol: string,
        positionSize: number
    ): Promise<RiskCheckResult> {
        // Check max trades per pair
        const activePositions = await Position.countDocuments({
            userId,
            symbol,
            status: 'open',
        });

        if (activePositions >= config.maxTradesPerPair) {
            return {
                allowed: false,
                reason: `Maximum ${config.maxTradesPerPair} active trades per pair reached`,
            };
        }

        // Check daily loss limit
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const dailyStat = await DailyStat.findOne({
            userId,
            date: today,
        });

        if (dailyStat) {
            const totalBalance = 10000; // This should come from user's account balance
            const maxDailyLoss = (totalBalance * config.maxDailyLossPercent) / 100;

            if (dailyStat.realizedPnL < 0 && Math.abs(dailyStat.realizedPnL) >= maxDailyLoss) {
                return {
                    allowed: false,
                    reason: `Daily loss limit of ${config.maxDailyLossPercent}% reached`,
                };
            }
        }

        // Check position size
        const maxPositionSize = 10000 * (config.positionSizePercent / 100);
        if (positionSize > maxPositionSize) {
            return {
                allowed: false,
                reason: `Position size exceeds ${config.positionSizePercent}% of account balance`,
            };
        }

        return {
            allowed: true,
            reason: 'All risk checks passed',
        };
    }

    /**
     * Update daily statistics
     */
    async updateDailyStats(
        userId: mongoose.Types.ObjectId,
        realizedPnL: number,
        tradeCount: number = 1
    ): Promise<void> {
        try {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            await DailyStat.findOneAndUpdate(
                { userId, date: today },
                {
                    $inc: {
                        realizedPnL,
                        tradeCount,
                    },
                },
                { upsert: true, new: true }
            );

            Logger.info(`Daily stats updated for user ${userId}`);
        } catch (error) {
            Logger.error('Failed to update daily stats', error);
            throw error;
        }
    }

    /**
     * Calculate position size based on account balance and config
     */
    calculatePositionSize(
        accountBalance: number,
        positionSizePercent: number,
        currentPrice: number
    ): { quantity: number; positionSize: number } {
        const positionSize = (accountBalance * positionSizePercent) / 100;
        const quantity = positionSize / currentPrice;

        return {
            quantity: Number(quantity.toFixed(6)),
            positionSize: Number(positionSize.toFixed(2)),
        };
    }
}

export default new RiskService();
