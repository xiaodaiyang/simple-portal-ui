// Generates the self-contained standalone previews used by docs/effects.html
// (effects/previews/NNN-slug.html) from the vendored elements + token bridge.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from '../lib.mjs';
import { FEATURED_EFFECTS } from './featured.mjs';

const FIT_AND_THEME = `
(function () {
  var root = document.querySelector('body > .ux');
  function fit() {
    if (!root) return;
    root.style.zoom = '1';
    var r = root.getBoundingClientRect();
    var aw = window.innerWidth - 24, ah = window.innerHeight - 24;
    var s = Math.min(1, aw / Math.max(1, r.width), ah / Math.max(1, r.height));
    if (s < 0.995) root.style.zoom = String(Math.max(0.2, s));
  }
  fit();
  window.addEventListener('resize', fit);
  setTimeout(fit, 140);
  setTimeout(fit, 600);
  try {
    var parentHtml = window.parent && window.parent !== window ? window.parent.document.documentElement : null;
    if (parentHtml) {
      var apply = function () {
        var t = parentHtml.getAttribute('data-spui-theme') === 'dark' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', t);
        document.documentElement.setAttribute('data-spui-theme', t);
      };
      apply();
      new MutationObserver(apply).observe(parentHtml, { attributes: true, attributeFilter: ['data-spui-theme', 'data-theme'] });
    }
  } catch (e) { /* cross-origin embed — keep the default light theme */ }
})();`;

export function buildEffectPreviews() {
  const effectsDir = path.join(ROOT, 'effects');
  const outDir = path.join(effectsDir, 'previews');
  mkdirSync(outDir, { recursive: true });
  const bridgeCss = readFileSync(path.join(effectsDir, 'spui-bridge.css'), 'utf8');
  const manifest = JSON.parse(readFileSync(path.join(effectsDir, 'manifest.json'), 'utf8'));
  const byId = new Map(manifest.items.map((item) => [item.id, item]));
  let count = 0;
  for (const { id } of FEATURED_EFFECTS) {
    const item = byId.get(id);
    if (!item) continue;
    const code = readFileSync(path.join(effectsDir, 'elements', item.file), 'utf8');
    const html = `<!doctype html>
<html lang="en" data-theme="light" data-spui-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${item.title} — Lucian UX/UI Prompt #${id}</title>
<style>${bridgeCss}</style>
<style>html,body{margin:0;width:100%;height:100%;background:transparent}body{display:grid;place-items:center;overflow:hidden;padding:12px;font-size:16px}</style>
</head>
<body>${code}<script>${FIT_AND_THEME}</script></body>
</html>
`;
    writeFileSync(path.join(outDir, item.file), html, 'utf8');
    count++;
  }
  return count;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))) {
  const n = buildEffectPreviews();
  console.log(`Built ${n} featured effect previews → effects/previews/`);
}
