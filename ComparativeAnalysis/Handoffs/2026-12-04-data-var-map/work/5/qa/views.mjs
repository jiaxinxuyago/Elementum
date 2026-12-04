// Phase 5 buddy check, check 5: the Axes view and the Flags view, read through the DOM and compared with the source.
// usage: node views.mjs <out.json>
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const out = process.argv[2];
const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const R = await open({ chart: 'A', tier: 'advisor' }); await R.load();
await R.jr(['catalogue']);
const res = { axes: {}, search: [], flags: {}, jumps: null, picker: {}, problems: [] };
const P = (s) => { res.problems.push(s); };

// ---- what the source says
const fieldsOnAxis = {}; const specialFields = {};
for (const p of src.pages) p.fields.forEach((f, fi) => { const seen = new Set(); const seenS = new Set(); for (const b of f.vars) { if (!seen.has(b.axis)) { seen.add(b.axis); (fieldsOnAxis[b.axis] ||= []).push(`${p.id}#${fi}`); } if ((b.flags || []).includes('SPECIAL_FAMILY') && !seenS.has(b.axis)) { seenS.add(b.axis); (specialFields[b.axis] ||= []).push(`${p.id}#${fi}`); } } });
const varsOnAxis = {}; for (const v of src.varsList) (varsOnAxis[v.axis] ||= []).push(v.id);
const FLAGLABEL = { NEW_AXIS: 'new axis', SPECIAL_FAMILY: 'special family', NOT_IN_STATION: 'not in station', COUNT_UNPROVEN: 'count not proven', AXIS_CHANGED: 'axis changed', NO_DOOR: 'no door' };
const NEWTIER = { to_write: 'to write', to_home: 'to home', part_only: 'part only' };
const writtenOf = (v) => (v.type === 'metric' || v.type === 'derived' ? 'worked out in code' : `${v.written ?? 0} of ${v.units ?? 0} ${v.type === 'icon' || v.type === 'image' ? 'made' : 'written'}`);

// ---- the Axes view
await R.barBtn(/^Axes · /).click(); await sleep(400);
const axesDom = await R.page.evaluate(async () => {
  const T = window.__qa.T; const bar = document.querySelector('[data-devbar="panel"]');
  const tick = () => new Promise((r) => setTimeout(r, 0));
  const count = T([...bar.querySelectorAll('div')].find((d) => d.children.length === 0 && /of \d+ axis families/.test(d.textContent)));
  const rows = [...bar.querySelectorAll('button[aria-expanded]')];
  const outp = [];
  for (let i = 0; i < rows.length; i++) {
    const b = [...bar.querySelectorAll('button[aria-expanded]')][i];
    const o = { head: T(b.children[0].children[0]), name: T(b.children[0].children[1]), chips: [...b.children[1].children].map(T) };
    b.click(); await tick();
    const det = b.nextElementSibling;
    if (det) {
      o.kv = {}; for (const g of det.querySelectorAll(':scope > div')) { if (g.style.display === 'grid' && g.children.length === 2) o.kv[T(g.children[0])] = T(g.children[1]); }
      o.titles = [...det.querySelectorAll(':scope > div')].filter((d) => /Variables homed here|Fields that use it/.test(d.textContent) && d.style.textTransform === 'uppercase').map(T);
      o.vars = [...det.querySelectorAll(':scope > div')].filter((d) => d.style.display !== 'grid' && d.style.textTransform !== 'uppercase' && d.children.length >= 3).map((d) => ({ id: T(d.children[0]), type: T(d.children[1]), state: T(d.children[2]) }));
      const all = [...det.querySelectorAll(':scope > button')].find((x) => /^all \d+$/.test(T(x))); if (all) { all.click(); await tick(); }
      o.jumps = [...det.querySelectorAll('button[title="Open this page in the picker"]')].map((j) => ({ page: T(j.children[0]), v: T(j.children[j.children.length - 1]), t: T(j) }));
    }
    const b2 = [...bar.querySelectorAll('button[aria-expanded]')][i]; b2.click(); await tick();
    outp.push(o);
  }
  return { count, rows: outp };
});
res.axes.count = axesDom.count; res.axes.rows = axesDom.rows.length;
if (axesDom.rows.length !== src.axesList.length) P(`Axes view: ${axesDom.rows.length} rows for ${src.axesList.length} axes`);
let axOk = 0;
src.axesList.forEach((a, i) => {
  const r = axesDom.rows[i]; const d = [];
  if (!r) { P(`axis ${a.id}: no row`); return; }
  const uses = (fieldsOnAxis[a.id] || []).length; const vars = varsOnAxis[a.id] || [];
  if (r.head !== `${a.display || a.id} × ${a.count}`) d.push(`head "${r.head}" for "${a.display || a.id} × ${a.count}"`);
  if (r.name !== a.name) d.push(`name "${r.name}" for "${a.name}"`);
  const chips = [a.kind]; if (a.new_axis_tier) chips.push(`new · ${NEWTIER[a.new_axis_tier]}`);
  for (const f of a.flags || []) if (f !== 'NEW_AXIS' || !a.new_axis_tier) chips.push(FLAGLABEL[f] || f);
  if (a.status && a.status !== 'live') chips.push(a.status);
  chips.push(`${uses} ${uses === 1 ? 'field' : 'fields'} · ${vars.length} ${vars.length === 1 ? 'variable' : 'variables'}`);
  if (JSON.stringify(r.chips) !== JSON.stringify(chips)) d.push(`chips ${JSON.stringify(r.chips)} for ${JSON.stringify(chips)}`);
  if (!r.kv) d.push('does not open'); else {
    if (r.kv.id !== a.id) d.push(`id ${r.kv.id}`);
    const of = (a.of || []).join(' × '); if ((r.kv['made of'] || '') !== of) d.push(`made of "${r.kv['made of']}" for "${of}"`);
    // members: the list, or over thirty the rule and samples
    const m = r.kv.members || '';
    if (Array.isArray(a.members) && a.count <= 30) { if (m !== (a.members.join(', ') || 'none listed')) d.push(`members "${m.slice(0, 80)}" for "${a.members.join(', ').slice(0, 80)}"`); }
    else {
      const rule = a.members_rule || null; const sample = a.members_sample || (Array.isArray(a.members) ? a.members : []);
      const [ruleShown, listShown] = m.includes('. For example: ') ? [m.slice(0, m.lastIndexOf('. For example: ')), m.slice(m.lastIndexOf('. For example: ') + 15)] : [null, m];
      const shownList = listShown.split(', ').filter(Boolean);
      if (rule && ruleShown !== rule) d.push(`members rule "${(ruleShown || '').slice(0, 90)}" for "${rule.slice(0, 90)}"`);
      if (!rule && !ruleShown && a.count > 30) d.push('over thirty members and no rule shown');
      if (!rule && ruleShown) d.rule_note = ruleShown.slice(0, 120);
      if (listShown === "none listed" && !sample.length) { (res.axes.rule_no_sample ||= []).push(a.id); } else if (a.members_sample ? JSON.stringify(shownList) !== JSON.stringify(a.members_sample.map(String)) : !shownList.every((x) => sample.map(String).includes(x))) d.push(`members samples "${listShown.slice(0, 80)}" for ${JSON.stringify(sample.slice(0, 6))}`);
      if (a.count > 30 && shownList.length > 30) d.push(`${shownList.length} members listed for an axis over thirty`);
    }
    if ((r.kv.basis || '') !== (a.basis || '')) d.push(`basis differs: "${(r.kv.basis || '').slice(0, 60)}"`);
    const folder = a.station_folder ? `templates/by_axis/json/${a.station_folder}` : 'no station folder'; if (r.kv.folder !== folder) d.push(`folder "${r.kv.folder}" for "${folder}"`);
    if (!r.titles.includes(`Variables homed here · ${vars.length}`)) d.push(`variables title ${r.titles} for ${vars.length}`);
    if (!r.titles.includes(`Fields that use it · ${uses}`)) d.push(`fields title ${r.titles} for ${uses}`);
    if (JSON.stringify(r.vars.map((x) => x.id).sort()) !== JSON.stringify([...vars].sort())) d.push(`variables ${r.vars.length} listed for ${vars.length}`);
    for (const x of r.vars) { const v = src.vars[x.id]; if (!v) continue; if (x.type !== v.type) d.push(`${x.id} type ${x.type} for ${v.type}`); if (x.state !== `${v.status}, ${writtenOf(v)}`) d.push(`${x.id} state "${x.state}" for "${v.status}, ${writtenOf(v)}"`); }
    if (r.jumps.length !== uses) d.push(`fields listed ${r.jumps.length} for ${uses}`);
    const exp = (fieldsOnAxis[a.id] || []).map((k) => { const [pid, fi] = k.split('#'); return `${pid}|${src.pageById[pid].fields[fi].field}`; }).sort();
    const got = r.jumps.map((j) => `${j.page}|${j.t.slice(`${j.page} · `.length, j.t.length - ` - ${j.v}`.length)}`).sort();
    if (JSON.stringify(exp) !== JSON.stringify(got)) d.push(`fields differ: first ${got.find((x, k) => x !== exp[k])} for ${exp.find((x, k) => x !== got[k])}`);
  }
  if (d.length) { for (const x of d) P(`axis ${a.id}: ${x}`); } else axOk++;
  if (d.rule_note) (res.axes.rule_notes ||= []).push(`${a.id}: ${d.rule_note}`);
});
res.axes.equal = axOk;

// ---- search: by id, by name, by member
const search = async (q) => {
  await R.page.locator('[data-devbar="panel"] input[type="search"]').fill(q); await sleep(150);
  return R.page.evaluate(() => { const T = window.__qa.T; const bar = document.querySelector('[data-devbar="panel"]'); return { count: T([...bar.querySelectorAll('div')].find((d) => d.children.length === 0 && /of \d+ axis families/.test(d.textContent))), heads: [...bar.querySelectorAll('button[aria-expanded]')].map((b) => T(b.children[0].children[0])) }; });
};
const expSearch = (q, full) => src.axesList.filter((a) => { const s = q.toLowerCase(); const mem = full ? (a.members || a.members_sample || []) : (a.count > 30 || !Array.isArray(a.members) ? (a.members_sample || (a.members || []).slice(0, 3).concat((a.members || []).slice(-1))) : a.members); return a.id.toLowerCase().includes(s) || String(a.display || '').toLowerCase().includes(s) || String(a.name || '').toLowerCase().includes(s) || mem.some((m) => String(m).toLowerCase().includes(s)); }).map((a) => `${a.display || a.id} × ${a.count}`);
for (const [kind, q] of [['id', 'STEM_BAND'], ['id', 'jiazi'], ['id', 'FUNCTION_MEASURE'], ['display', 'STEM·BAND'], ['name', 'hexagram'], ['name', 'sixty signs'], ['name', 'Day Master by condition'], ['member', '甲_balanced'], ['member', 'Overfueled'], ['member', '丙午'], ['member', '癸亥'], ['member', 'wealth'], ['none', 'zzzz']]) {
  const g = await search(q); const e = expSearch(q, false); const eFull = expSearch(q, true);
  const ok = JSON.stringify(g.heads) === JSON.stringify(e);
  res.search.push({ kind, q, shown: g.heads.length, count: g.count, source_what_the_tab_holds: e.length, source_every_member: eFull.length, ok, missed_by_samples: eFull.filter((x) => !g.heads.includes(x)) });
  if (!ok) P(`search "${q}" (${kind}): tab ${g.heads.length} rows, source ${e.length}: ${g.heads.filter((x) => !e.includes(x)).concat(e.filter((x) => !g.heads.includes(x))).slice(0, 5)}`);
}
await search('');

// ---- the Flags view
await R.barBtn(/^Flags$/).click(); await sleep(300);
const flagsDom = await R.page.evaluate(async () => {
  const T = window.__qa.T; const bar = document.querySelector('[data-devbar="panel"]'); const tick = () => new Promise((r) => setTimeout(r, 0));
  const FOLD = /^[▸▾] (New axes: content to write|New axes: written, in need of a name and a home|New axes: a part of a compound only|Special families and their fields|Count not proven|Axis changed since the old map|Text a reader sees that is not in the station)/;
  const folds = () => [...bar.querySelectorAll('button[aria-expanded]')].filter((b) => FOLD.test(T(b)));
  const outp = [];
  for (let i = 0; i < folds().length; i++) {
    let f = folds()[i]; const o = { label: T(f.children[0]).replace(/^[▸▾] /, ''), count: T(f.children[1]), openAtFirst: f.getAttribute('aria-expanded') === 'true', axes: [], jumps: [], text: null };
    if (!o.openAtFirst) { f.click(); await tick(); f = folds()[i]; }
    const body = f.nextElementSibling;
    const axisBtns = () => [...folds()[i].nextElementSibling.querySelectorAll('button[aria-expanded]')];
    for (let k = 0; k < axisBtns().length; k++) {
      let b = axisBtns()[k]; const a = { head: T(b.children[0].children[0]), name: T(b.children[0].children[1]), line: T(b.children[1]) };
      b.click(); await tick(); b = axisBtns()[k];
      const det = b.nextElementSibling;
      a.jumps = det ? [...det.querySelectorAll('button[title="Open this page in the picker"]')].map((j) => ({ page: T(j.children[0]), v: T(j.children[j.children.length - 1]), t: T(j) })) : null;
      a.none = det ? /No field of a page is bound to it/.test(det.textContent) : false;
      a.toWrite = det ? T([...det.querySelectorAll(':scope > div')].find((d) => /^To write:/.test(T(d)))) : null;
      b.click(); await tick();
      o.axes.push(a);
    }
    if (!o.axes.length && body) { o.jumps = [...body.querySelectorAll('button[title="Open this page in the picker"]')].map((j) => ({ page: T(j.children[0]), v: T(j.children[j.children.length - 1]), t: T(j) })); o.text = T(body).slice(0, 3000); }
    f = folds()[i]; if (!o.openAtFirst) { f.click(); await tick(); }
    outp.push(o);
  }
  return outp;
});
const fold = (re) => flagsDom.find((f) => re.test(f.label));
const tierAxes = (t) => src.axesList.filter((a) => (a.flags || []).includes('NEW_AXIS') && a.new_axis_tier === t);
for (const [t, re] of [['to_write', /content to write/], ['to_home', /name and a home/], ['part_only', /part of a compound only/]]) {
  const f = fold(re); const exp = tierAxes(t);
  res.flags[t] = { count_shown: f && f.count, rows: f && f.axes.length, source: exp.length, open_at_first: f && f.openAtFirst };
  if (!f) { P(`Flags: no fold for ${t}`); continue; }
  if (Number(f.count) !== exp.length || f.axes.length !== exp.length) P(`Flags ${t}: count ${f.count}, rows ${f.axes.length}, source ${exp.length}`);
  exp.forEach((a, i) => { const r = f.axes[i]; if (!r) return; if (r.head !== `${a.display || a.id} × ${a.count}`) P(`Flags ${t} row ${i}: "${r.head}" for ${a.id}`); const uses = (fieldsOnAxis[a.id] || []).length; const nv = (varsOnAxis[a.id] || []).length; const due = (varsOnAxis[a.id] || []).filter((v) => ['planned', 'partial'].includes(src.vars[v].status)).length; const line = `${uses} ${uses === 1 ? 'field' : 'fields'} · ${nv} ${nv === 1 ? 'variable' : 'variables'}${due ? ` · ${due} to write` : ''}`; if (r.line !== line) P(`Flags ${t} ${a.id}: line "${r.line}" for "${line}"`); if ((r.jumps || []).length !== uses) P(`Flags ${t} ${a.id}: ${r.jumps && r.jumps.length} fields listed for ${uses}`); });
}
{
  const f = fold(/Special families/);
  const flaggedAxes = src.axesList.filter((a) => (a.flags || []).includes('SPECIAL_FAMILY')).map((a) => a.id);
  const ids = [...new Set([...flaggedAxes, ...Object.keys(specialFields)])];
  const nFields = ids.reduce((s, id) => s + (specialFields[id] || []).length, 0);
  res.flags.special = { count_shown: f && f.count, rows: f && f.axes.length, source_axes_flagged: flaggedAxes.length, source_axes_with_a_flagged_binding: Object.keys(specialFields).length, source_union: ids.length, source_fields: nFields, bindings_flagged_on_an_axis_not_flagged: Object.keys(specialFields).filter((x) => !flaggedAxes.includes(x)), flagged_axes_with_no_flagged_field: flaggedAxes.filter((x) => !(specialFields[x] || []).length).length };
  if (!f) P('Flags: no special families fold'); else {
    if (f.count !== `${ids.length} axes · ${nFields} fields`) P(`Flags special: count "${f.count}" for "${ids.length} axes · ${nFields} fields"`);
    const byHead = Object.fromEntries(f.axes.map((r) => [r.head, r]));
    for (const id of ids) { const a = src.axes[id]; const r = byHead[`${a.display || a.id} × ${a.count}`]; if (!r) { P(`Flags special: no row for ${id}`); continue; }
      const exp = (specialFields[id] || []).map((k) => { const [pid, fi] = k.split('#'); return `${pid}|${src.pageById[pid].fields[fi].field}`; }).sort();
      const got = (r.jumps || []).map((j) => `${j.page}|${j.t.slice(`${j.page} · `.length, j.t.length - ` - ${j.v}`.length)}`).sort();
      if (JSON.stringify(exp) !== JSON.stringify(got)) P(`Flags special ${id}: fields ${got.length} for ${exp.length}`); }
  }
  const un = fold(/Count not proven/); let nUn = 0; for (const p of src.pages) for (const fl of p.fields) for (const b of fl.vars) if ((b.flags || []).includes('COUNT_UNPROVEN')) nUn++;
  res.flags.unproven = { count_shown: un && un.count, source_bindings: nUn, source_axes: src.axesList.filter((a) => (a.flags || []).includes('COUNT_UNPROVEN')).length, source_vars: src.varsList.filter((v) => (v.flags || []).includes('COUNT_UNPROVEN')).length };
  if (un && Number(un.count) !== nUn) P(`Flags count not proven: ${un.count} for ${nUn}`);
  const ch = fold(/Axis changed/); const chA = src.axesList.filter((a) => (a.flags || []).includes('AXIS_CHANGED')).length; const chV = src.varsList.filter((v) => (v.flags || []).includes('AXIS_CHANGED')).length;
  res.flags.changed = { count_shown: ch && ch.count, source: `${chA} axes · ${chV} variables` }; if (ch && ch.count !== `${chA} axes · ${chV} variables`) P(`Flags axis changed: "${ch.count}" for "${chA} axes · ${chV} variables"`);
  const off = fold(/not in the station/); const offV = new Set(); for (const p of src.pages) for (const fl of p.fields) for (const b of fl.vars) if ((b.flags || []).includes('NOT_IN_STATION')) offV.add(b.var);
  res.flags.off = { count_shown: off && off.count, source: `${offV.size} variables`, source_vars_flagged: src.varsList.filter((v) => (v.flags || []).includes('NOT_IN_STATION')).length }; if (off && off.count !== `${offV.size} variables`) P(`Flags not in station: "${off.count}" for "${offV.size} variables"`);
}

// ---- every jump of the Flags view: the page picked, the row opened
const jumps = await R.page.evaluate(async () => {
  const T = window.__qa.T; const bar = document.querySelector('[data-devbar="panel"]'); const tick = () => new Promise((r) => setTimeout(r, 0));
  const FOLD = /^[▸▾] (New axes: content to write|New axes: written, in need of a name and a home|New axes: a part of a compound only|Special families and their fields|Count not proven|Axis changed since the old map|Text a reader sees that is not in the station)/;
  const folds = () => [...bar.querySelectorAll('button[aria-expanded]')].filter((b) => FOLD.test(T(b)));
  const view = (re) => [...bar.querySelectorAll('button[aria-pressed]')].find((b) => re.test(T(b)));
  const outp = []; const nFolds = folds().length;
  const openFold = async (i) => { let f = folds()[i]; if (f.getAttribute('aria-expanded') !== 'true') { f.click(); await tick(); } return folds()[i].nextElementSibling; };
  for (let i = 0; i < nFolds; i++) {
    let body = await openFold(i);
    const nAx = body.querySelectorAll('button[aria-expanded]').length;
    const doJump = async (getBtn, where) => {
      const j = getBtn(); if (!j) return false;
      const want = { page: T(j.children[0]), v: T(j.children[j.children.length - 1]), t: T(j) };
      j.click(); await tick(); await tick();
      const sel = bar.querySelector('select[aria-label="Pick a page of the map"]');
      const openRows = [...bar.querySelectorAll('[data-schema-row]')].filter((r) => r.querySelector(':scope > button').getAttribute('aria-expanded') === 'true');
      const head = [...bar.querySelectorAll('div')].find((d) => d.children.length === 0 && d.style.fontSize === '12px' && T(d) === want.page);
      outp.push({ where, ...want, select: sel ? sel.value : null, view: view(/^Page$/)?.getAttribute('aria-pressed'), follow: view(/^Follow the screen$/)?.getAttribute('aria-pressed'), head: !!head, open: openRows.map((r) => ({ key: r.getAttribute('data-schema-row'), field: T(r.querySelector(':scope > button > div > span')), vars: [...r.querySelectorAll(':scope > button > div')].map((d) => T(d.children[2])).filter(Boolean), inView: (() => { const a = r.getBoundingClientRect(); const b = bar.getBoundingClientRect(); return a.top >= b.top - 2 && a.top <= b.bottom; })() })), picked: /Picked from the list/.test(bar.textContent), nRows: bar.querySelectorAll('[data-schema-row]').length });
      view(/^Flags$/).click(); await tick();
      return true;
    };
    if (nAx === 0) {
      const n = body.querySelectorAll('button[title="Open this page in the picker"]').length;
      for (let k = 0; k < n; k++) { await doJump(() => folds()[i].nextElementSibling.querySelectorAll('button[title="Open this page in the picker"]')[k], `fold ${i}`); await openFold(i); }
    } else {
      for (let a = 0; a < nAx; a++) {
        const openAxis = async () => { const bd = await openFold(i); const b = bd.querySelectorAll('button[aria-expanded]')[a]; if (b.getAttribute('aria-expanded') !== 'true') { b.click(); await tick(); } const b2 = folds()[i].nextElementSibling.querySelectorAll('button[aria-expanded]')[a]; return { head: T(b2.children[0].children[0]), det: b2.nextElementSibling }; };
        let { head, det } = await openAxis();
        const n = det ? det.querySelectorAll('button[title="Open this page in the picker"]').length : 0;
        for (let k = 0; k < n; k++) { const x = await openAxis(); await doJump(() => x.det.querySelectorAll('button[title="Open this page in the picker"]')[k], `fold ${i} · ${head}`); }
        // close the axis again
        const bd = await openFold(i); const b = bd.querySelectorAll('button[aria-expanded]')[a]; if (b && b.getAttribute('aria-expanded') === 'true') { b.click(); await tick(); }
      }
    }
  }
  return outp;
});
let jOk = 0; const jBad = [];
for (const j of jumps) {
  const p = src.pageById[j.page]; const field = j.t.slice(`${j.page} · `.length, j.t.length - ` - ${j.v}`.length);
  const fi = p ? p.fields.findIndex((f) => f.field === field && f.vars.some((b) => b.var === j.v)) : -1;
  const ok = p && fi >= 0 && j.select === j.page && j.view === 'true' && j.follow === 'false' && j.head && j.open.length === 1 && j.open[0].key === `${j.page}#${fi}` && j.open[0].field === field && j.open[0].inView;
  if (ok) jOk++; else jBad.push({ where: j.where, t: j.t, select: j.select, open: j.open, head: j.head, follow: j.follow, fi });
}
res.jumps = { total: jumps.length, right: jOk, wrong: jBad.length, examples: jBad.slice(0, 12) };
if (jBad.length) P(`Flags jumps: ${jBad.length} of ${jumps.length} do not land on the page with the row opened`);

// ---- the page picker and Follow the screen
await R.barBtn(/^Page$/).click(); await sleep(200);
await R.barBtn(/^Follow the screen$/).click(); await sleep(400);
const pick = await R.page.evaluate(() => { const T = window.__qa.T; const s = document.querySelector('[data-devbar="panel"] select'); return { value: s.value, groups: [...s.querySelectorAll('optgroup')].map((g) => ({ label: g.label, n: g.querySelectorAll('option').length })), options: [...s.querySelectorAll('option')].map((o) => o.value), follow: T(document.querySelector('[data-devbar="panel"]')).includes('Picked from the list') }; });
res.picker.groups = pick.groups; res.picker.options = pick.options.length; res.picker.value_when_following = pick.value;
const areas = {}; for (const p of src.pages) (areas[p.area] ||= []).push(p.id);
if (pick.groups.length !== Object.keys(areas).length) P(`picker: ${pick.groups.length} groups for ${Object.keys(areas).length} areas`);
if (pick.options.filter(Boolean).length !== src.pages.length || JSON.stringify(pick.options.filter(Boolean)) !== JSON.stringify(src.pages.map((p) => p.id))) P(`picker: ${pick.options.length} options, not the ${src.pages.length} pages in the source order`);
for (const g of pick.groups) { const m = g.label.match(/\((\d+)\)$/); if (!m || Number(m[1]) !== g.n) P(`picker group ${g.label}: holds ${g.n}`); }
// pick a page that is not on screen, then move in the app, then follow again
const state = () => R.page.evaluate((ids) => { const t = window.__qa.readTab(ids); return { select: t.select, heads: t.heads.map((h) => h.id), msg: t.msg, follow: t.filters.find((f) => f.t === 'Follow the screen')?.on, rows: t.rows.length }; }, IDS);
res.picker.steps = [];
res.picker.steps.push({ step: 'following, on the catalogue', ...(await state()) });
await R.page.locator('[data-devbar="panel"] select').selectOption('almanac.year.zodiac.animal'); await sleep(300);
res.picker.steps.push({ step: 'picked almanac.year.zodiac.animal', ...(await state()) });
await R.jr(['elsec', 'fire', 'fn']); await sleep(600);
res.picker.steps.push({ step: 'moved the app to a function reading, still picked', ...(await state()) });
await R.barBtn(/^Follow the screen$/).click(); await sleep(500);
res.picker.steps.push({ step: 'Follow the screen pressed', ...(await state()) });
await R.next(700);
res.picker.steps.push({ step: 'Next card, following', ...(await state()) });
// a jump from the Flags view turns Follow off: turn it back on
await R.barBtn(/^Flags$/).click(); await sleep(200);
await R.page.evaluate(() => { const b = document.querySelector('[data-devbar="panel"] button[title="Open this page in the picker"]') || (() => { const x = [...document.querySelectorAll('[data-devbar="panel"] button[aria-expanded]')].find((q) => /×/.test(q.textContent)); x.click(); return null; })(); if (b) b.click(); }); await sleep(200);
await R.page.evaluate(() => { const b = document.querySelector('[data-devbar="panel"] button[title="Open this page in the picker"]'); if (b) b.click(); }); await sleep(300);
res.picker.steps.push({ step: 'jumped from the Flags view', ...(await state()) });
await R.barBtn(/^Follow the screen$/).click(); await sleep(500);
res.picker.steps.push({ step: 'Follow the screen pressed after the jump', ...(await state()) });
const fpNow = await R.fp(); res.picker.app_at_end = { hash: fpNow.hash, screen: fpNow.screen, leaf: fpNow.leaf, prog: fpNow.prog };
res.errs = R.errs;
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log(`axes ${res.axes.equal} of ${src.axesList.length} equal the source. search ${res.search.filter((s) => s.ok).length} of ${res.search.length}. flags ${JSON.stringify({ w: res.flags.to_write?.rows, h: res.flags.to_home?.rows, p: res.flags.part_only?.rows, special: res.flags.special?.count_shown })}. jumps ${res.jumps.right} of ${res.jumps.total}. picker ${res.picker.options} options in ${res.picker.groups.length} groups. problems ${res.problems.length}. errors ${R.errs.length}`);
for (const p of res.problems.slice(0, 40)) console.log('  ' + p);
await R.close(); await closeAll();
