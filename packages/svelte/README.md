# @simple-portal-ui/svelte

Svelte 5 component bindings for **Simple Portal UI**, a clean admin portal design
system. Every component renders the shared `spui-*` markup and consumes the same
design tokens as the vanilla kit, so the visual output is identical across
frameworks.

- Svelte 5 runes (`$props`, `$state`, `$derived`, `$bindable`, `$effect`)
- Snippets for children, footers and card actions
- Fully typed props and events
- Accessible interaction logic: dropdown keyboard navigation, modal focus trap
  and scroll lock, tabs/accordion ARIA states, toast live region
- No dependency on the vanilla JavaScript runtime

## Installation

```bash
npm install @simple-portal-ui/svelte
```

`@simple-portal-ui/core` is installed automatically as a dependency. The shared
stylesheet is bundled into `@simple-portal-ui/svelte/style.css`.

## Quick start

```svelte
<script lang="ts">
  import { SpButton, SpInput, SpModal, SpToastHost, toast } from '@simple-portal-ui/svelte';
  import '@simple-portal-ui/svelte/style.css';

  let name = $state('');
  let open = $state(false);

  function save() {
    open = false;
    toast(`Saved ${name || 'record'}`, { type: 'success' });
  }
</script>

<SpInput label="Customer" placeholder="e.g. Jessica Smith" bind:value={name} hint="Required" />
<SpButton icon="plus" onclick={() => (open = true)}>New order</SpButton>

<SpModal bind:open title="Create order" subtitle="Fill in the details below." onclose={() => {}}>
  <p>Modal body content goes here.</p>
  {#snippet footer()}
    <SpButton variant="white" size="md" onclick={() => (open = false)}>Cancel</SpButton>
    <SpButton size="md" onclick={save}>Save</SpButton>
  {/snippet}
</SpModal>

<SpToastHost />
```

## Bindings and events

Svelte 5 callback props replace `createEventDispatcher`:

| Component | Two-way binding | Change callback |
| --- | --- | --- |
| `SpInput` | `bind:value` (`string`) | `oninput(value, event)`, `onchange(value, event)` |
| `SpSelect` | `bind:value` | `onchange(value)` |
| `SpCheckbox`, `SpSwitch` | `bind:checked` | `onchange(checked, event)` |
| `SpRadio` | `bind:checked` | `onchange(checked, event)` |
| `SpSegmented` | `bind:value` | `onchange(value)` |
| `SpTabs` | `bind:value` | `onchange(value)` |
| `SpAccordion` | `bind:value` (`number[]`) | `onchange(openIndexes)` |
| `SpModal` | `bind:open` | `onclose()` |
| `SpPagination` | `bind:page` | `onchange(page)` |
| `SpRating` | `bind:value` | `onchange(value)` |
| `SpTag` | — | `onclose()` |
| `SpAlert` | — | `ondismiss()` |
| `SpButton` | — | `onclick(event)` |

Every component accepts `class` (and `style` where a root element is rendered)
for layout-level customization.

## Components

| Component | Summary |
| --- | --- |
| `SpIcon` | Inline SVG from the shared icon map; brand glyphs use `spui-icon--solid` |
| `SpButton` | Variants, sizes, icon, icon-only, block, loading and disabled states |
| `SpInput` | Label, hint, error, success, leading icon, sizes, `bind:value` |
| `SpSelect` | Custom dropdown with outside-click and Escape handling, listbox roles and arrow-key navigation |
| `SpCheckbox` | Native checkbox with indeterminate support |
| `SpRadio` | Native radio inside the shared `.spui-radio` markup |
| `SpSwitch` | Toggle switch with `lg` / `md` / `sm` sizes |
| `SpSegmented` | Segmented control with roving focus |
| `SpTabs` | Tabs and pill tabs with roving focus and keyboard navigation |
| `SpAccordion` | Single or multi-open accordion with animated grid panels |
| `SpModal` | Portal to `body`, overlay click, Escape, focus trap, focus restore, body scroll lock |
| `SpPagination` | Prev/next, active page, ellipsis collapsing beyond seven pages |
| `SpRating` | Interactive or read-only stars with half-value support |
| `SpProgress` | Linear progress bar with semantic tones |
| `SpRing` | Circular progress ring driven by CSS custom properties |
| `SpBadge` | Tones, solid, dot indicator and sizes |
| `SpTag` | Tones, sizes and optional close button |
| `SpAvatar` | Initials derived from the name, tone palette, sizes 24–120 and icon fallback |
| `SpCard` | Flat, bordered, bordered-shadow and padding variants with header and actions snippets |
| `SpAlert` | Five tones, light variant and dismissible state |
| `SpToastHost` | Renders the `toast()` queue as a `.spui-toast-stack` |

## Toast

```ts
import { toast } from '@simple-portal-ui/svelte';

toast('Order created', { type: 'success' });                 // default type, 3200 ms
toast('Connection lost', { type: 'danger', duration: 5000 });
toast('Draft kept for later', { type: 'neutral', duration: 0 }); // stays until dismissed
```

`toast(message, { type, duration, icon })` returns the toast id. Types are
`success`, `warning`, `danger` and `neutral`. Toasts animate out with
`is-leaving` for 180 ms before removal. Render `<SpToastHost />` once near the
root of the application. `toastStore.dismiss(id)` and `toastStore.clear()` are
exported for programmatic control.

## Theming

The components rely entirely on the CSS custom properties defined by
`@simple-portal-ui/core`. Override tokens on `:root` (or on any subtree) and set
`data-spui-theme="dark"` on the `<html>` element to switch to the dark palette:

```html
<html data-spui-theme="dark">
```

## TypeScript

Types are shipped in `dist/index.d.ts` and re-exported from the package root
(`SpButtonProps`, `SpModalProps`, `ToastOptions`, `AccordionItem`, and so on).
All public props interfaces live in `src/types.ts`.

## Scripts

```bash
npm run build -w @simple-portal-ui/svelte      # vite build + declaration emit
npm run typecheck -w @simple-portal-ui/svelte  # tsc --noEmit
```

## License

MIT
