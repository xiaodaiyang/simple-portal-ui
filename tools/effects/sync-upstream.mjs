// Simple Portal UI — vendor the English-localised Lucian UX/UI Prompt elements
//
//   node tools/effects/sync-upstream.mjs                 # clones the upstream repo (shallow) into a temp dir
//   node tools/effects/sync-upstream.mjs --from <path>   # uses an existing local clone
//
// Upstream: https://github.com/Seokwoooo/lucian-uxui-prompt (MIT, (c) 2026 Seokwoooo)
// Output:   effects/elements/NNN-slug.html, effects/manifest.json, effects/LICENSE
//
// The upstream elements are self-contained (scoped .uNNN CSS + IIFE script + --ux-* tokens).
// We keep the upstream credit header at the top of every file untouched.

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT_DIR = path.join(ROOT, 'effects');
const UPSTREAM = 'https://github.com/Seokwoooo/lucian-uxui-prompt.git';

const args = process.argv.slice(2);
const fromIdx = args.indexOf('--from');
let sourceDir = fromIdx >= 0 ? path.resolve(args[fromIdx + 1]) : '';
let tempClone = '';
if (!sourceDir) {
  tempClone = mkdtempSync(path.join(os.tmpdir(), 'lucian-upstream-'));
  console.log('Cloning upstream (shallow)…');
  execFileSync('git', ['clone', '--depth', '1', UPSTREAM, tempClone], { stdio: 'inherit' });
  sourceDir = tempClone;
}
if (!existsSync(path.join(sourceDir, 'api', 'v1', 'en', 'catalog.tsv'))) {
  console.error(`Not a lucian-uxui-prompt checkout: ${sourceDir}`);
  process.exit(1);
}

/* ---- read upstream ------------------------------------------------------------------ */
const indexJson = JSON.parse(readFileSync(path.join(sourceDir, 'api', 'v1', 'index.json'), 'utf8'));
const popular = JSON.parse(readFileSync(path.join(sourceDir, 'src', 'popular.json'), 'utf8'));
const orderJson = JSON.parse(readFileSync(path.join(sourceDir, 'src', 'order.json'), 'utf8'));

const slugById = new Map();
for (const file of readdirSync(path.join(sourceDir, 'src', 'elements'))) {
  const m = file.match(/^(\d{3})-(.+)\.html$/);
  if (m) slugById.set(m[1], m[2]);
}

// Extra flags from the upstream source (@meta.fluid, @en.hint) that are not in the TSV catalog.
const extras = new Map();
for (const file of readdirSync(path.join(sourceDir, 'src', 'elements'))) {
  const m = file.match(/^(\d{3})-(.+)\.html$/);
  if (!m) continue;
  const src = readFileSync(path.join(sourceDir, 'src', 'elements', file), 'utf8');
  const metaMatch = src.match(/^\s*<!--\s*@meta\s*([\s\S]*?)-->/);
  const enMatch = src.match(/<!--\s*@en\s*([\s\S]*?)-->/);
  let meta = {};
  let en = {};
  try { meta = metaMatch ? JSON.parse(metaMatch[1]) : {}; } catch { /* ignore */ }
  try { en = enMatch ? JSON.parse(enMatch[1]) : {}; } catch { /* ignore */ }
  extras.set(m[1], { fluid: Boolean(meta.fluid), hint: en.hint || '', hue: meta.hue || '', hue2: meta.hue2 || '' });
}

// category metadata: ordered as upstream displays them (popular.json.categories, Korean labels) → map to slug/label via index.json
const catByKo = new Map(indexJson.categories.map((c) => [c.ko, c]));
const catOrder = [];
for (const ko of popular.categories || []) {
  const cat = catByKo.get(ko);
  if (cat && !catOrder.includes(cat.slug)) catOrder.push(cat.slug);
}
for (const cat of indexJson.categories) if (!catOrder.includes(cat.slug)) catOrder.push(cat.slug);
const catInfo = new Map(indexJson.categories.map((c) => [c.slug, { slug: c.slug, label: c.en, labelKo: c.ko, count: c.count }]));

// popular order (display rank across all elements) and collection-internal order
const popRank = new Map();
(popular.order || []).forEach((id, i) => popRank.set(id, i));
const setRank = new Map();
for (const [set, list] of Object.entries(orderJson)) {
  if (set.startsWith('_') || !Array.isArray(list)) continue;
  list.forEach((id, i) => setRank.set(id, i));
}

const tsv = readFileSync(path.join(sourceDir, 'api', 'v1', 'en', 'catalog.tsv'), 'utf8').replace(/\r\n/g, '\n').split('\n').filter((l) => l && !l.startsWith('#'));
const header = tsv.shift().split('\t');
const col = Object.fromEntries(header.map((h, i) => [h, i]));

const elementsDir = path.join(OUT_DIR, 'elements');
mkdirSync(elementsDir, { recursive: true });

const items = [];
for (const line of tsv) {
  const cells = line.split('\t');
  const id = cells[col.id];
  const slug = slugById.get(id) || id;
  const file = `${id}-${slug}.html`;
  const raw = readFileSync(path.join(sourceDir, 'api', 'v1', 'en', 'e', `${id}.txt`), 'utf8').replace(/\r\n/g, '\n');
  writeFileSync(path.join(elementsDir, file), raw.endsWith('\n') ? raw : raw + '\n', 'utf8');
  const extra = extras.get(id) || { fluid: false, hint: '' };
  const numeric = Number(id);
  items.push({
    id,
    slug,
    file,
    title: cells[col.title],
    summary: cells[col.summary],
    hint: extra.hint,
    category: cells[col.category],
    cat: cells[col.cat],
    tags: cells[col.tags] ? cells[col.tags].split(' ').filter(Boolean) : [],
    shape: cells[col.shape] || 'square',
    fluid: extra.fluid,
    hue: extra.hue || '#1e5eff',
    hue2: extra.hue2 || '#19c2ff',
    set: numeric > 400 ? 3 : numeric > 200 ? 2 : 1,
    pop: popRank.has(id) ? popRank.get(id) : 100000 + numeric,
    rank: setRank.has(id) ? setRank.get(id) : 100000 + numeric
  });
}

// remove stale element files that no longer exist upstream
const keep = new Set(items.map((it) => it.file));
for (const f of readdirSync(elementsDir)) if (f.endsWith('.html') && !keep.has(f)) rmSync(path.join(elementsDir, f));

const manifest = {
  name: indexJson.name || 'Lucian UX/UI Prompt',
  elementApiVersion: indexJson.version || '',
  source: 'https://github.com/Seokwoooo/lucian-uxui-prompt',
  gallery: 'https://lucianlabs.dev/uxui-prompt/',
  license: indexJson.license || 'MIT (c) 2026 Seokwoooo',
  syncedAt: new Date().toISOString(),
  count: items.length,
  sets: [
    { id: 3, label: 'Essentials', range: '401–480', note: 'Production-ready components: sign-in, cookie consent, pricing, FAQ, AI patterns, checkouts' },
    { id: 2, label: 'Sections & Motion', range: '201–400', note: 'Website sections, scroll motion, hover effects and data motion' },
    { id: 1, label: 'Interface Parts', range: '001–200', note: 'Buttons, inputs, menus, feedback, charts, editors and work screens' }
  ],
  categories: catOrder.map((slug) => catInfo.get(slug)).filter(Boolean).map((c) => ({ slug: c.slug, label: c.label, count: items.filter((it) => it.cat === c.slug).length })),
  items
};
writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest) + '\n', 'utf8');

cpSync(path.join(sourceDir, 'LICENSE'), path.join(OUT_DIR, 'LICENSE'));

if (tempClone) rmSync(tempClone, { recursive: true, force: true });
console.log(`Synced ${items.length} elements from ${manifest.name} (${manifest.elementApiVersion})`);
console.log(`  → effects/elements/ (${items.length} files), effects/manifest.json, effects/LICENSE`);
console.log(`  categories: ${manifest.categories.length}`);
