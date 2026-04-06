import express from 'express';
import { getReportCSV } from '../controllers/reportController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/download').get(protect, getReportCSV);

export default router;
