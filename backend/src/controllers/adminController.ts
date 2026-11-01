import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { User } from '../models/User.js';
import { Resume } from '../models/Resume.js';
import { ResumePurchase } from '../models/ResumePurchase.js';
import { Payment } from '../models/Payment.js';
import { AIUsageLog } from '../models/AIUsageLog.js';
import { AdminSetting } from '../models/AdminSetting.js';
import { sendSuccess, sendError } from '../utils/response.js';

export class AdminController {
  static async getDashboard(req: AuthRequest, res: Response) {
    try {
      const [totalUsers, totalResumes, totalPurchases, payments, aiLogs] = await Promise.all([
        User.countDocuments(),
        Resume.countDocuments(),
        ResumePurchase.countDocuments({ paymentStatus: 'paid' }),
        Payment.find({ status: 'captured' }).select('amount createdAt'),
        AIUsageLog.countDocuments(),
      ]);

      const totalRevenuePaise = payments.reduce((acc, p) => acc + (p.amount || 0), 0);
      const totalRevenueINR = totalRevenuePaise / 100;

      const recentUsers = await User.find().select('-passwordHash').sort({ createdAt: -1 }).limit(5);
      const recentPurchases = await ResumePurchase.find({ paymentStatus: 'paid' })
        .populate('userId', 'name email')
        .populate('resumeId', 'title')
        .sort({ createdAt: -1 })
        .limit(10);

      return sendSuccess(res, {
        stats: {
          totalUsers,
          totalResumes,
          totalPurchases,
          totalRevenueINR,
          totalRevenuePaise,
          totalAIOperations: aiLogs,
        },
        recentUsers,
        recentPurchases,
      });
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getUsers(req: AuthRequest, res: Response) {
    try {
      const page = parseInt(req.query.page as string || '1', 10);
      const limit = parseInt(req.query.limit as string || '20', 10);
      const skip = (page - 1) * limit;

      const [users, total] = await Promise.all([
        User.find().select('-passwordHash').sort({ createdAt: -1 }).skip(skip).limit(limit),
        User.countDocuments(),
      ]);

      return sendSuccess(res, {
        users,
        pagination: {
          total,
          page,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async updateUser(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { role, credits, isEmailVerified } = req.body;

      const updated = await User.findByIdAndUpdate(
        id,
        { role, credits, isEmailVerified },
        { new: true }
      ).select('-passwordHash');

      if (!updated) {
        return sendError(res, 'User not found', 404);
      }

      return sendSuccess(res, updated, 'User updated successfully');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getPayments(req: AuthRequest, res: Response) {
    try {
      const payments = await Payment.find()
        .populate('userId', 'name email')
        .populate('resumeId', 'title')
        .sort({ createdAt: -1 })
        .limit(100);

      return sendSuccess(res, payments);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getAIAnalytics(req: AuthRequest, res: Response) {
    try {
      const featureBreakdown = await AIUsageLog.aggregate([
        {
          $group: {
            _id: '$feature',
            totalCalls: { $sum: 1 },
            totalTokens: { $sum: '$tokensUsed' },
          },
        },
      ]);

      const recentLogs = await AIUsageLog.find()
        .populate('userId', 'name email')
        .sort({ createdAt: -1 })
        .limit(50);

      return sendSuccess(res, {
        featureBreakdown,
        recentLogs,
      });
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getSettings(req: AuthRequest, res: Response) {
    try {
      const settings = await AdminSetting.find();
      return sendSuccess(res, settings);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async updateSetting(req: AuthRequest, res: Response) {
    try {
      const { key, value, description } = req.body;
      const setting = await AdminSetting.findOneAndUpdate(
        { key },
        { value, description, updatedAt: new Date() },
        { upsert: true, new: true }
      );
      return sendSuccess(res, setting, 'Setting saved');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }
}

