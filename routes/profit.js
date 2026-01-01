const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const Income = require('../models/Income');
const User = require('../models/User');

// Profit calendar view
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const userId = req.session.user.id;
    const year = parseInt(req.query.year) || new Date().getFullYear();
    const month = parseInt(req.query.month) || new Date().getMonth();
    
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 0);
    
    const incomes = await Income.find({
      user: userId,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: -1 });
    
    // Group by date
    const incomeByDate = {};
    incomes.forEach(income => {
      const dateStr = income.date.toISOString().split('T')[0];
      if (!incomeByDate[dateStr]) {
        incomeByDate[dateStr] = { total: 0, entries: [] };
      }
      incomeByDate[dateStr].total += income.amount;
      incomeByDate[dateStr].entries.push(income);
    });
    
    // Calculate stats
    const totalMonth = incomes.reduce((sum, income) => sum + income.amount, 0);
    
    res.render('profit', {
      title: 'Profit Calendar',
      incomes,
      incomeByDate,
      totalMonth,
      currentMonth: month,
      currentYear: year
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Add income
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { amount, source, category, date, notes } = req.body;
    
    const income = new Income({
      user: req.session.user.id,
      amount: parseFloat(amount),
      source,
      category,
      date: new Date(date),
      notes
    });
    
    await income.save();
    
    // Update user total earnings and award XP
    const user = await User.findById(req.session.user.id);
    user.totalEarnings += parseFloat(amount);
    user.xp += Math.floor(parseFloat(amount) / 10); // 1 XP per $10 earned
    user.calculateLevel();
    await user.save();
    
    req.session.success = 'Income added successfully!';
    res.redirect('/profit');
  } catch (error) {
    console.error(error);
    req.session.error = 'Error adding income';
    res.redirect('/profit');
  }
});

// Delete income
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    const income = await Income.findOne({ 
      _id: req.params.id, 
      user: req.session.user.id 
    });
    
    if (income) {
      // Update user total earnings
      const user = await User.findById(req.session.user.id);
      user.totalEarnings -= income.amount;
      await user.save();
      
      await Income.findByIdAndDelete(req.params.id);
    }
    
    req.session.success = 'Income entry deleted!';
    res.redirect('/profit');
  } catch (error) {
    console.error(error);
    req.session.error = 'Error deleting income';
    res.redirect('/profit');
  }
});

module.exports = router;