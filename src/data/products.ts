import { pricing, type ProductId } from '../config/pricing';

export type CategoryId =
  | 'launch'
  | 'tech-stack'
  | 'clients-marketing'
  | 'operations-billing'
  | 'money';

export type Product = {
  id: ProductId;
  number: number;
  name: string;
  category: CategoryId;
  promise: string;
  inside: string[];
  price: number;
  relatedGuides: string[];
};

export const categories: {
  id: CategoryId;
  name: string;
  summary: string;
}[] = [
  {
    id: 'launch',
    name: 'Launch',
    summary: 'Decide, open the firm, and set up the accounts in the right order.',
  },
  {
    id: 'tech-stack',
    name: 'Tech Stack',
    summary: 'Pick tools, file systems, and AI workflows with the monthly cost in view.',
  },
  {
    id: 'clients-marketing',
    name: 'Clients & Marketing',
    summary: 'Intake, website copy, reviews, and referrals without hype claims.',
  },
  {
    id: 'operations-billing',
    name: 'Operations & Billing',
    summary: 'Get paid, price the work, and run the firm from written procedures.',
  },
  {
    id: 'money',
    name: 'Money',
    summary: 'Personal finances, owner pay, and first-year books.',
  },
];

export const products: Product[] = [
  {
    id: '3l-to-solo-decision-kit',
    number: 1,
    name: '3L-to-Solo Decision Kit',
    category: 'launch',
    promise: 'Decide whether to start a firm, and plan the money for it.',
    inside: [
      'Decision worksheet',
      '12-month runway calculator (Sheets)',
      'Student-loan questions checklist',
      'Bar-to-launch timeline',
    ],
    price: pricing.products['3l-to-solo-decision-kit'],
    relatedGuides: ['start-solo-practice-after-the-bar', 'how-to-open-a-law-firm-90-day-checklist'],
  },
  {
    id: '90-day-firm-launch-checklist',
    number: 2,
    name: '90-Day Firm Launch Checklist',
    category: 'launch',
    promise: 'Open your firm in 90 days without missing a step.',
    inside: [
      'Week-by-week checklist (entity, EIN, bank accounts, insurance, bar registration, software, website)',
      'Notion version',
      'PDF version',
    ],
    price: pricing.products['90-day-firm-launch-checklist'],
    relatedGuides: ['how-to-open-a-law-firm-90-day-checklist', 'llc-vs-pllc-new-law-firm'],
  },
  {
    id: 'entity-bank-trust-account-setup-workbook',
    number: 3,
    name: 'Entity, Bank & Trust Account Setup Workbook',
    category: 'launch',
    promise: 'Set up your business and trust accounts in the right order.',
    inside: [
      'Setup order checklist',
      'Trust vs. operating account tracker',
      'Three-way reconciliation sheet',
      'State-verification checklist for IOLTA rules',
    ],
    price: pricing.products['entity-bank-trust-account-setup-workbook'],
    relatedGuides: ['how-to-set-up-iolta-trust-account', 'llc-vs-pllc-new-law-firm'],
  },
  {
    id: 'solo-tech-stack-blueprint',
    number: 4,
    name: 'Solo Tech Stack Blueprint',
    category: 'tech-stack',
    promise: 'Pick your whole tech stack in one afternoon, with the monthly cost in front of you.',
    inside: [
      'Stack maps for 3 budgets (lean, standard, growth)',
      'Comparison sheets by category',
      'Monthly cost calculator',
    ],
    price: pricing.products['solo-tech-stack-blueprint'],
    relatedGuides: ['solo-law-firm-tech-stack', 'best-practice-management-software-solo-lawyers'],
  },
  {
    id: 'ai-prompt-pack-for-solo-lawyers',
    number: 5,
    name: 'AI Prompt Pack for Solo Lawyers',
    category: 'tech-stack',
    promise: 'Use AI for firm operations safely, starting today.',
    inside: [
      '60+ prompts for intake summaries, marketing drafts, SOPs, admin and research prep',
      'Confidentiality and review checklist',
      'Links to ethics guidance, including ABA Formal Opinion 512',
    ],
    price: pricing.products['ai-prompt-pack-for-solo-lawyers'],
    relatedGuides: ['best-ai-tools-solo-lawyers', 'ai-prompt-library-law-firm-operations'],
  },
  {
    id: 'firm-document-file-system-kit',
    number: 6,
    name: 'Firm Document & File System Kit',
    category: 'tech-stack',
    promise: 'Stop losing files: one naming and folder system for the whole firm.',
    inside: [
      'Folder structure',
      'File-naming rules',
      'Matter-opening checklist',
      'Google Drive / Notion setup guide',
    ],
    price: pricing.products['firm-document-file-system-kit'],
    relatedGuides: ['solo-law-firm-tech-stack'],
  },
  {
    id: 'intake-speed-to-lead-sop',
    number: 7,
    name: 'Intake & Speed-to-Lead SOP',
    category: 'clients-marketing',
    promise: 'Answer every new lead fast and turn more of them into clients.',
    inside: [
      'Intake script',
      '5-minute response workflow',
      'Follow-up email and text sequences',
      'Intake form template',
      'Lead tracker',
    ],
    price: pricing.products['intake-speed-to-lead-sop'],
    relatedGuides: ['best-client-intake-software', 'best-crm-law-firm-intake'],
  },
  {
    id: 'new-firm-marketing-swipe-file',
    number: 8,
    name: 'New Firm Marketing Swipe File',
    category: 'clients-marketing',
    promise: 'Launch your website and ads with copy you can adapt.',
    inside: [
      'Homepage and practice-page outlines',
      'Google Ads keyword and ad copy starters',
      'Google Business Profile checklist',
      'State advertising-rules reminder',
    ],
    price: pricing.products['new-firm-marketing-swipe-file'],
    relatedGuides: ['law-firm-website-checklist-new-solos', 'google-ads-for-lawyers'],
  },
  {
    id: 'reviews-referrals-kit',
    number: 9,
    name: 'Reviews & Referrals Kit',
    category: 'clients-marketing',
    promise: 'Build a steady flow of reviews and referrals ethically.',
    inside: [
      'Review request templates',
      'Referral-source tracker',
      'Thank-you templates',
      'Ethics note on testimonials and referral payments',
    ],
    price: pricing.products['reviews-referrals-kit'],
    relatedGuides: ['law-firm-website-checklist-new-solos'],
  },
  {
    id: 'billing-collections-sop',
    number: 10,
    name: 'Billing & Collections SOP',
    category: 'operations-billing',
    promise: 'Get paid faster with a simple billing routine.',
    inside: [
      'Monthly billing calendar',
      'Reminder sequence',
      'Payment-plan template',
      'Accounts-receivable tracker',
    ],
    price: pricing.products['billing-collections-sop'],
    relatedGuides: ['best-legal-billing-payment-software', 'flat-fee-vs-hourly-billing'],
  },
  {
    id: 'flat-fee-pricing-calculator',
    number: 11,
    name: 'Flat-Fee Pricing Calculator',
    category: 'operations-billing',
    promise: 'Price flat-fee matters from your real costs and time.',
    inside: [
      'Sheets calculator for time, cost, margin and effective hourly rate',
      'Pricing menu template',
    ],
    price: pricing.products['flat-fee-pricing-calculator'],
    relatedGuides: ['flat-fee-vs-hourly-billing'],
  },
  {
    id: 'core-firm-sop-pack',
    number: 12,
    name: 'Core Firm SOP Pack',
    category: 'operations-billing',
    promise: 'Run the firm from written procedures, not memory.',
    inside: [
      'SOPs for opening and closing matters',
      'Conflict checks (workflow only)',
      'Calendar and deadlines',
      'File closing',
      'Offboarding',
    ],
    price: pricing.products['core-firm-sop-pack'],
    relatedGuides: ['how-to-open-a-law-firm-90-day-checklist'],
  },
  {
    id: 'lawyer-personal-finance-starter',
    number: 13,
    name: 'Lawyer Personal Finance Starter',
    category: 'money',
    promise: 'Get your own money organized in your first year.',
    inside: [
      'Personal budget',
      'Tax set-aside tracker',
      'Emergency-fund plan',
      'Insurance checklist (disability, life, malpractice)',
    ],
    price: pricing.products['lawyer-personal-finance-starter'],
    relatedGuides: ['1m-solo-law-firm', 'malpractice-insurance-new-solo-lawyers'],
  },
  {
    id: 'owner-pay-profit-allocation-spreadsheet',
    number: 14,
    name: 'Owner Pay & Profit Allocation Spreadsheet',
    category: 'money',
    promise: 'Pay yourself consistently and know your real profit.',
    inside: [
      'Monthly allocation sheet for taxes, owner pay, profit and operating costs',
      'Dashboard',
    ],
    price: pricing.products['owner-pay-profit-allocation-spreadsheet'],
    relatedGuides: ['1m-solo-law-firm'],
  },
  {
    id: 'first-year-bookkeeping-tax-checklist',
    number: 15,
    name: 'First-Year Bookkeeping & Tax Checklist',
    category: 'money',
    promise: 'Keep clean books and avoid first-year tax surprises.',
    inside: [
      'Monthly bookkeeping checklist',
      'Chart of accounts starter',
      'Quarterly estimated-tax calendar',
      'CPA handoff checklist',
    ],
    price: pricing.products['first-year-bookkeeping-tax-checklist'],
    relatedGuides: ['1m-solo-law-firm'],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function productsInCategory(category: CategoryId): Product[] {
  return products.filter((product) => product.category === category);
}

export function categoryById(id: CategoryId) {
  return categories.find((category) => category.id === id);
}
