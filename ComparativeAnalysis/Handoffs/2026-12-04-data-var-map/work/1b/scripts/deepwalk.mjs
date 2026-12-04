// Phase 1B, after the buddy check: a walk that opens every disclosure. Switch on (or off with design=before).
// At every stop: read the visible text (inactive journey screens hidden for the read), open every closed expander,
// every tab, and tap every other control once (pills, chips, links, doors, tiles), read what opens, then put the page back.
// usage: node deepwalk.mjs <chart> <tier> <out.json> [parts] [on|before]
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const [chartName, tier, out, parts = 'all', design = 'on'] = process.argv.slice(2);
const CHARTS = { ref: { year: 1995, month: 4, day: 29, hour: 18 }, bal: { year: 1995, month: 5, day: 13, hour: 16 }, nohour: { year: 1995, month: 5, day: 5, hour: null, hourUnknown: true, timeUnknown: true }, b: { year: 1990, month: 9, day: 17, hour: 5 }, x1: { year: 1988, month: 2, day: 14, hour: 7 }, x2: { year: 1979, month: 9, day: 3, hour: 22 }, x3: { year: 2001, month: 11, day: 27, hour: 13 }, x4: { year: 1964, month: 6, day: 30, hour: 2 }, x5: { year: 1983, month: 1, day: 9, hour: 11 }, x6: { year: 1972, month: 8, day: 21, hour: 15 }, x7: { year: 1999, month: 3, day: 6, hour: 20 }, x8: { year: 1957, month: 10, day: 12, hour: 9 } };
const chart = CHARTS[chartName]; const want = (p) => parts === 'all' || parts.split(',').includes(p);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let b, ctx, page; const errs = [];
const launch = async () => { try { await b?.close(); } catch {} b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  ctx = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await ctx.addInitScript((d) => { try { localStorage.setItem('elm.dev.device', 'off'); if (d === 'before') localStorage.setItem('elm.dev.design', 'before'); else localStorage.removeItem('elm.dev.design'); } catch {} }, design);
  page = await ctx.newPage(); page.on('pageerror', (e) => errs.push(String(e).slice(0, 160))); page.on('dialog', (d) => d.dismiss().catch(() => {}));
  await page.goto('http://localhost:5191/', { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth); await page.addStyleTag({ content: '.qa-cap .jscreen:not(.active){display:none!important} .qa-cap [class*="devbar" i],.qa-cap [class*="dev-bar" i],.qa-cap [data-devbar]{display:none!important}' }); await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [chart, tier]); await sleep(600); };
await launch();

const DATA = {}; const LOG = []; const TAPPED = new Set(); const OPENED = {}; const say = (...a) => { LOG.push(a.join(' ')); };
const read = () => page.evaluate(() => { const h = document.documentElement; h.classList.add('qa-cap'); const vis = (e) => !e.closest('.jscreen:not(.active)') && e.getClientRects().length > 0; const t = document.body.innerText; const aria = [...document.querySelectorAll('[aria-label]')].filter(vis).map((e) => e.getAttribute('aria-label')).filter((s) => s && s.length > 12);
  const img = []; for (const e of document.querySelectorAll('img, image, [style*="url("]')) { if (!vis(e)) continue; const raw = (e.getAttribute('src') || '') + ' ' + (e.getAttribute('href') || '') + ' ' + (e.getAttribute('style') || ''); for (const m of raw.matchAll(/\/(?:concept-arts|art|backgrounds|icons)\/[^'")\s?]+/g)) img.push(decodeURIComponent(m[0])); }
  const use = [...document.querySelectorAll('use')].filter((u) => u.ownerSVGElement && vis(u.ownerSVGElement)).map((u) => ((u.getAttribute('href') || u.getAttribute('xlink:href') || '').split('#')[1] || '')).filter(Boolean);
  h.classList.remove('qa-cap'); return { t, aria, img, use, dp2: h.classList.contains('dp2') ? 1 : 0 }; });
const alive = () => { if (!b.isConnected() || page.isClosed()) throw new Error('browser closed'); };
const cap = async (label) => { alive(); let r; try { r = await read(); } catch { alive(); return ''; } const D = (DATA[label] ||= { t: new Set(), img: new Set(), use: new Set(), dp2: r.dp2, stops: 0 }); D.stops++; for (const ln of r.t.split('\n')) { const s = ln.replace(/\s+/g, ' ').trim(); if (s.length >= 2) D.t.add(s); } r.aria.forEach((s) => D.t.add('@aria ' + s)); r.img.forEach((s) => D.img.add(s)); r.use.forEach((s) => D.use.add(s)); return r.t; };
const text = async () => { alive(); try { return (await read()).t; } catch { alive(); return ''; } };
const goto = async (r, ms = 1000) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
const jgo = async (...a) => { await goto('app-reading', 800); await page.evaluate((x) => window.__journeyGo && window.__journeyGo(...x), a); await sleep(1000); };
const VIS = `(e) => !e.closest('.jscreen:not(.active), nav, [class*="devbar" i], [class*="dev-bar" i]') && e.getClientRects().length > 0 && !e.disabled`;
const click = (sel, i = 0) => page.evaluate(new Function('a', `const [s, k] = a; const vis = ${VIS}; const v = [...document.querySelectorAll(s)].filter(vis); if (!v[k]) return false; v[k].click(); return true;`), [sel, i]);
const count = (sel) => page.evaluate(new Function('s', `const vis = ${VIS}; return [...document.querySelectorAll(s)].filter(vis).length;`), sel);
const next = () => click('button[aria-label="Next card"]');
const closeLayer = async () => { await page.keyboard.press('Escape').catch(() => {}); await sleep(150); await page.evaluate(() => { const s = [...document.querySelectorAll('[class*="scrim"], [aria-label="Close"], [aria-label="close"], .wp-x, [class*="sheet"] [class*="close"]')].find((e) => e.getClientRects().length > 0 && !e.closest('.jscreen:not(.active)')); if (s) s.click(); }); await sleep(350); };
// every closed expander of the page
const expand = async (label) => { const n = await page.evaluate(new Function(`const vis = ${VIS}; const v = [...document.querySelectorAll('[aria-expanded="false"]')].filter(vis).filter((e) => e.getAttribute('role') !== 'tab'); v.forEach((e) => e.click()); return v.length;`)); if (n) { await sleep(450); await cap(label); (OPENED.expanders ||= []).push(`${label}: ${n}`); } return n; };
const SKIP = /next card|previous card|^back$|sign ?out|log ?out|delete|reset|clear my|remove|become a founding|subscribe|checkout|\$\d|pay |restore purchase|save image|download|copy link|send$|sign in|log in|create account|continue with|allow notifications|turn on reminders|start over|begin again|new reading/i;
const CAND = `const vis = ${VIS}; const sel = 'button, [role="button"], a, summary, [tabindex="0"], .role-pill, [class*="pill"], [class*="chip"], [class*="door"], [class*="kw"]'; const seen = []; const out = [];
  [...document.querySelectorAll(sel)].filter(vis).forEach((e) => { if (seen.includes(e) || e.getAttribute('role') === 'tab' || e.getAttribute('aria-expanded') === 'false') return; if (seen.some((p) => p !== e && p.contains(e) && p.matches('button, [role="button"], a'))) return;
    const clickable = e.matches('button, [role="button"], a, summary') || getComputedStyle(e).cursor === 'pointer'; if (!clickable) return; seen.push(e);
    const cls = (typeof e.className === 'string' ? e.className : '').split(' ').filter(Boolean).slice(0, 3).join('.'); const txt = (e.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 48); const al = (e.getAttribute('aria-label') || '').slice(0, 40); const href = e.getAttribute('href') || '';
    out.push({ e, sig: e.tagName + '|' + cls + '|' + txt + '|' + al, txt, al, cls, href }); });`;
const list = () => page.evaluate(new Function(`${CAND} return out.map(({ e, ...r }) => r);`));
const tapSig = (sig) => page.evaluate(new Function('sig', `${CAND} const it = out.find((x) => x.sig === sig); if (!it) return false; it.e.click(); return true;`), sig);
// tap every control of the page once in the run, read what it opens, and put the page back
const tapAll = async (label, reopen, max = 16) => { let items; try { items = await list(); } catch { return 0; } let got = 0; let n = 0;
  for (const it of items) { if (n >= max) break; if (TAPPED.has(it.sig)) continue; if (SKIP.test(it.txt) || SKIP.test(it.al) || /^https?:|^mailto:/.test(it.href) || /lf-(next|prev)|back|tabbar|devbar/i.test(it.cls)) continue; TAPPED.add(it.sig); n++;
    const before = await text(); let ok = false; try { ok = await tapSig(it.sig); } catch {}
    if (!ok) continue; await sleep(650); const after = await text(); if (after === before) continue; got++; await cap(label); await expand(label); (OPENED.taps ||= []).push(`${label} > ${(it.txt || it.al || it.cls).slice(0, 40)}`);
    { let k = 0; while (k < 14 && (await next())) { k++; await sleep(380); await cap(label); await expand(label); } if (k) (OPENED.door_pages ||= []).push(`${label} > ${(it.txt || it.al || it.cls).slice(0, 30)}: ${k} more pages`); }
    await closeLayer(); let back = await text(); if (back !== before) { try { await reopen(); } catch {} back = await text(); if (back !== before) { await closeLayer(); try { await reopen(); } catch {} } } }
  return got; };
const tabsHere = () => count('[role="tab"]');
// one page: read, expand, each tab of the page, every control
const pageDeep = async (label, reopen) => { await cap(label); await expand(label); const nt = await tabsHere(); if (nt > 1) { for (let t = 0; t < nt; t++) { if (!(await click('[role="tab"]', t))) continue; await sleep(550); await cap(label); await expand(label); await tapAll(label, async () => { await reopen(); await click('[role="tab"]', t); await sleep(500); }, 10); let k = 0; while (k < 30 && (await next())) { k++; await sleep(420); await cap(label); await expand(label); await tapAll(label, async () => { await reopen(); await click('[role="tab"]', t); await sleep(400); for (let j = 0; j < k; j++) { await next(); await sleep(260); } }, 8); } await reopen(); } (OPENED.tabs ||= []).push(`${label}: ${nt}`); } await tapAll(label, reopen); };
// a reader: every page
const rewind = async () => { for (let n = 0; n < 45; n++) { if (!(await click('button[aria-label="Previous card"]'))) break; await sleep(160); } };
const reader = async (label, open0) => { const open = async () => { await open0(); await rewind(); await sleep(200); }; await open(); let i = 0; for (; i < 45; i++) { const at = i; await pageDeep(label, async () => { await open(); for (let j = 0; j < at; j++) { await next(); await sleep(260); } }); if (!(await next())) break; await sleep(480); } say(label, 'pages', i + 1); return i + 1; };
const DONE = new Set();
if (fs.existsSync(out)) { try { const prev = JSON.parse(fs.readFileSync(out, 'utf8')); if (prev.deep && prev.chart === chartName && prev.tiers[0] === tier) { for (const [l, v] of Object.entries(prev.data)) DATA[l] = { t: new Set(v.t), img: new Set(v.img), use: new Set(v.use), dp2: v.dp2, stops: v.stops }; (prev.done || []).forEach((x) => DONE.add(x)); (prev.log || []).forEach((x) => LOG.push(x)); for (const [k, v] of Object.entries(prev.opened || {})) OPENED[k] = v; (prev.tapped || []).forEach((x) => TAPPED.add(x)); } } catch {} }
const save = () => fs.writeFileSync(out, JSON.stringify({ chart: chartName, tiers: [tier], design, deep: true, done: [...DONE], data: Object.fromEntries(Object.entries(DATA).map(([l, v]) => [l, { dp2: v.dp2, stops: v.stops, t: [...v.t], img: [...v.img], use: [...v.use] }])), opened: OPENED, tapped: [...TAPPED], log: LOG, missed: LOG.filter((l) => l.startsWith('FAIL')), errs: errs.slice(0, 12) }));
const TASKS = []; const step = (part, name, f) => TASKS.push({ part, name, f });
const EL = ['wood', 'fire', 'earth', 'metal', 'water'];
step('reading', 'reading tab', async () => { const cat = async () => { await jgo('catalogue'); }; await cat(); await pageDeep('Reading tab', cat); });
for (const el of EL) step('reading', `sheet ${el}`, async () => { const o = async () => { await jgo('sheet', el); await sleep(300); }; await o(); await pageDeep('Energy sheet', o); });
step('reading', 'run', async () => { await reader('Day Master reading', () => jgo('run')); });
step('reading', 'day master page', async () => { let dmOk = true; await reader('Day Master page', async () => { await jgo('catalogue'); dmOk = await click('.v5-iddoor'); await sleep(1100); }); if (!dmOk) say('FAIL Day Master page: .v5-iddoor not found'); });
step('reading', 'share', async () => { await jgo('catalogue'); await click('.share-card-btn, button[aria-label*="hare" i], .mg-share'); await sleep(1000); await cap('Share card'); await closeLayer(); });
for (const el of EL) {
  step('energy', `element ${el}`, async () => { const o = async () => { await jgo('element', el); }; await o(); await pageDeep('Energy page, two tiles', o); });
  step('energy', `own ${el}`, async () => { await reader("The energy's own pages", () => jgo('elsec', el, 'mech')); });
  step('energy', `fn ${el}`, async () => { await reader('The function pages', () => jgo('elsec', el, 'fn')); });
}
step('guidance', 'hub', async () => { const hub = async () => { await goto('app-reading', 500); await goto('app-guidance', 1200); }; await hub(); await click('.gh-unroll'); await sleep(500); await pageDeep('Guidance hub', hub); const dh = () => jgo('domains'); await dh(); await pageDeep('Domains', dh); });
for (const d of ['Career', 'Wealth', 'Love', 'Family', 'Social', 'Health', 'Mind', 'Growth']) step('guidance', `domain ${d}`, async () => { await reader('A domain', () => jgo('domain', d)); });
for (const [n, lab] of [['chapters', 'Life Chapters'], ['stars', 'Stars'], ['blueprint', 'Blueprint']]) step('guidance', n, async () => { await reader(lab, () => jgo(n)); });
step('guidance', 'codex mentor upgrade', async () => {
  const cx = async () => { await goto('app-reading', 500); await goto('app-codex', 1200); }; await cx(); await pageDeep('Codex', cx);
  await goto('app-consultant', 1300); await cap('Your Mentor'); await expand('Your Mentor');
  await goto('app-guidance', 900); await page.evaluate(() => window.__openUpgrade && window.__openUpgrade()); await sleep(1200); await cap('Upgrade sheet'); await expand('Upgrade sheet'); const nt = await tabsHere(); for (let t = 0; t < nt; t++) { await click('[role="tab"]', t); await sleep(400); await cap('Upgrade sheet'); } });
step('almanac', 'hub decade', async () => { const hub = async () => { await goto('app-profile', 400); await goto('app-today', 1200); }; await hub(); await pageDeep('Almanac hub', hub); await reader('Life Chapters', async () => { await goto('app-profile', 400); await goto('app-decade', 1100); }); });
for (const [r, lab, tiles] of [['app-day', 'Almanac day', ['.adb-tile-sits', '.adb-tile-cond']], ['app-month', 'Almanac month', ['.adb-tile-sits', '.adb-tile-cond']], ['app-year', 'Almanac year', ['.yc-tile-energy', '.yc-tile-zodiac', '.yc-tile-measures']]]) for (let t = 0; t < (r === 'app-year' ? 3 : 1); t++) {
  const base = async () => { await closeLayer(); await goto('app-profile', 400); await goto(r, 1000); };
  const cat = async () => { await base(); if (r === 'app-year') { await click('[role="tab"]', t); await sleep(600); } };
  step('almanac', `${r} tab${t} catalogue`, async () => { await cat(); await cap(lab); await expand(lab); await tapAll(lab, cat, 10); });
  for (const tile of tiles) step('almanac', `${r} tab${t} ${tile}`, async () => { let opened = true; await reader(`${lab}, a reading`, async () => { await cat(); opened = await click(tile); await sleep(850); }); if (!opened) say(`${lab} tab${t} ${tile} not there`); });
}
const rev = async () => { await goto('app-profile', 400); await goto('app-compat', 900); await page.evaluate((x) => window.__seedCompat(x), { year: 1996, month: 12, day: 14, hour: 9 }); await sleep(1400); };
step('compat', 'door add', async () => {
  const door = async () => { await goto('app-profile', 400); await goto('app-compat', 1200); }; await door(); await pageDeep('Compatibility door', door);
  await goto('compat-friends', 1100); await cap('Adding a person'); if (await count('.cfb-field input')) { await page.fill('.cfb-field input', 'Mara').catch(() => {}); await sleep(300); }
  for (let k = 0; k < 7; k++) { if (k === 2 && (await count('.cfb-link:not(.soft)'))) { await click('.cfb-link:not(.soft)'); await sleep(600); await click('.cfb-grid .cfb-opt', 2); await sleep(300); } if (await count('.cfb-stack .cfb-opt')) { await click('.cfb-stack .cfb-opt', 1); await sleep(300); } await cap('Adding a person'); await expand('Adding a person'); const ok = await click('.cfb-next'); await sleep(850); if (!ok) break; } await cap('Adding a person'); });
step('compat', 'reveal', async () => { await rev(); await pageDeep('Compatibility reveal', rev); });
for (const [sel, lab] of [['.cmp-tile-fit', 'How you two fit'], ['.cmp-tile-meas', 'How you two measure']]) step('compat', lab, async () => { let ok = true; await reader(lab, async () => { await rev(); ok = await click(`.cmp ${sel}, ${sel}`); await sleep(850); }); if (!ok) say(`FAIL compat ${sel} not found`); });
step('rest', 'profile pillars', async () => { const pf = async () => { await goto('app-reading', 400); await goto('app-profile', 1200); }; await pf(); await pageDeep('Profile', pf); const pl = async () => { await goto('app-reading', 400); await goto('app-pillars', 1200); }; await pl(); await pageDeep('Birth chart', pl); });
step('rest', 'hour first run', async () => { await goto('chart-resonance', 1200); await cap('Finding your hour'); for (let k = 0; k < 6; k++) { const ok = await click('.jscreen.active button, main button'); await sleep(650); await cap('Finding your hour'); if (!ok) break; }
  for (const st of ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a']) { await goto(st, 650); await cap('First run'); await expand('First run'); } });
step('rest', 'revelation', async () => { await goto('reveal', 1900); await cap('The revelation'); for (let k = 0; k < 18; k++) { if (await page.evaluate(() => typeof window.__journeyGo === 'function')) { await page.evaluate((x) => window.__journeyGo('story', x), k); await sleep(900); } else await sleep(500); await cap('The revelation'); await expand('The revelation'); } });
step('rest', 'routes with no door', async () => { for (const [r, lab] of [['app-selfreport', 'No door: Self-Report route'], ['app-manual', 'No door: Energy Manual route'], ['app-draw', 'No door: Draw route']]) { await goto('app-reading', 400); await goto(r, 1200); await cap(lab); } });
// run: each task up to three times. A browser that was closed under us is started again and the task repeated.
for (const tk of TASKS) { if (!want(tk.part) || DONE.has(tk.name)) continue; let okk = false;
  for (let attempt = 0; attempt < 3 && !okk; attempt++) { try { if (!b.isConnected() || page.isClosed()) await launch(); await tk.f(); okk = true; } catch (e) { const msg = String(e).slice(0, 120); if (/closed|crash|disconnected|Target/i.test(msg) || !b.isConnected()) { say(`restart at ${tk.name}: ${msg.slice(0, 60)}`); try { await launch(); } catch { await sleep(3000); try { await launch(); } catch {} } } else { say('FAIL', tk.name, msg); break; } } }
  if (okk) DONE.add(tk.name); else if (!LOG.some((l) => l.startsWith('FAIL') && l.includes(tk.name))) say('FAIL', tk.name, 'three attempts');
  try { await closeLayer(); } catch {} save(); }
save(); console.log(chartName, tier, design, 'tasks', DONE.size, 'of', TASKS.filter((t) => want(t.part)).length, 'labels', Object.keys(DATA).length, 'lines', Object.values(DATA).reduce((n, d) => n + d.t.size, 0), 'stops', Object.values(DATA).reduce((n, d) => n + d.stops, 0), 'taps', (OPENED.taps || []).length, 'tabs', (OPENED.tabs || []).length, 'expanders', (OPENED.expanders || []).length, 'fail', LOG.filter((l) => l.startsWith('FAIL')).length, 'restarts', LOG.filter((l) => l.startsWith('restart')).length, 'errs', errs.length); try { await b.close(); } catch {}
