import fs from 'node:fs';
const [,, basef, headf, varsf, varsbasef] = process.argv;
const a = JSON.parse(fs.readFileSync(basef)), b = JSON.parse(fs.readFileSync(headf));
const vars = JSON.parse(fs.readFileSync(varsf)).variables; const vb = JSON.parse(fs.readFileSync(varsbasef)).variables;
const changed = new Set(vars.filter((r) => JSON.stringify(r) !== JSON.stringify(vb.find((x) => x.id === r.id))).map((r) => r.id));
const flat = (c) => { const o = new Map(); for (const [v, signs] of Object.entries(c.variables)) for (const [s, ms] of Object.entries(signs)) for (const [m, fs_] of Object.entries(ms)) for (const [f, alts] of Object.entries(fs_)) for (const [al, w] of Object.entries(alts)) o.set(JSON.stringify([v, s, m, f, al]), w); return o; };
const fa = flat(a), fb = flat(b);
console.log('top keys', Object.keys(a), Object.keys(b));
console.log('base units', fa.size, 'vars', Object.keys(a.variables).length, '| head units', fb.size, 'vars', Object.keys(b.variables).length);
let same = 0, diff = [], gone = [];
for (const [k, w] of fa) { if (!fb.has(k)) gone.push(k); else if (fb.get(k) !== w) diff.push(k); else same++; }
console.log('base units unchanged', same, 'changed', diff.length, 'gone', gone.length); diff.slice(0, 20).forEach((k) => console.log(' CH', k)); gone.slice(0, 20).forEach((k) => console.log(' GONE', k));
const added = {}; for (const k of fb.keys()) if (!fa.has(k)) { const v = JSON.parse(k)[0]; added[v] = (added[v] || 0) + 1; }
let sum = 0; const bad = [];
for (const [v, n] of Object.entries(added)) { sum += n; const r = vars.find((x) => x.id === v); if (!changed.has(v)) bad.push(`added in unchanged record ${v}`); if (!r || r.units !== n) bad.push(`${v}: added ${n} map units ${r?.units}`); if (a.variables[v]) bad.push(`${v} was already in base content with ${Object.keys(a.variables[v]).length}`); }
for (const v of changed) if (!added[v]) bad.push(`changed record with no added unit ${v}`);
console.log('added units', sum, 'in', Object.keys(added).length, 'variables'); console.log('problems', bad);
console.log('out_of_reach same', JSON.stringify(a.out_of_reach) === JSON.stringify(b.out_of_reach), 'counts', JSON.stringify(a.counts), JSON.stringify(b.counts), 'format', a.format, b.format);
for (const k of Object.keys(b)) if (!['variables', 'digest', 'counts'].includes(k)) console.log(k, JSON.stringify(a[k]) === JSON.stringify(b[k]) ? 'same' : 'DIFFERENT');
// order of base variables kept?
const ka = Object.keys(a.variables), kb = Object.keys(b.variables).filter((k) => a.variables[k]); console.log('base var order kept', JSON.stringify(ka) === JSON.stringify(kb));
fs.writeFileSync(process.argv[6], JSON.stringify(Object.fromEntries([...changed].map((v) => [v, b.variables[v]])), null, 1));
