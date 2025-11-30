# 📚 Books Management App

A professional full-stack application with authentication, built with TypeScript, React, TailwindCSS, and MongoDB.

## ✨ Features

- 🔐 **User Authentication** - Secure login and registration with JWT
- 📖 **Books Management** - Full CRUD operations for books
- 🎨 **Beautiful UI** - Modern design with TailwindCSS
- 🔒 **Protected Routes** - Users can only access their own books
- 💾 **MongoDB Integration** - Persistent data storage
- ⚡ **TypeScript** - Type-safe codebase

## 🛠️ Tech Stack

- **Backend**: Node.js + Express + TypeScript
- **Frontend**: React + TypeScript + TailwindCSS + Vite
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB running on `localhost:27017`

## 🚀 Setup

### 1. Install Backend Dependencies

```bash
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### 3. Start MongoDB

Make sure MongoDB is running on `mongodb://localhost:27017/meron`

## 🏃 Running the Application

### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```bash
npm run dev
```
Backend runs on `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

### Option 2: Run Both (Manual)

Open two terminal windows and run the commands above in each.

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Books (Protected - Requires JWT Token)
- `GET /api/books` - Get all books for the authenticated user
- `POST /api/books` - Create a new book
- `PUT /api/books/:id` - Update a book
- `DELETE /api/books/:id` - Delete a book

## 📁 Project Structure

```
mongo/
├── src/                    # Backend TypeScript source
│   ├── app.ts             # Express app setup
│   ├── server.ts          # Server entry point
│   ├── models/            # MongoDB models
│   │   ├── book.ts       # Book model
│   │   └── user.ts       # User model
│   ├── routes/            # API routes
│   │   ├── auth.ts       # Authentication routes
│   │   └── books.ts      # Books routes
│   └── middleware/        # Express middleware
│       └── auth.ts       # JWT authentication
├── frontend/             # React frontend
│   └── src/
│       ├── App.tsx       # Main React component
│       ├── main.tsx      # React entry point
│       ├── context/      # React context
│       │   └── AuthContext.tsx
│       └── components/   # React components
│           ├── Login.tsx
│           ├── Register.tsx
│           └── Books.tsx
└── package.json          # Backend dependencies
```

## 🔑 Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is sent with each API request in Authorization header
5. Backend validates token and extracts user ID
6. Books are filtered by user ID

## 🎨 UI Features

- **Gradient Backgrounds** - Beautiful color gradients
- **Responsive Design** - Works on all screen sizes
- **Smooth Animations** - Hover effects and transitions
- **Form Validation** - Client-side validation
- **Error Handling** - User-friendly error messages

## 🔒 Security Features

- Passwords are hashed with bcrypt
- JWT tokens expire after 7 days
- Protected API routes require authentication
- Users can only access their own data

## 📝 Environment Variables

You can set these environment variables (optional):

- `PORT` - Backend server port (default: 3000)
- `MONGO_URI` - MongoDB connection string (default: mongodb://localhost:27017/meron)
- `JWT_SECRET` - Secret key for JWT (default: 'your-secret-key-change-in-production')

**⚠️ Important**: Change the JWT_SECRET in production!

## 🚀 Build for Production

### Backend
```bash
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 📄 License

MIT
