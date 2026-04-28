// middlewares/auth.js — Route protection middleware

const auth = (req, res, next) => {
  const token = req.headers['x-auth-token'];
  if (!token || token !== 'secret-token-123') {
    return res.status(401).json({ error: 'Unauthorized – invalid or missing token' });
  }
  next();
};

module.exports = auth;
