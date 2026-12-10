// node devbar_walk.mjs <base url> <out dir> <suffix> : the dev bar walked on a build or a server that has the dev tools.
// Every control of the Chart tab that moves the app, the Schema tab's three views, the "before" view and back.
// What is seen is written to <out>/devbar_<suffix>.json, so two builds can be compared word for word.
import fs from 'node:fs';
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block' });
const page = await ctx.newPage(); const errs = []; const reqs = []; const log = {};
page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
page.on('request', (r) => { if (/dataVarMap|DevBar|schemaPage/.test(r.url())) reqs.push(r.url().replace(/^https?:\/\/[^/]+/, '').replace(/-[A-Za-z0-9_-]{8}\./, '-*.').replace(/\?.*$/, '')); });
await ctx.route((u) => !/^https?:\/\/localhost[:/]/.test(String(u)) && !/fonts\.(googleapis|gstatic)\.com/.test(String(u)), (r) => r.abort());
await page.goto(base, { waitUntil: 'load' }); await page.waitForFunction(() => !!window.__seedBirth && !!document.querySelector('[data-devbar="panel"]'), null, { timeout: 20000 });
const bar = (fn, arg) => page.evaluate(fn, arg);
const click = (re, scope = '[data-devbar] button') => page.evaluate(([src, fl, sc]) => { const r = new RegExp(src, fl); const e = [...document.querySelectorAll(sc)].find((x) => r.test((x.textContent || '').trim()) || r.test(x.getAttribute('title') || '')); if (!e) return false; e.click(); return true; }, [re.source, re.flags, scope]);
const shot = (n) => page.screenshot({ path: `${out}/devbar_${n}_${suffix}.png` });
log.panel = await bar(() => ({ tabs: [...document.querySelectorAll('[data-devbar] button')].slice(0, 2).map((x) => x.textContent), head: document.querySelector('[data-devbar="panel"]').innerText.split('\n')[0] }));
log.requests_at_load = [...new Set(reqs)].sort(); const n0 = reqs.length;
// the Chart tab: a chart, a tier, every screen of Jump to Screen, the journey doors
await page.evaluate(() => window.__seedBirth({ year: 1995, month: 4, day: 29, hour: 18 })); await sleep(400);
log.seed_stem = (await click(/^庚 Blade$/)) || (await click(/Blade/)); await sleep(500);
log.tier_click = await click(/^Advisor/i); await sleep(400);
const routes = await page.evaluate(() => window.__screens);
log.jump = {}; let okJump = 0;
const jumpButtons = await bar((rs) => [...document.querySelectorAll('[data-devbar] button')].map((x) => x.textContent.trim()).filter((t) => rs.includes(t)), routes);
for (const r of jumpButtons) {
  if (['loading', 'welcome'].includes(r)) continue;
  await bar((t) => { [...document.querySelectorAll('[data-devbar] button')].find((x) => x.textContent.trim() === t).click(); }, r); await sleep(r === 'app-reading' ? 900 : 450);
  const at = await page.evaluate(() => ({ hash: location.hash.replace(/^#\/?/, ''), screen: window.__screen }));
  log.jump[r] = at; if (at.screen === r || at.hash === r) okJump++;
}
log.jump_ok = `${okJump} of ${Object.keys(log.jump).length}`;
log.doors = {};
for (const [label, want] of [['life chapters', 'chapters'], ['blueprint', 'blueprint'], ['album', 'catalogue']]) { await click(new RegExp('^' + label + '$')); await sleep(1500); log.doors[label] = await page.evaluate(() => window.__journeyScreen); }
log.device = { on: (await click(/iPhone 15/)) && (await sleep(300), await page.evaluate(() => document.documentElement.classList.contains('el-device'))), off: (await click(/Desktop frame/)) && (await sleep(300), !(await page.evaluate(() => document.documentElement.classList.contains('el-device')))) };
await page.evaluate(() => window.__goto('app-today')); await sleep(900); await shot('chart_tab');
// the Schema tab: the map loads when the tab opens, and the tab names the page on show
log.map_requested_before_schema_tab = reqs.slice(n0).some((u) => /dataVarMap/.test(u));
await click(/^Schema$/); await page.waitForFunction(() => /pages · \d+ fields/.test(document.querySelector('[data-devbar="panel"]').innerText), null, { timeout: 15000 }).catch(() => {});
log.map_requested_on_schema_tab = [...new Set(reqs.slice(n0).filter((u) => /dataVarMap/.test(u)))];
log.schema_foot = await bar(() => (document.querySelector('[data-devbar="panel"]').innerText.match(/\d+ pages · \d+ fields · \d+ variables · \d+ axes/) || [null])[0]);
log.schema_pages = {};
for (const r of ['app-today', 'app-year', 'app-profile', 'app-pillars', 'app-codex', 'app-consultant', 'chart-resonance']) {
  await page.evaluate((x) => window.__goto(x), r); await sleep(1500);
  const hook = await page.evaluate(() => window.__schemaPage({ probe: true }).then((x) => ({ ids: x.ids, rows: x.rows.length, found: x.rows.filter((y) => y.on > 0).length })));
  const shown = await bar((ids) => { const t = document.querySelector('[data-devbar="panel"]').innerText; return ids.filter((i) => t.includes(i)); }, hook.ids);
  log.schema_pages[r] = { hook_names: hook.ids, tab_shows: shown, rows: hook.rows, rows_found_on_screen: hook.found };
}
await page.evaluate(() => window.__goto('app-today')); await sleep(900); await shot('schema_page');
await click(/^Axes · \d+$/); await sleep(600); log.axes = await bar(() => ({ button: [...document.querySelectorAll('[data-devbar] button')].find((x) => /^Axes · /.test(x.textContent)).textContent, rows: document.querySelectorAll('[data-devbar] button[aria-expanded]').length }));
await click(/^Flags$/); await sleep(600); log.flags = await bar(() => [...document.querySelectorAll('[data-devbar] button[aria-expanded]')].map((x) => x.innerText.replace(/\s+/g, ' ').trim()).filter((t) => /New axes|Special|Count not|Axis changed|not in the station/.test(t))); await shot('schema_flags');
// the "before" view and back (each reloads the page)
await click(/^Chart$/); await sleep(400);
await click(/^Before the pass/); await page.waitForLoadState('load'); await page.waitForFunction(() => !!document.querySelector('[data-devbar="panel"]'), null, { timeout: 20000 }); await sleep(1200);
log.before_view = await page.evaluate(() => ({ html_class: document.documentElement.className.split(/\s+/).filter((c) => /^dp/.test(c)).sort().join(' '), pressed: [...document.querySelectorAll('[data-devbar] button[aria-pressed="true"]')].map((x) => x.textContent.split('layout')[0].split('the design')[0].trim()) }));
await page.evaluate(() => window.__goto('app-guidance')); await sleep(1200); log.before_view.guidance = await page.evaluate(() => (document.querySelector('.el-frame').innerText || '').replace(/\s+/g, ' ').slice(0, 90)); await shot('before_view');
await click(/^New design/); await page.waitForLoadState('load'); await page.waitForFunction(() => !!document.querySelector('[data-devbar="panel"]'), null, { timeout: 20000 }); await sleep(1200);
log.new_view = await page.evaluate(() => ({ html_class: document.documentElement.className.split(/\s+/).filter((c) => /^dp/.test(c)).sort().join(' ') }));
await page.evaluate(() => window.__goto('app-guidance')); await sleep(1200); log.new_view.guidance = await page.evaluate(() => (document.querySelector('.el-frame').innerText || '').replace(/\s+/g, ' ').slice(0, 90)); await shot('new_view');
log.page_errors = errs;
fs.writeFileSync(`${out}/devbar_${suffix}.json`, JSON.stringify(log, null, 1));
console.log(suffix, 'panel', JSON.stringify(log.panel), '| jump', log.jump_ok, '| doors', JSON.stringify(log.doors), '| device', JSON.stringify(log.device), '| map before the tab', log.map_requested_before_schema_tab, 'on the tab', JSON.stringify(log.map_requested_on_schema_tab), '|', log.schema_foot, '| before', JSON.stringify(log.before_view.html_class), 'new', JSON.stringify(log.new_view.html_class), '| errors', errs.length);
await b.close();
