import { Router } from 'express';
import { salaryController } from '../controllers/salary.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /salary:
 *   get:
 *     tags: [Salary]
 *     summary: Get salary report for all employees
 *     responses:
 *       200:
 *         description: List of all employee salaries
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SalaryResponse'
 */
router.get('/', authenticate, salaryController.getAllSalaries);

/**
 * @swagger
 * /salary/{employeeId}:
 *   get:
 *     tags: [Salary]
 *     summary: Get salary for a specific employee
 *     parameters:
 *       - in: path
 *         name: employeeId
 *         required: true
 *         schema:
 *           type: string
 *         description: Employee ID (EMP001) or MongoDB ObjectId
 *     responses:
 *       200:
 *         description: Employee salary details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/SalaryResponse'
 *       404:
 *         description: Employee not found
 */
router.get('/:employeeId', authenticate, salaryController.getEmployeeSalary);

export default router;
