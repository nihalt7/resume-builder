import mongoose, { Document, Schema } from 'mongoose';
import { IResumePurchase } from '../types/index.js';

export interface IResumePurchaseModel extends Omit<IResumePurchase, '_id'>, Document {}

const ResumePurchaseSchema = new Schema<any>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    resumeId: { type: Schema.Types.ObjectId, ref: 'Resume', required: true, index: true },
    razorpayOrderId: { type: String, required: true },
    razorpayPaymentId: { type: String, required: true },
    amount: { type: Number, default: 900 }, // in paise (₹9)
    currency: { type: String, default: 'INR' },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'paid',
    },
    unlockedFormats: {
      type: [String],
      enum: ['pdf', 'docx'],
      default: ['pdf', 'docx'],
    },
  },
  { timestamps: true }
);

ResumePurchaseSchema.index({ userId: 1, resumeId: 1 }, { unique: true });

export const ResumePurchase = mongoose.model<any>('ResumePurchase', ResumePurchaseSchema);
