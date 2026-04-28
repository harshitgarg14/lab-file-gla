// middlewares/roles.js — Role-based access control

const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied – Admin only' });
  }
  next();
};

const isUser = (req, res, next) => {
  if (!['admin', 'user'].includes(req.user.role)) {
    return res.status(403).json({ error: 'Access denied – Users only' });
  }
  next();
};

module.exports = { isAdmin, isUser };
