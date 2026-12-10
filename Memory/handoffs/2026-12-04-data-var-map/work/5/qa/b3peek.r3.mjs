// Second buddy check: one Life Chapters card looked at closely. usage: node b3peek.r2.mjs <chart> <tier> <height> <short|full> <card number> [field to tap]
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const [chart, tier, h, kind, nArg, field = ''] = process.argv.slice(2); const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const R = await open({ chart, tier, h: Number(h) }); await R.load();
await R.jr(['chapters']); await R.rewind(); if (kind === 'full') await R.click('.lc-full', 0, 900);
for (let k = 1; k < Number(nArg); k++) await R.next(350); await sleep(900);
const dom = await R.page.evaluate(() => { const V = window.__qa.V; const T = window.__qa.T; const pg = [...document.querySelectorAll('.dpp-chapters .dpp-page')].find(V); const walk = (e, d) => { if (!V(e)) return []; const c = e.getAttribute('class') || ''; const me = `${'  '.repeat(d)}${e.tagName.toLowerCase()}${c ? '.' + c.trim().split(/\s+/).join('.') : ''}${e.children.length ? '' : ' "' + T(e).slice(0, 50) + '"'}`; return [me, ...[...e.children].flatMap((x) => walk(x, d + 1))]; }; return pg ? walk(pg, 0).slice(0, 80) : ['no page']; });
const t = await R.tab(IDS); const hook = await R.page.evaluate(() => window.__schemaPage({ probe: true }));
console.log('prog', (await R.fp()).prog, '| tab', t.heads.map((x) => x.id + (x.second ? ' [' + x.second + ']' : '')).join(' + ')); console.log(dom.join('\n'));
console.log('rows:'); for (const r of hook.rows) if (/Underneath|ground|energy reading|Working|Decade line/.test(r.field)) console.log('  ', r.page, '#' + r.fi, r.field, 'on', r.on);
if (field) { const row = t.rows.find((r) => r.binds[0].field === field); if (row) { await R.page.evaluate((key) => { const rw = document.querySelector(`[data-schema-row="${key}"]`); const bar = rw.closest('[data-devbar]'); bar.scrollTop += rw.getBoundingClientRect().top - bar.getBoundingClientRect().top - 120; rw.querySelector('button').click(); }, row.key); await sleep(350); const f = `shots/r3-b3peek-${chart}-${kind}-${nArg}.png`; await R.page.screenshot({ path: f }); console.log('shot', f, '|', await R.page.evaluate((key) => document.querySelector(`[data-schema-row="${key}"] > div > div`).textContent, row.key)); } else console.log('no row', field); }
await R.close(); await closeAll();
