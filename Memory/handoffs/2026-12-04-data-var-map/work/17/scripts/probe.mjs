// node probe.mjs <base> <out dir> y m d h : pages 1 and 2 of the guided reading, and the head, sign and edge cards of the
// seven-section page, with where each taichi mark stands. For a first look only.
import fs from 'node:fs';
import { launch, session, sleep } from './lib.mjs';
const [base, out, y, mo, d, h] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const birth = { year: +y, month: +mo, day: +d, hour: +h };
const marks = (P) => P.page.evaluate(() => [...document.querySelectorAll('.jscreen.active svg.taichi')].filter((e) => e.getBoundingClientRect().width && !e.closest('[data-lf-off]')).map((e) => { const r = e.getBoundingClientRect(); const p = e.parentElement; return { cls: e.getAttribute('class'), w: r.width, x: Math.round(r.x), y: Math.round(r.y), in: p.className || p.tagName, next: (e.nextSibling?.textContent || '').slice(0, 12) }; }));
const next = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; });
let P = await session(b, base, { tier: 'free', birth });
await P.hash('app-reading', 2600);
await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click());
for (let i = 1; i <= 2; i++) { await sleep(900); await P.shot(`${out}/new_p${i}.png`); console.log('new', i, JSON.stringify(await marks(P))); await next(P); }
await P.ctx.close();
P = await session(b, base, { tier: 'free', birth });
await P.hash('app-reading', 2600);
await P.page.evaluate(() => window.__journeyGo?.('daymaster'));
for (let i = 1; i <= 7; i++) { await sleep(900); const mk = await marks(P); if (mk.length) { await P.shot(`${out}/old_p${i}.png`); console.log('old', i, JSON.stringify(mk)); } if (!(await next(P))) break; }
await P.ctx.close(); await b.close();
