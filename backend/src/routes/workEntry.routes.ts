import { Router } from 'express';
import { workEntryController } from '../controllers/workEntry.controller';
import { validate } from '../middlewares/validate';
import { createWorkEntrySchema } from '../validators/workEntry.validator';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /work-entries:
 *   post:
 *     tags: [Work Entries]
 *     summary: Create a new work entry
 *     description: Creates a work entry and updates diamond status based on work type
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [employeeId, diamondId, workType, quantity, ratePerPiece, date]
 *             properties:
 *               employeeId:
 *                 type: string
 *                 description: MongoDB ObjectId of the employee
 *               diamondId:
 *                 type: string
 *                 description: MongoDB ObjectId of the diamond
 *               workType:
 *                 type: string
 *                 enum: [Cutting, Polishing, Grading]
 *               quantity:
 *                 type: number
 *                 minimum: 1
 *                 example: 100
 *               ratePerPiece:
 *                 type: number
 *                 minimum: 0.01
 *                 example: 5
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2024-03-15"
 *     responses:
 *       201:
 *         description: Work entry created successfully. Diamond status updated.
 *       400:
 *         description: Validation error
 *       404:
 *         description: Employee or Diamond not found
 */
router.post('/', authenticate, validate(createWorkEntrySchema), workEntryController.create);

/**
 * @swagger
 * /work-entries:
 *   get:
 *     tags: [Work Entries]
 *     summary: Get all work entries with filters and pagination
 *     parameters:
 *       - in: query
 *         name: employeeId
 *         schema:
 *           type: string
 *         description: Filter by employee ObjectId
 *       - in: query
 *         name: workType
 *         schema:
 *           type: string
 *           enum: [Cutting, Polishing, Grading]
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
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
 *         description: List of work entries with pagination
 */
router.get('/', authenticate, workEntryController.getAll);

export default router;
