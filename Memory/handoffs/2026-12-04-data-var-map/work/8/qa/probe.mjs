import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
const BASE = 'http://localhost:5211/'; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
async function open(chart, tier, date) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  if (date) await ctx.clock.setFixedTime(new Date(date));
  await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch {} });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 160))); page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => !!window.__seedBirth && !!window.__goto && !!window.__schemaPage, null, { timeout: 20000 });
  if (chart) await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [chart, tier]);
  await sleep(600);
  return { ctx, page, errs };
}
const sp = (page) => page.evaluate(() => window.__schemaPage({ probe: true }).then((r) => ({ ids: r.ids, under: r.under, sheet: r.sheet, rows: r.rows.length, on: r.rows.filter((x) => x.on).length, at: r.at })));
// The React tree of the dev build, from the root container.
const react = (what) => {
  const root = document.getElementById('root'); const key = Object.keys(root).find((k) => k.startsWith('__reactContainer$')); if (!key) return 'no react root';
  const stack = [root[key]]; let n = 0;
  while (stack.length && n++ < 200000) {
    const f = stack.pop(); if (!f) continue;
    if (f.sibling) stack.push(f.sibling); if (f.child) stack.push(f.child);
    const inst = f.stateNode; const val = f.memoizedProps && f.memoizedProps.value;
    if (what === 'error' && inst && typeof inst.setState === 'function' && inst.state && 'hasError' in inst.state && f.memoizedProps && 'resetKey' in f.memoizedProps) { inst.setState({ hasError: true }); return 'ok'; }
    if (what === 'ceremony' && val && typeof val.playCeremony === 'function') { val.playCeremony(); return 'ok'; }
    if (what === 'recovery' && val && typeof val.endRecovery === 'function' && 'recovery' in val) {
      const owner = f.return; const hooks = []; for (let h = owner && owner.memoizedState; h; h = h.next) if (h.queue && typeof h.queue.dispatch === 'function' && h.memoizedState === false) hooks.push(h);
      if (!val.ready) return 'auth not ready'; if (hooks.length !== 1) return `hooks ${hooks.length}`;
      hooks[0].queue.dispatch(true); return 'ok';
    }
  }
  return 'not found after ' + n;
};
const what = process.argv[2] || 'all';
if (what === 'all' || what === 'error') {
  const R = await open({ year: 1995, month: 5, day: 13, hour: 16 }, 'advisor');
  await R.page.evaluate(() => window.__goto('app-reading')); await sleep(900);
  console.log('error reach:', await R.page.evaluate(react, 'error')); await sleep(700);
  console.log('error:', JSON.stringify(await sp(R.page)));
  console.log('text:', (await R.page.evaluate(() => document.querySelector('.el-frame, #root').innerText)).replace(/\s+/g, ' ').slice(0, 200));
  await R.page.evaluate(() => window.__goto('app-today')); await sleep(900);
  console.log('after route change:', JSON.stringify((await sp(R.page)).ids), 'errs', R.errs.length, R.errs.slice(0, 2));
  await R.ctx.close();
}
if (what === 'all' || what === 'ceremony') {
  const R = await open({ year: 1995, month: 5, day: 13, hour: 16 }, 'free');
  await R.page.evaluate(() => window.__goto('app-reading')); await sleep(900);
  console.log('ceremony reach:', await R.page.evaluate(react, 'ceremony')); await sleep(1500);
  console.log('ceremony:', JSON.stringify(await sp(R.page)));
  console.log('text:', (await R.page.evaluate(() => document.querySelector('.el-frame, #root').innerText)).replace(/\s+/g, ' ').slice(0, 300));
  console.log('tier after:', await R.page.evaluate(() => localStorage.getItem('elm.tier') || Object.keys(localStorage).join(',')));
  console.log('errs', R.errs.length, R.errs.slice(0, 2));
  await R.ctx.close();
}
if (what === 'all' || what === 'recovery') {
  const R = await open({ year: 1995, month: 5, day: 13, hour: 16 }, 'advisor');
  await R.page.evaluate(() => window.__goto('app-profile')); await sleep(900);
  console.log('recovery reach:', await R.page.evaluate(react, 'recovery')); await sleep(900);
  console.log('recovery:', JSON.stringify(await sp(R.page)));
  console.log('dialogs:', await R.page.evaluate(() => [...document.querySelectorAll('[role=dialog]')].map((e) => e.getAttribute('aria-label') + ': ' + e.innerText.replace(/\s+/g, ' ').slice(0, 160))));
  console.log('errs', R.errs.length, R.errs.slice(0, 2));
  await R.ctx.close();
}
if (what === 'all' || what === 'auth') {
  const R = await open({ year: 1995, month: 5, day: 13, hour: 16 }, 'advisor');
  await R.page.evaluate(() => window.__goto('app-profile')); await sleep(1200);
  console.log('profile:', JSON.stringify(await sp(R.page)));
  console.log('buttons:', await R.page.evaluate(() => [...document.querySelectorAll('.el-frame button')].filter((b) => !b.closest('[data-devbar]') && b.getBoundingClientRect().width > 0).map((b) => (b.textContent || b.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40))));
  const ok = await R.page.evaluate(() => { const b = [...document.querySelectorAll('.el-frame button')].find((e) => /sign in|create account|save your|log in/i.test(e.textContent || '')); if (!b) return false; b.click(); return true; });
  await sleep(1000);
  console.log('auth clicked', ok, JSON.stringify(await sp(R.page)));
  console.log('dialogs:', await R.page.evaluate(() => [...document.querySelectorAll('[role=dialog]')].map((e) => e.getAttribute('aria-label') + ': ' + e.innerText.replace(/\s+/g, ' ').slice(0, 200))));
  console.log('errs', R.errs.length, R.errs.slice(0, 2));
  await R.ctx.close();
}
if (what === 'all' || what === 'welcome') {
  const R = await open({ year: 1995, month: 5, day: 13, hour: 16 }, 'seeker');
  await R.page.evaluate(() => window.__goto('app-today')); await sleep(900);
  console.log('welcome hook:', await R.page.evaluate(() => { if (typeof window.__welcomeSeeker !== 'function') return false; window.__welcomeSeeker(); return true; })); await sleep(1500);
  console.log('welcome:', JSON.stringify(await sp(R.page)));
  console.log('errs', R.errs.length, R.errs.slice(0, 2));
  await R.ctx.close();
}
if (what === 'all' || what === 'meet') {
  const R = await open({ year: 1966, month: 6, day: 15, hour: 10 }, 'advisor', '2026-12-04T04:00:00Z');
  await R.page.evaluate(() => window.__goto('app-today')); await sleep(700); await R.page.evaluate(() => window.__goto('app-year')); await sleep(1000);
  console.log('year:', JSON.stringify((await sp(R.page)).ids));
  await R.page.evaluate(() => { const t = document.querySelector('.yc-tile-zodiac'); if (t) t.click(); }); await sleep(1000);
  for (let k = 0; k < 30; k++) {
    const r = await sp(R.page); const g = await R.page.evaluate(() => { const g = [...document.querySelectorAll('.alp-guide')].find((e) => e.getBoundingClientRect().width > 0 && !e.closest('[data-lf-off]')); return g ? (g.querySelector('.on') || g.querySelector('b') || g).textContent : null; });
    console.log(' card', k + 1, 'guide', g, JSON.stringify(r.ids), r.on + '/' + r.rows);
    const next = await R.page.evaluate(() => { const b = [...document.querySelectorAll('button[aria-label="Next card"]')].find((e) => e.getBoundingClientRect().width > 0 && !e.disabled && !e.closest('[data-lf-off]')); if (!b) return false; b.click(); return true; });
    if (!next) break; await sleep(450);
  }
  console.log('errs', R.errs.length, R.errs.slice(0, 2));
  await R.ctx.close();
}
await browser.close();
