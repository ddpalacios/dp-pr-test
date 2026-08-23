// A tiny HTTP server used to test DataPilot's pull-request writing.
const http = require('http');

const routes = {
  '/health': (req, res) => { res.writeHead(200); res.end('ok'); },
  '/hello': (req, res) => { res.writeHead(200); res.end('hello world'); },
  '/time': (req, res) => { res.writeHead(200); res.end(new Date().toISOString()); },
};

const server = http.createServer((req, res) => {
  const handler = routes[req.url];
  if (!handler) { res.writeHead(404); res.end('not found'); return; }
  handler(req, res);
});

server.listen(3000, () => console.log('listening on 3000'));