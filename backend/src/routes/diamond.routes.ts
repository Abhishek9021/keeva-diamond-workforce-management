import { Router } from 'express';
import { diamondController } from '../controllers/diamond.controller';
import { validate } from '../middlewares/validate';
import { createDiamondSchema } from '../validators/diamond.validator';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * /diamonds:
 *   post:
 *     tags: [Diamonds]
 *     summary: Create a new diamond
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [diamondCode, caratWeight]
 *             properties:
 *               diamondCode:
 *                 type: string
 *                 example: DIA001
 *               caratWeight:
 *                 type: number
 *                 example: 2.5
 *               status:
 *                 type: string
 *                 enum: [Pending, In Progress, Completed]
 *                 default: Pending
 *     responses:
 *       201:
 *         description: Diamond created successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Diamond code already exists
 */
router.post('/', authenticate, validate(createDiamondSchema), diamondController.create);

/**
 * @swagger
 * /diamonds:
 *   get:
 *     tags: [Diamonds]
 *     summary: Get all diamonds with search, filter, and pagination
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by diamond code
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Pending, In Progress, Completed]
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
 *         description: List of diamonds with pagination
 */
router.get('/', authenticate, diamondController.getAll);

/**
 * @swagger
 * /diamonds/list:
 *   get:
 *     tags: [Diamonds]
 *     summary: Get all diamonds (no pagination, for dropdowns)
 *     responses:
 *       200:
 *         description: Complete list of diamonds
 */
router.get('/list', authenticate, diamondController.getAllList);

/**
 * @swagger
 * /diamonds/{id}:
 *   get:
 *     tags: [Diamonds]
 *     summary: Get diamond by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Diamond details
 *       404:
 *         description: Diamond not found
 */
router.get('/:id', authenticate, diamondController.getById);

export default router;
