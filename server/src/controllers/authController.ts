import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import BotConfig from '../models/BotConfig';
import { Logger } from '../utils/logger';

export const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, username, password } = req.body;

        // Validate input
        if (!email || !username || !password) {
            res.status(400).json({ error: 'All fields are required' });
            return;
        }

        // Check if user exists
        const existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            res.status(400).json({ error: 'User already exists' });
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = new User({
            email,
            username,
            password: hashedPassword,
            virtualBalance: parseFloat(process.env.DEFAULT_VIRTUAL_BALANCE || '1000'),
        });

        await user.save();

        // Create default bot config
        const botConfig = new BotConfig({
            userId: user._id,
        });
        await botConfig.save();

        // Generate token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '7d' }
        );

        Logger.info(`User registered: ${username}`);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username,
                virtualBalance: user.virtualBalance,
                subscriptionTier: user.subscriptionTier,
            },
        });
    } catch (error) {
        Logger.error('Registration error', error);
        res.status(500).json({ error: 'Server error' });
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        // Generate token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '7d' }
        );

        Logger.info(`User logged in: ${user.username}`);

        res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username,
                virtualBalance: user.virtualBalance,
                subscriptionTier: user.subscriptionTier,
            },
        });
    } catch (error) {
        Logger.error('Login error', error);
        res.status(500).json({ error: 'Server error' });
    }
};

export const getProfile = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = (req as any).userId;

        const user = await User.findById(userId).select('-password');
        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        res.json({ user });
    } catch (error) {
        Logger.error('Get profile error', error);
        res.status(500).json({ error: 'Server error' });
    }
};
