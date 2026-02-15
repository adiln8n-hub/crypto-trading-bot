# 🚀 Deployment Guide (Hindi/Urdu)

Is guide ki madad se aap apne bot ko bilkul muft (free) internet par live kar sakte hain.

## Step 1: MongoDB Atlas (Cloud Database)
1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) par account banayein.
2. Aik naya **Shared Cluster** (Free) create karein.
3. "Database Access" mein ja kar aik naya user banayein (username aur password yaad rakhen).
4. "Network Access" mein ja kar `0.0.0.0/0` (Allow Access from Anywhere) add karein.
5. "Connect" par click karein aur **Connection String** copy kar lein (is mein password ki jagah apna password likhen).

## Step 2: Backend Deploy karein (Render)
1. [Render.com](https://render.com) par GitHub se sign up karein.
2. "New Web Service" create karein aur apni repository select karein.
3. Settings:
   - **Build Command**: `npm install && npm run build` (agar repository root par hai)
   - **Start Command**: `npm start`
4. **Environment Variables**:
   - `MONGODB_URI`: Atlas se copy ki gayi string.
   - `JWT_SECRET`: Koi bhi lamba random text.
   - `NODE_ENV`: `production`
5. Render aapko aik URL dega (e.g., `https://bot-api.onrender.com`). Isse copy kar lein.

## Step 3: Frontend Deploy karein (Vercel)
1. [Vercel.com](https://vercel.com) par GitHub se connect karein.
2. Naya project add karein aur repository select karein.
3. **Environment Variables**:
   - `VITE_API_URL`: Render wala URL (e.g., `https://bot-api.onrender.com/api`).
4. "Deploy" par click karein.

---

## ⚠️ Zaroori Maloomat
- **GitHub**: Aapko apna sara code GitHub par upload karna hoga.
- **Security**: Kabhi bhi `.env` file GitHub par nah daalien. Sirf dashboard mein values enter karein.
- **Binance Keys**: Agar aap real trading karna chahte hain toh Binance API keys bhi Render ke environment variables mein dalni hongi.

**Kya aap chahte hain ke main code ko deployment ke liye ready kar doon?**
