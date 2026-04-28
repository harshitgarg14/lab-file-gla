// server_3000.js — Server on port 3000
const http = require('http');
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.end(`Running on port ${PORT}\n`);
}).listen(PORT, () => console.log(`Server A listening on port ${PORT}`));
