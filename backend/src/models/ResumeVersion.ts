import mongoose, { Document, Schema } from 'mongoose';
import { IResumeVersion } from '../types/index.js';

export interface IResumeVersionModel extends Omit<IResumeVersion, '_id'>, Document {}

const ResumeVersionSchema = new Schema<any>(
  {
    resumeId: { type: Schema.Types.ObjectId, ref: 'Resume', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    versionName: { type: String, required: true },
    targetJobTitle: { type: String, required: true },
    targetCompany: { type: String, required: true },
    jobDescriptionText: { type: String },
    resumeSnapshot: { type: Schema.Types.Mixed, required: true },
    atsScore: { type: Number },
    matchedKeywords: [{ type: String }],
    missingKeywords: [{ type: String }],
    coverLetterId: { type: Schema.Types.ObjectId, ref: 'CoverLetter' },
  },
  { timestamps: true }
);

export const ResumeVersion = mongoose.model<any>('ResumeVersion', ResumeVersionSchema);
