// Phase 5 buddy check: the proposed corrections, tried in a temp copy of the app (scratch qa5/fix, dev server on 5204). Nothing in the repo is changed.
// usage: QA_BASE=http://localhost:5204/ node fixcheck.mjs
import { open, closeAll, loadSource, sleep, fs, BASE } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
const look = async (R, step) => { const t = await R.tab(IDS); const fp = await R.fp(); const o = { step, tab: (t.heads || []).map((h) => h.id + (h.second ? ' (second)' : '')), under: t.under, msg: Object.keys(t.msg || {}), fields: t.rows.map((r) => r.binds[0].field), card: (fp.card || '').slice(0, 80) }; out.push(o); return o; };
{ const R = await open({ chart: 'A', tier: 'free', seed: false, schema: false, base: BASE }); await R.load(); await R.openSchema(); await look(R, 'B1 new reader, cold open');
  for (const r of ['app-profile', 'app-reading', 'app-codex']) { await R.go(r, 1100); await look(R, `B4 no chart, ${r}`); } await R.close(); }
{ const R = await open({ chart: 'A', tier: 'advisor', schema: false, base: BASE }); await R.load(); await R.go('app-reading', 900);
  for (const h of ['#/chart-reveal', '#/nowhere', '#/APP-TODAY', '#/app-decade']) { await R.page.goto('about:blank'); await R.page.goto(BASE + h, { waitUntil: 'networkidle' }); await sleep(600); await R.openSchema(); await sleep(900); await look(R, `B1 address ${h}`); } await R.close(); }
{ const R = await open({ chart: 'A', tier: 'advisor', h: 667, base: BASE }); await R.load();
  await R.go('app-today', 700); await R.go('app-month', 950); await R.click('.adb-tile-sits', 0, 950); await R.next(700); await look(R, 'B2 month, how it sits, 2 of 3 at 667');
  await R.jr(['chapters']); for (let k = 0; k < 4; k++) await R.next(450); await sleep(500); const o = await look(R, 'B3 Life Chapters 5 of 19 at 667');
  o.lists_the_chapter_reading = ['Underneath heading of the chapter', 'Chapter energy reading', 'Chapter ground line'].map((f) => `${f}: ${o.fields.includes(f)}`);
  out.push({ errs: R.errs }); await R.close(); }
fs.writeFileSync('fixcheck.r2.json', JSON.stringify(out, null, 1)); for (const o of out) console.log(JSON.stringify({ ...o, fields: o.fields ? o.fields.length : undefined }).slice(0, 420));
await closeAll();
