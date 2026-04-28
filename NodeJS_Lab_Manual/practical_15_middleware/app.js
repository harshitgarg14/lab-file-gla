// app.js — Express app with custom middlewares

const express       = require('express');
const logger        = require('./middlewares/logger');
const validateInput = require('./middlewares/validateInput');
const auth          = require('./middlewares/auth');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);  // Applied globally

// Public route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Student Portal' });
});

// Route with input validation
app.post('/register', validateInput, (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({ message: `Student ${name} registered`, email });
});

// Protected route (requires auth token)
app.get('/dashboard', auth, (req, res) => {
  res.json({ message: '🎓 Welcome to your dashboard!', data: { gpa: 8.5, attendance: '92%' } });
});

app.listen(PORT, () => console.log(`🏫 Student Portal running on http://localhost:${PORT}`));
