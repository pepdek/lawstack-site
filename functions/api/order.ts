import type { PagesContext } from '../_lib/types';
import { resolveOrder } from '../_lib/catalog';
import { ensureAgentLink, kitsForSlug } from '../_lib/agent';
import { centsToDollars, purchaseEventId } from '../_lib/meta';
import { buildAgentScript } from '../../src/data/agent';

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

  // The downloads matter most, so a problem here must never block them.
  let agent: { script: string; fileUrl: string } | null = null;
  try {
    const key = await ensureAgentLink(context.env, order.sessionId, item.slug, order.created);
    const kits = kitsForSlug(item.slug);
    if (key && kits.length) {
      const link = `${url.origin}/agent/k/${key}`;
      agent = { script: buildAgentScript(link, kits), fileUrl: `${link}/all.txt?download=1` };
    }
  } catch {
    agent = null;
  }

  const amountTotal = centsToDollars(order.amountTotal ?? null);
  const eventId = await purchaseEventId(order.sessionId);

  return jsonResponse(
    {
      ok: true,
      sessionId: order.sessionId,
      slug: item.slug,
      name: item.name,
      price: item.price,
      amountTotal,
      currency: (order.currency || 'usd').toUpperCase(),
      event_id: eventId,
      created: order.created,
      expiresAt,
      agent,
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
