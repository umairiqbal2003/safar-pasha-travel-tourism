function ensureAuth(req, res, next) {
  if (req.session.user) return next();
  req.flash('error', 'Please login first.');
  return res.redirect('/login');
}

function ensureRole(role) {
  return (req, res, next) => {
    if (!req.session.user) {
      req.flash('error', 'Please login first.');
      return res.redirect('/login');
    }

    if (req.session.user.role !== role) {
      req.flash('error', 'You are not allowed to access this page.');
      return res.redirect('/');
    }

    next();
  };
}

module.exports = { ensureAuth, ensureRole };
