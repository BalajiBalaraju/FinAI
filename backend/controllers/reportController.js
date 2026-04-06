import Transaction from '../models/Transaction.js';

export const getReportCSV = async (req, res, next) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 });

    const csvHeader = 'Date,Type,Category,Description,Amount\n';
    const csvRows = transactions.map(t => {
      const date = new Date(t.date).toLocaleDateString();
      const type = t.type;
      // Strip commas from simple strings to avoid CSV injection/breakage
      const category = (t.category || '').replace(/,/g, ''); 
      const desc = (t.description || '').replace(/,/g, ''); 
      const amount = t.amount;
      return `${date},${type},${category},${desc},${amount}`;
    }).join('\n');

    const csvData = csvHeader + csvRows;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=\"finai_financial_report.csv\"');
    
    res.status(200).send(csvData);
  } catch (error) {
    next(error);
  }
};
