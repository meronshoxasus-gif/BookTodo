# Quick Setup Guide

## ✅ All Issues Fixed!

### What was fixed:
1. ✅ Installed `bcryptjs` for password hashing
2. ✅ Added MongoDB connection check before database operations
3. ✅ Improved error handling and messages
4. ✅ Better validation for registration and login
5. ✅ Fixed frontend error handling for JSON parsing

## 🚀 How to Run

### Step 1: Start MongoDB
Make sure MongoDB is running on `localhost:27017`

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start it manually:
mongod
```

**Or use MongoDB Compass/Atlas**

### Step 2: Start Backend
```bash
npm run dev
```

You should see:
```
✅ MongoDB ga ulanish muvaffaqiyatli
🚀 Server 3000 portda ishga tushdi
📡 API: http://localhost:3000/api
```

### Step 3: Start Frontend (in a new terminal)
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v7.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

## 🧪 Test Registration

1. Open http://localhost:5173
2. Click "Sign up" or "Create Account"
3. Fill in:
   - Full Name: Your name
   - Email: test@example.com
   - Password: password123 (min 6 characters)
4. Click "Sign Up"

## 🔍 Troubleshooting

### Error: "Database not connected"
- **Solution**: Start MongoDB first, then restart the backend

### Error: "User already exists"
- **Solution**: Use a different email or delete the user from MongoDB

### Error: "500 Internal Server Error"
- **Check**: Backend terminal for error logs
- **Check**: MongoDB is running
- **Check**: All dependencies installed (`npm install`)

### Frontend shows "Server error: 500"
- **Check**: Backend is running on port 3000
- **Check**: Backend terminal for detailed error messages
- **Check**: MongoDB connection status

## 📝 Important Notes

- Backend runs on: `http://localhost:3000`
- Frontend runs on: `http://localhost:5173`
- MongoDB should be on: `mongodb://localhost:27017/meron`
- All API calls use relative paths (`/api/...`) which are proxied by Vite

## ✅ Everything Should Work Now!

If you still see errors, check the backend terminal - it will show detailed error messages.

