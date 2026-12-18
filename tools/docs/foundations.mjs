// simple-portal-ui — docs: Colors, Typography, Icons & Illustrations
import { icon, illustrations, iconCategories } from '../lib.mjs';
import { docsPage, docsSection, demo } from './layout.mjs';

/* ============================================================================
   COLORS
   ============================================================================ */
const PALETTES = [
  { name: 'General', token: 'general', shades: [['100', '#131523'], ['90', '#333752'], ['80', '#5A607F'], ['70', '#7E84A3'], ['60', '#A1A7C4'], ['50', '#D7DBEC'], ['40', '#E6E9F4'], ['30', '#F5F6FA']] },
  { name: 'Primary', token: 'primary', shades: [['100', '#1E5EFF'], ['90', '#336DFF'], ['80', '#4F81FF'], ['70', '#608DFF'], ['60', '#89ABFF'], ['50', '#B6CBFF'], ['40', '#D9E4FF'], ['30', '#ECF2FF']] },
  { name: 'Secondary', token: 'secondary', note: 'Alias of Primary in the source design', shades: [['100', '#1E5EFF'], ['90', '#336DFF'], ['80', '#4F81FF'], ['70', '#608DFF'], ['60', '#89ABFF'], ['50', '#B6CBFF'], ['40', '#D9E4FF'], ['30', '#ECF2FF']] },
  { name: 'Red', token: 'red', note: 'Danger · errors · destructive actions', shades: [['100', '#F0142F'], ['90', '#F12B43'], ['80', '#F34359'], ['70', '#F45A6D'], ['60', '#F8919D'], ['50', '#FAB3BC'], ['40', '#FCD5D9'], ['30', '#FDE7EA']] },
  { name: 'Green', token: 'green', note: 'Success · growth · paid states', shades: [['100', '#06A561'], ['90', '#1FD286'], ['80', '#25E191'], ['70', '#48E9A5'], ['60', '#74EFB9'], ['50', '#95F6CC'], ['40', '#C4F8E2'], ['30', '#DAF9EC']] },
  { name: 'Yellow', token: 'yellow', note: 'Warning · pending · highlights', shades: [['100', '#F99600'], ['90', '#FFC700'], ['80', '#FFD613'], ['70', '#FFE45F'], ['60', '#FFE582'], ['50', '#FFECA3'], ['40', '#FFF4C9'], ['30', '#FFF9E1']] }
];

function luminance(hex) {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function colorsDoc() {
  const palettes = PALETTES.map((p) => `<div class="docs-item" style="margin-top:28px">
            <div class="docs-label" style="font-size:16px;letter-spacing:0;text-transform:none;color:var(--spui-text-heading);margin-bottom:4px">${p.name} <code class="spui-tag" style="margin-left:6px;text-transform:none;letter-spacing:0">--spui-${p.token}-*</code></div>
            ${p.note ? `<p class="spui-body-sm spui-text-muted">${p.note}</p>` : ''}
            <div class="docs-swatches">
              ${p.shades.map(([step, hex]) => {
                const fg = luminance(hex) > 0.62 ? '#131523' : '#ffffff';
                return `<div class="docs-swatch"><div class="docs-swatch__chip" style="background:${hex};color:${fg}">${p.name} ${step}</div><div class="docs-swatch__meta"><strong>${p.name} ${step}</strong><span>${hex.toUpperCase()}</span></div></div>`;
              }).join('\n              ')}
            </div>
          </div>`).join('\n');

  const semantic = `<div class="docs-row" style="gap:12px;flex-wrap:wrap">
            ${[['--spui-color-primary', 'Primary', '#1E5EFF'], ['--spui-color-success', 'Success', '#06A561'], ['--spui-color-warning', 'Warning', '#F99600'], ['--spui-color-danger', 'Danger', '#F0142F'], ['--spui-text-heading', 'Text heading', '#131523'], ['--spui-text-body', 'Text body', '#5A607F'], ['--spui-text-muted', 'Text muted', '#7E84A3'], ['--spui-bg-body', 'Page background', '#F5F6FA'], ['--spui-bg-surface', 'Surface', '#FFFFFF'], ['--spui-border', 'Border', '#E6E9F4']].map(([token, label, hex]) => `<span class="spui-tag spui-tag--lg" style="gap:8px"><span style="width:14px;height:14px;border-radius:4px;background:${hex};border:1px solid var(--spui-border)"></span><code>${token}</code></span>`).join('\n            ')}
          </div>`;

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('palette', { size: 14 })} Foundations</span>
          <h1>Colors</h1>
          <p>Six palettes with eight tints each — the exact values from the “02. Colors” sheet of the design. Every swatch is exposed as a CSS custom property so you can theme the whole kit by overriding a handful of variables.</p>
        </div>
${docsSection('palettes', 'Foundations', 'Color palettes', 'Each family steps from 100 (full strength) down to 30 (tint). Use the numeric tokens directly — for example <code>var(--spui-primary-100)</code> or <code>var(--spui-red-30)</code>.', palettes)}
${docsSection('semantic', 'Foundations', 'Semantic tokens', 'Components never reference raw palettes; they use semantic aliases. Override these on <code>:root</code> or add <code>data-spui-theme="dark"</code> to <code>&lt;html&gt;</code> for the built-in dark theme.', semantic + `
          <pre class="docs-code"><code>:root {\n  --spui-color-primary: #1e5eff;\n  --spui-color-danger: #f0142f;\n  --spui-bg-body: #f5f6fa;\n}</code></pre>`)}
`;
  return docsPage({ title: 'Colors', slug: 'colors', description: 'Color palette and semantic tokens of simple-portal-ui.', content });
}

/* ============================================================================
   TYPOGRAPHY
   ============================================================================ */
export function typographyDoc() {
  const rows = [
    ['h1', 'Heading 1', '80px / 112px', 'Bold · 700', 'Heading 1'],
    ['h2', 'Heading 2', '64px / 90px', 'Bold · 700', 'Heading 2'],
    ['h3', 'Heading 3', '48px / 66px', 'Bold · 700', 'Heading 3'],
    ['h4', 'Heading 4', '32px / 44px', 'Bold · 700', 'Heading 4'],
    ['h5', 'Heading 5', '24px / 34px', 'Bold · 700', 'Heading 5'],
    ['h6', 'Heading 6', '20px / 28px', 'Bold · 700', 'Heading 6']
  ];
  const headingRows = rows.map(([cls, name, size, weight, sample]) => `<div class="docs-type-row">
            <div class="docs-type-row__meta"><strong>.spui-${cls}</strong>${name}<br>${size} · ${weight}</div>
            <div class="docs-type-sample spui-${cls}">${sample}</div>
          </div>`).join('\n');

  const subRows = [
    ['subtitle-1', 'Subtitle 1', '20px / 28px', 'SemiBold · 600', 'Subtitle 1 — Section heading for cards and panels'],
    ['subtitle-2', 'Subtitle 2', '24px / 34px', 'SemiBold · 600', 'Subtitle 2 — Featured card heading'],
    ['body-lg', 'Body Large', '18px / 28px', 'Regular · 400', 'Body large is used for lead paragraphs and article intros.'],
    ['body', 'Body', '16px / 24px', 'Regular · 400', 'Body text is the default paragraph style — 16px with a comfortable 24px line height.'],
    ['body-sm', 'Body Small', '14px / 20px', 'Regular · 400', 'Body small for secondary labels, table headers and helper text.'],
    ['caption', 'Caption', '12px / 16px', 'Regular · 400', 'Caption — time stamps, meta information and fine print.']
  ];
  const subHtml = subRows.map(([cls, name, size, weight, sample]) => `<div class="docs-type-row">
            <div class="docs-type-row__meta"><strong>.spui-${cls}</strong>${name}<br>${size} · ${weight}</div>
            <div class="docs-type-sample spui-${cls}">${sample}</div>
          </div>`).join('\n');

  const weights = [['400', 'Regular'], ['500', 'Medium'], ['600', 'SemiBold'], ['700', 'Bold'], ['800', 'ExtraBold']];
  const weightHtml = `<div class="docs-row" style="gap:32px;flex-wrap:wrap">
            ${weights.map(([w, n]) => `<div><div class="docs-label">${n} · ${w}</div><div style="font-size:28px;line-height:36px;font-weight:${w};color:var(--spui-text-heading)">Simple Portal Aa</div></div>`).join('\n            ')}
          </div>
          <p class="spui-body-sm spui-text-muted spui-mt-6">The whole kit uses <strong>Inter</strong> with a system fallback stack. Numbers in metrics and tables use <code>font-variant-numeric: tabular-nums</code> where alignment matters.</p>`;

  const themePreview = `<div class="docs-grid docs-grid--2">
            <div class="docs-demo">
              <div class="docs-label">Light surface</div>
              <div class="spui-h4">Heading 4</div>
              <p class="spui-subtitle-1" style="margin-top:10px">Subtitle 1</p>
              <p style="margin-top:8px">Body text on a light background uses <code>--spui-text-body</code> (#5A607F) with headings in <code>--spui-text-heading</code> (#131523).</p>
              <p class="spui-caption" style="margin-top:10px">Caption · Updated 2 minutes ago</p>
            </div>
            <div class="docs-demo docs-demo--dark">
              <div class="docs-label">Dark surface</div>
              <div class="spui-h4" style="color:#fff">Heading 4</div>
              <p class="spui-subtitle-1" style="margin-top:10px;color:#e2e6f3">Subtitle 1</p>
              <p style="margin-top:8px;color:#b3bad4">On dark surfaces headings switch to near-white while body copy keeps a softer contrast so long text stays comfortable to read.</p>
              <p class="spui-caption" style="margin-top:10px;color:#8c93b3">Caption · Updated 2 minutes ago</p>
            </div>
          </div>`;

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('file-text', { size: 14 })} Foundations</span>
          <h1>Typography</h1>
          <p>The type system from the “03. Typography” sheet: six heading levels, two subtitles, three body sizes and a caption — all built on Inter with a 1.4× line-height rhythm.</p>
        </div>
${docsSection('headings', 'Foundations', 'Headings', 'Use one <code>&lt;h1&gt;</code> per page. In the app shell the page title uses a 28px size that sits between Heading 4 and Heading 5.', `<div class="docs-demo">${headingRows}</div>`)}
${docsSection('subtitles-text', 'Foundations', 'Subtitles, body & captions', 'Utility classes for every remaining step in the scale. Combine with <code>.spui-fw-500/600/700</code> to adjust weight.', `<div class="docs-demo">${subHtml}</div>`)}
${docsSection('weights', 'Foundations', 'Font weights', 'Inter is loaded in five weights from Google Fonts.', weightHtml)}
${docsSection('themes', 'Foundations', 'Light & dark surfaces', 'The same tokens adapt automatically — set <code>data-spui-theme="dark"</code> on the root element or press the moon button in the top bar.', themePreview)}
`;
  return docsPage({ title: 'Typography', slug: 'typography', description: 'Typography scale of simple-portal-ui.', content });
}

/* ============================================================================
   ICONS & ILLUSTRATIONS
   ============================================================================ */
export function iconsDoc() {
  const totalIcons = Object.values(iconCategories).reduce((a, list) => a + list.length, 0);
  const cats = Object.entries(iconCategories).map(([cat, names]) => `<div class="docs-item" style="margin-top:28px">
            <h3 style="margin-top:0">${cat} <span class="spui-body-sm spui-text-muted spui-fw-400">· ${names.length} icons</span></h3>
            <div class="docs-icon-grid">
              ${names.map((n) => `<button class="docs-icon-cell" type="button" data-icon-name="${n}" title="Click to copy “${n}”">${icon(n, { size: 24 })}<span>${n}</span></button>`).join('\n              ')}
            </div>
          </div>`).join('\n');

  const art = Object.keys(illustrations).map((name) => `<div class="docs-illustration-cell">${illustrations[name].replace('width="140" height="140"', 'width="120" height="120"')}<span>${name}</span></div>`).join('\n            ');

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('sparkles', { size: 14 })} Foundations</span>
          <h1>Icons &amp; Illustrations</h1>
          <p>${totalIcons} outline icons across ${Object.keys(iconCategories).length} categories plus ${Object.keys(illustrations).length} flat illustrations — all original vector artwork shipped inside the library. No icon font, no network request.</p>
          <div class="docs-hero__actions">
            <span class="spui-tag spui-tag--lg">${icon('grid', { size: 16 })} ${totalIcons} icons</span>
            <span class="spui-tag spui-tag--lg">${icon('image', { size: 16 })} ${Object.keys(illustrations).length} illustrations</span>
            <span class="spui-tag spui-tag--lg">24 × 24 · 1.6 stroke</span>
          </div>
        </div>
${docsSection('icons', 'Icons', 'Icon set', 'Icons are inlined into the HTML at build time by <code>tools/icons.mjs</code>. Click any icon to copy its name to the clipboard. In templates use <code>icon("name")</code>; at runtime use <code>SPUI.icon("name", { size: 20 })</code>.', cats)}
${docsSection('illustrations', 'Illustrations', 'Illustrations', 'Flat 140 × 140 spot illustrations used in empty states, auth pages, the sidebar banner and the knowledge base. Rendered via <code>illustration("name")</code>.', `<div class="docs-illustration-grid">
            ${art}
          </div>`, )}
${docsSection('usage', 'Icons', 'How to use', 'Sizes come from CSS: add <code>.spui-icon--sm</code> (16px), <code>--md</code> (20px) or <code>--lg</code> (28px), or pass <code>{ size: 20 }</code>. Icons inherit <code>currentColor</code>, so they follow text color automatically.', `
          <pre class="docs-code"><code>&lt;svg class="spui-icon" width="24" height="24"&gt;…&lt;/svg&gt;   &lt;!-- inlined at build time --&gt;\n\n// runtime helper (dist/js/spui-icons.js)\nconst svg = SPUI.icon('bell', { size: 20 });</code></pre>`)}
`;
  return docsPage({ title: 'Icons & Illustrations', slug: 'icons', description: 'Outline icon set and flat illustrations bundled with simple-portal-ui.', content });
}
