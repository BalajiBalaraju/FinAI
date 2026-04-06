import express from 'express';
import { getGoals, createGoal, fundGoal, deleteGoal } from '../controllers/goalController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getGoals).post(protect, createGoal);
router.route('/:id').delete(protect, deleteGoal);
router.route('/:id/fund').post(protect, fundGoal);

export default router;
