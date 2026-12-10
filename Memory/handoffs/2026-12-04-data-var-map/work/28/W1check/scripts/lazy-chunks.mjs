import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const load = (D) => { const A = path.join(D, 'assets'); const files = fs.readdirSync(A).filter(f => f.endsWith('.js')); const stat = {}, dyn = {}, size = {}, gz = {};
  for (const f of files) { const s = fs.readFileSync(path.join(A, f), 'utf8'); stat[f] = new Set(); dyn[f] = new Set(); size[f] = s.length; gz[f] = zlib.gzipSync(s).length;
    for (const m of s.matchAll(/(?:import|export)\s*(?:[^"'()]*?from\s*)?["'`]\.\/([^"'`]+\.js)["'`]/g)) stat[f].add(m[1]);
    for (const m of s.matchAll(/import\(\s*["'`]\.\/([^"'`]+\.js)["'`]\s*\)/g)) dyn[f].add(m[1]); }
  return { files, stat, dyn, gz }; };
const base = (f) => f.replace(/-[A-Za-z0-9_-]{8}\.js$/, '');
const out = {};
for (const D of process.argv.slice(2)) { const g = load(D); const entry = g.files.find(f => /^index-/.test(f) && g.dyn[f].size > 5);
  const closure = (root) => { const seen = new Set(); const st = [root]; while (st.length) { const x = st.pop(); if (seen.has(x)) continue; seen.add(x); for (const y of (g.stat[x] || [])) st.push(y); } return seen; };
  const e = closure(entry); const rows = {};
  const dynAll = new Set(); for (const f of g.files) for (const d of g.dyn[f]) dynAll.add(d);
  for (const d of dynAll) { const c = [...closure(d)].filter(x => !e.has(x)); rows[base(d)] = { kb: (c.reduce((n, x) => n + g.gz[x], 0) / 1024).toFixed(1), rc: c.some(x => /^reading-content-/.test(x)), content: c.some(x => /^content-/.test(x) && g.gz[x] > 100000), n: c.length }; }
  out[D] = rows; console.log('entry', entry, 'static', [...e].join(' ')); }
const [a, b] = process.argv.slice(2); const names = new Set([...Object.keys(out[a]), ...Object.keys(out[b])]);
console.log('lazy chunk | main gzip KB beyond entry (big content?) | stack gzip KB (reading-content? big content?)');
for (const n of [...names].sort()) { const x = out[a][n], y = out[b][n]; console.log(n.padEnd(34), x ? `${x.kb.padStart(7)} ${x.content ? 'C' : '-'}` : '   none  ', '|', y ? `${y.kb.padStart(7)} ${y.rc ? 'R' : '-'}${y.content ? 'C' : '-'}` : 'none'); }
