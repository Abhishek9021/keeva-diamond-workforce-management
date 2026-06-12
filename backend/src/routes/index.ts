import { Router } from 'express';
import authRoutes from './auth.routes';
import employeeRoutes from './employee.routes';
import diamondRoutes from './diamond.routes';
import workEntryRoutes from './workEntry.routes';
import salaryRoutes from './salary.routes';
import dashboardRoutes from './dashboard.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/employees', employeeRoutes);
router.use('/diamonds', diamondRoutes);
router.use('/work-entries', workEntryRoutes);
router.use('/salary', salaryRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
