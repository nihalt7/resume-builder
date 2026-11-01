import dotenv from 'dotenv';
import path from 'path';

// Load backend/.env if running from root or backend directory
dotenv.config({ path: path.resolve(process.cwd(), 'backend/.env') });
dotenv.config(); // fallback to default .env

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/craftcv',
  jwtSecret: process.env.JWT_SECRET || 'craftcv-super-secret-jwt-key-production-ready-2026',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET || '',
  resumeDownloadPriceINR: 9, // ₹9 INR
  resumeDownloadPricePaise: 900, // 900 paise
};
