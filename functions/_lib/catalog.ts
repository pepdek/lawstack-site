import type { Env } from './types';

export const DOWNLOAD_WINDOW_SECONDS = 30 * 24 * 60 * 60; // 30 days

export interface DownloadFile {
  id: string;
  label: string;
  filename: string;
}

export interface CatalogEntry {
  slug: string;
  name: string;
  price: number;
  downloads: DownloadFile[];
}

export interface StoredOrder {
  sessionId: string;
  slug: string;
  created: number;
  paid: boolean;
  amountTotal?: number | null;
  currency?: string | null;
}

export const PAYMENT_LINK_TO_SLUG: Record<string, string> = {
  plink_1Us5csEwYxG08QJwL5UaIsda: '3l-to-solo-decision-kit',
  plink_1Us5cwEwYxG08QJwXUIkELQM: '90-day-firm-launch-checklist',
  plink_1Us5d0EwYxG08QJwqkZcfXpy: 'entity-bank-trust-account-setup-workbook',
  plink_1Us5d2EwYxG08QJwVb69ZT9p: 'solo-tech-stack-blueprint',
  plink_1Us5d4EwYxG08QJwxOghxThc: 'ai-prompt-pack-for-solo-lawyers',
  plink_1Us5d6EwYxG08QJwWTqLS9HY: 'firm-document-file-system-kit',
  plink_1Us5d8EwYxG08QJwnHPoGuuI: 'intake-speed-to-lead-sop',
  plink_1Us5dAEwYxG08QJwP9HaLd8j: 'new-firm-marketing-swipe-file',
  plink_1Us5dCEwYxG08QJwiuR26gAe: 'reviews-referrals-kit',
  plink_1Us5dEEwYxG08QJwJzMImsCG: 'billing-collections-sop',
  plink_1Us5dGEwYxG08QJwmrYHPd38: 'flat-fee-pricing-calculator',
  plink_1Us5dJEwYxG08QJwVtCyL34d: 'core-firm-sop-pack',
  plink_1Us5dLEwYxG08QJwsmA5OqKR: 'lawyer-personal-finance-starter',
  plink_1Us5dNEwYxG08QJw4rkWx7EF: 'owner-pay-profit-allocation-spreadsheet',
  plink_1Us5dPEwYxG08QJwMqG9ndOH: 'first-year-bookkeeping-tax-checklist',
  plink_1Us5dREwYxG08QJwEDJ6z1gk: 'bundle-launch',
  plink_1Us5dTEwYxG08QJw8G0XFESQ: 'bundle-tech-stack',
  plink_1Us5dVEwYxG08QJwQLsEBDa6: 'bundle-clients-marketing',
  plink_1Us5dXEwYxG08QJwUL1j5AnS: 'bundle-operations-billing',
  plink_1Us5dZEwYxG08QJwOvrwARYO: 'bundle-money',
  plink_1Us5dbEwYxG08QJwIExXAi98: 'full-stack-current-files',
  plink_1Us5ddEwYxG08QJwNmcyP0Qn: 'full-stack-lifetime',
};

function zipFile(id: string, label: string): DownloadFile {
  return { id, label, filename: `lawstack-${id}.zip` };
}

export const CATALOG: Record<string, CatalogEntry> = {
  '3l-to-solo-decision-kit': {
    slug: '3l-to-solo-decision-kit',
    name: '3L-to-Solo Decision Kit',
    price: 19,
    downloads: [zipFile('3l-to-solo-decision-kit', '3L-to-Solo Decision Kit (ZIP)')],
  },
  '90-day-firm-launch-checklist': {
    slug: '90-day-firm-launch-checklist',
    name: '90-Day Firm Launch Checklist',
    price: 29,
    downloads: [zipFile('90-day-firm-launch-checklist', '90-Day Firm Launch Checklist (ZIP)')],
  },
  'entity-bank-trust-account-setup-workbook': {
    slug: 'entity-bank-trust-account-setup-workbook',
    name: 'Entity, Bank & Trust Account Setup Workbook',
    price: 39,
    downloads: [zipFile('entity-bank-trust-account-setup-workbook', 'Entity, Bank & Trust Account Setup Workbook (ZIP)')],
  },
  'solo-tech-stack-blueprint': {
    slug: 'solo-tech-stack-blueprint',
    name: 'Solo Tech Stack Blueprint',
    price: 39,
    downloads: [zipFile('solo-tech-stack-blueprint', 'Solo Tech Stack Blueprint (ZIP)')],
  },
  'ai-prompt-pack-for-solo-lawyers': {
    slug: 'ai-prompt-pack-for-solo-lawyers',
    name: 'AI Prompt Pack for Solo Lawyers',
    price: 29,
    downloads: [zipFile('ai-prompt-pack-for-solo-lawyers', 'AI Prompt Pack for Solo Lawyers (ZIP)')],
  },
  'firm-document-file-system-kit': {
    slug: 'firm-document-file-system-kit',
    name: 'Firm Document & File System Kit',
    price: 29,
    downloads: [zipFile('firm-document-file-system-kit', 'Firm Document & File System Kit (ZIP)')],
  },
  'intake-speed-to-lead-sop': {
    slug: 'intake-speed-to-lead-sop',
    name: 'Intake & Speed-to-Lead SOP',
    price: 49,
    downloads: [zipFile('intake-speed-to-lead-sop', 'Intake & Speed-to-Lead SOP (ZIP)')],
  },
  'new-firm-marketing-swipe-file': {
    slug: 'new-firm-marketing-swipe-file',
    name: 'New Firm Marketing Swipe File',
    price: 39,
    downloads: [zipFile('new-firm-marketing-swipe-file', 'New Firm Marketing Swipe File (ZIP)')],
  },
  'reviews-referrals-kit': {
    slug: 'reviews-referrals-kit',
    name: 'Reviews & Referrals Kit',
    price: 29,
    downloads: [zipFile('reviews-referrals-kit', 'Reviews & Referrals Kit (ZIP)')],
  },
  'billing-collections-sop': {
    slug: 'billing-collections-sop',
    name: 'Billing & Collections SOP',
    price: 39,
    downloads: [zipFile('billing-collections-sop', 'Billing & Collections SOP (ZIP)')],
  },
  'flat-fee-pricing-calculator': {
    slug: 'flat-fee-pricing-calculator',
    name: 'Flat-Fee Pricing Calculator',
    price: 29,
    downloads: [zipFile('flat-fee-pricing-calculator', 'Flat-Fee Pricing Calculator (ZIP)')],
  },
  'core-firm-sop-pack': {
    slug: 'core-firm-sop-pack',
    name: 'Core Firm SOP Pack',
    price: 49,
    downloads: [zipFile('core-firm-sop-pack', 'Core Firm SOP Pack (ZIP)')],
  },
  'lawyer-personal-finance-starter': {
    slug: 'lawyer-personal-finance-starter',
    name: 'Lawyer Personal Finance Starter',
    price: 29,
    downloads: [zipFile('lawyer-personal-finance-starter', 'Lawyer Personal Finance Starter (ZIP)')],
  },
  'owner-pay-profit-allocation-spreadsheet': {
    slug: 'owner-pay-profit-allocation-spreadsheet',
    name: 'Owner Pay & Profit Allocation Spreadsheet',
    price: 39,
    downloads: [zipFile('owner-pay-profit-allocation-spreadsheet', 'Owner Pay & Profit Allocation Spreadsheet (ZIP)')],
  },
  'first-year-bookkeeping-tax-checklist': {
    slug: 'first-year-bookkeeping-tax-checklist',
    name: 'First-Year Bookkeeping & Tax Checklist',
    price: 29,
    downloads: [zipFile('first-year-bookkeeping-tax-checklist', 'First-Year Bookkeeping & Tax Checklist (ZIP)')],
  },
  'bundle-launch': {
    slug: 'bundle-launch',
    name: 'Launch Bundle (3 Kits)',
    price: 59,
    downloads: [
      zipFile('bundle-launch', 'Complete Launch Bundle — All 3 Kits (ZIP)'),
      zipFile('3l-to-solo-decision-kit', '3L-to-Solo Decision Kit (ZIP)'),
      zipFile('90-day-firm-launch-checklist', '90-Day Firm Launch Checklist (ZIP)'),
      zipFile('entity-bank-trust-account-setup-workbook', 'Entity, Bank & Trust Account Setup Workbook (ZIP)'),
    ],
  },
  'bundle-tech-stack': {
    slug: 'bundle-tech-stack',
    name: 'Tech Stack Bundle (3 Kits)',
    price: 69,
    downloads: [
      zipFile('bundle-tech-stack', 'Complete Tech Stack Bundle — All 3 Kits (ZIP)'),
      zipFile('solo-tech-stack-blueprint', 'Solo Tech Stack Blueprint (ZIP)'),
      zipFile('ai-prompt-pack-for-solo-lawyers', 'AI Prompt Pack for Solo Lawyers (ZIP)'),
      zipFile('firm-document-file-system-kit', 'Firm Document & File System Kit (ZIP)'),
    ],
  },
  'bundle-clients-marketing': {
    slug: 'bundle-clients-marketing',
    name: 'Clients & Marketing Bundle (3 Kits)',
    price: 79,
    downloads: [
      zipFile('bundle-clients-marketing', 'Complete Clients & Marketing Bundle — All 3 Kits (ZIP)'),
      zipFile('intake-speed-to-lead-sop', 'Intake & Speed-to-Lead SOP (ZIP)'),
      zipFile('new-firm-marketing-swipe-file', 'New Firm Marketing Swipe File (ZIP)'),
      zipFile('reviews-referrals-kit', 'Reviews & Referrals Kit (ZIP)'),
    ],
  },
  'bundle-operations-billing': {
    slug: 'bundle-operations-billing',
    name: 'Operations & Billing Bundle (3 Kits)',
    price: 79,
    downloads: [
      zipFile('bundle-operations-billing', 'Complete Operations & Billing Bundle — All 3 Kits (ZIP)'),
      zipFile('billing-collections-sop', 'Billing & Collections SOP (ZIP)'),
      zipFile('flat-fee-pricing-calculator', 'Flat-Fee Pricing Calculator (ZIP)'),
      zipFile('core-firm-sop-pack', 'Core Firm SOP Pack (ZIP)'),
    ],
  },
  'bundle-money': {
    slug: 'bundle-money',
    name: 'Money Bundle (3 Kits)',
    price: 69,
    downloads: [
      zipFile('bundle-money', 'Complete Money Bundle — All 3 Kits (ZIP)'),
      zipFile('lawyer-personal-finance-starter', 'Lawyer Personal Finance Starter (ZIP)'),
      zipFile('owner-pay-profit-allocation-spreadsheet', 'Owner Pay & Profit Allocation Spreadsheet (ZIP)'),
      zipFile('first-year-bookkeeping-tax-checklist', 'First-Year Bookkeeping & Tax Checklist (ZIP)'),
    ],
  },
  'full-stack-current-files': {
    slug: 'full-stack-current-files',
    name: 'LawStack Full Stack (Current Files Only)',
    price: 149,
    downloads: [
      zipFile('full-stack', 'Complete LawStack Full Stack — All 15 Kits (ZIP)'),
      zipFile('bundle-launch', 'Launch Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-tech-stack', 'Tech Stack Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-clients-marketing', 'Clients & Marketing Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-operations-billing', 'Operations & Billing Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-money', 'Money Bundle — 3 Kits (ZIP)'),
    ],
  },
  'full-stack-lifetime': {
    slug: 'full-stack-lifetime',
    name: 'LawStack Full Stack + Lifetime Updates',
    price: 149,
    downloads: [
      zipFile('full-stack', 'Complete LawStack Full Stack — All 15 Kits (ZIP)'),
      zipFile('bundle-launch', 'Launch Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-tech-stack', 'Tech Stack Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-clients-marketing', 'Clients & Marketing Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-operations-billing', 'Operations & Billing Bundle — 3 Kits (ZIP)'),
      zipFile('bundle-money', 'Money Bundle — 3 Kits (ZIP)'),
    ],
  },
};

export function isValidSessionId(sessionId: string | null | undefined): sessionId is string {
  return typeof sessionId === 'string' && /^cs_(live|test)_[A-Za-z0-9_]{8,200}$/.test(sessionId);
}

export type OrderResolution =
  | { status: 'ok'; order: StoredOrder; item: CatalogEntry; expiresAt: number }
  | { status: 'invalid' }
  | { status: 'not_found' }
  | { status: 'expired' };

async function fetchOrderFromStripeApi(env: Env, sessionId: string): Promise<StoredOrder | null> {
  if (!env.STRIPE_SECRET_KEY) return null;
  const url = `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=line_items.data.price.product`;
  const resp = await fetch(url, {
    headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` },
  });
  if (!resp.ok) return null;
  const session = (await resp.json()) as {
    id?: string;
    payment_status?: string;
    created?: number;
    amount_total?: number | null;
    currency?: string | null;
    payment_link?: string | null;
    metadata?: Record<string, string> | null;
    line_items?: {
      data?: Array<{
        price?: {
          product?: { metadata?: Record<string, string> | null } | string;
        };
      }>;
    };
  };
  if (session.payment_status !== 'paid' || !session.id) return null;

  let slug: string | undefined;
  if (session.payment_link && PAYMENT_LINK_TO_SLUG[session.payment_link]) {
    slug = PAYMENT_LINK_TO_SLUG[session.payment_link];
  } else if (session.metadata?.slug && CATALOG[session.metadata.slug]) {
    slug = session.metadata.slug;
  } else {
    const firstProd = session.line_items?.data?.[0]?.price?.product;
    if (firstProd && typeof firstProd === 'object' && firstProd.metadata?.slug && CATALOG[firstProd.metadata.slug]) {
      slug = firstProd.metadata.slug;
    }
  }
  if (!slug || !CATALOG[slug]) return null;

  const order: StoredOrder = {
    sessionId: session.id,
    slug,
    created: typeof session.created === 'number' ? session.created : Math.floor(Date.now() / 1000),
    paid: true,
    amountTotal: session.amount_total ?? null,
    currency: session.currency ?? 'usd',
  };

  const remaining = order.created + DOWNLOAD_WINDOW_SECONDS - Math.floor(Date.now() / 1000);
  if (remaining > 60) {
    await env.DOWNLOADS.put(`order:${order.sessionId}`, JSON.stringify(order), {
      expirationTtl: Math.min(remaining, DOWNLOAD_WINDOW_SECONDS),
    });
  }
  return order;
}

export async function resolveOrder(env: Env, sessionId: string | null): Promise<OrderResolution> {
  if (!isValidSessionId(sessionId)) {
    return { status: 'invalid' };
  }

  let order = await env.DOWNLOADS.get<StoredOrder>(`order:${sessionId}`, 'json');
  if (!order) {
    order = await fetchOrderFromStripeApi(env, sessionId);
  }
  if (!order || !order.paid) {
    return { status: 'not_found' };
  }

  const item = CATALOG[order.slug];
  if (!item) {
    return { status: 'not_found' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const expiresAt = order.created + DOWNLOAD_WINDOW_SECONDS;
  if (nowSec > expiresAt) {
    return { status: 'expired' };
  }

  return { status: 'ok', order, item, expiresAt };
}
