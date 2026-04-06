import express from 'express';
import { getInsights, chat } from '../controllers/aiController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/insights').get(protect, getInsights);
router.route('/chat').post(protect, chat);

export default router;
