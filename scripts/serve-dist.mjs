import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const port = Number(process.env.PORT || 4173);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

const headerText = await readFile(join(dist, '_headers'), 'utf8');
const globalHeaders = {};
for (const line of headerText.split('\n')) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#') || trimmed === '/*' || trimmed.startsWith('/')) continue;
  const idx = trimmed.indexOf(':');
  if (idx === -1) continue;
  globalHeaders[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
}

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const cleaned = normalize(decoded).replace(/^(\.\.[/\\])+/, '');
  return join(dist, cleaned);
}

const server = createServer(async (req, res) => {
  try {
    let filePath = safePath(req.url || '/');
    let status = 200;
    try {
      const info = await stat(filePath);
      if (info.isDirectory()) filePath = join(filePath, 'index.html');
    } catch {
      if (!extname(filePath)) {
        const asIndex = join(filePath, 'index.html');
        if (await exists(asIndex)) filePath = asIndex;
        else {
          filePath = join(dist, '404.html');
          status = 404;
        }
      } else {
        filePath = join(dist, '404.html');
        status = 404;
      }
    }
    const body = await readFile(filePath);
    res.writeHead(status, {
      'Content-Type': types[extname(filePath)] || 'application/octet-stream',
      ...globalHeaders,
    });
    res.end(body);
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Server error');
    console.error(error);
  }
});

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving dist on http://127.0.0.1:${port}`);
});
