// serve.js — Serve static HTML using http + fs modules

const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT     = 5000;
const htmlFile = path.join(__dirname, 'index.html');

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    fs.readFile(htmlFile, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404 – Not Found</h1>');
  }

  console.log(`[${req.method}] ${req.url} → ${res.statusCode}`);
});

server.listen(PORT, () => {
  console.log(`📄 Portfolio server at http://localhost:${PORT}`);
});
