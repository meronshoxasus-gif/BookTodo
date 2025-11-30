import { Router, Response } from 'express';
import { Book } from '../models/book';
import { AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const books = await Book.find({ userId: req.userId });
    res.json(books);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { title, author, publishedYear } = req.body;
    const newBook = new Book({ title, author, publishedYear, userId: req.userId });
    await newBook.save();
    res.status(201).json(newBook);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, author, publishedYear } = req.body;
    const book = await Book.findOne({ _id: id, userId: req.userId });
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { title, author, publishedYear },
      { new: true, runValidators: true }
    );
    res.json(updatedBook);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const book = await Book.findOne({ _id: id, userId: req.userId });
    
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    await Book.findByIdAndDelete(id);
    res.json({ message: 'Book deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;