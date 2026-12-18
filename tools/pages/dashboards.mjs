// simple-portal-ui — Dashboard pages (4 layouts)
import { appPage, pageHeader, icon, badge, avatar, productThumb } from '../lib.mjs';
import { TRANSACTIONS, PRODUCTS } from '../data.mjs';

const chartAttr = (cfg) => `data-spui-chart='${JSON.stringify(cfg)}'`;

function statStrip(stats) {
  return `<section class="spui-card spui-stat-strip" aria-label="Key metrics">
${stats.map((s) => `    <div class="spui-stat">
      <div>
        <div class="spui-stat__value">${s.value}</div>
        <div class="spui-stat__label">${s.label}</div>
        <div class="spui-stat__delta spui-stat__delta--${s.dir}">${s.delta}${icon(s.dir === 'up' ? 'chevron-up' : 'chevron-down', { size: 18 })}</div>
      </div>
      <span class="spui-stat__icon">${icon(s.icon, { size: 24 })}</span>
    </div>`).join('\n')}
  </section>`;
}

function transactionsCard(title) {
  return `<section class="spui-card">
    <h2 class="spui-card__title spui-mb-6">${title}</h2>
    <table class="spui-table spui-table--hover">
      <thead><tr><th>Name</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
      <tbody>
${TRANSACTIONS.map((t) => `        <tr><td>${t.name}</td><td>${t.date}</td><td>${t.amount}</td><td>${badge(t.status, t.tone)}</td></tr>`).join('\n')}
      </tbody>
    </table>
  </section>`;
}

function topProductsCard(title) {
  return `<section class="spui-card">
    <h2 class="spui-card__title spui-mb-6">${title}</h2>
    <table class="spui-table spui-table--hover">
      <thead><tr><th>Name</th><th>Price</th><th>Units Sold</th></tr></thead>
      <tbody>
${PRODUCTS.slice(0, 5).map((p) => `        <tr><td><span class="spui-table__cell-media">${productThumb(p.thumb, 36)}<span>${p.name}</span></span></td><td>${p.price}</td><td>${p.units}</td></tr>`).join('\n')}
      </tbody>
    </table>
  </section>`;
}

function miniCard({ label, value, delta, dir, spark, color }) {
  return `<div class="spui-mini-card">
      <div>
        <div class="spui-mini-card__label">${label}</div>
        <div class="spui-mini-card__value">${value}</div>
        <div class="spui-mini-card__delta spui-text-${dir === 'up' ? 'success' : 'danger'}">${delta}${icon(dir === 'up' ? 'chevron-up' : 'chevron-down', { size: 18 })}</div>
      </div>
      <div class="spui-mini-card__chart spui-chart" ${chartAttr({ type: 'sparkline', width: 148, height: 80, color, values: spark })}></div>
    </div>`;
}

/* ---- 01 · Classic dashboard -------------------------------------------------- */
export function dashboard1Content() {
  const ordersSeries = [
    { name: 'May 21', color: '#a1a7c4', width: 3, values: [25, 8, 5, 5, 8, 24, 25, 28, 30, 10, 18, 33] },
    { name: 'May 22', color: '#1e5eff', width: 3, values: [10, 5, 15, 10, 23, 34, 30, 37, 50, 43, 25, 32], marker: { index: 4, label: '34 Orders', sub: 'May 22, 8:00 AM' } }
  ];
  const content = `${pageHeader('Dashboard', {
    actions: `<a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="settings.html">${icon('settings-sliders', { size: 20 })}<span>Manage</span></a>`
  })}
      <div class="spui-stack">
        ${statStrip([
          { value: '$10.540', label: 'Total Revenue', delta: '22.45%', dir: 'up', icon: 'dollar' },
          { value: '1,056', label: 'Orders', delta: '15.34%', dir: 'up', icon: 'shopping-cart' },
          { value: '48', label: 'Active Sessions', delta: '18.25%', dir: 'down', icon: 'user' },
          { value: '5.420', label: 'Total Sessions', delta: '10.24%', dir: 'down', icon: 'users' }
        ])}

        <div class="spui-row">
          <section class="spui-card spui-col-9">
            <div class="spui-chart-card__head">
              <h2 class="spui-chart-card__title">Orders Over Time</h2>
              <button type="button" class="spui-chart-dropdown">Last 12 Hours ${icon('chevron-down', { size: 20 })}</button>
            </div>
            <div class="spui-chart-metrics">
              <div><div class="spui-chart-metric__value">645</div><div class="spui-chart-metric__label">Orders on May 22</div></div>
              <div><div class="spui-chart-metric__value">472</div><div class="spui-chart-metric__label">Orders on May 21</div></div>
              <div class="spui-chart-legend" style="margin-left:auto;align-self:flex-end">
                <span class="spui-chart-legend__item"><span class="spui-chart-legend__swatch" style="background:#a1a7c4"></span>May 21</span>
                <span class="spui-chart-legend__item"><span class="spui-chart-legend__swatch" style="background:#1e5eff"></span>May 22</span>
              </div>
            </div>
            <div class="spui-chart" ${chartAttr({ type: 'line', width: 769, height: 300, labels: ['4am', '5am', '6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm'], series: ordersSeries, yMin: 0, yMax: 50, yTicks: 5, title: 'Orders over time' })}></div>
          </section>

          <section class="spui-card spui-col-3" style="padding:28px">
            <h2 class="spui-chart-card__title spui-mb-4">Last 7 Days Sales</h2>
            <div class="spui-sales-figure"><div class="spui-sales-figure__value">1,259</div><div class="spui-sales-figure__label">Items Sold</div></div>
            <div class="spui-sales-figure"><div class="spui-sales-figure__value">$12,546</div><div class="spui-sales-figure__label">Revenue</div></div>
            <hr class="spui-mt-6" style="margin-bottom:14px">
            <div class="spui-chart" ${chartAttr({ type: 'bar', width: 196, height: 218, values: [39, 55, 47, 56, 75, 94, 88], labels: ['12', '13', '14', '15', '16', '17', '18'], activeIndex: 3, activeLabel: '$2,525', color: '#25e191', activeColor: '#25e191', barWidth: 8, yMax: 100, padding: { top: 34, right: 4, bottom: 28, left: 4 }, title: 'Last 7 days sales' })}></div>
          </section>

          <div class="spui-col-6">${transactionsCard('Recent Transactions')}</div>
          <div class="spui-col-6">${topProductsCard('Top Products by Units Sold')}</div>
        </div>
      </div>`;
  return content;
}

function dashboard1() {
  return appPage({ title: 'Dashboard', active: 'dashboard', content: dashboard1Content(), scripts: ['charts'] });
}

/* ---- 02 · Funnel & social dashboard ------------------------------------------- */
function dashboard2() {
  const content = `${pageHeader('Dashboard', {
    actions: `<a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="settings.html">${icon('settings-sliders', { size: 20 })}<span>Manage</span></a>`
  })}
      <div class="spui-stack">
        <div class="spui-row spui-row--gap-sm" style="grid-template-columns:repeat(3,1fr)">
          ${miniCard({ label: 'Existing Users', value: '5.653', delta: '22.45%', dir: 'up', color: '#1e5eff', spark: [12, 18, 14, 22, 20, 28, 26, 34, 32, 40] })}
          ${miniCard({ label: 'New Users', value: '1.650', delta: '15.34%', dir: 'up', color: '#25e191', spark: [8, 12, 10, 16, 14, 20, 24, 22, 30, 36] })}
          ${miniCard({ label: 'Unique Visits', value: '5.420', delta: '10.24%', dir: 'down', color: '#f99600', spark: [30, 28, 24, 26, 20, 22, 18, 16, 14, 12] })}
        </div>

        <div class="spui-row">
          <section class="spui-card spui-col-9">
            <div class="spui-chart-card__head">
              <div>
                <div class="spui-d-flex spui-items-center spui-gap-3">
                  <h2 class="spui-chart-card__title">Store Funnel</h2>
                  ${badge('28% Conversion', 'success', 'spui-badge--dot')}
                </div>
                <p class="spui-body-sm spui-text-muted spui-mt-2">Conversion Rate: <strong class="spui-text-heading">28%</strong></p>
              </div>
              <button type="button" class="spui-chart-dropdown">Last 7 Days ${icon('chevron-down', { size: 20 })}</button>
            </div>
            <div class="spui-chart" ${chartAttr({ type: 'bar', width: 760, height: 280, values: [190, 140, 100, 70], labels: ['Visited Site', 'Added to Cart', 'Proceed to Checkout', 'Made a Purchase'], color: '#1e5eff', barWidth: 64, yMax: 200, grid: true, yTicks: 4, padding: { top: 20, right: 16, bottom: 34, left: 44 }, title: 'Store funnel' })}></div>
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
            <div class="spui-age-card__foot"><a href="reports.html" class="spui-body-sm spui-fw-500">Find out more ${icon('arrow-right', { size: 14 })}</a></div>
          </section>

          <section class="spui-card spui-col-6">
            <h2 class="spui-card__title spui-mb-6">Most Visited Pages</h2>
            <table class="spui-table spui-table--hover">
              <thead><tr><th>Page</th><th>Visits</th><th>Bounce Rate</th></tr></thead>
              <tbody>
                <tr><td>/products/men-grey-hoodie</td><td>8,420</td><td>24.5%</td></tr>
                <tr><td>/collections/women-clothes</td><td>6,218</td><td>31.2%</td></tr>
                <tr><td>/products/women-striped-t-shirt</td><td>5,904</td><td>27.8%</td></tr>
                <tr><td>/pricing</td><td>4,382</td><td>38.4%</td></tr>
                <tr><td>/blog/summer-lookbook</td><td>3,715</td><td>42.1%</td></tr>
              </tbody>
            </table>
          </section>

          <section class="spui-card spui-col-6">
            <h2 class="spui-card__title spui-mb-6">Social Media Performance</h2>
            <div class="spui-bar-list">
              ${[['Facebook', 80, '#1877f2'], ['Instagram', 74, '#e23d8b'], ['Twitter / X', 61, '#131523'], ['TikTok', 45, '#0aa5d8'], ['YouTube', 26, '#f0142f']].map(([name, pct, color]) => `<div class="spui-bar-row">
                <div class="spui-bar-row__head"><span class="spui-bar-row__name">${name}</span><span class="spui-bar-row__value">${pct}%</span></div>
                <div class="spui-progress"><div class="spui-progress__bar" style="--spui-value:${pct}%;background:${color}"></div></div>
              </div>`).join('\n              ')}
            </div>
          </section>
        </div>
      </div>`;
  return appPage({ title: 'Dashboard · Funnel', active: 'dashboard', content, scripts: ['charts'] });
}

/* ---- 03 · Finance dashboard ------------------------------------------------------ */
function dashboard3() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const finance = [180, 240, 210, 320, 280, 350, 300, 420, 380, 460, 410, 520];
  const prev = [140, 180, 190, 210, 230, 250, 240, 290, 270, 310, 300, 340];
  const content = `${pageHeader('Dashboard', {
    actions: `<a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="settings.html">${icon('settings-sliders', { size: 20 })}<span>Manage</span></a>`
  })}
      <div class="spui-stack">
        <section class="spui-card">
          <div class="spui-chart-card__head">
            <div>
              <h2 class="spui-chart-card__title">Finance Report</h2>
              <div class="spui-chart-legend spui-mt-4">
                <span class="spui-chart-legend__item"><span class="spui-chart-legend__swatch" style="background:#1e5eff"></span>2026 Revenue</span>
                <span class="spui-chart-legend__item"><span class="spui-chart-legend__swatch" style="background:#d9e4ff"></span>2025 Revenue</span>
              </div>
            </div>
            <button type="button" class="spui-chart-dropdown">Last 12 Months ${icon('chevron-down', { size: 20 })}</button>
          </div>
          <div class="spui-chart" ${chartAttr({ type: 'line', width: 1030, height: 290, labels: months, series: [{ name: '2025', color: '#d9e4ff', width: 3, values: prev, fill: true, fillOpacity: 0.35 }, { name: '2026', color: '#1e5eff', width: 3, values: finance, fill: true, fillOpacity: 0.14, marker: { index: 4, label: '$28,540', sub: 'May 2026' } }], yMin: 0, yMax: 600, yTicks: 6, yFormat: (v) => '$' + v + 'k', padding: { top: 24, right: 20, bottom: 34, left: 52 }, title: 'Finance report' })}></div>
        </section>

        ${statStrip([
          { value: '$86,420', label: 'Gross Revenue', delta: '12.84%', dir: 'up', icon: 'dollar' },
          { value: '$24,180', label: 'Net Profit', delta: '8.92%', dir: 'up', icon: 'trending-up' },
          { value: '1,284', label: 'Invoices Paid', delta: '4.31%', dir: 'up', icon: 'receipt' },
          { value: '64', label: 'Refunds', delta: '2.15%', dir: 'down', icon: 'refresh-ccw' }
        ])}

        <div class="spui-row">
          <section class="spui-card spui-col-6">
            <h2 class="spui-card__title spui-mb-6">Top Salesman</h2>
            <table class="spui-table spui-table--hover">
              <thead><tr><th>Salesman</th><th>Deals</th><th>Revenue</th></tr></thead>
              <tbody>
                ${[['Xeriya Ponald', 'blue', '48', '$18,420'], ['Kevin Miller', 'green', '36', '$14,860'], ['Sophia Davis', 'purple', '31', '$12,940'], ['Andrew Brown', 'yellow', '27', '$10,610'], ['Emma Thompson', 'red', '22', '$8,320']].map(([n, tone, d, r]) => `<tr><td><span class="spui-table__cell-media">${avatar(n.split(' ').map((w) => w[0]).join(''), { size: 36, tone })}<span>${n}</span></span></td><td>${d}</td><td>${r}</td></tr>`).join('\n                ')}
              </tbody>
            </table>
          </section>

          <section class="spui-ring-card spui-col-3">
            <h2 class="spui-ring-card__title">Collections Sold</h2>
            <div class="spui-ring" style="--spui-ring-value:75" data-spui-ring-label="75%"></div>
            <div class="spui-ring-card__rows">
              <div class="spui-ring-card__row"><span>Men:</span><strong>10%</strong></div>
              <div class="spui-ring-card__row"><span>Women:</span><strong>8%</strong></div>
              <div class="spui-ring-card__row"><span>Kids:</span><strong>7%</strong></div>
            </div>
          </section>

          <section class="spui-ring-card spui-col-3">
            <h2 class="spui-ring-card__title">Returned Items</h2>
            <div class="spui-ring" style="--spui-ring-color:var(--spui-green-100);--spui-ring-track:var(--spui-green-30);--spui-ring-value:50" data-spui-ring-label="50%"></div>
            <div class="spui-ring-card__rows">
              <div class="spui-ring-card__row"><span>This Month:</span><strong>38%</strong></div>
              <div class="spui-ring-card__row"><span>Last Month:</span><strong>12%</strong></div>
              <div class="spui-ring-card__row"><span>All Time:</span><strong>50%</strong></div>
            </div>
          </section>
        </div>
      </div>`;
  return appPage({ title: 'Dashboard · Finance', active: 'dashboard', content, scripts: ['charts'] });
}

/* ---- 04 · Traffic dashboard -------------------------------------------------------- */
function dashboard4() {
  const hours = ['12 AM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM', '11 PM'];
  const newUsers = [120, 180, 150, 260, 220, 320, 290, 380, 340, 420, 390, 460];
  const returning = [80, 110, 140, 120, 190, 160, 240, 200, 280, 240, 300, 270];
  const content = `${pageHeader('Dashboard', {
    actions: `<a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="settings.html">${icon('settings-sliders', { size: 20 })}<span>Manage</span></a>`
  })}
      <div class="spui-stack">
        ${statStrip([
          { value: '$10.540', label: 'Total Revenue', delta: '22.45%', dir: 'up', icon: 'dollar' },
          { value: '1,056', label: 'Orders', delta: '15.34%', dir: 'up', icon: 'shopping-cart' },
          { value: '48', label: 'Active Sessions', delta: '18.25%', dir: 'down', icon: 'user' },
          { value: '5.420', label: 'Total Sessions', delta: '10.24%', dir: 'down', icon: 'users' }
        ])}

        <section class="spui-card">
          <div class="spui-chart-card__head">
            <div>
              <h2 class="spui-chart-card__title">New Users</h2>
              <div class="spui-chart-legend spui-mt-4">
                <span class="spui-chart-legend__item"><span class="spui-chart-legend__swatch" style="background:#1e5eff"></span>New Users</span>
                <span class="spui-chart-legend__item"><span class="spui-chart-legend__swatch" style="background:#b6cbff"></span>Returning Users</span>
              </div>
            </div>
            <button type="button" class="spui-chart-dropdown">Today ${icon('chevron-down', { size: 20 })}</button>
          </div>
          <div class="spui-chart" ${chartAttr({ type: 'line', width: 1030, height: 290, labels: hours, series: [{ name: 'Returning Users', color: '#b6cbff', width: 3, values: returning, fill: true, fillOpacity: 0.18 }, { name: 'New Users', color: '#1e5eff', width: 3, values: newUsers, fill: true, fillOpacity: 0.12, marker: { index: 5, label: '320 Users', sub: '5:00 PM' } }], yMin: 0, yMax: 500, yTicks: 5, padding: { top: 24, right: 20, bottom: 34, left: 46 }, title: 'New users by hour' })}></div>
        </section>

        <div class="spui-row">
          <div class="spui-col-6">${transactionsCard('Recent Transactions')}</div>
          <section class="spui-card spui-col-6">
            <h2 class="spui-card__title spui-mb-6">Distribution by Country</h2>
            <table class="spui-table spui-table--hover">
              <thead><tr><th>Country</th><th>Customers</th><th>Revenue</th></tr></thead>
              <tbody>
                ${[['United States', 'flag', '1,284', '$42,860'], ['United Kingdom', 'globe', '642', '$18,240'], ['Canada', 'map-pin', '418', '$12,580'], ['Germany', 'globe', '326', '$9,640'], ['Australia', 'map-pin', '212', '$6,920']].map(([c, ic, n, r]) => `<tr><td><span class="spui-table__cell-media">${icon(ic, { size: 18 })}<span>${c}</span></span></td><td>${n}</td><td>${r}</td></tr>`).join('\n                ')}
              </tbody>
            </table>
          </section>
        </div>
      </div>`;
  return appPage({ title: 'Dashboard · Traffic', active: 'dashboard', content, scripts: ['charts'] });
}

export const dashboardPages = {
  'pages/dashboard.html': dashboard1(),
  'pages/dashboard-2.html': dashboard2(),
  'pages/dashboard-3.html': dashboard3(),
  'pages/dashboard-4.html': dashboard4()
};

export { statStrip, transactionsCard, topProductsCard, chartAttr };
