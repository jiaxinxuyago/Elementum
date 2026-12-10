// node shots.mjs <base> <out dir> : the owner's screenshots on the dev build (DP2 on). For each invented chart: the catalogue,
// then every page of the guided reading from the name and from the seal (a fresh session for each door), then the cards of
// the seven-section page through the dev door __journeyGo('daymaster'), for the side-by-side sheets. 390 x 844, scale 2.
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const CHARTS = { A: [1987, 3, 11, 14], B: [1971, 3, 11, 14], C: [1996, 5, 7, 21] };
const b = await launch(); const index = [];
const pageInfo = (P) => P.page.evaluate(() => {
  const s = document.querySelector('.jscreen.active'); if (!s) return {};
  const pg = [...s.querySelectorAll('.dmr-page, .dmp-sec')].find((e) => !e.hasAttribute('data-lf-off') && !e.closest('[data-lf-off]'));
  const sw = s.querySelector('.scrollwrap');
  return { screen: s.getAttribute('data-screen'), meta: s.querySelector('.lf-meta')?.innerText || '', page: (pg?.className || '').replace(/^paper dmr-page |^cardstock /, ''), over: sw ? sw.scrollHeight - sw.clientHeight : 0, head: (pg?.innerText || '').replace(/\s+/g, ' ').slice(0, 90) };
});
const next = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; });
const walk = async (P, tag) => {
  for (let i = 0; i < 14; i++) {
    await sleep(900); const inf = await pageInfo(P);
    const f = `${tag}_p${String(i + 1).padStart(2, '0')}.png`; await P.shot(`${out}/${f}`);
    index.push({ file: f, ...inf }); console.log(f, JSON.stringify(inf).slice(0, 200));
    // a card of the seven-section page that runs past the screen is also taken whole, for the side-by-side sheets
    if (tag.endsWith('_old') && inf.over > 0 && !/dmp-five/.test(inf.page)) {
      const c = P.page.locator('.jscreen.active .dmp-sec:not([data-lf-off])').first();
      await c.screenshot({ path: `${out}/${tag}_p${String(i + 1).padStart(2, '0')}_whole.png` });
    }
    if (!(await next(P))) break;
  }
};
for (const [k, [y, mo, d, h]] of Object.entries(CHARTS)) {
  const birth = { year: y, month: mo, day: d, hour: h };
  // the name door
  let P = await session(b, base, { tier: 'free', birth });
  await P.hash('app-reading', 2600); await P.shot(`${out}/${k}_catalogue.png`); index.push({ file: `${k}_catalogue.png`, screen: 'catalogue' });
  const ok = await P.page.evaluate(() => { const x = document.querySelector('.jscreen.active .v5-iddoor'); if (!x) return false; x.click(); return true; });
  if (!ok) console.log(k, 'no name door');
  await walk(P, `${k}_name`); console.log(k, 'errors', P.errs.length); await P.ctx.close();
  // the seal door
  P = await session(b, base, { tier: 'free', birth });
  await P.hash('app-reading', 2600);
  await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click());
  await walk(P, `${k}_seal`); console.log(k, 'errors', P.errs.length); await P.ctx.close();
  // the seven-section page, kept in the code, through the dev door
  P = await session(b, base, { tier: 'free', birth });
  await P.hash('app-reading', 2600);
  await P.page.evaluate(() => window.__journeyGo?.('daymaster'));
  await walk(P, `${k}_old`); await P.ctx.close();
}
fs.writeFileSync(`${out}/index.json`, JSON.stringify(index, null, 1)); await b.close();
