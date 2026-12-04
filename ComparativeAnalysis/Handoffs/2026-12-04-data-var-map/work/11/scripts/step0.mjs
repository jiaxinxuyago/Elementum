import fs from 'node:fs'; import { LIST, sha12, parsePath, getAt, words } from './lib.mjs';
const ROOT = process.argv[2] || '/home/user/elementum';
let miss = 0, n = 0, wmiss = 0, nonstr = 0; const files = new Set(); const rt = {};
for (const r of LIST.units) {
  if (process.argv[3] !== 'all' && r.action !== 'retire') continue; n++;
  const f = ROOT + '/' + r.file; if (!fs.existsSync(f)) { console.log('NOFILE', r.file); miss++; continue; }
  if (!f.endsWith('.json')) { continue; }
  const raw = fs.readFileSync(f, 'utf8'); const doc = JSON.parse(raw); files.add(r.file);
  if (!(r.file in rt)) rt[r.file] = (JSON.stringify(doc, null, 2) + '\n') === raw;
  const v = getAt(doc, parsePath(r.key));
  if (v == null) { console.log('NOKEY', r.file, r.key); miss++; continue; }
  if (typeof v !== 'string') { nonstr++; console.log('NONSTRING', r.file, r.key, JSON.stringify(v).slice(0, 80)); }
  const t = typeof v === 'string' ? v : JSON.stringify(v);
  if (sha12(t) !== r.sha1) { console.log('SHA', r.file, r.key, sha12(t), r.sha1); miss++; }
  if (words(t) !== r.words) { wmiss++; if (wmiss < 6) console.log('WORDS', r.key, words(t), r.words, JSON.stringify(t).slice(0, 80)); }
}
console.log('rows', n, 'files', files.size, 'miss', miss, 'wordsDiff', wmiss, 'nonstring', nonstr, 'roundtrip fails', Object.entries(rt).filter(([, v]) => !v).map(([k]) => k));
