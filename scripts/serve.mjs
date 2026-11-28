import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { build } from './build.mjs';

const root = resolve('dist');
const dev = !process.argv.includes('--preview');
const port = Number(process.env.PORT || 4173);
const tipos = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.webp':'image/webp', '.png':'image/png', '.woff2':'font/woff2', '.txt':'text/plain' };
await build();
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + sep)) return res.writeHead(403).end();
    if (dev && pathname === '/') await build();
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': tipos[extname(file)] || 'application/octet-stream', 'X-Robots-Tag': 'noindex, nofollow' }).end(data);
  } catch { if (!res.headersSent) res.writeHead(404); res.end(); }
}).listen(port, '127.0.0.1', function () { console.log('Nova Caeli em http://127.0.0.1:' + this.address().port); });

