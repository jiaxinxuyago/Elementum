import { launch, session, sleep, GOLD } from './lib.mjs';
const base = process.argv[2]; const b = await launch();
const t = async (P, n = 500) => (await P.text()).replace(/\n+/g, ' | ').slice(0, n);
{ const P = await session(b, base, { tier: 'free', birth: { ...GOLD, location: '' } }); await P.hash('app-profile'); console.log('PROFILE', await t(P, 400)); await P.ctx.close(); }
{ const P = await session(b, base, { tier: 'seeker', date: '2027-03-01' }); await P.hash('app-year', 1800); console.log('YEAR now', await t(P, 300));
  const ok = await P.page.evaluate(() => { const x = [...document.querySelectorAll('.yr-switch button')]; console.log(x.length); const y = x.find((e) => /year before/i.test(e.textContent)); if (!y) return x.map((e) => e.textContent); y.click(); return true; }); await sleep(1500);
  console.log('YEAR before click', ok, '\n', await t(P, 600), '\n classes', await P.page.evaluate(() => [...document.querySelectorAll('main')].map((m) => m.className))); await P.shot(process.argv[3] + '_year.png'); console.log('errs', P.errs); await P.ctx.close(); }
{ const P = await session(b, base, { tier: 'free' }); await P.hash('chart-resonance'); await P.clickText(/^Begin/, 'button'); await sleep(500);
  for (let i = 0; i < 3; i++) { await P.page.evaluate(() => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[0].click(); }); await sleep(500); }
  console.log('HOUR', await t(P, 400)); await P.ctx.close(); }
{ const P = await session(b, base, { tier: 'free' }); await P.hash('app-profile'); const ok = await P.clickText(/Current plan/, 'div, button'); await sleep(900); console.log('SHEET', ok, await P.page.evaluate(() => document.querySelector('[role="dialog"][aria-label="Upgrade"]')?.innerText.replace(/\n+/g, ' | ').slice(0, 900)));
  const w = await P.page.evaluate(() => { if (!window.__welcomeSeeker) return 'no hook'; window.__welcomeSeeker(); return 'ok'; }); await sleep(2500); console.log('WELCOME', w, await t(P, 400)); await P.ctx.close(); }
{ const P = await session(b, base, { tier: 'advisor' }); await P.hash('app-consultant', 4500); await P.clickText(/Context loaded/, 'button'); await sleep(400); console.log('MENTOR', await t(P, 900)); await P.ctx.close(); }
await b.close();
