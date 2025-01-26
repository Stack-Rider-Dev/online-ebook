import mongoose, { Document, Schema } from "mongoose";
import { v4 as uuidv4 } from 'uuid';


export interface IEnquiry extends Document {
    _id:string;
  fullName: string;
  email: string;
  phoneNumber: string;
  companyName?: string;
  designation?: string;
  query: string;
}


const EnquirySchema: Schema = new Schema({
    _id: {
        type: String,
        default: uuidv4,
    },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  companyName: { type: String },
  designation: { type: String },
  query: { type: String, required: true },
});


const Enquiry = mongoose.models.Enquiry || mongoose.model<IEnquiry>("Enquiry", EnquirySchema);

export default Enquiry;
