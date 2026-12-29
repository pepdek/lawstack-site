/**
 * Checkout URLs for the digital-product store.
 *
 * Live storefront: Stripe Payment Links (https://stripe.com).
 * Buy buttons read only from this file.
 * Until a URL is live, buy buttons go to /checkout/unavailable/.
 */
export const checkout = {
  provider: 'stripe-payment-links' as 'polar' | 'payhip' | 'stripe-payment-links',
  providerName: 'Stripe',
  providerUrl: 'https://stripe.com',
  live: false,
  urls: {
    '3l-to-solo-decision-kit': 'https://buy.stripe.com/7sY00j0hjfEM0TOf049Zm0q',
    '90-day-firm-launch-checklist': 'https://buy.stripe.com/3cIcN5c01gIQ4605pu9Zm0r',
    'entity-bank-trust-account-setup-workbook': 'https://buy.stripe.com/7sY8wP9RT2S06e89FK9Zm0s',
    'solo-tech-stack-blueprint': 'https://buy.stripe.com/eVq00jaVXgIQcCw5pu9Zm0t',
    'ai-prompt-pack-for-solo-lawyers': 'https://buy.stripe.com/5kQ28r8NP508fOI9FK9Zm0u',
    'firm-document-file-system-kit': 'https://buy.stripe.com/9B6dR90hj1NWeKEg489Zm0v',
    'intake-speed-to-lead-sop': 'https://buy.stripe.com/cNi6oHaVX2S0gSMf049Zm0w',
    'new-firm-marketing-swipe-file': 'https://buy.stripe.com/5kQ3cv2prgIQcCw6ty9Zm0x',
    'reviews-referrals-kit': 'https://buy.stripe.com/9B6cN5e89dwE1XSf049Zm0y',
    'billing-collections-sop': 'https://buy.stripe.com/bJefZhfcddwEbysf049Zm0z',
    'flat-fee-pricing-calculator': 'https://buy.stripe.com/4gMcN58NP0JS8mg19e9Zm0A',
    'core-firm-sop-pack': 'https://buy.stripe.com/00w5kD8NP9go8mg19e9Zm0B',
    'lawyer-personal-finance-starter': 'https://buy.stripe.com/eVq14n3tv78gbys05a9Zm0C',
    'owner-pay-profit-allocation-spreadsheet': 'https://buy.stripe.com/fZufZh3tvfEM31W5pu9Zm0D',
    'first-year-bookkeeping-tax-checklist': 'https://buy.stripe.com/8x25kD8NP64cauo3hm9Zm0E',
    'bundle-launch': 'https://buy.stripe.com/aFafZhc01fEM5a47xC9Zm0F',
    'bundle-tech-stack': 'https://buy.stripe.com/4gMaEX3tv78g1XS6ty9Zm0G',
    'bundle-clients-marketing': 'https://buy.stripe.com/bJeeVd0hj8ck6e84lq9Zm0H',
    'bundle-operations-billing': 'https://buy.stripe.com/bJedR99RTfEMcCwg489Zm0I',
    'bundle-money': 'https://buy.stripe.com/3cI28r2prdwE4603hm9Zm0J',
    'full-stack-current-files': 'https://buy.stripe.com/14A3cv3tvfEM9qk9FK9Zm0K',
    'full-stack-lifetime': 'https://buy.stripe.com/4gMeVd2prfEMcCwbNS9Zm0L',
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
