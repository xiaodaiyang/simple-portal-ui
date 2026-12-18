# @simple-portal-ui/core

Framework-agnostic foundation shared by the vanilla kit and every framework binding.

| Export | File | Purpose |
| --- | --- | --- |
| `@simple-portal-ui/core/css` | `dist/simple-portal-ui.css` | Design tokens and all component styles |
| `@simple-portal-ui/core/icons` | `dist/icons.mjs` | ESM map of the 181 outline icons + 31 illustrations |
| `@simple-portal-ui/core/icon-runtime` | `dist/spui-icons.js` | Browser runtime (`SPUI.icon`, `SPUI.illustration`) |
| `@simple-portal-ui/core/charts` | `dist/spui-charts.js` | Declarative SVG chart runtime |

These files are generated from the repository root by `npm run build` (`node tools/build.mjs`) — do not edit `dist/` by hand.
