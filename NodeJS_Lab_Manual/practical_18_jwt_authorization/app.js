// app.js — JWT Role-based Authorization

const express      = require('express');
const jwt          = require('jsonwebtoken');
const bcrypt       = require('bcrypt');
const verifyToken  = require('./middlewares/verifyToken');
const { isAdmin, isUser } = require('./middlewares/roles');

const app    = express();
const PORT   = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || 'jwt_secret_key';

app.use(express.json());

// Predefined users with roles
const users = [
  { username: 'riya',  password: '$2b$10$placeholder_admin_hash', role: 'admin' },
  { username: 'arjun', password: '$2b$10$placeholder_user_hash',  role: 'user'  }
];
// Passwords will be set on first run using signup

const registeredUsers = [];

app.post('/signup', async (req, res) => {
  const { username, password, role } = req.body;
  if (!['admin', 'user'].includes(role)) return res.status(400).json({ error: 'Role must be admin or user' });
  const hashed = await bcrypt.hash(password, 10);
  registeredUsers.push({ username, password: hashed, role });
  res.status(201).json({ message: `${role} account created for ${username}` });
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = registeredUsers.find(u => u.username === username);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ error: 'Wrong password' });

  const token = jwt.sign({ username, role: user.role }, SECRET, { expiresIn: '2h' });
  res.json({ message: 'Logged in', token, role: user.role });
});

// User route — accessible by both admin and user
app.get('/my-records', verifyToken, isUser, (req, res) => {
  res.json({ message: `Records for ${req.user.username}`, role: req.user.role });
});

// Admin-only route
app.delete('/students/:id', verifyToken, isAdmin, (req, res) => {
  res.json({ message: `Student ${req.params.id} deleted by admin ${req.user.username}` });
});

// Admin-only: view all users
app.get('/admin/users', verifyToken, isAdmin, (req, res) => {
  const list = registeredUsers.map(u => ({ username: u.username, role: u.role }));
  res.json({ users: list });
});

app.listen(PORT, () => console.log(`🛡️  Authorization server on http://localhost:${PORT}`));
