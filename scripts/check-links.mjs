import { readdir, readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

function pagePathFromFile(file) {
  const rel = file.slice(dist.length).replace(/\\/g, '/');
  if (rel.endsWith('/index.html')) return rel.slice(0, -'index.html'.length);
  if (rel.endsWith('.html')) return rel.replace(/\.html$/, '/');
  return rel;
}

const files = await walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const existing = new Set();

for (const file of files) {
  const rel = file.slice(dist.length).replace(/\\/g, '/');
  existing.add(rel);
  if (rel.endsWith('/index.html')) existing.add(rel.slice(0, -'index.html'.length));
  if (rel === '/index.html' || rel === 'index.html') existing.add('/');
}

function normalize(href, fromPath) {
  if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http') || href.startsWith('#')) {
    return null;
  }
  const url = new URL(href, `https://lawstack.co${fromPath}`);
  let path = url.pathname;
  if (!path.endsWith('/') && !extname(path)) path += '/';
  return path;
}

const broken = [];

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const fromPath = pagePathFromFile(file.startsWith('/') ? file : `/${file}`);
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    const path = normalize(href, fromPath.startsWith('/') ? fromPath : `/${fromPath}`);
    if (!path) continue;
    const candidates = [
      path,
      path.replace(/\/$/, '/index.html'),
      path.replace(/^\//, ''),
      `${path.replace(/^\//, '')}index.html`,
    ];
    const found = candidates.some((candidate) => existing.has(candidate) || existing.has(`/${candidate}`));
    const fileGuess = join(dist, path, 'index.html');
    let onDisk = found;
    if (!onDisk) {
      try {
        onDisk = (await stat(fileGuess)).isFile();
      } catch {
        onDisk = false;
      }
    }
    if (!onDisk && path !== '/checkout/unavailable/') {
      broken.push(`${fromPath} -> ${href}`);
    }
  }
}

const missingRel = [];
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const fromPath = pagePathFromFile(file.startsWith('/') ? file : `/${file}`);
  for (const match of html.matchAll(/<a\b([^>]*?)>/g)) {
    const attrs = match[1];
    const href = attrs.match(/href="([^"]+)"/)?.[1];
    if (!href || !/^https?:\/\//i.test(href) || href.startsWith('https://lawstack.co')) continue;
    const rel = attrs.match(/rel="([^"]*)"/)?.[1] || '';
    if (!/\bnoopener\b/.test(rel)) missingRel.push(`${fromPath} -> ${href}`);
  }
}

const required = [
  '/sitemap.xml',
  '/robots.txt',
  '/llms.txt',
  '/llms-full.txt',
  '/guides/rss.xml',
  '/.well-known/security.txt',
  '/site.webmanifest',
  '/_headers',
  '/404.html',
];
const missingFiles = [];
for (const file of required) {
  try {
    await stat(join(dist, file));
  } catch {
    missingFiles.push(file);
  }
}

if (broken.length || missingRel.length || missingFiles.length) {
  if (broken.length) {
    console.error(`Broken internal links (${broken.length}):`);
    for (const item of broken) console.error(`  ${item}`);
  }
  if (missingRel.length) {
    console.error(`External links missing rel=noopener (${missingRel.length}):`);
    for (const item of missingRel) console.error(`  ${item}`);
  }
  if (missingFiles.length) {
    console.error(`Missing launch files (${missingFiles.length}):`);
    for (const item of missingFiles) console.error(`  ${item}`);
  }
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML pages. No broken internal links. External links use rel=noopener.`);
