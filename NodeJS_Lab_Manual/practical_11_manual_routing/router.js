// router.js — Manual routing without Express

const http = require('http');
const url  = require('url');

const PORT = 3000;

const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url, true);

  res.setHeader('Content-Type', 'text/html');

  switch (pathname) {
    case '/':
    case '/home':
      res.statusCode = 200;
      res.end('<h1>🏠 Home Page</h1><p>Welcome to our site!</p>');
      break;

    case '/login':
      res.statusCode = 200;
      res.end('<h1>🔐 Login Page</h1><form><input placeholder="Username"/><input type="password" placeholder="Password"/><button>Login</button></form>');
      break;

    case '/data':
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ students: ['Arjun', 'Neha', 'Rahul'], count: 3 }));
      break;

    case '/about':
      res.statusCode = 200;
      res.end('<h1>ℹ️ About Page</h1><p>This is a manual router built with Node.js http module.</p>');
      break;

    default:
      res.statusCode = 404;
      res.end('<h1>404 – Page Not Found</h1>');
  }

  console.log(`[${req.method}] ${pathname} → ${res.statusCode}`);
});

server.listen(PORT, () => {
  console.log(`🚦 Router running at http://localhost:${PORT}`);
  console.log('Routes: /, /home, /login, /data, /about');
});
