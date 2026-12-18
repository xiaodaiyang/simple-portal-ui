// simple-portal-ui — zero-dependency static site builder
//   node tools/build.mjs
// Concatenates CSS, emits JS bundles and renders every docs/pages HTML file.

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, esc } from './lib.mjs';
import { icons, iconCategories } from './icons.mjs';
import { illustrations } from './illustrations.mjs';
import { pages } from './pages/index.mjs';
import { docs } from './docs/index.mjs';
import { buildEffectPreviews } from './effects/build-previews.mjs';

const args = new Set(process.argv.slice(2));
const DIST = path.join(ROOT, 'dist');
const p = (...parts) => path.join(ROOT, ...parts);

function ensureDir(dir) { mkdirSync(dir, { recursive: true }); }
function write(rel, content) {
  const file = p(rel);
  ensureDir(path.dirname(file));
  writeFileSync(file, content, 'utf8');
  return rel;
}

/* ---- 1. CSS bundles ---------------------------------------------------------- */
function buildCss() {
  const srcDir = p('src', 'css');
  const files = readdirSync(srcDir).filter((f) => f.endsWith('.css')).sort();
  const libFiles = files.filter((f) => !f.startsWith('11-'));
  const docsFiles = files.filter((f) => f.startsWith('11-'));
  const banner = (label) => `/*! simple-portal-ui v1.0.0 — ${label} | MIT License */\n`;
  const lib = banner('core + components') + libFiles.map((f) => `\n/* ---- ${f} ---- */\n` + readFileSync(path.join(srcDir, f), 'utf8')).join('\n');
  const docsCss = banner('documentation site') + docsFiles.map((f) => `\n/* ---- ${f} ---- */\n` + readFileSync(path.join(srcDir, f), 'utf8')).join('\n');
  write('dist/css/simple-portal-ui.css', lib);
  write('dist/css/docs.css', docsCss);
  return [libFiles.length, docsFiles.length];
}

/* ---- 2. JS bundles ------------------------------------------------------------- */
function buildJs() {
  const runtime = `/*! simple-portal-ui — icon & illustration runtime (auto-generated from tools/icons.mjs) */
(function () {
  'use strict';
  var SPUI = (window.SPUI = window.SPUI || {});
  var ICONS = ${JSON.stringify(icons)};
  var ART = ${JSON.stringify(illustrations)};
  SPUI.icon = function (name, opts) {
    opts = opts || {};
    var size = opts.size || 24;
    return '<svg class="spui-icon' + (opts.cls ? ' ' + opts.cls : '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.dot) + '</svg>';
  };
  SPUI.illustration = function (name, opts) {
    opts = opts || {};
    var size = opts.size || 140;
    var svg = ART[name] || ART.box;
    return svg.replace('width="140" height="140"', 'width="' + size + '" height="' + size + '"');
  };
})();
`;
  write('dist/js/spui-icons.js', runtime);
  write('dist/js/simple-portal-ui.js', readFileSync(p('src', 'js', 'simple-portal-ui.js'), 'utf8'));
  write('dist/js/spui-charts.js', readFileSync(p('src', 'js', 'spui-charts.js'), 'utf8'));
}

/* ---- 3. Static assets (logo / favicon) ------------------------------------------ */
function buildAssets() {
  const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b4dff"/><stop offset=".45" stop-color="#1e5eff"/><stop offset="1" stop-color="#19c2ff"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><path d="M32 13l4.2 10.3L46.5 27.5l-10.3 4.2L32 42l-4.2-10.3L17.5 27.5l10.3-4.2Z" fill="#fff"/><circle cx="46" cy="46" r="5" fill="#ffd613"/></svg>\n`;
  write('assets/img/logo.svg', logo);
  write('assets/img/favicon.svg', logo);
}

/* ---- 3b. Sync the shared core package ------------------------------------------- */
function syncCorePackage() {
  const coreDist = p('packages', 'core', 'dist');
  ensureDir(coreDist);
  copyFileSync(p('dist/css/simple-portal-ui.css'), path.join(coreDist, 'simple-portal-ui.css'));
  copyFileSync(p('dist/js/spui-icons.js'), path.join(coreDist, 'spui-icons.js'));
  copyFileSync(p('dist/js/spui-charts.js'), path.join(coreDist, 'spui-charts.js'));
  // ESM icon data for framework bindings (tree-shakeable named exports)
  const esm = `/*! simple-portal-ui — icon & illustration data (ESM, auto-generated from tools/icons.mjs) */\n` +
    `export const icons = ${JSON.stringify(icons, null, 2)};\n\n` +
    `export const illustrations = ${JSON.stringify(illustrations, null, 2)};\n\n` +
    `export const iconCategories = ${JSON.stringify(iconCategories, null, 2)};\n\n` +
    `export default icons;\n`;
  writeFileSync(path.join(coreDist, 'icons.mjs'), esm, 'utf8');
}

/* ---- 4. HTML pages ----------------------------------------------------------------- */
function buildHtml() {
  let count = 0;
  for (const [rel, html] of Object.entries(pages)) { write(rel, html); count++; }
  for (const [rel, html] of Object.entries(docs)) { write(rel, html); count++; }
  // Root landing redirect → documentation site
  write('index.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Simple Portal UI — Admin portal UI kit</title>
  <meta http-equiv="refresh" content="0; url=docs/index.html">
  <link rel="canonical" href="docs/index.html">
  <style>body{font-family:Inter,system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#f5f6fa;color:#131523}a{color:#1e5eff}</style>
</head>
<body>
  <p>Redirecting to <a href="docs/index.html">the documentation</a>…</p>
</body>
</html>
`);
  return count;
}

/* ---- Run ---------------------------------------------------------------------------- */
if (args.has('--clean')) {
  for (const dir of ['dist', 'docs', 'pages']) {
    const target = p(dir);
    if (existsSync(target)) rmSync(target, { recursive: true, force: true });
  }
}

const [libCss, docsCss] = buildCss();
buildJs();
buildAssets();
syncCorePackage();
const previewCount = buildEffectPreviews();
const htmlCount = buildHtml();

const kb = (n) => (n / 1024).toFixed(1) + ' KB';
console.log(`simple-portal-ui build complete`);
console.log(`  CSS  dist/css/simple-portal-ui.css (${libCss} modules, ${kb(readFileSync(p('dist/css/simple-portal-ui.css')).length)})`);
console.log(`  CSS  dist/css/docs.css (${docsCss} modules, ${kb(readFileSync(p('dist/css/docs.css')).length)})`);
console.log(`  JS   dist/js/simple-portal-ui.js, spui-charts.js, spui-icons.js`);
console.log(`  HTML ${htmlCount} pages written (docs/ + pages/)`);
console.log(`  FX   ${previewCount} standalone effect previews (effects/previews/)`);
