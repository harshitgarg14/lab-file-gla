// app.js — Session-based Authentication with Bcrypt

const express   = require('express');
const session   = require('express-session');
const bcrypt    = require('bcrypt');
const mongoose  = require('mongoose');

const app  = express();
const PORT = process.env.PORT || 3000;
const SALT_ROUNDS = 10;

// In-memory user store (replace with MongoDB in production)
const users = [];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'super_secret_key_change_in_prod',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 1000 * 60 * 60 } // 1 hour
}));

// Auth middleware
const requireLogin = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Please log in first' });
  }
  next();
};

// SIGNUP
app.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Fields required' });

  const exists = users.find(u => u.username === username);
  if (exists) return res.status(409).json({ error: 'User already exists' });

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  users.push({ username, password: hashedPassword });
  res.status(201).json({ message: `User ${username} registered successfully` });
});

// LOGIN
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(404).json({ error: 'User not found' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: 'Invalid password' });

  req.session.user = { username };
  res.json({ message: `Welcome, ${username}! You are now logged in.` });
});

// DASHBOARD (Protected)
app.get('/dashboard', requireLogin, (req, res) => {
  res.json({ message: `Hello, ${req.session.user.username}!`, dashboard: 'Faculty Dashboard Data' });
});

// LOGOUT
app.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ message: 'Logged out successfully' });
  });
});

app.listen(PORT, () => console.log(`🔐 Auth server running on http://localhost:${PORT}`));
