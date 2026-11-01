import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { TokenPayload } from '../utils/jwt.js';
import { sendError } from '../utils/response.js';
import { User } from '../models/User.js';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: 'user' | 'admin';
    email: string;
  };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let token = req.cookies?.token;

    if (!token && req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      sendError(res, 'Authentication required. Please log in.', 401);
      return;
    }

    const decoded = jwt.verify(token, config.jwtSecret) as TokenPayload;
    
    // Verify user still exists in database
    const userExists = await User.findById(decoded.userId).select('_id role email');
    if (!userExists) {
      sendError(res, 'User session expired or user no longer exists.', 401);
      return;
    }

    req.user = {
      id: userExists._id.toString(),
      role: userExists.role,
      email: userExists.email,
    };

    next();
  } catch (error: any) {
    sendError(res, 'Invalid or expired token', 401);
  }
};

