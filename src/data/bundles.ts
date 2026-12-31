import { pricing, type BundleId } from '../config/pricing';
import { products, type CategoryId } from './products';

export type Bundle = {
  id: BundleId;
  checkoutId: `bundle-${BundleId}`;
  name: string;
  category: CategoryId;
  promise: string;
  story: string;
  productIds: string[];
  price: number;
  separately: number;
  savings: number;
};

export const bundles: Bundle[] = [
  {
    id: 'launch',
    checkoutId: 'bundle-launch',
    name: 'Launch Bundle',
    category: 'launch',
    promise: "From deciding to open, to accounts, to your first client.",
    story: "Start by finding out if you can afford it. Then open in 12 weeks with the steps in order, and set up the accounts so client money never mixes with yours. Buy this one if the firm does not exist yet.",
    productIds: products.filter((p) => p.category === 'launch').map((p) => p.id),
    ...pricing.bundles.launch,
  },
  {
    id: 'tech-stack',
    checkoutId: 'bundle-tech-stack',
    name: 'Tech Stack Bundle',
    category: 'tech-stack',
    promise: "Software, AI, and files, set up once and set up right.",
    story: "Choose tools with the monthly bill in front of you. Give AI the first drafts and keep client facts out of them. Then put every file somewhere you can find it. Buy this one before you start three free trials.",
    productIds: products.filter((p) => p.category === 'tech-stack').map((p) => p.id),
    ...pricing.bundles['tech-stack'],
  },
  {
    id: 'clients-marketing',
    checkoutId: 'bundle-clients-marketing',
    name: 'Clients & Marketing Bundle',
    category: 'clients-marketing',
    promise: "Get found, answer the phone, and earn the next referral.",
    story: "The website copy brings people in. The intake script and follow-up turn them into clients. The review and referral kit keeps the good ones sending more. Buy this one when you're open and the phone is too quiet.",
    productIds: products.filter((p) => p.category === 'clients-marketing').map((p) => p.id),
    ...pricing.bundles['clients-marketing'],
  },
  {
    id: 'operations-billing',
    checkoutId: 'bundle-operations-billing',
    name: 'Operations & Billing Bundle',
    category: 'operations-billing',
    promise: "Price the work, collect the money, and write down how it's done.",
    story: "Find out what your flat fees earn you. Send the invoices, and use the reminders when they go unpaid. Put the rest of the firm's routine on paper so it runs the same way every time. Buy this one when you're busy and the bank balance doesn't show it.",
    productIds: products.filter((p) => p.category === 'operations-billing').map((p) => p.id),
    ...pricing.bundles['operations-billing'],
  },
  {
    id: 'money',
    checkoutId: 'bundle-money',
    name: 'Money Bundle',
    category: 'money',
    promise: "Your pay, your taxes, and books your CPA can read.",
    story: "Work out what you need at home. Pay yourself before the money disappears into the firm. Close the books in about an hour a month and walk into tax season with a packet instead of a shoebox. Buy this one when the first real money comes in.",
    productIds: products.filter((p) => p.category === 'money').map((p) => p.id),
    ...pricing.bundles.money,
  },
];

export function getBundle(id: string): Bundle | undefined {
  return bundles.find((bundle) => bundle.id === id);
}
