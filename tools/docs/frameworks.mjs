// simple-portal-ui — docs: framework bindings (Vue 3, React, Svelte + vanilla)
import { icon } from '../lib.mjs';
import { docsPage, docsSection, demo } from './layout.mjs';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function code(text) {
  return `<pre class="docs-code"><code>${esc(text.trim())}</code></pre>`;
}

export function frameworksDoc() {
  const runtimes = [
    { name: 'Vanilla HTML / CSS / JS', pkg: 'dist/ (repository root)', status: 'Reference implementation', demo: '../pages/dashboard.html', demoLabel: 'Open dashboard', note: '34 static pages, 11 component groups and the data-spui-* runtime. No build step, no dependencies.' },
    { name: 'React 18 / 19', pkg: '@simple-portal-ui/react', status: 'Official binding', demo: '../examples/react/dist/index.html', demoLabel: 'Open React demo', note: '20 typed components, ToastProvider + useToast(), portal-rendered modals, strict TypeScript.' },
    { name: 'Vue 3.4+', pkg: '@simple-portal-ui/vue', status: 'Official binding', demo: '../examples/vue/dist/index.html', demoLabel: 'Open Vue demo', note: 'SFCs with &lt;script setup&gt;, defineModel for v-model, SpuiPlugin for global registration, useToast().' },
    { name: 'Svelte 5', pkg: '@simple-portal-ui/svelte', status: 'Official binding', demo: '../examples/svelte/dist/index.html', demoLabel: 'Open Svelte demo', note: 'Runes ($props, $state, $bindable), snippets, toast() store and SpToastHost.' }
  ];

  const table = `<div class="docs-demo" style="padding:0;overflow:hidden"><div class="spui-table-wrap"><table class="spui-table spui-table--hover">
            <thead><tr><th>Runtime</th><th>Package</th><th>Status</th><th>Live demo</th></tr></thead>
            <tbody>
              ${runtimes.map((r) => `<tr><td><strong class="spui-text-heading">${r.name}</strong><br><span class="spui-body-sm spui-text-muted">${r.note}</span></td><td><code>${r.pkg}</code></td><td><span class="spui-badge${r.status === 'Official binding' ? ' spui-badge--success' : ''}">${r.status}</span></td><td><a class="spui-btn spui-btn--secondary spui-btn--sm spui-btn--icon" href="${r.demo}">${icon('external-link', { size: 16 })}<span>${r.demoLabel}</span></a></td></tr>`).join('\n              ')}
            </tbody>
          </table></div></div>`;

  const architecture = `<div class="docs-grid docs-grid--2">
            <div>
              <h3 style="margin-top:0">Shared foundation — <code>@simple-portal-ui/core</code></h3>
              <p class="spui-body-sm spui-text-body">Every runtime consumes the same compiled stylesheet, the same design tokens and the same icon map. A change to <code>src/css/01-tokens.css</code> or <code>tools/icons.mjs</code> is reflected in all bindings after one build.</p>
              ${code(`packages/core/dist/
  simple-portal-ui.css   design tokens + component styles
  icons.mjs              ESM icon & illustration maps
  spui-icons.js          browser runtime (SPUI.icon)
  spui-charts.js         declarative SVG charts`)}
            </div>
            <div>
              <h3 style="margin-top:0">Framework bindings — <code>packages/*</code></h3>
              <p class="spui-body-sm spui-text-body">Bindings are thin: each component renders the same <code>spui-*</code> markup and adds only the interaction logic idiomatic to its framework (signals, refs, runes). There is no duplicated CSS.</p>
              ${code(`packages/
  core/     @simple-portal-ui/core
  react/    @simple-portal-ui/react   → dist/index.js + style.css + index.d.ts
  vue/      @simple-portal-ui/vue
  svelte/   @simple-portal-ui/svelte
examples/
  react/    interactive Orders workspace (Vite)
  vue/      interactive Orders workspace (Vite)
  svelte/   interactive Orders workspace (Vite)`)}
            </div>
          </div>`;

  const componentList = ['SpIcon', 'SpButton', 'SpInput', 'SpSelect', 'SpCheckbox', 'SpRadio', 'SpSwitch', 'SpSegmented', 'SpTabs', 'SpAccordion', 'SpModal', 'SpPagination', 'SpRating', 'SpProgress', 'SpRing', 'SpBadge', 'SpTag', 'SpAvatar', 'SpCard', 'SpAlert'];
  const apiTable = `<div class="docs-demo" style="padding:0;overflow:hidden"><table class="spui-table">
            <thead><tr><th>Component</th><th>Purpose</th></tr></thead>
            <tbody>
              ${[
                ['SpIcon', 'Inline SVG from the 181-icon set; brand glyphs automatically use the solid style.'],
                ['SpButton', 'Five variants, three sizes, icon / icon-only / block / loading states.'],
                ['SpInput', 'Label, hint, error and success states; leading icon; full v-model / controlled support.'],
                ['SpSelect', 'Custom dropdown with outside-click and Escape handling, keyboard support and listbox semantics.'],
                ['SpCheckbox · SpRadio · SpSwitch', 'Native inputs styled by the shared CSS, including indeterminate checkboxes.'],
                ['SpSegmented', 'Segmented control (advanced toggle) with three sizes.'],
                ['SpTabs · SpAccordion', 'Controlled tabs and single/multi-open accordions with ARIA state.'],
                ['SpModal', 'Portal / Teleport dialog with overlay click, Escape, focus-friendly header and body scroll lock.'],
                ['SpPagination', 'Page buttons with ellipsis for long ranges and disabled bounds.'],
                ['SpRating · SpProgress · SpRing', 'Interactive stars (half-star display) and linear / circular progress driven by tokens.'],
                ['SpBadge · SpTag · SpAvatar · SpCard · SpAlert', 'Data-display primitives with the same tones and sizes as the vanilla kit.']
              ].map(([c, d]) => `<tr><td><code>${c}</code></td><td>${d}</td></tr>`).join('\n              ')}
            </tbody>
          </table></div>`;

  const reactUsage = code(`import '@simple-portal-ui/react/style.css';
import { SpButton, SpInput, SpModal, ToastProvider, useToast } from '@simple-portal-ui/react';
import { useState } from 'react';

function OrderForm() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [customer, setCustomer] = useState('');

  return (
    <>
      <SpButton icon="plus" onClick={() => setOpen(true)}>New order</SpButton>
      <SpModal open={open} title="New order" onClose={() => setOpen(false)}
        footer={<SpButton onClick={() => { setOpen(false); toast('Order created'); }}>Save</SpButton>}>
        <SpInput label="Customer" value={customer} onChange={(e) => setCustomer(e.target.value)}
          error={customer.trim() ? false : 'Customer is required.'} />
      </SpModal>
    </>
  );
}

export default function App() {
  return <ToastProvider><OrderForm /></ToastProvider>;
}`);

  const vueUsage = code(`<script setup lang="ts">
import '@simple-portal-ui/vue/style.css';
import { SpButton, SpInput, SpModal, useToast } from '@simple-portal-ui/vue';
import { ref } from 'vue';

const { toast } = useToast();
const open = ref(false);
const customer = ref('');
</script>

<template>
  <SpButton icon="plus" @click="open = true">New order</SpButton>
  <SpModal v-model:open="open" title="New order">
    <SpInput v-model="customer" label="Customer" :error="customer.trim() ? false : 'Customer is required.'" />
    <template #footer>
      <SpButton @click="open = false; toast('Order created')">Save</SpButton>
    </template>
  </SpModal>
</template>`);

  const svelteUsage = code(`<script lang="ts">
  import '@simple-portal-ui/svelte/style.css';
  import { SpButton, SpInput, SpModal, SpToastHost, toast } from '@simple-portal-ui/svelte';

  let open = $state(false);
  let customer = $state('');
</script>

<SpButton icon="plus" onclick={() => (open = true)}>New order</SpButton>
<SpModal bind:open title="New order">
  <SpInput label="Customer" bind:value={customer}
    error={customer.trim() ? false : 'Customer is required.'} />
  {#snippet footer()}
    <SpButton onclick={() => { open = false; toast('Order created', { type: 'success' }); }}>Save</SpButton>
  {/snippet}
</SpModal>
<SpToastHost />`);

  const installCmd = code(`# npm workspaces — every package lives in this repository
npm run build          # tokens, CSS, icons, docs, pages and packages/core
npm run build:frameworks   # @simple-portal-ui/{react,vue,svelte}
npm run build:examples     # examples/{react,vue,svelte} → dist/ (committed)

# inside an application that vendors this repository
"dependencies": {
  "@simple-portal-ui/react": "file:../simple-portal-ui/packages/react",
  "@simple-portal-ui/core":  "file:../simple-portal-ui/packages/core"
}`);

  const content = `
        <div class="docs-hero">
          <span class="docs-hero__eyebrow">${icon('code', { size: 14 })} Library · Multi-framework</span>
          <h1>Framework bindings</h1>
          <p>One design system, four runtimes. The vanilla HTML/CSS/JS kit is the reference implementation; Vue 3, React and Svelte ship as typed component packages that render the same <code>spui-*</code> markup over the shared <code>@simple-portal-ui/core</code> tokens. Any other framework can consume the core stylesheet and data attributes directly.</p>
          <div class="docs-hero__actions">
            <a class="spui-btn spui-btn--icon" href="../examples/react/dist/index.html">${icon('external-link', { size: 20 })}<span>React demo</span></a>
            <a class="spui-btn spui-btn--white spui-btn--icon" href="../examples/vue/dist/index.html">${icon('external-link', { size: 20 })}<span>Vue demo</span></a>
            <a class="spui-btn spui-btn--secondary spui-btn--icon" href="../examples/svelte/dist/index.html">${icon('external-link', { size: 20 })}<span>Svelte demo</span></a>
          </div>
        </div>

${docsSection('runtimes', 'Overview', 'Supported runtimes', 'Three official framework bindings are maintained alongside the vanilla kit. Each package is ESM, side-effect free apart from its single stylesheet, and ships full TypeScript declarations.', table)}

${docsSection('architecture', 'Architecture', 'How the packages fit together', 'A single source of truth for visual language, thin framework adapters on top.', architecture + `
          <p class="spui-body-sm spui-text-muted spui-mt-6">Build commands:</p>
          ${installCmd}`)}

${docsSection('components', 'API', 'Component parity', 'All three bindings export the same component names and prop conventions. Naming follows each framework\'s idioms: <code>className</code> in React, <code>v-model</code> in Vue, <code>bind:</code> and snippets in Svelte.', componentList.map((c) => `<code class="spui-tag" style="margin:3px 4px 3px 0">${c}</code>`).join('') + apiTable)}

${docsSection('react', 'React 18 / 19', 'Usage — React', 'Controlled inputs follow the native pattern (<code>value</code> + <code>onChange(event)</code>); modals and toasts render through portals.', `<div class="docs-grid docs-grid--2"><div>${reactUsage}</div><div>
            <div class="docs-demo">
              <div class="docs-label">Exports</div>
              <p class="spui-body-sm spui-text-body"><code>SpButton</code>, <code>SpInput</code>, <code>SpSelect</code>, <code>SpCheckbox</code>, <code>SpRadio</code>, <code>SpSwitch</code>, <code>SpSegmented</code>, <code>SpTabs</code>, <code>SpAccordion</code>, <code>SpModal</code>, <code>SpPagination</code>, <code>SpRating</code>, <code>SpProgress</code>, <code>SpRing</code>, <code>SpBadge</code>, <code>SpTag</code>, <code>SpAvatar</code>, <code>SpCard</code>, <code>SpAlert</code>, <code>ToastProvider</code>, <code>useToast</code></p>
              <div class="docs-label spui-mt-6">Live example</div>
              <p class="spui-body-sm spui-text-body">Orders workspace with live filtering, sorting, pagination, create / edit / delete modals, toasts and a component gallery.</p>
              <a class="spui-btn spui-btn--secondary spui-btn--sm spui-btn--icon" href="../examples/react/dist/index.html">${icon('external-link', { size: 16 })}<span>Open React demo</span></a>
            </div>
          </div></div>` )}

${docsSection('vue', 'Vue 3.4+', 'Usage — Vue 3', 'Components are <code>&lt;script setup lang="ts"&gt;</code> SFCs. Register them globally with <code>app.use(SpuiPlugin)</code> or import individually. Wrap the app in <code>SpToastProvider</code> (or rely on the plugin\'s fallback host).', `<div class="docs-grid docs-grid--2"><div>${vueUsage}</div><div>
            <div class="docs-demo">
              <div class="docs-label">Exports</div>
              <p class="spui-body-sm spui-text-body">All <code>Sp*</code> components, <code>SpToastProvider</code>, <code>useToast</code>, <code>SpuiPlugin</code> (default export), plus component prop types.</p>
              ${code(`// main.ts
import { createApp } from 'vue';
import Spui, { SpToastProvider } from '@simple-portal-ui/vue';
import './style.css'; // or '@simple-portal-ui/vue/style.css'
import App from './App.vue';

createApp(App).use(Spui).mount('#app');`)}
              <div class="docs-label spui-mt-6">Live example</div>
              <a class="spui-btn spui-btn--secondary spui-btn--sm spui-btn--icon" href="../examples/vue/dist/index.html">${icon('external-link', { size: 16 })}<span>Open Vue demo</span></a>
            </div>
          </div></div>` )}

${docsSection('svelte', 'Svelte 5', 'Usage — Svelte 5', 'Built on runes and snippets. Two-way props use <code>$bindable</code>, so <code>bind:value</code> and <code>bind:open</code> work as expected. Mount <code>&lt;SpToastHost /&gt;</code> once and call <code>toast()</code> from anywhere.', `<div class="docs-grid docs-grid--2"><div>${svelteUsage}</div><div>
            <div class="docs-demo">
              <div class="docs-label">Exports</div>
              <p class="spui-body-sm spui-text-body">All <code>Sp*</code> components, <code>SpToastHost</code>, <code>toast</code>, <code>toastStore</code> and generated TypeScript types.</p>
              ${code(`toast('Order created', { type: 'success' });          // auto-dismiss 3200 ms
toast('Connection lost', { type: 'danger', duration: 5000 });
toast('Draft kept', { type: 'neutral', duration: 0 }); // sticky`)}
              <div class="docs-label spui-mt-6">Live example</div>
              <a class="spui-btn spui-btn--secondary spui-btn--sm spui-btn--icon" href="../examples/svelte/dist/index.html">${icon('external-link', { size: 16 })}<span>Open Svelte demo</span></a>
            </div>
          </div></div>` )}

${docsSection('other', 'Any framework', 'Using the core directly', 'Frameworks without a dedicated binding can consume <code>@simple-portal-ui/core</code>: the stylesheet provides every visual state, and the vanilla runtime wires behaviour through <code>data-spui-*</code> attributes on plain DOM — which also works inside Web Components or server-rendered templates.', code(`import '@simple-portal-ui/core/css';
import { icons } from '@simple-portal-ui/core/icons';

const svg = '<svg class="spui-icon" width="24" height="24" viewBox="0 0 24 24">' + icons.bell + '</svg>';

// behaviour (dropdowns, modals, tabs, toasts) is opt-in via attributes:
// <button class="spui-btn spui-btn--md" data-spui-modal-open="#dialog">Open</button>`))}

${docsSection('g2-gsap', 'Showcase', 'Optional: AntV G2 + GSAP', 'The core charts stay dependency-free. When a project needs richer chart interactions or a dedicated animation engine, the <code>examples/g2-gsap</code> showcase demonstrates how to layer <strong>AntV G2 5</strong> and <strong>GSAP 3</strong> on top of the same design tokens and shell components — without changing how the rest of the library is consumed.', `
          <div class="docs-demo" style="padding:0;overflow:hidden"><img src="../assets/screenshots/g2-gsap.png" alt="AntV G2 charts animated with GSAP inside the Simple Portal UI shell" style="display:block;width:100%;height:auto"></div>
          <div class="docs-grid docs-grid--2 spui-mt-6">
            <div class="docs-demo">
              <div class="docs-label">AntV G2 5.4 — chart layer</div>
              <ul class="spui-body-sm spui-text-body" style="margin:0;padding-left:18px;line-height:1.9">
                <li>Declarative canvas charts: line with brush highlight and legend filtering, composed area + line, donut, horizontal funnel bars, columns</li>
                <li>Built-in tooltips, shared hover state and data-change transitions (<code>morphing</code>, <code>pathIn</code>, <code>scaleInX/Y</code>)</li>
                <li>Canvas rendering with <code>autoFit</code>, so charts resize with the card grid</li>
              </ul>
            </div>
            <div class="docs-demo">
              <div class="docs-label">GSAP 3.15 — motion layer</div>
              <ul class="spui-body-sm spui-text-body" style="margin:0;padding-left:18px;line-height:1.9">
                <li>Intro timeline: staggered stat cards and chart cards, with <code>clearProps</code> so layout stays clean</li>
                <li>Animated number counters that re-run when the period changes</li>
                <li><code>ScrollTrigger</code> reveals for below-the-fold sections, modal open / close timeline, toast transitions</li>
                <li>Full <code>prefers-reduced-motion</code> fallback: values are written immediately and no tweens run</li>
              </ul>
            </div>
          </div>
          ${code(`import { Chart } from '@antv/g2';
import gsap from 'gsap';

const chart = new Chart({ container, autoFit: true, height: 300 });
chart.line().data(points).encode('x', 'hour').encode('y', 'orders').encode('color', 'series')
  .animate('enter', { type: 'pathIn', duration: 900 })
  .interaction('tooltip', { shared: true });
chart.render();

gsap.fromTo('.spui-stat', { autoAlpha: 0, y: 24 },
  { autoAlpha: 1, y: 0, stagger: 0.08, clearProps: 'transform,opacity,visibility' });`)}
          <div class="docs-row spui-mt-6">
            <a class="spui-btn spui-btn--md spui-btn--icon" href="../examples/g2-gsap/dist/index.html">${icon('external-link', { size: 18 })}<span>Open the G2 + GSAP showcase</span></a>
            <span class="spui-tag">G2 5.4.9 · MIT</span>
            <span class="spui-tag">GSAP 3.15.1 · Standard no-charge license</span>
            <span class="spui-tag spui-tag--warning">+448 kB gzip vs zero-dependency chart runtime</span>
          </div>
          <p class="spui-body-sm spui-text-muted spui-mt-4">Bundle sizes from the production build of the showcase: JavaScript 447.5 kB gzip (G2 + GSAP) and CSS 16.4 kB gzip. The default kit keeps its chart runtime at roughly 4.7 kB gzip with no third-party code — choose per project.</p>`)}
`;
  return docsPage({ title: 'Framework Bindings', slug: 'frameworks', description: 'Vue 3, React and Svelte bindings for Simple Portal UI — shared tokens, typed components and interactive examples.', content });
}
