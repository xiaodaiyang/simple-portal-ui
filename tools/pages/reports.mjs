// simple-portal-ui — Reports page
import { appPage, pageHeader, icon, badge, avatar, productThumb } from '../lib.mjs';
import { PRODUCTS, CUSTOMERS } from '../data.mjs';
import { chartAttr, chartSetsAttr, periodSelect } from './dashboards.mjs';

export function reportsPage() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const growth = [420, 470, 455, 390, 365, 440, 410, 480, 420, 445, 360, 330];
  const aov = [32, 46, 38, 52, 44, 58, 49];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const growthChart = (labels, values) => ({ type: 'bar', width: 1030, height: 300, values, labels, color: '#1e5eff', barWidth: 24, yMax: 500, grid: true, yTicks: 5, padding: { top: 16, right: 12, bottom: 32, left: 48 } });
  const growthSets = {
    'Last 12 Months': { chart: growthChart(months, growth) },
    'Last 6 Months': { chart: growthChart(months.slice(6), growth.slice(6)) },
    'Last Quarter': { chart: growthChart(months.slice(9), growth.slice(9)) }
  };
  const aovChart = (values, activeIndex, activeLabel) => ({ type: 'bar', width: 484, height: 220, values, labels: days, color: '#89abff', activeColor: '#1e5eff', activeIndex, activeLabel, barWidth: 28, yMax: 64, grid: true, yTicks: 4, padding: { top: 30, right: 8, bottom: 30, left: 40 } });
  const aovSets = {
    'This Week': { chart: aovChart(aov, 5, '$58.20') },
    'Last Week': { chart: aovChart([28, 40, 35, 44, 38, 50, 42], 5, '$50.10') }
  };
  const funnelChart = (a) => ({ type: 'funnel', width: 760, height: 270, stages: [
    { label: 'Visited Site', value: 500, valueLabel: a[0] + ' visitors' },
    { label: 'Added to Cart', value: 390, valueLabel: a[1] + ' added' },
    { label: 'Proceed to Checkout', value: 300, valueLabel: a[2] + ' started' },
    { label: 'Made a Purchase', value: 225, valueLabel: a[3] + ' purchased' }
  ] });
  const funnelSets = {
    'Last 7 Days': { chart: funnelChart(['2,480', '1,810', '1,180', '694']) },
    'Last 30 Days': { chart: funnelChart(['9,640', '7,120', '4,860', '2,910']) }
  };

  const content = `${pageHeader('Reports', {
    actions: `<button class="spui-btn spui-btn--md spui-btn--icon" type="button" data-spui-toast="Report exported as CSV">${icon('download', { size: 20 })}<span>Export Report</span></button>`
  })}
      <div class="spui-stack">
        <section class="spui-card">
          <div class="spui-chart-card__head">
            <div>
              <h2 class="spui-chart-card__title">Customer Growth</h2>
              <p class="spui-body-sm spui-text-muted spui-mt-2">New customers acquired per month</p>
            </div>
            ${periodSelect('growthChart', ['Last 12 Months', 'Last 6 Months', 'Last Quarter'])}
          </div>
          <div class="spui-chart" id="growthChart" ${chartAttr(growthSets['Last 12 Months'].chart)} ${chartSetsAttr(growthSets)}></div>
        </section>

        <section class="spui-card spui-stat-strip" aria-label="Key metrics">
          <div class="spui-stat"><div><div class="spui-stat__value">12,480</div><div class="spui-stat__label">Total Customers</div><div class="spui-stat__delta spui-stat__delta--up">8.20%${icon('chevron-up', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('users', { size: 24 })}</span></div>
          <div class="spui-stat"><div><div class="spui-stat__value">1,284</div><div class="spui-stat__label">New Customers</div><div class="spui-stat__delta spui-stat__delta--up">12.40%${icon('chevron-up', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('user-plus', { size: 24 })}</span></div>
          <div class="spui-stat"><div><div class="spui-stat__value">$48.90</div><div class="spui-stat__label">Average Order Value</div><div class="spui-stat__delta spui-stat__delta--up">4.10%${icon('chevron-up', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('receipt', { size: 24 })}</span></div>
          <div class="spui-stat"><div><div class="spui-stat__value">62%</div><div class="spui-stat__label">Returning Rate</div><div class="spui-stat__delta spui-stat__delta--down">2.80%${icon('chevron-down', { size: 18 })}</div></div><span class="spui-stat__icon">${icon('repeat', { size: 24 })}</span></div>
        </section>

        <div class="spui-row">
          <section class="spui-ring-card spui-col-3">
            <h2 class="spui-ring-card__title">Sales Goal</h2>
            <div class="spui-ring" style="--spui-ring-value:75" data-spui-ring-label="75%"></div>
            <div class="spui-ring-card__rows">
              <div class="spui-ring-card__row"><span>Sold for:</span><strong>$15.000</strong></div>
              <div class="spui-ring-card__row"><span>Month goal:</span><strong>$20.000</strong></div>
              <div class="spui-ring-card__row"><span>Left:</span><strong>$5.000</strong></div>
            </div>
          </section>
          <section class="spui-ring-card spui-col-3">
            <h2 class="spui-ring-card__title">Conversion Rate</h2>
            <div class="spui-ring" style="--spui-ring-color:var(--spui-green-100);--spui-ring-track:var(--spui-green-30);--spui-ring-value:25" data-spui-ring-label="25%"></div>
            <div class="spui-ring-card__rows">
              <div class="spui-ring-card__row"><span>Cart:</span><strong>35%</strong></div>
              <div class="spui-ring-card__row"><span>Checkout:</span><strong>29%</strong></div>
              <div class="spui-ring-card__row"><span>Purchase:</span><strong>25%</strong></div>
            </div>
          </section>
          <section class="spui-card spui-col-6">
            <div class="spui-chart-card__head">
              <div>
                <h2 class="spui-chart-card__title">Average Order Value</h2>
                <p class="spui-body-sm spui-text-muted spui-mt-2">Previous Month <strong class="spui-text-heading">$48.90</strong></p>
              </div>
              ${periodSelect('aovChart', ['This Week', 'Last Week'])}
            </div>
            <div class="spui-chart" id="aovChart" ${chartAttr(aovSets['This Week'].chart)} ${chartSetsAttr(aovSets)}></div>
          </section>
        </div>

        <div class="spui-row">
          <section class="spui-card spui-col-8">
            <div class="spui-chart-card__head">
              <div>
                <h2 class="spui-chart-card__title">Customer Demographic</h2>
                <p class="spui-body-sm spui-text-muted spui-mt-2">Where your customers are located</p>
              </div>
              <div class="spui-d-flex spui-gap-1">
                <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" aria-label="Download">${icon('download', { size: 18 })}</button>
                <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" aria-label="More">${icon('more-horizontal', { size: 18 })}</button>
              </div>
            </div>
            <div class="spui-map-layout">
              <div class="spui-map-legend">
                <div><div class="spui-map-legend__value">4,820</div><div class="spui-map-legend__label">United States</div></div>
                <div><div class="spui-map-legend__value">1,940</div><div class="spui-map-legend__label">Europe</div></div>
                <div><div class="spui-map-legend__value">860</div><div class="spui-map-legend__label">Asia Pacific</div></div>
              </div>
              <div class="spui-chart spui-map" ${chartAttr({ type: 'map', width: 590, height: 280, color: '#d9e4ff', activeColor: '#1e5eff', highlight: [{ r: 5, c: 11 }, { r: 5, c: 12 }, { r: 4, c: 9 }, { r: 6, c: 12 }, { r: 4, c: 13 }], markers: [{ r: 6, c: 11 }, { r: 4, c: 9 }, { r: 11, c: 45 }, { r: 13, c: 44 }], title: 'Customer demographic map' })}></div>
            </div>
          </section>

          <div class="spui-col-4 spui-stack spui-stack--sm">
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-chart-card__title spui-mb-4">Visits by Device</h2>
              <div class="spui-device-list">
                <div class="spui-device-list__item">${icon('mobile', { size: 20 })}<span>Mobile</span><strong>62%</strong></div>
                <div class="spui-device-list__item">${icon('tablet', { size: 20 })}<span>Tablet</span><strong>13%</strong></div>
                <div class="spui-device-list__item">${icon('laptop', { size: 20 })}<span>Laptop</span><strong>20%</strong></div>
                <div class="spui-device-list__item">${icon('monitor', { size: 20 })}<span>Other</span><strong>5%</strong></div>
              </div>
            </section>
            <section class="spui-card spui-card--pad-sm">
              <h2 class="spui-chart-card__title">Online Sessions</h2>
              <div class="spui-sessions"><strong>128</strong><span class="spui-text-success">${icon('arrow-up', { size: 18 })} 12.5%</span></div>
              <div class="spui-body-sm spui-text-muted">Active Users right now</div>
            </section>
          </div>
        </div>

        <div class="spui-row">
          <section class="spui-card spui-col-6">
            <h2 class="spui-card__title spui-mb-6">Top Customers</h2>
            <table class="spui-table spui-table--hover">
              <thead><tr><th>Customer</th><th>Orders</th><th>Total Spent</th></tr></thead>
              <tbody>
${CUSTOMERS.slice(0, 5).map((c) => `                <tr><td><span class="spui-table__cell-media">${avatar(c.name.split(' ').map((w) => w[0]).join(''), { size: 36, tone: c.tone })}<span>${c.name}</span></span></td><td>${c.orders}</td><td class="spui-fw-500">${c.spent}</td></tr>`).join('\n')}
              </tbody>
            </table>
          </section>
          <section class="spui-card spui-col-6">
            <h2 class="spui-card__title spui-mb-6">Top Products</h2>
            <table class="spui-table spui-table--hover">
              <thead><tr><th>Product</th><th>Price</th><th>Units Sold</th></tr></thead>
              <tbody>
${PRODUCTS.slice(0, 5).map((p) => `                <tr><td><span class="spui-table__cell-media">${productThumb(p.thumb, 36)}<span>${p.name}</span></span></td><td>${p.price}</td><td>${p.units}</td></tr>`).join('\n')}
              </tbody>
            </table>
          </section>
        </div>

        <div class="spui-row">
          <section class="spui-card spui-col-9">
            <div class="spui-chart-card__head">
              <div>
                <div class="spui-d-flex spui-items-center spui-gap-3">
                  <h2 class="spui-chart-card__title">Store Funnel</h2>
                  ${badge('28% Conversion Rate', 'success', 'spui-badge--dot')}
                </div>
                <p class="spui-body-sm spui-text-muted spui-mt-2">Visitors who moved through each stage of the purchase journey</p>
              </div>
              ${periodSelect('storeFunnelChart', ['Last 7 Days', 'Last 30 Days'])}
            </div>
            <div class="spui-chart" id="storeFunnelChart" ${chartAttr(funnelSets['Last 7 Days'].chart)} ${chartSetsAttr(funnelSets)}></div>
          </section>

          <section class="spui-card spui-col-3" style="padding:28px">
            <h2 class="spui-chart-card__title">Age Distribution</h2>
            <div class="spui-donut-layout spui-mt-4">
              <div class="spui-chart" style="width:112px" ${chartAttr({ type: 'donut', size: 112, stroke: 16, center: '50%', centerLabel: '0-18', segments: [{ value: 50, color: '#1e5eff' }, { value: 30, color: '#4f81ff' }, { value: 10, color: '#89abff' }, { value: 10, color: '#d9e4ff' }], title: 'Age distribution' })}></div>
              <div class="spui-donut-legend">
                <div class="spui-donut-legend__item"><span class="spui-donut-legend__swatch" style="background:#1e5eff"></span>0-18 years<strong>50%</strong></div>
                <div class="spui-donut-legend__item"><span class="spui-donut-legend__swatch" style="background:#4f81ff"></span>18-30 years<strong>30%</strong></div>
                <div class="spui-donut-legend__item"><span class="spui-donut-legend__swatch" style="background:#89abff"></span>30-40 years<strong>10%</strong></div>
                <div class="spui-donut-legend__item"><span class="spui-donut-legend__swatch" style="background:#d9e4ff"></span>Other<strong>10%</strong></div>
              </div>
            </div>
            <div class="spui-age-card__foot"><a href="customers.html" class="spui-body-sm spui-fw-500">Find out more ${icon('arrow-right', { size: 14 })}</a></div>
          </section>
        </div>
      </div>`;
  return appPage({ title: 'Reports', active: 'reports', content, scripts: ['charts'] });
}
