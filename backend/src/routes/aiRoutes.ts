import { Router } from 'express';
import { AIController } from '../controllers/aiController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post('/analyze-job', AIController.analyzeJob);
router.post('/tailor-resume', AIController.tailorResume);
router.post('/refine-resume', AIController.refineResume);
router.post('/generate-cover-letter', AIController.generateCoverLetter);

export default router;

