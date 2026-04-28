// app.js — Final Secured CRUD Application

require('dotenv').config();
const express       = require('express');
const mongoose      = require('mongoose');
const session       = require('express-session');
const MongoStore    = require('connect-mongo');
const helmet        = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const xssClean      = require('xss-clean');
const path          = require('path');

const Student = require('./models/Student');
const User    = require('./models/User');
const { requireLogin, requireAdmin } = require('./middlewares/auth');

const app      = express();
const PORT     = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/final_app';

// ─── Security ─────────────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
app.use(mongoSanitize());
app.use(xssClean());

// ─── Body Parser ──────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Static Files ─────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ─── MongoDB ──────────────────────────────────────────────────────────
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected:', MONGO_URI))
  .catch(err => console.error('❌ MongoDB error:', err.message));

// ─── Sessions (stored in MongoDB) ─────────────────────────────────────
app.use(session({
  secret: process.env.SESSION_SECRET || 'change_me',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGO_URI }),
  cookie: { secure: false, maxAge: 1000 * 60 * 60 }
}));

// ─── Auth Routes ──────────────────────────────────────────────────────
app.post('/auth/signup', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: 'User created' });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.post('/auth/login', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user || !(await user.comparePassword(req.body.password)))
      return res.status(401).json({ error: 'Invalid credentials' });
    req.session.user = { id: user._id, username: user.username, role: user.role };
    res.json({ message: 'Logged in', user: req.session.user });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/auth/logout', (req, res) => {
  req.session.destroy(() => res.json({ message: 'Logged out' }));
});

// ─── Student CRUD Routes ──────────────────────────────────────────────
app.get('/api/students', requireLogin, async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

app.post('/api/students', requireLogin, requireAdmin, async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: 'Student added', student });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.put('/api/students/:id', requireLogin, requireAdmin, async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!student) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Updated', student });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/students/:id', requireLogin, requireAdmin, async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// ─── Health Check ─────────────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime().toFixed(2) + 's', env: process.env.NODE_ENV });
});

app.listen(PORT, () => {
  console.log(`🌐 Final App running on http://localhost:${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
});
