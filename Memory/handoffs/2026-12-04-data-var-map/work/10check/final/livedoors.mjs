import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, suffix] = process.argv.slice(2); const b = await launch(); const res = {};
for (const r of ['app-day', 'app-month', 'app-year', 'app-compat', 'app-reading', 'app-guidance', 'app-today']) {
  const P = await session(b, base, { tier: 'advisor', date: '2026-12-05' }); await P.hash(r, 2500); const o = {};
  for (let i = 0; i < 30; i++) {
    o.tapped = await P.page.evaluate(() => { const e = [...document.querySelectorAll('.el-frame button, .el-frame [role=button], .el-frame a, .el-frame .al-door')].find((x) => x.offsetParent && /codex/i.test(x.textContent + (x.getAttribute('aria-label') || '')) && !/^\s*$/.test(x.textContent)); if (!e) return null; e.scrollIntoView({ block: 'center' }); const t = e.textContent.trim().slice(0, 40); e.click(); return t; });
    if (o.tapped) break;
    const went = await P.page.evaluate(() => { const bs = [...document.querySelectorAll('button[aria-label="Next card"]')].filter((x) => x.offsetParent && !x.disabled); const bt = bs[bs.length - 1]; if (!bt) { window.scrollBy(0, 600); return false; } bt.click(); return true; }); await sleep(400);
  }
  await sleep(1400); o.codex = await P.page.evaluate(() => location.hash);
  if (/app-codex/.test(o.codex)) { o.back = await P.page.evaluate(() => { const x = [...document.querySelectorAll('.el-frame button')].find((e) => e.offsetParent && /back/i.test((e.getAttribute('aria-label') || '') + e.textContent) && e.getBoundingClientRect().top < 140); if (!x) return null; x.click(); return 'Back'; }); await sleep(1800); o.after = await P.page.evaluate(() => location.hash); await P.shot(`${out}/livedoor_${r}_${suffix}.png`); }
  res[r] = o; console.log(suffix, r, JSON.stringify(o)); await P.ctx.close();
}
fs.writeFileSync(`${out}/livedoors_${suffix}.json`, JSON.stringify(res, null, 1)); await b.close();
