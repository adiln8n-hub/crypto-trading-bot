import mongoose, { Document, Schema } from 'mongoose';

export interface IBotConfig extends Document {
    userId: mongoose.Types.ObjectId;
    isActive: boolean;
    tradingPairs: string[];
    timeframe: string;
    emaFast: number;
    emaMid: number;
    emaSlow: number;
    positionSizePercent: number;
    stopLossPercent: number;
    takeProfitPercent: number;
    maxDailyLossPercent: number;
    tradeCooldownMinutes: number;
    allowShorts: boolean;
    maxTradesPerPair: number;
    createdAt: Date;
    updatedAt: Date;
}

const BotConfigSchema: Schema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        isActive: {
            type: Boolean,
            default: false,
        },
        tradingPairs: {
            type: [String],
            default: ['BTCUSDT', 'ETHUSDT'],
        },
        timeframe: {
            type: String,
            default: '5m',
            enum: ['1m', '5m', '15m', '1h', '4h', '1d'],
        },
        emaFast: {
            type: Number,
            default: 5,
        },
        emaMid: {
            type: Number,
            default: 16,
        },
        emaSlow: {
            type: Number,
            default: 53,
        },
        positionSizePercent: {
            type: Number,
            default: 10,
            min: 1,
            max: 100,
        },
        stopLossPercent: {
            type: Number,
            default: 2,
            min: 0.1,
            max: 50,
        },
        takeProfitPercent: {
            type: Number,
            default: 5,
            min: 0.1,
            max: 100,
        },
        maxDailyLossPercent: {
            type: Number,
            default: 10,
            min: 1,
            max: 100,
        },
        tradeCooldownMinutes: {
            type: Number,
            default: 5,
            min: 0,
        },
        allowShorts: {
            type: Boolean,
            default: false,
        },
        maxTradesPerPair: {
            type: Number,
            default: 1,
            min: 1,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<IBotConfig>('BotConfig', BotConfigSchema);
