export type OrderSeriesKey = 'Last 12 Hours' | 'Last 24 Hours' | 'Last 7 Days';

export interface OrderPoint {
  hour: string;
  orders: number;
  series: 'Previous' | 'Current';
}

export interface OrderPeriod {
  key: OrderSeriesKey;
  labels: [string, string];
  totals: [number, number];
  max: number;
  points: OrderPoint[];
}

function pairs(labels: string[], previous: number[], current: number[]): OrderPoint[] {
  const out: OrderPoint[] = [];
  labels.forEach((hour, i) => {
    out.push({ hour, orders: previous[i], series: 'Previous' });
    out.push({ hour, orders: current[i], series: 'Current' });
  });
  return out;
}

export const ORDER_PERIODS: Record<OrderSeriesKey, OrderPeriod> = {
  'Last 12 Hours': {
    key: 'Last 12 Hours',
    labels: ['Previous', 'Current'],
    totals: [472, 645],
    max: 120,
    points: pairs(
      ['4am', '5am', '6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm'],
      [25, 8, 5, 5, 8, 24, 25, 28, 30, 10, 18, 33],
      [10, 5, 15, 10, 23, 34, 30, 37, 50, 43, 25, 32]
    )
  },
  'Last 24 Hours': {
    key: 'Last 24 Hours',
    labels: ['Previous day', 'Today'],
    totals: [946, 1284],
    max: 120,
    points: pairs(
      ['12am', '2am', '4am', '6am', '8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm', '10pm'],
      [18, 22, 26, 34, 40, 46, 52, 60, 70, 66, 58, 48],
      [12, 16, 20, 30, 44, 58, 74, 92, 106, 98, 82, 64]
    )
  },
  'Last 7 Days': {
    key: 'Last 7 Days',
    labels: ['Previous week', 'This week'],
    totals: [3915, 4820],
    max: 120,
    points: pairs(
      ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      [40, 48, 52, 58, 64, 72, 66],
      [48, 58, 54, 68, 76, 86, 74]
    )
  }
};

export interface SalesDay { day: string; sales: number; tone: 'regular' | 'peak'; }

export const SALES_DAYS: SalesDay[] = [
  { day: '12', sales: 39, tone: 'regular' },
  { day: '13', sales: 55, tone: 'regular' },
  { day: '14', sales: 47, tone: 'regular' },
  { day: '15', sales: 56, tone: 'peak' },
  { day: '16', sales: 75, tone: 'regular' },
  { day: '17', sales: 94, tone: 'regular' },
  { day: '18', sales: 88, tone: 'regular' }
];

export interface MonthPoint { month: string; customers: number; }

export const GROWTH_MONTHS: MonthPoint[] = [
  { month: 'Jan', customers: 420 }, { month: 'Feb', customers: 470 }, { month: 'Mar', customers: 455 },
  { month: 'Apr', customers: 390 }, { month: 'May', customers: 365 }, { month: 'Jun', customers: 440 },
  { month: 'Jul', customers: 410 }, { month: 'Aug', customers: 480 }, { month: 'Sep', customers: 420 },
  { month: 'Oct', customers: 445 }, { month: 'Nov', customers: 360 }, { month: 'Dec', customers: 330 }
];

export interface AgeSlice { name: string; value: number; }

export const AGE_SLICES: AgeSlice[] = [
  { name: '0-18 years', value: 50 },
  { name: '18-30 years', value: 30 },
  { name: '30-40 years', value: 10 },
  { name: 'Other', value: 10 }
];

export interface FunnelStage { stage: string; visitors: number; label: string; }

export const FUNNEL_STAGES: FunnelStage[] = [
  { stage: 'Visited site', visitors: 2480, label: '2,480' },
  { stage: 'Added to cart', visitors: 1810, label: '1,810' },
  { stage: 'Proceed to checkout', visitors: 1180, label: '1,180' },
  { stage: 'Made a purchase', visitors: 694, label: '694' }
];

export interface DeviceShare { device: string; share: number; }

export const DEVICE_SHARES: DeviceShare[] = [
  { device: 'Mobile', share: 62 },
  { device: 'Tablet', share: 13 },
  { device: 'Laptop', share: 20 },
  { device: 'Other', share: 5 }
];

export interface Stat {
  key: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: string;
  direction: 'up' | 'down';
  icon: string;
}

export const STATS: Stat[] = [
  { key: 'revenue', label: 'Total Revenue', value: 10540, prefix: '$', delta: '22.45%', direction: 'up', icon: 'dollar' },
  { key: 'orders', label: 'Orders', value: 1056, delta: '15.34%', direction: 'up', icon: 'shopping-cart' },
  { key: 'sessions', label: 'Active Sessions', value: 48, delta: '18.25%', direction: 'down', icon: 'user' },
  { key: 'visits', label: 'Total Sessions', value: 5420, delta: '10.24%', direction: 'down', icon: 'users' }
];

/** Stat values derived from the selected order period. */
export function statsForPeriod(period: OrderPeriod): Stat[] {
  const [previous, current] = period.totals;
  const growth = (((current - previous) / previous) * 100).toFixed(2);
  return [
    { key: 'revenue', label: 'Total Revenue', value: Math.round(current * 16.34), prefix: '$', delta: `${growth}%`, direction: current >= previous ? 'up' : 'down', icon: 'dollar' },
    { key: 'orders', label: 'Orders', value: current, delta: `${growth}%`, direction: current >= previous ? 'up' : 'down', icon: 'shopping-cart' },
    { key: 'sessions', label: 'Active Sessions', value: Math.round(current / 13.4), delta: '18.25%', direction: 'down', icon: 'user' },
    { key: 'visits', label: 'Total Sessions', value: Math.round(current * 4.2), delta: '10.24%', direction: 'down', icon: 'users' }
  ];
}
