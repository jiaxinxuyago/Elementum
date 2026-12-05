// node dbw.mjs <base> <out> <suffix> : the checker's own dev bar walk. Writes <out>/dbw_<suffix>.json
import fs from 'node:fs';
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
await ctx.route((u) => !/^https?:\/\/localhost[:/]/.test(String(u)) && !/fonts\.(googleapis|gstatic)\.com/.test(String(u)), (r) => r.abort());
const page = await ctx.newPage(); const errs = []; const reqs = []; const R = {};
page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
page.on('request', (r) => { const u = r.url(); if (/dataVarMap|DevBar|SchemaTab|schemaPage/.test(u)) reqs.push(u.replace(/^https?:\/\/[^/]+/, '').replace(/-[A-Za-z0-9_-]{8}\./, '-H.').replace(/\?.*$/, '')); });
const panelText = () => page.evaluate(() => document.querySelector('[data-devbar="panel"]')?.innerText.replace(/\s+/g, ' ') || null);
const btn = (re) => page.evaluate(([s, f]) => { const r = new RegExp(s, f); const e = [...document.querySelectorAll('[data-devbar] button')].find((x) => r.test(x.textContent.trim())); if (!e) return false; e.click(); return true; }, [re.source, re.flags]);
await page.goto(base, { waitUntil: 'load' }); await sleep(2500);
R.panel_present = !!(await page.$('[data-devbar="panel"]'));
R.load_requests = [...new Set(reqs)].sort();
R.buttons = await page.evaluate(() => [...document.querySelectorAll('[data-devbar] button')].map((x) => x.textContent.trim().replace(/\s+/g, ' ')));
// seed a chart through the bar's own stem button, then a tier
R.seed = await btn(/Blade/); await sleep(800);
R.tier = await btn(/^Advisor/); await sleep(500);
// Jump to Screen: every route button in the section
const routes = await page.evaluate(() => window.__screens || []);
R.jump = {};
for (const r of routes) {
  if (['loading', 'welcome', 'reveal'].includes(r)) continue;
  const ok = await page.evaluate((t) => { const e = [...document.querySelectorAll('[data-devbar] button')].find((x) => x.textContent.trim() === t); if (!e) return false; e.click(); return true; }, r);
  if (!ok) { R.jump[r] = 'no button'; continue; }
  await sleep(500); R.jump[r] = await page.evaluate(() => location.hash.replace(/^#\/?/, '') + ' | ' + window.__screen);
}
R.jump_ok = Object.entries(R.jump).filter(([r, v]) => v.startsWith(r + ' |') && v.endsWith('| ' + r)).length + ' of ' + Object.keys(R.jump).length;
// journey doors
R.doors = {};
for (const d of ['album', 'life chapters', 'blueprint', 'stars', 'domains', 'how am I running?']) { await btn(new RegExp('^' + d.replace('?', '\\?') + '$')); await sleep(1300); R.doors[d] = await page.evaluate(() => window.__journeyScreen || null); }
// devices
R.devices = {};
for (const d of ['iPhone 15 · island', 'iPhone SE · no notch', 'Android · gesture bar', 'Desktop frame']) { await btn(new RegExp('^' + d.replace(/[.?]/g, '\\$&'))); await sleep(300); R.devices[d] = await page.evaluate(() => document.documentElement.className.split(/\s+/).filter((c) => /device|el-/.test(c)).join(' ')); }
// Schema
const before = reqs.length;
R.map_before_schema = reqs.some((u) => /dataVarMap/.test(u));
R.schema_click = await btn(/^Schema$/);
await page.waitForFunction(() => /\d+ pages · \d+ fields/.test(document.querySelector('[data-devbar="panel"]')?.innerText || ''), null, { timeout: 20000 }).catch(() => {});
R.map_on_schema = [...new Set(reqs.slice(before))];
R.schema_names = {};
for (const r of ['app-today', 'app-year', 'app-pillars', 'app-consultant', 'app-profile', 'chart-resonance', 'app-codex']) {
  await page.evaluate((x) => window.__goto(x), r); await sleep(1400);
  const hook = await page.evaluate(() => window.__schemaPage({ probe: true }).then((x) => ({ ids: x.ids, rows: x.rows.length, on: x.rows.filter((y) => y.on > 0).length })));
  const t = await panelText(); R.schema_names[r] = { ids: hook.ids, tab_names_them: hook.ids.every((i) => t.includes(i)), rows: hook.rows, on: hook.on };
}
R.axes = (await btn(/^Axes · \d+$/)) && (await sleep(500), (await panelText()).slice(0, 0) + (await page.evaluate(() => document.querySelectorAll('[data-devbar] button[aria-expanded]').length)));
R.flags = (await btn(/^Flags$/)) && (await sleep(500), await page.evaluate(() => [...document.querySelectorAll('[data-devbar] button[aria-expanded]')].map((x) => x.innerText.replace(/\s+/g, ' ').trim()).filter((t) => /New axes|Special|Count|Axis changed|station/.test(t))));
await btn(/^Page$/); await sleep(300);
await btn(/^Chart$/); await sleep(300);
// the Mentor notice, new view (consent not given)
await page.evaluate(() => { localStorage.removeItem('elementum_consultant_consent_v1'); window.__goto('app-consultant'); }); await sleep(2500);
R.notice_new = await page.evaluate(() => (document.querySelector('.el-frame')?.innerText.match(/reads your chart\. When you send a message, [^.]*\./) || [null])[0]);
// before view
await btn(/^Before the pass/); await page.waitForLoadState('load'); await sleep(2500);
R.before_class = await page.evaluate(() => document.documentElement.className.split(/\s+/).filter((c) => /^dp/.test(c)).sort().join(' '));
R.before_panel = !!(await page.$('[data-devbar="panel"]'));
await page.evaluate(() => { localStorage.removeItem('elementum_consultant_consent_v1'); window.__goto('app-consultant'); }); await sleep(2500);
R.notice_before = await page.evaluate(() => (document.querySelector('.el-frame')?.innerText.match(/reads your chart\. When you send a message, [^.]*\./) || [null])[0]);
await page.screenshot({ path: `${out}/dbw_before_${suffix}.png` });
await btn(/^New design/); await page.waitForLoadState('load'); await sleep(2500);
R.new_class = await page.evaluate(() => document.documentElement.className.split(/\s+/).filter((c) => /^dp/.test(c)).sort().join(' '));
await page.screenshot({ path: `${out}/dbw_new_${suffix}.png` });
R.errors = errs;
fs.writeFileSync(`${out}/dbw_${suffix}.json`, JSON.stringify(R, null, 1));
console.log(suffix, 'panel', R.panel_present, 'buttons', R.buttons.length, 'jump', R.jump_ok, 'map before', R.map_before_schema, 'on schema', JSON.stringify(R.map_on_schema), 'flags', (R.flags || []).length, '| notice new:', R.notice_new, '| before:', R.before_class, R.notice_before, '| new', R.new_class, '| errors', errs.length);
await b.close();
