// middlewares/validateInput.js — Input validation middleware

const validateInput = (req, res, next) => {
  if (req.method === 'POST') {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }
    if (!email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
  }
  next();
};

module.exports = validateInput;
