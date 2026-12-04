// Second buddy check: the address #/app-draw opened cold on the tree of 18:17, with a screenshot.
import { open, closeAll, loadSource, sleep, fs, BASE } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const R = await open({ chart: 'B', tier: 'advisor', schema: false }); await R.load(); await R.go('app-reading', 900);
await R.page.goto('about:blank'); await R.page.goto(BASE + '#/app-draw', { waitUntil: 'networkidle' }); await sleep(600); await R.openSchema(); await sleep(1200);
const t = await R.tab(IDS); const fp = await R.fp(); const hook = await R.page.evaluate(() => window.__schemaPage().then((x) => ({ ids: x.ids, at: x.at })));
const o = { address: '#/app-draw', on_the_page: (fp.card || '').slice(0, 90), journey_screen: fp.screen, tab: t.heads.map((h) => h.id), rows_by_page: t.heads.map((h) => `${h.id} ${t.rows.filter((r) => r.key.startsWith(h.id + '#')).length}`), hook: hook.ids, route_as_the_tab_reads_it: hook.at.hash, screens_has_app_draw: await R.page.evaluate(() => (window.__screens || []).includes('app-draw')), errs: R.errs };
await R.page.screenshot({ path: 'shots/r3-app-draw.png' }); fs.writeFileSync('appdraw.r3.json', JSON.stringify(o, null, 1)); console.log(JSON.stringify(o)); await R.close(); await closeAll();
