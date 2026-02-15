# Crypto Paper Trading Bot

A professional full-stack **paper trading bot** for cryptocurrency markets using **EMA crossover strategy** with real-time price feeds from Binance.

## 🚀 Features

- ✅ **Automated Trading**: EMA 5/16 crossover strategy with customizable periods
- ✅ **Risk Management**: Position sizing, stop loss, take profit, daily loss limits
- ✅ **Real-time Data**: Binance WebSocket integration for live price updates
- ✅ **Modern Dashboard**: React + Tailwind CSS with live statistics
- ✅ **Paper Trading**: Practice trading without risking real funds
- ✅ **Multiple Pairs**: Trade BTCUSDT, ETHUSDT, and more simultaneously
- ✅ **Trade History**: Comprehensive P&L tracking and analytics

## 🏗️ Tech Stack

### Backend
- **Node.js** + **Express.js** - REST API server
- **MongoDB** - Data persistence
- **Mongoose** - ODM for MongoDB
- **WebSocket** (ws) - Real-time price feeds
- **Binance API** - Market data
- **JWT** - Authentication
- **TypeScript** - Type safety

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **Vite** - Build tool

## 📦 Project Structure

```
crypto-trading-bot/
├── server/                     # Backend (Express/MongoDB)
│   ├── src/
│   │   ├── controllers/       # Route handlers
│   │   ├── middleware/        # Auth & error handling  
│   │   ├── models/            # MongoDB schemas
│   │   ├── routes/            # API endpoints
│   │   ├── services/          # Business logic
│   │   │   ├── trading.service.ts    # Trading engine
│   │   │   ├── binance.service.ts    # Binance integration
│   │   │   ├── indicator.service.ts  # EMA calculations
│   │   │   └── risk.service.ts       # Risk management
│   │   └── utils/             # Helper functions
│   └── package.json
│
└── client/                     # Frontend (React)
    ├── src/
    │   ├── api/               # API client
    │   ├── components/        # React components
    │   ├── context/           # React context
    │   ├── pages/             # Page components
    │   └── App.tsx            # Root component
    └── package.json
```

## 🔧 Setup

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables** (`.env`)
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/crypto-trading-bot
   JWT_SECRET=your_secret_key_here_change_in_production
   BINANCE_BASE_URL=https://api.binance.com
   BINANCE_WS_URL=wss://stream.binance.com:9443
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Client runs on `http://localhost:3000`

## 📊 Usage

### 1. **Register Account**
- Navigate to `http://localhost:3000`
- Click "Sign Up" and create an account

### 2. **Configure Bot**
- Click "⚙️ Settings" button
- Adjust trading parameters:
  - Trading pairs (e.g., BTCUSDT, ETHUSDT)
  - EMA periods (default: 5, 16, 53)
  - Position size % (default: 10%)
  - Stop Loss % (default: 2%)
  - Take Profit % (default: 5%)
  - Max daily loss % (default: 10%)
- Save configuration

### 3. **Start Trading**
- Click "▶️ Start Bot" button
- Bot will:
  - Subscribe to real-time price feeds
  - Calculate EMAs on incoming data
  - Execute trades on crossover signals
  - Monitor positions for SL/TP

### 4. **Monitor Performance**
- **Stats Cards**: View Total Trades, P&L, Win Rate, Avg P&L
- **Active Positions**: Monitor open positions with live unrealized P&L
- **Trade History**: Review completed trades with detailed metrics

## 🔄 Trading Strategy

### EMA Crossover Logic

**Buy Signal (Golden Cross)**
- EMA 5 crosses **above** EMA 16
- Creates a **long** position

**Sell Signal (Death Cross)**
- EMA 5 crosses **below** EMA 16
- Closes open position

**Risk Management**
- Each position has automatic **Stop Loss** and **Take Profit**
- Positions are monitored every 5 seconds
- Daily loss limit enforced across all trades

## 🛡️ Risk Management

The bot implements multiple layers of risk protection:

1. **Position Sizing**: Limit position size as % of account balance
2. **Stop Loss**: Automatic exit when price moves against you
3. **Take Profit**: Lock in profits at target levels
4. **Daily Loss Limit**: Stop trading if daily loss exceeds threshold
5. **Max Trades per Pair**: Prevent over-exposure to single asset

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile

### Bot Control
- `GET /api/bot/config` - Get bot configuration
- `PUT /api/bot/config` - Update configuration
- `POST /api/bot/start` - Start trading bot
- `POST /api/bot/stop` - Stop trading bot
- `GET /api/bot/status` - Get bot status

### Trades & Positions
- `GET /api/trades` - Get trade history
- `GET /api/trades/stats` - Get trading statistics
- `GET /api/positions` - Get active positions
- `POST /api/positions/:id/close` - Manually close position

## 🧪 Testing

1. **Start both servers** (backend + frontend)
2. **Register a test account**
3. **Configure bot** with short EMA periods for faster signals
4. **Start the bot**
5. **Monitor the console logs** for:
   - WebSocket connections
   - Price updates
   - Signal detection
   - Position opening/closing
6. **Check the dashboard** for:
   - Active positions table populating
   - Trade history updates
   - P&L calculations

## 🔍 Troubleshooting

**Bot not starting?**
- Check MongoDB connection
- Verify Binance API accessibility
- Check server logs for errors

**No trades executing?**
- Ensure sufficient price data (need 53+ candles)
- Check if risk limits are blocking trades
- Verify trading pairs are valid Binance symbols

**WebSocket disconnecting?**
- Check internet connection
- Binance may rate-limit excessive connections
- Auto-reconnect is enabled (retries after 5s)

## 🚧 Development Roadmap

- [ ] TradingView chart integration
- [ ] Backtesting engine
- [ ] Multiple strategy algorithms (RSI, MACD, Bollinger Bands)
- [ ] Performance analytics dashboard
- [ ] Email/SMS notifications
- [ ] Mobile app (React Native)
- [ ] Multi-user admin panel

## ⚠️ Disclaimer

This is a **paper trading bot** for educational purposes only. It does NOT execute real trades or access real funds. Always practice with paper trading before considering live trading with real capital. Cryptocurrency trading carries significant risk.

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

---

Built with ❤️ using React, Express, and MongoDB
