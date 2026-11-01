import mongoose, { Document, Schema } from 'mongoose';
import { IPaymentRecord } from '../types/index.js';

export interface IPaymentModel extends Omit<IPaymentRecord, '_id'>, Document {}

const PaymentSchema = new Schema<any>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    resumeId: { type: Schema.Types.ObjectId, ref: 'Resume', required: true, index: true },
    amount: { type: Number, required: true }, // in paise
    currency: { type: String, default: 'INR' },
    razorpayOrderId: { type: String, required: true, index: true },
    razorpayPaymentId: { type: String },
    signature: { type: String },
    status: {
      type: String,
      enum: ['created', 'authorized', 'captured', 'refunded', 'failed'],
      default: 'created',
      index: true,
    },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Payment = mongoose.model<any>('Payment', PaymentSchema);
