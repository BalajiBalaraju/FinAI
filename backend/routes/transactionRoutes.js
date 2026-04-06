import express from 'express';
import { check } from 'express-validator';
import {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from '../controllers/transactionController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validationMiddleware.js';

const router = express.Router();

// All routes require authentication
router.route('/')
  .get(protect, getTransactions)
  .post(protect, [
    check('amount', 'Amount must be a positive numeric value').isFloat({ min: 0.01 }),
    check('type', 'Type must be strictly defined as income or expense').isIn(['income', 'expense']),
    check('date', 'A valid date must be provided').optional().isISO8601()
  ], validate, addTransaction);

router.route('/:id')
  .put(protect, updateTransaction)
  .delete(protect, deleteTransaction);

export default router;
