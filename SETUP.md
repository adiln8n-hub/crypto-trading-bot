# Crypto Trading Bot - Setup Guide

## Quick Start (After Node.js Installation)

**Node.js abhi install ho gaya hai, lekin aapko terminal restart karna padega!**

### Step 1: Terminal Band Karein Aur Phir Se Kholein
Close this terminal/PowerShell and open a new one.

### Step 2: Backend Setup
```bash
cd C:\Users\almoiz\.gemini\antigravity\scratch\crypto-trading-bot\server
npm install
npm run dev
```

Server will start on `http://localhost:5000`

### Step 3: Frontend Setup (New Terminal)
```bash
cd C:\Users\almoiz\.gemini\antigravity\scratch\crypto-trading-bot\client
npm install
npm run dev
```

Client will start on `http://localhost:3000`

### Step 4: MongoDB Setup
You need MongoDB running. Choose one:

**Option A - MongoDB Compass (Recommended for Beginners)**
1. Download: https://www.mongodb.com/try/download/compass
2. Install and open
3. Connect to: `mongodb://localhost:27017`
4. Database will be created automatically

**Option B - MongoDB Community Server**
1. Download: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Start MongoDB service

**Option C - MongoDB Atlas (Cloud - Free)**
1. Sign up: https://www.mongodb.com/cloud/atlas/register
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env` file

---

## ✅ Files Already Created

- ✅ `.env` file with configuration
- ✅ Server code (Express + TypeScript)
- ✅ Client code (React + TypeScript)
- ✅ All package.json files

---

## 🧪 Testing

After both servers are running:
1. Open `http://localhost:3000`
2. Register a new account
3. Login
4. Configure bot settings
5. Click "Start Bot"
6. Watch trades execute!

---

## ⚠️ Important Notes

- Make sure MongoDB is running before starting the server
- Both server and client must be running simultaneously
- Keep both terminals open while using the app

---

## 📞 Need Help?

Check these files for more info:
- `README.md` - Full documentation
- `walkthrough.md` - Detailed implementation guide
