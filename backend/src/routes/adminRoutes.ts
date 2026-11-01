import { Router } from 'express';
import { AdminController } from '../controllers/adminController.js';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/admin.js';

const router = Router();

// Guarded by authentication and Admin role
router.use(authenticate, requireAdmin);

router.get('/dashboard', AdminController.getDashboard);
router.get('/users', AdminController.getUsers);
router.put('/users/:id', AdminController.updateUser);
router.get('/payments', AdminController.getPayments);
router.get('/ai-analytics', AdminController.getAIAnalytics);
router.get('/settings', AdminController.getSettings);
router.post('/settings', AdminController.updateSetting);

export default router;

