import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import Trade from '../models/Trade';
import { Logger } from '../utils/logger';

const router = Router();

// Get all trades for the authenticated user
router.get('/', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { symbol, limit = 50, skip = 0 } = req.query;

        const filter: any = { userId };
        if (symbol) {
            filter.symbol = symbol;
        }

        const trades = await Trade.find(filter)
            .sort({ closedAt: -1 })
            .limit(Number(limit))
            .skip(Number(skip))
            .populate('positionId');

        const total = await Trade.countDocuments(filter);

        res.json({
            success: true,
            trades,
            pagination: {
                total,
                limit: Number(limit),
                skip: Number(skip),
            },
        });
    } catch (error) {
        Logger.error('Failed to fetch trades', error);
        res.status(500).json({ success: false, message: 'Failed to fetch trades' });
    }
});

// Get trade statistics
router.get('/stats', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        const stats = await Trade.aggregate([
            { $match: { userId } },
            {
                $group: {
                    _id: null,
                    totalTrades: { $sum: 1 },
                    totalPnL: { $sum: '$realizedPnL' },
                    avgPnL: { $avg: '$realizedPnL' },
                    winningTrades: {
                        $sum: {
                            $cond: [{ $gt: ['$realizedPnL', 0] }, 1, 0],
                        },
                    },
                    losingTrades: {
                        $sum: {
                            $cond: [{ $lt: ['$realizedPnL', 0] }, 1, 0],
                        },
                    },
                    avgDuration: { $avg: '$duration' },
                },
            },
        ]);

        const result = stats[0] || {
            totalTrades: 0,
            totalPnL: 0,
            avgPnL: 0,
            winningTrades: 0,
            losingTrades: 0,
            avgDuration: 0,
        };

        result.winRate = result.totalTrades > 0
            ? (result.winningTrades / result.totalTrades) * 100
            : 0;

        res.json({ success: true, stats: result });
    } catch (error) {
        Logger.error('Failed to fetch trade stats', error);
        res.status(500).json({ success: false, message: 'Failed to fetch statistics' });
    }
});

// Get trade by ID
router.get('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const trade = await Trade.findOne({ _id: id, userId }).populate('positionId');

        if (!trade) {
            return res.status(404).json({ success: false, message: 'Trade not found' });
        }

        res.json({ success: true, trade });
    } catch (error) {
        Logger.error('Failed to fetch trade', error);
        res.status(500).json({ success: false, message: 'Failed to fetch trade' });
    }
});

export default router;
