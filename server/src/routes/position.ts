import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import Position from '../models/Position';
import tradingService from '../services/trading.service';
import binanceService from '../services/binance.service';
import { Logger } from '../utils/logger';

const router = Router();

// Get all positions for the authenticated user
router.get('/', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { status, symbol } = req.query;

        const filter: any = { userId };
        if (status) {
            filter.status = status;
        }
        if (symbol) {
            filter.symbol = symbol;
        }

        const positions = await Position.find(filter).sort({ openedAt: -1 });

        res.json({ success: true, positions });
    } catch (error) {
        Logger.error('Failed to fetch positions', error);
        res.status(500).json({ success: false, message: 'Failed to fetch positions' });
    }
});

// Get position by ID
router.get('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const position = await Position.findOne({ _id: id, userId });

        if (!position) {
            return res.status(404).json({ success: false, message: 'Position not found' });
        }

        res.json({ success: true, position });
    } catch (error) {
        Logger.error('Failed to fetch position', error);
        res.status(500).json({ success: false, message: 'Failed to fetch position' });
    }
});

// Manually close a position
router.post('/:id/close', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const { id } = req.params;

        const position = await Position.findOne({ _id: id, userId, status: 'open' });

        if (!position) {
            return res.status(404).json({ success: false, message: 'Open position not found' });
        }

        const currentPrice = await binanceService.getCurrentPrice(position.symbol);

        // Close the position using trading service
        await (tradingService as any).handleSellSignal(
            userId,
            position.symbol,
            currentPrice,
            position,
            'manual'
        );

        res.json({ success: true, message: 'Position closed successfully' });
    } catch (error) {
        Logger.error('Failed to close position', error);
        res.status(500).json({ success: false, message: 'Failed to close position' });
    }
});

export default router;
