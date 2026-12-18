export type OrderStatus = 'Paid' | 'Pending' | 'Shipped' | 'Failed';

export type SortKey = 'newest' | 'amount-desc' | 'amount-asc';

export interface Order {
  id: string;
  customer: string;
  product: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  amount: number;
  status: OrderStatus;
  receipt?: boolean;
}

export const ORDER_STATUSES: OrderStatus[] = ['Paid', 'Pending', 'Shipped', 'Failed'];

export const PRODUCTS: string[] = [
  'Men Grey Hoodie',
  'Women Striped T-Shirt',
  'Women White T-Shirt',
  'Men White T-Shirt',
  'Women Red T-Shirt'
];

export const INITIAL_ORDERS: Order[] = [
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
  { id: 'ORD-7828', customer: 'Mia Hall', product: 'Women White T-Shirt', date: '2026-05-17', amount: 42.75, status: 'Shipped' },
  { id: 'ORD-7827', customer: 'Lucas Young', product: 'Men Grey Hoodie', date: '2026-05-17', amount: 132.5, status: 'Paid' },
  { id: 'ORD-7826', customer: 'Amelia King', product: 'Women Red T-Shirt', date: '2026-05-16', amount: 58.2, status: 'Failed' },
  { id: 'ORD-7825', customer: 'Henry Wright', product: 'Women Striped T-Shirt', date: '2026-05-16', amount: 66.9, status: 'Pending' },
  { id: 'ORD-7824', customer: 'Chloe Scott', product: 'Men White T-Shirt', date: '2026-05-15', amount: 77.6, status: 'Paid' },
  { id: 'ORD-7823', customer: 'Daniel Green', product: 'Women White T-Shirt', date: '2026-05-15', amount: 95.15, status: 'Shipped' },
  { id: 'ORD-7822', customer: 'Grace Baker', product: 'Men Grey Hoodie', date: '2026-05-14', amount: 121.4, status: 'Paid' }
];

export const STATUS_TONES: Record<OrderStatus, 'success' | 'warning' | 'neutral' | 'primary' | 'danger'> = {
  Paid: 'success',
  Pending: 'neutral',
  Shipped: 'primary',
  Failed: 'danger'
};

export const AVATAR_TONES = ['blue', 'purple', 'green', 'yellow', 'cyan', 'red', 'grey'] as const;

export type AvatarTone = (typeof AVATAR_TONES)[number];

export function statusTone(status: OrderStatus): (typeof STATUS_TONES)[OrderStatus] {
  return STATUS_TONES[status] ?? 'neutral';
}

export function avatarTone(name: string): AvatarTone {
  const sum = Array.from(name).reduce((total, char) => total + char.charCodeAt(0), 0);
  return AVATAR_TONES[sum % AVATAR_TONES.length] ?? 'blue';
}

export function formatCurrency(value: number): string {
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
