// Phase 5 buddy check, check 4: the selectors (sel) of the 1,042 fields over the walk. Found, not found, by page, and a guess at why.
// usage: node selectors.mjs <dir with *.jsonl and analysis.json>
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs';
const dir = process.argv[2]; const src = loadSource(); const A = JSON.parse(fs.readFileSync(path.join(dir, 'analysis.json'), 'utf8'));
// every class the walk saw on screen while the tab named a page
const seen = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl') && fs.existsSync(path.join(dir, x.replace(/\.jsonl$/, '.log.json'))))) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').trim().split('\n')) { const r = JSON.parse(l); const fin = r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j; for (const id of fin.tabIds) { const s = (seen[id] ||= new Set()); for (const c of r.fp.cls) s.add(c); } }
// per field: the best count by the tab's own reader (the hook's probe, rows shown only) and by the checker's reader (every field)
const best = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl') && fs.existsSync(path.join(dir, x.replace(/\.jsonl$/, '.log.json'))))) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').trim().split('\n')) { const r = JSON.parse(l); const fin = r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j; for (const id of fin.tabIds) { const page = src.pageById[id]; page.fields.forEach((fl, fi) => { const b = (best[`${id}#${fi}`] ||= { hook: null, mine: null }); const on = (r.on[id] || {})[fi]; if (on != null) b.hook = Math.max(b.hook ?? 0, on); const m = (r.mine[id] || [])[fi]; if (m != null) b.mine = Math.max(b.mine ?? -9, m); }); } }
const T = { fields: 0, on_a_walked_page: 0, resolved: 0, resolved_by_the_tabs_reader: 0, resolved_by_the_checkers_reader_only_row_not_shown: 0, not_resolved: 0, no_selector: 0, tab_no_checker_yes: [], tab_yes_checker_no: [] }; const perPage = {};
for (const p of src.pages) p.fields.forEach((fl, fi) => { T.fields++; const b = best[`${p.id}#${fi}`]; if (!b) return; T.on_a_walked_page++; const pp = (perPage[p.id] ||= { fields: p.fields.length, resolved: 0, not: [] });
  if (!fl.sel || /^\(from code\)/.test(fl.sel)) { T.no_selector++; pp.not.push(fl.field + ' (no selector)'); return; }
  if (b.hook > 0) { T.resolved++; T.resolved_by_the_tabs_reader++; pp.resolved++; if (b.mine === 0) T.tab_yes_checker_no.push(`${p.id} · ${fl.field} · ${fl.sel}`); }
  else if (b.hook == null && b.mine > 0) { T.resolved++; T.resolved_by_the_checkers_reader_only_row_not_shown++; pp.resolved++; }
  else { T.not_resolved++; pp.not.push(fl.field); if (b.hook === 0 && b.mine > 0) T.tab_no_checker_yes.push(`${p.id} · ${fl.field} · ${fl.sel}`); } });
A.selByPage = Object.fromEntries(Object.entries(perPage).map(([k, v]) => [k, { walked: v.fields, found: v.resolved, not_found: v.not }]));
A.sel = { fields: T.fields, walked: T.on_a_walked_page, found: T.resolved, notFound: T.not_resolved, noSel: T.no_selector, disagree: [...T.tab_no_checker_yes.map((x) => 'tab 0, checker finds it: ' + x), ...T.tab_yes_checker_no.map((x) => 'tab finds it, checker 0: ' + x)] };
console.log('totals', JSON.stringify({ ...T, tab_no_checker_yes: T.tab_no_checker_yes.length, tab_yes_checker_no: T.tab_yes_checker_no.length }));
const rows = []; const why = {};
for (const [pid, v] of Object.entries(A.selByPage)) for (const name of v.not_found) {
  const field = src.pageById[pid].fields.find((f) => f.field === name.replace(/ \(no selector\)$/, '')); const sel = field && field.sel; let w;
  if (!sel || /^\(from code\)/.test(sel)) w = 'no selector in the map (read from code)';
  else if (/[[\]]/.test(sel)) w = 'a selector with brackets, read with child steps';
  else {
    const steps = sel.split(/\s*>\s*/); const S = seen[pid] || new Set(); let varies = null; let spaced = steps.some((s) => /\s/.test(s));
    for (const st of steps) { const cl = st.replace(/::.*$/, '').split('.').slice(1).filter((c) => !/[{#~]/.test(c)); if (cl.length >= 2 && S.has(cl[0]) && cl.slice(1).some((c) => !S.has(c))) varies = `${st} (never seen: ${cl.slice(1).filter((c) => !S.has(c)).join(', ')})`; }
    w = spaced ? 'a path with a space in a step, read as one class' : varies ? 'a class that changes with the chart, written as fixed' : 'not met on these charts and tiers, or opens on a tap';
    if (varies) rows.push({ page: pid, field: name, sel, step: varies });
  }
  (why[w] ||= []).push(`${pid} · ${name}`);
}
const byPage = Object.entries(A.selByPage).filter(([, v]) => v.not_found.length).map(([k, v]) => `${k} ${v.found} of ${v.walked}`);
fs.writeFileSync('selectors.r3.json', JSON.stringify({ totals: { fields: A.sel.fields, on_a_walked_page: A.sel.walked, found: A.sel.found, not_found: A.sel.notFound, no_selector: A.sel.noSel, never_on_a_walked_page: A.sel.fields - A.sel.walked }, why: Object.fromEntries(Object.entries(why).map(([k, v]) => [k, { n: v.length, fields: v }])), varies: rows, by_page: A.selByPage, the_two_readers_disagree: A.sel.disagree }, null, 1));
console.log(JSON.stringify({ fields: A.sel.fields, walked: A.sel.walked, found: A.sel.found, notFound: A.sel.notFound, noSel: A.sel.noSel })); for (const [k, v] of Object.entries(why)) console.log(v.length, k); console.log('pages with a field not found:', byPage.length); console.log(byPage.join(' | ').slice(0, 1500));
console.log('a class that changes with the chart:'); for (const r of rows.slice(0, 30)) console.log('  ', r.page, '|', r.field, '|', r.step);
console.log('the two readers disagree', A.sel.disagree.length); for (const d of A.sel.disagree.slice(0, 12)) console.log('  ', d.slice(0, 230));
