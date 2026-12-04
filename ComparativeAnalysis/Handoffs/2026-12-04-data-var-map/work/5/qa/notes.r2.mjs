// Second buddy check: notes 8 and 9 of the first check, and an outline left up by the tap before.
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const res = {}; const P = '[data-devbar="panel"]';
{ // note 8: a picture with no text reads the picture, not a label near it. Every picture row of the Almanac hub and day page.
  const R = await open({ chart: 'B', tier: 'advisor' }); await R.load(); res.note8 = [];
  for (const [route, id] of [['app-today', 'almanac.hub'], ['app-day', 'almanac.day'], ['app-month', 'almanac.month']]) {
    await R.go('app-today', 600); if (route !== 'app-today') await R.go(route, 1000); await sleep(700); const t = await R.tab(IDS);
    for (const r of t.rows.filter((x) => x.binds.some((b) => b.type === 'image'))) {
      const b = R.page.locator(`${P} [data-schema-row="${r.key}"] > button`); await b.click(); await sleep(350);
      const got = await R.page.evaluate((k) => { const row = document.querySelector(`[data-schema-row="${k}"]`); return (row.querySelector(':scope > div > div') || {}).textContent; }, r.key);
      res.note8.push({ page: id, field: r.binds[0].field, says: (got || '').slice(0, 110) }); await b.click(); await sleep(60);
    }
  }
  // an outline left up: tap a row that is found, then at once a row that is not
  await R.jr(['chapters']); await sleep(700); const t = await R.tab(IDS); const rows = [];
  for (const r of t.rows) { const b = R.page.locator(`${P} [data-schema-row="${r.key}"] > button`); await b.click(); await sleep(200); const line = await R.page.evaluate((k) => (document.querySelector(`[data-schema-row="${k}"] > div > div`) || {}).textContent, r.key); const boxes = await R.page.evaluate(() => document.querySelectorAll('.devbar-hl').length); rows.push({ field: r.binds[0].field, found: /^On the page now/.test(line || ''), boxes_on_the_page: boxes }); await b.click(); await sleep(40); }
  const k = rows.findIndex((x, i) => i > 0 && !x.found && rows[i - 1].found); res.outline_left_up = k > 0 ? { tapped_before: rows[k - 1].field, then: rows[k].field, says: 'not on screen', boxes_still_on_the_page: rows[k].boxes_on_the_page } : { none_met: true, rows: rows.length };
  res.errs1 = R.errs; await R.close();
}
{ // note 9: the design switch off
  const R = await open({ chart: 'B', tier: 'advisor', ls: { 'elm.dev.design': 'before' } }); await R.load(); res.note9 = [];
  for (const r of ['app-reading', 'app-today', 'app-guidance']) { await R.go(r, 1200); const txt = await R.page.evaluate((p) => document.querySelector(p).innerText.replace(/\s+/g, ' '), P); res.note9.push({ route: r, dp2: await R.page.evaluate(() => document.documentElement.classList.contains('dp2')), line: (txt.match(/The design switch is off[^.]*\.[^.]*\./) || [null])[0], pages: (await R.tab(IDS)).heads.map((h) => h.id) }); }
  res.errs2 = R.errs; await R.close();
}
fs.writeFileSync('notes.r2.json', JSON.stringify(res, null, 1)); console.log(JSON.stringify(res, null, 0).slice(0, 2600)); await closeAll();
