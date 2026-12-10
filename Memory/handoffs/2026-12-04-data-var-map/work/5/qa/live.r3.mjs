// Second buddy check, check 5: the build without dev tools (preview on 5211) and the dev-tools build (5212), both built now into scratch folders.
// usage: node live.r2.mjs   (the dev server on 5200 gives the seed)
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); const res = { live: [], dev: {} };
let seed;
{ const ctx = await b.newContext({ viewport: { width: 1280, height: 884 } }); const p = await ctx.newPage(); await p.goto('http://localhost:5200/', { waitUntil: 'networkidle' }); await p.waitForFunction(() => !!window.__seedBirth); await p.evaluate(() => { window.__seedBirth({ year: 1978, month: 11, day: 3, hour: 22 }); }); await sleep(800); seed = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => /^elementum_/.test(k)).map((k) => [k, localStorage.getItem(k)]))); await ctx.close(); }
const DEVFILE = /dataVarMap|schemaPage|DevBar|SchemaTab/;
async function session(port, width, sw) {
  const ctx = await b.newContext({ viewport: { width, height: 884 }, reducedMotion: 'reduce', serviceWorkers: sw });
  await ctx.addInitScript((kv) => { try { for (const [k, v] of Object.entries(kv)) if (localStorage.getItem(k) == null) localStorage.setItem(k, v); } catch { /* storage off */ } }, seed);
  const page = await ctx.newPage(); const reqs = []; const errs = [];
  ctx.on('request', (q) => reqs.push(q.url().replace(/^https?:\/\/[^/]+/, '')));
  page.on('pageerror', (e) => errs.push('pageerror ' + String(e).slice(0, 200))); page.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text().slice(0, 200)); });
  const visit = async (route, ms = 1600) => { await page.goto(`http://localhost:${port}/${route == null ? '' : '#/' + route}`, { waitUntil: 'networkidle' }); await sleep(ms); };
  return { ctx, page, reqs, errs, visit };
}
const facts = (page) => page.evaluate(() => ({ hash: location.hash, devbar: document.querySelectorAll('[data-devbar]').length, devText: /DEV ONLY/.test(document.body.textContent), schemaHook: typeof window.__schemaPage, gotoHook: typeof window.__goto, seedHook: typeof window.__seedBirth, text: (document.querySelector('#root') || document.body).textContent.replace(/\s+/g, ' ').slice(0, 50) }));
// the build without dev tools: the catalogue and a reading page, and the cold open, wide and phone widths
for (const [w, sw] of [[1280, 'allow'], [390, 'block']]) {
  const S = await session(5211, w, sw); const rows = [];
  for (const r of [null, 'app-reading', 'app-today', 'app-guidance', 'app-profile']) { await S.visit(r); rows.push({ route: r || '(no hash)', ...(await facts(S.page)) }); }
  await S.visit('app-reading');
  const tapped = await S.page.evaluate(() => { const c = [...document.querySelectorAll('button, [role="button"]')].filter((e) => e.getBoundingClientRect().width > 40 && !e.closest('nav')); const pick = c.find((e) => /wood|fire|earth|metal|water/i.test(e.className + ' ' + e.textContent)) || c[0]; if (!pick) return null; const t = (pick.className + ' :: ' + pick.textContent).slice(0, 60); pick.click(); return t; });
  await sleep(1500); rows.push({ route: 'a tap on the catalogue: ' + tapped, ...(await facts(S.page)) });
  const tapped2 = await S.page.evaluate(() => { const c = [...document.querySelectorAll('button, [role="button"], a')].filter((e) => e.getBoundingClientRect().width > 40 && !e.closest('nav') && /read|open|→|next|continue/i.test(e.textContent + (e.getAttribute('aria-label') || ''))); if (!c[0]) return null; const t = (c[0].className + ' :: ' + c[0].textContent).slice(0, 60); c[0].click(); return t; });
  await sleep(1500); rows.push({ route: 'then: ' + tapped2, ...(await facts(S.page)) });
  if (sw === 'allow') await sleep(4000);   // let the service worker precache
  res.live.push({ width: w, service_worker: sw, stops: rows.length, dev_bar_anywhere: rows.some((r) => r.devbar || r.devText), hooks: [...new Set(rows.flatMap((r) => [r.schemaHook, r.gotoHook, r.seedHook]))], requests: S.reqs.length, dev_file_requests: S.reqs.filter((u) => DEVFILE.test(u)), errs: S.errs, rows });
  await S.ctx.close();
}
// the dev-tools build: the map is fetched only when the Schema tab first opens
{
  const S = await session(5212, 1280, 'block'); const mapReqs = () => S.reqs.filter((u) => /dataVarMap/.test(u)).length; const steps = [];
  for (const r of ['app-reading', 'app-today', 'app-guidance']) { await S.visit(r, 1200); steps.push({ step: `Chart tab, ${r}`, map_requests: mapReqs(), devbar: (await facts(S.page)).devbar }); }
  await sleep(2500); steps.push({ step: 'Chart tab, 2.5 s more', map_requests: mapReqs() });
  const bar = S.page.locator('[data-devbar="panel"]'); const click = async (re) => { await bar.locator('button', { hasText: re }).first().click(); await sleep(700); };
  await click(/^Schema$/); await sleep(800); steps.push({ step: 'Schema tab opened', map_requests: mapReqs(), page_named: await S.page.evaluate(() => [...document.querySelectorAll('[data-schema-page]')].map((e) => e.getAttribute('data-schema-page'))) });
  await click(/^Axes/); await click(/^Flags$/); await click(/^Chart$/); await click(/^Schema$/); steps.push({ step: 'Axes, Flags, Chart, Schema again', map_requests: mapReqs() });
  await S.page.evaluate(() => { location.hash = '#/app-today'; }); await sleep(1200); steps.push({ step: 'a route change', map_requests: mapReqs(), page_named: await S.page.evaluate(() => [...document.querySelectorAll('[data-schema-page]')].map((e) => e.getAttribute('data-schema-page'))) });
  const hook = await S.page.evaluate(() => (window.__schemaPage ? window.__schemaPage().then((x) => x.ids) : 'no hook')); steps.push({ step: 'a call of the hook', map_requests: mapReqs(), hook });
  res.dev = { steps, map_urls: [...new Set(S.reqs.filter((u) => /dataVarMap/.test(u)))], errs: S.errs }; await S.ctx.close();
  // the hook alone, the tab never opened
  const S2 = await session(5212, 1280, 'block'); await S2.visit('app-reading', 1200); const n0 = S2.reqs.filter((u) => /dataVarMap/.test(u)).length; const ids = await S2.page.evaluate(() => window.__schemaPage().then((x) => x.ids)); res.dev.hook_alone = { before: n0, after: S2.reqs.filter((u) => /dataVarMap/.test(u)).length, ids }; await S2.ctx.close();
}
fs.writeFileSync('live.r3.json', JSON.stringify(res, null, 1));
for (const l of res.live) console.log(JSON.stringify({ ...l, rows: undefined })); console.log(JSON.stringify(res.live[0].rows.map((r) => [r.route.slice(0, 40), r.devbar, r.schemaHook, r.text.slice(0, 24)])));
console.log(JSON.stringify(res.dev, null, 0)); await b.close();
