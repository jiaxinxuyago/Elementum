// ICR-0: what the newest design draws, by walking the running build. Design switch ON (dev default).
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [chartName, tiersArg, out, mode = 'all', design = 'on'] = process.argv.slice(2);
const CHARTS = { ref: { year: 1995, month: 4, day: 29, hour: 18 }, bal: { year: 1995, month: 5, day: 13, hour: 16 }, nohour: { year: 1995, month: 5, day: 5, hour: null, hourUnknown: true }, x1: { year: 1988, month: 2, day: 14, hour: 7 }, x2: { year: 1979, month: 9, day: 3, hour: 22 }, x3: { year: 2001, month: 11, day: 27, hour: 13 }, x4: { year: 1992, month: 6, day: 18, hour: 4 }, x5: { year: 1984, month: 12, day: 8, hour: 10 }, x6: { year: 1999, month: 3, day: 21, hour: 16 }, x7: { year: 1975, month: 7, day: 30, hour: 19 }, x8: { year: 2004, month: 1, day: 9, hour: 1 } };
const chartList = chartName.split(',').map((c) => CHARTS[c]); let chart = chartList[0]; const tiers = tiersArg.split(',');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
await ctx.addInitScript((design) => {
  try { localStorage.setItem('elm.dev.device', 'off'); if (design === 'before') localStorage.setItem('elm.dev.design', 'before'); else localStorage.removeItem('elm.dev.design'); localStorage.removeItem('elm.dev.lcw'); localStorage.removeItem('elm.dev.fn'); } catch {}
  const C = (window.__census = { label: 'boot', data: {} });
  const vis = (el) => {
    if (el.closest('.jscreen:not(.active), [data-lf-off], [class*="devbar" i], [class*="dev-bar" i]')) return false;
    const ok = el.checkVisibility ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true }) : true;
    if (!ok) return false; const r = el.getBoundingClientRect();
    return r.width > 0.5 && r.height > 0.5 && r.right > 0 && r.left < innerWidth;
  };
  const n = (v) => (v == null ? '' : String(v).replace(/\s+/g, ' ').trim());
  const fp = (s) => [...s.querySelectorAll('path,circle,rect,line,ellipse,polyline,polygon')].map((e) => {
    const t = e.tagName.toLowerCase(); const a = (k) => n(e.getAttribute(k));
    const g = t === 'path' ? a('d').slice(0, 80) : t === 'circle' ? [a('cx'), a('cy'), a('r')].join(',') : t === 'rect' ? [a('x'), a('y'), a('width'), a('height')].join(',') : t === 'line' ? [a('x1'), a('y1'), a('x2'), a('y2')].join(',') : t === 'ellipse' ? [a('cx'), a('cy'), a('rx'), a('ry')].join(',') : a('points').slice(0, 80);
    return t + ':' + g; }).join('|').slice(0, 600);
  const MARKS = { 'Brush level': '.ink-level', 'Thread and bead': '.ink-thread:not(.wash)', 'Thread with a wash': '.ink-thread.wash', 'Bead count': '.ink-count', 'Lift arrows': '.ink-lift', 'Ripples': '.ink-ripples', 'Brush ring': '.ink-ring' };
  const CH = new Set(['解', '典', '克', '生', '主']);
  const sample = () => {
    const D = (C.data[C.label] ||= { t: {} });
    const root = document.querySelector('#root') || document.body;
    const lines = (root.innerText || '').split('\n');
    for (const ln of lines) { const s = ln.replace(/\s+/g, ' ').trim(); if (s.length >= 2) D.t[s] = 1; }
    for (const e of document.querySelectorAll('[aria-label]')) { const s = (e.getAttribute('aria-label') || '').trim(); if (s.length > 12 && vis(e)) D.t['@aria ' + s] = 1; }
    D.img ||= {};
    for (const e of document.querySelectorAll('img, image, [style*="url("]')) { if (!vis(e)) continue; const raw = (e.getAttribute('src') || '') + ' ' + (e.getAttribute('href') || '') + ' ' + (e.getAttribute('style') || ''); for (const m of raw.matchAll(/\/(?:concept-arts|art|backgrounds|icons)\/[^'")\s?]+/g)) D.img[decodeURIComponent(m[0])] = 1; }
    for (const u of document.querySelectorAll('use')) { const h = u.getAttribute('href') || u.getAttribute('xlink:href') || ''; const id = h.split('#')[1]; const sv = u.ownerSVGElement; if (id && sv && vis(sv)) (D.use ||= {})[id] = 1; }
    D.dp2 = document.documentElement.classList.contains('dp2') ? 1 : 0;
  };
  C.sample = sample; setInterval(() => { try { sample(); } catch {} }, 300);
}, design);
const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 140)));
await page.goto('http://localhost:5191/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
const reached = []; const missed = []; const ACC = {};
const flush = async () => { let d = {}; try { d = await page.evaluate(() => { window.__census.sample(); const x = window.__census.data; window.__census.data = {}; return x; }); } catch {} for (const [l, v] of Object.entries(d)) { const a = (ACC[l] ||= { t: {}, img: {}, use: {}, dp2: v.dp2 }); Object.assign(a.t, v.t); Object.assign(a.img, v.img || {}); Object.assign(a.use, v.use || {}); } };
const reload = async () => { await flush(); await page.reload({ waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth); };
const label = async (l) => { await page.evaluate((x) => { window.__census.sample(); window.__census.label = x; }, l); reached.push(l); };
const goto = async (r, ms = 1100) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
const jgo = async (...a) => { await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(950); };
const esc = async () => { await page.keyboard.press('Escape').catch(() => {}); await sleep(200); };
const clickVis = async (sel, i = 0) => page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('.jscreen:not(.active)') && !e.disabled && getComputedStyle(e).visibility !== 'hidden'; }); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]);
const countVis = async (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('.jscreen:not(.active)') && !e.disabled; }).length, sel);
const scrollAll = async () => { for (let k = 0; k < 8; k++) { const more = await page.evaluate(() => { const els = [...document.querySelectorAll('*')].filter((e) => { const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 20 && e.clientHeight > 200 && !e.closest('.jscreen:not(.active)'); }); const sc = els.sort((a, c) => c.clientHeight - a.clientHeight)[0] || document.scrollingElement; const before = sc.scrollTop; sc.scrollTop += 600; return sc.scrollTop > before; }); await sleep(350); if (!more) break; } await page.evaluate(() => { for (const e of document.querySelectorAll('*')) if (e.scrollTop) e.scrollTop = 0; }); };
const walk = async (max = 45) => { let n = 0; for (; n < max; n++) { await sleep(500); const ok = await clickVis('button[aria-label="Next card"]'); if (!ok) break; } await sleep(400); return n; };
const doors = async () => { // the Advisor's workings and other in-reader doors that open more pages of the same reader
  const n = await countVis('.lf button:not([aria-label="Next card"]):not([aria-label="Previous card"])');
  for (let i = 0; i < Math.min(n, 4); i++) { const t = await page.evaluate((k) => { const v = [...document.querySelectorAll('.lf button:not([aria-label="Next card"]):not([aria-label="Previous card"])')].filter((e) => e.getBoundingClientRect().width > 0 && !e.closest('.jscreen:not(.active)')); const e = v[k]; return e ? (e.textContent || '').trim().slice(0, 40) : ''; }, i); if (/read from|How .* (read|was)|workings/i.test(t)) { await clickVis('.lf button:not([aria-label="Next card"]):not([aria-label="Previous card"])', i); await sleep(700); await walk(12); } }
};
const ALM = /^(almanac hub|Almanac day|Almanac month|Almanac year|journey hook)$/;
const step = async (name, fn) => { if (mode === 'alm' && !ALM.test(name)) return; try { await fn(); } catch (e) { missed.push(`${name}: ${String(e).slice(0, 100)}`); } await esc(); };
const seed = async (tier) => { await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [chart, tier]); await sleep(500); };
for (const ch of chartList) { chart = ch; for (const tier of tiers) {
  const T = (s) => `${s}`; await reload(); await seed(tier);
  await step('journey hook', async () => { await goto('app-reading', 1500); const ok = await page.evaluate(() => typeof window.__journeyGo === 'function'); if (!ok) missed.push('journey hook absent on app-reading'); });
  await step('reading tab', async () => { await label('Reading tab'); await goto('app-reading', 1400); await jgo('catalogue'); await scrollAll(); });
  for (const el of ['wood', 'fire', 'earth', 'metal', 'water']) {
    await step(`sheet ${el}`, async () => { await label('Energy sheet'); await goto('app-reading', 900); await jgo('sheet', el); await sleep(600); });
    await step(`element ${el}`, async () => { await label('Energy page, two tiles'); await jgo('element', el); await scrollAll(); });
    await step(`mech ${el}`, async () => { await label("The energy's own pages"); await jgo('elsec', el, 'mech'); await walk(); });
    await step(`fn ${el}`, async () => { await label('The function pages'); await jgo('elsec', el, 'fn'); await walk(); });
  }
  await step('run', async () => { await label('Day Master reading'); await goto('app-reading', 900); await jgo('run'); await walk(); });
  await step('share', async () => { await label('Share card'); await goto('app-reading', 900); await jgo('catalogue'); const ok = await clickVis('.share-card-btn, button[aria-label*="hare" i], .mg-share'); await sleep(1200); if (!ok) missed.push('share card: no share button found'); });
  await step('pillars', async () => { await label('Birth chart'); await goto('app-pillars', 1300); await scrollAll(); });
  await step('guidance', async () => { await label('Guidance hub'); await goto('app-guidance', 1400); await clickVis('.gh-unroll'); await sleep(600); const n = await countVis('[role="tab"]'); for (let i = 0; i < n; i++) { await clickVis('[role="tab"]', i); await sleep(500); } await scrollAll(); });
  for (const d of ['domains', 'chapters', 'stars', 'blueprint']) await step(d, async () => { await label({ domains: 'Domains', chapters: 'Life Chapters', stars: 'Stars', blueprint: 'Blueprint' }[d]); await goto('app-reading', 900); await jgo(d); await walk(); await doors(); });
  for (const w of (mode === 'alm' ? [] : ['Career', 'Wealth', 'Love', 'Family', 'Health', 'Mind', 'Social', 'Growth'])) await step(`domain ${w}`, async () => { await label('A domain'); await goto('app-reading', 800); await jgo('domain', w); await walk(); });
  await step('codex', async () => { await label('Codex'); await goto('app-codex', 1300); await scrollAll(); await label('A Codex entry'); const ok = await clickVis('.cx-entry, [class*="codex"] button, .jscreen.active button, main button'); await sleep(900); await scrollAll(); if (!ok) missed.push('codex: no entry button'); });
  await step('mentor', async () => { await label('Your Mentor'); await goto('app-consultant', 1500); await scrollAll(); });
  await step('upgrade', async () => { await label('Upgrade sheet'); await goto('app-guidance', 900); await page.evaluate(() => window.__openUpgrade && window.__openUpgrade()); await sleep(1300); await scrollAll(); });
  await step('almanac hub', async () => { await label('Almanac hub'); await goto('app-today', 1400); await scrollAll(); const n = await countVis('.ahb-tile'); for (let i = 0; i < n; i++) { await label('Almanac hub'); await goto('app-today', 1000); await clickVis('.ahb-tile', i); await label(['Almanac day', 'Almanac month', 'Almanac year', 'Life Chapters'][i] || 'Almanac'); await sleep(1100); await scrollAll(); } });
  for (const [r, lab] of [['app-day', 'Almanac day'], ['app-month', 'Almanac month'], ['app-year', 'Almanac year']]) await step(lab, async () => {
    await label(lab); await goto(r, 1300); const nt = await countVis('[role="tab"]'); const tabs = r === 'app-year' ? Math.max(1, nt) : 1;
    for (let t = 0; t < tabs; t++) { await goto(r, 900); if (r === 'app-year' && nt) { await clickVis('[role="tab"]', t); await sleep(800); } await scrollAll();
      const n = await countVis('.adb-tile, .yc-tile'); for (let i = 0; i < n; i++) { await goto(r, 900); if (r === 'app-year' && nt) { await clickVis('[role="tab"]', t); await sleep(700); } await clickVis('.adb-tile, .yc-tile', i); await label(`${lab}, a reading`); await sleep(900); await walk(); await doors(); await label(lab); } }
  });
  await step('decade', async () => { await label('Life Chapters'); await goto('app-decade', 1200); await walk(8); });
  await step('compat door', async () => { await label('Compatibility door'); await goto('app-compat', 1300); await scrollAll(); });
  await step('add a person', async () => { await label('Adding a person'); await goto('compat-friends', 1200);
    if (await countVis('.cfb-field input')) { await page.fill('.cfb-field input', 'Mara'); await sleep(300); }
    for (let k = 0; k < 7; k++) { if (k === 2 && (await countVis('.cfb-link:not(.soft)'))) { await clickVis('.cfb-link:not(.soft)'); await sleep(700); await clickVis('.cfb-grid .cfb-opt', 2); await sleep(300); }
      if (await countVis('.cfb-stack .cfb-opt')) { await clickVis('.cfb-stack .cfb-opt', 1); await sleep(300); }
      const ok = await clickVis('.cfb-next'); await sleep(900); if (!ok) break; } });
  await step('compat reveal', async () => { await label('Compatibility reveal'); await goto('app-compat', 900); await page.evaluate((x) => window.__seedCompat(x), { year: 1996, month: 12, day: 14, hour: 9 }); await sleep(1500); await scrollAll();
    for (const [sel, lab] of [['.cmp-tile-fit', 'How you two fit'], ['.cmp-tile-meas', 'How you two measure']]) { await label('Compatibility reveal'); await reload(); await seed(tier); await goto('app-compat', 900); await page.evaluate((x) => window.__seedCompat(x), { year: 1996, month: 12, day: 14, hour: 9 }); await sleep(1300); const ok = await clickVis(`.cmp ${sel}, ${sel}`); await label(lab); await sleep(900); await walk(); await doors(); if (!ok) missed.push(`compat: ${sel} not found`); }
    await label('Compatibility door'); await goto('app-compat', 1200); await scrollAll(); });
  await step('profile', async () => { await label('Profile'); await goto('app-profile', 1300); await scrollAll();
    const n = await countVis('.jscreen.active button, main button, [class*="profile" i] button'); const texts = await page.evaluate(() => [...document.querySelectorAll('button, a')].filter((e) => e.getBoundingClientRect().width > 0).map((e) => (e.textContent || '').trim().slice(0, 30)));
    for (const t of texts) { if (!/setting|notification|remind|sign in|log in|account|edit|time|hour|language/i.test(t) || /delete|sign out|log out|reset|clear/i.test(t)) continue; await goto('app-profile', 900); await page.evaluate((x) => { const e = [...document.querySelectorAll('button, a')].find((b) => (b.textContent || '').trim().startsWith(x)); if (e) e.click(); }, t); await label(`Profile: ${t.split(/\s+/).slice(0, 3).join(' ')}`); await sleep(1100); await scrollAll(); await esc(); await label('Profile'); } });
  await step('hour finder', async () => { await label('Finding your hour'); await goto('chart-resonance', 1300); for (let k = 0; k < 6; k++) { const ok = await clickVis('.jscreen.active button, main button'); await sleep(700); if (!ok) break; } });
  await step('first run', async () => { for (const st of ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a']) { await label(T('First run')); await goto(st, 700); } });
  await step('revelation', async () => { await label('The revelation'); await goto('reveal', 2000); for (let k = 0; k < 16; k++) { if (await page.evaluate(() => typeof window.__journeyGo === 'function')) await jgo('story', k); else await sleep(500); } });
  await label('end');
} }
await flush(); const data = Object.fromEntries(Object.entries(ACC).map(([l, v]) => [l, { dp2: v.dp2, t: Object.keys(v.t), img: Object.keys(v.img || {}), use: Object.keys(v.use || {}) }]));
fs.writeFileSync(out, JSON.stringify({ chart: chartName, tiers, design, data, missed, errs: errs.slice(0, 12) }));
console.log(chartName, design, 'labels', Object.keys(data).length, 'lines', Object.values(data).reduce((n, d) => n + d.t.length, 0), 'missed', missed.length, 'errs', errs.length);
await b.close();
