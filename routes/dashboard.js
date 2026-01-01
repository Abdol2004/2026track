const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const User = require('../models/User');
const Topic = require('../models/Topic');
const Income = require('../models/Income');
const Challenge = require('../models/Challenge');

router.get('/', isAuthenticated, async (req, res) => {
  try {
    const userId = req.session.user.id;
    
    // Get user stats
    const user = await User.findById(userId);
    const topics = await Topic.find({ user: userId }).sort({ createdAt: -1 }).limit(5);
    const recentIncome = await Income.find({ user: userId }).sort({ date: -1 }).limit(5);
    
    // Calculate stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const thisWeek = new Date(today);
    thisWeek.setDate(today.getDate() - 7);
    
    const thisMonth = new Date(today);
    thisMonth.setMonth(today.getMonth() - 1);
    
    const todayIncome = await Income.aggregate([
      { $match: { user: user._id, date: { $gte: today } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    const weekIncome = await Income.aggregate([
      { $match: { user: user._id, date: { $gte: thisWeek } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    const monthIncome = await Income.aggregate([
      { $match: { user: user._id, date: { $gte: thisMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    
    // Get active challenges
    const activeChallenges = await Challenge.find({ 
      status: 'active',
      participants: userId 
    }).limit(3);
    
    // Get leaderboard preview
    const leaderboard = await User.find()
      .sort({ xp: -1 })
      .limit(5)
      .select('username avatar level xp');
    
    res.render('dashboard', {
      title: 'Dashboard',
      user,
      topics,
      recentIncome,
      stats: {
        todayIncome: todayIncome[0]?.total || 0,
        weekIncome: weekIncome[0]?.total || 0,
        monthIncome: monthIncome[0]?.total || 0,
        totalPosts: topics.length,
        publishedPosts: topics.filter(t => t.status === 'published').length
      },
      activeChallenges,
      leaderboard
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Leaderboard page
router.get('/leaderboard', isAuthenticated, async (req, res) => {
  try {
    const leaderboard = await User.find()
      .sort({ xp: -1 })
      .select('username avatar level xp totalEarnings publishedPosts streak');
    
    const currentUser = await User.findById(req.session.user.id);
    const userRank = leaderboard.findIndex(u => u._id.toString() === currentUser._id.toString()) + 1;
    
    res.render('leaderboard', {
      title: 'Leaderboard',
      leaderboard,
      currentUser,
      userRank
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Challenges page
router.get('/challenges', isAuthenticated, async (req, res) => {
  try {
    const challenges = await Challenge.find().sort({ startDate: -1 });
    const userId = req.session.user.id;
    
    res.render('challenges', {
      title: 'Challenges',
      challenges,
      userId
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Join challenge
router.post('/challenges/:id/join', isAuthenticated, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    const userId = req.session.user.id;
    
    if (!challenge.participants.includes(userId)) {
      challenge.participants.push(userId);
      await challenge.save();
      
      // Award XP for joining
      const user = await User.findById(userId);
      user.xp += 10;
      user.calculateLevel();
      await user.save();
    }
    
    res.redirect('/dashboard/challenges');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

module.exports = router;