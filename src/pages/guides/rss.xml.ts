import type { APIRoute } from 'astro';
import { guides } from '../../data/nav';
import { site } from '../../config/site';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = () => {
  const pages = import.meta.glob('../../content/guides/*.md', { eager: true }) as Record<
    string,
    { frontmatter: { title: string; description: string; updated: string } }
  >;

  const items = guides
    .map((guide) => {
      const entry = pages[`../../content/guides/${guide.slug}.md`];
      if (!entry) return '';
      const url = `${site.url}/guides/${guide.slug}/`;
      const date = new Date(`${entry.frontmatter.updated}T00:00:00Z`).toUTCString();
      return `    <item>
      <title>${escapeXml(entry.frontmatter.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${date}</pubDate>
      <description>${escapeXml(entry.frontmatter.description)}</description>
    </item>`;
    })
    .filter(Boolean)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>LawStack guides</title>
    <link>${site.url}/guides/</link>
    <description>Buying and operations guides for new solo and small-firm lawyers.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
