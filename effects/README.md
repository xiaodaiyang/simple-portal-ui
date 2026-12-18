# Lucian UX/UI Prompt — vendored effects

This folder contains the 480 interactive UI effects from
[Seokwoooo/lucian-uxui-prompt](https://github.com/Seokwoooo/lucian-uxui-prompt) (MIT License, © 2026 Seokwoooo),
vendored into Simple Portal UI and bridged onto our design tokens.

| Path | Purpose |
| --- | --- |
| `elements/NNN-slug.html` | Self-contained effect: scoped `.uNNN` CSS + markup + IIFE script. English-localised, upstream credit header kept intact. |
| `manifest.json` | Generated index: id, title, summary, hint, category, tags, shape, fluid flag, collection (`set`), ordering ranks. |
| `spui-bridge.css` | Maps the upstream `--ux-*` variables onto Simple Portal UI tokens (`--spui-*`) and re-exports the `.ux` base rules. |
| `LICENSE` | Upstream MIT license (© 2026 Seokwoooo). |

## How it is integrated

- **Tokens:** `spui-bridge.css` re-maps `--ux-page`, `--ux-surface`, `--ux-ink`, `--ux-accent`, `--ux-mint`, `--ux-warn`, `--ux-danger`, glass and shadow variables to Simple Portal UI values, so the effects use our palette and typography instead of the upstream cream/purple theme.
- **Theming:** the core theme toggle sets both `data-spui-theme` and `data-theme` on `<html>`, so the bridge colors and the element-internal dark palettes switch together.
- **Isolation:** each effect is rendered inside a same-origin `<iframe srcdoc>` by `examples/effects-lab`, which keeps fixed-position layers, document-level listeners and scoped CSS from leaking between effects.
- **Re-sync:** `node tools/effects/sync-upstream.mjs` (optionally `--from <local clone>`) pulls the latest English elements and manifest from upstream.

## Credit

Code in `elements/` is copied from Lucian UX/UI Prompt under the MIT License. Each file begins with the upstream credit line — please keep it when reusing an effect. Everything else in this folder (`manifest.json`, `spui-bridge.css`, `README.md`) is part of Simple Portal UI.
