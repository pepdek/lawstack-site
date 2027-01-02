import type { Env } from './types';
import {
  checkoutKey,
  centsToDollars,
  graphVersion,
  isCheckoutId,
  metaTrackingConfigured,
  purchaseEventId,
  purchaseSentKey,
  sha256Hex,
  type MetaCheckoutRecord,
} from './meta';

const CAPI_TIMEOUT_MS = 4000;
const SENT_TTL_SECONDS = 30 * 24 * 60 * 60;

export interface PaidSession {
  id: string;
  amount_total?: number | null;
  currency?: string | null;
  client_reference_id?: string | null;
  customer_details?: { email?: string | null } | null;
  customer_email?: string | null;
}

export async function sendMetaPurchase(
  env: Env,
  session: PaidSession,
  slug: string,
): Promise<void> {
  try {
    if (!metaTrackingConfigured(env) || !session.id) return;

    const sentKey = purchaseSentKey(session.id);
    if (await env.DOWNLOADS.get(sentKey)) return;

    const ref = session.client_reference_id || '';
    if (!isCheckoutId(ref)) return;

    const consent = await env.DOWNLOADS.get<MetaCheckoutRecord>(checkoutKey(ref), 'json');
    if (!consent || consent.consent !== true) return;

    const email = (session.customer_details?.email || session.customer_email || '').trim().toLowerCase();
    const value = centsToDollars(session.amount_total ?? null);
    const currency = (session.currency || 'usd').toUpperCase();
    const eventId = await purchaseEventId(session.id);
    const userData: Record<string, unknown> = {};
    if (email) userData.em = [await sha256Hex(email)];
    if (consent.userAgent) userData.client_user_agent = consent.userAgent;
    if (consent.fbc) userData.fbc = consent.fbc;
    if (consent.fbp) userData.fbp = consent.fbp;

    const payload: Record<string, unknown> = {
      data: [
        {
          event_name: 'Purchase',
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          action_source: 'website',
          event_source_url: 'https://lawstack.co/thank-you/',
          user_data: userData,
          custom_data: {
            currency,
            value: value ?? 0,
            content_ids: [slug],
            content_type: 'product',
          },
        },
      ],
    };
    if (env.META_TEST_EVENT_CODE) payload.test_event_code = env.META_TEST_EVENT_CODE;

    const version = graphVersion(env);
    const pixelId = env.META_PIXEL_ID as string;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CAPI_TIMEOUT_MS);
    try {
      const resp = await fetch(`https://graph.facebook.com/${version}/${encodeURIComponent(pixelId)}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          access_token: env.META_CAPI_ACCESS_TOKEN,
        }),
        signal: controller.signal,
      });
      if (resp.ok) {
        await env.DOWNLOADS.put(sentKey, '1', { expirationTtl: SENT_TTL_SECONDS });
      }
    } finally {
      clearTimeout(timer);
    }
  } catch {
    // Meta must never block order saving or downloads.
  }
}
