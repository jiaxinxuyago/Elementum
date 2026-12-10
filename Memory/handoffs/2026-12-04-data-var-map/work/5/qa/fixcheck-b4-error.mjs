// Phase 5 buddy check: the error screen (no chart, the loading screen forced, which throws and leaves the error screen up), then other routes while it stays up. On 5200 as built, on 5204 with the correction.
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = [];
for (const base of ['http://localhost:5200/', 'http://localhost:5204/']) {
  const R = await open({ chart: 'A', tier: 'free', seed: false, schema: false, base }); await R.load(); await R.openSchema();
  await R.go('loading', 2500); for (const r of ['app-reading', 'app-profile', 'chart-resonance', 'app-codex', 'app-today']) { await R.go(r, 1100); const t = await R.tab(IDS); const fp = await R.fp(); out.push({ base: base.slice(-5, -1), route: r, on_screen: (fp.card || '').slice(0, 44), tab: t.heads.map((h) => h.id), under: t.under, sheet_line: t.msg.sheet || null, rows: t.rows.length }); }
  if (base.includes('5200')) await R.page.screenshot({ path: 'shots/error-screen-profile-route.png' });
  await R.close();
}
fs.writeFileSync('fixcheck-b4-error.json', JSON.stringify(out, null, 1)); for (const o of out) console.log(JSON.stringify(o)); await closeAll();
