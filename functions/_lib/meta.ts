import type { Env } from './types';

export const META_CHECKOUT_TTL_SECONDS = 30 * 24 * 60 * 60;
export const META_EVENT_PREFIX = 'lawstack.meta.purchase:';
export const META_DEFAULT_GRAPH_VERSION = 'v21.0';

export interface MetaCheckoutRecord {
  consent: true;
  fbc: string;
  fbp: string;
  userAgent: string;
  utm: Record<string, string>;
  created: string;
}

export function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export function isSameOrigin(request: Request): boolean {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin) return origin === url.origin;
  const referer = request.headers.get('Referer');
  if (!referer) return false;
  try {
    return new URL(referer).origin === url.origin;
  } catch {
    return false;
  }
}

export function clamp(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function purchaseEventId(sessionId: string): Promise<string> {
  return sha256Hex(`${META_EVENT_PREFIX}${sessionId}`);
}

export function centsToDollars(amountTotal: number | null | undefined): number | null {
  if (typeof amountTotal !== 'number' || !Number.isFinite(amountTotal)) return null;
  return Math.round(amountTotal) / 100;
}

export function metaTrackingConfigured(env: Env): boolean {
  return Boolean(env.META_PIXEL_ID && env.META_CAPI_ACCESS_TOKEN);
}

export function graphVersion(env: Env): string {
  const raw = (env.META_GRAPH_API_VERSION || META_DEFAULT_GRAPH_VERSION).trim();
  return /^v\d+\.\d+$/.test(raw) ? raw : META_DEFAULT_GRAPH_VERSION;
}

export function checkoutKey(id: string): string {
  return `meta:checkout:${id}`;
}

export function purchaseSentKey(sessionId: string): string {
  return `meta:purchase:${sessionId}`;
}

export function isCheckoutId(id: string | null | undefined): id is string {
  return typeof id === 'string' && /^[A-Za-z0-9_-]{8,80}$/.test(id);
}
