import { Router } from 'express';
import { VersionController } from '../controllers/versionController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.use(authenticate);

router.get('/', VersionController.getVersions);
router.post('/', VersionController.createVersion);
router.get('/:id', VersionController.getVersionById);
router.delete('/:id', VersionController.deleteVersion);

export default router;

