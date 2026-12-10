
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hi 1 st dev assign completed');
});

server.listen(1605, () => {
    console.log('Server running on port 1605');
});

