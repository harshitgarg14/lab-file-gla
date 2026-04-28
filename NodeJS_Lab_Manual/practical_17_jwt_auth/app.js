// app.js — JWT Authentication

const express     = require('express');
const jwt         = require('jsonwebtoken');
const bcrypt      = require('bcrypt');
const verifyToken = require('./middlewares/verifyToken');

const app    = express();
const PORT   = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || 'jwt_secret_key_change_in_prod';
const SALT   = 10;

app.use(express.json());

// In-memory users
const users = [];

// SIGNUP
app.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Fields required' });
  if (users.find(u => u.username === username)) return res.status(409).json({ error: 'Already exists' });

  const hashed = await bcrypt.hash(password, SALT);
  users.push({ username, password: hashed });
  res.status(201).json({ message: 'User registered' });
});

// LOGIN — generate JWT
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: 'Wrong password' });

  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  res.json({ message: 'Login successful', token });
});

// DASHBOARD — Protected route
app.get('/dashboard', verifyToken, (req, res) => {
  res.json({ message: `Welcome, ${req.user.username}!`, info: 'This is protected data.' });
});

// PROFILE — Protected route
app.get('/profile', verifyToken, (req, res) => {
  res.json({ user: req.user, message: 'Profile page accessed via JWT.' });
});

app.listen(PORT, () => console.log(`🔑 JWT Auth server running on http://localhost:${PORT}`));
