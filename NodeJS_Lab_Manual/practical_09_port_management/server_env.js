// server_env.js — Port from environment variable
const http = require('http');

// Read PORT from environment variable, default to 5000
const PORT = process.env.PORT || 5000;

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Server running on PORT=${PORT} (set via env variable)\n`);
}).listen(PORT, () => {
  console.log(`✅ Server started on http://localhost:${PORT}`);
  console.log(`   Tip: Run with PORT=4000 node server_env.js to change port`);
});
