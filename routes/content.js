const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const Topic = require('../models/Topic');
const User = require('../models/User');

// Content calendar view
router.get('/', isAuthenticated, async (req, res) => {
  try {
    const userId = req.session.user.id;
    const filter = req.query.filter || 'all';
    
    let query = { user: userId };
    if (filter === 'draft') query.status = 'draft';
    if (filter === 'published') query.status = 'published';
    
    const topics = await Topic.find(query).sort({ createdAt: -1 });
    
    res.render('content', {
      title: 'Content Calendar',
      topics,
      filter
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// New topic form
router.get('/new', isAuthenticated, (req, res) => {
  res.render('topic-form', {
    title: 'New Topic',
    topic: null
  });
});

// Create topic
router.post('/', isAuthenticated, async (req, res) => {
  try {
    const { title, description, platform, draftContent, scheduledDate } = req.body;
    
    const topic = new Topic({
      user: req.session.user.id,
      title,
      description,
      platform,
      draftContent,
      scheduledDate: scheduledDate || undefined
    });
    
    await topic.save();
    
    // Award XP
    const user = await User.findById(req.session.user.id);
    user.xp += 5;
    user.totalPosts += 1;
    user.calculateLevel();
    await user.save();
    
    req.session.success = 'Topic created successfully!';
    res.redirect('/content');
  } catch (error) {
    console.error(error);
    req.session.error = 'Error creating topic';
    res.redirect('/content');
  }
});

// Edit topic form
router.get('/:id/edit', isAuthenticated, async (req, res) => {
  try {
    const topic = await Topic.findOne({ 
      _id: req.params.id, 
      user: req.session.user.id 
    });
    
    if (!topic) {
      req.session.error = 'Topic not found';
      return res.redirect('/content');
    }
    
    res.render('topic-form', {
      title: 'Edit Topic',
      topic
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Update topic
router.put('/:id', isAuthenticated, async (req, res) => {
  try {
    const { title, description, platform, draftContent, scheduledDate } = req.body;
    
    await Topic.findOneAndUpdate(
      { _id: req.params.id, user: req.session.user.id },
      { title, description, platform, draftContent, scheduledDate }
    );
    
    req.session.success = 'Topic updated successfully!';
    res.redirect('/content');
  } catch (error) {
    console.error(error);
    req.session.error = 'Error updating topic';
    res.redirect('/content');
  }
});

// Publish topic
router.post('/:id/publish', isAuthenticated, async (req, res) => {
  try {
    const topic = await Topic.findOne({ 
      _id: req.params.id, 
      user: req.session.user.id 
    });
    
    if (!topic) {
      return res.status(404).json({ error: 'Topic not found' });
    }
    
    topic.status = 'published';
    topic.publishedAt = new Date();
    await topic.save();
    
    // Award XP for publishing
    const user = await User.findById(req.session.user.id);
    user.xp += 15;
    user.publishedPosts += 1;
    user.calculateLevel();
    await user.save();
    
    req.session.success = 'Topic published! +15 XP';
    res.redirect('/content');
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Delete topic
router.delete('/:id', isAuthenticated, async (req, res) => {
  try {
    await Topic.findOneAndDelete({ 
      _id: req.params.id, 
      user: req.session.user.id 
    });
    
    req.session.success = 'Topic deleted successfully!';
    res.redirect('/content');
  } catch (error) {
    console.error(error);
    req.session.error = 'Error deleting topic';
    res.redirect('/content');
  }
});

module.exports = router;