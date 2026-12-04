// Phase 5 buddy check: the address of an older link (the app's ROUTE_ALIAS) and an upper case address, opened cold.
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
const R = await open({ chart: 'A', tier: 'advisor', schema: false }); await R.load(); await R.go('app-reading', 900);
for (const h of ['#/app-decade', '#/chart-reveal', '#/APP-TODAY', '#/read-elemental', '#/nowhere']) {
  await R.page.goto('about:blank'); await R.page.goto('http://localhost:5200/' + h, { waitUntil: 'networkidle' }); await sleep(600); await R.openSchema(); await sleep(900);
  const t = await R.tab(IDS); const fp = await R.fp(); out.push({ address: h, hash_now: fp.hash, screen: fp.screen, on_the_page: (fp.card || '').slice(0, 70), tab: (t.heads || []).map((x) => x.id), msg: t.msg });
}
out.push({ errs: R.errs }); fs.writeFileSync('alias.r3.json', JSON.stringify(out, null, 1)); for (const o of out) console.log(JSON.stringify(o).slice(0, 330));
await R.close(); await closeAll();
