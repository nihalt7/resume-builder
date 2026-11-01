import mongoose, { Document, Schema } from 'mongoose';
import { ICoverLetter } from '../types/index.js';

export interface ICoverLetterModel extends Omit<ICoverLetter, '_id'>, Document {}

const CoverLetterSchema = new Schema<any>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    resumeId: { type: Schema.Types.ObjectId, ref: 'Resume', required: true, index: true },
    jobTitle: { type: String, required: true },
    companyName: { type: String, required: true },
    recipientName: { type: String, default: 'Hiring Manager' },
    content: {
      introduction: { type: String, required: true },
      relevantExperience: { type: String, required: true },
      skillsAlignment: { type: String, required: true },
      relevantAchievements: { type: String, required: true },
      closing: { type: String, required: true },
      fullLetterText: { type: String, required: true },
    },
    tone: {
      type: String,
      enum: ['professional', 'enthusiastic', 'concise', 'confident'],
      default: 'professional',
    },
  },
  { timestamps: true }
);

export const CoverLetter = mongoose.model<any>('CoverLetter', CoverLetterSchema);
