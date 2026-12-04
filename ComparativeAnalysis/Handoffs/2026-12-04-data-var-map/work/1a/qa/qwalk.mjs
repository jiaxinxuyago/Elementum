// QA walker (checker's own). usage: node qwalk.mjs <name> <y-m-d-h|y-m-d> <tier> <out.jsonl> [parts] [date]
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const PORT = 5193;
const [name, birth, tier, out, parts = 'all', date = ''] = process.argv.slice(2);
const [y, mo, d, h] = birth.split('-').map(Number); const chart = h == null || Number.isNaN(h) ? { year: y, month: mo, day: d, hour: null, hourUnknown: true } : { year: y, month: mo, day: d, hour: h };
const want = (p) => parts === 'all' || parts.split(',').includes(p);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
if (date) await ctx.clock.setFixedTime(new Date(date));
await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
await ctx.addInitScript({ path: path.join(HERE, 'qcollect.js') });
const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle' }); await page.waitForFunction(() => !!window.__seedBirth);
await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [chart, tier]); await sleep(600);
const W = fs.createWriteStream(out); let n = 0; const notes = [];
const go = async (r, ms = 1000) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
const jr = async (...a) => { await go('app-reading', 800); await page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => notes.push('no journeyGo')); await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1000); };
const click = async (sel, i = 0, ms = 800) => { const ok = await page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => window.__qa.vis(e) && !e.disabled); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]); await sleep(ms); return ok; };
const count = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => window.__qa.vis(e)).length, sel);
const settle = async () => { await page.evaluate(async () => { const sc = window.__qa.scroller(); if (!sc) return; for (let k = 0; k < 12; k++) { const b = sc.scrollTop; sc.scrollTop += 600; await new Promise((r) => setTimeout(r, 90)); if (sc.scrollTop === b) break; } sc.scrollTop = 0; }); await sleep(150); };
const snap = async (id, extra = {}, scope = null) => { if (!scope) await settle(); const items = await page.evaluate((s) => window.__qa.collect(s), scope); const hash = await page.evaluate(() => location.hash); W.write(JSON.stringify({ id, chart: name, tier, date: date || 'today', hash, ...extra, items }) + '\n'); n++; return items; };
const sig = () => page.evaluate(() => { const V = window.__qa.vis; const lf = [...document.querySelectorAll('.lf')].find(V); if (!lf) return null; const tx = (e) => (e ? (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70) : ''); const body = lf.querySelector('.lf-body') || lf; const units = [...body.querySelectorAll('section, .alp, .al-card, .cmp-leaf, .dp-head')].filter(V); const u = units[0] || body; const first = (s) => [...u.querySelectorAll(s)].find(V); return { n: lf.querySelectorAll('.lf-prog i').length, at: lf.querySelectorAll('.lf-prog i.on').length, u: (u.getAttribute('class') || ''), kids: [...u.children].filter(V).map((c) => (c.getAttribute('class') || c.tagName.toLowerCase()).split(/\s+/)[0]).join(','), ey: tx(first('.paper-ey, .dp-stepey, .al-l, .dmr-ey, .enp-ey, .fnp-ey')), h: tx(first('h1, h2, .paper-h')) }; });
const next = () => page.evaluate(() => { const x = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => !e.disabled && window.__qa.vis(e)); if (!x) return false; x.click(); return true; });
const rewind = async () => { for (let k = 0; k < 45; k++) { const ok = await page.evaluate(() => { const b = [...document.querySelectorAll('button[aria-label="Previous card"]')].find((x) => !x.disabled && window.__qa.vis(x)); if (!b) return false; b.click(); return true; }); if (!ok) break; await sleep(200); } await sleep(300); };
const DOORS = 'button.al-door, button.cmp-row.door, button.mg-link, button.lc-full, summary, [aria-expanded="false"]';
const cards = async (id, sub = '') => { await rewind(); let i = 0; for (; i < 45; i++) { await sleep(400); const s = await sig(); await snap(id, { sub, card: i, sig: s }); const nd = await count(DOORS); for (let k = 0; k < Math.min(nd, 6); k++) { const before = await page.evaluate(() => document.body.innerText.length); const lab = await page.evaluate(([sel, kk]) => { const v = [...document.querySelectorAll(sel)].filter((e) => window.__qa.vis(e) && !e.disabled); if (!v[kk]) return null; const t = (v[kk].getAttribute('class') || '') + '|' + v[kk].textContent.trim().slice(0, 30); v[kk].click(); return t; }, [DOORS, k]); await sleep(600); const modal = await page.evaluate(() => { const m = [...document.querySelectorAll('.mo-modal, [role="dialog"]')].find((e) => window.__qa.vis(e)); return m ? (m.getAttribute('class') || 'dialog') : null; }); const after = await page.evaluate(() => document.body.innerText.length); if (modal) { await snap(id + '>modal', { sub, card: i, door: lab, modal }); await page.keyboard.press('Escape'); await sleep(300); const still = await page.evaluate(() => !![...document.querySelectorAll('.mo-modal, [role="dialog"]')].find((e) => window.__qa.vis(e))); if (still) { await click('.mo-modal button[aria-label="Close"], .mo-close, .mo-x', 0, 300); } } else if (after !== before) { await snap(id, { sub, card: i, sig: s, door: lab, st: 'open' }); } } if (!(await next())) break; await sleep(450); } notes.push(`${id} ${sub} cards ${i + 1}`); };
const step = async (nm, fn) => { try { await fn(); } catch (e) { notes.push(`MISS ${nm}: ${String(e).slice(0, 160)}`); } await page.keyboard.press('Escape').catch(() => {}); };
const ELS = ['wood', 'fire', 'earth', 'metal', 'water'];
if (want('reading')) {
  await step('catalogue', async () => { await jr('catalogue'); await snap('reading.catalogue', { st: 'dominance' }); const segn = await count('.mg-seg button'); for (let k = 1; k < segn; k++) { await click('.mg-seg button', k, 700); await snap('reading.catalogue', { st: 'seg' + k }); } await click('.mg-seg button', 0, 400);
    const np = await count('.role-pill'); for (let k = 0; k < np; k++) { const lab = await page.evaluate((kk) => { const v = [...document.querySelectorAll('.role-pill')].filter((e) => window.__qa.vis(e)); return v[kk] ? v[kk].getAttribute('class') + '|' + v[kk].tagName + '|' + v[kk].textContent.trim() : null; }, k); await click('.role-pill', k, 700); const sc = await page.evaluate(() => { const e = [...document.querySelectorAll('.wordpop, .wp-sheet, .wp-dotcard')].find((x) => window.__qa.vis(x)); return e ? e.getAttribute('class') : null; }); if (sc) { await snap('reading.wordsheet', { pill: lab, pop: sc }, '.' + sc.trim().split(/\s+/)[0]); await page.keyboard.press('Escape'); await sleep(300); await click('.wp-x, .wordpop-x, .wp-close', 0, 300); } else notes.push('pill no sheet: ' + lab); await jr('catalogue'); } });
  await step('share', async () => { await jr('catalogue'); if (await click('.mg-wshare', 0, 1400)) await snap('reading.share', {}, '.scov'); else notes.push('MISS share'); await click('.scclose', 0, 300); });
  for (const el of ELS) {
    await step('sheet ' + el, async () => { await jr('sheet', el); await sleep(500); const sc = await page.evaluate(() => { const e = document.querySelector('.mg-sheetwrap') || document.querySelector('.mg-sheet'); return e ? '.' + e.getAttribute('class').trim().split(/\s+/)[0] : null; }); if (sc) await snap('reading.sheet', { sub: el }, sc); else notes.push('MISS sheet ' + el); });
    await step('element ' + el, async () => { await jr('element', el); await snap('reading.energy', { sub: el }); });
    await step('own ' + el, async () => { await jr('elsec', el, 'mech'); await cards('reading.energy.own', el); });
    await step('fn ' + el, async () => { await jr('elsec', el, 'fn'); await cards('reading.energy.fn', el); });
    await step('dom ' + el, async () => { await jr('elsec', el, 'dom'); await snap('legacy.energy.domains', { sub: el }); });
  }
  await step('run', async () => { await jr('run'); await cards('reading.dm'); });
  await step('daymaster', async () => { await jr('catalogue'); await click('.v5-iddoor', 0, 1000); await cards('reading.daymaster'); });
  await step('pillars', async () => { await go('app-pillars', 1200); await snap('profile.chart'); });
}
if (want('guidance')) {
  await step('hub', async () => { await go('app-today', 500); await go('app-guidance', 1300); await snap('guidance.hub', { st: 'rolled' }); if (await click('.gh-unroll', 0, 900)) await snap('guidance.hub', { st: 'unrolled' }); const ns = await count('.gh-scene'); for (let k = 0; k < ns; k++) { await go('app-today', 400); await go('app-guidance', 1100); await click('.gh-unroll', 0, 700); await click('.gh-scene', k, 900); await snap('guidance.hub>scene', { k, sig: await sig() }); } });
  await step('domains', async () => { await jr('domains'); await snap('guidance.domains'); });
  for (const dn of ['Career', 'Wealth', 'Love', 'Health']) await step('domain ' + dn, async () => { await jr('domain', dn); await cards('guidance.domain', dn + '/t0'); await rewind(); const nt = await count('.jscreen.active .dpp-tab'); for (let t = 1; t < nt; t++) { await jr('domain', dn); await rewind(); await click('.jscreen.active .dpp-tab', t, 900); const modal = await page.evaluate(() => { const m = [...document.querySelectorAll('.mo-modal, [role="dialog"]')].find((e) => window.__qa.vis(e)); return m ? (m.getAttribute('class') || 'dialog') : null; }); if (modal) { await snap('guidance.domain>modal', { sub: dn + '/t' + t, modal }); await page.keyboard.press('Escape'); await sleep(300); continue; } await cards('guidance.domain', dn + '/t' + t); } });
  await step('chapters', async () => { await jr('chapters'); await cards('guidance.chapters', 'short'); await jr('chapters'); await rewind(); if (await click('.lc-full', 0, 900)) await cards('guidance.chapters', 'full'); });
  await step('stars', async () => { await jr('stars'); await cards('guidance.stars'); });
  await step('blueprint', async () => { await jr('blueprint'); await cards('guidance.blueprint'); });
  await step('codex', async () => { await go('app-today', 400); await go('app-codex', 1200); await snap('codex.hub'); const nb = await count('.el-frame button'); notes.push('codex buttons ' + nb); for (const i of [1, 2, Math.floor(nb / 2), nb - 2]) { await go('app-today', 300); await go('app-codex', 1000); const t = await page.evaluate((k) => { const v = [...document.querySelectorAll('.el-frame button')].filter((e) => window.__qa.vis(e)); if (!v[k]) return null; const t = v[k].textContent.trim().slice(0, 40); v[k].click(); return t; }, i); await sleep(900); if (t) await snap('codex.entry', { tap: t }); } });
  await step('mentor', async () => { await go('app-today', 400); await go('app-consultant', 1400); await snap('guidance.mentor', { st: 'consent' }); const t = await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find((e) => window.__qa.vis(e) && /I understand|begin|agree|continue/i.test(e.textContent)); if (!x) return null; x.click(); return x.textContent.trim(); }); await sleep(900); if (t) await snap('guidance.mentor', { st: 'after:' + t }); });
  await step('upgrade', async () => { await go('app-guidance', 900); await page.evaluate(() => window.__openUpgrade && window.__openUpgrade()); await sleep(1300); const m = await page.evaluate(() => { const e = [...document.querySelectorAll('.mo-modal, [role="dialog"]')].find((x) => window.__qa.vis(x)); return e ? e.getAttribute('class') : null; }); await snap('upgrade.sheet', { modal: m }, m ? '.' + m.trim().split(/\s+/)[0] : null); await page.keyboard.press('Escape'); await sleep(300); await page.evaluate(() => window.__welcomeSeeker && window.__welcomeSeeker()); await sleep(1500); await snap('upgrade.welcome', {}); await sleep(3000); });
}
if (want('almanac')) {
  const alm = async (r, tile) => { await go('app-today', 800); await go(r, 1000); if (tile) await click(tile, 0, 900); };
  await step('alm hub', async () => { await go('app-reading', 500); await go('app-today', 1300); await snap('almanac.hub'); });
  await step('alm day', async () => { await alm('app-day'); await snap('almanac.day'); });
  for (const [lab, tile] of [['almanac.day.sits', '.adb-tile-sits'], ['almanac.day.cond', '.adb-tile-cond']]) await step(lab, async () => { await alm('app-day', tile); await cards(lab); });
  await step('alm month', async () => { await alm('app-month'); await snap('almanac.month'); });
  for (const [lab, tile] of [['almanac.month.sits', '.adb-tile-sits'], ['almanac.month.lands', '.amb-tile-lands']]) await step(lab, async () => { await alm('app-month', tile); await cards(lab); });
  await step('alm year', async () => { await alm('app-year'); await snap('almanac.year'); });
  for (const [lab, tile] of [['almanac.year.energy', '.yc-tile-energy'], ['almanac.year.zodiac', '.yc-tile-zodiac'], ['almanac.year.measures', '.yc-tile-measures']]) await step(lab, async () => { await alm('app-year', tile); await cards(lab); });
}
if (want('compat')) {
  await step('compat door', async () => { await go('app-today', 400); await go('app-compat', 1200); await snap('compat.door', { st: 'empty' }); });
  await step('compat add', async () => { await go('compat-friends', 1100); const ph = () => page.evaluate(() => document.querySelector('.cfb')?.getAttribute('data-phase') || null); await snap('compat.add', { ph: await ph() }); await page.fill('.cfb-field input', 'Quill').catch(() => {}); await sleep(300); await snap('compat.add', { ph: await ph(), named: 1 }); for (let k = 0; k < 6; k++) { if (!(await click('.cfb-next', 0, 900))) break; if (await count('.cfb-opt')) await click('.cfb-opt', 1, 300); await snap('compat.add', { ph: await ph(), named: 1 }); } });
  for (const [pn, ob] of [['p1', { year: 1992, month: 11, day: 8, hour: 14 }], ['p2', { year: 1983, month: 3, day: 2 }]]) {
    const reveal = async () => { await go('app-today', 500); await page.evaluate((x) => window.__seedCompat(x), ob); await sleep(900); await go('app-compat', 900); if (await count('.cmp-door .cmp-person')) await click('.cmp-door .cmp-person', 0, 900); };
    await step('reveal ' + pn, async () => { await reveal(); await snap('compat.reveal', { sub: pn }); });
    await step('fit ' + pn, async () => { await reveal(); await click('.cmp .cmp-tile-fit', 0, 900); await cards('compat.fit', pn); });
    await step('meas ' + pn, async () => { await reveal(); await click('.cmp .cmp-tile-meas', 0, 900); await cards('compat.meas', pn); });
    await step('door has ' + pn, async () => { await reveal(); if (await click('.cmp .cmp-back', 0, 900)) await snap('compat.door', { st: 'has', sub: pn }); });
  }
}
if (want('profile')) {
  await step('profile', async () => { await go('app-today', 400); await go('app-profile', 1200); await snap('profile'); });
  await step('hour', async () => { await go('chart-resonance', 1200); await snap('profile.hour', { k: 0 }); });
  await step('tabbar', async () => { await go('app-today', 900); await snap('app.tabbar', {}, 'nav'); });
}
if (want('firstrun')) {
  for (const st of ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a']) await step(st, async () => { await go(st, 900); await snap('firstrun.' + st); });
  await step('loading', async () => { await page.evaluate(() => window.__goto('loading')); await sleep(500); await snap('firstrun.loading', {}, 'body'); });
  await step('reveal', async () => { await go('app-reading', 500); await page.evaluate(() => window.__goto('reveal')); await sleep(900); if (await count('.rvl-overlay')) await snap('revelation.naming', {}, '.rvl-overlay'); await page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {}); for (let k = 0; k < 14; k++) { await page.evaluate((i) => window.__journeyGo('story', i), k); await sleep(900); const sg = await page.evaluate(() => { const f = [...document.querySelectorAll('.mg-fr')].find((e) => window.__qa.vis(e)); return f ? { u: f.getAttribute('class'), n: f.querySelectorAll('.mg-prog i').length, at: f.querySelectorAll('.mg-prog i.on').length } : null; }); if (!sg) { notes.push('story none at ' + k); break; } await snap('revelation.story', { card: k, sig: sg }, '.mg-fr'); if (sg.at >= sg.n) break; } });
}
W.end(); await new Promise((r) => W.on('finish', r));
fs.writeFileSync(out.replace(/\.jsonl$/, '.notes.json'), JSON.stringify({ name, birth, tier, date, n, notes, errs }));
console.log(`${name}/${tier} snaps ${n} errs ${errs.length} miss ${notes.filter((x) => x.startsWith('MISS')).length}`); for (const x of notes) console.log('  ', x);
await browser.close();
