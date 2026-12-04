// Phase 5 buddy check: the filters' counts at every stop of the walk, against the source.
// usage: node filters.mjs <dir with *.jsonl>
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs';
const dir = process.argv[2]; const src = loadSource();
const group = (t) => (String(t).startsWith('text') ? 'text' : ['metric', 'icon', 'image', 'derived'].includes(t) ? t : 'other');
const LAB = { All: 'all', Text: 'text', Metrics: 'metric', Icons: 'icon', Pictures: 'image', Derived: 'derived', Flagged: 'flag' };
const pass = (k, b) => k === 'all' || (k === 'flag' ? (b.flags || []).length > 0 : group(b.type) === k);
let stops = 0; let okShown = 0; let okAll = 0; const bad = []; const cut = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl') && x !== 'test.jsonl')) for (const line of fs.readFileSync(path.join(dir, f), 'utf8').trim().split('\n')) {
  const r = JSON.parse(line); const fin = r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j; if (!fin.tabIds.length || !r.filters) continue;
  const got = {}; for (const x of r.filters) { const m = x.t.match(/^(All|Text|Metrics|Icons|Pictures|Derived|Flagged) (\d+)$/); if (m) got[LAB[m[1]]] = Number(m[2]); }
  if (got.all == null) continue; stops++;
  const shown = {}; const every = {};
  for (const id of fin.tabIds) { const p = src.pageById[id]; const only = fin.pages[id] && fin.pages[id].only; const isCut = !only && (p.kind === 'catalogue' || p.kind === 'art') && p.fields.some((x) => x.singleton);
    p.fields.forEach((fl, fi) => { for (const b of fl.vars) for (const k of Object.values(LAB)) if (pass(k, b)) { if (!only || only.includes(fi)) every[k] = (every[k] || 0) + 1; if (only ? only.includes(fi) : (!isCut || fl.singleton)) shown[k] = (shown[k] || 0) + 1; } }); }
  const eq = (a) => Object.values(LAB).every((k) => (got[k] || 0) === (a[k] || 0));
  if (eq(shown)) okShown++; if (eq(every)) okAll++;
  if (!eq(shown)) { const id = fin.tabIds.join('+'); cut[id] = { tab: got, rows_shown: shown }; }
  if (!eq(shown) && !eq(every)) bad.push(`${r.run} ${r.label}: tab ${JSON.stringify(got)} shown ${JSON.stringify(shown)} every ${JSON.stringify(every)}`);
}
console.log(`stops ${stops}. counts equal the rows shown at ${okShown}. counts equal every field of the page at ${okAll}. neither at ${bad.length}`);
console.log('pages where the counts are not of the rows shown:', Object.keys(cut).length, Object.keys(cut).join(', '));
for (const [k, v] of Object.entries(cut).slice(0, 4)) console.log('  ', k, JSON.stringify(v));
for (const b of bad.slice(0, 6)) console.log('  ', b);
