// ids-in-live-code.mjs <tree's Elementum_App> <live dist> : reachability read from the built live dist itself.
// A reader names its variable by a string in code (or by the fixed start of a template). So a variable whose id is in
// no code chunk of the live dist has no reader the live build kept. Prints, for the dev part and for the live part,
// which variables the live code names. The content chunk itself (it holds every id as a key) is left out of the search.
import fs from 'node:fs'; import path from 'node:path';
const [TREE, DIST] = process.argv.slice(2); const A = path.join(DIST, 'assets');
const live = JSON.parse(fs.readFileSync(path.join(TREE, 'src/content/reading-content.json'), 'utf8'));
const devFile = path.join(TREE, 'src/content/reading-content.dev.json'); const dev = fs.existsSync(devFile) ? JSON.parse(fs.readFileSync(devFile, 'utf8')) : { variables: {} };
const code = fs.readdirSync(A).filter((f) => f.endsWith('.js') && !/^reading-(content|dev)-/.test(f)).map((f) => [f, fs.readFileSync(path.join(A, f), 'utf8')]);
const count = (o) => { let n = 0; for (const s of Object.values(o)) for (const m of Object.values(s)) for (const f of Object.values(m)) n += Object.keys(f).length; return n; };
// the starts a template builds an id from, read from the source of the tree: `tpl_x · ${…}` and the like
const src = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.(js|jsx)$/.test(e.name) && !/content\/(almanac|year|depth|depthStars|depthChaptersEnergy|domains|dmPools)\.js$/.test(f)) src.push(fs.readFileSync(f, 'utf8')); } }; walk(path.join(TREE, 'src'));
const starts = new Set(); for (const t of src) for (const m of t.matchAll(/`((?:tpl_|code\.|[A-Z_]+\.)[^`$]*?)\$\{/g)) starts.add(m[1]);
const namedIn = (id) => { const hit = []; for (const [f, t] of code) { if (t.includes(id)) hit.push(f.replace(/-[\w-]{8}\.js$/, '')); else for (const s of starts) if (s.length >= 6 && id.startsWith(s) && t.includes('`' + s + '${')) { hit.push(f.replace(/-[\w-]{8}\.js$/, '') + ' (by `' + s + '${…}`)'); break; } } return hit; };
for (const [name, file] of [['the dev part', dev], ['the live part', live]]) {
  const named = [], not = [];
  for (const [id, o] of Object.entries(file.variables)) { const h = namedIn(id); (h.length ? named : not).push([id, count(o), h]); }
  const sum = (l) => l.reduce((n, x) => n + x[1], 0);
  console.log(`${name}: ${Object.keys(file.variables).length} variables. Named by the live dist's code: ${named.length} (${sum(named)} units). Named by no code of it: ${not.length} (${sum(not)} units)`);
  if (name === 'the dev part') for (const [id, n, h] of named) console.log(`    NAMED  ${id} (${n} units): ${[...new Set(h)].join(', ')}`);
  else { console.log('  not named by the live code (no reader the live build kept):'); for (const [id, n] of not) console.log(`    ${String(n).padStart(5)}  ${id}`); }
}
console.log(`template starts read from the source: ${[...starts].sort().join(' | ')}`);
