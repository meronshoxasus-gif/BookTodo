import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import booksRouter from './routes/books';
import authRouter from './routes/auth';
import { authenticate } from './middleware/auth';

const app = express();
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use('/api/auth', authRouter);
app.use('/api/books', authenticate, booksRouter);

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

export default app;
