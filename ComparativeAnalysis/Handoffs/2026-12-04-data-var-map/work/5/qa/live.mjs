// Phase 5 buddy check, check 6b: the build without dev tools (5201) against the build of HEAD (5203), and the dev-tools build (5202).
// usage: node live.mjs <out.json>   (the three previews must be up, and the dev server on 5200 for the seed)
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs'; import crypto from 'node:crypto';
const out = process.argv[2]; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const res = { seed: null, live: {}, same: [], dev: {} };
const DATE = '2026-12-04T10:00:00';
// 1. a chart, as the app stores it (taken from the dev server, where the seed hook exists)
{
  const ctx = await b.newContext({ viewport: { width: 1280, height: 884 } }); await ctx.clock.setFixedTime(new Date(DATE)); const p = await ctx.newPage();
  await p.goto('http://localhost:5200/', { waitUntil: 'networkidle' }); await p.waitForFunction(() => !!window.__seedBirth);
  await p.evaluate(() => { window.__seedBirth({ year: 1995, month: 5, day: 13, hour: 16 }); }); await sleep(800);
  res.seed = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => /^elementum_/.test(k)).map((k) => [k, localStorage.getItem(k)])));
  await ctx.close();
}
const seedKeys = Object.keys(res.seed);
const ROUTES = ['app-reading', 'app-today', 'app-day', 'app-month', 'app-year', 'app-guidance', 'app-profile', 'app-compat', 'app-pillars', 'welcome'];
async function session(port, width, { sw = 'block' } = {}) {
  const ctx = await b.newContext({ viewport: { width, height: 884 }, reducedMotion: 'reduce', serviceWorkers: sw });
  await ctx.clock.setFixedTime(new Date(DATE));
  await ctx.addInitScript((kv) => { try { for (const [k, v] of Object.entries(kv)) if (localStorage.getItem(k) == null) localStorage.setItem(k, v); } catch { /* storage off */ } }, res.seed);
  const page = await ctx.newPage(); const reqs = []; const errs = [];
  ctx.on('request', (q) => reqs.push(q.url().replace(/^https?:\/\/[^/]+/, '')));
  page.on('pageerror', (e) => errs.push('pageerror ' + String(e).slice(0, 200))); page.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text().slice(0, 200)); });
  const visit = async (route, ms = 1800) => { await page.goto(`http://localhost:${port}/#/${route}`, { waitUntil: 'networkidle' }); await page.evaluate((r) => { if (location.hash !== '#/' + r) location.hash = '#/' + r; }, route); await sleep(ms); };
  return { ctx, page, reqs, errs, visit };
}
const facts = (page) => page.evaluate(() => ({ hash: location.hash, devbar: document.querySelectorAll('[data-devbar]').length, devText: /DEV ONLY/.test(document.body.textContent), schemaHook: typeof window.__schemaPage, gotoHook: typeof window.__goto, seedHook: typeof window.__seedBirth, dp2: document.documentElement.className, frame: (() => { const f = document.querySelector('.el-frame'); return f ? [Math.round(f.getBoundingClientRect().width), Math.round(f.getBoundingClientRect().height)] : null; })(), text: (document.querySelector('.el-frame')?.textContent || '').replace(/\s+/g, ' ').slice(0, 70) }));
const DEVFILE = /dataVarMap|schemaPage|DevBar|SchemaTab/;

// 2. the build without dev tools: no dev bar, no hook, no request for a dev file. Wide and phone widths. The service worker is let run on the wide one.
for (const [w, sw] of [[1280, 'allow'], [390, 'block']]) {
  const S = await session(5201, w, { sw }); const rows = [];
  for (const r of ROUTES) { await S.visit(r); rows.push({ route: r, ...(await facts(S.page)) }); }
  // a reading page: tap what the catalogue offers
  await S.visit('app-reading');
  const tapped = await S.page.evaluate(() => { const c = [...document.querySelectorAll('.el-frame button, .el-frame [role="button"]')].filter((e) => e.getBoundingClientRect().width > 40 && !e.closest('nav')); const pick = c.find((e) => /wood|fire|earth|metal|water/i.test(e.className + ' ' + e.textContent)) || c[0]; if (!pick) return null; const t = (pick.className + ' :: ' + pick.textContent).slice(0, 80); pick.click(); return t; });
  await sleep(1500); rows.push({ route: 'a tap on the catalogue: ' + tapped, ...(await facts(S.page)) });
  const tapped2 = await S.page.evaluate(() => { const c = [...document.querySelectorAll('.el-frame button, .el-frame [role="button"]')].filter((e) => e.getBoundingClientRect().width > 40 && !e.closest('nav') && /read|open|→|next|continue/i.test(e.textContent + (e.getAttribute('aria-label') || ''))); if (!c[0]) return null; const t = (c[0].className + ' :: ' + c[0].textContent).slice(0, 80); c[0].click(); return t; });
  await sleep(1500); rows.push({ route: 'a second tap: ' + tapped2, ...(await facts(S.page)) });
  await sleep(2500);
  res.live[w] = { rows, requests: S.reqs.length, dev_file_requests: S.reqs.filter((u) => DEVFILE.test(u)), errs: S.errs, any_devbar: rows.some((r) => r.devbar || r.devText), any_hook: rows.some((r) => r.schemaHook !== 'undefined' || r.gotoHook !== 'undefined' || r.seedHook !== 'undefined'), sw_requests: S.reqs.filter((u) => /sw\.js|workbox/.test(u)).length };
  await S.ctx.close();
}
// 3. pixel for pixel: the build of HEAD against the new build without dev tools, the same chart and clock
{
  const A = await session(5203, 390); const B = await session(5201, 390);
  for (const r of ROUTES) {
    await A.visit(r, 2500); await B.visit(r, 2500);
    const sa = await A.page.screenshot(); const sb = await B.page.screenshot();
    const ha = crypto.createHash('md5').update(sa).digest('hex'); const hb = crypto.createHash('md5').update(sb).digest('hex');
    const ta = await A.page.evaluate(() => document.body.innerText); const tb = await B.page.evaluate(() => document.body.innerText);
    const da = await A.page.evaluate(() => document.querySelector('#root').innerHTML.replace(/\s+/g, ' ').length); const db = await B.page.evaluate(() => document.querySelector('#root').innerHTML.replace(/\s+/g, ' ').length);
    if (ha !== hb) { fs.writeFileSync(`shots/live-diff-${r}-head.png`, sa); fs.writeFileSync(`shots/live-diff-${r}-new.png`, sb); }
    res.same.push({ route: r, pixels_equal: ha === hb, text_equal: ta === tb, dom_len: [da, db], bytes: [sa.length, sb.length] });
  }
  await A.ctx.close(); await B.ctx.close();
}
// 4. the dev-tools build: the map loads over the network once, when the Schema tab first opens, and not before
{
  const S = await session(5202, 1280, { sw: 'allow' }); const mapReqs = () => S.reqs.filter((u) => /dataVarMap/.test(u)); const log = [];
  const mark = async (step) => { log.push({ step, map_requests: mapReqs().length, schemaPage_chunk: S.reqs.filter((u) => /schemaPage/.test(u)).length, devbar_chunk: S.reqs.filter((u) => /DevBar/.test(u)).length }); };
  await S.visit('app-reading', 2500); await mark('loaded, dev bar on the Chart tab');
  res.dev.facts = await facts(S.page);
  for (const r of ['app-today', 'app-day', 'app-reading']) await S.visit(r, 1200); await mark('three routes visited, Chart tab');
  await sleep(3000); await mark('3 s idle, Chart tab');
  res.dev.observer_before = await S.page.evaluate(() => typeof window.__schemaPage);
  await S.page.locator('[data-devbar="panel"] button', { hasText: /^Schema$/ }).first().click(); await sleep(1500); await mark('Schema tab opened');
  res.dev.tab_text = await S.page.evaluate(() => document.querySelector('[data-devbar="panel"]').innerText.slice(0, 260));
  await S.page.locator('[data-devbar="panel"] button', { hasText: /^Axes · / }).first().click(); await sleep(400);
  await S.page.locator('[data-devbar="panel"] button', { hasText: /^Flags$/ }).first().click(); await sleep(400);
  await S.page.locator('[data-devbar="panel"] button', { hasText: /^Chart$/ }).first().click(); await sleep(400);
  await S.page.locator('[data-devbar="panel"] button', { hasText: /^Schema$/ }).first().click(); await sleep(800); await mark('Axes, Flags, Chart, then Schema again');
  await S.page.evaluate(() => window.__goto('app-today')); await sleep(900); await S.page.evaluate(() => window.__schemaPage()); await sleep(400); await mark('a route change and a call of the hook');
  res.dev.log = log; res.dev.map_urls = mapReqs(); res.dev.errs = S.errs;
  await S.ctx.close();
  // the hook alone, with the tab never opened
  const S2 = await session(5202, 1280); await S2.visit('app-reading', 2000);
  const before = S2.reqs.filter((u) => /dataVarMap/.test(u)).length; const r = await S2.page.evaluate(() => window.__schemaPage().then((x) => ({ ids: x.ids, rows: x.rows.length })));
  res.dev.hook_only = { before, after: S2.reqs.filter((u) => /dataVarMap/.test(u)).length, result: r }; await S2.ctx.close();
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log('live 1280: dev bar', res.live[1280].any_devbar, 'hooks', res.live[1280].any_hook, 'dev file requests', res.live[1280].dev_file_requests.length, 'of', res.live[1280].requests, 'errors', res.live[1280].errs.length);
console.log('live 390: dev bar', res.live[390].any_devbar, 'hooks', res.live[390].any_hook, 'dev file requests', res.live[390].dev_file_requests.length, 'of', res.live[390].requests, 'errors', res.live[390].errs.length);
console.log('HEAD against new, pixels equal on', res.same.filter((s) => s.pixels_equal).length, 'of', res.same.length, 'text equal on', res.same.filter((s) => s.text_equal).length);
console.log('dev build:', JSON.stringify(res.dev.log), JSON.stringify(res.dev.hook_only), 'errors', res.dev.errs.length);
await b.close();
