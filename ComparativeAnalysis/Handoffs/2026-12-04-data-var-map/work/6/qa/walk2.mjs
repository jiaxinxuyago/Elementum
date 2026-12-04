// Part two on the dev link: twenty route changes, six row taps, the Axes view, the Flags view, the Codex. Read-only.
import fs from 'node:fs';
import { launch, openDev, sleep, readTab, readScreen, SHOTS } from './lib.mjs';
const b = await launch();
const { page, reqs, errs } = await openDev(b);
await page.goto('https://dev.elementum.life/', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForFunction(() => !!window.__seedBirth && !!window.__goto, null, { timeout: 30000 });
await page.evaluate(() => { window.__seedBirth({ year: 1988, month: 11, day: 3, hour: 7 }); window.__setTier('advisor'); });
await sleep(800);
const go = async (r, ms = 1200) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
const jr = async (...a) => { await page.evaluate(() => window.__goto('app-reading')); await page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {}); await sleep(300); await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(1200); };
const bar = page.locator('[data-devbar="panel"]');
await go('app-profile', 1200);
await bar.locator('button', { hasText: /^Schema$/ }).click(); await sleep(2500);

// 1. twenty route changes, read 1.2 s after each. Seed 20261204.
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd = mulberry32(20261204);
const ROUTES = { step1: 'firstrun.step1', step2: 'firstrun.step2', step3: 'firstrun.step3', step4: 'firstrun.step4', step5: 'firstrun.step5', step7a: 'firstrun.step7a', welcome: 'firstrun.welcome', 'app-profile': 'profile', 'app-pillars': 'profile.chart', 'app-codex': 'codex.hub' };
const keys = Object.keys(ROUTES); let last = 'app-profile'; let stale = 0; const seq = [];
for (let i = 0; i < 20; i++) {
  let r; do { r = keys[Math.floor(rnd() * keys.length)]; } while (r === last);
  const before = ROUTES[last]; last = r;
  await go(r, 1200);
  const t = await readTab(page); const s = await readScreen(page);
  const ok = t.ids.includes(ROUTES[r]); const stayed = !ok && t.ids.includes(before);
  if (!ok) stale++;
  seq.push({ i: i + 1, route: r, want: ROUTES[r], tab: t.ids.join('+'), ok, stayed, hash: s.hash });
  console.log(`${String(i + 1).padStart(2)} ${ok ? 'ok   ' : stayed ? 'STALE' : 'WRONG'} ${r.padEnd(12)} tab ${t.ids.join('+') || 'none'} (screen ${s.hash})`);
}
console.log(`route changes 20, tab right ${20 - stale}, not right ${stale}`);

// 2. the Codex with no entry open: what does the tab name
await go('app-codex', 1400);
const cx = await page.evaluate(() => ({ moIn: document.querySelectorAll('[data-codex] .mo-in').length, vis: [...document.querySelectorAll('[data-codex] .mo-in')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; }).length, bodyParas: [...document.querySelectorAll('[data-codex] p')].filter((e) => e.getBoundingClientRect().height > 1).length }));
console.log('codex, no entry tapped:', JSON.stringify(cx), 'tab', (await readTab(page)).ids.join('+'));

// 3. six rows tapped on three pages: does an element light up
const lit = [];
const tapRows = async (label, picks) => {
  const n = await bar.locator('[data-schema-row] > button').count();
  for (const k of picks) {
    if (k >= n) continue;
    const row = bar.locator('[data-schema-row] > button').nth(k);
    await row.scrollIntoViewIfNeeded(); await row.click(); await sleep(700);
    const r = await page.evaluate(() => { const h = [...document.querySelectorAll('.devbar-hl')]; const open = document.querySelector('[data-devbar] [data-schema-row] > button[aria-expanded="true"]'); const row = open ? open.parentElement : null; return { boxes: h.length, box: h[0] ? (({ x, y, width, height }) => ({ x: Math.round(x), y: Math.round(y), w: Math.round(width), h: Math.round(height) }))(h[0].getBoundingClientRect()) : null, field: open ? open.textContent.replace(/\s+/g, ' ').slice(0, 70) : null, says: row ? (row.innerText.match(/not on screen[^\n]*|lit[^\n]*|on screen[^\n]*/i) || [''])[0].slice(0, 90) : '' }; });
    lit.push({ label, k, ...r });
    console.log(`tap ${label} row ${k}: boxes ${r.boxes} ${r.box ? JSON.stringify(r.box) : ''} | ${r.field} | ${r.says}`);
    if (lit.length === 2) await page.screenshot({ path: SHOTS + '04_row_tapped_element_lit.png' });
  }
};
await jr('catalogue'); await sleep(600); await tapRows('reading.catalogue', [0, 3]);
await go('app-today', 500); await go('app-pillars', 1400); await tapRows('profile.chart', [1, 4]);
await jr('elsec', 'fire', 'fn'); await sleep(500); await tapRows('reading.energy.fn.open', [2, 4]);
console.log('rows tapped', lit.length, 'lit', lit.filter((x) => x.boxes > 0).length);

// 4. the Axes view
await bar.locator('button', { hasText: /^Axes/ }).first().click(); await sleep(900);
const axes = await bar.locator('button[aria-expanded]').count();
const axTxt = await bar.evaluate((e) => e.innerText.slice(0, 700));
console.log('Axes view rows', axes, '|', axTxt.replace(/\n+/g, ' | ').slice(0, 500));
await bar.locator('button[aria-expanded]', { hasText: 'FAMILY·ENERGY_STATE' }).first().click().catch(() => {}); await sleep(500);
await page.screenshot({ path: SHOTS + '05_axes_view.png' });
const axOpen = await bar.evaluate((e) => { const o = e.querySelector('button[aria-expanded="true"]'); return o ? o.parentElement.innerText.slice(0, 900) : 'none open'; });
console.log('open axis:', axOpen.replace(/\n+/g, ' | ').slice(0, 900));

// 5. the Flags view
await bar.locator('button', { hasText: /^Flags$/ }).click(); await sleep(900);
const fl = await bar.evaluate((e) => ({ folds: [...e.querySelectorAll('button[aria-expanded]')].map((x) => x.textContent.replace(/\s+/g, ' ').trim().slice(0, 110)), text: e.innerText }));
console.log('Flags view folds:', fl.folds.length); fl.folds.slice(0, 14).forEach((f, i) => console.log(`  ${i + 1}. ${f}`));
fs.writeFileSync('flags_view.txt', fl.text);
await page.screenshot({ path: SHOTS + '06_flags_view.png' });
// open the first fold and read its head
await bar.locator('button[aria-expanded]').first().click().catch(() => {}); await sleep(600);
const fl2 = await bar.evaluate((e) => e.innerText); fs.writeFileSync('flags_view_open.txt', fl2);
await page.screenshot({ path: SHOTS + '07_flags_view_first_fold.png' });
console.log('map requests', [...new Set(reqs.filter((u) => /dataVarMap/i.test(u)).map((u) => u.split('/').pop()))]);
console.log('page errors', errs.length, errs.slice(0, 3));
fs.writeFileSync('walk2_result.json', JSON.stringify({ seq, lit, cx }, null, 1));
await b.close();
