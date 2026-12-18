# Simple Portal UI — Framework bindings specification

This document is the single source of truth for the Vue 3, React and Svelte bindings.
Every binding wraps **the same CSS and design tokens** (`packages/core/dist/simple-portal-ui.css`)
and ships an **interactive example application** under `examples/<framework>`.

Positioning: *one design system, four ways to use it* — vanilla HTML/CSS/JS (repository root),
`@simple-portal-ui/react`, `@simple-portal-ui/vue` and `@simple-portal-ui/svelte`.
All bindings share the same class names (`spui-*`), tokens and visual output.

---

## 1. Workspace layout

```text
packages/
  core/        @simple-portal-ui/core   (generated — DO NOT edit by hand)
  react/       @simple-portal-ui/react  React 18/19 + TypeScript
  vue/         @simple-portal-ui/vue    Vue 3.4+ + TypeScript SFCs
  svelte/      @simple-portal-ui/svelte Svelte 5 + TypeScript
examples/
  react/       private Vite app using @simple-portal-ui/react   → builds to examples/react/dist
  vue/         private Vite app using @simple-portal-ui/vue     → builds to examples/vue/dist
  svelte/      private Vite app using @simple-portal-ui/svelte  → builds to examples/svelte/dist
```

Dependencies are already installed at the repository root (npm workspaces). **Do not run
`npm install`** and do not add dependencies. Run only builds inside your own package/example:

```bash
npm run build -w @simple-portal-ui/<framework>
npm run build -w @simple-portal-ui/example-<framework>
```

Root `node_modules` contains: vite 8, typescript 5.9, vue 3.5, @vitejs/plugin-vue,
react 19, react-dom 19, @types/react, @types/react-dom, @vitejs/plugin-react, svelte 5,
@sveltejs/vite-plugin-svelte, vue-tsc.

Only create/edit files inside your assigned `packages/<framework>/` and `examples/<framework>/`
directories. Never edit root `package.json`, `README.md`, `tools/`, `docs/`, `pages/`, `dist/`
or `packages/core/`.

---

## 2. Shared core package (already built)

Import from `@simple-portal-ui/core` (resolved through the npm workspace symlink):

| Specifier | Content |
| --- | --- |
| `@simple-portal-ui/core/css` | full stylesheet (`simple-portal-ui.css`) |
| `@simple-portal-ui/core/icons` | ESM named exports: `icons` (`Record<string, string>` of inner SVG markup), `illustrations`, `iconCategories` |

Each binding must:

1. Import `@simple-portal-ui/core/css` from its library entry (`src/index.ts`) so the Vite
   library build emits a single `dist/style.css`.
2. Provide an `SpIcon` component that renders an inline `<svg class="spui-icon ...">` from the
   `icons` map (24×24 viewBox, `aria-hidden="true"`, `stroke: currentColor` handled by CSS).
   Brand glyphs (`google`, `facebook`, `apple`, `paypal`, `github`, `twitter`, `linkedin`,
   `instagram`, `youtube`) also get the `spui-icon--solid` class. Unknown names fall back to `icons.dot`.
3. Not depend on the vanilla runtime (`dist/js/simple-portal-ui.js`). Interaction logic
   (dropdown, modal, tabs, toast…) is implemented idiomatically in each framework using the
   existing CSS classes, so the packages work in SSR and bundlers without side effects.

Available CSS building blocks (see `src/css/*.css` and `docs/components.html` for markup):
`.spui-btn`, `.spui-btn--{primary|secondary|white|destructive|destructive-secondary|ghost|link}`,
`.spui-btn--{md|sm}`, `.spui-btn--icon`, `.spui-btn--icon-only`, `.spui-btn--block`,
`.spui-field`, `.spui-field__label`, `.spui-field__hint`, `.spui-field__error`, `.spui-input-wrap`,
`.spui-input`, `.spui-input--{lg|sm}`, `.spui-input-icon`, `.spui-input-action`,
`.spui-dropdown`, `.spui-dropdown__toggle`, `.spui-dropdown__value`, `.spui-dropdown__menu`,
`.spui-dropdown__item`, `.spui-check`, `.spui-check__box`, `.spui-radio`, `.spui-radio__dot`,
`.spui-switch`, `.spui-switch__track`, `.spui-selector`, `.spui-segmented`, `.spui-segmented__item`,
`.spui-card`, `.spui-card--flat|--bordered|--bordered-shadow|--pad-sm|--pad-lg`, `.spui-badge`,
`.spui-badge--{success|warning|danger|neutral}`, `.spui-badge--{solid|dot|md}`, `.spui-tag`,
`.spui-avatar`, `.spui-alert`, `.spui-toast`, `.spui-toast-stack`, `.spui-tabs`, `.spui-tab`,
`.spui-tabs--pills`, `.spui-modal`, `.spui-modal__overlay`, `.spui-modal__dialog`,
`.spui-modal__header`, `.spui-modal__title`, `.spui-modal__close`, `.spui-modal__body`,
`.spui-modal__footer`, `.spui-pagination`, `.spui-page-btn`, `.spui-accordion`,
`.spui-accordion__item`, `.spui-accordion__trigger`, `.spui-accordion__panel`,
`.spui-accordion__content`, `.spui-rating`, `.spui-rating__star`, `.spui-progress`,
`.spui-progress__bar`, `.spui-ring`, `.spui-loader`, `.spui-table`, `.spui-table--solid`,
`.spui-table--hover`, `.spui-empty`, `.spui-stat-strip`, `.spui-stat`.

Always read `src/css/05-forms.css`, `06-navigation.css`, `07-feedback.css`, `08-data.css`
when unsure about exact DOM structure expected by a class (for example `.spui-check` requires
`input + .spui-check__box`; `.spui-switch` requires `input + .spui-switch__track`;
`.spui-selector:has(input:checked)`; `.spui-ring` needs `data-spui-ring-label` attribute).

---

## 3. Component API (identical names & props across frameworks)

Prefix every component with `Sp`. Naming of props is camelCase in all three frameworks.
Each component accepts an optional class/style passthrough (`className` in React, `class` in
Vue/Svelte) and renders the matching `spui-*` markup.

| Component | Props | Events / v-model | Notes |
| --- | --- | --- | --- |
| `SpIcon` | `name: string`, `size?: number (24)`, `class?` | — | inline SVG from `@simple-portal-ui/core/icons` |
| `SpButton` | `variant?: 'primary'\|'secondary'\|'white'\|'destructive'\|'destructive-secondary'\|'ghost'\|'link'` (primary), `size?: 'lg'\|'md'\|'sm'` (lg), `icon?: string`, `iconOnly?: boolean`, `block?: boolean`, `loading?: boolean`, `disabled?: boolean`, `type?: 'button'\|'submit'` (button) | click | `loading` shows `SpIcon name="loader"` and disables the button; label via slot/children |
| `SpInput` | `label?: string`, `size?: 'lg'\|'md'\|'sm'`, `type?: string` (text), `placeholder?`, `hint?`, `error?: string \| boolean`, `success?: boolean`, `icon?: string`, `disabled?`, `readonly?`, `name?`, `id?` | Vue `v-model` / React `value` + `onChange(e)` / Svelte `bind:value` | error string renders `.spui-field__error`; `aria-invalid` in error state, `aria-describedby` for hint/error |
| `SpSelect` | `options: Array<string \| { label: string; value: string }>`, `placeholder?`, `icon?: string`, `size?`, `label?`, `disabled?`, `id?` | `modelValue/value`, `update:modelValue` / `onChange(value)` / `onchange` | custom `.spui-dropdown`; toggle on click, close on outside click & Escape, keyboard Enter/Space/Arrow keys optional, `aria-expanded`, `role="listbox"`/`option`, selected item `.is-selected`, placeholder gets `.is-placeholder` |
| `SpCheckbox` | `label?`, `disabled?`, `indeterminate?: boolean` | Vue `v-model` / React `checked` + `onChange(checked)` / Svelte `bind:checked` | must set DOM `indeterminate` on the input |
| `SpRadio` | `label?`, `name?`, `value: string`, `disabled?` | same as checkbox | native radio inside `.spui-radio` |
| `SpSwitch` | `label?`, `size?: 'lg'\|'md'\|'sm'`, `disabled?` | same as checkbox | `.spui-switch` markup |
| `SpSegmented` | `items: Array<{ label: string; value: string }>` (or string[]), `size?: 'lg'\|'md'\|'sm'` | Vue `v-model`, React `value`+`onChange(value)`, Svelte `bind:value` | `.spui-segmented`, active item `.is-active` + `aria-selected` |
| `SpTabs` | `items: Array<{ label: string; value: string; icon?: string }>`, `pills?: boolean` | active value (v-model / value+onChange / bind:value) | `role="tablist"`, tabs `role="tab"`, active `.is-active`, `aria-selected`; panels are provided by the consumer (example app renders panel content from active value) |
| `SpAccordion` | `items: Array<{ title: string; content: string }>`, `single?: boolean`, `modelValue?: number[] \| number` (optional) | `update:modelValue` / `onChange(openIndexes)` | `.spui-accordion`, `.spui-accordion__item.is-open`, trigger `aria-expanded`, panel grid animation is CSS |
| `SpModal` | `open: boolean`, `title?: string`, `size?: number \| string` (dialog max-width) | Vue `v-model:open` / React `onClose` / Svelte `bind:open` + `onclose` | teleport/portal to body recommended (React `createPortal`, Vue `<Teleport>`, Svelte use `<svelte:body>` or conditional in place); overlay click, close button, Escape close; lock body scroll (`spui-modal-open` class) while open; close button `aria-label="Close"`; `role="dialog" aria-modal="true"` |
| `SpPagination` | `page: number` (1-based), `pageCount: number` | change events | `.spui-pagination` with prev/next buttons (disabled at bounds) and `.spui-page-btn.is-active` + `aria-current="page"`; collapse long ranges with an ellipsis `.spui-page-btn--ellipsis` beyond 7 pages |
| `SpRating` | `value: number`, `max?: number` (5), `readonly?` | Vue `v-model` / React `value`+`onChange` / Svelte `bind:value` | interactive stars (`button.spui-rating__star`, `.is-full`, `.is-half` for half values) |
| `SpProgress` | `value: number` (0–100), `tone?: 'primary'\|'success'\|'warning'\|'danger'\|'grey'`, `size?: 'md'\|'sm'` | — | `.spui-progress`, inner `.spui-progress__bar` with `style="--spui-value: N%"` |
| `SpRing` | `value: number` (0–100), `size?: number (112)`, `tone?: 'primary'\|'success'\|'danger'\|'warning'\|'grey'`, `label?: string` | — | `.spui-ring` with `data-spui-ring-label` and CSS vars `--spui-ring-value`, `--spui-ring-size` |
| `SpBadge` | `tone?: 'primary'\|'success'\|'warning'\|'danger'\|'neutral'`, `solid?: boolean`, `dot?: boolean`, `size?: 'md'\|'sm'` | — | label via slot/children |
| `SpTag` | `tone?: …`, `size?: 'lg'\|'md'\|'sm'`, `closable?: boolean` | close | close button `.spui-tag__close` with `aria-label` |
| `SpAvatar` | `name?: string` (initials are derived from the first letters of words, max 2), `tone?: 'blue'\|'grey'\|'green'\|'red'\|'yellow'\|'purple'\|'cyan'`, `size?: 24\|36\|48\|72\|96\|120`, `icon?: string` | — | `.spui-avatar spui-avatar--<size> spui-avatar--<tone>` with inline CSS vars (see `tools/lib.mjs` `avatar()` for the tone palette) |
| `SpCard` | `title?: string`, `subtitle?: string`, `flat?`, `bordered?`, `borderedShadow?`, `pad?: 'sm'\|'md'\|'lg'` | — | `.spui-card` + modifier classes; header slot/prop optional |
| `SpAlert` | `tone?: 'primary'\|'success'\|'warning'\|'danger'\|'neutral'`, `light?: boolean`, `dismissible?: boolean` | dismiss | `.spui-alert` markup; close button `data` not needed — handled by framework state |

Avatar tone palette (`--spui-avatar-bg`, `--spui-avatar-fg`):
blue `#ecf2ff`/`#1e5eff`, grey `#e6e9f4`/`#5a607f`, green `#daf9ec`/`#06a561`,
red `#fde7ea`/`#f0142f`, yellow `#fff9e1`/`#f99600`, purple `#f0e9ff`/`#7b4dff`,
cyan `#e0f8ff`/`#0aa5d8`.

### Toast API (same visual output: `.spui-toast-stack` + `.spui-toast`)

- **React**: `<ToastProvider>` (wrap the app) + `useToast()` → `{ toast(message, { type?: 'success'\|'warning'\|'danger'\|'neutral', duration?: number }) }`. Provider renders a `.spui-toast-stack` via portal (or fixed div) and manages timers.
- **Vue**: `<SpToastProvider>` wrapping the app (or `app.use(Spui)` plugin that installs components + provider) + `useToast()` composable returning `{ toast(message, options) }`; provider renders `.spui-toast-stack`.
- **Svelte**: `toast(message, options)` function exported from the package plus `<SpToastHost />` component rendered once in the app; internals use Svelte 5 runes (`$state`) in a `.svelte.ts` module or writable store.

Toast markup: `.spui-toast spui-toast--light spui-toast--<type>` with `.spui-toast__icon` (SpIcon), `.spui-toast__text`, `.spui-toast__close`; auto-dismiss after `duration` (default 3200 ms) with `.is-leaving` 180 ms before removal. `role="status"`.

### Exports

Each package's `src/index.ts` must export every component, its props/types and the toast API above.
Also export `SpuiPlugin` (Vue only): `{ install(app) { … registers all components globally … } }`.

---

## 4. Package build requirements

Each framework package needs:

- `vite.config.ts` using Vite **library mode**, `formats: ['es']`, `fileName: 'index'`, entry `src/index.ts`,
  `rollupOptions.external` = framework runtime + `react-dom` + `react/jsx-runtime` + `@simple-portal-ui/core` (as appropriate);
  `build.outDir: 'dist'`, `emptyOutDir: true`, `cssCodeSplit: false` so CSS is emitted as `dist/style.css`.
- `tsconfig.json` (strict mode, `"moduleResolution": "bundler"`, `"jsx": "react-jsx"` for React, `"types"` as needed).
- `tsconfig.build.json` for declaration output (`declaration: true`, `emitDeclarationOnly: true`, `outDir: "dist"`, `rootDir: "src"`, exclude tests/config) so that `dist/index.d.ts` exists after build.
  - React: the `build` script already runs `tsc -p tsconfig.build.json` after Vite.
  - Vue: the `build` script already runs `vue-tsc -p tsconfig.build.json` after Vite. Verify it actually emits `dist/index.d.ts` (adjust `tsconfig.build.json` if vue-tsc emits under another path, or configure `declarationDir`).
  - Svelte: the `build` script runs Vite only. Provide `dist/index.d.ts` by either generating it with `tsc`/`svelte-check` or writing a hand-maintained `src/index.d.ts` copied to `dist/index.d.ts` by a tiny `scripts/` step or by placing declarations in `dist/index.d.ts` as part of the build command (`"build": "vite build && node scripts/emit-types.mjs"` is acceptable — keep `dist/index.d.ts` committed).
- Final `dist/` committed: `index.js` (ESM), `style.css`, `index.d.ts` (+ split chunk files if any) — must work when imported from another package/example via workspace name.
- `README.md` inside the package: concise install + usage (code sample for button, input, modal, toast), component table, theming note. **No emoji.** English is fine (library docs), professional tone.

### Vue specifics

- Components as `<script setup lang="ts">` SFCs in `src/components/`.
- Inputs use `defineModel` (or `modelValue` + `update:modelValue`) so `v-model` works for `SpInput`, `SpCheckbox`, `SpRadio`, `SpSwitch`, `SpSelect`, `SpSegmented`, `SpTabs`, `SpRating`. `SpModal` uses `defineModel<boolean>('open')` so `v-model:open` works.
- Import CSS in `src/index.ts`: `import '@simple-portal-ui/core/css'`.

### React specifics

- `"use client"` is not needed. Use function components + hooks. `SpInput` follows the native controlled pattern (`value`, `onChange(e)`); `SpCheckbox`/`SpSwitch`/`SpRadio` use `checked` + `onChange(checked: boolean)`; `SpSelect` uses `value` + `onChange(value)`. All emit `className` pass-through.
- `SpModal` and `ToastProvider` should use `createPortal` to `document.body` when `typeof document !== 'undefined'`.

### Svelte specifics

- Svelte 5 runes (`$props`, `$state`, `$derived`, `$bindable`, `$effect`), snippets for children (`{@render children?.()}`). `class` prop pass-through (`let { class: className = '', ... } = $props()`).
- Toast state lives in `src/lib/toast.svelte.ts` using `$state` runes; `SpToastHost.svelte` renders the stack; `toast()` is exported.
- `vite.config.ts` uses `svelte()` from `@sveltejs/vite-plugin-svelte`; add `svelte.config.js` with `vitePreprocess()` if needed for TS in markup (Svelte 5 supports TS natively in `<script lang="ts">`; `vitePreprocess` optional).
- For the example app (`examples/svelte`), the same plugin config is required.

---

## 5. Example applications (`examples/<framework>`)

Each example is a private Vite app that **visually matches the vanilla kit** (shared CSS from the
binding's `style.css`) and proves the components are truly interactive.

Required files: `index.html`, `vite.config.ts` (`base: './'` so the build works from any sub-path on
GitHub Pages), `tsconfig.json` (optional for Svelte), `src/main.*`, `src/App.*` (+ components as needed).
The build output `dist/` is committed and later linked from the docs site.

### Example page: "Orders workspace" (single route, no router)

Layout: a simplified app shell using plain `spui-*` markup (top bar with product name, search is in
toolbar; a left sidebar with 3–4 anchor links to sections) + main content. Keep it light: reuse the
existing CSS classes (`.spui-topbar`, `.spui-shell`, `.spui-sidebar`, `.spui-main`, `.spui-page-header`…)
or a compact equivalent. The primary content is a working data workspace:

1. **Header**: title "Orders" + actions: `SpButton` "Export" (fires a toast) and `SpButton` "New Order"
   (opens the create modal). A theme toggle button (`SpButton variant="white" icon="moon"`) that
   toggles `data-spui-theme="dark"` on `document.documentElement`.
2. **Stat cards** (4 × `SpCard` in `.spui-stat-strip` or grid): Total Revenue, Orders, Paid, Pending —
   computed reactively from the **current filtered list**.
3. **Toolbar**: `SpInput` search (filters by customer / product / order id, case-insensitive),
   `SpSelect` status filter (All Status / Paid / Pending / Shipped / Failed), `SpSelect` sort
   (Newest / Amount high→low / Amount low→high), checkbox "Select all" via `SpCheckbox` + bulk
   "Delete selected" button (disabled when none selected, confirm modal before deleting).
4. **Tabs** (`SpTabs`): All / Paid / Pending / Shipped / Failed — combined with the status select
   (tab resets the select to "All Status" and vice versa, keep it simple and consistent).
5. **Table** (`.spui-card` + `.spui-table-wrap` + `.spui-table.spui-table--hover`): columns
   Checkbox, Order, Customer (`SpAvatar` + name), Product (`SpTag` or plain), Date, Amount, Status
   (`SpBadge` tone by status: Paid→success, Pending→neutral/warning, Shipped→primary, Failed→danger),
   Actions (Edit → opens modal prefilled; Delete → confirm modal). Showing empty state
   (`.spui-empty` with `SpIcon`/text) when filters match nothing.
6. **Pagination** (`SpPagination`): page size 5, works with the filtered + sorted list; changing any
   filter/search resets to page 1.
7. **Create / Edit modal** (`SpModal`): fields with `SpInput` (Customer, Product, Amount),
   `SpSelect` (Status), `SpCheckbox` or `SpSwitch` (e.g. "Mark as paid" / "Send receipt"), buttons
   Cancel + Save. Saving validates required fields (show `error` on the inputs and do not close when
   invalid), adds or updates the order, closes the modal and fires a success toast.
8. **Delete confirm modal** (`SpModal`): destructive confirm; on confirm removes the order and fires a toast.
9. **Toast** on every mutation (created, updated, deleted, exported, bulk deleted).

### Example page: "Component gallery" (second section or second page)

Render a compact gallery demonstrating every remaining exported component is live and interactive:
buttons (variants/sizes/loading state), inputs (default/error/success/hint/icon), select, checkbox,
radio group (`SpRadio` with shared `name`), switches, segmented control (with a value readout),
rating (clickable `SpRating`), progress + ring (driven by a slider-like `SpInput type="range"` or fixed values), tags (closable), alert (dismissible), accordion, card variants, avatars, badges, pagination (its own state).
It is acceptable to implement this as a second "page" toggled by the sidebar (state-based view switch).

### Visual quality requirements

- Use the shared CSS classes; do not write large custom style blocks. Small `App`-level layout styles
  (e.g. `<style>` for grid/table alignment) are fine. Keep the look consistent with `pages/orders.html`
  and `pages/dashboard.html` of the vanilla kit: `#f5f6fa` page background, white cards with
  `border-radius: 10px`, `box-shadow: var(--spui-shadow-card)`.
- Responsive down to ~700px (toolbar wraps; table scrolls horizontally inside `.spui-table-wrap`).
- No console errors or warnings in production build.
- No emoji anywhere in UI copy or README files.

### Verification before reporting

1. `npm run build -w @simple-portal-ui/<framework>` succeeds and `dist/index.js`, `dist/style.css`,
   `dist/index.d.ts` exist.
2. `npm run typecheck -w @simple-portal-ui/<framework>` succeeds (React, Vue; Svelte optional if svelte-check is configured).
3. `npm run build -w @simple-portal-ui/example-<framework>` succeeds and `dist/index.html` exists.
4. Sanity check the built example output (e.g. grep that the bundle includes `spui-btn` and the toast markup).

Report back: files created, build output summary (sizes), any deviations from this spec, and known limitations.
