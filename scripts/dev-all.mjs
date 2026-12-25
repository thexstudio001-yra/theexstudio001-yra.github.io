#!/usr/bin/env node
// Starts the local static site (4173) and the local REST gateway (4174)
// together. Ctrl+C stops both. Override ports with SITE_PORT / API_PORT.
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPTS = path.dirname(fileURLToPath(import.meta.url));
const children = [];
let stopping = false;

function start(script) {
  const child = spawn(process.execPath, [path.join(SCRIPTS, script)], { stdio: 'inherit' });
  children.push(child);
  child.on('exit', (code) => {
    if (stopping) return;
    stop(code ?? 0);
  });
  return child;
}

function stop(code) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (!child.killed) child.kill();
  }
  process.exit(code);
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

start('dev-api.mjs');
start('dev-site.mjs');
