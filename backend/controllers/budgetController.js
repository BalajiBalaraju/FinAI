import Budget from '../models/Budget.js';
import Transaction from '../models/Transaction.js';

// @desc    Get user budgets with calculated usage
// @route   GET /api/budgets
// @access  Private
export const getBudgets = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const currentMonth = month ? parseInt(month) : new Date().getMonth() + 1;
    const currentYear = year ? parseInt(year) : new Date().getFullYear();

    const budgets = await Budget.find({ user: req.user._id, month: currentMonth, year: currentYear });

    // Calculate usage dynamically for each fetched budget
    const budgetStatus = await Promise.all(
      budgets.map(async (b) => {
        const startDate = new Date(currentYear, currentMonth - 1, 1);
        const endDate = new Date(currentYear, currentMonth, 0, 23, 59, 59);

        // Aggregate actual strictly-matching expenses within the time period
        const spentQuery = await Transaction.aggregate([
          {
            $match: {
              user: req.user._id,
              type: 'expense',
              category: b.category,
              date: { $gte: startDate, $lte: endDate }
            }
          },
          { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);

        const spent = spentQuery.length > 0 ? spentQuery[0].total : 0;
        const percentage = (spent / b.limit) * 100;
        
        let alert = null;
        if (percentage >= 100) alert = 'danger';
        else if (percentage >= 80) alert = 'warning';

        return {
          _id: b._id,
          category: b.category,
          limit: b.limit,
          spent,
          percentage: parseFloat(percentage.toFixed(2)),
          alert
        };
      })
    );

    res.status(200).json({ success: true, data: budgetStatus });
  } catch (err) {
    next(err);
  }
};

// @desc    Create or update a budget
// @route   POST /api/budgets
// @access  Private
export const setBudget = async (req, res, next) => {
  try {
    const { category, limit, month, year } = req.body;
    
    if (!category || !limit) {
      res.status(400);
      throw new Error('Please provide category and limit');
    }

    const currentMonth = month ? parseInt(month) : new Date().getMonth() + 1;
    const currentYear = year ? parseInt(year) : new Date().getFullYear();

    // Upsert budget to avoid duplicate limits on identical categories
    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, category, month: currentMonth, year: currentYear },
      { limit },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({ success: true, data: budget });
  } catch (err) {
    next(err);
  }
};
