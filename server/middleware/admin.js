const { isAdmin } = require('../utils/authorization');

function admin(req, res, next) {
  if (!isAdmin(req.user)) {
    const error = new Error('Admin access required');
    error.statusCode = 403;
    return next(error);
  }
  next();
}

module.exports = admin;
