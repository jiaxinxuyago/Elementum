// the static import graph of src/main.jsx (static imports and re-exports only), against EAGER_FILES of eslint.config.js
import fs from 'node:fs'; import path from 'node:path';
const APP = process.argv[2]; const SRC = path.join(APP, 'src');
const seen = new Set(); const dyn = new Map();
const resolve = (from, spec) => { if (!spec.startsWith('.')) return null; const b = path.resolve(path.dirname(from), spec.split('?')[0]); for (const c of [b, b + '.js', b + '.jsx', path.join(b, 'index.js'), path.join(b, 'index.jsx')]) if (fs.existsSync(c) && fs.statSync(c).isFile()) return c; return null; };
const walk = (f) => { if (seen.has(f)) return; seen.add(f); if (!/\.(js|jsx|mjs)$/.test(f)) return; const s = fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  for (const m of s.matchAll(/(?:^|[\n;])\s*(?:import|export)\s+(?:[^'"()]*?\sfrom\s*)?['"]([^'"]+)['"]/g)) { const r = resolve(f, m[1]); if (r) walk(r); }
  for (const m of s.matchAll(/import\(\s*['"]([^'"]+)['"]\s*\)/g)) { const r = resolve(f, m[1]); if (r) dyn.set(r, f); } };
walk(path.join(SRC, 'main.jsx'));
const rel = [...seen].map((f) => path.relative(APP, f)).sort();
const { default: cfg } = await import(path.join(APP, 'eslint.config.js'));
// find the block whose rules restrict readingContentLoader
const blk = cfg.flat ? cfg.flat() : cfg; let files = null;
for (const b of blk.flat(9)) { const r = b?.rules?.['no-restricted-imports']; if (r && JSON.stringify(r).includes('readingContentLoader')) files = b.files; }
const { minimatch } = await import(path.join(APP, 'node_modules/minimatch/dist/esm/index.js')).catch(async () => await import(path.join(APP, 'node_modules/minimatch/minimatch.js')).then((m) => ({ minimatch: m.default || m })));
const js = rel.filter((f) => /\.(js|jsx)$/.test(f));
const notListed = js.filter((f) => !files.some((g) => minimatch(f, g)));
console.log('static graph of main.jsx:', rel.length, 'files,', js.length, 'js/jsx');
console.log('in the graph and NOT matched by EAGER_FILES:', notListed.length); for (const f of notListed) console.log('   ', f);
console.log('content/ files in the graph:', js.filter((f) => f.includes('src/content/')).join(', '));
console.log('non js in graph:', rel.filter((f) => !/\.(js|jsx)$/.test(f)).join(', '));
// all src files matched by EAGER_FILES but not in the graph
const all = []; const rd = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) rd(p); else if (/\.(js|jsx)$/.test(e.name)) all.push(path.relative(APP, p)); } }; rd(SRC);
const extra = all.filter((f) => files.some((g) => minimatch(f, g)) && !js.includes(f));
console.log('matched by EAGER_FILES and not in the graph:', extra.length, extra.slice(0, 40).join(', '));
