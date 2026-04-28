// express_app.js — Express application
const express = require('express');
const app = express();
const PORT = process.env.APP_PORT || 5000;

app.use(express.json());
app.get('/', (req, res) => res.json({ service: 'express-app', port: PORT, status: 'running' }));
app.get('/health', (req, res) => res.json({ status: 'healthy', uptime: process.uptime() }));

app.listen(PORT, () => console.log(`🚀 Express App on http://localhost:${PORT}`));
