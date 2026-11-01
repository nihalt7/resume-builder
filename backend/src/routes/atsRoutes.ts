import { Router } from 'express';
import { ATSController } from '../controllers/atsController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.post('/analyze', ATSController.analyze);
router.get('/reports/:resumeId', ATSController.getReports);

export default router;

