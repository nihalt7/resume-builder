import mongoose, { Document, Schema } from 'mongoose';
import { IAIUsageLog } from '../types/index.js';

export interface IAIUsageLogModel extends Omit<IAIUsageLog, '_id'>, Document {}

const AIUsageLogSchema = new Schema<any>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    feature: {
      type: String,
      enum: ['parse', 'tailor', 'ats', 'refine', 'cover_letter'],
      required: true,
      index: true,
    },
    tokensUsed: { type: Number, default: 0 },
    aiModel: { type: String, default: 'gpt-4o-mini' },
    success: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const AIUsageLog = mongoose.model<any>('AIUsageLog', AIUsageLogSchema);
