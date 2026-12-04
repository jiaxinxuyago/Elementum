// Third look, check 7: the build without dev tools, served on 5211. No dev bar, no hook, window.__screen never set, no request for a dev file.
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); const res = [];
let seed;
{ const ctx = await b.newContext({ viewport: { width: 1280, height: 884 } }); const p = await ctx.newPage(); await p.goto('http://localhost:5200/', { waitUntil: 'networkidle' }); await p.waitForFunction(() => !!window.__seedBirth); await p.evaluate(() => { window.__seedBirth({ year: 1978, month: 11, day: 3, hour: 22 }); }); await sleep(800); seed = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => /^elementum_/.test(k)).map((k) => [k, localStorage.getItem(k)]))); await ctx.close(); }
for (const [w, sw] of [[1280, 'allow'], [390, 'block']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 884 }, reducedMotion: 'reduce', serviceWorkers: sw });
  await ctx.addInitScript((kv) => { try { for (const [k, v] of Object.entries(kv)) if (localStorage.getItem(k) == null) localStorage.setItem(k, v); } catch { /* storage off */ } }, seed);
  const page = await ctx.newPage(); const reqs = []; const errs = []; ctx.on('request', (q) => reqs.push(q.url().replace(/^https?:\/\/[^/]+/, '')));
  page.on('pageerror', (e) => errs.push('pageerror ' + String(e).slice(0, 200))); page.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text().slice(0, 200)); });
  const facts = async (step) => ({ step, ...(await page.evaluate(() => ({ hash: location.hash, devbar: document.querySelectorAll('[data-devbar]').length, devText: /DEV ONLY/.test(document.body.textContent), schemaHook: typeof window.__schemaPage, screenVar: typeof window.__screen, screens: typeof window.__screens, gotoHook: typeof window.__goto, text: (document.querySelector('#root') || document.body).textContent.replace(/\s+/g, ' ').slice(0, 40) }))) });
  const rows = [];
  await page.goto('http://localhost:5211/', { waitUntil: 'networkidle' }); await sleep(1200); rows.push(await facts('cold open'));
  // three screens, moved between inside the running app (the hash changed in place, which the app listens for), then by its own tab bar
  for (const r of ['app-reading', 'app-today', 'app-guidance', 'app-profile']) { await page.evaluate((x) => { location.hash = '#/' + x; }, r); await sleep(1500); rows.push(await facts('hash set to ' + r)); }
  const nav = await page.evaluate(() => { const bs = [...document.querySelectorAll('nav button, nav a')].filter((e) => e.getBoundingClientRect().width > 10); if (bs.length < 2) return null; bs[2 % bs.length].click(); return bs.length; }); await sleep(1500); rows.push(await facts(`a tap on the tab bar (${nav} buttons)`));
  await page.evaluate(() => { location.hash = '#/app-reading'; }); await sleep(1500);
  const tapped = await page.evaluate(() => { const c = [...document.querySelectorAll('button, [role="button"]')].filter((e) => e.getBoundingClientRect().width > 40 && !e.closest('nav')); const pick = c.find((e) => /wood|fire|earth|metal|water/i.test(e.className + ' ' + e.textContent)) || c[0]; if (!pick) return null; pick.click(); return (pick.className + '').slice(0, 30); }); await sleep(1500); rows.push(await facts('a tap on the catalogue: ' + tapped));
  if (sw === 'allow') await sleep(3500);
  res.push({ width: w, service_worker: sw, stops: rows.length, dev_bar_anywhere: rows.some((r) => r.devbar || r.devText), schemaHook: [...new Set(rows.map((r) => r.schemaHook))], screenVar: [...new Set(rows.map((r) => r.screenVar))], screensVar: [...new Set(rows.map((r) => r.screens))], gotoHook: [...new Set(rows.map((r) => r.gotoHook))], screens_seen: [...new Set(rows.map((r) => r.text))].length, requests: reqs.length, dev_file_requests: reqs.filter((u) => /dataVarMap|schemaPage|DevBar|SchemaTab/.test(u)), errs, rows });
  await ctx.close();
}
fs.writeFileSync('livebuild.r3.json', JSON.stringify(res, null, 1)); for (const r of res) console.log(JSON.stringify({ ...r, rows: r.rows.map((x) => `${x.step.slice(0, 26)}: ${x.text.slice(0, 22)}`) }).slice(0, 900)); await b.close();
