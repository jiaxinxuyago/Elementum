// Phase 5 buddy check: the checker's own walker library. Nothing here is the builder's code.
// The dev bar shows only in a window 720 px wide or more, so the window is 1280 wide and the app
// sits in its phone frame (390 x min(844, window height - 40)).
import { chromium } from '/home/user/elementum/Elementum_App/node_modules/playwright/index.mjs';
import fs from 'node:fs';
export { fs };
export const BASE = process.env.QA_BASE || 'http://localhost:5200/';
export const DM = '/home/user/elementum/Reading/Database/datamap/';
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const CHARTS = {
  A: { year: 1995, month: 5, day: 13, hour: 16 },      // the balanced chart of the brief
  B: { year: 1978, month: 11, day: 3, hour: 22 },
  C: { year: 2001, month: 7, day: 20, hour: null, hourUnknown: true },   // no birth hour
  D: { year: 1966, month: 10, day: 2, hour: 8 },       // born in a 丙午 year
  E: { year: 1984, month: 3, day: 8, hour: 11 },
};
export const PERSONS = { A: { year: 1988, month: 1, day: 23, hour: 9 }, B: { year: 2000, month: 10, day: 10 }, E: { year: 1991, month: 6, day: 30, hour: 20 } };

// In the page: the checker's eyes and its reader of the tab's DOM.
const IN_PAGE = () => {
  const OFFSEL = '.jscreen:not(.active), [data-lf-off], [data-devbar], .devbar-hl';
  const V = (e) => {
    if (!e || !e.isConnected || e.closest(OFFSEL)) return false;
    const r = e.getBoundingClientRect(); if (!(r.width > 0.5 && r.height > 0.5)) return false;
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    return true;
  };
  const T = (e) => (e ? (e.textContent || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim() : null);
  const fp = () => {
    const frame = document.querySelector('.el-frame'); const fr = frame ? frame.getBoundingClientRect() : null;
    const cls = new Set(); const heads = [];
    for (const e of document.body.querySelectorAll('*')) {
      const c = e.getAttribute('class'); if (!c || typeof c !== 'string') continue;
      if (!V(e)) continue;
      for (const k of c.split(/\s+/)) if (k) cls.add(k);
    }
    for (const e of document.body.querySelectorAll('h1,h2,h3,h4,[class*="eyebrow"],[class*="kick"],[class*="-eye"],[class*="-h"]')) { if (heads.length >= 14) break; if (V(e)) { const t = T(e); if (t && t.length < 90) heads.push(t); } }
    const lf = [...document.querySelectorAll('.lf')].find(V);
    const g = [...document.querySelectorAll('.alp-guide')].find(V);
    return {
      hash: location.hash.replace(/^#\/?/, ''), screen: window.__journeyScreen || '', leaf: lf ? lf.getAttribute('data-leaf') : null,
      prog: T([...document.querySelectorAll('.lf-meta')].find(V)), guide: g ? T(g.querySelector('.on') || g.querySelector('b') || g) : null, guideAll: g ? T(g) : null,
      tabs: [...document.querySelectorAll('.jscreen.active .dpp-domain .dpp-tab.on')].map(T).join(' '),
      dialogs: [...document.querySelectorAll('[role="dialog"]')].filter(V).map((e) => e.getAttribute('aria-label') || e.getAttribute('class') || 'dialog'),
      frame: fr ? [Math.round(fr.width), Math.round(fr.height)] : null, cls: [...cls].sort(), heads,
      text: frame ? T(frame).slice(0, 160) : '',
      card: (() => { if (!frame) return ''; const out = []; const w = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT); let nd; let len = 0; while ((nd = w.nextNode()) && len < 900) { const e = nd.parentElement; const t = nd.nodeValue.trim(); if (!t || !V(e)) continue; const r = e.getBoundingClientRect(); if (r.bottom < fr.top || r.top > fr.bottom) continue; out.push(t); len += t.length + 3; } return out.join(' · ').slice(0, 900); })(),
      phase: (() => { const c = [...document.querySelectorAll('div.cfb')].find(V); return c ? c.getAttribute('data-phase') : null; })(),
    };
  };
  const readTab = (pageIds) => {
    const bar = document.querySelector('[data-devbar="panel"]');
    if (!bar) return { bar: false };
    const ids = new Set(pageIds || []);
    const sel = bar.querySelector('select[aria-label="Pick a page of the map"]');
    const rows = [...bar.querySelectorAll('[data-schema-row]')].map((r) => {
      const btn = r.querySelector(':scope > button');
      const binds = [...btn.querySelectorAll(':scope > div')].map((d) => {
        const s = [...d.querySelectorAll(':scope > span')]; if (s.length < 5 || T(s[1]) !== '-') return null;
        return { field: T(s[0]), var: T(s[2]), tail: T(s[4]), type: T(d.querySelector(':scope > span[title="The type of this binding"]')), flags: s.slice(5).filter((x) => /^[A-Z_]+$/.test(x.getAttribute('title') || '')).map((x) => x.getAttribute('title')), line: T(d) };
      }).filter(Boolean);
      return { key: r.getAttribute('data-schema-row'), binds, from: T(btn.querySelector('span[title^="The lowest tier"]')), locked: T(btn.querySelector('span[title^="These tiers"]')), singleton: !!btn.querySelector('span[title^="Persistent data"]'), all_shown: !!btn.querySelector('span[title^="The whole set"]'), open: btn.getAttribute('aria-expanded') === 'true' };
    });
    const heads = [];
    for (const d of bar.querySelectorAll('div')) {
      if (d.children.length || !ids.has(T(d))) continue;
      const fsz = d.style.fontSize; if (fsz !== '12px') continue;
      const head = d.parentElement; const block = head.parentElement;
      const prev = d.previousElementSibling; const chips = head.querySelector(':scope > div[style*="flex"]');
      const banner = [...block.children].find((c) => /Singletons only|Every field shown|No singleton on this page/.test(c.textContent) && !c.hasAttribute('data-schema-row') && c !== head);
      const empty = [...block.children].find((c) => /No data field on this page|No field passes this filter/.test(c.textContent) && c.children.length === 0);
      const foot = [...block.querySelectorAll('button[aria-expanded]')].find((b) => /Interface labels/.test(b.textContent));
      const fixed = [...block.querySelectorAll('div')].find((c) => c.children.length === 0 && /^Fixed, the same for every reader/.test(T(c)));
      heads.push({ id: T(d), name: T(d.nextElementSibling), second: prev && /second block/i.test(T(prev)) ? T(prev) : null, chips: chips ? [...chips.children].map(T) : [], banner: banner ? T(banner) : null, empty: empty ? T(empty) : null, labels: foot ? T(foot) : null, fixed: fixed ? T(fixed) : null });
    }
    const txt = T(bar);
    const msg = {};
    for (const [k, re] of Object.entries({ none: /No page of the map is on screen[^.]*\./, sheet: /A sheet is open\. Under it: ?[a-z0-9. ]*/, picked: /Picked from the list\. On screen now: [a-z0-9., ]*/, fail: /The map did not load[^.]*\./, loading: /Loading the data variable map/ })) { const m = txt.match(re); if (m) msg[k] = m[0]; }
    const under = [...bar.querySelectorAll('button')].filter((b) => ids.has(T(b)) && /A sheet is open/.test(T(b.parentElement))).map(T);
    const filters = [...bar.querySelectorAll('button[aria-pressed]')].map((b) => ({ t: T(b), on: b.getAttribute('aria-pressed') === 'true' }));
    const foot = (txt.match(/\d+ pages · \d+ fields · \d+ variables · \d+ axes.*$/) || [null])[0];
    return { bar: true, w: Math.round(bar.getBoundingClientRect().width), select: sel ? sel.value : null, heads, rows, msg, under, filters, foot };
  };
  window.__qa = { V, T, fp, readTab };
};

let browser = null;
export async function launch() { if (!browser) browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); return browser; }
export async function closeAll() { if (browser) await browser.close(); browser = null; }

// A session: one chart, one tier, one frame height, an optional fixed date.
export async function open({ chart, tier, h = 844, date = null, ls = {}, width = 1280, base = BASE, seed = true, schema = true } = {}) {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width, height: h + 40 }, reducedMotion: 'reduce' });
  if (date) await ctx.clock.setFixedTime(new Date(date));
  await ctx.addInitScript((kv) => { try { localStorage.setItem('elm.dev.device', 'off'); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); } catch { /* storage off */ } }, ls);
  await ctx.addInitScript(IN_PAGE);
  const page = await ctx.newPage();
  const R = { ctx, page, chart, tier, h, date, name: `${chart}:${tier}:${h}${date ? ':' + date.slice(0, 10) : ''}`, errs: [], reqs: [] };
  page.on('pageerror', (e) => R.errs.push({ k: 'pageerror', t: String(e).slice(0, 300), at: R.at || '' }));
  page.on('console', (m) => { if (m.type() === 'error') R.errs.push({ k: 'console', t: m.text().slice(0, 300), at: R.at || '' }); });
  page.on('request', (q) => { const u = q.url(); if (/dataVarMap/.test(u)) R.reqs.push({ u: u.replace(/^https?:\/\/[^/]+/, ''), at: R.at || '', t: Date.now() }); });
  R.load = async () => {
    await page.goto(base, { waitUntil: 'networkidle' });
    if (seed) {
      await page.waitForFunction(() => !!window.__seedBirth && !!window.__goto, null, { timeout: 20000 });
      await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [CHARTS[chart], tier]);
      await sleep(500);
    }
    if (schema) await R.openSchema();
  };
  R.barBtn = (re) => page.locator('[data-devbar="panel"] button', { hasText: re }).first();
  R.openSchema = async () => { await page.waitForSelector('[data-devbar="panel"]', { timeout: 15000 }); await R.barBtn(/^Schema$/).click(); await sleep(700); };
  R.go = async (r, ms = 900) => { await page.evaluate((x) => window.__goto(x), r); if (ms) await sleep(ms); };
  R.jwait = () => page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {});
  R.jr = async (a, ms = 950) => { await R.go('app-reading', 650); await R.jwait(); await page.evaluate((x) => window.__journeyGo(...x), a); if (ms) await sleep(ms); };
  R.fp = () => page.evaluate(() => window.__qa.fp());
  R.tab = (ids) => page.evaluate((x) => window.__qa.readTab(x), ids);
  R.click = async (sel, i = 0, ms = 800) => {
    const ok = await page.evaluate(([s, k]) => { const v = [...document.querySelectorAll(s)].filter((e) => window.__qa.V(e) && !e.disabled); if (!v[k]) return false; v[k].click(); return true; }, [sel, i]);
    if (ms) await sleep(ok ? ms : 60); return ok;
  };
  R.clickText = async (sel, re, ms = 800) => {
    const ok = await page.evaluate(([s, src]) => { const rx = new RegExp(src, 'i'); const b = [...document.querySelectorAll(s)].find((e) => window.__qa.V(e) && rx.test((e.textContent || '') + ' ' + (e.getAttribute('aria-label') || '')) && !e.disabled); if (!b) return false; b.click(); return true; }, [sel, re.source]);
    if (ms) await sleep(ok ? ms : 60); return ok;
  };
  R.count = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => window.__qa.V(e)).length, sel);
  R.next = (ms = 420) => R.click('button[aria-label="Next card"]', 0, ms);
  R.rewind = async () => { for (let n = 0; n < 60; n++) { if (!(await R.click('button[aria-label="Previous card"]', 0, 90))) break; } await sleep(300); };
  R.esc = async () => { await page.keyboard.press('Escape').catch(() => {}); await sleep(200); };
  R.closeSheets = async () => {
    for (let k = 0; k < 3; k++) {
      const n = await page.evaluate(() => [...document.querySelectorAll('[role="dialog"], .wordpop.open, .scov')].filter((e) => window.__qa.V(e)).length);
      if (!n) return;
      await R.esc();
      await page.evaluate(() => { for (const m of document.querySelectorAll('[role="dialog"], .wordpop.open, .scov')) { if (m.closest('[data-devbar]')) continue; const x = m.querySelector('[aria-label="Close"], .wp-x, .scclose') || [...m.querySelectorAll('button')].find((b) => /^(close|not now|maybe later|stay)$/i.test((b.getAttribute('aria-label') || b.textContent).trim())); if (x) x.click(); } });
      await sleep(450);
    }
  };
  R.close = () => ctx.close().catch(() => {});
  return R;
}

// ── the source, and what the tab must show for a page ───────────────
export function loadSource() {
  const P = JSON.parse(fs.readFileSync(DM + 'pages.json', 'utf8')); const V = JSON.parse(fs.readFileSync(DM + 'variables.json', 'utf8'));
  const A = JSON.parse(fs.readFileSync(DM + 'axes.json', 'utf8')); const O = JSON.parse(fs.readFileSync(DM + 'obsolete.json', 'utf8'));
  const src = { pages: P.pages, pageById: Object.fromEntries(P.pages.map((p) => [p.id, p])), vars: Object.fromEntries(V.variables.map((v) => [v.id, v])), axes: Object.fromEntries(A.axes.map((a) => [a.id, a])), axesList: A.axes, varsList: V.variables, obsolete: O.obsolete };
  return src;
}
const TIER = { free: 'Free', seeker: 'Seeker', advisor: 'Advisor' };
export function expTail(src, b) {
  const v = src.vars[b.var] || {};
  if (b.axis === 'NONE' || !b.count) return 'no axis';
  const a = src.axes[b.axis];
  let t = `${a ? a.display || a.id : b.axis} × ${b.count}`;
  if (v.to_write != null && v.to_write !== b.count) t += ` (${v.to_write} to write)`;
  if (b.per || v.per) t += ', each year sign';
  return t;
}
// The rows the tab must show for a page: every field, or its singletons (mode 'single'), or a list of field indexes.
export function expRows(src, id, { mode = 'default', only = null } = {}) {
  const p = src.pageById[id]; if (!p) return null;
  const listKind = p.kind === 'catalogue' || p.kind === 'art';
  const hasSingle = p.fields.some((f) => f.singleton);
  const cut = mode === 'default' && listKind && hasSingle;
  const rows = [];
  p.fields.forEach((f, fi) => {
    if (only && !only.includes(fi)) return;
    if (!only && cut && !f.singleton) return;
    rows.push({ key: `${id}#${fi}`, binds: f.vars.map((b) => ({ field: f.field, var: b.var, tail: expTail(src, b), type: b.type, flags: b.flags || [] })), from: `from ${TIER[f.from] || f.from}`, locked: (f.locked_for || []).length ? `locked for ${f.locked_for.map((x) => TIER[x] || x).join(', ')}` : null, singleton: !!f.singleton, all_shown: !!f.all_shown });
  });
  return rows;
}
// Compares the tab's rows of one page with the source. Returns a list of differences (empty when equal).
export function diffRows(got, exp) {
  const d = [];
  if (got.length !== exp.length) d.push(`rows ${got.length} for ${exp.length} in the source`);
  const g = Object.fromEntries(got.map((r) => [r.key, r]));
  for (const e of exp) {
    const r = g[e.key]; if (!r) { d.push(`missing ${e.key} (${e.binds[0].field})`); continue; }
    if (r.binds.length !== e.binds.length) { d.push(`${e.key}: ${r.binds.length} bindings for ${e.binds.length}`); continue; }
    e.binds.forEach((b, i) => { const x = r.binds[i]; for (const k of ['field', 'var', 'tail', 'type']) if (x[k] !== b[k]) d.push(`${e.key} binding ${i} ${k}: tab "${x[k]}" source "${b[k]}"`); if (JSON.stringify(x.flags) !== JSON.stringify(b.flags)) d.push(`${e.key} binding ${i} flags: tab ${x.flags} source ${b.flags}`); });
    for (const k of ['from', 'locked', 'singleton', 'all_shown']) if (r[k] !== e[k]) d.push(`${e.key} ${k}: tab "${r[k]}" source "${e[k]}"`);
  }
  for (const r of got) if (!exp.some((e) => e.key === r.key)) d.push(`extra ${r.key}`);
  return d;
}
