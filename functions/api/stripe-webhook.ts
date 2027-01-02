import type { PagesContext } from '../_lib/types';
import {
  CATALOG,
  DOWNLOAD_WINDOW_SECONDS,
  PAYMENT_LINK_TO_SLUG,
  type StoredOrder,
} from '../_lib/catalog';
import { sendMetaPurchase } from '../_lib/meta-capi';

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function verifyStripeSignature(
  payload: string,
  sigHeader: string | null,
  secret: string,
): Promise<boolean> {
  if (!sigHeader || !secret) return false;
  const parts = sigHeader.split(',').map((p) => p.trim());
  let timestamp = '';
  const signatures: string[] = [];
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx);
    const v = part.slice(idx + 1);
    if (k === 't') timestamp = v;
    if (k === 'v1') signatures.push(v);
  }
  if (!timestamp || signatures.length === 0) return false;

  const tsNum = Number(timestamp);
  const nowSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(tsNum) || Math.abs(nowSec - tsNum) > 300) {
    return false;
  }

  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${timestamp}.${payload}`));
  const expected = Array.from(new Uint8Array(mac))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return signatures.some((sig) => timingSafeEqualHex(sig, expected));
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;
  const secret = env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return new Response(JSON.stringify({ error: 'Webhook not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const payload = await request.text();
  const sigHeader = request.headers.get('Stripe-Signature');
  const valid = await verifyStripeSignature(payload, sigHeader, secret);
  if (!valid) {
    return new Response(JSON.stringify({ error: 'Invalid signature' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let event: {
    type?: string;
    data?: {
      object?: {
        id?: string;
        payment_status?: string;
        created?: number;
        amount_total?: number | null;
        currency?: string | null;
        payment_link?: string | null;
        metadata?: Record<string, string> | null;
        client_reference_id?: string | null;
        customer_email?: string | null;
        customer_details?: { email?: string | null } | null;
      };
    };
  };

  try {
    event = JSON.parse(payload);
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (
    event.type === 'checkout.session.completed' ||
    event.type === 'checkout.session.async_payment_succeeded'
  ) {
    const session = event.data?.object;
    if (session?.id && session.payment_status === 'paid') {
      const slug =
        (session.payment_link && PAYMENT_LINK_TO_SLUG[session.payment_link]) ||
        (session.metadata?.slug && CATALOG[session.metadata.slug] ? session.metadata.slug : undefined);

      if (slug && CATALOG[slug]) {
        const order: StoredOrder = {
          sessionId: session.id,
          slug,
          created: typeof session.created === 'number' ? session.created : Math.floor(Date.now() / 1000),
          paid: true,
          amountTotal: session.amount_total ?? null,
          currency: session.currency ?? 'usd',
        };
        await env.DOWNLOADS.put(`order:${session.id}`, JSON.stringify(order), {
          expirationTtl: DOWNLOAD_WINDOW_SECONDS,
        });
        context.waitUntil(sendMetaPurchase(env, session, slug));
      }
    }
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
