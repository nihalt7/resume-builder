import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { PaymentService } from '../services/paymentService.js';
import { ResumePurchase } from '../models/ResumePurchase.js';
import { Payment } from '../models/Payment.js';
import { sendSuccess, sendError } from '../utils/response.js';

export class PaymentController {
  static async createOrder(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId } = req.body;

      if (!resumeId) {
        return sendError(res, 'Resume ID is required', 400);
      }

      const orderData = await PaymentService.createOrder(userId, resumeId);
      return sendSuccess(res, orderData, 'Order initialized');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async verifyPayment(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

      if (!resumeId || !razorpayOrderId || !razorpayPaymentId) {
        return sendError(res, 'Missing payment verification credentials', 400);
      }

      const purchase = await PaymentService.verifyPayment(
        userId,
        resumeId,
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature
      );

      return sendSuccess(
        res,
        purchase,
        'Payment verified successfully. Unlimited PDF and DOCX downloads are now unlocked for this resume!'
      );
    } catch (err: any) {
      return sendError(res, err.message, 400);
    }
  }

  static async getPaymentStatus(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId } = req.params;

      const isPurchased = await PaymentService.hasPurchasedResume(userId, resumeId);
      return sendSuccess(res, {
        isPurchased,
        resumeId,
        unlockedFormats: isPurchased ? ['pdf', 'docx'] : [],
        priceINR: 9,
      });
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getPaymentHistory(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const purchases = await ResumePurchase.find({ userId })
        .populate('resumeId', 'title templateId')
        .sort({ createdAt: -1 });

      return sendSuccess(res, purchases);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async webhook(req: Request, res: Response) {
    try {
      const signature = (req.headers['x-razorpay-signature'] as string) || '';
      const result = await PaymentService.handleWebhook(req.body, signature);
      return res.status(200).json(result);
    } catch (err: any) {
      console.error('[Razorpay Webhook Error]:', err.message);
      return res.status(400).json({ error: err.message });
    }
  }
}

