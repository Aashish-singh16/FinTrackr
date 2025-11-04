import express from 'express';
import { getSpendingSummary } from '../controllers/analyticsController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// This will create a new endpoint at GET /api/analytics/summary
router.get('/summary', authMiddleware, getSpendingSummary);

export default router;