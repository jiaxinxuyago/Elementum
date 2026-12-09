// for each of the 36 records: one locked station word changed by hand in the JSON, then the lock tools, then put back
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync, execSync } from 'node:child_process';
const WT = process.argv[2]; const APP = path.join(WT, 'Elementum_App'); const ROOT = path.join(WT, 'Reading/Database/templates/by_axis/json');
const vars = JSON.parse(fs.readFileSync(path.join(WT, 'Reading/Database/datamap/variables.json'))).variables; const base = JSON.parse(fs.readFileSync(process.argv[3])).variables;
const recs = vars.filter((r) => JSON.stringify(r) !== JSON.stringify(base.find((x) => x.id === r.id)));
const content = path.join(APP, 'src/content/reading-content.json'); const before = fs.readFileSync(content);
const toks = (k) => { const out = []; const re = /\.?([A-Za-z_$][\w$]*)|\["((?:[^"\\]|\\.)*)"\]|\[(\d+)\]/g; let m, last = 0; while ((m = re.exec(k))) { if (m.index !== last) throw new Error('key ' + k); last = re.lastIndex; out.push(m[1] ?? (m[2] != null ? JSON.parse(`"${m[2]}"`) : +m[3])); } if (last !== k.length) throw new Error('key ' + k); return out; };
const run = (args) => { const r = spawnSync(process.execPath, args, { cwd: APP, encoding: 'utf8', maxBuffer: 1e8 }); return { ex: r.status, out: (r.stdout || '') + (r.stderr || '') }; };
let ok = 0; const rows = [];
for (const r of recs) { const lb = r.lock_base || {}; const ks = Object.keys(lb); if (!ks.length) { rows.push(`${r.id}: NO LOCK BASE`); continue; }
  const pick = ks[Math.floor(ks.length / 2)]; const [file, key] = pick.split(' · '); const f = path.join(ROOT, file); const raw = fs.readFileSync(f, 'utf8'); const doc = JSON.parse(raw);
  const p = toks(key); let o = doc.candidates; for (const t of p.slice(0, -1)) o = o[t]; const was = o[p.at(-1)]; if (typeof was !== 'string') { rows.push(`${r.id}: ${pick} is not a word`); continue; }
  o[p.at(-1)] = was + ' (by hand)'; fs.writeFileSync(f, JSON.stringify(doc, null, 2) + '\n');
  const a = run(['tools/datamap/lockBase.mjs', '--check']); const b = run(['tools/build-reading-content.mjs']); const same = fs.readFileSync(content).equals(before); const c = run(['tools/build-reading-content.mjs', '--check']);
  const named = (x) => x.out.includes(r.id) || x.out.includes(file);
  const good = a.ex === 1 && b.ex !== 0 && same && c.ex === 1 && named(a) && named(b) && named(c); if (good) ok++;
  rows.push(`${good ? 'ok ' : 'BAD'} ${r.id} | ${pick.slice(0, 70)} | lockBase --check ${a.ex}${named(a) ? ' named' : ' NOT NAMED'} | content tool ${b.ex}${named(b) ? ' named' : ' NOT NAMED'}, file ${same ? 'unchanged' : 'CHANGED'} | content --check ${c.ex}${named(c) ? ' named' : ' NOT NAMED'}`);
  if (!good) rows.push('     ' + (a.out + b.out).split('\n').filter(Boolean).slice(0, 3).join(' / ').slice(0, 400));
  fs.writeFileSync(f, raw); fs.writeFileSync(content, before);
}
console.log(rows.join('\n')); console.log(`${ok} of ${recs.length} records: the hand edit is red in all three and stays out of the content file`);
console.log('tree after: ' + execSync(`git -C ${WT} status --short | wc -l`, { encoding: 'utf8' }).trim() + ' changed files');
const clean = run(['tools/datamap/lockBase.mjs', '--check']); console.log('clean head: lockBase --check exit ' + clean.ex + ' | ' + clean.out.trim().split('\n').slice(-1)[0].slice(0, 200));
