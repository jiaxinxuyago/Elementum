import { launch, session, sleep } from './lib.mjs';
const [base, out] = process.argv.slice(2); const b = await launch(); const r = {};
for (const tier of ['free', 'seeker', 'advisor']) for (const date of ['2028-03-01', '2027-02-10']) {
  const P = await session(b, base, { tier, date }); await P.hash('app-today', 2200);
  r[`${tier}_${date}_today`] = (await P.text()).replace(/\s+/g, ' ').match(/.{0,80}(year|Year|YEAR).{0,120}/g)?.slice(0, 3);
  await P.hash('app-year', 2200);
  r[`${tier}_${date}_year`] = { main: await P.page.evaluate(() => [...document.querySelectorAll('main')].map((m) => m.className).join(',')), text: (await P.text()).replace(/\s+/g, ' ').slice(0, 330) };
  await P.shot(`${out}/p2_${tier}_${date}.png`);
  const tabs = await P.page.evaluate(() => [...document.querySelectorAll('.yr-switch button')].map((x) => x.textContent + (x.disabled ? ' [disabled]' : '')));
  r[`${tier}_${date}_tabs`] = tabs;
  for (const w of ['before', 'after']) {
    const c = await P.page.evaluate((w) => { const y = [...document.querySelectorAll('.yr-switch button')].find((e) => new RegExp('year ' + w, 'i').test(e.textContent)); if (y && !y.disabled && !y.className.includes('locked')) { y.click(); return true; } return false; }, w); await sleep(1500);
    if (c) r[`${tier}_${date}_${w}`] = (await P.text()).replace(/\s+/g, ' ').slice(0, 260);
    await P.page.evaluate(() => { const y = [...document.querySelectorAll('.yr-switch button')].find((e) => /This year/.test(e.textContent)); if (y) y.click(); }); await sleep(800);
  }
  r[`${tier}_${date}_errs`] = P.errs.length;
  await P.ctx.close();
}
console.log(JSON.stringify(r, null, 1)); await b.close();
