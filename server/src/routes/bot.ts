import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import BotConfig from '../models/BotConfig';
import tradingService from '../services/trading.service';
import { Logger } from '../utils/logger';

const router = Router();

// Get bot configuration
router.get('/config', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        let config = await BotConfig.findOne({ userId });

        if (!config) {
            // Create default config
            config = await BotConfig.create({ userId });
        }

        res.json({ success: true, config });
    } catch (error) {
        Logger.error('Failed to get bot config', error);
        res.status(500).json({ success: false, message: 'Failed to get configuration' });
    }
});

// Update bot configuration
router.put('/config', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const updates = req.body;

        const config = await BotConfig.findOneAndUpdate(
            { userId },
            { $set: updates },
            { new: true, upsert: true }
        );

        res.json({ success: true, config });
    } catch (error) {
        Logger.error('Failed to update bot config', error);
        res.status(500).json({ success: false, message: 'Failed to update configuration' });
    }
});

// Start the bot
router.post('/start', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        // Update config to active
        await BotConfig.findOneAndUpdate(
            { userId },
            { isActive: true },
            { upsert: true }
        );

        await tradingService.startBot(userId);

        res.json({ success: true, message: 'Bot started successfully' });
    } catch (error: any) {
        Logger.error('Failed to start bot', error);
        res.status(500).json({ success: false, message: error.message || 'Failed to start bot' });
    }
});

// Stop the bot
router.post('/stop', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        // Update config to inactive
        await BotConfig.findOneAndUpdate(
            { userId },
            { isActive: false }
        );

        await tradingService.stopBot(userId);

        res.json({ success: true, message: 'Bot stopped successfully' });
    } catch (error: any) {
        Logger.error('Failed to stop bot', error);
        res.status(500).json({ success: false, message: error.message || 'Failed to stop bot' });
    }
});

// Get bot status
router.get('/status', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;
        const config = await BotConfig.findOne({ userId });
        const isRunning = tradingService.isBotRunning(userId);

        res.json({
            success: true,
            status: {
                isActive: config?.isActive || false,
                isRunning,
            },
        });
    } catch (error) {
        Logger.error('Failed to get bot status', error);
        res.status(500).json({ success: false, message: 'Failed to get status' });
    }
});

export default router;
