#!/usr/bin/env node
// Local static server for the storefront that mimics GitHub Pages:
// serves the repo under /theexstudio001-yra.github.io/ with SPA fallback to
// index.html for extension-less routes.
//
// Usage:
//   npm run dev:site            (port 4173)
//   SITE_PORT=5000 npm run dev:site
//   npm run dev                 (site + API together)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = '/theexstudio001-yra.github.io';
const PORT = Number(process.env.SITE_PORT || process.argv[2] || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon'
};

function plain(res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain' });
  res.end(text);
}

function sendFile(res, file, stat) {
  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Content-Length': stat.size,
    'Cache-Control': 'no-cache'
  });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
  } catch {
    return plain(res, 400, 'Bad request');
  }

  if (urlPath === '/' || urlPath === BASE) {
    res.writeHead(302, { Location: BASE + '/' });
    return res.end();
  }
  if (!urlPath.startsWith(BASE + '/')) return plain(res, 404, 'Not found');

  const rel = urlPath.slice(BASE.length + 1) || 'index.html';
  let file = path.resolve(ROOT, rel);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return plain(res, 403, 'Forbidden');

  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) {
      const fallback = path.join(ROOT, 'index.html');
      return fs.stat(fallback, (err2, stat2) => {
        if (err2 || !stat2.isFile()) return plain(res, 404, 'Not found');
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': stat2.size,
          'Cache-Control': 'no-cache'
        });
        fs.createReadStream(fallback).pipe(res);
      });
    }
    sendFile(res, file, stat);
  });
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`[dev-site] port ${PORT} is already in use. Stop the other process or run with SITE_PORT=<port>.`);
    process.exit(1);
  }
  throw err;
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[dev-site] http://127.0.0.1:${PORT}${BASE}/`);
});
