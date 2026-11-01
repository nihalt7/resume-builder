import mongoose, { Document, Schema } from 'mongoose';
import { IATSReport } from '../types/index.js';

export interface IATSReportModel extends Omit<IATSReport, '_id'>, Document {}

const ATSReportSchema = new Schema<any>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    resumeId: { type: Schema.Types.ObjectId, ref: 'Resume', required: true, index: true },
    jobDescriptionId: { type: Schema.Types.ObjectId, ref: 'JobDescription' },
    overallScore: { type: Number, required: true },
    breakdown: {
      keywordMatchScore: { type: Number, required: true },
      skillsMatchScore: { type: Number, required: true },
      experienceScore: { type: Number, required: true },
      educationScore: { type: Number, required: true },
      roleAlignmentScore: { type: Number, required: true },
    },
    matchedKeywords: [{ type: String }],
    missingKeywords: [{ type: String }],
    partiallyMatchedKeywords: [{ type: String }],
    skillsGaps: [{ type: String }],
    improvementSuggestions: [{ type: String }],
  },
  { timestamps: true }
);

export const ATSReport = mongoose.model<any>('ATSReport', ATSReportSchema);
