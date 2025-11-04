import express from 'express';
import { setBudget, getBudgetStatus } from '../controllers/budgetController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect both routes with middleware
router.put('/', authMiddleware, setBudget);
router.get('/', authMiddleware, getBudgetStatus);

export default router;