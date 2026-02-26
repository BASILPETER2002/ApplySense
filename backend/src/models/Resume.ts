import mongoose, { Document, Schema } from 'mongoose';

export interface IResume extends Document {
  userId: mongoose.Types.ObjectId;
  parsedData: any; // generic structure for extracted skills/experiences
  embedding?: number[]; // vector
  version: number;
  uploadedAt: Date;
}

const ResumeSchema: Schema = new Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  parsedData: { type: Schema.Types.Mixed }, // flexible JSON for parsed skills, education, etc.
  embedding: { type: [Number] },
  version: { type: Number, default: 1 },
  uploadedAt: { type: Date, default: Date.now }
});

export const Resume = mongoose.model<IResume>('Resume', ResumeSchema);
