// simple-portal-ui — shared template helpers used by the static site generator.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { icons, iconCategories } from './icons.mjs';
import { illustrations } from './illustrations.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..');

/* ---- Escaping ------------------------------------------------------------- */
export function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---- Icons & illustrations -------------------------------------------------- */
const SOLID_ICONS = new Set(['google', 'facebook', 'apple', 'paypal', 'github', 'twitter', 'linkedin', 'instagram', 'youtube']);

export function icon(name, { size = 24, cls = '' } = {}) {
  const body = icons[name] || icons.dot;
  const solid = SOLID_ICONS.has(name) ? ' spui-icon--solid' : '';
  return `<svg class="spui-icon${solid}${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function illustration(name, { size = 140, cls = '', label = '' } = {}) {
  const svg = illustrations[name] || illustrations.box;
  const sized = svg.replace('width="140" height="140"', `width="${size}" height="${size}"`);
  return sized.replace('<svg ', `<svg class="${cls}" ${label ? `aria-label="${esc(label)}" role="img"` : ''} `);
}

export function hasIcon(name) { return Boolean(icons[name]); }
export { icons, iconCategories, illustrations };

/* ---- Avatars ---------------------------------------------------------------- */
const AVATAR_TONES = {
  blue: ['#ecf2ff', '#1e5eff'],
  grey: ['#e6e9f4', '#5a607f'],
  green: ['#daf9ec', '#06a561'],
  red: ['#fde7ea', '#f0142f'],
  yellow: ['#fff9e1', '#f99600'],
  purple: ['#f0e9ff', '#7b4dff'],
  cyan: ['#e0f8ff', '#0aa5d8']
};

export function avatar(text, { size = 48, tone = 'blue', iconName = '', cls = '' } = {}) {
  const [bg, fg] = AVATAR_TONES[tone] || AVATAR_TONES.blue;
  const inner = iconName ? icon(iconName, { size: Math.round(size * 0.52) }) : esc(text);
  return `<span class="spui-avatar spui-avatar--${size}${tone ? ' spui-avatar--' + tone : ''}${cls ? ' ' + cls : ''}" style="--spui-avatar-size:${size}px;--spui-avatar-bg:${bg};--spui-avatar-fg:${fg}" aria-hidden="true">${inner}</span>`;
}

/* ---- Product thumbnails (inline vector art) ---------------------------------- */
const GARMENTS = [
  { type: 'hoodie', color: '#5a607f', accent: '#333752' },
  { type: 'tshirt', color: '#2f3a56', accent: '#1f2740' },
  { type: 'tshirt', color: '#f0f2f8', accent: '#d7dbec' },
  { type: 'tshirt', color: '#f5f0e8', accent: '#e2d9c8' },
  { type: 'tshirt', color: '#f0142f', accent: '#c50e24' },
  { type: 'hoodie', color: '#1e5eff', accent: '#1648cc' },
  { type: 'tshirt', color: '#06a561', accent: '#04894f' },
  { type: 'hoodie', color: '#f99600', accent: '#d47f00' },
  { type: 'tshirt', color: '#7b4dff', accent: '#5f38d6' },
  { type: 'tshirt', color: '#333752', accent: '#131523' }
];

export function productThumb(index = 0, size = 36) {
  const g = GARMENTS[index % GARMENTS.length];
  const body = g.type === 'hoodie'
    ? `<path d="M20 16 10 22l6 9 4-3v20h24V28l4 3 6-9-10-6c-2 3-6 4-12 4s-10-1-12-4Z" fill="${g.color}"/><path d="M22 16c2 5 6 7 10 7s8-2 10-7" fill="none" stroke="${g.accent}" stroke-width="3" stroke-linecap="round"/><path d="M27 25v8M37 25v8" stroke="${g.accent}" stroke-width="2.5" stroke-linecap="round"/><rect x="22" y="40" width="20" height="5" rx="2.5" fill="${g.accent}"/>`
    : `<path d="M24 12 12 20l7 11 5-3v26h16V28l5 3 7-11-12-8c-2 3-5 4-8 4s-6-1-8-4Z" fill="${g.color}"/><path d="M24 12c2 4 5 6 8 6s6-2 8-6" fill="none" stroke="${g.accent}" stroke-width="3" stroke-linecap="round"/><rect x="25" y="34" width="14" height="4" rx="2" fill="${g.accent}" opacity=".55"/>`;
  return `<span class="spui-thumb spui-thumb--${size}" style="background:#f5f6fa" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" style="padding:12%">${body}</svg></span>`;
}

/* ---- Category cover (gradient + icon) ---------------------------------------- */
const COVER_TONES = [
  ['#e8efff', '#1e5eff'], ['#e9f9f1', '#06a561'], ['#fff6df', '#f99600'],
  ['#fdecef', '#f0142f'], ['#f0ebff', '#7b4dff'], ['#e3f7ff', '#0aa5d8'],
  ['#eef1f8', '#5a607f'], ['#ffeef5', '#e23d8b'], ['#eaf6ff', '#336dff']
];

export function categoryCover(index = 0, iconName = 'shirt') {
  const [bg, fg] = COVER_TONES[index % COVER_TONES.length];
  return `<div class="spui-category-cover" style="background:linear-gradient(135deg,${bg} 0%,#ffffff 100%);color:${fg}">
    <span class="spui-category-cover__blob" style="background:${fg}"></span>
    <span class="spui-category-cover__glyph">${icon(hasIcon(iconName) ? iconName : 'tag', { size: 64 })}</span>
  </div>`;
}

/* ---- Navigation model -------------------------------------------------------- */
export const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: 'home', href: 'dashboard.html' },
  { key: 'orders', label: 'Orders', icon: 'list', href: 'orders.html', badge: '16' },
  { key: 'products', label: 'Products', icon: 'tag', href: 'products.html' },
  { key: 'categories', label: 'Categories', icon: 'folder', href: 'categories.html' },
  { key: 'customers', label: 'Customers', icon: 'users', href: 'customers.html' },
  { key: 'reports', label: 'Reports', icon: 'bar-chart', href: 'reports.html' },
  { key: 'coupons', label: 'Coupons', icon: 'star', href: 'coupons.html' },
  { key: 'inbox', label: 'Inbox', icon: 'message', href: 'inbox.html' },
  { section: 'Other Information' },
  { key: 'knowledge', label: 'Knowledge Base', icon: 'help-circle', href: 'knowledge-base.html' },
  { key: 'updates', label: 'Product Updates', icon: 'award', href: '../docs/index.html' },
  { section: 'Settings' },
  { key: 'settings', label: 'Personal Settings', icon: 'user', href: 'settings.html' },
  { key: 'settings-notifications', label: 'Global Settings', icon: 'settings-sliders', href: 'settings-notifications.html' }
];

export function sidebarNav(active, { prefix = '', variant = '', showBanner = true } = {}) {
  let html = `<nav class="spui-sidebar__nav" aria-label="Main navigation">`;
  for (const item of NAV) {
    if (item.section) {
      html += `<div class="spui-sidebar__label">${esc(item.section)}</div>`;
      continue;
    }
    const isActive = item.key === active;
    const href = item.href.startsWith('../') ? (prefix ? item.href.replace('../', '../../') : item.href) : prefix + item.href;
    html += `<a class="spui-nav-item${isActive ? ' is-active' : ''}" href="${href}"${isActive ? ' aria-current="page"' : ''}>${icon(item.icon, { size: 22 })}<span>${esc(item.label)}</span>${item.badge ? `<span class="spui-nav-item__badge">${item.badge}</span>` : ''}</a>`;
  }
  html += `</nav>`;
  if (showBanner) {
    html += `<div class="spui-sidebar__banner">
      <div class="spui-sidebar__banner-title">Grow Business</div>
      <div class="spui-sidebar__banner-text">Explore our marketing solutions</div>
      <a class="spui-btn spui-btn--white spui-btn--sm" href="pricing.html">Read More</a>
    </div>`;
  }
  return html;
}

export function topbar({ prefix = '', searchPlaceholder = 'Search...', brandHref = '' } = {}) {
  return `<header class="spui-topbar">
    <button class="spui-topbar__icon-btn spui-topbar__toggle" type="button" data-spui-sidebar-toggle aria-label="Toggle navigation">${icon('menu')}</button>
    <a class="spui-topbar__brand" href="${brandHref || prefix + 'dashboard.html'}">
      <span>Simple Portal</span>
    </a>
    <label class="spui-topbar__search">
      ${icon('search', { size: 22 })}
      <span class="spui-sr-only">Search</span>
      <input type="search" placeholder="${esc(searchPlaceholder)}">
    </label>
    <div class="spui-topbar__actions">
      <div class="spui-dropdown spui-topbar__dd">
        <button class="spui-topbar__icon-btn" type="button" aria-label="Messages" aria-haspopup="true" aria-expanded="false" data-spui-dropdown-toggle>${icon('message', { size: 22 })}</button>
        <div class="spui-dropdown__menu spui-topbar__menu" role="menu">
          <div class="spui-topbar__menu-head"><span>Messages</span><span class="spui-body-sm spui-text-muted spui-fw-400">3 new</span></div>
          <a class="spui-dropdown__item" href="${prefix}inbox.html" role="menuitem">${avatar('JS', { size: 28, tone: 'blue' })}<span><strong class="spui-text-heading spui-fw-500">Jessica Smith</strong><br><span class="spui-mail-item__preview">Could you check my order #ORD-7841?</span></span></a>
          <a class="spui-dropdown__item" href="${prefix}inbox.html" role="menuitem">${avatar('KM', { size: 28, tone: 'purple' })}<span><strong class="spui-text-heading spui-fw-500">Kevin Miller</strong><br><span class="spui-mail-item__preview">Do you restock the grey hoodie in size L?</span></span></a>
          <a class="spui-dropdown__item" href="${prefix}inbox.html" role="menuitem">${avatar('OM', { size: 28, tone: 'yellow' })}<span><strong class="spui-text-heading spui-fw-500">Olivia Martinez</strong><br><span class="spui-mail-item__preview">I need to update my shipping address.</span></span></a>
          <a class="spui-topbar__menu-foot" href="${prefix}inbox.html">Open Inbox</a>
        </div>
      </div>
      <div class="spui-dropdown spui-topbar__dd">
        <button class="spui-topbar__icon-btn" type="button" aria-label="Notifications" aria-haspopup="true" aria-expanded="false" data-spui-dropdown-toggle>
          ${icon('bell', { size: 22 })}
          <span class="spui-counter spui-count-dot" style="min-width:18px;height:18px;font-size:10px;padding:0 4px">5</span>
        </button>
        <div class="spui-dropdown__menu spui-topbar__menu" role="menu">
          <div class="spui-topbar__menu-head"><span>Notifications</span><button class="spui-btn spui-btn--link spui-body-sm" type="button" data-spui-clear-badge>Mark all as read</button></div>
          <a class="spui-dropdown__item" href="${prefix}orders.html" role="menuitem">${icon('shopping-cart', { size: 20 })}<span><strong class="spui-text-heading spui-fw-500">New order #ORD-7841</strong><br><span class="spui-mail-item__preview">Jessica Smith ordered Men Grey Hoodie · 2 min ago</span></span></a>
          <a class="spui-dropdown__item" href="${prefix}customers.html" role="menuitem">${icon('user-plus', { size: 20 })}<span><strong class="spui-text-heading spui-fw-500">New customer registered</strong><br><span class="spui-mail-item__preview">Noah Garcia created an account · 18 min ago</span></span></a>
          <a class="spui-dropdown__item" href="${prefix}products.html" role="menuitem">${icon('alert-triangle', { size: 20 })}<span><strong class="spui-text-heading spui-fw-500">Low stock alert</strong><br><span class="spui-mail-item__preview">Violet Graphic Tee has 15 units left · 1 h ago</span></span></a>
          <a class="spui-dropdown__item" href="${prefix}coupons.html" role="menuitem">${icon('ticket', { size: 20 })}<span><strong class="spui-text-heading spui-fw-500">Coupon almost expired</strong><br><span class="spui-mail-item__preview">FLAT15 expires in 3 days · 2 h ago</span></span></a>
        </div>
      </div>
      <div class="spui-dropdown spui-topbar__dd">
        <button class="spui-topbar__user" type="button" aria-label="Account menu" aria-haspopup="true" aria-expanded="false" data-spui-dropdown-toggle>
          ${avatar('XP', { size: 36, tone: 'purple' })}
          <span class="spui-topbar__user-name">X'eriya Ponald</span>
          ${icon('chevron-down', { size: 18 })}
        </button>
        <div class="spui-dropdown__menu spui-topbar__menu" style="width:230px" role="menu">
          <a class="spui-dropdown__item" href="${prefix}settings.html" role="menuitem">${icon('user', { size: 20 })}<span>Personal Settings</span></a>
          <a class="spui-dropdown__item" href="${prefix}settings-notifications.html" role="menuitem">${icon('settings-sliders', { size: 20 })}<span>Global Settings</span></a>
          <a class="spui-dropdown__item" href="mailto:support@example.com" role="menuitem">${icon('help-circle', { size: 20 })}<span>Help &amp; Support</span></a>
          <div class="spui-dropdown__divider"></div>
          <a class="spui-dropdown__item" href="${prefix}auth/login.html" role="menuitem" style="color:var(--spui-red-100)">${icon('log-out', { size: 20 })}<span>Sign Out</span></a>
        </div>
      </div>
    </div>
  </header>`;
}

/* ---- App page layout ---------------------------------------------------------- */
export function appPage({
  title,
  active = '',
  content = '',
  prefix = '../',
  scripts = [],
  sidebarVariant = '',
  showBanner = true,
  brandHref = '',
  extraHead = '',
  bodyClass = ''
}) {
  const css = `${prefix}dist/css/simple-portal-ui.css`;
  const jsBase = `${prefix}dist/js/`;
  const navPrefix = prefix === '../../' ? '../' : '';
  const hasCharts = scripts.includes('charts');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} · Simple Portal UI</title>
  <link rel="icon" href="${prefix}assets/img/favicon.svg" type="image/svg+xml">
  <meta name="description" content="Simple Portal UI — a clean, dependency-free admin portal UI kit for learning and reference.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${css}">
  ${extraHead}
</head>
<body class="spui-app${bodyClass ? ' ' + bodyClass : ''}">
  ${topbar({ prefix: navPrefix, brandHref: brandHref || navPrefix + 'dashboard.html' })}
  <div class="spui-shell">
    <aside class="spui-sidebar${sidebarVariant ? ' spui-sidebar--' + sidebarVariant : ''}" aria-label="Sidebar">
      ${sidebarNav(active, { prefix: navPrefix, showBanner })}
    </aside>
    <main class="spui-main">
${content}
    </main>
  </div>
  <script src="${jsBase}spui-icons.js" defer></script>
  <script src="${jsBase}simple-portal-ui.js" defer></script>
  ${hasCharts ? `<script src="${jsBase}spui-charts.js" defer></script>` : ''}
  ${scripts.filter((s) => s !== 'charts').map((s) => `<script src="${prefix}${s}" defer></script>`).join('\n  ')}
</body>
</html>
`;
}

/* ---- Auth page layout ------------------------------------------------------------ */
export function authPage({ title, card = '', prefix = '../', scripts = [] }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} · Simple Portal UI</title>
  <link rel="icon" href="${prefix}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}dist/css/simple-portal-ui.css">
</head>
<body class="spui-auth-body">
  <main class="spui-auth">
    <a class="spui-auth__brand" href="${prefix}docs/index.html">
      <span>Simple Portal</span>
    </a>
    ${card}
  </main>
  <script src="${prefix}dist/js/spui-icons.js" defer></script>
  <script src="${prefix}dist/js/simple-portal-ui.js" defer></script>
  ${scripts.map((s) => `<script src="${prefix}${s}" defer></script>`).join('\n  ')}
</body>
</html>
`;
}

/* ---- Small markup builders ------------------------------------------------------- */
export function pageHeader(title, { actions = '', back = '' } = {}) {
  return `      <header class="spui-page-header">
        <div>
          ${back ? `<a class="spui-breadcrumb-back" href="${back.href}">${icon('chevron-left', { size: 14 })}<span>${esc(back.label)}</span></a>` : ''}
          <h1 class="spui-page-title">${esc(title)}</h1>
        </div>
        ${actions ? `<div class="spui-page-actions">${actions}</div>` : ''}
      </header>`;
}

export function badge(text, tone = '', extra = '') {
  return `<span class="spui-badge${tone ? ' spui-badge--' + tone : ''}${extra ? ' ' + extra : ''}">${esc(text)}</span>`;
}

export function pagination({ pages = 8, current = 1, tableId = '', pageSize = 0 } = {}) {
  let html = `<nav class="spui-pagination" aria-label="Pagination"${tableId ? ` data-spui-table-pager="#${tableId}" data-page-size="${pageSize || 5}"` : ''}>`;
  html += `<button class="spui-page-btn" type="button" data-spui-page="prev" aria-label="Previous page"${current === 1 ? ' disabled' : ''}>${icon('chevron-left', { size: 18 })}</button>`;
  html += `<span data-spui-pager-pages style="display:contents">`;
  for (let i = 1; i <= pages; i++) {
    if (tableId) {
      // Table-backed pagers render their own buttons in JS; the server markup mirrors the first page.
      html += `<button class="spui-page-btn${i === current ? ' is-active' : ''}" type="button" data-spui-page-go="${i}"${i === current ? ' aria-current="page"' : ''}>${i}</button>`;
    } else {
      html += `<button class="spui-page-btn${i === current ? ' is-active' : ''}" type="button" data-spui-page-go="${i}"${i === current ? ' aria-current="page"' : ''}>${i}</button>`;
    }
  }
  html += `</span>`;
  html += `<button class="spui-page-btn" type="button" data-spui-page="next" aria-label="Next page"${current >= pages ? ' disabled' : ''}>${icon('chevron-right', { size: 18 })}</button>`;
  html += `</nav>`;
  return html;
}

/* ---- Raw file helpers --------------------------------------------------------------- */
export function readSource(relPath) {
  return readFileSync(path.join(ROOT, relPath), 'utf8');
}
