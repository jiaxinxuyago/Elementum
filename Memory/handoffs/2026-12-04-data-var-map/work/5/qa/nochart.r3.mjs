// Third look: a reader with no chart. The app now sends chartless routes elsewhere (commit 7eb543b), and the tab reads window.__screen.
// At each route: the screen the app says it has on show, the address, what is on the page, what the tab names, read twice (1.1 s and 2.6 s).
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
for (const forceLoading of [false, true]) {
  const R = await open({ chart: 'A', tier: 'free', seed: false, schema: false }); await R.load(); await R.openSchema();
  if (forceLoading) await R.go('loading', 2500);
  for (const r of ['app-profile', 'app-reading', 'app-codex', 'chart-resonance', 'app-today', 'app-guidance', 'app-compat', 'app-pillars', 'app-consultant', 'welcome', 'step3']) {
    await R.go(r, 1100); const look = async (at) => { const t = await R.tab(IDS); const fp = await R.fp(); const hook = await R.page.evaluate(() => window.__schemaPage().then((x) => ({ ids: x.ids, at: x.at.hash }))); return { at, screen_var: await R.page.evaluate(() => window.__screen), hash: fp.hash, card: (fp.card || '').slice(0, 60), tab: t.heads.map((h) => h.id), under: t.under, hook: hook.ids, hook_route: hook.at }; };
    const a = await look('1.1 s'); await sleep(1500); const b = await look('2.6 s'); out.push({ after_loading_forced: forceLoading, goto: r, ...b, early_tab: a.tab.join('+') === b.tab.join('+') ? undefined : a.tab });
  }
  out.push({ errs: R.errs.map((e) => e.t.slice(0, 120)) }); await R.close();
}
fs.writeFileSync('nochart.r3.json', JSON.stringify(out, null, 1)); for (const o of out) console.log(JSON.stringify(o).slice(0, 400)); await closeAll();
