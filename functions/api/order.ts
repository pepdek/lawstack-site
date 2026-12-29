import type { PagesContext } from '../_lib/types';
import { resolveOrder } from '../_lib/catalog';

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);
  const sessionId = url.searchParams.get('session_id');

  const result = await resolveOrder(context.env, sessionId);
  if (result.status === 'invalid') {
    return jsonResponse(
      {
        ok: false,
        error: 'invalid',
        message: 'This download link is missing a valid order ID. Email team@lawstack.co if you need help.',
      },
      400,
    );
  }
  if (result.status === 'not_found') {
    return jsonResponse(
      {
        ok: false,
        pending: true,
        error: 'not_found',
        message: 'We could not find a paid order for this link yet. If you just paid, give it a moment and refresh, or email team@lawstack.co.',
      },
      404,
    );
  }
  if (result.status === 'expired') {
    return jsonResponse(
      {
        ok: false,
        expired: true,
        error: 'expired',
        message: 'This 30-day download link has expired. Email team@lawstack.co with your Stripe receipt and we will send a fresh link.',
      },
      410,
    );
  }

  const { order, item, expiresAt } = result;
  return jsonResponse(
    {
      ok: true,
      sessionId: order.sessionId,
      slug: item.slug,
      name: item.name,
      price: item.price,
      created: order.created,
      expiresAt,
      downloads: item.downloads.map((d) => ({
        id: d.id,
        label: d.label,
        filename: d.filename,
        url: `/download?session_id=${encodeURIComponent(order.sessionId)}&item=${encodeURIComponent(d.id)}`,
      })),
    },
    200,
  );
}
