import type { PagesContext } from './_lib/types';
import { resolveOrder } from './_lib/catalog';

interface ZipMeta {
  slug: string;
  filename: string;
  size: number;
  sha256: string;
  chunks: number;
}

function errorPage(title: string, message: string, status: number): Response {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>${title} — LawStack</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #1a1f2e; background: #fafaf8; margin: 0; padding: 3rem 1.25rem; }
    main { max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 2rem; }
    h1 { margin: 0 0 0.75rem; font-size: 1.5rem; }
    p { line-height: 1.6; color: #374151; }
    a.btn { display: inline-block; margin-top: 1rem; padding: 0.6rem 1.1rem; border-radius: 6px; background: #1a1f2e; color: #fff; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${message}</p>
    <p>Need help with your order? Email <a href="mailto:team@lawstack.co">team@lawstack.co</a> with your Stripe receipt and we'll take care of you.</p>
    <a class="btn" href="/store/">Back to LawStack Store</a>
  </main>
</body>
</html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);
  const sessionId = url.searchParams.get('session_id');
  const requestedItem = url.searchParams.get('item');

  const result = await resolveOrder(context.env, sessionId);
  if (result.status === 'invalid') {
    return errorPage(
      'Invalid download link',
      'This link is missing a valid order ID. Use the link from your order confirmation page.',
      400,
    );
  }
  if (result.status === 'not_found') {
    return errorPage(
      'Order not found',
      'We could not verify a paid order for this link. If you just completed checkout, wait a few seconds and try again.',
      404,
    );
  }
  if (result.status === 'expired') {
    return errorPage(
      'Download link expired',
      'Download links stay active for 30 days after purchase, and this link has expired.',
      410,
    );
  }

  const target = requestedItem
    ? result.item.downloads.find((d) => d.id === requestedItem)
    : result.item.downloads[0];

  if (!target) {
    return errorPage(
      'File not included in this order',
      'The requested file is not part of this order.',
      403,
    );
  }

  const meta = await context.env.DOWNLOADS.get<ZipMeta>(`zip:${target.id}:meta`, 'json');
  if (!meta || !meta.chunks || meta.chunks < 1) {
    return errorPage(
      'File temporarily unavailable',
      'We could not load this file right now. Please try again in a minute.',
      503,
    );
  }

  const kv = context.env.DOWNLOADS;
  const slug = target.id;
  const chunkCount = meta.chunks;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for (let i = 0; i < chunkCount; i++) {
          const buf = await kv.get(`zip:${slug}:${i}`, 'arrayBuffer');
          if (!buf) {
            controller.error(new Error(`Missing chunk ${i}`));
            return;
          }
          controller.enqueue(new Uint8Array(buf));
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${meta.filename}"`,
      'Content-Length': String(meta.size),
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
