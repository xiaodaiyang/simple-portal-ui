import type { AvatarTone, Tone } from '@simple-portal-ui/react';

export type OrderStatus = 'Paid' | 'Pending' | 'Shipped' | 'Failed';

export const ORDER_STATUSES: OrderStatus[] = ['Paid', 'Pending', 'Shipped', 'Failed'];

export type StatusFilter = 'All' | OrderStatus;

export const STATUS_FILTERS: StatusFilter[] = ['All', 'Paid', 'Pending', 'Shipped', 'Failed'];

export type SortKey = 'newest' | 'amount-desc' | 'amount-asc';

export interface Order {
  id: string;
  customer: string;
  product: string;
  date: string;
  amount: number;
  status: OrderStatus;
}

export interface OrderDraft {
  customer: string;
  product: string;
  amount: number;
  status: OrderStatus;
  sendReceipt: boolean;
}

export const SEED_ORDERS: Order[] = [
  { id: 'ORD-7841', customer: 'Jessica Smith', product: 'Men Grey Hoodie', date: '2026-05-24', amount: 124.97, status: 'Paid' },
  { id: 'ORD-7840', customer: 'Andrew Brown', product: 'Women Striped T-Shirt', date: '2026-05-23', amount: 55.42, status: 'Pending' },
  { id: 'ORD-7839', customer: 'Kevin Miller', product: 'Women White T-Shirt', date: '2026-05-23', amount: 89.9, status: 'Paid' },
  { id: 'ORD-7838', customer: 'Jack Wilson', product: 'Men White T-Shirt', date: '2026-05-22', amount: 144.94, status: 'Pending' },
  { id: 'ORD-7837', customer: 'Arthur Clark', product: 'Women Red T-Shirt', date: '2026-05-22', amount: 70.52, status: 'Paid' },
  { id: 'ORD-7836', customer: 'Sophia Davis', product: 'Men Grey Hoodie', date: '2026-05-21', amount: 118.3, status: 'Shipped' },
  { id: 'ORD-7835', customer: 'Olivia Martinez', product: 'Women Striped T-Shirt', date: '2026-05-21', amount: 64.0, status: 'Paid' },
  { id: 'ORD-7834', customer: 'Liam Anderson', product: 'Men White T-Shirt', date: '2026-05-20', amount: 92.15, status: 'Failed' },
  { id: 'ORD-7833', customer: 'Emma Thompson', product: 'Women White T-Shirt', date: '2026-05-20', amount: 79.99, status: 'Paid' },
  { id: 'ORD-7832', customer: 'Noah Garcia', product: 'Women Red T-Shirt', date: '2026-05-19', amount: 54.8, status: 'Pending' },
  { id: 'ORD-7831', customer: 'Ava Robinson', product: 'Men Grey Hoodie', date: '2026-05-19', amount: 109.99, status: 'Shipped' },
  { id: 'ORD-7830', customer: 'Mark Lewis', product: 'Women Striped T-Shirt', date: '2026-05-18', amount: 61.25, status: 'Paid' },
  { id: 'ORD-7829', customer: 'Ella Walker', product: 'Men White T-Shirt', date: '2026-05-18', amount: 85.4, status: 'Paid' },
  { id: 'ORD-7828', customer: 'Lucas Hall', product: 'Men Grey Hoodie', date: '2026-05-17', amount: 99.99, status: 'Paid' },
  { id: 'ORD-7827', customer: 'Mia Allen', product: 'Women White T-Shirt', date: '2026-05-17', amount: 72.5, status: 'Shipped' },
  { id: 'ORD-7826', customer: 'Henry Young', product: 'Women Red T-Shirt', date: '2026-05-16', amount: 88.2, status: 'Failed' }
];

export const STATUS_TONES: Record<OrderStatus, Tone> = {
  Paid: 'success',
  Pending: 'warning',
  Shipped: 'primary',
  Failed: 'danger'
};

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

export function formatDate(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function todayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function nextOrderId(orders: Order[]): string {
  const highest = orders.reduce((max, order) => {
    const numeric = Number(order.id.replace(/\D/g, ''));
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max;
  }, 7825);
  return `ORD-${highest + 1}`;
}

const AVATAR_TONE_CYCLE: AvatarTone[] = ['blue', 'purple', 'green', 'cyan', 'yellow', 'red', 'grey'];

export function avatarToneFor(name: string): AvatarTone {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) >>> 0;
  }
  return AVATAR_TONE_CYCLE[hash % AVATAR_TONE_CYCLE.length] ?? 'blue';
}

export function productTone(product: string): Tone {
  if (product.toLowerCase().includes('hoodie')) return 'primary';
  if (product.toLowerCase().includes('striped')) return 'warning';
  return 'neutral';
}
