// simple-portal-ui — docs: Introduction (home), Getting Started, Design Variations
import { icons, illustrations, iconCategories, icon, avatar } from '../lib.mjs';
import { docsPage, docsSection } from './layout.mjs';

/* ============================================================================
   INTRODUCTION (docs/index.html)
   ============================================================================ */
const PAGE_GROUPS = [
  { title: 'Dashboards', items: [
    ['dashboard.html', 'Dashboard · Classic', 'Stats, orders chart, top products'],
    ['dashboard-2.html', 'Dashboard · Funnel', 'Sparklines, store funnel, age distribution'],
    ['dashboard-3.html', 'Dashboard · Finance', 'Finance report, rings, top salesman'],
    ['dashboard-4.html', 'Dashboard · Traffic', 'New vs returning users, countries'],
    ['dashboard-dark.html', 'Variation · Dark navigation', 'Design variation 03'],
    ['dashboard-white.html', 'Variation · White navigation', 'Design variation 04']
  ] },
  { title: 'Commerce', items: [
    ['orders.html', 'Orders', 'Filterable order table'],
    ['products.html', 'Products', 'Product table with delete + success modals'],
    ['add-product.html', 'Add Product', 'Full product editor form'],
    ['categories.html', 'Categories', 'Category cards with hover CTA'],
    ['create-category.html', 'Create Category', 'Category editor with product picker'],
    ['customers.html', 'Customers', 'Tabbed customer table'],
    ['add-customer.html', 'Add Customer', 'Customer form'],
    ['customer-info.html', 'Customer Information', 'Profile, notes and orders'],
    ['coupons.html', 'Coupons', 'Tabbed coupon table'],
    ['create-coupon.html', 'Create Coupon', 'Coupon builder with option cards']
  ] },
  { title: 'Content', items: [
    ['inbox.html', 'Inbox', 'Conversation list + chat thread'],
    ['knowledge-base.html', 'Knowledge Base', 'Search + help categories'],
    ['article.html', 'Article · Getting Started', 'Docs article with side nav and tabs'],
    ['reports.html', 'Reports', 'Charts, rings, map, funnel and tables']
  ] },
  { title: 'Settings & Plans', items: [
    ['settings.html', 'Settings · Profile', 'Tabbed settings with password panel'],
    ['settings-notifications.html', 'Settings · Notifications', 'Toggle rows with tabs'],
    ['pricing.html', 'Choose a Plan', 'Pricing table + FAQ accordion']
  ] },
  { title: 'Authentication', items: [
    ['auth/login.html', 'Sign In', 'Email + social sign in'],
    ['auth/register.html', 'Create Account', 'Registration form'],
    ['auth/password-reset.html', 'Reset Password', 'Request reset link'],
    ['auth/email-confirmation.html', 'Email Confirmation', 'Check your inbox state'],
    ['auth/registration-complete.html', 'Registration Complete', 'Almost there state']
  ] },
  { title: 'States & Showcases', items: [
    ['orders-empty.html', 'Orders · Empty state', ''],
    ['products-empty.html', 'Products · Empty state', ''],
    ['categories-empty.html', 'Categories · Empty state', ''],
    ['customers-empty.html', 'Customers · Empty state', ''],
    ['modals.html', 'Modals', 'All 7 modal types, live'],
    ['ui-cards.html', 'UI Cards', 'Metric, chart, progress and ring cards']
  ] }
];

const totalPages = PAGE_GROUPS.reduce((a, g) => a + g.items.length, 0);
const totalIcons = Object.values(iconCategories).reduce((a, l) => a + l.length, 0);

export function homeDoc() {
  const pageGrid = PAGE_GROUPS.map((g) => `<div class="docs-item" style="margin-top:24px">
            <h3 style="margin-top:0">${g.title} <span class="spui-body-sm spui-text-muted spui-fw-400">· ${g.items.length}</span></h3>
            <div class="docs-page-grid">
              ${g.items.map(([href, title, desc]) => `<a class="docs-page-card" href="../pages/${href}">${title}${desc ? `<small>${desc}</small>` : `<small>Empty state</small>`}</a>`).join('\n              ')}
            </div>
          </div>`).join('\n');

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('sparkles', { size: 14 })} Version 1.0.0 · MIT License · Zero dependencies</span>
          <h1>An admin portal UI kit built as an open reference implementation.</h1>
          <p>Simple Portal UI translates a modern admin dashboard design system into plain HTML, CSS and JavaScript: six color palettes, a complete type scale, 11 component groups, an icon and illustration set, an SVG chart library and ${totalPages} ready-to-use pages — with no frameworks and no build step required to consume it.</p>
          <div class="docs-hero__actions">
            <a class="spui-btn spui-btn--icon" href="components.html">${icon('grid', { size: 20 })}<span>Browse components</span></a>
            <a class="spui-btn spui-btn--white spui-btn--icon" href="../pages/dashboard.html">${icon('monitor', { size: 20 })}<span>Open live dashboard</span></a>
            <a class="spui-btn spui-btn--secondary spui-btn--icon" href="frameworks.html">${icon('code', { size: 20 })}<span>Vue 3 · React · Svelte bindings</span></a>
          </div>
        </div>
        <div class="docs-stat-row">
          <div class="docs-stat"><strong>11</strong><span>component groups</span></div>
          <div class="docs-stat"><strong>${totalPages}</strong><span>designed pages</span></div>
          <div class="docs-stat"><strong>${totalIcons}</strong><span>outline icons</span></div>
          <div class="docs-stat"><strong>${Object.keys(illustrations).length}</strong><span>flat illustrations</span></div>
        </div>

        <div class="docs-feature-grid">
          <div class="docs-feature"><span class="docs-feature__icon">${icon('palette', { size: 22 })}</span><h3>Design tokens</h3><p>Six color palettes, a complete type scale, spacing, radii, shadows and a dark theme — defined once as CSS custom properties.</p><a href="colors.html">Color system →</a></div>
          <div class="docs-feature"><span class="docs-feature__icon">${icon('grid', { size: 22 })}</span><h3>Component library</h3><p>Buttons, inputs, dropdowns, selection controls, navigation, feedback, tables, modals, pickers and data display.</p><a href="components.html">Components →</a></div>
          <div class="docs-feature"><span class="docs-feature__icon">${icon('bar-chart', { size: 22 })}</span><h3>SVG charts, no chart library</h3><p>Line, area, bar, donut, funnel, sparkline and dot-map charts rendered as SVG by a small, dependency-free script. For richer interactions, an optional AntV G2 + GSAP showcase is included.</p><a href="../pages/reports.html">Reports page →</a> · <a href="frameworks.html#g2-gsap">G2 + GSAP showcase →</a></div>
          <div class="docs-feature"><span class="docs-feature__icon">${icon('layers', { size: 22 })}</span><h3>Layout variations</h3><p>Light, dark and white navigation treatments with the sidebar promo banner — shown side by side.</p><a href="variations.html">Variations →</a></div>
          <div class="docs-feature"><span class="docs-feature__icon">${icon('monitor', { size: 22 })}</span><h3>Page templates</h3><p>Dashboards, commerce, content, settings, pricing, reports, authentication, empty states and component showcases.</p><a href="#designed-pages">All pages →</a></div>
          <div class="docs-feature"><span class="docs-feature__icon">${icon('code', { size: 22 })}</span><h3>No build step to consume</h3><p>Link one stylesheet and two scripts, then write HTML. The optional Node script only regenerates the static site.</p><a href="getting-started.html">Getting started →</a></div>
          <div class="docs-feature"><span class="docs-feature__icon">${icon('zap', { size: 22 })}</span><h3>Effects Lab — 480 effects</h3><p>Interactive buttons, pickers, menus, charts, AI patterns and motion effects from Lucian UX/UI Prompt, bridged onto our design tokens with light and dark themes.</p><a href="effects.html">Effects documentation →</a> · <a href="../examples/effects-lab/dist/index.html">Open the lab →</a></div>
          <div class="docs-feature"><span class="docs-feature__icon">${icon('layers', { size: 22 })}</span><h3>Copy, expand, re-sync</h3><p>Filter effects by collection, category or keyword, preview them full screen, copy any element with its MIT credit header, or pull a new upstream release with one command.</p><a href="effects.html#integration">How the bridge works →</a></div>
        </div>

${docsSection('designed-pages', 'Showcase', 'Designed Pages', 'Every screen from the “05. Designed Pages” sheet, rebuilt as a working page. Open any card to view it live.', pageGrid)}`;
  return docsPage({ title: 'Introduction', slug: 'index', description: 'Simple Portal UI — an open, dependency-free admin portal UI kit for learning and reference.', content });
}

/* ============================================================================
   GETTING STARTED
   ============================================================================ */
export function gettingStartedDoc() {
  const quick = `<pre class="docs-code"><code>&lt;!doctype html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;title&gt;My Portal&lt;/title&gt;
  &lt;link rel="stylesheet" href="dist/css/simple-portal-ui.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div class="spui-card"&gt;
    &lt;button class="spui-btn spui-btn--md" type="button"&gt;Hello Portal&lt;/button&gt;
  &lt;/div&gt;
  &lt;script src="dist/js/spui-icons.js" defer&gt;&lt;/script&gt;
  &lt;script src="dist/js/simple-portal-ui.js" defer&gt;&lt;/script&gt;
  &lt;!-- optional: charts --&gt;
  &lt;script src="dist/js/spui-charts.js" defer&gt;&lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>`;

  const structure = `<pre class="docs-code"><code>simple-portal-ui/
├── dist/                 compiled assets — link these in your project
│   ├── css/simple-portal-ui.css
│   ├── css/docs.css
│   └── js/  simple-portal-ui.js · spui-icons.js · spui-charts.js
├── src/
│   ├── css/              01-tokens → 12-pages (concatenated into dist)
│   └── js/               simple-portal-ui.js · spui-charts.js
├── tools/                zero-dependency Node build + page templates
│   ├── build.mjs         npm run build
│   ├── serve.mjs         npm run dev
│   ├── icons.mjs         icon set source
│   ├── illustrations.mjs illustration source
│   ├── pages/            templates for /pages
│   └── docs/             templates for /docs
├── packages/             framework bindings: @simple-portal-ui/{core,react,vue,svelte}
├── examples/             interactive demos: react · vue · svelte · g2-gsap
├── docs/                 documentation site (generated)
├── pages/                designed pages (generated)
└── assets/img/           logo, favicon</code></pre>`;

  const jsApi = `<div class="docs-table-like">
          <pre class="docs-code"><code>// Toasts
SPUI.toast('Product saved', { type: 'success', duration: 3200 });
// types: success · warning · danger · neutral (default primary)

// Modals (or use data-spui-modal-open="#id" on any button)
SPUI.openModal(document.querySelector('#myModal'));
SPUI.closeModal(document.querySelector('#myModal'));

// Charts — re-render all [data-spui-chart] elements
SPUI.charts.refresh();

// Icons at runtime
SPUI.icon('bell', { size: 20 });</code></pre>
        </div>`;

  const dataAttrs = `
        <div class="docs-demo" style="padding:0;overflow:hidden">
          <table class="spui-table">
            <thead><tr><th>Attribute</th><th>Where</th><th>What it does</th></tr></thead>
            <tbody>
              <tr><td><code>data-spui-dropdown-toggle</code></td><td><code>.spui-dropdown__toggle</code></td><td>Opens / closes the sibling menu; items with <code>data-value</code> update the label.</td></tr>
              <tr><td><code>data-spui-modal-open="#id"</code></td><td>any button / link</td><td>Opens the modal with that id. Close with <code>data-spui-modal-close</code> or backdrop click.</td></tr>
              <tr><td><code>data-spui-tabs="#panels"</code> + <code>data-spui-tab data-spui-target="x"</code></td><td>tab list / tabs</td><td>Switches <code>[data-spui-panel="x"]</code> panels.</td></tr>
              <tr><td><code>data-spui-segment="value"</code></td><td><code>.spui-segmented__item</code></td><td>Toggles the active segment (advanced toggle).</td></tr>
              <tr><td><code>data-spui-accordion-trigger</code></td><td>accordion header button</td><td>Expands / collapses a panel. Add <code>data-spui-single</code> to the accordion for one-at-a-time.</td></tr>
              <tr><td><code>data-spui-check-all="#table"</code> / <code>data-spui-check-item</code></td><td>checkboxes</td><td>Select-all with indeterminate state; wrap in <code>data-spui-check-scope="#table"</code>.</td></tr>
              <tr><td><code>data-spui-table-filter="#table"</code></td><td>search input</td><td>Live filters table rows by text.</td></tr>
              <tr><td><code>data-spui-table-pager="#table"</code> + <code>data-page-size="5"</code></td><td><code>.spui-pagination</code></td><td>Pages table rows on the client; renders page buttons dynamically and updates the <code>[data-spui-table-info]</code> counter.</td></tr>
              <tr><td><code>data-spui-chart-sets='{…}'</code> + <code>data-spui-chart-select="#chart"</code></td><td>chart container / period dropdown</td><td>Swaps chart configuration, metrics and legend when a period is selected.</td></tr>
              <tr><td><code>data-spui-composer</code> / <code>data-spui-inbox-search</code></td><td>Inbox elements</td><td>Appends a sent message to the thread, updates the preview and filters conversations.</td></tr>
              <tr><td><code>data-spui-clear-badge</code> / <code>data-spui-indeterminate</code></td><td>buttons / checkboxes</td><td>Clears notification counters; renders the indeterminate checkbox state.</td></tr>
              <tr><td><code>data-spui-toast="Message"</code></td><td>any clickable element</td><td>Shows a success toast when clicked.</td></tr>
              <tr><td><code>data-spui-tooltip="Text"</code> + <code>data-spui-placement</code></td><td>any element</td><td>Pure-CSS tooltip on hover / focus.</td></tr>
              <tr><td><code>data-spui-chart='{…}'</code></td><td>any container</td><td>Renders an SVG chart from a JSON config (see <code>spui-charts.js</code>).</td></tr>
              <tr><td><code>data-spui-theme-toggle</code></td><td>button</td><td>Switches light / dark theme and remembers it in <code>localStorage</code>.</td></tr>
            </tbody>
          </table>
        </div>`;

  const chartConfig = `<pre class="docs-code"><code>&lt;div class="spui-chart" data-spui-chart='{
  "type": "line",
  "width": 760, "height": 280,
  "labels": ["4am", "5am", "6am", "7am", "8am"],
  "series": [
    { "name": "May 21", "color": "#a1a7c4", "values": [25, 8, 5, 5, 8] },
    { "name": "May 22", "color": "#1e5eff", "values": [10, 5, 15, 10, 23],
      "marker": { "index": 4, "label": "34 Orders", "sub": "May 22, 8:00 AM" } }
  ],
  "area": false
}'&gt;&lt;/div&gt;

&lt;!-- types: line · area · bar · donut · funnel · map · sparkline --&gt;</code></pre>`;

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('rocket', { size: 14 })} Overview</span>
          <h1>Getting Started</h1>
          <p>Everything in this repository is static HTML, CSS and vanilla JavaScript. You can use the compiled files directly in any project, or edit the sources under <code>src/</code> and run the build again.</p>
        </div>

${docsSection('quick-start', 'Step 01', 'Quick start', 'Include the stylesheet, the icon runtime and the core script. That is all you need for every component except charts.', quick)}
${docsSection('structure', 'Step 02', 'Project structure', 'Source files are small and single-purpose. The build concatenates the CSS modules in numeric order, embeds the icon set into a runtime script and writes the HTML pages.', structure)}
${docsSection('build', 'Step 03', 'Build &amp; preview', 'The tooling uses only Node.js built-ins — there is nothing to install for the base kit. Framework bindings and the G2 + GSAP showcase use npm workspaces.', `<pre class="docs-code"><code>npm run dev        # build once and serve on http://localhost:5173\nnpm run build      # regenerate dist/ + docs/ + pages/ and sync packages/core\nnpm start          # serve the existing files\nnpm run clean      # remove generated output and rebuild\n\nnpm install              # workspace dependencies (bindings + examples)\nnpm run build:frameworks # @simple-portal-ui/{react,vue,svelte}\nnpm run build:examples   # examples/{react,vue,svelte}\nnpm run build:motion     # examples/g2-gsap (AntV G2 + GSAP showcase)\nnpm run build:all        # everything above</code></pre>
          <p class="spui-body-sm spui-text-muted spui-mt-4">Pages are generated from small template modules in <code>tools/pages/</code>; shared shell markup lives in <code>tools/lib.mjs</code>. Edit a template and run <code>npm run build</code> to see the change.</p>`)}
${docsSection('js-api', 'Reference', 'JavaScript API', 'All behaviour is wired through data attributes, but a few helpers are exposed on <code>window.SPUI</code>.', jsApi)}
${docsSection('data-attributes', 'Reference', 'Data attribute reference', 'Add these attributes to your own markup to get the interactive behaviour without writing JavaScript.', dataAttrs)}
${docsSection('charts', 'Reference', 'Chart configuration', 'Charts are declarative: put a JSON config in <code>data-spui-chart</code>. The SVG uses a fixed viewBox and scales to its container width.', chartConfig)}
${docsSection('theming', 'Reference', 'Theming', 'Override semantic tokens to re-skin the entire kit. The built-in dark theme is just another set of token overrides triggered by <code>data-spui-theme="dark"</code>.', `<pre class="docs-code"><code>/* your-theme.css — load after simple-portal-ui.css */
:root {
  --spui-color-primary: #0f766e;
  --spui-primary-100: #0f766e;
  --spui-primary-90: #0d9488;
  --spui-font-family: "Inter", system-ui, sans-serif;
  --spui-radius-xl: 14px;
}</code></pre>`)}
${docsSection('credits', 'Reference', 'Credits &amp; license', 'Released under the <strong>MIT License</strong> — free for personal and commercial use, modification and redistribution. The visual design follows the Modernize admin UI kit for study purposes; all code, icons and illustrations in this repository are original works created for simple-portal-ui. Brand names and logos shown in social button examples belong to their respective owners.', `<div class="docs-demo"><div class="docs-row"><a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="components.html">${icon('grid', { size: 18 })}<span>Explore components</span></a><a class="spui-btn spui-btn--md spui-btn--icon" href="../pages/dashboard.html">${icon('monitor', { size: 18 })}<span>Open live dashboard</span></a></div></div>`)}`;
  return docsPage({ title: 'Getting Started', slug: 'getting-started', description: 'How to use simple-portal-ui in your project.', content });
}

/* ============================================================================
   DESIGN VARIATIONS
   ============================================================================ */
function miniShell(variant) {
  const nav = [['home', 'Dashboard', true], ['list', 'Orders', false], ['tag', 'Products', false], ['folder', 'Categories', false], ['users', 'Customers', false], ['bar-chart', 'Reports', false]];
  return `<div class="docs-variation__frame">
        <header class="spui-topbar">
          <span class="spui-topbar__brand"><span>Simple Portal</span></span>
          <label class="spui-topbar__search" style="max-width:260px">${icon('search', { size: 20 })}<input type="search" placeholder="Search..."></label>
          <div class="spui-topbar__actions" style="padding-right:18px"><button class="spui-topbar__icon-btn" type="button" aria-label="Messages">${icon('message', { size: 20 })}</button><button class="spui-topbar__icon-btn" type="button" aria-label="Notifications">${icon('bell', { size: 20 })}</button>${avatar('XP', { size: 32, tone: 'purple' })}</div>
        </header>
        <div class="spui-shell">
          <aside class="spui-sidebar${variant ? ' spui-sidebar--' + variant : ''}">
            <nav class="spui-sidebar__nav">
              ${nav.map(([ic, l, on]) => `<a class="spui-nav-item${on ? ' is-active' : ''}" href="#">${icon(ic, { size: 18 })}<span>${l}</span></a>`).join('')}
            </nav>
            <div class="spui-sidebar__banner" style="margin-top:14px;padding:16px">
              <div class="spui-sidebar__banner-title" style="font-size:14px;margin-bottom:2px">Grow Business</div>
              <div class="spui-sidebar__banner-text" style="font-size:11px;margin-bottom:10px;max-width:110px">Explore our marketing solutions</div>
              <span class="spui-btn spui-btn--white spui-btn--sm" style="height:30px;font-size:12px;padding:0 10px">Read More</span>
            </div>
          </aside>
          <main class="spui-main">
            <h1 class="spui-page-title" style="font-size:22px;margin-bottom:16px">Dashboard</h1>
            <div class="spui-card spui-stat-strip" style="padding:0;grid-template-columns:repeat(4,1fr)">
              ${[['$10.540', 'Total Revenue'], ['1,056', 'Orders'], ['48', 'Active Sessions'], ['5.420', 'Total Sessions']].map(([v, l]) => `<div class="spui-stat" style="padding:14px;display:block"><div class="spui-stat__value" style="font-size:16px">${v}</div><div class="spui-stat__label" style="font-size:11px">${l}</div><div class="spui-stat__delta spui-stat__delta--up" style="font-size:11px;margin-top:4px">22.45%${icon('chevron-up', { size: 12 })}</div></div>`).join('')}
            </div>
            <div class="spui-row" style="margin-top:14px;gap:14px">
              <div class="spui-card spui-col-8" style="padding:16px">
                <div class="spui-chart-card__title" style="font-size:14px;margin-bottom:10px">Orders Over Time</div>
                <div class="spui-chart" data-spui-chart='{"type":"line","width":520,"height":170,"labels":["4am","5am","6am","7am","8am","9am","10am","11am","12pm","1pm","2pm","3pm"],"series":[{"name":"May 21","color":"#a1a7c4","values":[25,8,5,5,8,24,25,28,30,10,18,33]},{"name":"May 22","color":"#1e5eff","values":[10,5,15,10,23,34,30,37,50,43,25,32]}],"yMin":0,"yMax":50,"yTicks":3,"padding":{"top":10,"right":8,"bottom":22,"left":28}}'></div>
              </div>
              <div class="spui-card spui-col-4" style="padding:16px">
                <div class="spui-chart-card__title" style="font-size:14px;margin-bottom:10px">Last 7 Days Sales</div>
                <div class="spui-stat__value" style="font-size:20px">1,259</div>
                <div class="spui-stat__label" style="font-size:11px">Items Sold</div>
                <div class="spui-chart" style="margin-top:8px" data-spui-chart='{"type":"bar","width":150,"height":90,"values":[39,55,47,56,75,94,88],"color":"#25e191","barWidth":8,"yMax":100,"labels":["12","13","14","15","16","17","18"],"padding":{"top":8,"right":4,"bottom":20,"left":4}}'></div>
              </div>
            </div>
          </main>
        </div>
      </div>`;
}

export function variationsDoc() {
  const items = [
    { n: '01', title: '01 Variation · Classic', variant: '', desc: 'Light navigation surface with the primary-blue active item and the “Grow Business” promo banner pinned to the bottom. This is the default used across the kit.', href: '../pages/dashboard.html' },
    { n: '02', title: '02 Variation · Compact', variant: '', desc: 'Same shell as variation 01 with a more compact sidebar rhythm. Applied to dashboard, orders and empty-state frames in the source file.', href: '../pages/dashboard-2.html' },
    { n: '03', title: '03 Variation · Dark navigation', variant: 'dark', desc: 'Near-black (#131523) sidebar with muted icons and the promo banner kept in color for contrast. Top bar stays light for readability.', href: '../pages/dashboard-dark.html' },
    { n: '04', title: '04 Variation · White navigation', variant: 'white', desc: 'Pure white sidebar separated by a hairline border — the calmest option. The page background and content cards remain unchanged.', href: '../pages/dashboard-white.html' }
  ];

  const body = items.map((it) => `<div class="docs-variation">
          <div class="docs-row docs-row--between" style="align-items:flex-end;margin-bottom:12px">
            <div><div class="docs-label" style="margin-bottom:4px">${it.n} · Design variation</div><h3 style="margin:0;font-size:18px">${it.title}</h3></div>
            <a class="spui-btn spui-btn--secondary spui-btn--sm spui-btn--icon" href="${it.href}">${icon('external-link', { size: 16 })}<span>Open live page</span></a>
          </div>
          <div class="docs-variation__stage">${miniShell(it.variant)}</div>
          <p class="spui-body-sm spui-text-muted spui-mt-4" style="max-width:720px">${it.desc}</p>
        </div>`).join('\n');

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('layers', { size: 14 })} Showcase</span>
          <h1>Design Variations</h1>
          <p>Four shell variations from the “06. Design Variations” sheet. Each variation changes only the sidebar treatment — the top bar, page background and content components stay identical, which is exactly what makes them swappable.</p>
        </div>
${docsSection('variations', 'Showcase', 'Navigation variations', 'Swap a single modifier class on the sidebar (<code>.spui-sidebar--dark</code> or <code>.spui-sidebar--white</code>) to move between variations.', body)}
${docsSection('apply', 'Showcase', 'How to switch', 'In the static templates the sidebar variant is a single option passed to <code>appPage({ sidebarVariant: "dark" })</code>. In your own markup, add the modifier class to the aside element.', `<pre class="docs-code"><code>&lt;aside class="spui-sidebar spui-sidebar--dark" aria-label="Sidebar"&gt;\n  &lt;!-- same nav markup as the default --&gt;\n&lt;/aside&gt;</code></pre>`)}`;
  return docsPage({ title: 'Design Variations', slug: 'variations', description: 'Shell variations of simple-portal-ui: classic, compact, dark and white navigation.', content });
}
