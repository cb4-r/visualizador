// YouTube no funciona abriendo el archivo con doble clic, por eso este mini servidor.
const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(path.join(__dirname, 'index.html')).pipe(res);
}).listen(8080, '127.0.0.1', () => console.log('Abre http://localhost:8080 en Chrome o Edge'));
