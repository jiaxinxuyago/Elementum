// 1A extras after the buddy check: the welcome screen with motion on, the full welcome-back sheet, the sign-in sheet's views.
// usage: node extras2.mjs <chart> <tier> <outfile.jsonl>
import { open, CHARTS, sleep, fs } from './lib.mjs';
const [chartName, tier, out] = process.argv.slice(2);
const W = fs.createWriteStream(out); const run = { chart: chartName, tier, date: 'today' }; const notes = []; let n = 0;
const write = (rec) => { W.write(JSON.stringify(rec) + '\n'); n++; };
// 1. the welcome screen, motion on: the plates turn, so it is sampled over time
{ const S = await open({ motion: 'no-preference' }); await S.fresh(); await S.page.evaluate(() => window.__goto('welcome')); const seen = new Set();
  for (let k = 0; k < 36; k++) { await sleep(1300); const items = await S.page.evaluate(() => window.__fc.collect(null)); const key = items.filter((i) => i.k === 'g' || i.k === 't').map((i) => i.u || i.t).join('|'); if (seen.has(key)) continue; seen.add(key); write({ id: 'firstrun.welcome', run: { ...run, chart: 'none' + seen.size }, sub: 'motion', sig: { st: 'motion' }, items }); }
  notes.push(`welcome with motion on: ${seen.size} different states in 47 seconds`); await S.close(); }
const S = await open({}); await S.fresh(); await S.seed(CHARTS[chartName], tier);
// 2. the welcome-back sheet, after it has filled
try { await S.go('app-reading', 900); await S.page.evaluate(() => { window.__fcOld = new WeakSet(document.body.querySelectorAll('*')); window.__welcomeSeeker && window.__welcomeSeeker(); });
  for (const ms of [1500, 2500, 2500]) { await sleep(ms); const cls = await S.page.evaluate(() => { const V = window.__fc.vis; const roots = [...document.body.querySelectorAll('*')].filter((e) => !window.__fcOld.has(e) && V(e) && window.__fcOld.has(e.parentElement)); let best = null; for (const r of roots) { const b = r.getBoundingClientRect(); if (!best || b.width * b.height > best.a) best = { e: r, a: b.width * b.height }; } document.querySelectorAll('[data-fc-scope]').forEach((e) => e.removeAttribute('data-fc-scope')); if (!best) return null; best.e.setAttribute('data-fc-scope', '1'); return best.e.tagName; }); if (cls) { const items = await S.page.evaluate(() => window.__fc.collect('[data-fc-scope]')); write({ id: 'upgrade.welcome', run, sub: '', sig: { st: 'filled' }, items }); } }
  await S.page.evaluate(() => { const b = [...document.querySelectorAll('[data-fc-scope] button')].find((e) => window.__fc.vis(e)); b && b.click(); }); await sleep(900); await S.esc();
} catch (e) { notes.push('welcome-back failed ' + String(e).slice(0, 100)); }
// 3. the sign-in sheet: create account, sign in, forgot your password
try { await S.go('app-today', 400); await S.go('app-profile', 1200);
  const tap = (rx) => S.page.evaluate((src) => { const r = new RegExp(src, 'i'); const b = [...document.querySelectorAll('button, a')].filter((e) => window.__fc.vis(e)).reverse().find((e) => r.test(e.textContent)); if (!b) return false; b.click(); return true; }, rx);
  await tap('Sign In / Create Account'); await sleep(1000);
  const shot = async (st) => { const sc = await S.page.evaluate(() => { const m = [...document.querySelectorAll('.mo-modal')].find((e) => window.__fc.vis(e)); if (!m) return false; document.querySelectorAll('[data-fc-scope]').forEach((e) => e.removeAttribute('data-fc-scope')); m.setAttribute('data-fc-scope', '1'); return true; }); if (!sc) { notes.push('auth: no sheet for ' + st); return; } const items = await S.page.evaluate(() => window.__fc.collect('[data-fc-scope]')); write({ id: 'profile>pop', run, sub: st, sig: { pop: 'mo-modal / mo-modal-sheet', aria: 'Sign in', st, from: 'the sign-in button' }, items }); };
  await shot('create account');
  if (await tap('Already have an account')) { await sleep(700); await shot('sign in'); } else notes.push('auth: no sign-in switch');
  if (await tap('Forgot')) { await sleep(700); await shot('forgot your password'); } else notes.push('auth: no forgot link');
} catch (e) { notes.push('auth failed ' + String(e).slice(0, 100)); }
W.end(); await new Promise((r) => W.on('finish', r));
fs.writeFileSync(out.replace(/\.jsonl$/, '.log.json'), JSON.stringify({ run, parts: 'extras2', snaps: n, log: notes, missed: [], errs: S.errs, doors: [] }));
console.log('extras2', chartName, tier, 'snaps', n, notes.join(' || ').slice(0, 300), 'errs', S.errs.length);
await S.close();
