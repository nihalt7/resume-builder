import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { ResumeVersion } from '../models/ResumeVersion.js';
import { Resume } from '../models/Resume.js';
import { sendSuccess, sendError } from '../utils/response.js';

export class VersionController {
  static async getVersions(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId } = req.query;

      const filter: any = { userId };
      if (resumeId) {
        filter.resumeId = resumeId;
      }

      const versions = await ResumeVersion.find(filter).sort({ createdAt: -1 });
      return sendSuccess(res, versions);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async getVersionById(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { id } = req.params;

      const version = await ResumeVersion.findOne({ _id: id, userId });
      if (!version) {
        return sendError(res, 'Resume version not found', 404);
      }

      return sendSuccess(res, version);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async createVersion(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId, versionName, targetJobTitle, targetCompany, resumeSnapshot } = req.body;

      const version = await ResumeVersion.create({
        userId,
        resumeId,
        versionName: versionName || 'Untitled Version',
        targetJobTitle: targetJobTitle || 'Software Professional',
        targetCompany: targetCompany || 'Company',
        resumeSnapshot,
      });

      return sendSuccess(res, version, 'Version saved', 201);
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }

  static async deleteVersion(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { id } = req.params;

      const deleted = await ResumeVersion.findOneAndDelete({ _id: id, userId });
      if (!deleted) {
        return sendError(res, 'Version not found', 404);
      }

      return sendSuccess(res, null, 'Version deleted');
    } catch (err: any) {
      return sendError(res, err.message, 500);
    }
  }
}

