const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { isGuest, isAuthenticated } = require('../middleware/auth');

// Home page - redirect based on auth status
router.get('/', (req, res) => {
  if (req.session.user) {
    return res.redirect('/dashboard');
  }
  res.redirect('/login');
});

// Login page
router.get('/login', isGuest, (req, res) => {
  res.render('auth/login', { title: 'Login' });
});

// Login POST
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user || !(await user.comparePassword(password))) {
      req.session.error = 'Invalid email or password';
      return res.redirect('/login');
    }
    
    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      level: user.level,
      xp: user.xp
    };
    
    res.redirect('/dashboard');
  } catch (error) {
    console.error(error);
    req.session.error = 'An error occurred during login';
    res.redirect('/login');
  }
});

// Register page
router.get('/register', isGuest, (req, res) => {
  res.render('auth/register', { title: 'Register' });
});

// Register POST
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      req.session.error = 'Email or username already exists';
      return res.redirect('/register');
    }
    
    // Create user with custom avatar
    const user = new User({ 
      username, 
      email, 
      password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
    });
    await user.save();
    
    req.session.success = 'Registration successful! Please login.';
    res.redirect('/login');
  } catch (error) {
    console.error(error);
    req.session.error = 'An error occurred during registration';
    res.redirect('/register');
  }
});

// Logout
router.get('/logout', isAuthenticated, (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;