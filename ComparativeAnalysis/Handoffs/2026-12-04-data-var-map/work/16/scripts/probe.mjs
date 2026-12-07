// node probe.mjs <base> [year month day hour] : open the Day Master page from the name and the guided reading from the seal, and print each page's text
import { launch, session, sleep } from './lib.mjs';
const [base, y, mo, d, h] = process.argv.slice(2);
const birth = y ? { year: +y, month: +mo, day: +d, hour: +h } : undefined;
const b = await launch();
const P = await session(b, base, { tier: process.env.TIER || 'free', ...(birth ? { birth } : {}) });
await P.hash('app-reading', 2500);
const pages = async (label) => {
  const out = [];
  for (let i = 0; i < 20; i++) {
    const t = await P.page.evaluate(() => { const s = document.querySelector('.jscreen.active'); if (!s) return null; const lf = s.querySelector('.lf'); const meta = s.querySelector('.lf-meta'); return { screen: s.getAttribute('data-screen'), meta: meta ? meta.innerText : '', text: (lf || s).innerText.replace(/\n+/g, ' | ').slice(0, 2500) }; });
    out.push(t); console.log(`--- ${label} ${i + 1}: ${t?.screen} ${t?.meta}\n${t?.text}`);
    const went = await P.page.evaluate(() => { const b = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((x) => !x.disabled); if (!b) return false; b.click(); return true; });
    if (!went) break; await sleep(500);
  }
  return out;
};
const nm = await P.page.evaluate(() => { const b = document.querySelector('.jscreen.active .v5-iddoor'); if (!b) return false; b.click(); return true; });
console.log('name door', nm); await sleep(1200);
await pages('NAME');
await P.hash('app-today', 1200); await P.hash('app-reading', 2000);
await P.page.evaluate(() => { const b = document.querySelector('.jscreen.active button.center-seal') || document.querySelector('.jscreen.active .center-seal'); if (b) b.click(); });
await sleep(1200);
await pages('SEAL');
console.log('errors', P.errs);
await b.close();
