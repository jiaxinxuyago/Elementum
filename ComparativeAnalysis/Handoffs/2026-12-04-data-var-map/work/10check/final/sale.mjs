import { launch, session, sleep } from './lib.mjs';
const [base, out, suffix] = process.argv.slice(2); const b = await launch();
for (const tier of ['free', 'seeker']) for (const before of [false, true]) {
  const P = await session(b, base, { tier, extra: before ? { 'elm.dev.design': 'before' } : {} });
  await P.ctx.route(/\/src\/infra\/pricing\.js(\?|$)/, async (route) => { const r = await route.fetch(); const s = (await r.text()).replace(/SELF_REPORT_FOR_SALE = false/, 'SELF_REPORT_FOR_SALE = true'); return route.fulfill({ response: r, body: s, headers: { ...r.headers(), 'cache-control': 'no-store' } }); });
  await P.page.reload({ waitUntil: 'load' }); await sleep(1500); await P.hash('app-selfreport', 2500);
  const t = await P.page.evaluate(() => (document.querySelector('.el-frame') || document.body).innerText.replace(/\s+/g, ' '));
  console.log(suffix, tier, before ? 'BEFORE-VIEW' : 'DP2', '|', (t.match(/A one-time calibration[^.]*\./) || ['-'])[0], '|', (t.match(/(Feeds directly[^.]*\.|Puts your readings[^.]*\.)/) || ['-'])[0], '| mentor words:', (t.match(/Mentor|onsultant/g) || []).length);
  await P.shot(`${out}/sale_on_${tier}_${before ? 'before' : 'dp2'}_${suffix}.png`); await P.ctx.close();
}
await b.close();
