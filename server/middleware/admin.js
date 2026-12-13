function admin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    const error = new Error('Admin access required');
    error.statusCode = 403;
    return next(error);
  }
  next();
}

module.exports = admin;
