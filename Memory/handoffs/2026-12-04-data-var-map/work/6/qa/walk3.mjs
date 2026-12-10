// Part three on the dev link: the page picker, "Show every field", a page never walked, a Flags jump. Read-only.
import { launch, openDev, sleep, readTab, SHOTS } from './lib.mjs';
const b = await launch();
const { page, errs } = await openDev(b);
await page.goto('https://dev.elementum.life/', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForFunction(() => !!window.__seedBirth && !!window.__goto, null, { timeout: 30000 });
await page.evaluate(() => { window.__seedBirth({ year: 1988, month: 11, day: 3, hour: 7 }); window.__setTier('advisor'); });
await sleep(800);
await page.evaluate(() => window.__goto('app-reading')); await page.waitForFunction(() => typeof window.__journeyGo === 'function'); await sleep(300);
await page.evaluate(() => window.__journeyGo('catalogue')); await sleep(1200);
const bar = page.locator('[data-devbar="panel"]');
await bar.locator('button', { hasText: /^Schema$/ }).click(); await sleep(2500);
const sel = bar.locator('select[aria-label="Pick a page of the map"]');
const opts = await sel.locator('option').evaluateAll((o) => o.map((x) => x.value).filter(Boolean));
console.log('picker options', opts.length, 'distinct', new Set(opts).size);
let t = await readTab(page); console.log('catalogue:', t.rows, t.single.join(' '));
await bar.locator('button', { hasText: /^Show every field$/ }).click(); await sleep(500);
t = await readTab(page); console.log('after Show every field:', t.rows, t.single.join(' '));
await bar.locator('button', { hasText: /^Singletons only$/ }).click(); await sleep(400);
t = await readTab(page); console.log('back:', t.rows, t.single.join(' '));
// a page nobody can walk to: picked from the list
for (const id of ['upgrade.ceremony', 'almanac.year.zodiac.meetings', 'profile.recovery', 'compat.meas.measure']) {
  await sel.selectOption(id); await sleep(600); t = await readTab(page);
  console.log(`picked ${id}: tab ${t.ids.join('+')} rows ${t.rows} lines ${t.nlines} | ${t.lines[0] || ''}`);
}
await page.screenshot({ path: SHOTS + '09_picker_page_not_on_screen.png' });
await bar.locator('button', { hasText: /^Follow the screen$/ }).click(); await sleep(700);
t = await readTab(page); console.log('follow again:', t.ids.join('+'), t.rows);
// the design switch off: what does the tab say
console.log('page errors', errs.length);
await b.close();
