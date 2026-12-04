// Second buddy check: the tab's own reader of a path, before the fix and after, stop by stop.
// The first check's records (scratch qa5/w2) and mine (qa5r2/w) hold, for each stop, the hook's count of each field's element.
// A stop is matched by chart, tier, height and label, and only where the tab names the same pages and the card reads the same.
// usage: node selcompare.r2.mjs <old dir> <new dir>
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs';
const [oldDir, newDir] = process.argv.slice(2); const src = loadSource();
const load = (dir) => { const m = {}; for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl') && fs.existsSync(path.join(dir, x.replace(/\.jsonl$/, '.log.json'))))) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').trim().split('\n')) { const r = JSON.parse(l); const k = r.run.split(':').slice(0, 3).join(':') + ' | ' + r.label; m[k] = r; } return m; };
const O = load(oldDir); const N = load(newDir);
const T = { stops_matched: 0, same_card: 0, fields_compared: 0, both: 0, lost: 0, gained: 0, neither: 0 }; const lost = {}; const gained = {};
for (const [k, n] of Object.entries(N)) {
  const o = O[k]; if (!o) continue; T.stops_matched++;
  if ((o.fp.card || '').slice(0, 200) !== (n.fp.card || '').slice(0, 200)) continue; T.same_card++;
  for (const id of Object.keys(n.on || {})) { if (!o.on || !o.on[id]) continue; const page = src.pageById[id]; if (!page) continue;
    for (const fi of Object.keys(n.on[id])) { if (!(fi in o.on[id]) || !page.fields[fi]) continue; T.fields_compared++; const a = o.on[id][fi] > 0; const b = n.on[id][fi] > 0; const name = `${id} · ${page.fields[fi].field}`;
      if (a && b) T.both++; else if (a && !b) { T.lost++; (lost[name] ||= { stops: 0, eg: k, sel: page.fields[fi].sel }).stops++; } else if (!a && b) { T.gained++; (gained[name] ||= { stops: 0, eg: k, sel: page.fields[fi].sel }).stops++; } else T.neither++; } }
}
fs.writeFileSync('selcompare.r3.json', JSON.stringify({ totals: T, found_before_and_not_now: lost, found_now_and_not_before: gained }, null, 1));
console.log(JSON.stringify(T)); console.log('found before, not now:', Object.keys(lost).length); for (const [k, v] of Object.entries(lost)) console.log('  -', k, '|', v.stops, '|', v.eg, '|', v.sel);
console.log('found now, not before:', Object.keys(gained).length); for (const [k, v] of Object.entries(gained)) console.log('  +', k, '|', v.stops, '|', v.eg);
