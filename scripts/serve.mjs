#!/usr/bin/env node
// Minimal local static server for ./dist (no dependencies). Usage: npm run serve [-- --port 8080]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const port = Number(process.argv[process.argv.indexOf('--port') + 1]) || Number(process.env.PORT) || 8080;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (req.method === 'POST') {
    // Netlify Forms only works on Netlify. Locally, reply 200 so the form flow can be exercised.
    let bytes = 0;
    req.on('data', (c) => (bytes += c.length));
    req.on('end', () => {
      console.log(`POST ${url}: ${(bytes / 1024 / 1024).toFixed(2)} MB received (local test only, not stored)`); res.writeHead(200, { 'content-type': 'text/plain' }); res.end('Local test server: form accepted (not sent anywhere).'); });
    return;
  }
  let file = normalize(join(dist, url));
  if (!file.startsWith(dist)) { res.writeHead(403); return res.end(); }
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); } catch {}
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(await readFile(join(dist, '404.html')).catch(() => 'Not found'));
  }
}).listen(port, () => console.log(`Serving dist on http://localhost:${port}`));
