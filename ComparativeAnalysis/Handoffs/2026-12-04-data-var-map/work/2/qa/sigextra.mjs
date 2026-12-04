// QA check 7, extra reaches the walker does not make: the Guidance route, the words sheet, the sign-in sheet, the meetings part of the year, the upgrade sheet.
// Records, for each stop, the route, the journey screen, the reader id and which working signals (preds.js) hold.
import { open, CHARTS, sleep, fs } from './lib.mjs';
const out = process.argv[2]; const S = await open({}); await S.fresh(); const rows = [];
const probe = async (label) => { const items = await S.page.evaluate(() => window.__fc.collect(null)); const p = items.find((i) => i.k === 'probe'); rows.push({ label, hash: p.hash, js: p.js, leaf: p.leaf, hit2: p.hit2, guide: p.guide, dlg: p.dlg, mains: p.mains }); };
const jwait = async () => { await S.page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {}); };
// 1. Guidance by its own route
await S.seed(CHARTS.q1, 'advisor');
await S.go('app-today', 500); await S.go('app-guidance', 1300); await probe('guidance.hub (route app-guidance)');
const hasJ = await S.page.evaluate(() => typeof window.__journeyGo === 'function'); rows.push({ label: 'journeyGo exists under app-guidance', value: hasJ });
if (hasJ) for (const [n, a] of [['domains'], ['domain', 'Career'], ['chapters'], ['stars'], ['blueprint']]) { await S.page.evaluate((x) => window.__journeyGo(...x), [n, a]); await sleep(1100); await probe(`guidance ${n} by __journeyGo under app-guidance`); }
// through the hub's own doors
await S.go('app-today', 500); await S.go('app-guidance', 1300); await S.click('.gh-unroll', 0, 900);
const doors = await S.page.evaluate(() => [...document.querySelectorAll('.gh button, .gh a')].filter((e) => window.__fc.vis(e)).map((e) => (e.getAttribute('class') || '') + ' :: ' + e.textContent.trim().slice(0, 40)));
rows.push({ label: 'hub buttons', value: doors.slice(0, 24) });
for (const rx of [/domains/i, /chapters/i, /stars/i, /blueprint/i]) { await S.go('app-today', 400); await S.go('app-guidance', 1200); await S.click('.gh-unroll', 0, 800); const ok = await S.page.evaluate((src) => { const re = new RegExp(src, 'i'); const b = [...document.querySelectorAll('.gh button')].filter((e) => window.__fc.vis(e) && re.test(e.textContent) && /read|open|→|›/i.test(e.textContent + e.getAttribute('aria-label'))).pop() || [...document.querySelectorAll('.gh button')].filter((e) => window.__fc.vis(e) && re.test(e.textContent + (e.getAttribute('aria-label') || ''))).pop(); if (!b) return false; b.click(); return true; }, rx.source); await sleep(1300); await probe(`hub door ${rx.source} (clicked ${ok})`); }
// 2. the words sheet
await S.go('app-reading', 700); await jwait(); await S.page.evaluate(() => window.__journeyGo('catalogue')); await sleep(900);
const w = await S.click('.wordsnote .wn-chips button', 0, 900); await probe(`reading.wordsheet (chip clicked ${w})`); await S.esc(); await S.click('.wp-x', 0, 400);
// 3. the upgrade sheet over the catalogue, and the sign-in sheet
await S.page.evaluate(() => window.__openUpgrade && window.__openUpgrade()); await sleep(1200); await probe('upgrade.sheet over the catalogue'); await S.esc(); await sleep(300);
await S.page.evaluate(() => { const x = [...document.querySelectorAll('[role="dialog"] button')].find((e) => /close|not now/i.test(e.textContent + (e.getAttribute('aria-label') || ''))); if (x) x.click(); }); await sleep(400);
await S.go('app-profile', 1200); await probe('profile');
const si = await S.page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((e) => window.__fc.vis(e) && /sign in|create account|save your|log in/i.test(e.textContent)); if (!b) return null; const t = b.textContent.trim().slice(0, 30); b.click(); return t; }); await sleep(1000); await probe(`profile.auth (clicked ${si})`); await S.esc();
// 4. the meetings part: a reader born in a 丙午 year (1966) meets the 丙午 year 2026
await S.fresh(); await S.seed({ year: 1966, month: 6, day: 15, hour: 10 }, 'advisor'); await S.go('app-today', 600); await S.go('app-year', 1100); await probe('almanac.year');
await S.click('.yc-tile-zodiac', 0, 1000); for (let k = 0; k < 14; k++) { await probe(`year zodiac page ${k + 1}`); if (!(await S.next())) break; await sleep(450); }
// 5. codex: as it opens, and after a tap on another entry
await S.go('app-codex', 1200); await probe('codex as it opens'); const n = await S.page.evaluate(() => { const b = [...document.querySelectorAll('[data-codex] button')].filter((e) => window.__fc.vis(e)); b.forEach((x) => { if (x.getAttribute('aria-expanded') === 'true' || true) return; }); return b.length; });
await S.page.evaluate(() => { const o = [...document.querySelectorAll('[data-codex]')].find((e) => e.querySelector('.mo-in')); const b = o && o.querySelector('button'); if (b) b.click(); }); await sleep(700); await probe('codex with the first entry closed');
fs.writeFileSync(out, JSON.stringify(rows, null, 1)); console.log('stops', rows.length); for (const r of rows) console.log(' ', r.label, '|', r.hash || '', '|', r.js || '', '|', r.leaf || '', '|', r.guide || '', '|', (r.hit2 || r.value || []).toString().slice(0, 200));
await S.close();
