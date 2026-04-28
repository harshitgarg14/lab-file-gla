// debug_server.js — Display all request details

const http = require('http');
const url  = require('url');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  console.log('\n========== Incoming Request ==========');
  console.log('Method      :', req.method);
  console.log('URL         :', req.url);
  console.log('Pathname    :', parsedUrl.pathname);
  console.log('Query       :', parsedUrl.query);
  console.log('Headers     :', JSON.stringify(req.headers, null, 2));

  // Collect body for POST requests
  let body = '';
  req.on('data', chunk => { body += chunk.toString(); });
  req.on('end', () => {
    if (body) console.log('Body        :', body);

    // Custom responses based on method
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'GET') {
      res.statusCode = 200;
      res.end(JSON.stringify({
        message: 'GET request received',
        query: parsedUrl.query
      }));
    } else if (req.method === 'POST') {
      res.statusCode = 201;
      res.end(JSON.stringify({
        message: 'POST request received',
        body: body
      }));
    } else {
      res.statusCode = 405;
      res.end(JSON.stringify({ error: 'Method Not Allowed' }));
    }
  });
});

server.listen(PORT, () => {
  console.log(`🔍 Debug server running at http://localhost:${PORT}`);
  console.log('Send GET or POST requests via Postman to inspect.');
});
