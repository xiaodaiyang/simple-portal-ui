# @simple-portal-ui/vue

Vue 3 bindings for **Simple Portal UI**. The package ships typed `<script setup>` single-file components that render the shared `spui-*` markup, so a Vue application and the vanilla kit produce the same visual output from the same design tokens.

- Vue 3.4+ with `defineModel` powered two-way binding
- Full TypeScript declarations
- Accessible markup: labelled controls, `aria-expanded`, `role="dialog"`, focus handling and Escape support
- One stylesheet, generated from `@simple-portal-ui/core/css` (`dist/style.css`)
- No dependency on the vanilla runtime

## Installation

```bash
npm install @simple-portal-ui/vue vue
```

## Quick start

Register every component globally and import the stylesheet:

```ts
import { createApp } from 'vue';
import { SpuiPlugin } from '@simple-portal-ui/vue';
import '@simple-portal-ui/vue/style.css';
import App from './App.vue';

createApp(App).use(SpuiPlugin).mount('#app');
```

Or import components individually and use the toast provider explicitly:

```vue
<script setup lang="ts">
import { ref } from 'vue';
import {
  SpButton,
  SpInput,
  SpModal,
  SpToastProvider,
  useToast
} from '@simple-portal-ui/vue';

const name = ref('');
const saving = ref(false);
const open = ref(false);
const { toast } = useToast();

function save(): void {
  if (!name.value.trim()) {
    toast('Customer name is required', { type: 'danger' });
    return;
  }
  saving.value = true;
  open.value = false;
  saving.value = false;
  toast('Order saved', { type: 'success' });
}
</script>

<template>
  <SpToastProvider>
    <SpInput v-model="name" label="Customer" placeholder="Full name" hint="Required" />
    <SpButton :loading="saving" @click="open = true">New order</SpButton>

    <SpModal v-model:open="open" title="New order" @close="toast('Discarded')">
      <p>Confirm the details before saving.</p>
      <template #footer>
        <SpButton variant="white" @click="open = false">Cancel</SpButton>
        <SpButton @click="save">Save</SpButton>
      </template>
    </SpModal>
  </SpToastProvider>
</template>
```

## Components

Every component accepts `class` and `style` passthrough attributes on its root element.

| Component | Model | Notable props |
| --- | --- | --- |
| `SpIcon` | - | `name`, `size` |
| `SpButton` | - | `variant`, `size`, `icon`, `iconOnly`, `block`, `loading`, `disabled`, `type`; emits `click` |
| `SpInput` | `v-model` | `label`, `size`, `type`, `placeholder`, `hint`, `error`, `success`, `icon`, `disabled`, `readonly`, `name`, `id`, `ariaLabel` |
| `SpSelect` | `v-model` | `options`, `placeholder`, `icon`, `size`, `label`, `disabled`, `id`, `ariaLabel`; emits `change` |
| `SpCheckbox` | `v-model` | `label`, `disabled`, `indeterminate`, `ariaLabel`; emits `change` |
| `SpRadio` | `v-model` | `label`, `name`, `value`, `disabled`, `ariaLabel`; emits `change` |
| `SpSwitch` | `v-model` | `label`, `size`, `disabled`, `ariaLabel`; emits `change` |
| `SpSegmented` | `v-model` | `items`, `size`; emits `change` |
| `SpTabs` | `v-model` | `items`, `pills`; emits `change` |
| `SpAccordion` | `v-model` (optional) | `items`, `single`; emits `change` |
| `SpModal` | `v-model:open` | `title`, `size`; emits `close`; slots `header`, `default`, `footer` |
| `SpPagination` | `v-model:page` | `pageCount`; emits `change` |
| `SpRating` | `v-model` | `value`, `max`, `readonly`; emits `change` |
| `SpProgress` | - | `value`, `tone`, `size` |
| `SpRing` | - | `value`, `size`, `tone`, `label` |
| `SpBadge` | - | `tone`, `solid`, `dot`, `size` |
| `SpTag` | - | `tone`, `size`, `closable`; emits `close` |
| `SpAvatar` | - | `name`, `tone`, `size`, `icon` |
| `SpCard` | - | `title`, `subtitle`, `flat`, `bordered`, `borderedShadow`, `pad`; slots `header`, `actions`, `default` |
| `SpAlert` | - | `tone`, `light`, `dismissible`; emits `dismiss` |
| `SpToastProvider` | - | Renders the toast stack and provides `useToast()` to its subtree |

## Toast

`useToast()` returns `{ toast(message, options) }`. Options are `type` (`success`, `warning`, `danger`, `neutral`), `duration` in milliseconds (default `3200`, use `0` to keep the toast until dismissed) and `icon`.

```ts
const { toast } = useToast();
toast('Order exported', { type: 'success' });
toast('3 orders deleted', { type: 'neutral', icon: 'trash', duration: 4200 });
```

Mount `SpToastProvider` once near the root of the application. When the plugin is installed without a provider, `SpuiPlugin` appends a fallback toast host to `document.body` (client only); pass `{ toastHost: false }` to `app.use(SpuiPlugin, { toastHost: false })` to opt out and always use the provider.

## Theming

All visuals come from CSS custom properties defined in `style.css` (`--spui-primary-100`, `--spui-bg-surface`, `--spui-radius-*`, `--spui-shadow-*`, and so on). Override any token on `:root` to rebrand the library. The built-in dark palette is enabled by setting `data-spui-theme="dark"` on the `<html>` element.

## Exports

- Components: `SpIcon`, `SpButton`, `SpInput`, `SpSelect`, `SpCheckbox`, `SpRadio`, `SpSwitch`, `SpSegmented`, `SpTabs`, `SpAccordion`, `SpModal`, `SpPagination`, `SpRating`, `SpProgress`, `SpRing`, `SpBadge`, `SpTag`, `SpAvatar`, `SpCard`, `SpAlert`, `SpToastProvider`
- Toast API: `useToast`, `createToastStore`, `TOAST_INJECTION_KEY`
- Plugin: `SpuiPlugin` (named and default export)
- Types: `SpButtonVariant`, `SpSize`, `SpTone`, `SpProgressTone`, `SpAvatarTone`, `SpAvatarSize`, `SpSelectOption`, `SpSegmentedItem`, `SpTabItem`, `SpAccordionItem`, `SpToastType`, `SpToastOptions`, `SpToastApi`, `SpToastEntry`, `SpNormalizedOption`

## Scripts

```bash
npm run typecheck -w @simple-portal-ui/vue
npm run build -w @simple-portal-ui/vue
```

The build emits `dist/index.js` (ES modules), `dist/style.css` and `dist/index.d.ts` (plus per-component declarations).

## License

MIT
