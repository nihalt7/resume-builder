import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { AIService } from '../services/aiService.js';
import { ATSService } from '../services/atsService.js';
import { Resume } from '../models/Resume.js';
import { JobDescription } from '../models/JobDescription.js';
import { ResumeVersion } from '../models/ResumeVersion.js';
import { CoverLetter } from '../models/CoverLetter.js';
import { sendSuccess, sendError } from '../utils/response.js';

export class AIController {
  static async analyzeJob(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { rawText, title, company } = req.body;

      if (!rawText || rawText.trim().length < 20) {
        return sendError(res, 'Please provide a valid job description text (minimum 20 characters)', 400);
      }

      const analyzed = await AIService.analyzeJobDescription(rawText, userId);

      // Save job description for user reuse
      const jobDescRecord = await JobDescription.create({
        userId,
        title: title || analyzed.title,
        company: company || analyzed.company,
        rawText,
        requiredExperience: analyzed.requiredExperience,
        requiredQualifications: analyzed.requiredQualifications || [],
        preferredQualifications: analyzed.preferredQualifications || [],
        technicalSkills: analyzed.technicalSkills || [],
        softSkills: analyzed.softSkills || [],
        responsibilities: analyzed.responsibilities || [],
        importantKeywords: analyzed.importantKeywords || [],
      });

      return sendSuccess(res, {
        jobDescription: jobDescRecord,
        analysis: analyzed,
      }, 'Job description analyzed successfully');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async tailorResume(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId, jobDescriptionText, targetJobTitle, targetCompany } = req.body;

      if (!resumeId || !jobDescriptionText) {
        return sendError(res, 'Resume ID and Job Description text are required', 400);
      }

      const originalResume = await Resume.findOne({ _id: resumeId, userId });
      if (!originalResume) {
        return sendError(res, 'Resume not found', 404);
      }

      // Step 1: AI Tailoring
      const tailoredResumeData = await AIService.tailorResume(
        originalResume.toObject(),
        jobDescriptionText,
        userId
      );

      // Step 2: Compute ATS Score for tailored resume
      const atsResult = ATSService.calculateATSScore({
        resume: tailoredResumeData,
        jobDescription: {
          title: targetJobTitle || 'Software Engineer',
          company: targetCompany || 'Company',
          rawText: jobDescriptionText,
        },
      });

      // Step 3: Save as a separate ResumeVersion record (Never overwrite base resume)
      const version = await ResumeVersion.create({
        resumeId,
        userId,
        versionName: `${targetJobTitle || 'Tailored'} - ${targetCompany || 'Application'}`,
        targetJobTitle: targetJobTitle || 'Target Role',
        targetCompany: targetCompany || 'Target Company',
        jobDescriptionText,
        resumeSnapshot: tailoredResumeData,
        atsScore: atsResult.overallScore,
        matchedKeywords: atsResult.matchedKeywords,
        missingKeywords: atsResult.missingKeywords,
      });

      return sendSuccess(
        res,
        {
          version,
          tailoredResume: tailoredResumeData,
          atsReport: atsResult,
        },
        'Resume successfully tailored and saved as a new version'
      );
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async refineResume(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { action, text, context } = req.body;

      if (!action || !text) {
        return sendError(res, 'Refinement action and text are required', 400);
      }

      const refinement = await AIService.refineSection(action, text, context, userId);
      return sendSuccess(res, refinement, 'Text refined successfully');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async generateCoverLetter(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId, jobTitle, companyName, jobDescription, tone } = req.body;

      if (!resumeId || !jobTitle || !companyName) {
        return sendError(res, 'Resume ID, Job Title, and Company Name are required', 400);
      }

      const resume = await Resume.findOne({ _id: resumeId, userId });
      if (!resume) {
        return sendError(res, 'Resume not found', 404);
      }

      const letterContent = await AIService.generateCoverLetter(
        resume.toObject(),
        jobTitle,
        companyName,
        jobDescription || '',
        tone || 'professional',
        userId
      );

      const savedLetter = await CoverLetter.create({
        userId,
        resumeId,
        jobTitle,
        companyName,
        content: letterContent,
        tone: tone || 'professional',
      });

      return sendSuccess(res, savedLetter, 'Cover letter generated successfully');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }
}

