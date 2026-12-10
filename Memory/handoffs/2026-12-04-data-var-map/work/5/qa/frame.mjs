// Phase 5 buddy check: does opening the Schema tab change the app inside the phone frame?
// Two shots of the frame with nothing touched (is the page itself steady?), then the frame's DOM and pixels with the Chart tab and with the Schema tab.
import { open, closeAll, sleep, fs } from './lib.mjs';
import crypto from 'node:crypto';
const md5 = (x) => crypto.createHash('md5').update(x).digest('hex').slice(0, 10); const out = [];
for (const design of ['new', 'before']) {
  const R = await open({ chart: 'B', tier: 'seeker', schema: false, ls: design === 'before' ? { 'elm.dev.design': 'before' } : {} }); await R.load();
  const shot = async () => md5(await R.page.locator('.el-frame').screenshot({ animations: 'disabled' }));
  const dom = () => R.page.evaluate(() => { const f = document.querySelector('.el-frame'); return f.innerHTML.length + ':' + f.querySelectorAll('*').length + ':' + f.innerText.length; });
  for (const r of ['app-reading', 'app-today', 'app-day', 'app-guidance', 'app-pillars', 'app-compat', 'app-profile']) {
    await R.go(r, 3000); await R.barBtn(/^Chart$/).click(); await sleep(600);
    const a1 = await shot(); await sleep(700); const a2 = await shot(); const d1 = await dom();
    await R.barBtn(/^Schema$/).click(); await sleep(1000); const b = await shot(); const d2 = await dom();
    await R.barBtn(/^Chart$/).click(); await sleep(600); const c = await shot(); const d3 = await dom();
    out.push({ design, route: r, steady_untouched: a1 === a2, pixels_chart_schema_chart: [a2, b, c], pixels_same: a2 === b && b === c, dom_same: d1 === d2 && d2 === d3, dom: [d1, d2, d3] });
  }
  out.push({ design, errs: R.errs }); await R.close();
}
fs.writeFileSync('frame.json', JSON.stringify(out, null, 1));
for (const o of out) console.log(JSON.stringify(o).slice(0, 260)); await closeAll();
