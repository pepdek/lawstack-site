/**
 * Checkout URLs for the digital-product store.
 *
 * Planned storefront: Polar (https://polar.sh), merchant of record.
 * Buy buttons read only from this file. To go live:
 *   1. Create each product in Polar (or Payhip / Stripe Payment Links later).
 *   2. Replace PLACEHOLDER with the checkout URL.
 *   3. Set `live` to true.
 *
 * `provider` is a label for docs and the placeholder page. Buttons do not
 * depend on a Polar SDK, so Payhip or Stripe Payment Links can be dropped in
 * by changing the URLs.
 *
 * Until a URL is live, buy buttons go to /checkout/unavailable/.
 */
export const checkout = {
  provider: 'polar' as 'polar' | 'payhip' | 'stripe-payment-links',
  providerName: 'Polar',
  providerUrl: 'https://polar.sh',
  live: false,
  urls: {
    '3l-to-solo-decision-kit': 'PLACEHOLDER',
    '90-day-firm-launch-checklist': 'PLACEHOLDER',
    'entity-bank-trust-account-setup-workbook': 'PLACEHOLDER',
    'solo-tech-stack-blueprint': 'PLACEHOLDER',
    'ai-prompt-pack-for-solo-lawyers': 'PLACEHOLDER',
    'firm-document-file-system-kit': 'PLACEHOLDER',
    'intake-speed-to-lead-sop': 'PLACEHOLDER',
    'new-firm-marketing-swipe-file': 'PLACEHOLDER',
    'reviews-referrals-kit': 'PLACEHOLDER',
    'billing-collections-sop': 'PLACEHOLDER',
    'flat-fee-pricing-calculator': 'PLACEHOLDER',
    'core-firm-sop-pack': 'PLACEHOLDER',
    'lawyer-personal-finance-starter': 'PLACEHOLDER',
    'owner-pay-profit-allocation-spreadsheet': 'PLACEHOLDER',
    'first-year-bookkeeping-tax-checklist': 'PLACEHOLDER',
    'bundle-launch': 'PLACEHOLDER',
    'bundle-tech-stack': 'PLACEHOLDER',
    'bundle-clients-marketing': 'PLACEHOLDER',
    'bundle-operations-billing': 'PLACEHOLDER',
    'bundle-money': 'PLACEHOLDER',
    'full-stack-current-files': 'PLACEHOLDER',
    'full-stack-lifetime': 'PLACEHOLDER',
  },
} as const;

export type CheckoutId = keyof typeof checkout.urls;

export function isCheckoutLive(id: CheckoutId): boolean {
  const url = checkout.urls[id];
  return checkout.live && Boolean(url) && url !== 'PLACEHOLDER' && url.startsWith('http');
}

export function checkoutHref(id: CheckoutId): string {
  if (isCheckoutLive(id)) return checkout.urls[id];
  return `/checkout/unavailable/?item=${encodeURIComponent(id)}`;
}
