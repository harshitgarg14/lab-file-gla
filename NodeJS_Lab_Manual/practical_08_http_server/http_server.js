// http_server.js — Pure Node.js HTTP Server (no Express)

const http = require('http');

const PORT = 8080;

const server = http.createServer((req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  res.setHeader('Content-Type', 'text/plain');
  res.statusCode = 200;
  res.end(`Hello from Node.js HTTP Server!\nMethod: ${req.method}\nURL: ${req.url}\n`);
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log('Open browser or Postman to test.');
});
