import type { PagesContext } from '../_lib/types';
import { clamp, clientIp, isSameOrigin, jsonResponse, sha256Hex } from '../_lib/request';

const CONSENT_TEXT =
  'I agree that PepDek LLC (LawStack) may store my email address. The checklist is shown on this page right after signup. The email is kept for occasional LawStack updates. I can unsubscribe or ask for deletion anytime by emailing team@lawstack.co.';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT = 8;
const RATE_WINDOW_SECONDS = 60 * 60;
const MAX_BODY_BYTES = 4096;

const DOWNLOAD = {
  html: '/solo-firm-launch-checklist.html',
  pdf: '/solo-firm-launch-checklist.pdf',
};

function utmFrom(input: Record<string, unknown>): Record<string, string> {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
  const utm: Record<string, string> = {};
  for (const key of keys) {
    const value = clamp(input[key], 120);
    if (value) utm[key] = value;
  }
  return utm;
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'forbidden', message: 'This form only accepts requests from LawStack.' }, 403);
  }

  const length = Number(request.headers.get('Content-Length') || '0');
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'too_large', message: 'That request is too large.' }, 413);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'too_large', message: 'That request is too large.' }, 413);
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: 'invalid', message: 'Send a valid email address and confirm consent.' }, 400);
  }

  if (clamp(body.website, 200)) {
    return jsonResponse({ ok: false, error: 'rejected', message: 'The signup could not be saved.' }, 400);
  }

  const email = clamp(body.email, 254).toLowerCase();
  const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';
  if (!EMAIL_RE.test(email) || !consent) {
    return jsonResponse(
      { ok: false, error: 'invalid', message: 'Enter a valid email address and check the consent box.' },
      400,
    );
  }

  const ipHash = await sha256Hex(`lawstack-subscribe:${clientIp(request)}`);
  const rateKey = `ratelimit:subscribe:${ipHash}`;
  const current = Number((await env.DOWNLOADS.get(rateKey)) || '0');
  if (current >= RATE_LIMIT) {
    return jsonResponse(
      { ok: false, error: 'rate_limited', message: 'Too many signups from this network. Try again later.' },
      429,
    );
  }
  await env.DOWNLOADS.put(rateKey, String(current + 1), { expirationTtl: RATE_WINDOW_SECONDS });

  const record = {
    email,
    consent: true,
    consentText: CONSENT_TEXT,
    timestamp: new Date().toISOString(),
    source: clamp(body.source, 200) || '/free-checklist/',
    utm: utmFrom(body),
  };

  await env.DOWNLOADS.put(`subscriber:${email}`, JSON.stringify(record));

  return jsonResponse(
    {
      ok: true,
      downloadUrl: DOWNLOAD.pdf,
      printableUrl: DOWNLOAD.html,
    },
    200,
  );
}
