import type { Env } from './types';
import { bundles } from '../../src/data/bundles';
import { products } from '../../src/data/products';

/** Agent links outlast the 30-day ZIP links because the launch plan alone runs 90 days. */
export const AGENT_LINK_SECONDS = 365 * 24 * 60 * 60;

export interface AgentLink {
  slug: string;
  created: number;
  /** Set to true in KV to shut a link off, for example after a refund. */
  revoked?: boolean;
}

export function kitsForSlug(slug: string): string[] {
  if (slug.startsWith('full-stack')) return products.map((product) => product.id);
  const bundle = bundles.find((item) => item.checkoutId === slug);
  if (bundle) return bundle.productIds;
  return products.some((product) => product.id === slug) ? [slug] : [];
}

/** Same order, same key. The key cannot be turned back into the Stripe order ID. */
export async function agentKeyForOrder(secret: string, sessionId: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`agent-link:${sessionId}`));
  return Array.from(new Uint8Array(mac)).slice(0, 20).map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Returns the buyer's agent key, creating it on first use. Null if it is revoked or cannot be made. */
export async function ensureAgentLink(env: Env, sessionId: string, slug: string, created: number): Promise<string | null> {
  if (!env.STRIPE_WEBHOOK_SECRET) return null;
  const key = await agentKeyForOrder(env.STRIPE_WEBHOOK_SECRET, sessionId);
  const existing = await env.DOWNLOADS.get<AgentLink>(`agent:${key}`, 'json');
  if (existing) return existing.revoked ? null : key;
  const link: AgentLink = { slug, created };
  await env.DOWNLOADS.put(`agent:${key}`, JSON.stringify(link), { expirationTtl: AGENT_LINK_SECONDS });
  return key;
}

export async function resolveAgentLink(env: Env, key: string): Promise<AgentLink | null> {
  if (!/^[0-9a-f]{40}$/.test(key)) return null;
  const link = await env.DOWNLOADS.get<AgentLink>(`agent:${key}`, 'json');
  return link && !link.revoked ? link : null;
}
