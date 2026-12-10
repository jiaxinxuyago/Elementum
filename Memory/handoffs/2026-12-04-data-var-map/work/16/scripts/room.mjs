// node room.mjs <base> y m d h : for each page of the seal's reading, the page's height against the room the screen gives it
import { launch, session, sleep } from './lib.mjs';
const [base, y, mo, d, h] = process.argv.slice(2);
const b = await launch();
const P = await session(b, base, { tier: process.env.TIER || 'free', birth: { year: +y, month: +mo, day: +d, hour: +h } });
await P.hash('app-reading', 2500);
await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click()); await sleep(1200);
for (let i = 0; i < 10; i++) {
  const r = await P.page.evaluate(() => {
    const s = document.querySelector('.jscreen.active'); const sw = s.querySelector('.scrollwrap');
    const pg = [...s.querySelectorAll('.dmr-page')].find((e) => !e.hasAttribute('data-lf-off'));
    const foot = s.querySelector('.lf-foot');
    return { cls: pg?.className, page_h: Math.round(pg?.getBoundingClientRect().height), page_bottom: Math.round(pg?.getBoundingClientRect().bottom), foot_top: Math.round(foot?.getBoundingClientRect().top), sw_client: sw.clientHeight, sw_scroll: sw.scrollHeight, sw_bottom: Math.round(sw.getBoundingClientRect().bottom), foot_bottom: Math.round(foot?.getBoundingClientRect().bottom), slack: Math.round(sw.getBoundingClientRect().bottom - foot?.getBoundingClientRect().bottom) };
  });
  console.log(i + 1, JSON.stringify(r));
  const went = await P.page.evaluate(() => { const b = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((x) => !x.disabled); if (!b) return false; b.click(); return true; });
  if (!went) break; await sleep(500);
}
await b.close();
