import '@simple-portal-ui/core/css';
import './styles.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { icons } from '@simple-portal-ui/core/icons';

import {
  ORDER_PERIODS,
  SALES_DAYS,
  GROWTH_MONTHS,
  AGE_SLICES,
  FUNNEL_STAGES,
  DEVICE_SHARES,
  STATS,
  statsForPeriod
} from './data';
import type { OrderSeriesKey, Stat } from './data';
import {
  createOrdersChart,
  createSalesChart,
  createGrowthChart,
  createAgeChart,
  createFunnelChart,
  createDeviceChart
} from './charts';

gsap.registerPlugin(ScrollTrigger);

/* ---- helpers ---------------------------------------------------------------- */
function icon(name: string, size = 20): string {
  const body = icons[name] ?? icons.dot;
  return `<svg class="spui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
}

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const numberFormat = new Intl.NumberFormat('en-US');

interface Activity {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: string;
  tone: string;
  date: string;
  channel: string;
  city: string;
}

const ACTIVITY: Activity[] = [
  { id: '#ORD-7841', customer: 'Jessica Smith', product: 'Men Grey Hoodie', amount: '$124.97', status: 'Paid', tone: 'success', date: '24.05.2026 · 09:42', channel: 'iOS App', city: 'New York, US' },
  { id: '#ORD-7840', customer: 'Andrew Brown', product: 'Women Striped T-Shirt', amount: '$55.42', status: 'Pending', tone: 'neutral', date: '23.05.2026 · 18:15', channel: 'Web checkout', city: 'London, UK' },
  { id: '#ORD-7839', customer: 'Kevin Miller', product: 'Women White T-Shirt', amount: '$89.90', status: 'Paid', tone: 'success', date: '23.05.2026 · 14:03', channel: 'Android App', city: 'Toronto, CA' },
  { id: '#ORD-7838', customer: 'Jack Wilson', product: 'Men White T-Shirt', amount: '$144.94', status: 'Pending', tone: 'neutral', date: '22.05.2026 · 11:27', channel: 'Web checkout', city: 'Sydney, AU' },
  { id: '#ORD-7837', customer: 'Arthur Clark', product: 'Women Red T-Shirt', amount: '$70.52', status: 'Paid', tone: 'success', date: '22.05.2026 · 08:50', channel: 'iOS App', city: 'Berlin, DE' }
];

const AGE_COLORS = ['#1e5eff', '#4f81ff', '#89abff', '#d9e4ff'];

/* ---- page markup --------------------------------------------------------------- */
function statMarkup(stat: Stat): string {
  const prefix = stat.prefix ?? '';
  return `<div class="spui-stat" data-stat="${stat.key}">
    <div>
      <div class="spui-stat__value" data-stat-value data-prefix="${prefix}">0</div>
      <div class="spui-stat__label">${stat.label}</div>
      <div class="spui-stat__delta spui-stat__delta--${stat.direction}" data-stat-delta>${stat.delta}${icon(stat.direction === 'up' ? 'chevron-up' : 'chevron-down', 18)}</div>
    </div>
    <span class="spui-stat__icon">${icon(stat.icon, 24)}</span>
  </div>`;
}

function appMarkup(): string {
  const activeStats = STATS;
  return `
  <header class="spui-topbar" id="top">
    <a class="spui-topbar__brand" href="#top"><span>Simple Portal</span></a>
    <span class="spui-tag spui-tag--primary spui-topbar__badge">AntV G2 + GSAP</span>
    <div class="spui-topbar__actions">
      <button class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" type="button" data-replay>${icon('refresh', 18)}<span>Replay motion</span></button>
      <a class="spui-btn spui-btn--md spui-btn--icon" href="../../../pages/dashboard.html">${icon('monitor', 20)}<span>Vanilla dashboard</span></a>
    </div>
  </header>

  <div class="spui-shell">
    <aside class="spui-sidebar" aria-label="Sidebar">
      <div>
        <nav class="spui-sidebar__nav" aria-label="Main navigation">
          <div class="spui-sidebar__label" style="margin-top:6px">Showcase</div>
          <a class="spui-nav-item is-active" href="#top" aria-current="page">${icon('bar-chart', 22)}<span>Analytics · G2 + GSAP</span></a>
          <a class="spui-nav-item" href="#orders">${icon('trending-up', 22)}<span>Orders chart</span></a>
          <a class="spui-nav-item" href="#audience">${icon('users', 22)}<span>Audience</span></a>
          <a class="spui-nav-item" href="#funnels">${icon('filter', 22)}<span>Conversions</span></a>
          <a class="spui-nav-item" href="#activity">${icon('list', 22)}<span>Recent activity</span></a>
          <div class="spui-sidebar__label">Other implementations</div>
          <a class="spui-nav-item" href="../../../examples/react/dist/index.html">${icon('code', 22)}<span>React binding</span></a>
          <a class="spui-nav-item" href="../../../examples/vue/dist/index.html">${icon('code', 22)}<span>Vue 3 binding</span></a>
          <a class="spui-nav-item" href="../../../examples/svelte/dist/index.html">${icon('code', 22)}<span>Svelte 5 binding</span></a>
          <a class="spui-nav-item" href="../../../docs/frameworks.html">${icon('book', 22)}<span>Documentation</span></a>
        </nav>
      </div>
      <div class="spui-sidebar__banner">
        <div class="spui-sidebar__banner-title">Motion layer</div>
        <div class="spui-sidebar__banner-text">GSAP timelines, number counters and scroll triggers on top of the shared design tokens.</div>
        <button class="spui-btn spui-btn--white spui-btn--sm" type="button" data-replay>Replay intro</button>
      </div>
    </aside>

    <main class="spui-main">
      <header class="spui-page-header">
        <div>
          <h1 class="spui-page-title">Analytics</h1>
          <p class="page-subtitle">AntV G2 5 charts with native interactions, animated with GSAP 3 — rendered inside Simple Portal UI tokens.</p>
        </div>
        <div class="spui-page-actions">
          <span class="spui-tag">${icon('bar-chart', 16)} AntV G2 5.4</span>
          <span class="spui-tag spui-tag--primary">${icon('zap', 16)} GSAP 3.15</span>
        </div>
      </header>

      <div class="spui-stack">
        <section class="spui-card spui-stat-strip" id="overview" aria-label="Key metrics">
          ${activeStats.map(statMarkup).join('\n')}
        </section>

        <div class="spui-row">
          <section class="spui-card spui-col-9 motion-card" id="orders">
            <div class="card-head">
              <h2 class="spui-card__title">Orders Over Time</h2>
              <div class="spui-segmented segmented-wrap" role="tablist" aria-label="Time period">
                ${(Object.keys(ORDER_PERIODS) as OrderSeriesKey[]).map((key, i) => `<button type="button" class="spui-segmented__item${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-period="${key}">${key}</button>`).join('')}
              </div>
            </div>
            <div class="chart-metrics">
              <div>
                <div class="chart-metric__value" data-metric="previous">472</div>
                <div class="chart-metric__label" data-metric-label="previous">Previous</div>
              </div>
              <div>
                <div class="chart-metric__value" data-metric="current">645</div>
                <div class="chart-metric__label" data-metric-label="current">Current</div>
              </div>
            </div>
            <div class="chart-host chart-host--tall" id="ordersChart" role="img" aria-label="Orders over time line chart"></div>
          </section>

          <section class="spui-card spui-col-3 motion-card" style="padding:28px">
            <h2 class="spui-card__title">Last 7 Days Sales</h2>
            <div style="margin-top:14px">
              <div class="chart-metric__value">1,259</div>
              <div class="chart-metric__label">Items Sold</div>
            </div>
            <div style="margin-top:14px">
              <div class="chart-metric__value">$12,546</div>
              <div class="chart-metric__label">Revenue</div>
            </div>
            <hr style="margin:20px 0 10px">
            <div class="chart-host" id="salesChart" role="img" aria-label="Last 7 days sales column chart"></div>
          </section>
        </div>

        <div class="spui-row" id="audience">
          <section class="spui-card spui-col-8 motion-reveal">
            <div class="card-head">
              <div>
                <h2 class="spui-card__title">Customer Growth</h2>
                <p class="page-subtitle">New customers acquired per month — hover the area for G2 tooltips.</p>
              </div>
              <span class="spui-badge spui-badge--success spui-badge--dot">+12.4% YoY</span>
            </div>
            <div class="chart-host" id="growthChart" style="min-height:286px" role="img" aria-label="Customer growth area chart"></div>
          </section>

          <section class="spui-card spui-col-4 motion-reveal">
            <div class="card-head">
              <h2 class="spui-card__title">Age Distribution</h2>
            </div>
            <div class="chart-host" id="ageChart" role="img" aria-label="Age distribution donut chart"></div>
            <div class="donut-summary">
              ${AGE_SLICES.map((slice, i) => `<div class="donut-summary__row"><span class="legend-dot" style="background:${AGE_COLORS[i]}"></span>${slice.name}<strong>${slice.value}%</strong></div>`).join('')}
            </div>
          </section>
        </div>

        <div class="spui-row" id="funnels">
          <section class="spui-card spui-col-7 motion-reveal">
            <div class="card-head">
              <div>
                <h2 class="spui-card__title">Store Funnel</h2>
                <p class="page-subtitle">Visitors who moved through each stage of the purchase journey.</p>
              </div>
              <span class="spui-badge spui-badge--success spui-badge--dot">28% Conversion Rate</span>
            </div>
            <div class="chart-host" id="funnelChart" style="min-height:264px" role="img" aria-label="Store funnel bar chart"></div>
          </section>

          <section class="spui-card spui-col-5 motion-reveal">
            <div class="card-head">
              <h2 class="spui-card__title">Visits by Device</h2>
            </div>
            <div class="chart-host" id="deviceChart" role="img" aria-label="Visits by device column chart"></div>
          </section>
        </div>

        <section class="spui-card motion-reveal" id="activity">
          <div class="card-head">
            <div>
              <h2 class="spui-card__title">Recent Activity</h2>
              <p class="page-subtitle">Select a row to open its detail dialog — the GSAP modal timeline runs on open and close.</p>
            </div>
            <button class="spui-btn spui-btn--secondary spui-btn--sm spui-btn--icon" type="button" data-replay>${icon('refresh', 18)}<span>Replay motion</span></button>
          </div>
          <div class="spui-table-wrap">
            <table class="spui-table spui-table--hover">
              <thead><tr><th>Order</th><th>Customer</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${ACTIVITY.map((a, i) => `<tr class="activity-row" tabindex="0" role="button" aria-label="Open details for ${a.id}" data-activity="${i}">
                  <td class="spui-fw-500">${a.id}</td>
                  <td>${a.customer}</td>
                  <td>${a.product}</td>
                  <td>${a.date.split(' · ')[0]}</td>
                  <td class="spui-fw-500">${a.amount}</td>
                  <td><span class="spui-badge spui-badge--${a.tone}">${a.status}</span></td>
                  <td class="spui-text-right">${icon('chevron-right', 18)}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="motion-note">${icon('zap', 16)}<span>GSAP: staggered entrance, animated counters, ScrollTrigger reveals, modal timeline, toast transitions. G2: path-in / morphing / scale animations, tooltips, legend filter and brush highlight.</span></div>
        </section>
      </div>
    </main>
  </div>

  <div class="spui-modal" id="detailModal" role="dialog" aria-modal="true" aria-labelledby="detailTitle" aria-hidden="true">
    <div class="spui-modal__overlay" data-detail-close></div>
    <div class="spui-modal__dialog" style="max-width:500px">
      <div class="spui-modal__header">
        <div>
          <h2 class="spui-modal__title" id="detailTitle">Order details</h2>
          <p class="spui-modal__subtitle" id="detailSubtitle"></p>
        </div>
        <button class="spui-modal__close" type="button" aria-label="Close" data-detail-close>${icon('close', 22)}</button>
      </div>
      <div class="spui-modal__body">
        <dl class="detail-grid" id="detailGrid"></dl>
      </div>
      <div class="spui-modal__footer">
        <button class="spui-btn spui-btn--ghost spui-btn--md" type="button" data-detail-close>Close</button>
        <button class="spui-btn spui-btn--md" type="button" id="detailConfirm">Open full order</button>
      </div>
    </div>
  </div>

  <div class="spui-toast-stack" id="toastStack" aria-live="polite"></div>
  `;
}

/* ---- mount ------------------------------------------------------------------------ */
const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('Missing #app root element');
root.innerHTML = appMarkup();

/* ---- charts ------------------------------------------------------------------------- */
let activePeriod: OrderSeriesKey = 'Last 12 Hours';

const ordersChart = createOrdersChart(document.querySelector('#ordersChart')!, ORDER_PERIODS[activePeriod].points);
const salesChart = createSalesChart(document.querySelector('#salesChart')!, SALES_DAYS);
const growthChart = createGrowthChart(document.querySelector('#growthChart')!, GROWTH_MONTHS);
const ageChart = createAgeChart(document.querySelector('#ageChart')!, AGE_SLICES);
const funnelChart = createFunnelChart(document.querySelector('#funnelChart')!, FUNNEL_STAGES);
const deviceChart = createDeviceChart(document.querySelector('#deviceChart')!, DEVICE_SHARES);

// G2 element click → toast (Sales column chart)
salesChart.on('element:click' as never, (event: unknown) => {
  const datum = (event as { data?: { data?: { day?: string; sales?: number } } })?.data?.data;
  if (datum?.day) toast(`Day ${datum.day}: ${datum.sales} items sold`);
});

/* ---- animated counters ---------------------------------------------------------------- */
function formatNumber(value: number, prefix = ''): string {
  return `${prefix}${numberFormat.format(Math.round(value))}`;
}

function countTo(el: HTMLElement, target: number, prefix = '', duration = 1.1): void {
  const state = { value: Number(el.dataset.raw ?? 0) };
  el.dataset.raw = String(target);
  if (prefersReduced || duration <= 0) {
    el.textContent = formatNumber(target, prefix);
    return;
  }
  gsap.to(state, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = formatNumber(state.value, prefix);
    }
  });
}

function syncStats(stats: Stat[], animate: boolean): void {
  stats.forEach((stat) => {
    const card = root!.querySelector<HTMLElement>(`[data-stat="${stat.key}"]`);
    if (!card) return;
    const valueEl = card.querySelector<HTMLElement>('[data-stat-value]');
    const deltaEl = card.querySelector<HTMLElement>('[data-stat-delta]');
    if (valueEl) {
      if (animate) countTo(valueEl, stat.value, stat.prefix ?? '', 0.9);
      else countTo(valueEl, stat.value, stat.prefix ?? '', 0);
    }
    if (deltaEl) {
      deltaEl.className = `spui-stat__delta spui-stat__delta--${stat.direction}`;
      deltaEl.innerHTML = `${stat.delta}${icon(stat.direction === 'up' ? 'chevron-up' : 'chevron-down', 18)}`;
    }
  });
}

/* ---- toasts with GSAP transitions -------------------------------------------------------- */
function toast(message: string, type: 'success' | 'danger' | 'neutral' = 'success'): void {
  const stack = document.querySelector<HTMLElement>('#toastStack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = `spui-toast spui-toast--light spui-toast--${type}`;
  el.setAttribute('role', 'status');
  const glyph = type === 'danger' ? 'alert-circle' : type === 'neutral' ? 'info' : 'check-circle';
  el.innerHTML = `<span class="spui-toast__icon">${icon(glyph, 20)}</span><span class="spui-toast__text"></span><button class="spui-toast__close" type="button" aria-label="Dismiss">${icon('close', 18)}</button>`;
  el.querySelector('.spui-toast__text')!.textContent = message;
  stack.appendChild(el);

  const dismiss = (): void => {
    if (prefersReduced) {
      el.remove();
      return;
    }
    gsap.to(el, { autoAlpha: 0, y: 10, duration: 0.22, ease: 'power2.in', onComplete: () => el.remove() });
  };
  el.querySelector('.spui-toast__close')!.addEventListener('click', dismiss);
  if (prefersReduced) return;
  gsap.fromTo(el, { autoAlpha: 0, y: 16, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: 'power3.out' });
  window.setTimeout(dismiss, 2800);
}

/* ---- modal timeline ----------------------------------------------------------------------- */
const modal = document.querySelector<HTMLElement>('#detailModal')!;
const modalOverlay = modal.querySelector<HTMLElement>('.spui-modal__overlay')!;
const modalDialog = modal.querySelector<HTMLElement>('.spui-modal__dialog')!;
let modalTimeline: gsap.core.Timeline | null = null;
let lastFocused: HTMLElement | null = null;

function fillDetail(activity: Activity): void {
  const title = modal.querySelector<HTMLElement>('#detailTitle');
  const subtitle = modal.querySelector<HTMLElement>('#detailSubtitle');
  const grid = modal.querySelector<HTMLElement>('#detailGrid');
  if (title) title.textContent = `Order ${activity.id}`;
  if (subtitle) subtitle.textContent = `${activity.date} · ${activity.channel}`;
  if (grid) {
    const entries: [string, string][] = [
      ['Customer', activity.customer],
      ['Product', activity.product],
      ['Amount', activity.amount],
      ['Status', activity.status],
      ['Channel', activity.channel],
      ['Location', activity.city]
    ];
    grid.innerHTML = entries.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  }
}

function openDetail(activity: Activity): void {
  fillDetail(activity);
  lastFocused = document.activeElement as HTMLElement | null;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('spui-modal-open');
  if (prefersReduced) {
    modal.querySelector<HTMLElement>('[data-detail-close].spui-modal__close')?.focus();
    return;
  }
  modalTimeline?.kill();
  modalTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo(modalOverlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.24 })
    .fromTo(modalDialog, { autoAlpha: 0, y: 28, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.5)' }, '-=0.12')
    .fromTo(modalDialog.querySelectorAll('.detail-grid > div'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.28, stagger: 0.05 }, '-=0.2');
  modal.querySelector<HTMLElement>('.spui-modal__close')?.focus();
}

function closeDetail(): void {
  if (!modal.classList.contains('is-open')) return;
  const finish = (): void => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('spui-modal-open');
    lastFocused?.focus();
  };
  if (prefersReduced) {
    finish();
    return;
  }
  modalTimeline?.kill();
  gsap.to(modalDialog, { autoAlpha: 0, y: 16, scale: 0.97, duration: 0.2, ease: 'power2.in' });
  gsap.to(modalOverlay, { autoAlpha: 0, duration: 0.22, onComplete: finish });
}

modal.querySelectorAll('[data-detail-close]').forEach((el) => el.addEventListener('click', closeDetail));
modal.querySelector('#detailConfirm')?.addEventListener('click', () => {
  const title = modal.querySelector<HTMLElement>('#detailTitle')?.textContent ?? 'Order';
  closeDetail();
  toast(`${title} opened in Orders`, 'neutral');
});

document.querySelectorAll<HTMLElement>('[data-activity]').forEach((row) => {
  const open = (): void => openDetail(ACTIVITY[Number(row.dataset.activity)]);
  row.addEventListener('click', open);
  row.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeDetail();
});

/* ---- motion: intro timeline, counters, scroll reveals ------------------------------------ */
function animateCounters(): void {
  const period = ORDER_PERIODS[activePeriod];
  syncStats(statsForPeriod(period), true);
  const previous = document.querySelector<HTMLElement>('[data-metric="previous"]');
  const current = document.querySelector<HTMLElement>('[data-metric="current"]');
  if (previous) countTo(previous, period.totals[0], '', 1.1);
  if (current) countTo(current, period.totals[1], '', 1.1);
  document.querySelectorAll<HTMLElement>('.spui-col-3 .chart-metric__value').forEach((el, index) => {
    if (el.dataset.raw !== undefined) return;
    countTo(el, index === 0 ? 1259 : 12546, index === 1 ? '$' : '', 1.2);
  });
}

let introTimeline: gsap.core.Timeline | null = null;

function playIntro(): void {
  if (prefersReduced) {
    animateCounters();
    return;
  }
  introTimeline?.kill();
  ScrollTrigger.refresh();
  introTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
  introTimeline
    .fromTo('.spui-page-header', { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.5, clearProps: 'transform,opacity,visibility' })
    .fromTo('.spui-stat', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08, clearProps: 'transform,opacity,visibility' }, '-=0.28')
    .add(animateCounters, '-=0.5')
    .fromTo('.motion-card', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1, clearProps: 'transform,opacity,visibility' }, '-=0.55');
}

function setupScrollReveals(): void {
  if (prefersReduced) return;
  document.querySelectorAll<HTMLElement>('.motion-reveal').forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 34 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      }
    );
  });
}

/* ---- period switching ---------------------------------------------------------------------- */
const periodButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-period]'));

function setPeriod(key: OrderSeriesKey): void {
  if (key === activePeriod) return;
  activePeriod = key;
  periodButtons.forEach((btn) => {
    const on = btn.dataset.period === key;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-selected', String(on));
  });

  const period = ORDER_PERIODS[key];
  void ordersChart.changeData(period.points);

  const previousLabel = document.querySelector<HTMLElement>('[data-metric-label="previous"]');
  const currentLabel = document.querySelector<HTMLElement>('[data-metric-label="current"]');
  if (previousLabel) previousLabel.textContent = period.labels[0];
  if (currentLabel) currentLabel.textContent = period.labels[1];

  const previous = document.querySelector<HTMLElement>('[data-metric="previous"]');
  const current = document.querySelector<HTMLElement>('[data-metric="current"]');
  if (previous) countTo(previous, period.totals[0], '', 0.8);
  if (current) countTo(current, period.totals[1], '', 0.8);
  syncStats(statsForPeriod(period), true);

  if (!prefersReduced) {
    gsap.fromTo('.chart-metrics .chart-metric__label', { autoAlpha: 0.2, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
    gsap.fromTo('#ordersChart', { autoAlpha: 0.55 }, { autoAlpha: 1, duration: 0.45, ease: 'power2.out' });
  }
  toast(`Period switched to ${key}`, 'neutral');
}

periodButtons.forEach((btn) => btn.addEventListener('click', () => setPeriod(btn.dataset.period as OrderSeriesKey)));

/* ---- replay -------------------------------------------------------------------------------- */
function replayAll(): void {
  window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  void ordersChart.changeData(ORDER_PERIODS[activePeriod].points);
  void salesChart.changeData(SALES_DAYS);
  void growthChart.changeData(GROWTH_MONTHS);
  void ageChart.changeData(AGE_SLICES);
  void funnelChart.changeData(FUNNEL_STAGES);
  void deviceChart.changeData(DEVICE_SHARES);
  playIntro();
  toast('Motion replayed', 'neutral');
}

document.querySelectorAll<HTMLElement>('[data-replay]').forEach((btn) => btn.addEventListener('click', replayAll));

/* ---- boot ---------------------------------------------------------------------------------- */
setupScrollReveals();
playIntro();
