import mongoose, { Document, Schema } from 'mongoose';

export interface IPosition extends Document {
    userId: mongoose.Types.ObjectId;
    symbol: string;
    side: 'long' | 'short';
    entryPrice: number;
    currentPrice: number;
    quantity: number;
    positionSize: number;
    stopLoss: number;
    takeProfit: number;
    unrealizedPnL: number;
    unrealizedPnLPercent: number;
    status: 'open' | 'closed';
    exitPrice?: number;
    openedAt: Date;
    closedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const PositionSchema: Schema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        symbol: {
            type: String,
            required: true,
        },
        side: {
            type: String,
            enum: ['long', 'short'],
            required: true,
        },
        entryPrice: {
            type: Number,
            required: true,
        },
        currentPrice: {
            type: Number,
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
        },
        positionSize: {
            type: Number,
            required: true,
        },
        stopLoss: {
            type: Number,
            required: true,
        },
        takeProfit: {
            type: Number,
            required: true,
        },
        unrealizedPnL: {
            type: Number,
            default: 0,
        },
        unrealizedPnLPercent: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: ['open', 'closed'],
            default: 'open',
        },
        exitPrice: {
            type: Number,
        },
        openedAt: {
            type: Date,
            default: Date.now,
        },
        closedAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<IPosition>('Position', PositionSchema);
