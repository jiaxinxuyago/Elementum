// Phase 5 buddy check: what the Schema tab shows on a cold open of the app (no __goto): a new reader with no chart, and a returning reader.
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
const look = async (R, step) => { const t = await R.tab(IDS); const fp = await R.fp(); out.push({ step, hash: fp.hash, screen: fp.screen, card: (fp.card || '').slice(0, 90), tab: (t.heads || []).map((h) => h.id), msg: t.msg, select: t.select }); };
{ // a new reader: no chart, the first screen as it opens
  const R = await open({ chart: 'A', tier: 'free', seed: false, schema: false }); await R.load(); await R.openSchema(); await look(R, 'new reader, cold open, Schema tab opened');
  await R.page.screenshot({ path: 'shots/r3-coldopen-new.png' });
  // on through the first run by its own buttons
  for (let k = 0; k < 3; k++) { const what = await R.page.evaluate(() => { const b = [...document.querySelectorAll('.el-frame button, .el-frame [role="button"], .el-frame a')].filter((e) => window.__qa.V(e)); const x = b.find((e) => /begin|start|continue|next|→/i.test(e.textContent + (e.getAttribute('aria-label') || ''))) || b[0]; if (!x) return null; x.click(); return (x.textContent.trim() || x.getAttribute('aria-label') || '').slice(0, 30); }); await sleep(1100); await look(R, `tapped "${what}"`); }
  out.push({ errs: R.errs }); await R.close();
}
{ // a returning reader: the chart is on the device, the page is loaded again with no hash
  const R = await open({ chart: 'A', tier: 'advisor', schema: false }); await R.load(); await R.go('app-reading', 900);
  await R.page.goto('http://localhost:5200/', { waitUntil: 'networkidle' }); await sleep(400); await R.openSchema(); await look(R, 'returning reader, loaded again with no hash, 1 s');
  await sleep(2500); await look(R, 'returning reader, 3.5 s later');
  await R.page.screenshot({ path: 'shots/r3-coldopen-returning.png' });
  await R.page.goto('http://localhost:5200/#/app-today', { waitUntil: 'networkidle' }); await sleep(400); await R.openSchema(); await sleep(800); await look(R, 'returning reader, loaded at #/app-today');
  out.push({ errs: R.errs }); await R.close();
}
fs.writeFileSync('coldopen.r3.json', JSON.stringify(out, null, 1)); for (const o of out) console.log(JSON.stringify(o).slice(0, 420));
await closeAll();
