// models/Category.ts
import mongoose, { Document, Schema } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface Category extends Document {
  _id: string;
  icon: string;
  title: string;
  courseCount: number;
  language: string;
  link: string;
  about: string[];
}

const CategorySchema: Schema = new Schema({
  _id: {
    type: String,
    default: uuidv4,
  },
  icon: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  courseCount: {
    type: Number,
    required: true,
  },
  language: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
  about: {
    type: [String],
    required: true,
  },
});

export default mongoose.models.Category || mongoose.model<Category>('Category', CategorySchema);
