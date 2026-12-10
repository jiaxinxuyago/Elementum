// checker's own full walk. usage: node fullwalk.mjs <chart> <tier> <on|before> [parts]
import fs from 'node:fs'; import { boot, CHARTS, sleep } from './lib.mjs';
const [chart = 'ref', tier = 'advisor', design = 'on', parts = 'all'] = process.argv.slice(2);
const want = (p) => parts === 'all' || parts.split(',').includes(p);
const W = await boot({ design }); await W.seed(CHARTS[chart], tier); const log = []; const say = (...a) => { log.push(a.join(' ')); console.log(...a); };
say('dp2', await W.dp2(), chart, tier, design);
const census = {};
const clickables = async (stop) => { const c = await W.page.evaluate(() => [...document.querySelectorAll('button, [role="button"], [role="tab"], a')].filter((e) => !e.closest('.jscreen:not(.active), .devbar, .dev-bar, nav') && e.getClientRects().length > 0).map((e) => (e.className && e.className.baseVal === undefined ? String(e.className) : '').split(' ').filter(Boolean).slice(0, 2).join('.') + (e.getAttribute('aria-expanded') === 'false' ? '[exp]' : '') + (e.getAttribute('role') === 'tab' ? '[tab]' : ''))); for (const k of c) (census[k] ||= new Set()).add(stop.split(' p')[0]); };
const capc = async (stop) => { await W.cap(stop); await clickables(stop); };
// open every closed expander on the page, read, and leave them open
const expand = async (stop) => { const n = await W.page.evaluate(() => { const v = [...document.querySelectorAll('[aria-expanded="false"]')].filter((e) => !e.closest('.jscreen:not(.active), .devbar, .dev-bar, nav') && e.getClientRects().length > 0); v.forEach((e) => e.click()); return v.length; }); if (n) { await sleep(500); await W.cap(`${stop} +expanded`); } return n; };
// tap each element of a selector that opens a sheet or a popover, read it, close it
const tapEach = async (stop, sel, max = 12) => { const n = Math.min(max, await W.has(sel)); let got = 0; for (let i = 0; i < n; i++) { const before = await W.text(); if (!(await W.click(sel, i, 700))) break; const after = await W.text(); if (after !== before) { W.stops.push({ stop: `${stop} tap ${sel} #${i}`, t: after }); got++; }
    await W.page.evaluate(() => { const s = [...document.querySelectorAll('.wp-scrim, .wp-x, .el-domsheet-scrim, .mg-scrim, [class*="scrim"]')].find((e) => e.getClientRects().length > 0); if (s) s.click(); }); await sleep(600); } return got; };
const walkAll = async (stop) => { let i = 1; for (;;) { await sleep(300); await capc(`${stop} p${i}`); await expand(`${stop} p${i}`); if (!(await W.next()) || i >= 45) break; await sleep(520); i++; } return i; };
const walkTabs = async (stop) => { const n0 = await walkAll(stop); await W.rewind(); await sleep(300); const tabs = await W.has('[role="tab"]'); const r = [n0]; for (let t = 1; t < tabs; t++) { await W.rewind(); await sleep(250); if (!(await W.click('[role="tab"]', t))) { r.push('x'); continue; } r.push(await walkAll(`${stop} tab${t}`)); } return `tabs ${tabs} pages ${r.join(' ')}`; };
const EL = ['metal', 'earth', 'water', 'wood', 'fire'];
const step = async (name, f) => { if (!want(name)) return; try { await f(); } catch (e) { say('FAIL', name, String(e).slice(0, 200)); } };
await step('reading', async () => {
  await W.go('app-reading', 1500); await capc('reading tab'); say('reading tab: wordsnote visible', await W.has('.wordsnote'), 'role-pills', await W.has('.role-pill'), 'tapped', await tapEach('reading tab', '.wordsnote .role-pill'), await tapEach('reading tab', '.role-pill'));
  for (const el of EL) { await W.jgo('sheet', el); await capc(`sheet ${el}`); await expand(`sheet ${el}`); }
  await W.jgo('run'); say('run', await walkTabs('run')); say('run pills', await tapEach('run', '.role-pill'));
  await W.go('app-daymaster', 1500); say('app-daymaster', await walkTabs('daymaster route'));
});
await step('energy', async () => {
  for (const el of EL) {
    await W.jgo('element', el); await capc(`element ${el} tiles`);
    const a = (await W.click('.ej-tile-energy')) ? await walkTabs(`element ${el} own`) : 'no tile'; const ta = await tapEach(`element ${el} own`, '.role-pill, .fnq-pill, .el-domchip, [class*="chip"][role="button"], button[class*="chip"], button[class*="kw"]');
    await W.jgo('element', el); const f = (await W.click('.ej-tile-fn')) ? await walkTabs(`element ${el} fn`) : 'no tile'; await W.rewind();
    let tf = 0; for (let p = 0; p < 12; p++) { tf += await tapEach(`element ${el} fn`, '.role-pill, .fnq-pill, .el-domchip, [class*="chip"][role="button"], button[class*="chip"], button[class*="kw"]', 8); if (!(await W.next())) break; await sleep(500); }
    say('energy', el, '| own', a, 'taps', ta, '| fn', f, 'taps', tf);
  }
});
await step('guidance', async () => {
  await W.go('app-guidance', 1500); await capc('guidance hub'); await expand('guidance hub');
  await W.jgo('domains'); await capc('domains hub'); await expand('domains hub');
  for (const d of ['Career', 'Wealth', 'Love', 'Family', 'Social', 'Health', 'Mind', 'Growth']) { await W.jgo('domain', d); await W.rewind(); say('domain', d, await walkTabs(`domain ${d}`)); }
  for (const n of ['chapters', 'stars', 'blueprint']) { await W.jgo(n); await W.rewind(); say(n, await walkTabs(n)); }
  await W.go('app-codex', 1400); await capc('codex'); say('codex expanders', await expand('codex'));
  await W.go('app-consultant', 1400); await capc('mentor');
});
await step('almanac', async () => {
  await W.go('app-today', 1500); await capc('almanac hub'); await expand('almanac hub');
  if (await W.click('.al .ahb-tile.ahb-decade')) say('decade', await walkTabs('almanac decade'));
  for (const r of ['app-day', 'app-month', 'app-year']) {
    await W.go('app-today'); await W.go(r, 1300); await capc(`${r} catalogue`); const nt = r === 'app-year' ? await W.has('[role="tab"]') : 0;
    for (let t = 0; t < Math.max(1, nt); t++) {
      await W.go('app-today'); await W.go(r, 1200); if (nt) { await W.click('[role="tab"]', t); await capc(`${r} catalogue yeartab${t}`); }
      const tiles = await W.has('.adb-tile, .amb-tile, .yc-tile');
      for (let i = 0; i < tiles; i++) { await W.go('app-today'); await W.go(r, 1200); if (nt) await W.click('[role="tab"]', t); if (!(await W.click('.adb-tile, .amb-tile, .yc-tile', i, 1100))) continue; say(r, 'yeartab', t, 'tile', i, await walkAll(`${r} y${t} tile${i}`)); }
    }
  }
});
await step('compat', async () => {
  await W.go('app-compat', 1500); await capc('compat door'); await W.page.evaluate((x) => window.__seedCompat(x), { year: 1996, month: 12, day: 14, hour: 9 }); await sleep(1600); say('compat', await walkTabs('compat reveal'));
  const tiles = await W.has('.cb1-tile, [class*="cb1"] button[class*="tile"], .cmp-tile'); say('compat tiles', tiles);
  for (let i = 0; i < tiles; i++) { await W.go('app-compat', 1300); if (await W.click('.cb1-tile, [class*="cb1"] button[class*="tile"], .cmp-tile', i, 1100)) say('compat tile', i, await walkAll(`compat tile${i}`)); }
});
await step('profile', async () => { await W.go('app-profile', 1400); await capc('profile'); await expand('profile'); await W.go('app-pillars', 1400); await capc('pillars'); await expand('pillars'); });
fs.writeFileSync(`cap-full-${chart}-${tier}-${design}${parts === 'all' ? '' : '-' + parts.replace(/,/g, '+')}.json`, JSON.stringify({ stops: W.stops, errs: W.errs, log, census: Object.fromEntries(Object.entries(census).map(([k, v]) => [k, [...v]])) }));
say('stops', W.stops.length, 'errs', W.errs.length, W.errs.slice(0, 3).join(' || ')); await W.close();
