import { Router } from 'express';
import authRoutes from './authRoutes.js';
import resumeRoutes from './resumeRoutes.js';
import aiRoutes from './aiRoutes.js';
import atsRoutes from './atsRoutes.js';
import versionRoutes from './versionRoutes.js';
import paymentRoutes from './paymentRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/resumes', resumeRoutes);
router.use('/ai', aiRoutes);
router.use('/ats', atsRoutes);
router.use('/versions', versionRoutes);
router.use('/payments', paymentRoutes);
router.use('/admin', adminRoutes);

export default router;

