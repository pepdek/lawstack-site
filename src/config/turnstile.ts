/**
 * Cloudflare Turnstile for future forms.
 *
 * Off by default. The newsletter form is the only form on this static site.
 * A Turnstile secret must never be committed. This static build cannot verify
 * a secret by itself. When a form provider is connected, turn Turnstile on in
 * that provider or in a Cloudflare Pages Function, then set enabled: true and
 * paste the public site key.
 *
 * Until then the widget is not rendered and no Turnstile script loads.
 */
export const turnstile = {
  enabled: false,
  siteKey: 'PLACEHOLDER',
} as const;

export function turnstileReady(): boolean {
  return turnstile.enabled && Boolean(turnstile.siteKey) && turnstile.siteKey !== 'PLACEHOLDER';
}
