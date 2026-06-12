import { Router } from 'express';
import { employeeController } from '../controllers/employee.controller';
import { validate } from '../middlewares/validate';
import { createEmployeeSchema } from '../validators/employee.validator';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /employees:
 *   post:
 *     tags: [Employees]
 *     summary: Create a new employee
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [employeeId, name, department, joiningDate]
 *             properties:
 *               employeeId:
 *                 type: string
 *                 example: EMP001
 *               name:
 *                 type: string
 *                 example: Rajesh Kumar
 *               department:
 *                 type: string
 *                 example: Cutting
 *               joiningDate:
 *                 type: string
 *                 format: date
 *                 example: "2024-01-15"
 *     responses:
 *       201:
 *         description: Employee created successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Employee ID already exists
 */
router.post('/', authenticate, validate(createEmployeeSchema), employeeController.create);

/**
 * @swagger
 * /employees:
 *   get:
 *     tags: [Employees]
 *     summary: Get all employees with search and pagination
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name, employee ID, or department
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: List of employees with pagination
 */
router.get('/', authenticate, employeeController.getAll);

/**
 * @swagger
 * /employees/list:
 *   get:
 *     tags: [Employees]
 *     summary: Get all employees (no pagination, for dropdowns)
 *     responses:
 *       200:
 *         description: Complete list of employees
 */
router.get('/list', authenticate, employeeController.getAllList);

/**
 * @swagger
 * /employees/{id}:
 *   get:
 *     tags: [Employees]
 *     summary: Get employee by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Employee details
 *       404:
 *         description: Employee not found
 */
router.get('/:id', authenticate, employeeController.getById);

export default router;
