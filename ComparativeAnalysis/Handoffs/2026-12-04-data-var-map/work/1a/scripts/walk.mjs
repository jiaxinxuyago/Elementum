// 1A walker: visits every page of the new design for one chart and tier, snapshots every visible data item.
// usage: node walk.mjs <chart> <tier> <outfile.jsonl> [parts=all] [date=ISO] [persons=shape,feed,same,nohour]
import { open, CHARTS, sleep, fs } from './lib.mjs';
const [chartName, tier, out, partsArg = 'all', dateArg = '', personsArg = 'shape,nohour'] = process.argv.slice(2);
const chart = CHARTS[chartName]; const want = (p) => partsArg === 'all' || partsArg.split(',').includes(p);
const PERSONS = { shape: { year: 1995, month: 5, day: 5, hour: 12 }, feed: { year: 1995, month: 5, day: 1, hour: 12 }, same: { year: 1995, month: 4, day: 30, hour: 12 }, nohour: { year: 1996, month: 12, day: 14 }, p5: { year: 1988, month: 2, day: 14, hour: 7 } };
const S = await open({ date: dateArg || null }); await S.fresh();
const W = fs.createWriteStream(out); const log = []; const missed = []; const doorLog = {}; let nsnap = 0;
const run = { chart: chartName, tier, date: dateArg || 'today' };
const DOORS = process.env.DOORS !== '0';
const PASS2 = process.env.DOORS === '2';   // the disclosure pass: only what a tap reveals is written
const ONLYRX = process.env.ONLYRX ? new RegExp(process.env.ONLYRX, 'i') : null;
const say = (s) => { log.push(s); };
// ---- in-page helpers -------------------------------------------------
const cardSig = () => S.page.evaluate(() => {
  const V = window.__fc.vis; const tx = (e) => (e ? (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70) : '');
  const lf = [...document.querySelectorAll('.lf')].find(V); if (!lf) return null;
  const body = lf.querySelector('.lf-body'); const U = '.dmr-page, .dmp-sec, .enp-page, .fnp-page, .dpp-page, .cmp-leaf, .alp, .al-card, .dp-head, .dp-domgrid';
  const u = [...body.querySelectorAll(U)].find((e) => !e.closest('[data-lf-off]') && V(e)) || body;
  const first = (sel) => [...u.querySelectorAll(sel)].find((e) => !e.closest('[data-lf-off]') && V(e));
  const g = first('.alp-guide'); const guide = g ? tx(g.querySelector('.on') || g.querySelector('b') || g) : '';
  const kids = [...u.children].filter((e) => !e.hasAttribute('data-lf-off')).map((c) => { const k = (c.getAttribute('class') || c.tagName.toLowerCase()).trim().split(/\s+/).slice(0, 2).join('.'); const gk = c.classList.contains('alp-sec') || c.classList.contains('dpp-body') || c.classList.contains('fit-b') ? '(' + [...c.children].map((x) => (x.getAttribute('class') || x.tagName.toLowerCase()).trim().split(/\s+/).slice(0, 2).join('.')).slice(0, 8).join(',') + ')' : ''; return k + gk; }).slice(0, 10).join(' ');
  const tab = [...document.querySelectorAll('.dpp-tab')].find((e) => V(e) && (e.classList.contains('on') || e.getAttribute('aria-selected') === 'true'));
  const mainEl = [...document.querySelectorAll('main')].find(V); const secs = [...u.querySelectorAll('.alp-sec, .al-card')].filter((e) => !e.closest('[data-lf-off]') && V(e)).map((e) => tx([...e.querySelectorAll('h1, h2, .paper-h, .paper-h2, .paper-ey, .al-l')].find(V)).slice(0, 44)).filter(Boolean).slice(0, 8); const wkEl = u.matches('.alp-work, .adb-why') ? u : (u.querySelector('.alp-work, .adb-why') || u.closest('.alp-work')); return { main: mainEl ? (mainEl.getAttribute('class') || '').trim() : '', secs, wk: wkEl ? (wkEl.getAttribute('class') || '').trim() : '', leaf: (lf.getAttribute('data-leaf') || '').replace(/\d{4}-\d{2}-\d{2}/, 'DATE'), n: lf.querySelectorAll('.lf-prog i').length, at: lf.querySelectorAll('.lf-prog i.on').length, ucls: (u.getAttribute('class') || '').trim(), guide, ey: tx(first('.paper-ey, .dp-stepey, .al-l, .dmr-ey, .enp-ey, .fnp-ey')), h: tx(first('h1, h2, .paper-h, .paper-h2')), kids, tab: tab ? tx(tab) : '' };
});
const fingerprint = () => S.page.evaluate(() => { const V = window.__fc.vis; const lf = [...document.querySelectorAll('.lf')].find(V); const main = [...document.querySelectorAll('main, .cfb, .jscreen.active')].filter(V).map((e) => (e.getAttribute('class') || '') + (e.getAttribute('data-phase') || '') + (e.getAttribute('data-screen') || '')).join('|'); return [location.hash, window.__journeyScreen || '', window.__journeyElOpen || '', main, lf ? lf.getAttribute('data-leaf') + ':' + lf.querySelectorAll('.lf-prog i.on').length : '', document.querySelectorAll('.dpp-tab.on, [role="tab"][aria-selected="true"]').length ? [...document.querySelectorAll('.dpp-tab.on, [role="tab"][aria-selected="true"]')].map((e) => e.textContent.trim().slice(0, 12)).join(',') : ''].join(' # '); });
const buttons = () => S.page.evaluate(() => { const V = window.__fc.vis; const out = []; const seen = {}; document.querySelectorAll('[data-fc-b]').forEach((e) => e.removeAttribute('data-fc-b')); for (const e of document.querySelectorAll('button, a, [role="button"], [role="tab"], summary')) { if (!V(e) || e.disabled) continue; if (e.closest('nav.tabbar')) continue; const p = window.__fc.pathOf(e); const t = ((e.getAttribute('aria-label') || '') + ' ' + (e.textContent || '')).replace(/\s+/g, ' ').trim().slice(0, 60); const k = p; const n = (seen[k] = (seen[k] || 0) + 1); e.setAttribute('data-fc-b', `${out.length}`); out.push({ p, t, n, i: out.length }); } return out; });
// buttons the walker visits itself, or that leave the app or change stored data
const NAV = /(backrow|al-back|cmp-back|cfb-back|cfb-prev|cfb-next|lf-nav|lf-next|alp-nextrow|alp-tocrow|gh-chev|gh-scene|gh-idx|gh-ask|gh-codex|v5-pager|ej-tile|adb-tile|yc-tile|ahb-tile|cmp-tile|dp-scroll|dp-scrollidx|dpp-tab|mg-seg|mg-bchart|v5-iddoor|center-seal|node\.n-|v5-askdot|v5-bt|mg-next|mg-grab|yr-switch|alp-guide|yc-bar|scp|scclose|wp-x|wp-codex|mg-skip|back-row|depth-door|el-domsheet-cta|lc-full|gh-unroll|dmr-en|dmr-bplink|dmp-face|ej-door|v5-arow|dpp-door|lc-dom|dp-star|al-sc|cfb-link|cfb-opt)/;
const DANGER = /(reset|start over|delete|sign out|log out|instagram|tiktok|share to|save image|copy link|checkout|subscribe|purchase|privacy policy|terms|refunds|contact|google|apple)/i;
const write = (rec, d = false) => { if (PASS2 && !d) return; W.write(JSON.stringify(rec) + '\n'); nsnap++; };
const overlayNew = () => S.page.evaluate(() => { const V = window.__fc.vis; const marks = window.__fcOld; const news = [...document.body.querySelectorAll('*')].filter((e) => !marks.has(e) && V(e)); const roots = news.filter((e) => !e.parentElement || marks.has(e.parentElement)); let best = null; for (const r of roots) { const cs = getComputedStyle(r); const b = r.getBoundingClientRect(); if ((cs.position === 'fixed' || cs.position === 'absolute') && b.width * b.height > innerWidth * innerHeight * 0.12) { if (!best || b.width * b.height > best.a) best = { e: r, a: b.width * b.height }; } } document.querySelectorAll('[data-fc-scope]').forEach((e) => e.removeAttribute('data-fc-scope')); if (best) { best.e.setAttribute('data-fc-scope', '1'); const inner = best.e.querySelector('[role="dialog"]') || best.e; return { cls: (best.e.getAttribute('class') || '').trim() + ' / ' + (inner.getAttribute('class') || '').trim(), aria: inner.getAttribute('aria-label') || '', h: (inner.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 70) }; } const txt = news.reduce((a, e) => a + [...e.childNodes].filter((n) => n.nodeType === 3).reduce((x, n) => x + n.nodeValue.trim().length, 0), 0); const now = document.body.innerText; return { grow: Math.max(txt, now === window.__fcTxt ? 0 : Math.max(31, Math.abs(now.length - window.__fcTxt.length))), nroots: roots.length }; });
const markOld = () => S.page.evaluate(() => { window.__fcOld = new WeakSet(document.body.querySelectorAll('*')); window.__fcTxt = document.body.innerText; });
const closeOverlay = async () => { await S.esc(); let still = await S.page.evaluate(() => !!document.querySelector('[data-fc-scope]') && window.__fc.vis(document.querySelector('[data-fc-scope]'))); if (still) { await S.page.evaluate(() => { const r = document.querySelector('[data-fc-scope]'); const x = r.querySelector('.wp-x, .scclose, [aria-label="Close"], [aria-label="close"]') || r.querySelector('.wp-scrim'); if (x) x.click(); }); await sleep(450); still = await S.page.evaluate(() => !!document.querySelector('[data-fc-scope]') && window.__fc.vis(document.querySelector('[data-fc-scope]'))); } return !still; };
const probeDoors = async (label, sig, sub, reach) => {
  const capKey = (p) => `${label}|${sig?.ucls || ''}|${p}`;
  let bs = await buttons(); const fp0 = await fingerprint();
  for (let k = 0; k < bs.length; k++) {
    const b = bs[k]; const lockish = /lock/i.test(b.p.split(' > ').slice(-1)[0]); if ((NAV.test(b.p) && !lockish) || DANGER.test(b.t) || b.n > 8) continue;
    if (ONLYRX && !ONLYRX.test(b.t + ' ' + b.p)) continue;
    const ck = capKey(b.p); const d = (doorLog[ck] ||= { label, p: b.p, t: b.t, eff: null, n: 0 });
    if (d.eff === 'nav' || d.eff === 'none' || d.n >= 4) continue;
    await markOld();
    const ok = await S.page.evaluate((i) => { const e = document.querySelector(`[data-fc-b="${i}"]`); if (!e || !window.__fc.vis(e)) return false; e.click(); return true; }, b.i);
    if (!ok) continue; await sleep(520);
    const fp1 = await fingerprint(); const ov = await overlayNew(); d.n++;
    if (fp1 !== fp0) { d.eff = 'nav'; d.to = fp1.slice(0, 160); await reach(); bs = await buttons(); }
    else if (ov.cls != null) {
      d.eff = 'overlay'; d.ov = ov.cls;
      const items = await S.page.evaluate(() => window.__fc.collect('[data-fc-scope]'));
      write({ id: label + '>pop', run, sub, sig: { pop: ov.cls, aria: ov.aria, h: ov.h, from: b.p, tap: b.t.slice(0, 40) }, items }, true);
      const closed = await closeOverlay(); if (!closed || (await fingerprint()) !== fp0) { await reach(); bs = await buttons(); }
    } else if (ov.grow > 30) {
      d.eff = 'expand';
      const items = await S.collect(null);
      write({ id: label, run, sub, sig: { ...(sig || {}), st: 'open:' + b.p.split(' > ').slice(-1)[0], tap: b.t.slice(0, 40) }, items }, true);
      await S.page.evaluate((i) => { const e = document.querySelector(`[data-fc-b="${i}"]`); if (e && window.__fc.vis(e)) e.click(); }, b.i); await sleep(350);
      if ((await fingerprint()) !== fp0) { await reach(); } bs = await buttons();
    } else if (!d.eff) d.eff = 'none';
  }
};
const closeSheet = async () => { for (let k = 0; k < 3; k++) { const open = await S.page.evaluate(() => { const m = [...document.querySelectorAll('.mo-modal, .wordpop.open, .scov.open')].find((e) => window.__fc.vis(e)); if (!m) return false; const x = m.querySelector('[aria-label="Close"], .wp-x, .scclose') || [...m.querySelectorAll('button')].find((b) => /^(close|not now)$/i.test((b.getAttribute('aria-label') || b.textContent).trim())); if (x) x.click(); return true; }); if (!open) return; await S.esc(); await sleep(450); } };
const snap = async (label, { scope = null, sub = '', sig = null, reach = null, doors = true } = {}) => {
  if (!scope) await closeSheet();
  if (!PASS2) { const items = await S.collect(scope); const btn = (await buttons()).map((b) => [b.p, b.t.slice(0, 40)]); write({ id: label, run, sub, sig, scope, items, btn }); } else await S.scrollAll();
  if (DOORS && doors && reach) { try { await probeDoors(label, sig, sub, reach); } catch (e) { missed.push(`doors ${label}: ${String(e).slice(0, 120)}`); } }
};
const cards = async (label, { sub = '', reach, max = 45, doors = true } = {}) => {
  await S.rewind(); let i = 0; const sigs = [];
  for (; i < max; i++) {
    await sleep(380); const sig = await cardSig(); sigs.push(sig ? sig.ucls.split(' ').slice(1).join('.') : '-');
    const at = i; const back = async () => { await reach(); await S.rewind(); for (let k = 0; k < at; k++) { await S.next(); await sleep(260); } await sleep(300); };
    await snap(label, { sub, sig, reach: back, doors });
    if (!(await S.next())) break; await sleep(420);
  }
  say(`${label.padEnd(26)} ${String(sub).padEnd(10)} pages ${i + 1}`);
  return i + 1;
};
const STEP = process.env.STEP ? new RegExp(process.env.STEP) : null;
const added = async (label, reach, sub = '') => {
  if (tier !== 'advisor') return; await reach(); await S.rewind(); let base = 0; for (let k = 0; k < 45; k++) { base++; if (!(await S.next())) break; await sleep(300); }
  const ok = await S.page.evaluate(() => { const d = [...document.querySelectorAll('.al-door')].find((e) => window.__fc.vis(e) && /read from|worked|解/.test(e.textContent)); if (!d) return false; d.click(); return true; }); await sleep(900); if (!ok) { say(`${label}: no workings door on the last page`); return; }
  const n = (await cardSig())?.n || 0; let wi = 0;
  if (n <= base) { say(`${label}: the door added no page (${base} to ${n})`); return; }
  while (await S.next()) { await sleep(450); wi++; const sig = await cardSig(); const items = await S.collect(null); write({ id: label, run, sub, sig: { ...sig, wi, added: n - base }, items }, true); if (wi > 12) break; }
  say(`${label.padEnd(26)} ${String(sub).padEnd(10)} door pages ${wi} (reader ${base} to ${n})`);
};
const step = async (name, fn) => { if (STEP && !STEP.test(name)) return; try { await fn(); } catch (e) { missed.push(`${name}: ${String(e).slice(0, 160)}`); } await S.esc(); };
const jwait = async () => { await S.page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {}); };
const jr = async (...a) => { await S.go('app-reading', 700); await jwait(); await S.page.evaluate((x) => window.__journeyGo(...x), a); await sleep(950); };
const alm = async (r, tile, yr = 1) => { await S.go('app-today', 800); await S.go(r, 1000); if (r === 'app-year' && yr !== 1) { await S.click('.yr-switch button', yr, 700); } if (tile) await S.click(tile, 0, 900); };
await S.seed(chart, tier);
const ELS = ['wood', 'fire', 'earth', 'metal', 'water'];
// ---- A. the reading tab ------------------------------------------------
if (want('reading')) {
  await step('catalogue', async () => { const r = async () => { await jr('catalogue'); }; await r(); await snap('reading.catalogue', { reach: r }); await S.click('.mg-seg button', 1, 700); await snap('reading.catalogue', { sig: { st: 'relations' }, doors: false }); await S.click('.mg-seg button', 0, 400); });
  await step('share', async () => { await jr('catalogue'); if (await S.click('.mg-wshare', 0, 1300)) await snap('reading.share', { scope: '.scov', doors: false }); else missed.push('share card: no button'); await S.esc(); await S.click('.scclose'); });
  for (const el of ELS) {
    await step(`sheet ${el}`, async () => { await jr('sheet', el); await sleep(500); const sc = await S.page.evaluate(() => { const e = document.querySelector('.mg-sheetwrap, .mg-sheet'); return e ? (e.matches('.mg-sheetwrap') ? '.mg-sheetwrap' : '.mg-sheet') : null; }); if (!sc) { missed.push(`sheet ${el}: not shown`); return; } await snap('reading.sheet', { scope: sc, sub: el, doors: false }); });
    await step(`element ${el}`, async () => { const r = async () => { await jr('element', el); }; await r(); await snap('reading.energy', { sub: el, reach: r }); });
    await step(`own ${el}`, async () => { const r = async () => { await jr('elsec', el, 'mech'); }; await r(); await cards('reading.energy.own', { sub: el, reach: r }); });
    await step(`fn ${el}`, async () => { const r = async () => { await jr('elsec', el, 'fn'); }; await r(); await cards('reading.energy.fn', { sub: el, reach: r }); });
  }
  await step('run', async () => { const r = async () => { await jr('run'); }; await r(); await cards('reading.dm', { reach: r }); });
  await step('daymaster', async () => { const r = async () => { await jr('catalogue'); await S.click('.v5-iddoor', 0, 1000); }; await r(); const scr = await S.page.evaluate(() => window.__journeyScreen); if (scr !== 'daymaster') { missed.push('daymaster door: lands on ' + scr); return; } await cards('reading.daymaster', { reach: r }); });
}
if (want('chart')) await step('pillars', async () => { const r = async () => { await S.go('app-pillars', 1200); }; await r(); await snap('profile.chart', { reach: r }); });
// ---- C. Guidance -------------------------------------------------------
if (want('guidance')) {
  await step('guidance hub', async () => { const r = async () => { await S.go('app-today', 500); await S.go('app-guidance', 1300); }; await r(); await snap('guidance.hub', { sig: { st: 'rolled' }, reach: r }); if (await S.click('.gh-unroll', 0, 900)) { await snap('guidance.hub', { sig: { st: 'unrolled' }, doors: false }); const n = await S.count('.gh-idx button'); for (let i = 0; i < n; i++) { await S.click('.gh-idx button', i, 600); await snap('guidance.hub', { sig: { st: 'scene' + i }, doors: false }); } } });
  await step('domains', async () => { const r = async () => { await jr('domains'); }; await r(); await snap('guidance.domains', { reach: r }); });
  for (const d of ['Career', 'Wealth', 'Love', 'Family', 'Health', 'Mind', 'Social', 'Growth']) await step(`domain ${d}`, async () => {
    const r0 = async () => { await jr('domain', d); }; await r0();
        await cards('guidance.domain', { sub: d + '/t0', reach: r0 });
    const nt = await (async () => { await S.rewind(); await sleep(300); return S.count('.jscreen.active .dpp-tab'); })();
    for (let t = 1; t < nt; t++) {
      const r = async () => { await r0(); await S.rewind(); await sleep(300); await markOld(); await S.click('.jscreen.active .dpp-tab', t, 900); };
      await r(); const ov = await overlayNew();
      if (ov.cls != null) { const items = await S.page.evaluate(() => window.__fc.collect('[data-fc-scope]')); write({ id: 'guidance.domain>pop', run, sub: `${d}/t${t}`, sig: { pop: ov.cls, aria: ov.aria, h: ov.h, from: 'dpp-tab' }, items }, true); await closeOverlay(); continue; }
      await cards('guidance.domain', { sub: `${d}/t${t}`, reach: r });
    }
  });
  await step('chapters', async () => { const r = async () => { await jr('chapters'); }; await r(); await cards('guidance.chapters', { reach: r }); const r2 = async () => { await r(); await S.rewind(); await S.click('.lc-full', 0, 900); }; await r(); await S.rewind(); if (await S.click('.lc-full', 0, 900)) await cards('guidance.chapters', { sub: 'full', reach: r2 }); });
  await step('stars', async () => { const r = async () => { await jr('stars'); }; await r(); await cards('guidance.stars', { reach: r }); });
  await step('blueprint', async () => { const r = async () => { await jr('blueprint'); }; await r(); await cards('guidance.blueprint', { reach: r }); });
  await step('codex', async () => { const r = async () => { await S.go('app-today', 400); await S.go('app-codex', 1200); }; await r(); await snap('codex.hub', { reach: r, doors: false }); const n = await S.count('.el-frame button'); for (let i = 1; i < Math.min(n, 30); i++) { await r(); const t = await S.page.evaluate((k) => { const v = [...document.querySelectorAll('.el-frame button')].filter((e) => window.__fc.vis(e)); return v[k] ? v[k].textContent.trim().slice(0, 40) : ''; }, i); if (!(await S.click('.el-frame button', i, 900))) break; const hh = await S.page.evaluate(() => location.hash); if (!/app-codex/.test(hh)) { say(`codex button ${i} "${t}" leaves the Codex: ${hh}`); continue; } await snap('codex.entry', { sub: t, sig: { entry: t, i }, doors: false }); if (PASS2) { await markOld(); const u = await S.page.evaluate(() => { const x = [...document.querySelectorAll('.el-frame button')].find((e) => /unlock with|open with/i.test(e.textContent) && window.__fc.vis(e)); if (!x) return null; const tt = x.textContent.trim().slice(0, 40); x.click(); return tt; }); if (u) { await sleep(700); const ov = await overlayNew(); if (ov.cls != null) { const items = await S.page.evaluate(() => window.__fc.collect('[data-fc-scope]')); write({ id: 'codex.entry>pop', run, sub: t, sig: { pop: ov.cls, aria: ov.aria, h: ov.h, from: 'button (the lock in a Codex entry)', tap: u }, items }, true); await closeOverlay(); } } } } });
  await step('mentor', async () => { const r = async () => { await S.go('app-today', 400); await S.go('app-consultant', 1400); }; await r(); await snap('guidance.mentor', { sig: { st: 'consent' }, reach: r }); const ok = await S.page.evaluate(() => { const x = [...document.querySelectorAll('button')].find((e) => /I understand|begin the conv/i.test(e.textContent) && window.__fc.vis(e)); if (!x) return false; x.click(); return true; }); await sleep(1200); await snap('guidance.mentor', { sig: { st: ok ? 'chat' : 'after-doors' }, doors: false }); const cx = await S.page.evaluate(() => { const x = [...document.querySelectorAll('button')].find((e) => /Context loaded/i.test(e.textContent) && window.__fc.vis(e)); if (!x) return false; x.click(); return true; }); await sleep(700); if (cx) await snap('guidance.mentor', { sig: { st: 'context' }, doors: false }); });
}
// ---- F. the upgrade sheet ---------------------------------------------
if (want('upgrade')) await step('upgrade', async () => { await S.go('app-guidance', 900); for (const lab of [null, 'The Domains']) { await markOld(); await S.page.evaluate((l) => window.__openUpgrade && window.__openUpgrade(l || undefined), lab); await sleep(1300); const ov = await overlayNew(); await snap('upgrade.sheet', { scope: ov.cls != null ? '[data-fc-scope]' : null, sig: { st: lab || 'default', ov: ov.cls || '' }, doors: false }); const tabs = await S.page.evaluate(() => { const r = document.querySelector('[data-fc-scope]'); if (!r) return 0; const bs = [...r.querySelectorAll('button')].filter((e) => window.__fc.vis(e) && !/close|not now|current plan|full access|unlock|become|continue|get|start|\$/i.test(e.textContent + (e.getAttribute('aria-label') || ''))); bs.forEach((b, i) => b.setAttribute('data-fc-up', i)); return bs.length; }); for (let i = 0; i < Math.min(tabs, 6); i++) { const t = await S.page.evaluate((k) => { const e = document.querySelector(`[data-fc-up="${k}"]`); if (!e) return null; const t = e.textContent.trim().slice(0, 30); e.click(); return t; }, i); await sleep(600); if (t != null && (await S.page.evaluate(() => !!document.querySelector('[data-fc-scope]') && window.__fc.vis(document.querySelector('[data-fc-scope]'))))) await snap('upgrade.sheet', { scope: '[data-fc-scope]', sig: { st: 'tap:' + t }, doors: false }); else break; } await S.esc(); await S.page.evaluate(() => { const x = [...document.querySelectorAll('button')].find((e) => /^(close|not now)$/i.test((e.getAttribute('aria-label') || e.textContent).trim())); x && x.click(); }); await sleep(500); } });
// ---- G. the Almanac ----------------------------------------------------
if (want('almanac')) {
  await step('almanac hub', async () => { const r = async () => { await S.go('app-reading', 500); await S.go('app-today', 1300); }; await r(); await snap('almanac.hub', { reach: r }); });
  await step('almanac day', async () => { const r = async () => { await alm('app-day'); }; await r(); await snap('almanac.day', { reach: r }); });
  for (const [lab, tile] of [['almanac.day.sits', '.adb-tile-sits'], ['almanac.day.cond', '.adb-tile-cond']]) await step(lab, async () => { const r = async () => { await alm('app-day', tile); }; await r(); await cards(lab, { reach: r }); await added(lab + (lab.endsWith('cond') ? '.why' : '.work'), r); });
  await step('almanac month', async () => { const r = async () => { await alm('app-month'); }; await r(); await snap('almanac.month', { reach: r }); });
  for (const [lab, tile] of [['almanac.month.sits', '.adb-tile-sits'], ['almanac.month.lands', '.amb-tile-lands']]) await step(lab, async () => { const r = async () => { await alm('app-month', tile); }; await r(); await cards(lab, { reach: r }); if (lab.endsWith('sits')) await added(lab + '.work', r); });
  for (const yr of [1, 0, 2]) {
    const ysub = ['before', 'now', 'after'][yr];
    const mainCls = () => S.page.evaluate(() => { const m = [...document.querySelectorAll('main')].find((e) => window.__fc.vis(e)); return m ? (m.getAttribute('class') || '').trim() : ''; });
    let isNew = true;
    await step(`almanac year ${ysub}`, async () => { const r = async () => { await alm('app-year', null, yr); await closeSheet(); }; await r(); const mc = await mainCls(); isNew = /\byc\b/.test(mc);
      if (isNew) { await snap('almanac.year', { sub: ysub, sig: { main: mc }, reach: r, doors: yr === 1 }); return; }
      say(`almanac.year ${ysub}: not the new year page (main "${mc}")`);
      if (await S.count('.lf')) await cards('almanac.year.other', { sub: ysub, reach: r, doors: false }); else await snap('almanac.year.other', { sub: ysub, sig: { main: mc }, doors: false }); });
    if (!isNew) continue;
    for (const [lab, tile] of [['almanac.year.energy', '.yc-tile-energy'], ['almanac.year.zodiac', '.yc-tile-zodiac'], ['almanac.year.measures', '.yc-tile-measures']]) await step(`${lab} ${ysub}`, async () => {
      const r = async () => { await alm('app-year', null, yr); await closeSheet(); await markOld(); await S.click(tile, 0, 900); }; await r();
      const ov = await overlayNew();
      if (ov.cls != null && /mo-modal/.test(ov.cls)) { const items = await S.page.evaluate(() => window.__fc.collect('[data-fc-scope]')); write({ id: 'almanac.year>pop', run, sub: ysub, sig: { pop: ov.cls, aria: ov.aria, h: ov.h, from: tile.slice(1) + ' (a tile that is locked)' }, items }, true); await closeSheet(); say(`${lab} ${ysub}: the tile opens the upgrade sheet (${tier})`); return; }
      if (!(await S.count('.lf'))) { say(`${lab} ${ysub}: the tile opens nothing (${tier})`); return; }
      await cards(lab, { sub: ysub, reach: r, doors: yr === 1 }); });
  }
}
// ---- H. compatibility ----------------------------------------------------
if (want('compat')) {
  await step('compat door', async () => { const r = async () => { await S.go('app-today', 400); await S.go('app-compat', 1200); }; await r(); await snap('compat.door', { sig: { st: 'empty' }, reach: r }); });
  await step('compat add', async () => {
    const phase = () => S.page.evaluate(() => document.querySelector('.cfb')?.getAttribute('data-phase') || null);
    const shot = async (sub) => { const p = await phase(); if (p) await snap('compat.add.' + p, { sub, doors: false }); return p; };
    await S.go('app-compat', 600); await S.go('compat-friends', 1100); await shot('empty');
    await S.page.fill('.cfb-field input', 'Mara').catch(() => {}); await sleep(300); await shot('named'); await S.click('.cfb-next', 0, 900);
    await shot('named'); for (const turn of [[4, 5, 3], [11, 8, 9]]) { await S.page.evaluate((t) => { const sc = [...document.querySelectorAll('.cfb-wheels *')].filter((e) => e.scrollHeight > e.clientHeight + 30 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)); sc.forEach((e, i) => { const row = e.firstElementChild ? (e.querySelector('[role="option"], li, div') || e.firstElementChild).getBoundingClientRect().height || 36 : 36; e.scrollTop += row * (t[i] || 0); e.dispatchEvent(new Event('scroll', { bubbles: true })); }); }, turn); await sleep(900); await S.click('.cfb-next', 0, 900); await shot('date' + turn[0]); await S.click('.cfb-link.soft', 0, 800); await shot('date' + turn[0]); await S.click('.cfb-prev', 0, 600); await S.click('.cfb-prev', 0, 600); } await S.click('.cfb-next', 0, 900);   // date -> hour
    await shot('named'); await S.click('.cfb-link:not(.soft)', 0, 800); await shot('named');   // hourwindow
    await S.click('.cfb-opt', 2, 300); await S.click('.cfb-next', 0, 900); await shot('named');   // gender
    await S.click('.cfb-opt', 2, 300); await shot('named'); await S.click('.cfb-next', 0, 900); await shot('named');   // current
    await S.click('.cfb-back', 0, 700); const dlg = await S.page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"], [role="alertdialog"], .cfb-confirm, .cfb-leave')].find((e) => window.__fc.vis(e)); if (!d) return null; d.setAttribute('data-fc-scope', '1'); return d.getAttribute('class') || 'dialog'; });
    if (dlg) await snap('compat.add.leave', { scope: '[data-fc-scope]', sig: { ov: dlg }, doors: false }); else say('compat add: no leave dialog found');
    // without a name: the other wording
    await S.go('app-compat', 600); await S.go('compat-friends', 1100); await S.click('.cfb-link.soft', 0, 800); await shot('noname'); await S.click('.cfb-next', 0, 900); await shot('noname'); await S.click('.cfb-link.soft', 0, 900); await shot('noname'); await S.click('.cfb-opt', 2, 300); await S.click('.cfb-next', 0, 900); await shot('noname');
  });
  for (const pn of personsArg.split(',')) {
    const ob = PERSONS[pn]; if (!ob) continue;
    const reveal = async () => { await S.go('app-today', 500); await S.page.evaluate((x) => window.__seedCompat(x), ob); await sleep(900); await S.go('app-compat', 900); if (await S.count('.cmp-door .cmp-person')) await S.click('.cmp-door .cmp-person', 0, 900); };
    await step(`compat reveal ${pn}`, async () => { await reveal(); await snap('compat.reveal', { sub: pn, reach: reveal }); });
    await step(`compat fit ${pn}`, async () => { const r = async () => { await reveal(); await S.click('.cmp .cmp-tile-fit', 0, 900); }; await r(); await cards('compat.fit', { sub: pn, reach: r }); });
    await step(`compat meas ${pn}`, async () => { const r = async () => { await reveal(); await S.click('.cmp .cmp-tile-meas', 0, 900); }; await r(); await cards('compat.meas', { sub: pn, reach: r }); });
    await step(`compat door has ${pn}`, async () => { await reveal(); if (await S.click('.cmp .cmp-back', 0, 900)) await snap('compat.door', { sub: pn, sig: { st: 'has' }, doors: false }); else say('compat: no back from the reveal to the door'); });
  }
}
// ---- I. profile, hour finder --------------------------------------------
if (want('profile')) {
  await step('profile', async () => { const r = async () => { await S.go('app-today', 400); await S.go('app-profile', 1200); }; await r(); await snap('profile', { reach: r }); });
  await step('hour finder', async () => { const r = async () => { await S.go('app-profile', 400); await S.go('chart-resonance', 1200); }; await r(); await snap('profile.hour', { sig: { st: 'step0' }, reach: r, doors: false });
    for (let k = 1; k <= 14; k++) { const t = await S.page.evaluate(() => { const V = window.__fc.vis; const bs = [...document.querySelectorAll('.el-frame button')].filter((e) => V(e) && !/^back$/i.test(e.textContent.trim()) && !e.closest('nav')); const pick = bs.find((e) => /begin|continue|next|see|reveal|→/i.test(e.textContent)) || bs[0]; if (!pick) return null; const t = pick.textContent.trim().slice(0, 30); pick.click(); return t; }); await sleep(900); if (t == null) break; const h = await S.page.evaluate(() => location.hash); if (!/chart-resonance/.test(h)) { say(`hour finder ends at ${h} after ${k} taps`); break; } await snap('profile.hour', { sig: { st: 'step' + k, tap: t }, doors: false }); } });
}
// ---- K. first run and the revelation ------------------------------------
if (want('firstrun')) {
  for (const st of ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a']) await step(`firstrun ${st}`, async () => { const r = async () => { await S.go(st, 900); }; await r(); await snap('firstrun.' + st, { doors: false }); });
  await step('loading', async () => { await S.page.evaluate(() => window.__goto('loading')); await sleep(450); const items = await S.page.evaluate(() => window.__fc.collect(null)); write({ id: 'firstrun.loading', run, sub: '', sig: null, items }); await sleep(900); const items2 = await S.page.evaluate(() => window.__fc.collect(null)); write({ id: 'firstrun.loading', run, sub: '', sig: { st: 'later' }, items: items2 }); });
  await step('revelation', async () => {
    await S.go('app-reading', 500); await S.page.evaluate(() => window.__goto('reveal')); await sleep(700);
    for (const ms of [0, 1500, 3000]) { await sleep(ms ? 1500 : 0); const has = await S.count('.rvl-overlay'); if (has) { const items = await S.page.evaluate(() => window.__fc.collect('.rvl-overlay')); write({ id: 'revelation.naming', run, sub: '', sig: { st: 't' + ms }, items }); } }
    await jwait();
    for (let k = 0; k < 14; k++) { await S.page.evaluate((i) => window.__journeyGo('story', i), k); await sleep(900); const sg = await S.page.evaluate(() => { const f = [...document.querySelectorAll('.mg-fr')].find((e) => window.__fc.vis(e)); if (!f) return null; f.setAttribute('data-fc-scope', '1'); return { ucls: f.getAttribute('class'), n: f.querySelectorAll('.mg-prog i').length, at: f.querySelectorAll('.mg-prog i.on').length }; }); if (!sg) { say(`revelation: no story card at ${k}`); break; } const items = await S.page.evaluate(() => window.__fc.collect('.mg-fr')); const btn = (await buttons()).map((b) => [b.p, b.t.slice(0, 40)]); write({ id: 'revelation.story', run, sub: '', sig: sg, items, btn }); if (sg.at >= sg.n) break; }
  });
}
if (want('tabbar')) await step('tabbar', async () => { await S.go('app-today', 900); const items = await S.page.evaluate(() => window.__fc.collect('nav.tabbar')); write({ id: 'app.tabbar', run, sub: '', sig: null, items }); });
if (want('legacy')) for (const [lab, route] of [['legacy.manual', 'app-manual'], ['legacy.selfreport', 'app-selfreport']]) await step(lab, async () => { await S.go('app-today', 400); await S.go(route, 1300); await snap(lab, { doors: false }); });
W.end(); await new Promise((r) => W.on('finish', r));
fs.writeFileSync(out.replace(/\.jsonl$/, '.log.json'), JSON.stringify({ run, parts: partsArg, persons: personsArg, snaps: nsnap, log, missed, errs: S.errs, doors: Object.values(doorLog) }));
console.log(`${chartName}/${tier}/${run.date} parts=${partsArg} snaps ${nsnap} missed ${missed.length} errs ${S.errs.length}`); if (missed.length) console.log(' missed:', missed.slice(0, 8).join(' || ')); if (S.errs.length) console.log(' errs:', S.errs.slice(0, 3).join(' || '));
await S.close();
