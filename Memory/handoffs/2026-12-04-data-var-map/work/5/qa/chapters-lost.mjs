// Phase 5 buddy check: Life Chapters. Where the card holds the chapter's energy reading ("The energy") or its ground line ("Underneath"),
// does a row of the tab carry that variable? usage: node chapters-lost.mjs <dir>
import fs from 'node:fs'; import path from 'node:path'; import { loadSource } from './lib.mjs';
const dir = process.argv[2]; const src = loadSource();
const V = { energy: 'tpl_chapters · ENERGY · chapter', under: 'tpl_chapters · TEMPLATED · ground', working: 'tpl_chapters · ENERGY · chapter_manual', decade: 'tpl_chapters · ENERGY · decade' };
console.log('templates that list each variable:'); for (const [k, v] of Object.entries(V)) console.log('  ', k, v, '->', src.pages.filter((p) => p.fields.some((f) => f.vars.some((b) => b.var === v))).map((p) => p.id.replace('guidance.chapters.', '')).join(', '));
const stat = {}; const ex = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl') && fs.existsSync(path.join(dir, x.replace(/\.jsonl$/, '.log.json'))))) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').trim().split('\n')) {
  const r = JSON.parse(l); if (r.fp.leaf !== 'chapters' || !r.fp.card) continue; const fin = r.again && !r.again.diffs.length && r.again.tabIds.length ? r.again : r.j; const h = r.run.split(':')[2];
  const shownVars = new Set(); for (const id of fin.tabIds) { const p = src.pageById[id]; const only = fin.pages[id] && fin.pages[id].only; p.fields.forEach((fl, fi) => { if (!only || only.includes(fi)) for (const b of fl.vars) shownVars.add(b.var); }); }
  for (const [k, re] of [['energy', / · The energy · /], ['under', / · Underneath · /], ['working', / · Working with it · /]]) { if (!re.test(r.fp.card)) continue; const s = (stat[`${k} at ${h}`] ||= { stops: 0, listed: 0, lost: 0, tabs: {} }); s.stops++; if (shownVars.has(V[k])) s.listed++; else { s.lost++; s.tabs[fin.tabIds.join('+')] = (s.tabs[fin.tabIds.join('+')] || 0) + 1; if (ex.length < 40) ex.push(`${r.run} ${r.label} (${r.fp.prog}): "${k}" on the card, tab ${fin.tabIds.join('+')}`); } }
}
console.log(JSON.stringify(stat, null, 1)); for (const e of ex.slice(0, 14)) console.log('  ' + e);
