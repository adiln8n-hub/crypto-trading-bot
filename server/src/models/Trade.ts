import mongoose, { Document, Schema } from 'mongoose';

export interface ITrade extends Document {
    userId: mongoose.Types.ObjectId;
    positionId: mongoose.Types.ObjectId;
    symbol: string;
    side: 'long' | 'short';
    entryPrice: number;
    exitPrice: number;
    quantity: number;
    positionSize: number;
    realizedPnL: number;
    realizedPnLPercent: number;
    stopLoss: number;
    takeProfit: number;
    exitReason: 'stop_loss' | 'take_profit' | 'signal' | 'manual';
    openedAt: Date;
    closedAt: Date;
    duration: number;
    createdAt: Date;
    updatedAt: Date;
}

const TradeSchema: Schema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        positionId: {
            type: Schema.Types.ObjectId,
            ref: 'Position',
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
        exitPrice: {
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
        realizedPnL: {
            type: Number,
            required: true,
        },
        realizedPnLPercent: {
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
        exitReason: {
            type: String,
            enum: ['stop_loss', 'take_profit', 'signal', 'manual'],
            required: true,
        },
        openedAt: {
            type: Date,
            required: true,
        },
        closedAt: {
            type: Date,
            required: true,
        },
        duration: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<ITrade>('Trade', TradeSchema);
