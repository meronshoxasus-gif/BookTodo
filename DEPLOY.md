# Deployment Guide

## 🚀 Vercel Deployment (Frontend)

The frontend is configured to deploy to Vercel. The `vercel.json` is set up to build only the frontend.

### Steps:
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect the configuration and deploy

**Note**: The backend needs to be deployed separately (see below).

## 🔧 Backend Deployment Options

### Option 1: Railway (Recommended)
1. Go to [railway.app](https://railway.app)
2. Create a new project
3. Connect your GitHub repository
4. Add environment variables:
   - `MONGO_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Your JWT secret key
   - `PORT` - Port (Railway will set this automatically)
5. Deploy!

### Option 2: Render
1. Go to [render.com](https://render.com)
2. Create a new Web Service
3. Connect your GitHub repository
4. Build command: `npm install && npm run build`
5. Start command: `npm start`
6. Add environment variables (same as Railway)

### Option 3: Heroku
1. Install Heroku CLI
2. `heroku create your-app-name`
3. `git push heroku main`
4. Add environment variables in Heroku dashboard

## 📝 Environment Variables

For the backend, you need:
- `MONGO_URI` - MongoDB connection string (use MongoDB Atlas for cloud)
- `JWT_SECRET` - A random secret string for JWT tokens
- `PORT` - Usually set automatically by the platform

## 🔗 Update Frontend API URL

After deploying the backend, update the frontend API calls:

1. Create a `.env` file in the `frontend` directory:
```
VITE_API_URL=https://your-backend-url.com
```

2. Update `frontend/src/context/AuthContext.tsx` and `frontend/src/components/Books.tsx` to use:
```typescript
const API_URL = import.meta.env.VITE_API_URL || '/api';
```

## 🌐 MongoDB Atlas (Cloud Database)

For production, use MongoDB Atlas:

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Use it as `MONGO_URI` in your backend environment variables

Example: `mongodb+srv://username:password@cluster.mongodb.net/meron`

