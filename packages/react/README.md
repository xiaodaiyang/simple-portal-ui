# @simple-portal-ui/react

React 18/19 component bindings for **Simple Portal UI**. Every component renders the shared
`spui-*` markup and is driven by the same CSS design tokens as the vanilla kit, Vue and Svelte
bindings, so the visual output stays identical across frameworks.

- Typed with strict TypeScript, declarations shipped in `dist/index.d.ts`
- Controlled React APIs (`value` + `onChange`) with no dependency on the vanilla runtime
- Accessible by default: labels, `aria-*` state, roles, focus handling and keyboard support
- SSR-safe imports; portals are only created when `document` is available

## Installation

```bash
npm install @simple-portal-ui/react @simple-portal-ui/core
```

`react` and `react-dom` (18 or newer) are peer dependencies.

## Usage

Import the stylesheet once at your application entry, then wrap the app in `ToastProvider` if
you want to use toasts.

```tsx
import '@simple-portal-ui/react/style.css';
import { SpButton, SpInput, SpModal, ToastProvider, useToast } from '@simple-portal-ui/react';
import { useState } from 'react';

function ProfileForm() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [open, setOpen] = useState(false);

  return (
    <>
      <SpInput
        label="Display name"
        placeholder="Jane Cooper"
        value={name}
        onChange={(event) => setName(event.target.value)}
        hint="Shown on your public profile."
        error={name.trim() === '' ? 'A display name is required.' : false}
      />
      <SpButton icon="save" onClick={() => setOpen(true)}>
        Save profile
      </SpButton>

      <SpModal
        open={open}
        title="Confirm changes"
        onClose={() => setOpen(false)}
        footer={
          <>
            <SpButton variant="ghost" size="md" onClick={() => setOpen(false)}>
              Cancel
            </SpButton>
            <SpButton
              size="md"
              onClick={() => {
                setOpen(false);
                toast('Profile updated.', { type: 'success' });
              }}
            >
              Save changes
            </SpButton>
          </>
        }
      >
        Your display name will be updated to <strong>{name}</strong>.
      </SpModal>
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <ProfileForm />
    </ToastProvider>
  );
}
```

### Select and toast

```tsx
import { SpSelect, useToast } from '@simple-portal-ui/react';

const { toast } = useToast();

<SpSelect
  label="Status"
  placeholder="Choose a status"
  options={['Paid', 'Pending', 'Shipped', 'Failed']}
  value={status}
  onChange={(next) => {
    setStatus(next);
    toast(`Status changed to ${next}.`, { type: 'neutral' });
  }}
/>;
```

### Form controls and overlays

```tsx
import { SpCheckbox, SpSwitch, SpRadio, SpAccordion, SpPagination, SpRating } from '@simple-portal-ui/react';

<SpCheckbox label="Send receipt" checked={receipt} onChange={setReceipt} />
<SpSwitch label="Enable notifications" checked={enabled} onChange={setEnabled} />
<SpRadio name="plan" value="pro" label="Pro" checked={plan === 'pro'} onChange={() => setPlan('pro')} />
<SpAccordion items={faq} single />
<SpPagination page={page} pageCount={12} onChange={setPage} />
<SpRating value={rating} onChange={setRating} />
```

## Components

| Component | Purpose |
| --- | --- |
| `SpIcon` | Inline SVG from the shared icon map, with brand glyph fallback |
| `SpButton` | Variants, sizes, icons, icon-only, block, loading and disabled states |
| `SpInput` | Labelled text input with hint, error, success and leading icon states |
| `SpSelect` | Custom listbox dropdown with outside-click, Escape and keyboard navigation |
| `SpCheckbox` | Native checkbox with indeterminate support |
| `SpRadio` | Native radio button with shared `name` groups |
| `SpSwitch` | Toggle switch in three sizes |
| `SpSegmented` | Segmented control with arrow-key navigation |
| `SpTabs` | Underline or pill tabs with roving tabindex |
| `SpAccordion` | Single or multiple expandable panels |
| `SpModal` | Portal-rendered dialog with overlay, Escape, focus trap and scroll lock |
| `SpPagination` | Page buttons with ellipsis collapsing for long ranges |
| `SpRating` | Interactive or read-only star rating, including half stars |
| `SpProgress` | Linear progress indicator with tones and sizes |
| `SpRing` | Circular progress ring rendered with CSS custom properties |
| `SpBadge` | Status badge with tones, solid and dot styles |
| `SpTag` | Tag with optional remove button |
| `SpAvatar` | Initials or icon avatar with tone palette and fixed sizes |
| `SpCard` | Surface card with modifiers and optional title/header |
| `SpAlert` | Dismissible alert banner in five tones |
| `ToastProvider`, `useToast` | Toast stack with auto-dismiss and manual close |

## Theming

All colours, radii, shadows and spacing are CSS custom properties defined by
`@simple-portal-ui/core`. Toggle the dark palette by setting `data-spui-theme="dark"` on the
`<html>` element, or override individual tokens on `:root`:

```css
:root {
  --spui-color-primary: #1e5eff;
  --spui-radius-md: 6px;
}

[data-spui-theme="dark"] {
  --spui-bg-body: #0d1020;
}
```

## License

MIT
