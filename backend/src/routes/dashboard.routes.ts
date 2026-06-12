import { Router } from 'express';
import { dashboardController } from '../controllers/dashboard.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get dashboard statistics
 *     responses:
 *       200:
 *         description: Dashboard KPI statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/DashboardStats'
 */
router.get('/', authenticate, dashboardController.getStats);

/**
 * @swagger
 * /dashboard/charts:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get chart data for dashboard
 *     responses:
 *       200:
 *         description: Chart data including work type distribution and monthly salary
 */
router.get('/charts', authenticate, dashboardController.getChartData);

/**
 * @swagger
 * /dashboard/stats:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get aggregated dashboard statistics and charts
 *     responses:
 *       200:
 *         description: Dashboard aggregated data
 */
router.get('/stats', authenticate, dashboardController.getAggregatedStats);

export default router;
