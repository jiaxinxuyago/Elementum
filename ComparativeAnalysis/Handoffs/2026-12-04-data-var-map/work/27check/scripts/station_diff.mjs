// every station JSON changed against the base, leaf by leaf: what was added, removed, changed
import fs from 'node:fs'; import { execSync } from 'node:child_process';
const base = process.argv[2]; const root = 'Reading/Database/templates/by_axis/json';
const files = execSync(`git -c core.quotepath=off diff --name-status ${base} HEAD -- ${root}`, { encoding: 'utf8' }).trim().split('\n').map((l) => l.split('\t')).filter(([, f]) => f.endsWith('.json') && !f.endsWith('.template.json'));
const leaves = (o, p = '', out = new Map()) => { if (o && typeof o === 'object') { const e = Array.isArray(o) ? o.map((x, i) => [i, x]) : Object.entries(o); if (!e.length) out.set(p, Array.isArray(o) ? '[]' : '{}'); for (const [k, x] of e) leaves(x, `${p}/${k}`, out); } else out.set(p, JSON.stringify(o)); return out; };
const T = { files: 0, nullAdded: 0, rowAdded: 0, otherAdded: 0, removed: 0, changed: 0, stringsAdded: 0 }; const rowFields = {}; const oddities = []; const perFile = [];
for (const [st, f] of files) { T.files++; if (st !== 'M') { oddities.push(`${st} ${f}`); continue; }
  const b = JSON.parse(execSync(`git show ${base}:"${f}"`, { encoding: 'utf8', maxBuffer: 1e9 })); const h = JSON.parse(fs.readFileSync(f, 'utf8'));
  const lb = leaves(b), lh = leaves(h); let n = 0, r = 0;
  for (const [k, v] of lh) { if (lb.has(k)) { if (lb.get(k) !== v) { T.changed++; oddities.push(`CHANGED ${f} ${k}: ${lb.get(k).slice(0, 80)} -> ${v.slice(0, 80)}`); } continue; }
    if (k.startsWith('/__to_write/')) { T.rowAdded++; r++; const field = k.split('/').slice(4).join('/') || k; rowFields[field] = (rowFields[field] || 0) + 1; if (v !== 'null' && !/^"/.test(v)) oddities.push(`ROW FIELD ${f} ${k} = ${v}`); continue; }
    if (v === 'null') { T.nullAdded++; n++; continue; }
    T.otherAdded++; if (/^"/.test(v)) T.stringsAdded++; oddities.push(`ADDED ${f} ${k} = ${v.slice(0, 100)}`); }
  for (const k of lb.keys()) if (!lh.has(k)) { T.removed++; oddities.push(`REMOVED ${f} ${k} = ${lb.get(k).slice(0, 100)}`); }
  // order of the base's top keys and candidates keys kept
  const kb = Object.keys(b.candidates || {}), kh = Object.keys(h.candidates || {}).filter((k) => kb.includes(k)); if (JSON.stringify(kb) !== JSON.stringify(kh)) oddities.push(`ORDER of candidates keys changed in ${f}`);
  perFile.push(`${f.replace(root + '/', '')}: ${n} null keys, ${r} row fields`); }
console.log(JSON.stringify(T)); console.log('row fields added:', JSON.stringify(rowFields)); console.log('oddities:', oddities.length); oddities.slice(0, 40).forEach((x) => console.log('  ' + x));
fs.writeFileSync(process.argv[3], perFile.join('\n') + '\n');
