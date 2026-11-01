import mongoose, { Document, Schema } from 'mongoose';
import { IJobDescription } from '../types/index.js';

export interface IJobDescriptionModel extends Omit<IJobDescription, '_id'>, Document {}

const JobDescriptionSchema = new Schema<any>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    company: { type: String, required: true },
    rawText: { type: String, required: true },
    requiredExperience: { type: String, default: '' },
    requiredQualifications: [{ type: String }],
    preferredQualifications: [{ type: String }],
    technicalSkills: [{ type: String }],
    softSkills: [{ type: String }],
    responsibilities: [{ type: String }],
    importantKeywords: [{ type: String }],
  },
  { timestamps: true }
);

export const JobDescription = mongoose.model<any>('JobDescription', JobDescriptionSchema);
