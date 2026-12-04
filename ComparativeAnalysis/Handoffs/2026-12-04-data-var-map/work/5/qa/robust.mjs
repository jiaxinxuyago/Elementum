// Phase 5 buddy check, checks 6c and 8: no chart, the first run, a route outside the map, the map file failing,
// the design switch off, the observer's life and its cost while a reader turns.
// usage: node robust.mjs <out.json>
import { open, closeAll, loadSource, sleep, fs, launch } from './lib.mjs';
import crypto from 'node:crypto';
const out = process.argv[2]; const src = loadSource(); const IDS = src.pages.map((p) => p.id); const res = {};
const brief = (t) => ({ ids: (t.heads || []).map((h) => h.id), rows: (t.rows || []).length, msg: t.msg, select: t.select });
// Counts the tab's own observer: every MutationObserver made from SchemaTab.jsx, and whether it is still watching.
const SPY = () => {
  const Real = window.MutationObserver; window.__mo = { made: 0, live: 0, calls: 0, ms: 0 };
  window.MutationObserver = class extends Real {
    constructor(cb) { const mine = /SchemaTab|useOnScreen/.test(new Error().stack || ''); super(mine ? (...a) => { const t = performance.now(); try { return cb(...a); } finally { window.__mo.calls++; window.__mo.ms += performance.now() - t; } } : cb); this.__mine = mine; if (mine) window.__mo.made++; }
    observe(...a) { if (this.__mine && !this.__on) { this.__on = true; window.__mo.live++; } return super.observe(...a); }
    disconnect() { if (this.__mine && this.__on) { this.__on = false; window.__mo.live--; } return super.disconnect(); }
  };
  window.__long = []; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ entryTypes: ['longtask'] }); } catch { /* not supported */ }
};
const mo = (R) => R.page.evaluate(() => ({ ...window.__mo, ms: Math.round(window.__mo.ms * 10) / 10 }));

// 1. no chart seeded, the Schema tab opened on the first screen, then the first run by its own buttons
{
  const R = await open({ chart: 'A', tier: 'free', seed: false, schema: false }); await R.ctx.addInitScript(SPY); await R.load();
  const steps = [];
  steps.push({ step: 'loaded, no chart, Chart tab', hash: (await R.fp()).hash, mo: await mo(R), map_requests: R.reqs.length });
  await R.openSchema(); steps.push({ step: 'Schema tab opened, no chart', ...brief(await R.tab(IDS)), mo: await mo(R), map_requests: R.reqs.length });
  for (const r of ['step1', 'step3', 'step5', 'step7', 'loading']) { await R.go(r, 900); steps.push({ step: `no chart, ${r}`, ...brief(await R.tab(IDS)) }); }
  await sleep(1500); steps.push({ step: 'no chart, after the loading screen', hash: (await R.fp()).hash, ...brief(await R.tab(IDS)) });
  for (const r of ['app-reading', 'app-today', 'app-day', 'app-guidance', 'app-compat', 'app-profile', 'app-manual', 'app-selfreport', 'chart-resonance', 'app-codex']) { await R.go(r, 1100); const fp = await R.fp(); steps.push({ step: `no chart, ${r}`, hash: fp.hash, card: (fp.card || '').slice(0, 60), ...brief(await R.tab(IDS)) }); }
  // the first run by its own button
  await R.go('welcome', 900); const tapped = await R.page.evaluate(() => { const b = [...document.querySelectorAll('.el-frame button, .el-frame [role="button"]')].filter((e) => window.__qa.V(e)); if (!b[0]) return null; b[0].click(); return b[0].textContent.trim().slice(0, 30) || b[0].getAttribute('aria-label'); }); await sleep(1000);
  steps.push({ step: `welcome, tapped "${tapped}"`, hash: (await R.fp()).hash, ...brief(await R.tab(IDS)) });
  res.nochart = { steps, errs: R.errs }; await R.close();
}
// 2. the map file fails: the request aborted, a 404, a broken file. Then it comes back.
{
  res.mapfail = [];
  for (const [how, handler] of [['aborted', (r) => r.abort()], ['404', (r) => r.fulfill({ status: 404, body: 'not found' })], ['broken json', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"hash": "x", "pages": [' })], ['an empty object', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' })]]) {
    const R = await open({ chart: 'A', tier: 'advisor', schema: false });
    await R.page.route((u) => /dataVarMap\.generated\.json$/.test(u.pathname) && !u.search.includes('import'), handler);
    await R.load(); await R.jr(['catalogue']);
    await R.barBtn(/^Schema$/).click(); await sleep(1500);
    const text = await R.page.evaluate(() => document.querySelector('[data-devbar="panel"]').innerText.replace(/\s+/g, ' ').slice(0, 260));
    const hook = await R.page.evaluate(() => window.__schemaPage().then((x) => ({ ok: true, ids: x.ids }), (e) => ({ ok: false, error: String(e).slice(0, 120) })));
    const appAlive = await R.page.evaluate(() => !!document.querySelector('.el-frame') && document.querySelector('.el-frame').textContent.length > 50);
    await R.next(300); await R.go('app-today', 800); const appMoves = (await R.fp()).hash;
    // the file comes back: leave the tab and open it again
    await R.page.unroute((u) => /dataVarMap\.generated\.json$/.test(u.pathname) && !u.search.includes('import')).catch(() => {}); await R.page.unrouteAll().catch(() => {});
    await R.barBtn(/^Chart$/).click(); await sleep(300); await R.barBtn(/^Schema$/).click(); await sleep(1500);
    const after = brief(await R.tab(IDS));
    res.mapfail.push({ how, text, hook, appAlive, appMoves, after_the_file_is_back: after, errs: R.errs });
    await R.close();
  }
}
// 3. the design switch off: the app as elementum.life shows it, with the Schema tab open
{
  const R = await open({ chart: 'A', tier: 'advisor', ls: { 'elm.dev.design': 'before' }, schema: false }); await R.load();
  const cls = await R.page.evaluate(() => document.documentElement.className);
  const steps = []; const shots = {};
  const frameShot = async () => crypto.createHash('md5').update(await R.page.locator('.el-frame').screenshot()).digest('hex').slice(0, 10);
  const ROUTES = ['app-reading', 'app-today', 'app-day', 'app-month', 'app-year', 'app-guidance', 'app-compat', 'app-profile', 'app-pillars', 'app-codex', 'app-manual'];
  for (const r of ROUTES) { await R.go(r, 1500); shots[r] = [await frameShot()]; }
  await R.openSchema();
  for (const r of ROUTES) { await R.go(r, 1500); const t = await R.tab(IDS); const fp = await R.fp(); shots[r].push(await frameShot()); steps.push({ route: r, ...brief(t), card: (fp.card || '').slice(0, 50), frame_pixels_same_with_the_tab_open: shots[r][0] === shots[r][1] }); }
  // a few taps into readers of the older design
  await R.go('app-reading', 1200); const taps = [];
  for (let k = 0; k < 4; k++) { const what = await R.page.evaluate((i) => { const b = [...document.querySelectorAll('.el-frame button, .el-frame [role="button"]')].filter((e) => window.__qa.V(e) && !e.closest('nav')); const x = b[i * 3]; if (!x) return null; x.click(); return (x.className + ' :: ' + x.textContent).slice(0, 50); }, k); await sleep(1000); const t = await R.tab(IDS); taps.push({ tapped: what, ...brief(t) }); await R.closeSheets(); await R.go('app-reading', 700); }
  // a row tapped while the design is off
  await R.go('app-reading', 1000); const rowTap = await R.page.evaluate(() => { const b = document.querySelector('[data-devbar="panel"] [data-schema-row] > button'); if (!b) return 'no row'; b.click(); return 'tapped'; }); await sleep(300);
  const rowText = await R.page.evaluate(() => { const r = document.querySelector('[data-devbar="panel"] [data-schema-row] > div'); return r ? r.children[0].textContent.slice(0, 80) : null; });
  res.designoff = { html_class: cls, steps, taps, rowTap, rowText, errs: R.errs }; await R.close();
}
// 4. the same frame check with the design on: opening the tab does not move a pixel of the app
{
  const R = await open({ chart: 'A', tier: 'advisor', schema: false }); await R.load(); const same = [];
  const frameShot = async () => crypto.createHash('md5').update(await R.page.locator('.el-frame').screenshot()).digest('hex').slice(0, 10);
  for (const r of ['app-reading', 'app-today', 'app-day', 'app-guidance', 'app-pillars']) { await R.go(r, 1800); const a = await frameShot(); await R.barBtn(/^Schema$/).click(); await sleep(1200); const b = await frameShot(); await R.barBtn(/^Chart$/).click(); await sleep(500); const c = await frameShot(); same.push({ route: r, chart_tab: a, schema_tab: b, chart_again: c, same: a === b && b === c }); }
  res.frame_same_design_on = same; res.frame_errs = R.errs; await R.close();
}
// 5. the observer: when it lives, and what it costs while a reader turns
{
  const R = await open({ chart: 'A', tier: 'advisor', schema: false }); await R.ctx.addInitScript(SPY); await R.load();
  const life = [];
  const turn = async (label) => {
    await R.jr(['chapters']); await R.rewind(); await R.page.evaluate(() => { window.__long = []; window.__mo.calls = 0; window.__mo.ms = 0; });
    const t0 = Date.now(); let n = 0; for (let k = 0; k < 14; k++) { if (!(await R.next(350))) break; n++; } await sleep(600);
    const m = await mo(R); const long = await R.page.evaluate(() => window.__long);
    return { label, cards_turned: n, ms: Date.now() - t0, observer_calls: m.calls, observer_callback_ms: m.ms, long_tasks: long.length, longest_task_ms: long.length ? Math.max(...long) : 0, long };
  };
  life.push({ step: 'Chart tab, as loaded', ...(await mo(R)), map_requests: R.reqs.length });
  const closed = await turn('Chart tab (the Schema tab closed)');
  await R.barBtn(/^Schema$/).click(); await sleep(1200); life.push({ step: 'Schema tab open', ...(await mo(R)), map_requests: R.reqs.length });
  const opened = await turn('Schema tab open, following the screen');
  const opened2 = await turn('Schema tab open, a second time');
  // the cost of one pass of the finder, by the hook (the map is loaded)
  const pass = await R.page.evaluate(async () => { const t = []; for (let i = 0; i < 30; i++) { const a = performance.now(); await window.__schemaPage(); t.push(performance.now() - a); } t.sort((x, y) => x - y); return { median_ms: Math.round(t[15] * 10) / 10, worst_ms: Math.round(t[29] * 10) / 10 }; });
  const passProbe = await R.page.evaluate(async () => { const t = []; for (let i = 0; i < 10; i++) { const a = performance.now(); await window.__schemaPage({ probe: true }); t.push(performance.now() - a); } t.sort((x, y) => x - y); return { median_ms: Math.round(t[5] * 10) / 10, worst_ms: Math.round(t[9] * 10) / 10 }; });
  await R.jr(['catalogue']); const passCat = await R.page.evaluate(async () => { const t = []; for (let i = 0; i < 20; i++) { const a = performance.now(); await window.__schemaPage(); t.push(performance.now() - a); } t.sort((x, y) => x - y); return { median_ms: Math.round(t[10] * 10) / 10, worst_ms: Math.round(t[19] * 10) / 10 }; });
  await R.barBtn(/^Axes · /).click(); await sleep(400); life.push({ step: 'Axes view (Schema tab still open)', ...(await mo(R)) });
  await R.barBtn(/^Chart$/).click(); await sleep(500); life.push({ step: 'back on the Chart tab', ...(await mo(R)), map_requests: R.reqs.length });
  const closed2 = await turn('Chart tab again');
  res.observer = { life, turns: [closed, opened, opened2, closed2].map((x) => ({ ...x, long: undefined })), one_pass_on_a_chapter_page: pass, one_pass_with_the_probe: passProbe, one_pass_on_the_catalogue: passCat, errs: R.errs };
  await R.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log('no chart: errors', res.nochart.errs.length, '| steps', res.nochart.steps.map((s) => `${s.step.replace('no chart, ', '')}=${(s.ids || []).join('+') || (s.msg && Object.keys(s.msg)[0]) || '-'}`).join(' ; '));
for (const m of res.mapfail) console.log('map', m.how, '| tab:', m.text.replace(/^.*?Schema /, '').slice(0, 150), '| hook', JSON.stringify(m.hook), '| app alive', m.appAlive, m.appMoves, '| back:', JSON.stringify(m.after_the_file_is_back.ids), '| errors', m.errs.length, m.errs.slice(0, 2).map((e) => e.t.slice(0, 90)));
console.log('design off:', res.designoff.html_class, '| errors', res.designoff.errs.length, '|', res.designoff.steps.map((s) => `${s.route}=${s.ids.join('+') || Object.keys(s.msg)[0]}${s.frame_pixels_same_with_the_tab_open ? '' : ' (frame differs)'}`).join(' ; '), '| taps', JSON.stringify(res.designoff.taps), res.designoff.rowTap, res.designoff.rowText);
console.log('design on, frame the same with the tab open:', res.frame_same_design_on.filter((s) => s.same).length, 'of', res.frame_same_design_on.length);
console.log('observer:', JSON.stringify(res.observer.life)); console.log(JSON.stringify(res.observer.turns)); console.log('one pass', JSON.stringify(res.observer.one_pass_on_a_chapter_page), 'probe', JSON.stringify(res.observer.one_pass_with_the_probe), 'catalogue', JSON.stringify(res.observer.one_pass_on_the_catalogue));
await closeAll();
