import { Router } from 'express';
import { PaymentController } from '../controllers/paymentController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// Public webhook endpoint from Razorpay
router.post('/webhook', PaymentController.webhook);

// Authenticated payment actions
router.post('/create-order', authenticate, PaymentController.createOrder);
router.post('/verify', authenticate, PaymentController.verifyPayment);
router.get('/status/:resumeId', authenticate, PaymentController.getPaymentStatus);
router.get('/history', authenticate, PaymentController.getPaymentHistory);

export default router;

