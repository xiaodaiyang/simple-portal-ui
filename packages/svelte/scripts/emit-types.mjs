// Copies the hand-written public declarations into dist after `vite build` + `tsc`.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src', 'index.d.ts');
const targetDir = path.join(root, 'dist');
const target = path.join(targetDir, 'index.d.ts');

if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);
console.log(`emitted ${path.relative(root, target)}`);
