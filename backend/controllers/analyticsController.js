import Transaction from '../models/Transaction.js';

// @desc    Get financial analytics (Totals, Category breakdown, Monthly summary)
// @route   GET /api/analytics
// @access  Private
export const getAnalyticsSummary = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Use Promise.all to run aggregation pipelines concurrently for maximum performance
    const [totalsQuery, categoryBreakdown, monthlySummary] = await Promise.all([
      // 1. Calculate Totals & Balance
      Transaction.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: null,
            totalIncome: {
              $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
            },
            totalExpenses: {
              $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
            },
          },
        },
      ]),

      // 2. Category-wise Breakdown (Sum of expenses grouped by category)
      Transaction.aggregate([
        { $match: { user: userId, type: 'expense' } },
        {
          $group: {
            _id: '$category',
            total: { $sum: '$amount' },
          },
        },
        { $sort: { total: -1 } }, // Highest expense categories first
      ]),

      // 3. Monthly Summary (Income vs Expense per month over time)
      Transaction.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: {
              year: { $year: '$date' },
              month: { $month: '$date' },
            },
            income: {
              $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
            },
            expense: {
              $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
            },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } }, // Chronological sort
      ]),
    ]);

    // Format Totals Response
    const summary = totalsQuery[0] || { totalIncome: 0, totalExpenses: 0 };
    const balance = summary.totalIncome - summary.totalExpenses;

    // Format Category Breakdown for frontend charts (labels + values separated)
    const categoryData = {
      labels: categoryBreakdown.map((item) => item._id),
      values: categoryBreakdown.map((item) => item.total),
    };

    // Format Monthly Summary for frontend charts (labels + values separated)
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];

    const monthlyData = {
      labels: monthlySummary.map((item) => `${monthNames[item._id.month - 1]} ${item._id.year}`),
      incomeValues: monthlySummary.map((item) => item.income),
      expenseValues: monthlySummary.map((item) => item.expense),
    };

    res.status(200).json({
      success: true,
      data: {
        totals: {
          income: summary.totalIncome,
          expenses: summary.totalExpenses,
          balance,
        },
        categoryData,
        monthlyData,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get predictive expenses and savings (advanced feature)
// @route   GET /api/analytics/predictions
// @access  Private
export const getPredictions = async (req, res, next) => {
  try {
    // Utilize the last 90 days of transactions for a 3-month moving average prediction algorithm
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const totals = await Transaction.aggregate([
      { $match: { user: req.user._id, date: { $gte: ninetyDaysAgo } } },
      { $group: {
          _id: '$type',
          total: { $sum: '$amount' }
      }}
    ]);
    
    let totalIncome90 = 0;
    let totalExpense90 = 0;
    totals.forEach(t => {
      if (t._id === 'income') totalIncome90 = t.total;
      if (t._id === 'expense') totalExpense90 = t.total;
    });

    const expectedMonthlyIncome = totalIncome90 / 3;
    const expectedMonthlyExpense = totalExpense90 / 3;
    const expectedSavings = expectedMonthlyIncome - expectedMonthlyExpense;
    
    res.status(200).json({
      success: true,
      data: {
        expectedMonthlyIncome: expectedMonthlyIncome.toFixed(2),
        expectedMonthlyExpense: expectedMonthlyExpense.toFixed(2),
        expectedSavings: expectedSavings.toFixed(2)
      }
    });

  } catch (error) {
    next(error);
  }
};
