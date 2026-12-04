// Phase 5 buddy check: reads the walk records and judges every stop.
// usage: node analyse.mjs <dir with *.jsonl> [detail]
import fs from 'node:fs'; import path from 'node:path';
import { oracle } from './oracle.mjs';
import { loadSource } from './lib.mjs';
const dir = process.argv[2]; const detail = process.argv[3] || '';
const src = loadSource();
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.jsonl') && f !== 'test.jsonl' && fs.existsSync(path.join(dir, f.replace(/\.jsonl$/, '.log.json'))));
const stat = { stops: 0, right: 0, wrong: 0, untold: 0, rowdiff: 0, hookdiff: 0, earlyStale: 0, lateStale: 0, slow: 0, none: 0 };
const perPage = {}; const wrong = []; const untold = []; const diffs = []; const stale = []; const slow = []; const runs = {}; const errs = []; const walkLogs = []; const mapReqs = [];
const pg = (id) => (perPage[id] ||= { stops: 0, right: 0, wrong: 0, second: 0, runs: new Set(), tiers: new Set(), best: null, mineBest: null });
const fkey = (f) => `${f.field}|${f.vars.map((b) => b.var).join(',')}`;
const lost = []; const shownNotThere = []; const uncovered = {}; const covered = new Set(); const earlyDt = []; const firstNotThere = {}; const selStat = {};
for (const file of files) {
  const L = fs.readFileSync(path.join(dir, file), 'utf8').trim().split('\n').filter(Boolean).map((x) => JSON.parse(x));
  const log = JSON.parse(fs.readFileSync(path.join(dir, file.replace(/\.jsonl$/, '.log.json')), 'utf8'));
  for (const e of log.errs) errs.push(`${log.run} at ${e.at}: ${e.k} ${e.t}`); for (const w of log.walkLog) walkLogs.push(`${log.run}: ${w}`); mapReqs.push(`${log.run}: ${log.reqs.length}`);
  runs[log.run] = { stops: L.length };
  let prev = null; let lastO = null;
  for (const r of L) {
    stat.stops++;
    const fin = r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j;
    const ids = fin.tabIds; const second = fin.second || []; const first = ids.filter((x) => !second.includes(x));
    const tier = r.run.split(':')[1];
    // 1. the tab against the source and the hook, at the late read
    if (r.j.diffs.length) { if (r.again && !r.again.diffs.length) { stat.slow++; slow.push(`${r.run} ${r.label}: at ${r.dt} ms ${r.j.diffs[0].slice(0, 140)}, right at ${r.again.dt} ms`); } else { const d = (r.again || r.j).diffs; if (d.some((x) => /^(ids|rows):/.test(x) || /hook/.test(x))) stat.hookdiff++; if (d.some((x) => !/^(ids|rows):/.test(x) && !/hook/.test(x))) stat.rowdiff++; diffs.push(`${r.run} ${r.label}: ${d.slice(0, 3).join(' || ').slice(0, 400)}`); } }
    // 2. the page: the checker's telling against the tab
    let o = oracle(r); let verdict = 'right'; let why = '';
    const reader = r.label.replace(/ (card|workings) \d+$/, '');
    if (o && o.packed && o.blocks && !o.blocks.length && lastO && lastO.reader === reader && lastO.blocks.length) { o = { ...o, blocks: [lastO.blocks[lastO.blocks.length - 1]], inherited: true }; stat.inherited = (stat.inherited || 0) + 1; }
    if (o && o.packed && o.blocks && o.blocks.length) lastO = { reader, blocks: o.blocks };
    if (!o || o.blocks == null) { verdict = 'untold'; }
    else if (!o.blocks.length) { if (ids.length) { verdict = 'wrong'; why = `the checker sees no page of the map, the tab shows ${ids}`; } else stat.none++; }
    else {
      const allowed = new Set([...o.blocks, ...(o.extra || [])]);
      if (!ids.length) { verdict = 'wrong'; why = `the tab shows no page, the checker sees ${o.blocks}`; }
      else if (ids.some((x) => !allowed.has(x))) { verdict = 'wrong'; why = `the tab shows ${ids.join('+')}, the checker sees ${o.blocks.join('+')}`; }
      else if (!o.set && first[0] !== o.blocks[0]) { verdict = 'wrong'; why = `the tab leads with ${first[0]}, the checker's first block is ${o.blocks[0]} (blocks ${o.blocks.join('+')})`; }
      else if (o.set && !o.packed && first.length !== o.blocks.length && !(r.exp && r.exp.codex)) { verdict = 'wrong'; why = `the tab shows ${ids.join('+')}, the checker sees ${o.blocks.join('+')}`; }
    }
    // a sheet names the page under it
    if (verdict === 'right' && r.exp && r.exp.under && !(fin.under || []).includes(r.exp.under)) { verdict = 'wrong'; why = `sheet ${r.exp.id}: the page under it is named ${JSON.stringify(fin.under)}, not ${r.exp.under}`; }
    if (r.exp && r.exp.add) { verdict = ids.length === 1 && /^compat\.add\./.test(ids[0]) ? 'right' : 'wrong'; why = verdict === 'wrong' ? `add a person: the tab shows ${ids}` : ''; r.addId = ids[0]; }
    if (verdict === 'right') { stat.right++; } else if (verdict === 'wrong') { stat.wrong++; wrong.push(`${r.run} ${r.label} (${r.fp.hash}/${r.fp.screen}/${r.fp.leaf || ''} ${r.fp.prog || ''}): ${why}`); } else { stat.untold++; untold.push(`${r.run} ${r.label}: tab ${ids.join('+')} | leaf ${r.fp.leaf} screen ${r.fp.screen} hash ${r.fp.hash} | ${r.fp.heads.slice(0, 3).join(' / ')}`); }
    for (const id of ids) { const p = pg(id); p.stops++; p.runs.add(r.run); p.tiers.add(tier); if (second.includes(id)) p.second++; if (verdict === 'right') p.right++; if (verdict === 'wrong') p.wrong++; }
    // coverage: which fields of the source the tab showed, compared equal (a stop with no difference)
    if (!(r.again || r.j).diffs.length || (r.again && !r.again.diffs.length)) for (const id of ids) { const page = src.pageById[id]; const only = fin.pages[id] && fin.pages[id].only; const cut = !only && (page.kind === 'catalogue' || page.kind === 'art') && page.fields.some((x) => x.singleton); page.fields.forEach((f, fi) => { if (only ? only.includes(fi) : (!cut || f.singleton)) covered.add(`${id}#${fi}`); }); }
    if (prev != null && prev !== ids.join('+')) { stat.changes = (stat.changes || 0) + 1; if (r.early.ids.join('+') !== ids.join('+')) { stat.changesEarlyStale = (stat.changesEarlyStale || 0) + 1; earlyDt.push(r.early.dt); } }
    // 3. stale: the early read (about 250 ms after the last step) and the late read
    if (prev && r.early.ids.join('+') !== ids.join('+')) { stat.earlyStale++; stale.push({ run: r.run, label: r.label, dt: r.early.dt, early: r.early.ids.join('+') || 'none', late: ids.join('+'), sameAsPrev: r.early.ids.join('+') === prev }); }
    prev = ids.join('+');
    // 4. blocks the checker sees that the tab does not name, and second blocks
    if (o && o.blocks && o.packed) for (const b of o.blocks) if (!ids.includes(b)) {
      // which of its fields does the checker find on the page that no named page lists?
      (r.missBlocks ||= []).push(b);
    }
    // 5. selectors: the hook's count and the checker's own, at best over the walk
    for (const id of ids) { const page = src.pageById[id]; const mine = r.mine[id] || []; const on = r.on[id] || {}; page.fields.forEach((f, fi) => { const k = `${id}#${fi}`; const s = (selStat[k] ||= { hook: null, mine: -9, seen: 0 }); s.seen++; if (on[fi] != null) s.hook = Math.max(s.hook ?? 0, on[fi]); if (mine[fi] != null) s.mine = Math.max(s.mine, mine[fi]); }); }
    // second blocks: a field shown must be on the page, a field on the page must be shown or listed above
    for (const id of second) {
      const page = src.pageById[id]; const only = (fin.pages && fin.pages[id] && fin.pages[id].only) || []; const mine = r.mine[id] || [];
      const have = new Set(ids.slice(0, ids.indexOf(id)).flatMap((x) => src.pageById[x].fields.map(fkey)));
      page.fields.forEach((f, fi) => { const shown = only.includes(fi); if (shown && mine[fi] === 0) shownNotThere.push(`${r.run} ${r.label}: ${id} shows "${f.field}", the checker finds no element`); if (!shown && mine[fi] > 0 && !have.has(fkey(f))) lost.push(`${r.run} ${r.label}: ${id} "${f.field}" is on the page (${mine[fi]}) and not shown`); });
    }
    if (ids.length && Object.keys(r.mine || {}).length > ids.length) {
      const keys = new Set(ids.flatMap((x) => src.pageById[x].fields.map(fkey))); const sels = new Set(ids.flatMap((x) => src.pageById[x].fields.map((f) => f.sel)));
      for (const q of Object.keys(r.mine)) { if (ids.includes(q)) continue; if (!(o && o.blocks && o.blocks.includes(q))) continue; const page = src.pageById[q]; const un = page.fields.filter((f, fi) => r.mine[q][fi] > 0 && !keys.has(fkey(f)) && !sels.has(f.sel));
        if (un.length) { const k = `${ids.join('+')} <- ${q}`; const u = (uncovered[k] ||= { stops: 0, fields: {}, example: `${r.run} ${r.label}` }); u.stops++; for (const f of un) u.fields[f.field] = (u.fields[f.field] || 0) + 1; } }
    }
    if (r.missBlocks && !r.mine[r.missBlocks[0]]) for (const b of r.missBlocks) { const page = src.pageById[b]; const have = new Set(ids.flatMap((x) => src.pageById[x].fields.map(fkey))); const adds = page.fields.filter((f) => !have.has(fkey(f))); if (adds.length) lost.push(`${r.run} ${r.label}: block ${b} is on the page by the checker's eyes and the tab does not name it (tab ${ids.join('+')}). It would add ${adds.length} fields: ${adds.slice(0, 3).map((f) => f.field).join(' / ')}`); }
    if (detail && new RegExp(detail).test(r.label + ' ' + r.run)) console.log(`${r.run} | ${r.label} | ${r.fp.leaf || r.fp.hash} ${r.fp.prog || ''} g:${r.fp.guide || ''} | tab ${ids.join('+')} ${second.length ? '(2nd ' + second + ')' : ''} | checker ${o && o.blocks ? o.blocks.join('+') : '?'} | ${verdict} | early ${r.early.ids.join('+')}@${r.early.dt}`);
  }
}
const out = { stat, runs, pagesReached: Object.keys(perPage).length, pagesNeverReached: src.pages.map((p) => p.id).filter((id) => !perPage[id]), perPage: Object.fromEntries(Object.entries(perPage).map(([k, v]) => [k, { stops: v.stops, right: v.right, wrong: v.wrong, second: v.second, runs: [...v.runs], tiers: [...v.tiers] }])), wrong, untold, diffs, slow, stale, lost, shownNotThere, uncovered, errs, walkLogs, mapReqs };
// selectors
const sel = { fields: 0, walked: 0, found: 0, notFound: 0, noSel: 0, disagree: [], byPage: {} };
for (const p of src.pages) p.fields.forEach((f, fi) => { sel.fields++; const s = selStat[`${p.id}#${fi}`]; const bp = (sel.byPage[p.id] ||= { fields: 0, walked: 0, found: 0, not: [] }); bp.fields++; if (!s) return; sel.walked++; bp.walked++; if (!f.sel || /^\(from code\)/.test(f.sel)) { sel.noSel++; bp.not.push(`${f.field} (no selector)`); return; } if ((s.hook || 0) > 0) { sel.found++; bp.found++; } else { sel.notFound++; bp.not.push(f.field); } if (((s.hook || 0) > 0) !== (s.mine > 0)) sel.disagree.push(`${p.id} "${f.field}": the tab's reader ${s.hook}, the checker's ${s.mine} | ${f.sel}`); });
out.sel = sel;
// coverage totals
const cov = { fields: 0, bindings: 0, to_write: 0, per_year_sign: 0, no_axis: 0, flagged: 0, locked: 0, all_shown: 0, singleton: 0 }; const tot = { ...cov };
for (const p of src.pages) p.fields.forEach((f, fi) => { const c = covered.has(`${p.id}#${fi}`); const add = (o) => { o.fields++; o.bindings += f.vars.length; for (const b of f.vars) { const v = src.vars[b.var] || {}; if (b.axis === 'NONE') o.no_axis++; else { if (v.to_write != null && v.to_write !== b.count) o.to_write++; if (b.per || v.per) o.per_year_sign++; } if ((b.flags || []).length) o.flagged++; } if ((f.locked_for || []).length) o.locked++; if (f.all_shown) o.all_shown++; if (f.singleton) o.singleton++; }; add(tot); if (c) add(cov); });
out.coverage = { shown_and_equal: cov, source: tot }; out.early = { changes: stat.changes, still_old_at_the_early_read: stat.changesEarlyStale, early_read_ms: earlyDt.length ? [Math.min(...earlyDt), Math.max(...earlyDt)] : null };
out.selByPage = Object.fromEntries(Object.entries(sel.byPage).map(([k, v]) => [k, { fields: v.fields, walked: v.walked, found: v.found, not_found: v.not }]));
fs.writeFileSync(path.join(dir, 'analysis.json'), JSON.stringify(out, null, 1));
console.log('coverage', JSON.stringify(out.coverage)); console.log('early', JSON.stringify(out.early));

console.log(JSON.stringify(stat)); console.log('pages reached', out.pagesReached, 'never reached', out.pagesNeverReached.join(', '));
console.log('wrong', wrong.length); for (const w of wrong.slice(0, 40)) console.log('  W ' + w);
console.log('untold', untold.length); for (const w of untold.slice(0, 12)) console.log('  U ' + w);
console.log('row or hook differences that stay', diffs.length); for (const w of diffs.slice(0, 12)) console.log('  D ' + w);
console.log('slow (wrong at the late read, right 1.5 s later)', slow.length); for (const w of slow.slice(0, 8)) console.log('  S ' + w);
console.log('early read differs from the late read', stale.length, 'of which still the page before', stale.filter((s) => s.sameAsPrev).length);
console.log('second blocks: fields lost', lost.length, 'fields shown and not there', shownNotThere.length); for (const w of lost.slice(0, 10)) console.log('  L ' + w); for (const w of shownNotThere.slice(0, 6)) console.log('  N ' + w);
console.log('blocks on the page by the checker that the tab does not name, with elements of theirs that no named page lists:', Object.keys(uncovered).length, 'pairs'); for (const [k, u] of Object.entries(uncovered).sort((a, b) => b[1].stops - a[1].stops).slice(0, 25)) console.log('  X ' + k + ' | stops ' + u.stops + ' | ' + Object.entries(u.fields).slice(0, 4).map(([f, n]) => f + ' ' + n).join(' / ') + ' | e.g. ' + u.example);
console.log('selectors: fields', sel.fields, 'on a walked page', sel.walked, 'found', sel.found, 'not found', sel.notFound, 'no selector', sel.noSel, 'the two readers disagree', sel.disagree.length);
console.log('errors', errs.length, errs.slice(0, 5)); console.log('could not', walkLogs.length, walkLogs.slice(0, 10));
