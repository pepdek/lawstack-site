import type { AffiliateId } from '../config/affiliates';

export type PriceFact = {
  label: string;
  value: string;
  verified: boolean;
  source?: string;
};

export type Vendor = {
  id: AffiliateId | string;
  affiliateId?: AffiliateId;
  name: string;
  category: string;
  summary: string;
  prices: PriceFact[];
  officialUrl: string;
};

const checked = 'Checked on the vendor pricing page on 2026-12-29.';

export const vendors: Vendor[] = [
  {
    id: 'clio',
    affiliateId: 'clio',
    name: 'Clio Manage',
    category: 'Practice management',
    summary:
      'Practice management with matter, billing, trust accounting, and payments. Public page lists a starting price; higher tiers are quote-based on that page.',
    officialUrl: 'https://www.clio.com/pricing/',
    prices: [
      {
        label: 'Starting price',
        value: '$49 USD per user/month',
        verified: true,
        source: 'https://www.clio.com/pricing/',
      },
      {
        label: 'Core, Signature, Elite',
        value: 'Not listed as dollar amounts on the public pricing page. Request a quote.',
        verified: false,
      },
    ],
  },
  {
    id: 'mycase',
    affiliateId: 'mycase',
    name: 'MyCase',
    category: 'Practice management',
    summary: 'Practice management with billing, trust accounting, and optional CRM features on higher plans.',
    officialUrl: 'https://www.mycase.com/pricing/',
    prices: [
      {
        label: 'Basic, billed annually',
        value: '$50 per user/month',
        verified: true,
        source: 'https://www.mycase.com/pricing/',
      },
      {
        label: 'Basic, billed monthly',
        value: '$60 per user/month',
        verified: true,
        source: 'https://www.mycase.com/pricing/',
      },
      {
        label: 'Pro, billed annually / monthly',
        value: '$100 / $120 per user/month',
        verified: true,
        source: 'https://www.mycase.com/pricing/',
      },
      {
        label: 'Advanced, billed annually / monthly',
        value: '$130 / $150 per user/month',
        verified: true,
        source: 'https://www.mycase.com/pricing/',
      },
    ],
  },
  {
    id: 'practicepanther',
    affiliateId: 'practicepanther',
    name: 'PracticePanther',
    category: 'Practice management',
    summary: 'Practice management with time, billing, portal, and payments. Trust accounting is on the top plan.',
    officialUrl: 'https://www.practicepanther.com/pricing/',
    prices: [
      {
        label: 'Solo, monthly / annual',
        value: '$59 / $49 per user/month',
        verified: true,
        source: 'https://www.practicepanther.com/pricing/',
      },
      {
        label: 'Essential, monthly / annual',
        value: '$79 / $69 per user/month',
        verified: true,
        source: 'https://www.practicepanther.com/pricing/',
      },
      {
        label: 'Business, monthly / annual',
        value: '$99 / $89 per user/month',
        verified: true,
        source: 'https://www.practicepanther.com/pricing/',
      },
      {
        label: 'Business Pro, monthly / annual',
        value: '$124 / $114 per user/month',
        verified: true,
        source: 'https://www.practicepanther.com/pricing/',
      },
    ],
  },
  {
    id: 'smokeball',
    affiliateId: 'smokeball',
    name: 'Smokeball',
    category: 'Practice management',
    summary: 'Practice management sold by quote. The public pricing page does not list dollar amounts.',
    officialUrl: 'https://www.smokeball.com/pricing',
    prices: [
      {
        label: 'Published price',
        value: 'Quote only. Confirm with the vendor.',
        verified: false,
        source: 'https://www.smokeball.com/pricing',
      },
    ],
  },
  {
    id: 'lawpay',
    affiliateId: 'lawpay',
    name: 'LawPay',
    category: 'Billing and payments',
    summary: 'Legal payment processing with trust-account handling. Monthly fee plus processing rates.',
    officialUrl: 'https://www.lawpay.com/pricing/',
    prices: [
      {
        label: 'Monthly fee',
        value: '$19',
        verified: true,
        source: 'https://www.lawpay.com/pricing/',
      },
      {
        label: 'Visa / Mastercard / Discover',
        value: '2.99% + $0.30 per transaction',
        verified: true,
        source: 'https://www.lawpay.com/pricing/',
      },
      {
        label: 'American Express',
        value: '3.90% + $0.30 per transaction',
        verified: true,
        source: 'https://www.lawpay.com/pricing/',
      },
      {
        label: 'eCheck',
        value: '1% processing',
        verified: true,
        source: 'https://www.lawpay.com/pricing/',
      },
    ],
  },
  {
    id: 'lawmatics',
    affiliateId: 'lawmatics',
    name: 'Lawmatics',
    category: 'Intake and CRM',
    summary: 'Legal CRM and intake. The public pricing page asks for a custom quote.',
    officialUrl: 'https://www.lawmatics.com/pricing',
    prices: [
      {
        label: 'Published price',
        value: 'Custom quote. No public dollar amount on the pricing page.',
        verified: false,
        source: 'https://www.lawmatics.com/pricing',
      },
    ],
  },
  {
    id: 'smithai',
    affiliateId: 'smithai',
    name: 'Smith.ai',
    category: 'Reception',
    summary: 'Live virtual reception billed by call volume, with listed overage rates.',
    officialUrl: 'https://smith.ai/pricing',
    prices: [
      {
        label: 'Starter',
        value: '30 calls, $300/month; overage $11.50/call',
        verified: true,
        source: 'https://smith.ai/pricing',
      },
      {
        label: 'Basic',
        value: '90 calls, $810/month; overage $10.50/call',
        verified: true,
        source: 'https://smith.ai/pricing',
      },
      {
        label: 'Pro',
        value: '300 calls, $2,100/month; overage $8.50/call',
        verified: true,
        source: 'https://smith.ai/pricing',
      },
    ],
  },
  {
    id: 'nextinsurance',
    affiliateId: 'nextinsurance',
    name: 'ERGO NEXT Insurance',
    category: 'Insurance',
    summary: 'Small-business insurance. Premiums depend on the firm, state, and coverage. No public flat rate is listed here.',
    officialUrl: 'https://www.nextinsurance.com/',
    prices: [
      {
        label: 'Premium',
        value: 'Quote required. Do not treat any sample premium as a LawStack price.',
        verified: false,
      },
    ],
  },
];

export const priceCheckNote = checked;

export function vendorsIn(category: string): Vendor[] {
  return vendors.filter((vendor) => vendor.category === category);
}
