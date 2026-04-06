import express from 'express';
import { getAnalyticsSummary, getPredictions } from '../controllers/analyticsController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Get the main analytics dataset
router.route('/').get(protect, getAnalyticsSummary);
router.route('/predictions').get(protect, getPredictions);

export default router;
