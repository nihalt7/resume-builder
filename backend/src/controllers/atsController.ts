import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { ATSService } from '../services/atsService.js';
import { Resume } from '../models/Resume.js';
import { ATSReport } from '../models/ATSReport.js';
import { sendSuccess, sendError } from '../utils/response.js';

export class ATSController {
  static async analyze(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId, jobDescription } = req.body;

      if (!resumeId || !jobDescription || !jobDescription.rawText) {
        return sendError(res, 'Resume ID and Job Description details are required', 400);
      }

      const resume = await Resume.findOne({ _id: resumeId, userId });
      if (!resume) {
        return sendError(res, 'Resume not found', 404);
      }

      const atsOutput = ATSService.calculateATSScore({
        resume: resume.toObject(),
        jobDescription,
      });

      const report = await ATSReport.create({
        userId,
        resumeId,
        overallScore: atsOutput.overallScore,
        breakdown: atsOutput.breakdown,
        matchedKeywords: atsOutput.matchedKeywords,
        missingKeywords: atsOutput.missingKeywords,
        partiallyMatchedKeywords: atsOutput.partiallyMatchedKeywords,
        skillsGaps: atsOutput.skillsGaps,
        improvementSuggestions: atsOutput.improvementSuggestions,
      });

      return sendSuccess(res, report, 'ATS analysis completed');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getReports(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId } = req.params;

      const reports = await ATSReport.find({ userId, resumeId }).sort({ createdAt: -1 });
      return sendSuccess(res, reports);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }
}

