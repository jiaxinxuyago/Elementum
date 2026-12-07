// node live.mjs <base> <out dir> <suffix> : a build without dev tools. As Free, Seeker and Advisor: the catalogue, every card of
// the Day Master page from the name, every card of the reading from the seal. 390 x 844 at scale 2, the clock on 5 Dec 2026 10:00,
// an invented chart. Writes <tier>_<what>_<n>_<suffix>.png and texts_<suffix>.json.
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, suf] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const texts = {}; let errs = 0;
const next = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; });
const grab = async (P, key) => { await P.shot(`${out}/${key}_${suf}.png`); texts[key] = await P.page.evaluate(() => { const s = document.querySelector('.jscreen.active') || document.body; return [s.getAttribute('data-screen'), s.innerText.replace(/\s+/g, ' ')]; }); };
for (const tier of ['free', 'seeker', 'advisor']) {
  for (const door of ['name', 'seal']) {
    const P = await session(b, base, { tier, date: '2026-12-05' });
    await P.hash('app-reading', 2800);
    if (door === 'name') {
      await grab(P, `${tier}_catalogue`);
      // on elementum.life the name is not a door (V5Views.jsx:74, DP2 only): the Day Master page opens from the Archetype chip
      const ok = await P.page.evaluate(() => { const x = document.querySelector('.jscreen.active .v5-iddoor') || document.querySelector('.jscreen.active .ty-chips > button.ty-chip.door'); if (!x) return false; x.click(); return x.className; });
      if (!ok) { console.log(tier, 'no Day Master door'); errs++; } else console.log(tier, 'Day Master door', ok);
    } else {
      const ok = await P.page.evaluate(() => { const x = document.querySelector('.jscreen.active .center-seal'); if (!x) return false; x.click(); return true; });
      if (!ok) { console.log(tier, 'no seal'); errs++; }
    }
    for (let i = 0; i < 14; i++) {
      await sleep(900); await grab(P, `${tier}_${door}_${String(i + 1).padStart(2, '0')}`);
      if (!(await next(P))) break;
    }
    const scr = texts[`${tier}_${door}_01`][0];
    console.log(suf, tier, door, 'lands on', scr, 'cards', Object.keys(texts).filter((k) => k.startsWith(`${tier}_${door}_`)).length, 'page errors', P.errs.length);
    errs += P.errs.length; await P.ctx.close();
  }
}
fs.writeFileSync(`${out}/texts_${suf}.json`, JSON.stringify(texts, null, 1)); await b.close(); process.exit(errs ? 1 : 0);
