
import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export interface ICorporate extends Document {
  _id: string; 
  fullName: string;
  email: string;
  phoneNumber: string;
  companyName: string;
  designation: string;
  query: string;
}

const CorporateSchema: Schema = new Schema({
  _id: {
    type: String,
    default: uuidv4,  
  },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  companyName: { type: String, required: true },
  designation: { type: String, required: true },
  query: { type: String, required: true },
});

export default mongoose.models.Corporate || mongoose.model<ICorporate>('Corporate', CorporateSchema);
