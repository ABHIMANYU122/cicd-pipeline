const http = require('node:http');

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200);
    return res.end('ok');
  }
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from CI/CD pipeline\n');
});

if (require.main === module) {
  server.listen(3000, () => console.log('Listening on 3000'));
  process.on('SIGTERM', () => server.close());
}

module.exports = server;
