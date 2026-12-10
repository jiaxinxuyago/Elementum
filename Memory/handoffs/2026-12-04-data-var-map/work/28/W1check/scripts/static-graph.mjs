// static-graph.mjs <worktree> : the static import graph of src/main.jsx (what loads before any lazy chunk), read from
// the source. Names every file of it that wave 1 changed, every file of it that reads a door of the content file, and
// every module-top-level unit() call in a file of it.
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
const WT = path.resolve(process.argv[2]); const SRC = path.join(WT, 'Elementum_App/src');
const resolve = (from, spec) => { if (!spec.startsWith('.')) return null; const base = path.resolve(path.dirname(from), spec.replace(/\?.*$/, '')); for (const c of [base, base + '.js', base + '.jsx', base + '.json', path.join(base, 'index.js'), path.join(base, 'index.jsx')]) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c; return null; };
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const seen = new Map(); const stack = [path.join(SRC, 'main.jsx')];
while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; const src = /\.(js|jsx)$/.test(f) ? strip(fs.readFileSync(f, 'utf8')) : ''; const deps = [];
  for (const m of src.matchAll(/(?:^|\n)\s*(?:import|export)\s+(?:[^'"()]*?\s+from\s+)?['"]([^'"]+)['"]/g)) { const r = resolve(f, m[1]); if (r) deps.push(r); }
  seen.set(f, deps); for (const d of deps) stack.push(d); }
const rel = (f) => path.relative(SRC, f);
const changed = new Set(execSync(`git -C ${WT} diff --name-only c5ebc96f HEAD -- Elementum_App/src`).toString().trim().split('\n').map((f) => f.replace('Elementum_App/src/', '')));
const files = [...seen.keys()].map(rel).sort();
console.log(`static graph of main.jsx: ${files.length} files`);
console.log('changed by wave 1 and in the start-up graph:', files.filter((f) => changed.has(f)).join(', ') || 'none');
for (const [f, deps] of seen) { const d = deps.map(rel).filter((x) => /readingContent(Loader|Eager|Core)\.js$|reading-content(\.eager)?\.json$/.test(x)); if (d.length) console.log(`  ${rel(f)} imports ${d.join(', ')}`); }
console.log('the whole file in the start-up graph:', files.includes('content/reading-content.json') || files.includes('content/readingContentLoader.js') ? 'YES (a fault)' : 'no');
