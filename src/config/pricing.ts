/**
 * All LawStack store prices live here so they can be changed for testing.
 * Bundle prices are planning estimates from the v1 plan, not market research.
 */
export const pricing = {
  currency: 'USD',
  products: {
    '3l-to-solo-decision-kit': 19,
    '90-day-firm-launch-checklist': 29,
    'entity-bank-trust-account-setup-workbook': 39,
    'solo-tech-stack-blueprint': 39,
    'ai-prompt-pack-for-solo-lawyers': 29,
    'firm-document-file-system-kit': 29,
    'intake-speed-to-lead-sop': 49,
    'new-firm-marketing-swipe-file': 39,
    'reviews-referrals-kit': 29,
    'billing-collections-sop': 39,
    'flat-fee-pricing-calculator': 29,
    'core-firm-sop-pack': 49,
    'lawyer-personal-finance-starter': 29,
    'owner-pay-profit-allocation-spreadsheet': 39,
    'first-year-bookkeeping-tax-checklist': 29,
  },
  categoryTotals: {
    launch: 87,
    'tech-stack': 97,
    'clients-marketing': 117,
    'operations-billing': 117,
    money: 97,
  },
  allSeparately: 515,
  bundles: {
    launch: { price: 59, separately: 87, savings: 28 },
    'tech-stack': { price: 69, separately: 97, savings: 28 },
    'clients-marketing': { price: 79, separately: 117, savings: 38 },
    'operations-billing': { price: 79, separately: 117, savings: 38 },
    money: { price: 69, separately: 97, savings: 28 },
  },
  fullStack: {
    currentFilesOnly: 149,
    lifetimeUpdates: 149,
    separately: 515,
    savingsVsSeparate: 366,
  },
  decoyAnchorCategoryBundle: 79,
  bumps: {
    restOfCategory: 29,
    aiPromptPack: 15,
    aiPromptPackRegular: 29,
    lifetimeUpdates: 19,
  },
} as const;

export type ProductId = keyof typeof pricing.products;
export type BundleId = keyof typeof pricing.bundles;

export function formatUsd(amount: number): string {
  return `$${amount}`;
}
