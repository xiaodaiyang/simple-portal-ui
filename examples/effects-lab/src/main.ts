import '@simple-portal-ui/core/css';
import '../../../effects/spui-bridge.css';
import './styles.css';

import { icons } from '@simple-portal-ui/core/icons';
import manifestJson from '../../../effects/manifest.json';
import bridgeCss from '../../../effects/spui-bridge.css?raw';

/* ---- types ------------------------------------------------------------------------ */
interface EffectItem {
  id: string;
  slug: string;
  file: string;
  title: string;
  summary: string;
  hint: string;
  category: string;
  cat: string;
  tags: string[];
  shape: string;
  fluid: boolean;
  hue: string;
  hue2: string;
  set: number;
  pop: number;
  rank: number;
}

interface Manifest {
  name: string;
  elementApiVersion: string;
  source: string;
  gallery: string;
  license: string;
  syncedAt: string;
  count: number;
  sets: { id: number; label: string; range: string; note: string }[];
  categories: { slug: string; label: string; count: number }[];
  items: EffectItem[];
}

const manifest = manifestJson as unknown as Manifest;
const ITEMS = manifest.items.slice().sort((a, b) => a.pop - b.pop);
const ITEM_BY_ID = new Map(ITEMS.map((item) => [item.id, item]));

const rawLoaders = import.meta.glob('../../../effects/elements/*.html', {
  query: '?raw',
  import: 'default'
}) as Record<string, () => Promise<string>>;
const loaderByFile = new Map<string, () => Promise<string>>();
for (const [filePath, loader] of Object.entries(rawLoaders)) {
  loaderByFile.set(filePath.split('/').pop() as string, loader);
}

type Theme = 'light' | 'dark';
type SetFilter = 'all' | 1 | 2 | 3;

interface State {
  set: SetFilter;
  cat: string;
  query: string;
  page: number;
  theme: Theme;
}

const PAGE_SIZE = 18;
const state: State = { set: 'all', cat: 'all', query: '', page: 1, theme: 'light' };

/* ---- helpers ------------------------------------------------------------------------ */
function icon(name: string, size = 20): string {
  return `<svg class="spui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name] ?? icons.dot}</svg>`;
}

function esc(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

function root(): HTMLElement {
  const el = document.querySelector<HTMLElement>('#app');
  if (!el) throw new Error('Missing #app element');
  return el;
}

const COLLECTION_ICONS: Record<string, string> = { all: 'grid', 3: 'star', 2: 'layers', 1: 'package' };

/* ---- isolated preview document ---------------------------------------------------- */
function buildDoc(item: EffectItem, code: string, theme: Theme): string {
  const zoomFit = `(function(){
    var root = document.querySelector('body > .ux');
    if (!root) return;
    var fluid = ${item.fluid ? 'true' : 'false'};
    function fit(){
      root.style.zoom = '1';
      var r = root.getBoundingClientRect();
      var availW = window.innerWidth - 24;
      var availH = window.innerHeight - 24;
      var s = fluid ? Math.min(1, availH / Math.max(1, r.height)) : Math.min(1, availW / Math.max(1, r.width), availH / Math.max(1, r.height));
      if (s < 0.995) root.style.zoom = String(Math.max(0.2, s));
    }
    fit();
    window.addEventListener('resize', fit);
    setTimeout(fit, 140);
    setTimeout(fit, 600);
  })();`;
  return `<!doctype html><html lang="en" data-theme="${theme}" data-spui-theme="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>${bridgeCss}</style>
<style>
html,body{margin:0;width:100%;height:100%;background:transparent}
body{display:grid;place-items:center;overflow:hidden;padding:12px;font-size:16px}
body::before{content:"";position:absolute}
</style></head><body>${code}<script>${zoomFit}</script></body></html>`;
}

/* ---- page shell --------------------------------------------------------------------- */
function shell(): string {
  const sets = [
    { id: 'all' as const, label: 'All effects', count: manifest.count, range: '001–480' },
    ...manifest.sets.map((s) => ({ id: s.id as SetFilter, label: s.label, count: ITEMS.filter((it) => it.set === s.id).length, range: s.range }))
  ];
  return `
  <header class="spui-topbar">
    <a class="spui-topbar__brand" href="../../../docs/effects.html"><span>Simple Portal</span></a>
    <span class="spui-tag spui-tag--primary spui-topbar__badge">Effects Lab</span>
    <div class="spui-topbar__actions">
      <button class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" type="button" id="themeToggle" aria-label="Toggle dark theme">${icon('moon', 18)}<span data-theme-label>Dark mode</span></button>
      <a class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" href="${manifest.gallery}" target="_blank" rel="noopener">${icon('external-link', 18)}<span>Upstream gallery</span></a>
      <a class="spui-btn spui-btn--sm spui-btn--icon" href="../../../docs/effects.html">${icon('book', 18)}<span>Documentation</span></a>
    </div>
  </header>
  <div class="spui-shell">
    <aside class="spui-sidebar" aria-label="Effects navigation">
      <nav class="spui-sidebar__nav" aria-label="Collections">
        <div class="spui-sidebar__label" style="margin-top:6px">Collections</div>
        ${sets.map((s) => `<button class="fx-side-link" type="button" data-set="${s.id}">${icon(COLLECTION_ICONS[String(s.id)], 18)}<span>${esc(s.label)}</span><span class="fx-side-count">${s.count}</span></button>`).join('')}
        <div class="spui-sidebar__label">Categories</div>
        <div class="fx-cats">
          <button class="fx-side-link" type="button" data-cat="all">${icon('grid', 18)}<span>All categories</span><span class="fx-side-count">${manifest.count}</span></button>
          ${manifest.categories.map((c) => `<button class="fx-side-link" type="button" data-cat="${c.slug}">${icon('folder', 18)}<span>${esc(c.label)}</span><span class="fx-side-count">${c.count}</span></button>`).join('')}
        </div>
      </nav>
      <div class="fx-sidebar-note">
        <strong>${esc(manifest.name)}</strong>
        ${manifest.count} interactive effects, ${manifest.categories.length} categories, English-localised, MIT licensed. Re-skinned onto Simple Portal UI tokens.
        <br><a href="${manifest.source}" target="_blank" rel="noopener">github.com/Seokwoooo/lucian-uxui-prompt</a>
      </div>
    </aside>
    <main class="spui-main">
      <header class="spui-page-header">
        <div>
          <h1 class="spui-page-title">Effects Lab</h1>
          <p style="margin:6px 0 0;color:var(--spui-text-muted);font-size:14px;line-height:20px">${manifest.count} interactive UI effects from ${esc(manifest.name)} — bridged onto Simple Portal UI tokens, light and dark themes, fully keyboard accessible.</p>
        </div>
        <div class="spui-page-actions">
          <span class="spui-tag">${icon('zap', 16)} ${manifest.count} effects</span>
          <span class="spui-tag">${icon('layers', 16)} ${manifest.categories.length} categories</span>
        </div>
      </header>
      <div class="fx-toolbar">
        <label class="spui-search fx-search">${icon('search', 20)}<span class="spui-sr-only">Search effects</span><input type="search" id="searchInput" placeholder="Search by title, tag or description…" autocomplete="off"></label>
        <select class="spui-select-native fx-mobile-cat" id="mobileCat" aria-label="Category">
          <option value="all">All categories</option>
          ${manifest.categories.map((c) => `<option value="${c.slug}">${esc(c.label)} (${c.count})</option>`).join('')}
        </select>
        <span class="fx-toolbar__spacer"></span>
        <span class="fx-count" id="resultCount"></span>
        <button class="spui-btn spui-btn--ghost spui-btn--sm" type="button" id="clearBtn" hidden>Clear filters</button>
      </div>
      <div class="fx-grid" id="grid" aria-live="polite"></div>
      <nav class="fx-pager" id="pager" aria-label="Pagination"></nav>
    </main>
  </div>
  <div class="fx-modal" id="previewModal" role="dialog" aria-modal="true" aria-labelledby="previewTitle" aria-hidden="true">
    <div class="fx-modal__overlay" data-preview-close></div>
    <div class="fx-modal__dialog">
      <div class="fx-modal__head">
        <span class="fx-id" id="previewId"></span>
        <h2 class="fx-title" id="previewTitle"></h2>
        <span class="fx-cat" id="previewCat"></span>
        <div class="fx-modal__head-actions">
          <button class="spui-btn spui-btn--white spui-btn--sm spui-btn--icon" type="button" id="previewCopy">${icon('copy', 18)}<span>Copy code</span></button>
          <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" data-preview-close aria-label="Close preview">${icon('close', 20)}</button>
        </div>
      </div>
      <div class="fx-modal__body" id="previewBody"></div>
    </div>
  </div>
  <div class="fx-toasts" id="toasts" aria-live="polite"></div>
  `;
}

/* ---- filtering ---------------------------------------------------------------------- */
function filtered(): EffectItem[] {
  const q = state.query.trim().toLowerCase();
  return ITEMS.filter((item) => {
    if (state.set !== 'all' && item.set !== state.set) return false;
    if (state.cat !== 'all' && item.cat !== state.cat) return false;
    if (!q) return true;
    return [item.id, item.title, item.summary, item.category, item.slug, ...item.tags].join(' ').toLowerCase().includes(q);
  });
}

function pageList(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  let prev = 0;
  for (const p of sorted) {
    if (p - prev > 1) out.push('…');
    out.push(p);
    prev = p;
  }
  return out;
}

/* ---- mounting ------------------------------------------------------------------------ */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      void mountCard(entry.target as HTMLElement);
    }
  },
  { rootMargin: '340px 0px' }
);

let frameSeq = 0;

async function mountCard(card: HTMLElement): Promise<void> {
  const item = ITEM_BY_ID.get(card.dataset.id || '');
  const iframe = card.querySelector<HTMLIFrameElement>('iframe.fx-frame');
  const loader = item ? loaderByFile.get(item.file) : undefined;
  if (!item || !iframe || !loader || iframe.dataset.mounted === '1') return;
  iframe.dataset.mounted = '1';
  iframe.dataset.frame = String(++frameSeq);
  try {
    const code = await loader();
    iframe.srcdoc = buildDoc(item, code, state.theme);
    iframe.addEventListener('load', () => card.classList.remove('fx-mounting'), { once: true });
  } catch {
    card.classList.remove('fx-mounting');
  }
}

function syncFrameThemes(): void {
  document.querySelectorAll<HTMLIFrameElement>('iframe.fx-frame').forEach((frame) => {
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.documentElement) return;
      doc.documentElement.setAttribute('data-theme', state.theme);
      doc.documentElement.setAttribute('data-spui-theme', state.theme);
    } catch {
      /* frame not ready yet — it will pick up the theme from srcdoc on load */
    }
  });
}

/* ---- toasts -------------------------------------------------------------------------- */
function toast(message: string): void {
  const stack = document.querySelector<HTMLElement>('#toasts');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'spui-toast spui-toast--light spui-toast--success';
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="spui-toast__icon">${icon('check-circle', 20)}</span><span class="spui-toast__text"></span>`;
  el.querySelector('.spui-toast__text')!.textContent = message;
  stack.appendChild(el);
  window.setTimeout(() => el.remove(), 2400);
}

/* ---- rendering ----------------------------------------------------------------------- */
function cardMarkup(item: EffectItem): string {
  return `<article class="fx-card fx-mounting${item.shape === 'tall' ? ' is-tall' : ''}" data-id="${item.id}" style="--fx-hue:${item.hue};--fx-hue2:${item.hue2}">
    <div class="fx-stage"><iframe class="fx-frame" title="${esc(item.title)} — live preview" tabindex="-1"></iframe></div>
    <div class="fx-body">
      <div class="fx-head"><span class="fx-id">${item.id}</span><h3 class="fx-title">${esc(item.title)}</h3><span class="fx-cat">${esc(item.category)}</span></div>
      <p class="fx-summary">${esc(item.summary)}</p>
      <div class="fx-foot">
        <div class="fx-tags">${item.tags.slice(0, 3).map((t) => `#${esc(t)}`).join(' ')}</div>
        <div class="fx-actions">
          <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon" type="button" data-copy="${item.id}">${icon('copy', 16)}<span>Copy code</span></button>
          <button class="spui-btn spui-btn--ghost spui-btn--sm spui-btn--icon-only" type="button" data-expand="${item.id}" aria-label="Expand ${esc(item.title)}">${icon('maximize', 18)}</button>
        </div>
      </div>
    </div>
  </article>`;
}

function render(): void {
  const app = root();
  const list = filtered();
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;
  const start = (state.page - 1) * PAGE_SIZE;
  const pageItems = list.slice(start, start + PAGE_SIZE);

  // active states in sidebar
  app.querySelectorAll<HTMLElement>('.fx-side-link[data-set]').forEach((el) => el.classList.toggle('is-active', el.dataset.set === String(state.set)));
  app.querySelectorAll<HTMLElement>('.fx-side-link[data-cat]').forEach((el) => el.classList.toggle('is-active', el.dataset.cat === state.cat));
  const mobileCat = app.querySelector<HTMLSelectElement>('#mobileCat');
  if (mobileCat && mobileCat.value !== state.cat) mobileCat.value = state.cat;

  // count + clear button
  const count = app.querySelector<HTMLElement>('#resultCount');
  if (count) {
    const from = list.length ? start + 1 : 0;
    const to = Math.min(start + PAGE_SIZE, list.length);
    count.innerHTML = list.length
      ? `Showing <strong>${from}–${to}</strong> of <strong>${list.length}</strong> effects${state.query.trim() ? ` for “${esc(state.query.trim())}”` : ''}`
      : '<strong>0</strong> effects';
  }
  const clearBtn = app.querySelector<HTMLButtonElement>('#clearBtn');
  if (clearBtn) clearBtn.hidden = !(state.set !== 'all' || state.cat !== 'all' || state.query.trim());

  // grid
  const grid = app.querySelector<HTMLElement>('#grid');
  if (grid) {
    if (!pageItems.length) {
      grid.innerHTML = `<div class="fx-empty">${icon('search', 28)}<strong>No effects match your filters</strong><span>Try a different keyword or clear the active category and collection.</span><button class="spui-btn spui-btn--md spui-btn--sm" type="button" data-clear-inline>Clear filters</button></div>`;
    } else {
      grid.innerHTML = pageItems.map(cardMarkup).join('');
      grid.querySelectorAll<HTMLElement>('.fx-card').forEach((card) => observer.observe(card));
    }
  }

  // pager
  const pager = app.querySelector<HTMLElement>('#pager');
  if (pager) {
    if (totalPages <= 1) {
      pager.innerHTML = '';
    } else {
      const tokens = pageList(state.page, totalPages);
      pager.innerHTML = `<button class="spui-page-btn" type="button" data-page="${state.page - 1}" aria-label="Previous page"${state.page === 1 ? ' disabled' : ''}>${icon('chevron-left', 18)}</button>${tokens.map((t) => (t === '…' ? `<span class="spui-page-btn spui-page-btn--ellipsis">…</span>` : `<button class="spui-page-btn${t === state.page ? ' is-active' : ''}" type="button" data-page="${t}"${t === state.page ? ' aria-current="page"' : ''}>${t}</button>`)).join('')}<button class="spui-page-btn" type="button" data-page="${state.page + 1}" aria-label="Next page"${state.page === totalPages ? ' disabled' : ''}>${icon('chevron-right', 18)}</button><span class="fx-pager__info">Page ${state.page} of ${totalPages}</span>`;
    }
  }
}

/* ---- theme ---------------------------------------------------------------------------- */
function applyTheme(next: Theme, persist = true): void {
  state.theme = next;
  const html = document.documentElement;
  html.setAttribute('data-spui-theme', next);
  html.setAttribute('data-theme', next);
  if (persist) {
    try { localStorage.setItem('spui-theme', next); } catch { /* ignore */ }
  }
  const btn = document.querySelector<HTMLElement>('#themeToggle');
  if (btn) {
    const label = btn.querySelector('[data-theme-label]');
    if (label) label.textContent = next === 'dark' ? 'Light mode' : 'Dark mode';
    const svg = btn.querySelector('svg');
    const glyph = next === 'dark' ? 'sun' : 'moon';
    btn.innerHTML = `${icon(glyph, 18)}<span data-theme-label>${next === 'dark' ? 'Light mode' : 'Dark mode'}</span>`;
  }
  syncFrameThemes();
}

/* ---- copy / preview -------------------------------------------------------------------- */
async function copyCode(item: EffectItem): Promise<void> {
  const loader = loaderByFile.get(item.file);
  if (!loader) return;
  const code = await loader();
  try {
    await navigator.clipboard.writeText(code);
  } catch {
    const area = document.createElement('textarea');
    area.value = code;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    area.remove();
  }
  toast(`Copied #${item.id} ${item.title} — MIT credit header included`);
}

const previewModal = () => root().querySelector<HTMLElement>('#previewModal');
let previewItem: EffectItem | null = null;
let previewFrame: HTMLIFrameElement | null = null;

async function openPreview(item: EffectItem): Promise<void> {
  const modal = previewModal();
  const body = modal?.querySelector<HTMLElement>('#previewBody');
  if (!modal || !body) return;
  previewItem = item;
  modal.style.setProperty('--fx-hue', item.hue);
  modal.style.setProperty('--fx-hue2', item.hue2);
  modal.querySelector('#previewId')!.textContent = item.id;
  modal.querySelector('#previewTitle')!.textContent = item.title;
  modal.querySelector('#previewCat')!.textContent = `${item.category} · ${item.set === 3 ? 'Essentials' : item.set === 2 ? 'Sections & Motion' : 'Interface Parts'}`;
  body.innerHTML = '<iframe class="fx-frame" title="Expanded live preview"></iframe>';
  previewFrame = body.querySelector('iframe');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('spui-modal-open');
  modal.querySelector<HTMLElement>('[data-preview-close].spui-btn')?.focus();
  const loader = loaderByFile.get(item.file);
  if (loader && previewFrame) {
    const code = await loader();
    if (previewItem === item) previewFrame.srcdoc = buildDoc(item, code, state.theme);
  }
}

function closePreview(): void {
  const modal = previewModal();
  if (!modal || !modal.classList.contains('is-open')) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('spui-modal-open');
  const body = modal.querySelector<HTMLElement>('#previewBody');
  if (body) body.innerHTML = '';
  previewFrame = null;
  previewItem = null;
}

/* ---- events ---------------------------------------------------------------------------- */
function bindEvents(): void {
  const app = root();

  // sidebar collections + categories
  app.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const setBtn = target.closest<HTMLElement>('.fx-side-link[data-set]');
    if (setBtn) {
      state.set = setBtn.dataset.set === 'all' ? 'all' : (Number(setBtn.dataset.set) as 1 | 2 | 3);
      state.page = 1;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const catBtn = target.closest<HTMLElement>('.fx-side-link[data-cat]');
    if (catBtn) {
      state.cat = catBtn.dataset.cat || 'all';
      state.page = 1;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const copyBtn = target.closest<HTMLElement>('[data-copy]');
    if (copyBtn) {
      const item = ITEM_BY_ID.get(copyBtn.dataset.copy || '');
      if (item) void copyCode(item);
      return;
    }
    const expandBtn = target.closest<HTMLElement>('[data-expand]');
    if (expandBtn) {
      const item = ITEM_BY_ID.get(expandBtn.dataset.expand || '');
      if (item) void openPreview(item);
      return;
    }
    const pageBtn = target.closest<HTMLElement>('[data-page]');
    if (pageBtn && !pageBtn.hasAttribute('disabled')) {
      const next = Number(pageBtn.dataset.page);
      if (next >= 1) {
        state.page = next;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    if (target.closest('[data-clear-inline]')) {
      state.set = 'all';
      state.cat = 'all';
      state.query = '';
      state.page = 1;
      const input = app.querySelector<HTMLInputElement>('#searchInput');
      if (input) input.value = '';
      render();
      return;
    }
    if (target.closest('[data-preview-close]')) closePreview();
  });

  app.querySelector('#clearBtn')?.addEventListener('click', () => {
    state.set = 'all';
    state.cat = 'all';
    state.query = '';
    state.page = 1;
    const input = app.querySelector<HTMLInputElement>('#searchInput');
    if (input) input.value = '';
    render();
  });

  const searchInput = app.querySelector<HTMLInputElement>('#searchInput');
  let debounce = 0;
  searchInput?.addEventListener('input', () => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(() => {
      state.query = searchInput.value;
      state.page = 1;
      render();
    }, 120);
  });

  app.querySelector<HTMLSelectElement>('#mobileCat')?.addEventListener('change', (event) => {
    state.cat = (event.target as HTMLSelectElement).value;
    state.page = 1;
    render();
  });

  app.querySelector('#themeToggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  app.querySelector('#previewCopy')?.addEventListener('click', () => {
    if (previewItem) void copyCode(previewItem);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePreview();
  });
}

/* ---- boot ----------------------------------------------------------------------------- */
const savedTheme: Theme = (() => {
  try { return localStorage.getItem('spui-theme') === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
})();
root().innerHTML = shell();
applyTheme(savedTheme, false);
bindEvents();
render();
