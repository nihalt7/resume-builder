import crypto from 'crypto';
import Razorpay from 'razorpay';
import { config } from '../config/index.js';
import { ResumePurchase } from '../models/ResumePurchase.js';
import { Payment } from '../models/Payment.js';
import { Resume } from '../models/Resume.js';

let razorpayClient: Razorpay | null = null;
if (config.razorpayKeyId && config.razorpayKeySecret) {
  razorpayClient = new Razorpay({
    key_id: config.razorpayKeyId,
    key_secret: config.razorpayKeySecret,
  });
}

export class PaymentService {
  /**
   * Check if a resume is already purchased by user
   */
  static async hasPurchasedResume(userId: string, resumeId: string): Promise<boolean> {
    const purchase = await ResumePurchase.findOne({
      userId,
      resumeId,
      paymentStatus: 'paid',
    });
    return !!purchase;
  }

  /**
   * Create Razorpay order for ₹9 (900 paise)
   */
  static async createOrder(userId: string, resumeId: string) {
    const resume = await Resume.findOne({ _id: resumeId, userId });
    if (!resume) {
      throw new Error('Resume not found or you do not have permission to access it.');
    }

    const alreadyPurchased = await this.hasPurchasedResume(userId, resumeId);
    if (alreadyPurchased) {
      return {
        alreadyPurchased: true,
        message: 'This resume has already been unlocked for unlimited downloads.',
        orderId: null,
        amount: 0,
        currency: 'INR',
      };
    }

    const amount = config.resumeDownloadPricePaise; // 900 paise (₹9)
    const currency = 'INR';
    const receipt = `rcpt_${resumeId.slice(-6)}_${Date.now().toString().slice(-6)}`;

    let orderId: string;

    if (razorpayClient) {
      const order = await razorpayClient.orders.create({
        amount,
        currency,
        receipt,
        notes: {
          userId,
          resumeId,
          resumeTitle: resume.title,
        },
      });
      orderId = order.id;
    } else {
      // In development when credentials are yet to be provided in .env
      orderId = `order_sim_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      console.log(`[Payment Notice] Razorpay live credentials not configured. Created simulated order: ${orderId}`);
    }

    // Record payment order in database
    await Payment.create({
      userId,
      resumeId,
      amount,
      currency,
      razorpayOrderId: orderId,
      status: 'created',
      metadata: { receipt, resumeTitle: resume.title },
    });

    return {
      alreadyPurchased: false,
      orderId,
      amount,
      currency,
      keyId: config.razorpayKeyId || 'rzp_test_mock_key',
      resumeTitle: resume.title,
    };
  }

  /**
   * Verify Razorpay Payment Signature and unlock downloads
   */
  static async verifyPayment(
    userId: string,
    resumeId: string,
    razorpayOrderId: string,
    razorpayPaymentId: string,
    razorpaySignature: string
  ) {
    const resume = await Resume.findOne({ _id: resumeId, userId });
    if (!resume) {
      throw new Error('Resume not found or access denied.');
    }

    // Server-side signature verification
    let isSignatureValid = false;

    if (config.razorpayKeySecret) {
      const generatedSignature = crypto
        .createHmac('sha256', config.razorpayKeySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      isSignatureValid = generatedSignature === razorpaySignature;
    } else {
      // Dev simulation fallback when keys pending
      console.log(`[Payment Notice] Verifying simulated payment in development for order ${razorpayOrderId}`);
      isSignatureValid = true;
    }

    if (!isSignatureValid) {
      await Payment.findOneAndUpdate(
        { razorpayOrderId },
        { status: 'failed', metadata: { error: 'Signature mismatch' } }
      );
      throw new Error('Payment verification failed: Invalid transaction signature.');
    }

    // Update payment record to captured
    await Payment.findOneAndUpdate(
      { razorpayOrderId },
      {
        razorpayPaymentId,
        signature: razorpaySignature,
        status: 'captured',
      },
      { upsert: true }
    );

    // Atomically create or update ResumePurchase
    const purchase = await ResumePurchase.findOneAndUpdate(
      { userId, resumeId },
      {
        userId,
        resumeId,
        razorpayOrderId,
        razorpayPaymentId,
        amount: config.resumeDownloadPricePaise,
        currency: 'INR',
        paymentStatus: 'paid',
        unlockedFormats: ['pdf', 'docx'],
      },
      { upsert: true, new: true }
    );

    return purchase;
  }

  /**
   * Handle Razorpay Webhook Event
   */
  static async handleWebhook(body: any, webhookSignature: string) {
    if (config.razorpayWebhookSecret) {
      const expectedSignature = crypto
        .createHmac('sha256', config.razorpayWebhookSecret)
        .update(JSON.stringify(body))
        .digest('hex');

      if (expectedSignature !== webhookSignature) {
        throw new Error('Invalid webhook signature');
      }
    }

    const event = body.event;
    if (event === 'payment.captured') {
      const paymentEntity = body.payload.payment.entity;
      const orderId = paymentEntity.order_id;
      const paymentId = paymentEntity.id;
      const notes = paymentEntity.notes || {};

      if (notes.userId && notes.resumeId) {
        await ResumePurchase.findOneAndUpdate(
          { userId: notes.userId, resumeId: notes.resumeId },
          {
            userId: notes.userId,
            resumeId: notes.resumeId,
            razorpayOrderId: orderId,
            razorpayPaymentId: paymentId,
            amount: paymentEntity.amount,
            currency: paymentEntity.currency,
            paymentStatus: 'paid',
            unlockedFormats: ['pdf', 'docx'],
          },
          { upsert: true }
        );
      }
    }

    return { received: true };
  }
}

