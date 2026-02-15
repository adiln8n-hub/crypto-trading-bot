import mongoose, { Document, Schema } from 'mongoose';

export interface IDailyStat extends Document {
    userId: mongoose.Types.ObjectId;
    date: Date;
    totalTrades: number;
    winningTrades: number;
    losingTrades: number;
    totalPnL: number;
    totalPnLPercent: number;
    winRate: number;
    largestWin: number;
    largestLoss: number;
    realizedPnL: number;
    dailyLoss: number;
    dailyLossPercent: number;
    maxDailyLossHit: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const DailyStatSchema: Schema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        date: {
            type: Date,
            required: true,
        },
        totalTrades: {
            type: Number,
            default: 0,
        },
        winningTrades: {
            type: Number,
            default: 0,
        },
        losingTrades: {
            type: Number,
            default: 0,
        },
        totalPnL: {
            type: Number,
            default: 0,
        },
        totalPnLPercent: {
            type: Number,
            default: 0,
        },
        winRate: {
            type: Number,
            default: 0,
        },
        largestWin: {
            type: Number,
            default: 0,
        },
        largestLoss: {
            type: Number,
            default: 0,
        },
        realizedPnL: {
            type: Number,
            default: 0,
        },
        dailyLoss: {
            type: Number,
            default: 0,
        },
        dailyLossPercent: {
            type: Number,
            default: 0,
        },
        maxDailyLossHit: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Create compound index for userId and date
DailyStatSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.model<IDailyStat>('DailyStat', DailyStatSchema);
