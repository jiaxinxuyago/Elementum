import fs from 'node:fs'; import { execSync } from 'node:child_process';
const base = '06e8d10a'; const root = 'Reading/Database/templates/by_axis/json';
const files = execSync(`git diff --name-status ${base} HEAD -- ${root}`, { encoding: 'utf8' }).trim().split('\n').map((l) => l.split('\t')).filter(([, f]) => f.endsWith('.json'));
const leaves = (o, p = '', out = new Map()) => { if (o && typeof o === 'object') { const e = Array.isArray(o) ? o.map((x, i) => [i, x]) : Object.entries(o); if (!e.length) out.set(p, Array.isArray(o) ? '[]' : '{}'); for (const [k, x] of e) leaves(x, `${p}/${k}`, out); } else out.set(p, JSON.stringify(o)); return out; };
for (const [st, f] of files) { const tpl = f.endsWith('.template.json');
  const head = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (st === 'A') { console.log(`A ${f}: top keys ${Object.keys(head).join(', ')}`); continue; }
  const b = JSON.parse(execSync(`git show ${base}:"${f}"`, { encoding: 'utf8', maxBuffer: 1e9 }));
  const lb = leaves(b), lh = leaves(head); const gone = [...lb.keys()].filter((k) => !lh.has(k)); const ch = [...lb.keys()].filter((k) => lh.has(k) && lh.get(k) !== lb.get(k)); const add = [...lh.keys()].filter((k) => !lb.has(k));
  const top = {}; for (const k of add) { const t = k.split('/').slice(1, 3).join('/'); top[t] = (top[t] || 0) + 1; }
  if (tpl) { console.log(`T ${f.replace(root + '/', '')}: +${add.length} -${gone.length} ~${ch.length}`); continue; }
  console.log(`M ${f.replace(root + '/', '')}: added ${add.length} leaves, removed ${gone.length}, changed ${ch.length}`); console.log('   added under: ' + JSON.stringify(top));
  for (const k of gone.slice(0, 15)) console.log(`   GONE ${k} = ${lb.get(k).slice(0, 120)}`); for (const k of ch.slice(0, 15)) console.log(`   CHANGED ${k}: ${lb.get(k).slice(0, 100)} -> ${lh.get(k).slice(0, 100)}`);
  // key order of base kept?
  const kb = Object.keys(b), kh = Object.keys(head).filter((k) => kb.includes(k)); if (JSON.stringify(kb) !== JSON.stringify(kh)) console.log('   TOP KEY ORDER CHANGED', kb, Object.keys(head)); }
