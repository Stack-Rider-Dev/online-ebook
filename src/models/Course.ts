import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

interface Course extends Document {
  _id: string;
  title: string;
  image: string;
  language: string;
  duration: string;
  link: string;
  category: Schema.Types.ObjectId;
  heroImage: string;
  heroTitle: string;
  heroDescription: string;
  rating: number;
  accreditedBy: string;
  logoSrc: string;
  courseFeatures: string[];
  menuItems: string[];
  overviewTitle: string;
  overviewContent: string;
  learnings: string[];
  syllabusContent: string;
  courseDescription: string;
  courseDetailsContent: string[];
  whoShouldDescription: string;
  whoShouldTake: string[];
  prerequisitesDescription: string;
  prerequisites: string[];
  certificationTitle: string;
  certificationDescription: string;
  certificationImage: string;
  faq: {
    question: string;
    answer: string;
    points: string[];
  }[];
}

const CourseSchema: Schema = new Schema({
  _id: { type: String, default: uuidv4 },
  image: { type: String, required: true },
  title: { type: String, required: true },
  language: { type: String, required: true },
  duration: { type: String, required: true },
  link: { type: String, required: true },
  category: { type: String, ref: 'Category', required: true }, // String to match Category's _id
  heroImage: { type: String, required: true },
  heroTitle: { type: String },
  heroDescription: { type: String, required: true },
  rating: { type: Number, required: true },
  accreditedBy: { type: String, required: true },
  logoSrc: { type: String, required: true },
  tags:{type: [String], required: true},
  courseFeatures: { type: [String], required: true },
  overviewContent: { type: String, required: true },
  learnings: { type: [String], required: true },
  syllabusContent: { type: String, required: true },
  courseDescription: { type: String, required: true },
  courseDetailsContent: { type: [String], required: true },
  whoShouldDescription: { type: String, required: true },
  whoShouldTake: { type: [String], required: true },
  prerequisitesDescription: { type: String, required: true },
  prerequisites: { type: [String], required: true },
  certificationTitle: { type: String, required: true },
  certificationDescription: { type: String, required: true },
  certificationImage: { type: String, required: true },
  faq: [{
    question: { type: String, required: true },
    answer: { type: String, required: true },
    points: { type: [String], required: true },
  }],
});

export default mongoose.models.Course || mongoose.model<Course>('Course', CourseSchema);
