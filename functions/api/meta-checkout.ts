import type { PagesContext } from '../_lib/types';
import {
  META_CHECKOUT_TTL_SECONDS,
  checkoutKey,
  clamp,
  isSameOrigin,
  jsonResponse,
  metaTrackingConfigured,
  type MetaCheckoutRecord,
} from '../_lib/meta';

const MAX_BODY_BYTES = 2048;

function utmFrom(input: Record<string, unknown>): Record<string, string> {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
  const utm: Record<string, string> = {};
  for (const key of keys) {
    const value = clamp(input[key], 120);
    if (value) utm[key] = value;
  }
  return utm;
}

function cookieValue(value: unknown): string {
  const text = clamp(value, 200);
  return /^[A-Za-z0-9._-]+$/.test(text) ? text : '';
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  if (!metaTrackingConfigured(env)) {
    return jsonResponse({ ok: false, error: 'disabled' }, 404);
  }
  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'forbidden' }, 403);
  }

  const length = Number(request.headers.get('Content-Length') || '0');
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'too_large' }, 413);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'too_large' }, 413);
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: 'invalid' }, 400);
  }

  if (body.consent !== true) {
    return jsonResponse({ ok: false, error: 'consent_required' }, 400);
  }

  const id = crypto.randomUUID().replace(/-/g, '');
  const record: MetaCheckoutRecord = {
    consent: true,
    fbc: cookieValue(body.fbc),
    fbp: cookieValue(body.fbp),
    userAgent: clamp(request.headers.get('User-Agent') || '', 300),
    utm: utmFrom(body),
    created: new Date().toISOString(),
  };

  await env.DOWNLOADS.put(checkoutKey(id), JSON.stringify(record), {
    expirationTtl: META_CHECKOUT_TTL_SECONDS,
  });

  return jsonResponse({ ok: true, id }, 200);
}
