import { Router } from 'express';
import { ResumeController } from '../controllers/resumeController.js';
import { DownloadController } from '../controllers/downloadController.js';
import { authenticate } from '../middleware/auth.js';
import { uploadResumeFile } from '../middleware/upload.js';

const router = Router();

// Protected resume operations
router.use(authenticate);

router.get('/', ResumeController.getAllResumes);
router.post('/', ResumeController.createResume);
router.post('/import', uploadResumeFile.single('file'), ResumeController.importResume);
router.get('/:id', ResumeController.getResumeById);
router.put('/:id', ResumeController.updateResume);
router.delete('/:id', ResumeController.deleteResume);

// Download endpoints strictly guarded by authentication and ₹9 purchase
router.get('/:resumeId/download/pdf', DownloadController.downloadPDF);
router.get('/:resumeId/download/docx', DownloadController.downloadDOCX);

export default router;

