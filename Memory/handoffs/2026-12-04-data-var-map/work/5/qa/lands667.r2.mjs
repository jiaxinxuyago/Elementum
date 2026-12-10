// Second buddy check: the Almanac readers at a frame of 667 for a Free reader, card by card (the full sweep of the real tree
// failed on the month reading "How it lands", card 2, Free, 667). usage: node lands667.r2.mjs <chart> <tier> <height>
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const [chart = 'E', tier = 'free', h = '667'] = process.argv.slice(2); const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
const R = await open({ chart, tier, h: Number(h) }); await R.load();
for (const [route, tile, label] of [['app-day', '.adb-tile-sits', 'day sits'], ['app-day', '.adb-tile-cond', 'day cond'], ['app-month', '.adb-tile-sits', 'month sits'], ['app-month', '.amb-tile-lands', 'month lands']]) {
  await R.go('app-today', 700); await R.go(route, 950); await R.click(tile, 0, 950); const f0 = await R.fp(); if (f0.leaf == null) { out.push({ label, opened: false, dialogs: f0.dialogs }); await R.closeSheets(); continue; }
  for (let k = 1; k <= 12; k++) {
    await sleep(900); const t = await R.tab(IDS); const fp = await R.fp(); const hook = await R.page.evaluate(() => window.__schemaPage().then((x) => ({ ids: x.ids, orphan: x.orphan })));
    const panel = t.heads.length ? '' : await R.page.evaluate(() => { const b = document.querySelector('[data-devbar="panel"]'); const m = b.innerText.match(/(A page of the reader[^]*?)(?:▸|$)|(No page of the map is on screen[^.]*\.)/); return m ? (m[1] || m[2]).replace(/\s+/g, ' ').slice(0, 300) : ''; });
    const cls = fp.cls.filter((c) => /^(al|adb|amb)-/.test(c)).join(' ');
    out.push({ label, card: k, prog: fp.prog, tab: t.heads.map((x) => x.id), hook: hook.ids, orphan: hook.orphan, says: panel, classes: cls, text: (fp.card || '').slice(0, 160) });
    if (!t.heads.length) await R.page.screenshot({ path: `shots/r2-lands667-${chart}-${tier}-${label.replace(' ', '-')}-${k}.png` });
    if (!(await R.count('button[aria-label="Next card"]:not([disabled])'))) break; await R.next(300);
  }
}
fs.writeFileSync(`lands667-${chart}-${tier}-${h}.r2.json`, JSON.stringify(out, null, 1));
for (const o of out) console.log(JSON.stringify({ ...o, classes: o.tab && o.tab.length ? undefined : o.classes, text: o.tab && o.tab.length ? undefined : o.text }).slice(0, 700));
console.log('errs', JSON.stringify(R.errs)); await R.close(); await closeAll();
