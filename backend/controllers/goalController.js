import Goal from '../models/Goal.js';

export const getGoals = async (req, res, next) => {
  try {
    const goals = await Goal.find({ user: req.user._id }).sort({ deadline: 1 });
    
    const goalsWithProgress = goals.map(g => {
      const percentage = Math.min((g.currentAmount / g.targetAmount) * 100, 100).toFixed(2);
      return {
        _id: g._id,
        title: g.title,
        targetAmount: g.targetAmount,
        currentAmount: g.currentAmount,
        deadline: g.deadline,
        percentage,
        isCompleted: g.currentAmount >= g.targetAmount
      };
    });

    res.status(200).json({ success: true, data: goalsWithProgress });
  } catch (error) { next(error); }
};

export const createGoal = async (req, res, next) => {
  try {
    const { title, targetAmount, deadline } = req.body;
    const goal = await Goal.create({ 
      user: req.user._id, 
      title, 
      targetAmount, 
      deadline 
    });
    res.status(201).json({ success: true, data: goal });
  } catch (error) { next(error); }
};

export const fundGoal = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const goal = await Goal.findById(req.params.id);
    
    if (!goal || goal.user.toString() !== req.user._id.toString()) {
      res.status(404); throw new Error('Goal not found');
    }

    goal.currentAmount += Number(amount);
    await goal.save();

    res.status(200).json({ success: true, data: goal });
  } catch (error) { next(error); }
};

export const deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findById(req.params.id);
    
    if (!goal || goal.user.toString() !== req.user._id.toString()) {
      res.status(404); throw new Error('Goal not found');
    }

    await goal.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (error) { next(error); }
};
