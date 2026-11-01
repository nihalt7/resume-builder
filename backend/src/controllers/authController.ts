import { Request, Response } from 'express';
import crypto from 'crypto';
import { User } from '../models/User.js';
import { generateToken, setAuthCookie, clearAuthCookie } from '../utils/jwt.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { AuthRequest } from '../middleware/auth.js';

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return sendError(res, 'Name, email and password are required', 400);
      }

      if (password.length < 6) {
        return sendError(res, 'Password must be at least 6 characters long', 400);
      }

      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return sendError(res, 'An account with this email already exists', 409);
      }

      const user = new User({
        name,
        email: email.toLowerCase(),
        passwordHash: password,
        role: email.toLowerCase().includes('admin') ? 'admin' : 'user', // convenience for testing
      });

      await user.save();

      const token = generateToken({
        userId: user._id.toString(),
        role: user.role,
        email: user.email,
      });

      setAuthCookie(res, token);

      return sendSuccess(
        res,
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            credits: user.credits,
          },
          token,
        },
        'Registration successful',
        201
      );
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return sendError(res, 'Email and password are required', 400);
      }

      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return sendError(res, 'Invalid credentials', 401);
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return sendError(res, 'Invalid credentials', 401);
      }

      const token = generateToken({
        userId: user._id.toString(),
        role: user.role,
        email: user.email,
      });

      setAuthCookie(res, token);

      return sendSuccess(
        res,
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            credits: user.credits,
          },
          token,
        },
        'Login successful'
      );
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async googleAuth(req: Request, res: Response) {
    try {
      const { credential, email, name, googleId, avatar } = req.body;
      if (!email) {
        return sendError(res, 'Google email is required', 400);
      }

      let user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        user = await User.create({
          name: name || email.split('@')[0],
          email: email.toLowerCase(),
          googleId: googleId || `goog_${Date.now()}`,
          avatar: avatar || '',
          isEmailVerified: true,
          role: 'user',
        });
      }

      const token = generateToken({
        userId: user._id.toString(),
        role: user.role,
        email: user.email,
      });

      setAuthCookie(res, token);

      return sendSuccess(
        res,
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            credits: user.credits,
          },
          token,
        },
        'Google authentication successful'
      );
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getMe(req: AuthRequest, res: Response) {
    try {
      if (!req.user) {
        return sendError(res, 'Not authenticated', 401);
      }

      const user = await User.findById(req.user.id).select('-passwordHash');
      if (!user) {
        return sendError(res, 'User not found', 404);
      }

      return sendSuccess(res, { user });
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async forgotPassword(req: Request, res: Response) {
    try {
      const { email } = req.body;
      const user = await User.findOne({ email: email?.toLowerCase() });
      if (!user) {
        // Return success even if not found to prevent user enumeration
        return sendSuccess(res, null, 'If this email is registered, password reset instructions have been sent.');
      }

      const resetToken = crypto.randomBytes(32).toString('hex');
      user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
      user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
      await user.save();

      // In production, send via email provider. In local dev, return simulation link
      return sendSuccess(res, { resetToken }, 'Password reset instructions generated.');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async resetPassword(req: Request, res: Response) {
    try {
      const { token, newPassword } = req.body;
      if (!token || !newPassword || newPassword.length < 6) {
        return sendError(res, 'Valid reset token and minimum 6 character password required', 400);
      }

      const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
      const user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: new Date() },
      });

      if (!user) {
        return sendError(res, 'Password reset token is invalid or has expired', 400);
      }

      user.passwordHash = newPassword;
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save();

      return sendSuccess(res, null, 'Password has been reset successfully. Please log in with your new password.');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async logout(req: Request, res: Response) {
    clearAuthCookie(res);
    return sendSuccess(res, null, 'Logged out successfully');
  }
}

