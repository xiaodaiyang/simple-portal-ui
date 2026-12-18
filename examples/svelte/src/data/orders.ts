import type { AvatarTone } from '@simple-portal-ui/svelte';

export type OrderStatus = 'Paid' | 'Pending' | 'Shipped' | 'Failed';

export interface Order {
  id: string;
  number: number;
  customer: string;
  product: string;
  amount: number;
  /** ISO date (YYYY-MM-DD) used for display. */
  date: string;
  /** Timestamp used for the Newest sort. */
  created: number;
  status: OrderStatus;
  receipt: boolean;
}

export const PAGE_SIZE = 5;

function seed(
  number: number,
  customer: string,
  product: string,
  date: string,
  amount: number,
  status: OrderStatus,
  receipt = true
): Order {
  return {
    id: `#ORD-${number}`,
    number,
    customer,
    product,
    amount,
    date,
    created: Date.parse(`${date}T12:00:00Z`),
    status,
    receipt
  };
}

export const initialOrders: Order[] = [
  seed(7841, 'Jessica Smith', 'Men Grey Hoodie', '2026-05-24', 124.97, 'Paid'),
  seed(7840, 'Andrew Brown', 'Women Striped T-Shirt', '2026-05-23', 55.42, 'Pending'),
  seed(7839, 'Kevin Miller', 'Women White T-Shirt', '2026-05-23', 89.9, 'Paid'),
  seed(7838, 'Jack Wilson', 'Men White T-Shirt', '2026-05-22', 144.94, 'Pending'),
  seed(7837, 'Arthur Clark', 'Women Red T-Shirt', '2026-05-22', 70.52, 'Paid'),
  seed(7836, 'Sophia Davis', 'Men Grey Hoodie', '2026-05-21', 118.3, 'Shipped'),
  seed(7835, 'Olivia Martinez', 'Women Striped T-Shirt', '2026-05-21', 64.0, 'Paid'),
  seed(7834, 'Liam Anderson', 'Men White T-Shirt', '2026-05-20', 92.15, 'Failed', false),
  seed(7833, 'Emma Thompson', 'Women White T-Shirt', '2026-05-20', 79.99, 'Paid'),
  seed(7832, 'Noah Garcia', 'Women Red T-Shirt', '2026-05-19', 54.8, 'Pending'),
  seed(7831, 'Ava Robinson', 'Men Grey Hoodie', '2026-05-19', 109.99, 'Shipped'),
  seed(7830, 'Mark Lewis', 'Women Striped T-Shirt', '2026-05-18', 61.25, 'Paid'),
  seed(7829, 'Ella Walker', 'Men White T-Shirt', '2026-05-18', 85.4, 'Paid'),
  seed(7828, 'Mia Young', 'Men Navy Hoodie', '2026-05-17', 132.5, 'Shipped'),
  seed(7827, 'Ethan King', 'Women Green T-Shirt', '2026-05-17', 47.2, 'Failed', false),
  seed(7826, 'Grace Scott', 'Women White T-Shirt', '2026-05-16', 76.0, 'Paid'),
  seed(7825, 'Henry Adams', 'Men Grey Hoodie', '2026-05-16', 121.75, 'Pending'),
  seed(7824, 'Chloe Baker', 'Women Striped T-Shirt', '2026-05-15', 58.9, 'Shipped')
];

const moneyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

export function formatMoney(value: number): string {
  return moneyFormatter.format(value);
}

export function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-');
  return year && month && day ? `${day}.${month}.${year}` : iso;
}

export function todayIso(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

const AVATAR_TONES: AvatarTone[] = ['blue', 'green', 'yellow', 'purple', 'cyan', 'red', 'grey'];

export function avatarTone(name: string): AvatarTone {
  let hash = 0;
  for (const char of name) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}
