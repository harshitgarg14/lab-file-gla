// app.js — Security: XSS + MongoDB Injection Mitigation

const express        = require('express');
const mongoSanitize  = require('express-mongo-sanitize');
const xssClean       = require('xss-clean');
const helmet         = require('helmet');
const mongoose       = require('mongoose');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Security Middlewares ────────────────────────────────────────────
app.use(helmet());              // Sets secure HTTP headers
app.use(express.json());
app.use(mongoSanitize());       // Strips $ and . from req.body, req.query, req.params
app.use(xssClean());            // Sanitizes user input against XSS attacks

// ─── Connect MongoDB ─────────────────────────────────────────────────
mongoose.connect('mongodb://127.0.0.1:27017/secure_app')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('⚠️ MongoDB not available, running demo mode'));

// ─── Student Schema ───────────────────────────────────────────────────
const studentSchema = new mongoose.Schema({
  name:  String,
  email: String,
  bio:   String
});
const Student = mongoose.model('Student', studentSchema);

// ─── Routes ───────────────────────────────────────────────────────────

// Create student (XSS sanitization in action)
app.post('/students', async (req, res) => {
  try {
    const { name, email, bio } = req.body;
    // xss-clean has already sanitized: <script>alert(1)</script> → removed
    const student = new Student({ name, email, bio });
    await student.save();
    res.status(201).json({ message: 'Student saved', student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search student (Mongo injection sanitization in action)
app.get('/students/search', async (req, res) => {
  try {
    // Without sanitization: ?email[$gt]= would bypass auth
    // mongoSanitize strips the $ operator from queries
    const students = await Student.find({ email: req.query.email });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Demo showing what gets sanitized
app.post('/demo-sanitize', (req, res) => {
  // By the time we reach here, body is already sanitized
  res.json({
    message: 'Your input after sanitization:',
    sanitized_body: req.body
  });
});

app.listen(PORT, () => {
  console.log(`🛡️  Security demo server on http://localhost:${PORT}`);
  console.log('  Helmet: ✅  |  XSS-Clean: ✅  |  Mongo-Sanitize: ✅');
});
