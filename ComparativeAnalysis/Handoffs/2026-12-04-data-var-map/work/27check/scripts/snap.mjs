// snapshot of every leaf of every station JSON (not placeholder templates) under by_axis/json, and compare two snapshots
import fs from 'node:fs'; import path from 'node:path';
const [,, mode, a, b] = process.argv;
const leaves = (o, p, out) => { if (o && typeof o === 'object') { const e = Array.isArray(o) ? o.map((x, i) => [i, x]) : Object.entries(o); if (!e.length) out[p] = Array.isArray(o) ? '[]' : '{}'; for (const [k, x] of e) leaves(x, `${p}/${k}`, out); } else out[p] = o; return out; };
if (mode === 'take') { const root = path.join(a, 'Reading/Database/templates/by_axis/json'); const snap = {};
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.json') && !e.name.endsWith('.template.json')) snap[path.relative(root, f)] = leaves(JSON.parse(fs.readFileSync(f, 'utf8')), '', {}); } };
  walk(root); fs.writeFileSync(b, JSON.stringify(snap)); console.log('files', Object.keys(snap).length, 'leaves', Object.values(snap).reduce((n, x) => n + Object.keys(x).length, 0)); }
else { const A = JSON.parse(fs.readFileSync(a)), B = JSON.parse(fs.readFileSync(b)); let lostStr = 0, changedFiles = 0;
  for (const f of Object.keys(A)) { if (!B[f]) { console.log('FILE GONE', f); continue; } const la = A[f], lb = B[f];
    const gone = Object.keys(la).filter((k) => !(k in lb)); const ch = Object.keys(la).filter((k) => k in lb && lb[k] !== la[k]); const add = Object.keys(lb).filter((k) => !(k in la));
    if (!gone.length && !ch.length && !add.length) continue; changedFiles++;
    // a word is kept if its text is still anywhere in the file after
    const after = new Set(Object.values(lb).filter((x) => typeof x === 'string')); const afterAll = Object.values(lb).filter((x) => typeof x === 'string').join('\n');
    const lost = [...gone, ...ch].filter((k) => typeof la[k] === 'string' && la[k] !== '' && !after.has(la[k]));
    const lostHard = lost.filter((k) => !afterAll.includes(la[k]));
    lostStr += lost.length;
    const top = (ks) => { const t = {}; for (const k of ks) { const s = k.split('/').slice(1, 3).join('/'); t[s] = (t[s] || 0) + 1; } return JSON.stringify(t); };
    console.log(`${f}: +${add.length} -${gone.length} ~${ch.length} | strings not found again as a leaf: ${lost.length} (not found anywhere: ${lostHard.length})`);
    if (gone.length) console.log('   gone under ' + top(gone)); if (ch.length) console.log('   changed under ' + top(ch)); if (add.length) console.log('   added under ' + top(add));
    for (const k of lost.slice(0, 8)) console.log(`   LOST ${k} = ${JSON.stringify(la[k]).slice(0, 140)}`); }
  for (const f of Object.keys(B)) if (!A[f]) console.log('FILE NEW', f);
  console.log(`changed files ${changedFiles}, strings lost ${lostStr}`); }
