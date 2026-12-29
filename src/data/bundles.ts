import { pricing, type BundleId } from '../config/pricing';
import { products, type CategoryId } from './products';

export type Bundle = {
  id: BundleId;
  checkoutId: `bundle-${BundleId}`;
  name: string;
  category: CategoryId;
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
    productIds: products.filter((p) => p.category === 'launch').map((p) => p.id),
    ...pricing.bundles.launch,
  },
  {
    id: 'tech-stack',
    checkoutId: 'bundle-tech-stack',
    name: 'Tech Stack Bundle',
    category: 'tech-stack',
    productIds: products.filter((p) => p.category === 'tech-stack').map((p) => p.id),
    ...pricing.bundles['tech-stack'],
  },
  {
    id: 'clients-marketing',
    checkoutId: 'bundle-clients-marketing',
    name: 'Clients & Marketing Bundle',
    category: 'clients-marketing',
    productIds: products.filter((p) => p.category === 'clients-marketing').map((p) => p.id),
    ...pricing.bundles['clients-marketing'],
  },
  {
    id: 'operations-billing',
    checkoutId: 'bundle-operations-billing',
    name: 'Operations & Billing Bundle',
    category: 'operations-billing',
    productIds: products.filter((p) => p.category === 'operations-billing').map((p) => p.id),
    ...pricing.bundles['operations-billing'],
  },
  {
    id: 'money',
    checkoutId: 'bundle-money',
    name: 'Money Bundle',
    category: 'money',
    productIds: products.filter((p) => p.category === 'money').map((p) => p.id),
    ...pricing.bundles.money,
  },
];

export function getBundle(id: string): Bundle | undefined {
  return bundles.find((bundle) => bundle.id === id);
}
