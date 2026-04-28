// microservice.js — Lightweight HTTP microservice (no Express)
const http = require('http');
const PORT = process.env.MICRO_PORT || 4000;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ service: 'microservice', port: PORT, status: 'running' }));
}).listen(PORT, () => console.log(`🔬 Microservice on http://localhost:${PORT}`));
