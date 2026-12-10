// Second buddy check: every address the app's readHash() changes, opened cold, and by a change of the hash in place.
// The app's ROUTE_ALIAS has one entry the tab's copy (OLD_LINK) leaves out: 'app-draw' lands on 'app-guidance' while the new design is on.
import { open, closeAll, loadSource, sleep, fs, BASE } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
const R = await open({ chart: 'B', tier: 'advisor', schema: false }); await R.load(); await R.go('app-reading', 900);
const ADDR = ['', '#/', '#', '#/nowhere', '#/chart-reveal', '#/CHART-REVEAL', '#/app-decade', '#/app-energymap', '#/read-elemental', '#/read-daymaster', '#/read-tengods', '#/read-forces', '#/read-chapters', '#/read-patterns', '#/read-seasonal', '#/read-locked', '#/APP-TODAY', '#/app-draw', '#/app-daymaster', '#/app-guidance', '#/app-pillars', '#/Welcome', '#app-profile'];
for (const h of ADDR) {
  await R.page.goto('about:blank'); await R.page.goto(BASE + h, { waitUntil: 'networkidle' }); await sleep(600); await R.openSchema(); await sleep(900);
  const t = await R.tab(IDS); const fp = await R.fp(); const hook = await R.page.evaluate(() => window.__schemaPage().then((x) => ({ ids: x.ids, at: x.at })));
  out.push({ how: 'cold', address: h, hash_now: fp.hash, screen: fp.screen, on_the_page: (fp.card || '').slice(0, 70), tab: (t.heads || []).map((x) => x.id), hook: hook.ids, route_read: hook.at.hash, msg: t.msg });
}
// the hash changed in place (the app listens for hashchange and reads it through readHash)
for (const h of ['#/app-draw', '#/chart-reveal', '#/nowhere', '#/app-today', '#/READ-ELEMENTAL']) {
  await R.page.evaluate((x) => { window.location.hash = x; }, h); await sleep(1500);
  const t = await R.tab(IDS); const fp = await R.fp();
  out.push({ how: 'hash set in place', address: h, hash_now: fp.hash, screen: fp.screen, on_the_page: (fp.card || '').slice(0, 70), tab: (t.heads || []).map((x) => x.id), msg: t.msg });
}
out.push({ errs: R.errs }); fs.writeFileSync('address.r2.json', JSON.stringify(out, null, 1)); for (const o of out) console.log(JSON.stringify(o).slice(0, 330));
await R.close(); await closeAll();
