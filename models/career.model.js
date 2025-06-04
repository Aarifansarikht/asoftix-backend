import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema(
  {
    name: { type: String },
    age: { type: String },
    address: { type: String },
    experience: { type: String },
    qualification: { type: String },
    phone: { type: String },
    email: { type: String },
    resume: { type: String },
  },
  { versionKey: false, timestamps: true }
);

export const Careers = mongoose.model('Careers', careerSchema);