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
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff'
};

function plain(res, status, text, extra) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache', ...(extra || {}) });
  res.end(text);
}

function redirect(res, location) {
  res.writeHead(302, { Location: location, 'Cache-Control': 'no-cache' });
  res.end();
}

function sendFile(req, res, file, stat, status = 200) {
  const headers = {
    'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Content-Length': stat.size,
    'Cache-Control': 'no-cache'
  };
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

function statFile(file, cb) {
  fs.stat(file, (err, stat) => cb(!err && stat.isFile() ? stat : null));
}

function sendStatus(req, res, status, fallbackText) {
  const page = path.join(ROOT, '404.html');
  statFile(page, (stat) => {
    if (stat) return sendFile(req, res, page, stat, status);
    plain(res, status, fallbackText);
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end('Method not allowed');
  }

  let url;
  try {
    url = new URL(req.url, 'http://127.0.0.1');
  } catch {
    return plain(res, 400, 'Bad request');
  }
  let urlPath;
  try {
    urlPath = decodeURIComponent(url.pathname);
  } catch {
    return plain(res, 400, 'Bad request');
  }

  if (urlPath === '/' || urlPath === BASE) {
    return redirect(res, BASE + '/');
  }
  if (!urlPath.startsWith(BASE + '/')) return plain(res, 404, 'Not found');

  const relRaw = urlPath.slice(BASE.length + 1);
  const rel = relRaw || 'index.html';
  const file = path.resolve(ROOT, rel);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return plain(res, 403, 'Forbidden');

  fs.stat(file, (err, stat) => {
    if (!err && stat.isFile()) return sendFile(req, res, file, stat);
    if (!err && stat.isDirectory()) {
      if (!urlPath.endsWith('/')) return redirect(res, url.pathname + '/' + url.search);
      const index = path.join(file, 'index.html');
      return statFile(index, (indexStat) => {
        if (indexStat) return sendFile(req, res, index, indexStat);
        return sendStatus(req, res, 404, 'Not found');
      });
    }

    return sendStatus(req, res, 404, 'Not found');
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
  console.log(`[dev-site] admin: http://127.0.0.1:${PORT}${BASE}/admin/`);
});
