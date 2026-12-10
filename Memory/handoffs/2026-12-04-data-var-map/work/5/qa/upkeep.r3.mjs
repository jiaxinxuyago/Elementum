// Third look: did another session change a screen so that a page of the map no longer matches the app?
// The same stops of the walks of round 2 (before the other sessions' changes) and of round 3, for the pages outside the readings:
// the text on the screen, the classes on the screen, and each field's element (the tab's own count and the checker's).
// usage: node upkeep.r3.mjs <dir of round 2> <dir of round 3>
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs';
const [oldDir, newDir] = process.argv.slice(2); const src = loadSource();
const load = (dir) => { const m = {}; for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl') && fs.existsSync(path.join(dir, x.replace(/\.jsonl$/, '.log.json'))))) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').trim().split('\n')) { const r = JSON.parse(l); m[r.run.split(':').slice(0, 3).join(':') + ' | ' + r.label] = r; } return m; };
const O = load(oldDir); const N = load(newDir); const WANT = /^(firstrun\.|revelation\.|reading\.(catalogue|share|sheet|wordsheet|energy$)|upgrade\.|compat\.(add|door|reveal)|profile|app\.|codex\.|guidance\.(hub|domains|mentor)|almanac\.(hub|day|month|year)$)/;
const fin = (r) => (r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j); const out = { stops: 0, pages: {}, changed: [] };
const strip = (s) => (s || '').replace(/\d{1,2}:\d{2}/g, '').replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\w*\b|\b\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*/g, '');
for (const [k, n] of Object.entries(N)) {
  const o = O[k]; if (!o) continue; const ids = fin(n).tabIds; const oids = fin(o).tabIds; if (!ids.some((x) => WANT.test(x)) && !oids.some((x) => WANT.test(x))) continue; out.stops++;
  const rec = { stop: k, pages_then: oids.join('+'), pages_now: ids.join('+'), diffs: [] };
  if (oids.join('+') !== ids.join('+')) rec.diffs.push('the tab names other pages');
  const co = new Set(o.fp.cls); const cn = new Set(n.fp.cls); const gone = [...co].filter((c) => !cn.has(c)); const came = [...cn].filter((c) => !co.has(c)); if (gone.length || came.length) rec.diffs.push(`classes gone: ${gone.slice(0, 12).join(' ') || 'none'}. new: ${came.slice(0, 12).join(' ') || 'none'}`);
  const to = strip(o.fp.card).split(' · '); const tn = strip(n.fp.card).split(' · '); const so = new Set(to); const sn = new Set(tn); const tg = to.filter((x) => !sn.has(x)); const tc = tn.filter((x) => !so.has(x)); if (tg.length || tc.length) rec.diffs.push(`text gone: ${tg.slice(0, 6).join(' / ') || 'none'}. new: ${tc.slice(0, 6).join(' / ') || 'none'}`);
  for (const id of ids) { const page = src.pageById[id]; if (!page) continue; (out.pages[id] ||= 0); out.pages[id]++; page.fields.forEach((f, fi) => { const was = Math.max((o.on[id] || {})[fi] || 0, (o.mine[id] || [])[fi] || 0); const is = Math.max((n.on[id] || {})[fi] || 0, (n.mine[id] || [])[fi] || 0); if (was > 0 && is === 0) rec.diffs.push(`field no longer found: ${id} · ${f.field} · ${f.sel}`); if (was === 0 && is > 0) rec.diffs.push(`field found now, not then: ${id} · ${f.field}`); }); }
  if (rec.diffs.length) out.changed.push(rec);
}
fs.writeFileSync('upkeep.r3.json', JSON.stringify(out, null, 1)); console.log('stops compared', out.stops, 'pages', Object.keys(out.pages).length, 'stops with a difference', out.changed.length);
for (const c of out.changed) console.log(' ', c.stop, '|', c.pages_now, '\n     ', c.diffs.join('\n      ').slice(0, 700));
