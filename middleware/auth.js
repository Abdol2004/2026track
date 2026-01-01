module.exports = {
  isAuthenticated: (req, res, next) => {
    if (req.session.user) {
      return next();
    }
    req.session.error = 'Please log in to continue';
    res.redirect('/login');
  },
  
  isGuest: (req, res, next) => {
    if (!req.session.user) {
      return next();
    }
    res.redirect('/dashboard');
  }
};