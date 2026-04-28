// middlewares/verifyToken.js — JWT verification middleware

const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'jwt_secret_key_change_in_prod';

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = decoded;
    next();
  });
};

module.exports = verifyToken;
