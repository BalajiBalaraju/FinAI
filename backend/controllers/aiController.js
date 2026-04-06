import Transaction from '../models/Transaction.js';
import { generateFinancialInsights, chatWithAdvisor } from '../services/openaiService.js';

// @desc    Get AI generated financial insights
// @route   GET /api/ai/insights
// @access  Private
export const getInsights = async (req, res, next) => {
  try {
    // Only pull latest 50 for cost/token savings context window
    const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 }).limit(50);
    
    if (transactions.length === 0) {
      return res.status(200).json({
        success: true,
        data: "Not enough transactions to generate insights. Add some transactions to get started!"
      });
    }

    const insights = await generateFinancialInsights(transactions);

    res.status(200).json({
      success: true,
      data: insights
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Chat with AI Advisor
// @route   POST /api/ai/chat
// @access  Private
export const chat = async (req, res, next) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      res.status(400);
      throw new Error('Please provide a message');
    }

    const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 }).limit(50);
    
    const reply = await chatWithAdvisor(transactions, message);

    res.status(200).json({
      success: true,
      data: reply
    });
  } catch (error) {
    next(error);
  }
};
