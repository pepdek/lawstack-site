import { access, copyFile, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url);

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

const sitemap0 = new URL('sitemap-0.xml', dist);
const sitemap = new URL('sitemap.xml', dist);

if (await exists(sitemap0)) {
  await copyFile(sitemap0, sitemap);
} else if (!(await exists(sitemap))) {
  const files = await readdir(dist);
  console.error('Could not write sitemap.xml. Dist contains:', files.join(', '));
  process.exit(1);
}

const required = [
  'sitemap.xml',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'guides/rss.xml',
  '.well-known/security.txt',
  'site.webmanifest',
  '_headers',
  '404.html',
  'favicon.ico',
  'og.jpg',
];

const missing = [];
for (const file of required) {
  if (!(await exists(new URL(file, dist)))) missing.push(file);
}

if (missing.length) {
  console.error('Build is missing launch files:');
  for (const file of missing) console.error(`  ${file}`);
  process.exit(1);
}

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

const htmlFiles = (await walk(new URL('.', dist).pathname)).filter((file) => file.endsWith('.html'));
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  let next = html.replace(/<a\b([^>]*?)>/g, (full, attrs) => {
    const href = attrs.match(/\shref="([^"]+)"/)?.[1];
    if (!href || !/^https?:\/\//i.test(href) || href.startsWith('https://lawstack.co')) return full;
    if (/\srel="/.test(attrs)) {
      const updated = attrs.replace(/\srel="([^"]*)"/, (_, rel) => {
        const parts = new Set(rel.split(/\s+/).filter(Boolean));
        parts.add('noopener');
        parts.add('noreferrer');
        return ` rel="${[...parts].join(' ')}"`;
      });
      return `<a${updated}>`;
    }
    return `<a${attrs} rel="noopener noreferrer">`;
  });
  next = next.replace(/<table\b[\s\S]*?<\/table>/g, (table) => {
    let updated = table.replace(/<th(\s[^>]*)?>\s*<\/th>/g, '<th scope="col">Item</th>');
    updated = updated.replace(/<th(?=[\s>])(?![^>]*\sscope=)/g, '<th scope="col"');
    updated = updated.replace(/<tbody>([\s\S]*?)<\/tbody>/, (_, body) => {
      const fixed = body.replace(/<tr>([\s\S]*?)<\/tr>/g, (row) =>
        row.replace(/<td>/, '<th scope="row">').replace(/<\/td>/, '</th>'),
      );
      return `<tbody>${fixed}</tbody>`;
    });
    return updated;
  });
  next = next.replace(/(<table\b[\s\S]*?<\/table>)/g, (table, _full, offset) => {
    const before = next.slice(Math.max(0, offset - 80), offset);
    if (before.includes('table-wrap')) return table;
    return `<div class="table-wrap">${table}</div>`;
  });
  if (next !== html) await writeFile(file, next);
}

console.log('Wrote sitemap.xml, added rel=noopener on external links, and confirmed launch files.');
