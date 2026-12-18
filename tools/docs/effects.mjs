// simple-portal-ui — docs: Effects Lab (vendored Lucian UX/UI Prompt effects)
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, icon, esc } from '../lib.mjs';
import { docsPage, docsSection, demo } from './layout.mjs';
import { FEATURED_EFFECTS } from '../effects/featured.mjs';

const manifest = JSON.parse(readFileSync(path.join(ROOT, 'effects', 'manifest.json'), 'utf8'));
const byId = new Map(manifest.items.map((it) => [it.id, it]));

function code(text) {
  return `<pre class="docs-code"><code>${esc(text.trim())}</code></pre>`;
}

export function effectsDoc() {
  const featured = FEATURED_EFFECTS.map(({ id }) => byId.get(id)).filter(Boolean);

  const cards = `<div class="docs-grid docs-grid--4">
            ${featured.map((item) => `<figure class="docs-demo" style="margin:0;padding:0;overflow:hidden;display:flex;flex-direction:column">
              <div style="position:relative;height:280px;background:radial-gradient(120% 110% at 18% 0%, color-mix(in srgb, ${item.hue} 15%, transparent), transparent 62%), var(--spui-bg-subtle)">
                <iframe title="${esc(item.title)} — live preview" src="../effects/previews/${item.file}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe>
              </div>
              <figcaption style="padding:12px 14px 14px;border-top:1px solid var(--spui-border)">
                <div style="display:flex;align-items:center;gap:8px"><span class="fx-id" style="font-family:var(--spui-font-mono);font-size:11px;font-weight:600;padding:2px 6px;border-radius:4px;background:var(--spui-primary-30);color:var(--spui-primary-100)">${item.id}</span><strong style="font-size:14px;color:var(--spui-text-heading)">${esc(item.title)}</strong></div>
                <div class="spui-body-sm spui-text-muted" style="margin-top:4px">${esc(item.category)}</div>
              </figcaption>
            </figure>`).join('\n            ')}
          </div>
          <p class="spui-body-sm spui-text-muted spui-mt-4">Eight of the 480 effects, rendered live inside this page with Simple Portal UI tokens. Use the moon button in the top bar to see them switch to the dark palette.</p>`;

  const bridgeTable = `<div class="docs-demo" style="padding:0;overflow:hidden"><div class="spui-table-wrap"><table class="spui-table spui-table--hover">
            <thead><tr><th>Upstream token</th><th>Simple Portal UI token</th><th>Role</th></tr></thead>
            <tbody>
              ${[
                ['--ux-page', '--spui-bg-body', 'Page background'],
                ['--ux-surface / -2 / -3', '--spui-bg-surface / -subtle / -muted', 'Card and panel surfaces'],
                ['--ux-ink / -2 / -3', '--spui-text-heading / -body / -muted', 'Text hierarchy'],
                ['--ux-line / -2', '--spui-border / --spui-border-strong', 'Dividers and outlines'],
                ['--ux-accent / --ux-accent-soft', '--spui-primary-100 / --spui-primary-30', 'Brand accent and soft tint'],
                ['--ux-mint / --ux-warn / --ux-danger', '--spui-green-100 / --spui-yellow-100 / --spui-red-100', 'Semantic states'],
                ['--ux-grad', 'Primary blue gradient', 'Highlight gradient'],
                ['--ux-ease / --ux-spring', 'Unchanged cubic-bezier curves', 'Motion timing']
              ].map(([a, b, c]) => `<tr><td><code>${a}</code></td><td><code>${b}</code></td><td>${c}</td></tr>`).join('\n              ')}
            </tbody>
          </table></div></div>`;

  const collectionRows = manifest.sets.map((s) => {
    const items = manifest.items.filter((it) => it.set === s.id);
    return `<tr><td><strong class="spui-text-heading">${esc(s.label)}</strong></td><td><code>${s.range}</code></td><td>${items.length}</td><td class="spui-body-sm spui-text-body">${esc(s.note)}</td></tr>`;
  }).join('\n          ');

  const categoryChips = manifest.categories.map((c) => `<span class="spui-tag">${esc(c.label)} <strong style="margin-left:4px;color:var(--spui-text-heading)">${c.count}</strong></span>`).join('\n            ');

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('zap', { size: 14 })} Library · Effects</span>
          <h1>Effects Lab</h1>
          <p>${manifest.count} interactive UI effects from <a href="${manifest.source}" target="_blank" rel="noopener">${esc(manifest.name)}</a> (MIT, © 2026 Seokwoooo), vendored into the repository and bridged onto Simple Portal UI tokens — so every effect inherits our palette, typography and light / dark themes.</p>
          <div class="docs-hero__actions">
            <a class="spui-btn spui-btn--icon" href="../examples/effects-lab/dist/index.html">${icon('external-link', { size: 20 })}<span>Open the Effects Lab</span></a>
            <a class="spui-btn spui-btn--white spui-btn--icon" href="${manifest.gallery}" target="_blank" rel="noopener">${icon('external-link', { size: 20 })}<span>Upstream gallery</span></a>
            <a class="spui-btn spui-btn--secondary spui-btn--icon" href="${manifest.source}" target="_blank" rel="noopener">${icon('github', { size: 20 })}<span>Upstream repository</span></a>
          </div>
        </div>
        <div class="docs-stat-row">
          <div class="docs-stat"><strong>${manifest.count}</strong><span>interactive effects</span></div>
          <div class="docs-stat"><strong>${manifest.categories.length}</strong><span>categories</span></div>
          <div class="docs-stat"><strong>${manifest.sets.length}</strong><span>collections</span></div>
          <div class="docs-stat"><strong>MIT</strong><span>upstream license</span></div>
        </div>

${docsSection('featured', 'Live', 'Featured effects', 'Each preview below is the unmodified English element running in an isolated iframe, styled only through the token bridge. Hover, click and use the keyboard — they are fully interactive.', cards)}

${docsSection('collections', 'Catalogue', 'Collections & categories', 'The vendored set covers three collections. Browse them all in the Effects Lab, filter by collection or category, search by title, tag or description, copy any effect with its MIT credit header, or expand it full screen.', `<div class="docs-demo" style="padding:0;overflow:hidden"><div class="spui-table-wrap"><table class="spui-table spui-table--hover">
            <thead><tr><th>Collection</th><th>Range</th><th>Count</th><th>What is inside</th></tr></thead>
            <tbody>
          ${collectionRows}
            </tbody>
          </table></div></div>
          <div class="docs-label spui-mt-6">Categories (${manifest.categories.length})</div>
          <div class="docs-row" style="gap:8px">
            ${categoryChips}
          </div>`)}

${docsSection('integration', 'Architecture', 'How it is integrated', 'The effects remain self-contained (scoped <code>.uNNN</code> CSS, an IIFE script and a credit header). We add three thin integration layers around them.', `<div class="docs-grid docs-grid--2">
            <div class="docs-demo">
              <div class="docs-label">1 · Token bridge</div>
              <p class="spui-body-sm spui-text-body"><code>effects/spui-bridge.css</code> re-maps the upstream <code>--ux-*</code> variables onto our tokens, with literal fallbacks so it also works standalone. The core theme toggle now writes both <code>data-spui-theme</code> and <code>data-theme</code>, keeping the bridge and the element-internal dark palettes in sync.</p>
              <div class="spui-body-sm spui-text-muted">${icon('info', { size: 16 })} Dark mode follows the site toggle and persists in <code>localStorage</code> under the shared <code>spui-theme</code> key.</div>
            </div>
            <div class="docs-demo">
              <div class="docs-label">2 · Isolation</div>
              <p class="spui-body-sm spui-text-body">The Effects Lab mounts each card in a same-origin <code>&lt;iframe srcdoc&gt;</code> with the bridge inlined, lazily on scroll. Fixed-position layers, document listeners and <code>@property</code> registrations stay inside their own frame, and the content auto-scales to the tile.</p>
              <div class="spui-body-sm spui-text-muted">${icon('info', { size: 16 })} 480 element files (${(JSON.stringify(manifest).length / 1024).toFixed(0)} KB manifest) are code-split per element, loaded only when a card approaches the viewport.</div>
            </div>
          </div>
          <div class="docs-grid docs-grid--2 spui-mt-6">
            <div class="docs-demo">
              <div class="docs-label">3 · Sync script</div>
              <p class="spui-body-sm spui-text-body">Vendored files live in <code>effects/elements/</code> with a generated <code>manifest.json</code>. Re-run the sync script to pull the latest upstream release, detect fluid elements and preserve ordering ranks.</p>
              ${code(`npm run effects:sync                          # shallow-clones upstream
node tools/effects/sync-upstream.mjs --from <clone>  # or reuse a local clone`)}
            </div>
            <div class="docs-demo">
              <div class="docs-label">Using an effect in your own page</div>
              ${code(`<link rel="stylesheet" href="dist/css/simple-portal-ui.css">
<link rel="stylesheet" href="effects/spui-bridge.css">

<div class="ux u001">…effect markup…</div>
<script>…effect script…</script>`)}
              <p class="spui-body-sm spui-text-muted">Copy any card in the Effects Lab — the clipboard includes the upstream credit header. Keep that line: it is the attribution required by the MIT license.</p>
            </div>
          </div>` + `<div class="docs-label spui-mt-6">Token mapping</div>${bridgeTable}`)}

${docsSection('license', 'License', 'License & credit', 'The elements in <code>effects/elements/</code> are copied from Lucian UX/UI Prompt under the MIT License, © 2026 Seokwoooo. Each file keeps its original credit header; see <code>effects/LICENSE</code> and <code>effects/README.md</code> for the full notice. The token bridge, manifest, gallery and documentation page are part of Simple Portal UI (MIT).', `<div class="docs-demo"><div class="docs-row"><a class="spui-btn spui-btn--md spui-btn--icon" href="../examples/effects-lab/dist/index.html">${icon('external-link', { size: 18 })}<span>Open the Effects Lab</span></a><a class="spui-btn spui-btn--white spui-btn--md spui-btn--icon" href="frameworks.html">${icon('code', { size: 18 })}<span>Framework bindings</span></a></div></div>`)}`;
  return docsPage({ title: 'Effects Lab', slug: 'effects', description: '480 interactive UI effects from Lucian UX/UI Prompt, bridged onto Simple Portal UI design tokens.', content });
}
