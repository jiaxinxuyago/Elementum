import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const texts = {}; let errs = 0;
for (const [cn, birth] of [['A', { year: 1987, month: 3, day: 11, hour: 14 }], ['B', { year: 1979, month: 1, day: 25, hour: 11 }]]) {
  const P = await session(b, base, { tier: 'advisor', birth, date: '2026-12-05' });
  await P.hash('app-reading', 2800);
  const tierShown = await P.page.evaluate(() => document.body.innerText.includes('ADVISOR') || null);
  const ok = await P.page.evaluate(() => { const x = document.querySelector('.jscreen.active .center-seal'); if (!x) return false; x.click(); return true; });
  if (!ok) { console.log(cn, 'no seal'); errs++; }
  for (let i = 0; i < 14; i++) {
    await sleep(900); const k = `${cn}_seal_${String(i + 1).padStart(2, '0')}`;
    await P.shot(`${out}/${k}.png`);
    texts[k] = await P.page.evaluate(() => { const s = document.querySelector('.jscreen.active'); return [s?.dataset.screen, s?.innerText.replace(/\s+/g, ' ')]; });
    const went = await P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; });
    if (!went) break;
  }
  texts[`${cn}_lock`] = await P.page.evaluate(() => !!document.querySelector('.jscreen.active .dmr-bplink, .jscreen.active [class*="lock"]'));
  console.log(out, cn, 'cards', Object.keys(texts).filter((k) => k.startsWith(cn + '_seal')).length, 'errs', P.errs.length);
  errs += P.errs.length; await P.ctx.close();
}
fs.writeFileSync(`${out}/texts.json`, JSON.stringify(texts, null, 1)); await b.close();
