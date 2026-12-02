import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { Resume } from '../models/Resume.js';
// import { ResumePurchase } from '../models/ResumePurchase.js';
import { DocumentParserService } from '../services/documentParserService.js';
import { AIService } from '../services/aiService.js';
import { sendSuccess, sendError } from '../utils/response.js';

export class ResumeController {
  static async getAllResumes(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const resumes = await Resume.find({ userId }).sort({ updatedAt: -1 });

      /* --- PAYMENT CHECK DISABLED TEMPORARILY ---
      // Fetch purchase status for all user resumes in single query
      const purchases = await ResumePurchase.find({ userId, paymentStatus: 'paid' }).select('resumeId');
      const purchasedResumeIds = new Set(purchases.map(p => p.resumeId.toString()));

      const enrichedResumes = resumes.map(r => ({
        ...r.toObject(),
        isPurchased: purchasedResumeIds.has(r._id.toString()),
      }));
      ------------------------------------------- */

      // Unlock all resumes by default
      const enrichedResumes = resumes.map(r => ({
        ...r.toObject(),
        isPurchased: true,
      }));

      return sendSuccess(res, enrichedResumes);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async createResume(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const resumeData = req.body;

      const resume = await Resume.create({
        ...resumeData,
        userId,
        title: resumeData.title || 'Untitled Resume',
      });

      return sendSuccess(res, resume, 'Resume created successfully', 201);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getResumeById(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { id } = req.params;

      const resume = await Resume.findOne({ _id: id, userId });
      if (!resume) {
        return sendError(res, 'Resume not found', 404);
      }

      /* --- PAYMENT CHECK DISABLED TEMPORARILY ---
      const purchase = await ResumePurchase.findOne({ userId, resumeId: id, paymentStatus: 'paid' });

      return sendSuccess(res, {
        ...resume.toObject(),
        isPurchased: !!purchase,
      });
      ------------------------------------------- */

      return sendSuccess(res, {
        ...resume.toObject(),
        isPurchased: true,
      });
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async updateResume(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { id } = req.params;
      const updateData = req.body;

      // Ensure user owns resume
      const resume = await Resume.findOneAndUpdate(
        { _id: id, userId },
        { ...updateData, updatedAt: new Date() },
        { new: true, runValidators: true }
      );

      if (!resume) {
        return sendError(res, 'Resume not found or unauthorized', 404);
      }

      /* --- PAYMENT CHECK DISABLED TEMPORARILY ---
      const purchase = await ResumePurchase.findOne({ userId, resumeId: id, paymentStatus: 'paid' });

      return sendSuccess(res, {
        ...resume.toObject(),
        isPurchased: !!purchase,
      }, 'Resume updated successfully');
      ------------------------------------------- */

      return sendSuccess(res, {
        ...resume.toObject(),
        isPurchased: true,
      }, 'Resume updated successfully');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async deleteResume(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { id } = req.params;

      const deleted = await Resume.findOneAndDelete({ _id: id, userId });
      if (!deleted) {
        return sendError(res, 'Resume not found', 404);
      }

      return sendSuccess(res, null, 'Resume deleted successfully');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async importResume(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      if (!req.file) {
        return sendError(res, 'Please upload a PDF or DOCX file to import', 400);
      }

      // Step 1: Extract raw text from uploaded document
      const rawText = await DocumentParserService.extractText(
        req.file.buffer,
        req.file.mimetype,
        req.file.originalname
      );

      if (!rawText || rawText.length < 20) {
        return sendError(res, 'Could not extract readable text from document. Please ensure it is not scanned/empty.', 400);
      }

      // Step 2: Parse text via AI / heuristic parser into structured schema
      const parsedResume = await AIService.parseResumeText(rawText, userId);

      // Step 3: Save as new draft resume
      const newResume = await Resume.create({
        ...parsedResume,
        userId,
        title: parsedResume.title || `Imported: ${req.file.originalname.replace(/\.[^/.]+$/, '')}`,
      });

      return sendSuccess(
        res,
        newResume,
        'Resume successfully imported and parsed into structured editor',
        201
      );
    } catch (err: any) {
      console.error('[Import Error]:', err);
      return sendError(res, `Resume import failed: ${err.message}`, 500);
    }
  }
}
