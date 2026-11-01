import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { Resume } from '../models/Resume.js';
import { ResumePurchase } from '../models/ResumePurchase.js';
import { PDFService } from '../services/pdfService.js';
import { DOCXService } from '../services/docxService.js';
import { sendError } from '../utils/response.js';

export class DownloadController {
  static async downloadPDF(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId } = req.params;

      // 1. Verify Resume ownership
      const resume = await Resume.findOne({ _id: resumeId, userId });
      if (!resume) {
        return sendError(res, 'Resume not found or access denied', 404);
      }

      // 2. Verify payment status (Strict ₹9 payment lock)
      const purchase = await ResumePurchase.findOne({
        userId,
        resumeId,
        paymentStatus: 'paid',
      });

      if (!purchase) {
        return sendError(
          res,
          'Payment required. Please complete the ₹9 download unlock to export your resume in PDF and DOCX.',
          402
        );
      }

      // 3. Generate dynamic PDF from latest saved data
      const pdfBuffer = await PDFService.generateResumePDF(resume.toObject());

      const sanitizedName = (resume.personalInfo.fullName || 'Resume')
        .replace(/[^a-zA-Z0-9_-]/g, '_');
      const filename = `${sanitizedName}_CraftCV_Resume.pdf`;

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', pdfBuffer.length);

      return res.status(200).send(pdfBuffer);
    } catch (err: any) {
      console.error('[PDF Download Error]:', err);
      return sendError(res, `Failed to generate PDF: ${err.message}`, 500);
    }
  }

  static async downloadDOCX(req: AuthRequest, res: Response) {
    try {
      const userId = req.user!.id;
      const { resumeId } = req.params;

      // 1. Verify Resume ownership
      const resume = await Resume.findOne({ _id: resumeId, userId });
      if (!resume) {
        return sendError(res, 'Resume not found or access denied', 404);
      }

      // 2. Verify payment status
      const purchase = await ResumePurchase.findOne({
        userId,
        resumeId,
        paymentStatus: 'paid',
      });

      if (!purchase) {
        return sendError(
          res,
          'Payment required. Please complete the ₹9 download unlock to export your resume in PDF and DOCX.',
          402
        );
      }

      // 3. Generate dynamic DOCX from latest saved data
      const docxBuffer = await DOCXService.generateResumeDOCX(resume.toObject());

      const sanitizedName = (resume.personalInfo.fullName || 'Resume')
        .replace(/[^a-zA-Z0-9_-]/g, '_');
      const filename = `${sanitizedName}_CraftCV_Resume.docx`;

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      );
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', docxBuffer.length);

      return res.status(200).send(docxBuffer);
    } catch (err: any) {
      console.error('[DOCX Download Error]:', err);
      return sendError(res, `Failed to generate DOCX: ${err.message}`, 500);
    }
  }
}

