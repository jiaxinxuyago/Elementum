// Second buddy check: the first check's chapters-lost.mjs, with the tab's own mend applied to the checker's copy of the source
// (the three fields of a chapter's reading listed on guidance.chapters.sections too), and the 17 wrong stops of the first check by name.
// usage: node chapters-lost.r2.mjs <dir of the new records> <dir of the first check's records>
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs';
const [dir, oldDir] = process.argv.slice(2); const src = loadSource();
{ const from = src.pageById['guidance.chapters.chapter']; const to = src.pageById['guidance.chapters.sections']; for (const name of ['Underneath heading of the chapter', 'Chapter energy reading', 'Chapter ground line']) { const f = from.fields.find((x) => x.field === name); if (f && !to.fields.some((x) => x.field === name)) to.fields.push(f); } }
const V = { energy: 'tpl_chapters · ENERGY · chapter', under: 'tpl_chapters · TEMPLATED · ground', working: 'tpl_chapters · ENERGY · chapter_manual' };
const read = (d) => { const m = []; for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.jsonl') && fs.existsSync(path.join(d, x.replace(/\.jsonl$/, '.log.json'))))) for (const l of fs.readFileSync(path.join(d, f), 'utf8').trim().split('\n')) m.push(JSON.parse(l)); return m; };
const fin = (r) => (r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j);
const N = read(dir); const stat = {}; const lostNow = [];
for (const r of N) {
  if (r.fp.leaf !== 'chapters' || !r.fp.card) continue; const f = (r.again && r.again.tabIds.length ? r.again : r.j); const h = r.run.split(':')[2];
  const shown = new Set(); for (const id of f.tabIds) { const p = src.pageById[id]; const only = f.pages[id] && f.pages[id].only; p.fields.forEach((fl, fi) => { if (!only || only.includes(fi)) for (const b of fl.vars) shown.add(b.var); }); }
  for (const [k, re] of [['energy', / · The energy · /], ['under', / · Underneath · /], ['working', / · Working with it · /]]) { if (!re.test(r.fp.card)) continue; const s = (stat[`${k} at ${h}`] ||= { stops: 0, listed: 0, lost: 0 }); s.stops++; if (shown.has(V[k])) s.listed++; else { s.lost++; lostNow.push(`${r.run} ${r.label} (${r.fp.prog}): "${k}" on the card, tab ${f.tabIds.join('+')}`); } }
}
console.log('where the card holds a chapter section, the tab lists its variable:'); console.log(JSON.stringify(stat)); for (const e of lostNow) console.log('  LOST ' + e);
// the 17 wrong stops of the first check, by name, in the new records
const WRONG = JSON.parse(fs.readFileSync('analysis.json', 'utf8')).wrong.map((w) => w.match(/^(\S+) (.*?) \(/).slice(1, 3));
const byKey = Object.fromEntries(N.map((r) => [r.run.split(':').slice(0, 3).join(':') + ' | ' + r.label, r])); const O = oldDir ? Object.fromEntries(read(oldDir).map((r) => [r.run.split(':').slice(0, 3).join(':') + ' | ' + r.label, r])) : {};
let right = 0; const rows = [];
for (const [run, label] of WRONG) {
  const k = run.split(':').slice(0, 3).join(':') + ' | ' + label; const r = byKey[k]; const o = O[k];
  if (!r) { rows.push(`${k}: not in the new records`); continue; }
  const f = (r.again && r.again.tabIds.length ? r.again : r.j); const sameCard = o ? (o.fp.card || '').slice(0, 300) === (r.fp.card || '').slice(0, 300) : null;
  const shown = new Set(); const names = new Set(); for (const id of f.tabIds) { const p = src.pageById[id]; const only = f.pages[id] && f.pages[id].only; p.fields.forEach((fl, fi) => { if (!only || only.includes(fi)) { names.add(fl.field); for (const b of fl.vars) shown.add(b.var); } }); }
  let ok; let why;
  if (r.fp.leaf === 'chapters') { const need = [['energy', / · The energy · /], ['under', / · Underneath · /]].filter(([, re]) => re.test(r.fp.card)).map(([x]) => x); ok = f.tabIds.length > 0 && need.length > 0 && need.every((x) => shown.has(V[x])); why = `card holds ${need.join(' and ')}, tab ${f.tabIds.join('+')} (${[...shown].filter((v) => Object.values(V).includes(v)).length} of the chapter's variables listed)`; }
  else { ok = f.tabIds.join('+') === 'almanac.month.sits.open' && /Advice/.test(r.fp.card) && names.has(src.pageById['almanac.month.sits.open'].fields.find((x) => /advice/i.test(x.field)).field); why = `card "${r.fp.card.slice(0, 60)}", tab ${f.tabIds.join('+') || 'none'}`; }
  if (ok) right++; rows.push(`${ok ? 'right' : 'WRONG'} | ${k} | same card as the first check: ${sameCard} | ${why}`);
}
console.log(`the first check's wrong stops: ${WRONG.length}. Right now: ${right}`); for (const x of rows) console.log('  ' + x);
