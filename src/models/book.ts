import { Schema, model, Document } from 'mongoose';

export interface IBook extends Document {
  title: string;
  author: string;
  publishedYear: number;
  userId: Schema.Types.ObjectId;
}

const BookSchema = new Schema<IBook>({
  title: { type: String, required: true },
  author: { type: String, required: true },
  publishedYear: { type: Number, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
});

export const Book = model<IBook>('Book', BookSchema);
