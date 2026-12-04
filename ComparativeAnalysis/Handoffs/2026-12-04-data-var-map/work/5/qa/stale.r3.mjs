// Third look: does the tab keep up now that it reads window.__screen (set by an effect of App.jsx, with no event)?
// Route changes between pages whose test reads the route alone. After each: when the app set window.__screen, when the frame's DOM
// last changed, and what the tab's DOM names at 0.4 s, 1.2 s and 3 s against the hook (worked out afresh at each call).
// usage: node stale.r3.mjs [chart] [tier]    (chart "none" for a reader with no chart)
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const [chart = 'B', tier = 'advisor', motion = ''] = process.argv.slice(2); const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
const R = await open({ chart: chart === 'none' ? 'A' : chart, tier, seed: chart !== 'none', schema: false });
await R.ctx.addInitScript(() => {
  window.__t = { set: [], mut: 0 }; let v;
  try { Object.defineProperty(window, '__screenProbe', { value: 1 }); } catch { /* twice */ }
  // a probe beside the app's own variable: poll it fast and note when it changes (the variable itself is left alone)
  let last; setInterval(() => { if (window.__screen !== last) { last = window.__screen; window.__t.set.push([last, Math.round(performance.now())]); } }, 4);
  new MutationObserver((recs) => { if (recs.some((r) => { const e = r.target.nodeType === 1 ? r.target : r.target.parentElement; return e && !e.closest('[data-devbar]'); })) window.__t.mut = Math.round(performance.now()); }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
});
if (motion) await R.page.emulateMedia({ reducedMotion: 'no-preference' });
await R.load(); await R.openSchema();
const ROUTES = chart === 'none' ? ['welcome', 'step1', 'step2', 'app-codex', 'app-profile', 'chart-resonance', 'app-consultant', 'step3', 'step4', 'welcome', 'app-codex', 'step5', 'app-profile', 'step6', 'step7', 'app-consultant', 'welcome']
  : ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a', 'app-profile', 'app-pillars', 'app-codex', 'chart-resonance', 'app-consultant', 'app-profile', 'welcome', 'step3', 'app-pillars', 'step5', 'app-codex', 'app-consultant', 'step1', 'app-reading', 'app-today', 'app-guidance', 'app-compat', 'app-profile', 'step2', 'step4'];
for (let rep = 0; rep < 2; rep++) for (const r of ROUTES) {
  const t0 = await R.page.evaluate((x) => { const t = Math.round(performance.now()); window.__t.set = []; window.__goto(x); return t; }, r);
  const read = async () => { const t = await R.tab(IDS); const hook = await R.page.evaluate(() => window.__schemaPage().then((x) => x.ids)); return { tab: t.heads.map((h) => h.id).join('+'), hook: hook.join('+') }; };
  await sleep(400); const a = await read(); await sleep(800); const b = await read(); await sleep(1800); const c = await read();
  const tm = await R.page.evaluate(() => ({ set: window.__t.set, mut: window.__t.mut, screen: window.__screen, hash: location.hash }));
  out.push({ goto: r, screen_now: tm.screen, screen_set_ms_after_goto: tm.set.map(([v, t]) => `${v}@${t - t0}`).join(' '), last_dom_change_ms_after_goto: tm.mut - t0, at_400: a.tab === a.hook ? 'same' : `tab ${a.tab || 'none'} hook ${a.hook || 'none'}`, at_1200: b.tab === b.hook ? 'same' : `tab ${b.tab || 'none'} hook ${b.hook || 'none'}`, at_3000: c.tab === c.hook ? 'same' : `tab ${c.tab || 'none'} hook ${c.hook || 'none'}` });
}
const n = out.length; const s = { run: `${chart}:${tier}${motion ? ', motion on' : ''}`, route_changes: n, tab_differs_from_the_hook_at_400: out.filter((o) => o.at_400 !== 'same').length, at_1200: out.filter((o) => o.at_1200 !== 'same').length, at_3000: out.filter((o) => o.at_3000 !== 'same').length, errs: R.errs.map((e) => e.k + ' ' + e.t.slice(0, 160)) };
fs.writeFileSync(`stale-${chart}-${tier}${motion ? '-motion' : ''}.r3.json`, JSON.stringify({ sum: s, out }, null, 1)); console.log(JSON.stringify(s)); for (const o of out.filter((x) => x.at_3000 !== 'same' || x.at_1200 !== 'same').slice(0, 14)) console.log('  ', JSON.stringify(o).slice(0, 360)); for (const o of out.slice(0, 4)) console.log('  eg', JSON.stringify(o).slice(0, 300));
await R.close(); await closeAll();
