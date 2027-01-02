export const site = {
  name: 'LawStack',
  publisher: 'PepDek LLC',
  domain: 'lawstack.co',
  url: 'https://lawstack.co',
  tagline: 'Law firm templates and checklists to launch and run your solo practice. Pay once.',
  description:
    'Run your own law firm without the payroll. 15 kits and a script for your AI assistant to draft your launch plan, fees, intake, and billing. Pay once.',
  positioning:
    'LawStack makes the back office for solo law firms: templates, checklists, and spreadsheets, plus a script that has your AI assistant draft them with you. You buy it once.',
  audience: 'Solos and firms of up to 5 attorneys, from 3L through a $1M/year practice.',
  pricesChecked: '2026-12-29',
  productDisclaimer:
    'Business templates for law firm operations. Rules vary by state. Check your state bar\'s rules before use.',
} as const;

export const lawyeristLab = {
  monthlyFrom: 1199,
  monthlyHandsOn: 2499,
  contractMonths: 6,
  /** Upper end of the share of revenue Lawyerist's own page suggests for strategic support. */
  maxRevenueShare: 0.04,
  source: 'https://go.lawyerist.com/lab',
  sourceAlt: 'https://lawyerist.com/lab/',
  checked: '2026-12-31',
} as const;
