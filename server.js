const http = require('node:http');

const server = http.createServer((request, response) => {
  const ok = request.method === 'GET' && request.url === '/';
  const body = ok ? 'MiniPaaS Generated Node OK' : 'Not Found';
  response.writeHead(ok ? 200 : 404, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body)
  });
  response.end(body);
});

server.listen(3000, '0.0.0.0', () => {
  console.log('MiniPaaS Node fixture listening on port 3000');
});
