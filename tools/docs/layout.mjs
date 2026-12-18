// simple-portal-ui — documentation site layout
import { icon, esc, illustrations } from '../lib.mjs';

const NAV = [
  { group: 'Overview', items: [
    { slug: 'index', label: 'Introduction', icon: 'home', href: 'index.html' },
    { slug: 'getting-started', label: 'Getting Started', icon: 'rocket', href: 'getting-started.html' }
  ] },
  { group: 'Foundations', items: [
    { slug: 'colors', label: 'Colors', icon: 'palette', href: 'colors.html' },
    { slug: 'typography', label: 'Typography', icon: 'file-text', href: 'typography.html' },
    { slug: 'icons', label: 'Icons & Illustrations', icon: 'sparkles', href: 'icons.html' }
  ] },
  { group: 'Library', items: [
    { slug: 'components', label: 'Components', icon: 'grid', href: 'components.html' },
    { slug: 'frameworks', label: 'Frameworks', icon: 'code', href: 'frameworks.html' },
    { slug: 'effects', label: 'Effects Lab', icon: 'zap', href: 'effects.html' },
    { slug: 'variations', label: 'Design Variations', icon: 'layers', href: 'variations.html' },
    { slug: 'pages', label: 'Designed Pages', icon: 'monitor', href: 'index.html#designed-pages' }
  ] }
];

const TOP = [
  ['components', 'Components', 'components.html'],
  ['frameworks', 'Frameworks', 'frameworks.html'],
  ['effects', 'Effects', 'effects.html'],
  ['colors', 'Colors', 'colors.html'],
  ['typography', 'Typography', 'typography.html'],
  ['icons', 'Icons', 'icons.html'],
  ['variations', 'Variations', 'variations.html']
];

export function docsPage({ title, slug = '', description = '', content = '', scripts = [], prefix = '../' }) {
  const sidebar = NAV.map((g) => `<div class="docs-sidebar__group">
      <div class="docs-sidebar__title">${g.group}</div>
      ${g.items.map((it) => `<a href="${it.href}"${it.slug === slug ? ' class="is-active"' : ''}>${icon(it.icon, { size: 18 })}<span>${it.label}</span></a>`).join('\n      ')}
    </div>`).join('\n    ');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} · Simple Portal UI</title>
  <meta name="description" content="${esc(description || 'Simple Portal UI — a clean, dependency-free admin portal UI kit for learning and reference.')}">
  <link rel="icon" href="${prefix}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${prefix}dist/css/simple-portal-ui.css">
  <link rel="stylesheet" href="${prefix}dist/css/docs.css">
</head>
<body>
  <header class="docs-topbar">
    <a class="docs-topbar__brand" href="index.html">
      <span>Simple Portal UI</span>
    </a>
    <nav class="docs-topbar__links" aria-label="Documentation">
      ${TOP.map(([s, label, href]) => `<a href="${href}"${s === slug ? ' class="is-active"' : ''}>${label}</a>`).join('\n      ')}
    </nav>
    <span class="docs-topbar__spacer"></span>
    <span class="docs-topbar__badge">v1.0.0 · MIT</span>
    <button class="spui-topbar__icon-btn" type="button" data-spui-theme-toggle aria-label="Toggle dark theme" title="Toggle dark theme">${icon('moon', { size: 20 })}</button>
    <a class="spui-btn spui-btn--md spui-btn--sm spui-btn--icon" href="../pages/dashboard.html">${icon('monitor', { size: 18 })}<span>Live Preview</span></a>
  </header>

  <div class="docs-shell">
    <aside class="docs-sidebar" aria-label="Docs navigation">
    ${sidebar}
    </aside>
    <main class="docs-main">
${content}
    </main>
  </div>

  <footer class="docs-footer">
    <span>simple-portal-ui · Built with zero dependencies · Released under the MIT License</span>
    <span>Design reference: Modernize style admin UI · Vendored effects: Lucian UX/UI Prompt (MIT, © 2026 Seokwoooo)</span>
  </footer>

  <script src="${prefix}dist/js/spui-icons.js" defer></script>
  <script src="${prefix}dist/js/simple-portal-ui.js" defer></script>
  <script src="${prefix}dist/js/spui-charts.js" defer></script>
  <script src="${prefix}tools/docs/docs.js" defer></script>
  ${scripts.map((s) => `<script src="${s}" defer></script>`).join('\n  ')}
</body>
</html>
`;
}

/* ---- Small docs markup helpers ------------------------------------------------ */
export function docsSection(id, kicker, title, lead, body) {
  return `        <section class="docs-section" id="${id}">
          <div class="docs-section__head">
            ${kicker ? `<div class="docs-section__kicker">${kicker}</div>` : ''}
            <h2>${title}<a class="docs-anchor" href="#${id}" aria-label="Link to section">#</a></h2>
            ${lead ? `<p class="docs-section__lead">${lead}</p>` : ''}
          </div>
${body}
        </section>`;
}

export function demo(title, body, { muted = false, dark = false, flush = false, code = '' } = {}) {
  return `          <div class="docs-item">
            ${title ? `<div class="docs-label">${title}</div>` : ''}
            <div class="docs-demo${muted ? ' docs-demo--muted' : ''}${dark ? ' docs-demo--dark' : ''}${flush ? ' docs-demo--flush' : ''}">
${body}
            </div>
            ${code ? `<pre class="docs-code"><code>${esc(code.trim())}</code></pre>` : ''}
          </div>`;
}
