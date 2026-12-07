// ===================================================================
// ELEMENTUM · qa-words-same — the words and screens of one build against another (B26 L0, 7 December 2026)
// ===================================================================
// The proof every B26 batch gives (work/21/PLAN.md section 5): the live words and screens of a build are byte for
// byte those of main. Dev tooling, never shipped. It needs no dev hook, so it walks the live build (no VITE_DEVTOOLS)
// and the dev build (VITE_DEVTOOLS=1, DP2) the same way: as a reader does, by address and by tap.
//
// capture   serve a built dist (or use a running server) and walk it:
//   · cases: 22 invented charts (every day stem at least twice, five strengths), one with no birth hour, one
//     balanced, one born in a 丙午 year (the meetings of the year's zodiac reading), and one chart again on a day of
//     the 乙巳 year and a day of the 丁未 year (the year switch). Invented births only. The clock starts at 10:00
//     (Asia/Shanghai) on 7 December 2026 (the 丙午 year) unless the case names its own day, and Math.random is seeded,
//     so two runs of one build give the same screens.
//   · tiers: Free (signed out), Seeker and Advisor (a mocked account; no request leaves the machine).
//   · routes: every route of App.jsx FLOW (read from the source, never a copied list), and the compatibility reveal
//     reached through the friend's birth steps (SCRIPTED). The first-run routes read no chart and no tier: the
//     first case at the first tier walks them. The Codex and the friend's steps: the first case, at each tier.
//     In each route every tap target on the route's start is tried (--depth 1), each card of a reader is turned
//     with "Next card", and from a screen in a place not met before (a sub-screen, a reader, a sheet) and from the
//     last card of its reader the taps are tried again one level deeper for the cases of --deep (default: the
//     four quick cases). Every screen met is kept once (a screen met again is listed as the same screen). A tap
//     that opens another route is kept and not walked further (that route is walked from its own start). Taps
//     that leave the app, pay, sign out or delete are never made.
//   · at each screen: the visible text of the page, every aria-label, alt and title on screen, the address, the
//     reader (data-leaf), the pages of the map whose test (pages.json signal.test) the screen meets, and a
//     screenshot of the 390 x 844 frame for the cases of --shots.
//
// compare   A against B, keyed by case, tier, route and the taps that reached the screen:
//   · text: every screen must hold the same text and labels, byte for byte. A screen in one run and not the other
//     fails too.
//   · pixels: each screenshot of B against A's. With --control C (a second run of A's build, main against main),
//     a screen passes when B differs from A in no more pixels than C does (the noise of that screen). With no
//     control, a screen must be identical.
//   · --vars (variable ids of variables.json) or --pages (page ids of pages.json): the coverage of those
//     variables, their pages from variables.json and the screens of each run that meet each page's test. A page
//     no screen met is named, so a batch knows what the walk did not reach. Every screen is compared whatever the
//     list: no word may move anywhere.
//   Exit 1 on any difference.
//
// sizes     the start-up load of a dist (index.html's script, its modulepreloads, its stylesheets, and every chunk the
//           entry imports statically), the content chunks (content-*, reading-content-*), raw and gzip, and the
//           guard: the start-up load names no reading-content chunk. Exit 1 when it does.
//
//   node tools/qa-words-same.mjs capture --dist <dist> --out <dir> [--port 5280] [--cases all|quick|<id,id>]
//        [--tiers free,seeker,advisor] [--routes <id,id>] [--depth 1] [--deep quick|all|none|<id,id>]
//        [--shots quick|all|none] [--par 3] [--label x]
//   node tools/qa-words-same.mjs compare <dirA> <dirB> [--control <dirC>] [--vars <id,id>] [--pages <id,id>]
//   node tools/qa-words-same.mjs sizes <dist>
//   (--base <url> in place of --dist walks a server already running. --cases quick: four cases.)
// The usual proof of a batch, on one machine: capture main twice (A and C) and the batch once (B), for the live
// and the dev build each, then compare A B --control C. The baseline of 65e06e30 (work/23/baseline/, for B31) is a
// capture like any other: compare <baseline> <B>.
// ===================================================================
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(HERE, '..');
const ROOT = path.resolve(APP, '..');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (s) => crypto.createHash('sha1').update(s).digest('hex');

// ── arguments ──────────────────────────────────────────────────────
const [cmd, ...rest] = process.argv.slice(2);
const pos = []; const opt = {};
for (let i = 0; i < rest.length; i++) { if (rest[i].startsWith('--')) { const k = rest[i].slice(2); const v = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true; opt[k] = v; } else pos.push(rest[i]); }
const list = (v) => (typeof v === 'string' ? v.split(',').map((s) => s.trim()).filter(Boolean) : null);
const USAGE = 'usage: node tools/qa-words-same.mjs capture --dist <dist> --out <dir> [--port 5280] [--cases all|quick|<id,...>] [--tiers free,seeker,advisor] [--routes <id,...>] [--depth 1] [--deep quick|all|none|<id,...>] [--shots quick|all|none] [--par 3] [--label x]\n'
  + '       node tools/qa-words-same.mjs compare <dirA> <dirB> [--control <dirC>] [--vars <id,...>] [--pages <id,...>]\n'
  + '       node tools/qa-words-same.mjs sizes <dist>';

// ── the cases: invented births only (never the real birth the rules name) ──
const BASE_BIRTH = { hourWindow: null, hourUnknown: false, location: 'Beijing', polarity: null, notifyOn: true, notifyHour: 8, notifyMinute: 0, notifyMeridiem: 'AM' };
const DAY = '2026-12-07';
const CASES = [
  // 22 charts: every day stem at least twice, picked by a fixed walk over invented dates (work/23 PROGRESS.md)
  ['c01', { year: 1958, month: 1, day: 1, hour: 0, gender: 'female' }],   // 戊 weak
  ['c02', { year: 1965, month: 6, day: 14, hour: 7, gender: 'male' }],    // 己 strong
  ['c03', { year: 1972, month: 11, day: 27, hour: 14, gender: 'female' }], // 壬 extremely strong
  ['c04', { year: 1979, month: 4, day: 12, hour: 21, gender: 'male' }],   // 己 extremely strong
  ['c05', { year: 1986, month: 9, day: 25, hour: 4, gender: 'female' }],  // 壬 strong
  ['c06', { year: 2007, month: 12, day: 8, hour: 1, gender: 'male' }],    // 丙 extremely weak
  ['c07', { year: 1964, month: 5, day: 21, hour: 8, gender: 'female' }],  // 庚 moderate
  ['c08', { year: 1971, month: 10, day: 6, hour: 15, gender: 'male' }],   // 甲 weak
  ['c09', { year: 1978, month: 3, day: 19, hour: 22, gender: 'female' }], // 庚 extremely weak
  ['c10', { year: 1985, month: 8, day: 4, hour: 5, gender: 'male' }],     // 乙 moderate
  ['c11', { year: 1999, month: 6, day: 2, hour: 19, gender: 'male' }],    // 乙 extremely weak
  ['c12', { year: 2006, month: 11, day: 15, hour: 2, gender: 'female' }], // 戊 moderate
  ['c13', { year: 1963, month: 4, day: 28, hour: 9, gender: 'male' }],    // 辛 strong
  ['c14', { year: 1970, month: 9, day: 13, hour: 16, gender: 'female' }], // 丙 moderate
  ['c15', { year: 1977, month: 2, day: 26, hour: 23, gender: 'male' }],   // 甲 extremely strong
  ['c16', { year: 1969, month: 8, day: 20, hour: 17, gender: 'male' }],   // 丁 extremely weak
  ['c17', { year: 1983, month: 6, day: 18, hour: 7, gender: 'male' }],    // 丁 extremely strong
  ['c18', { year: 2004, month: 9, day: 1, hour: 4, gender: 'female' }],   // 癸 strong
  ['c19', { year: 1989, month: 10, day: 10, hour: 15, gender: 'male' }],  // 癸 extremely weak
  ['c20', { year: 1967, month: 6, day: 6, hour: 19, gender: 'male' }],    // 辛 weak
  ['c21', { year: 1981, month: 4, day: 4, hour: 9, gender: 'male' }],     // 壬 moderate
  ['c22', { year: 1988, month: 9, day: 17, hour: 16, gender: 'female' }], // 乙 weak
  ['nohour', { year: 1968, month: 12, day: 25, hour: null, hourUnknown: true, gender: 'female' }],
  ['balanced', { year: 1995, month: 5, day: 13, hour: 16, gender: 'male' }],
  ['meet', { year: 1966, month: 6, day: 15, hour: 10, gender: 'female' }],
  ['y乙巳', { year: 1985, month: 8, day: 4, hour: 5, gender: 'male' }, '2025-06-16'],
  ['y丁未', { year: 1985, month: 8, day: 4, hour: 5, gender: 'male' }, '2027-06-16'],
].map(([id, birth, day = DAY]) => ({ id, birth: { ...BASE_BIRTH, ...birth }, day }));
const QUICK = ['c08', 'c13', 'nohour', 'y丁未'];
const TIERS = ['free', 'seeker', 'advisor'];

// ── the routes: App.jsx FLOW ──
const APP_SRC = fs.readFileSync(path.join(APP, 'src', 'App.jsx'), 'utf8');
const FLOW_ROUTES = [...((APP_SRC.match(/const FLOW = \[([\s\S]*?)\n\]/) || [])[1] || '').replace(/\/\/[^\n]*/g, '').matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
const ONE_CASE = new Set(['app-codex', 'compat-friends']);
// A start that is no route of its own: a reader's friend, entered through the friend's birth steps with their
// defaults (the year 2000 wheel as it opens), then the compatibility reveal walked as a route.
const SCRIPTED = { 'compat-reveal': { route: 'compat-friends', prelude: ['text:^Continue', 'text:^Continue', 'text:^Continue', 'text:^Continue', 'text:^Continue', 'text:^See the reading'], home: 'app-compat' } };
const FLOW = [...FLOW_ROUTES, ...Object.keys(SCRIPTED)];
const FIRST_RUN = new Set(['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a', 'loading']);

// ── the map: pages and the variables on them ──
const DATAMAP = path.join(ROOT, 'Reading', 'Database', 'datamap');
const PAGES = JSON.parse(fs.readFileSync(path.join(DATAMAP, 'pages.json'), 'utf8')).pages;
const VARS = JSON.parse(fs.readFileSync(path.join(DATAMAP, 'variables.json'), 'utf8')).variables;
const TESTS = PAGES.map((p) => [p.id, p.signal?.test || null]).filter(([, t]) => t && Object.keys(t).length);

// ── a static server for a dist (one index.html, routes in the hash) ──
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.txt': 'text/plain' };
function serve(dir, port) {
  const base = path.resolve(dir);
  return new Promise((ok, no) => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
      const f = path.join(base, p);
      if (!f.startsWith(base) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
      // the hashed assets are kept by the browser between loads (each path of taps loads the page again)
      const cache = /\/assets\//.test(p) ? 'public, max-age=86400, immutable' : 'no-cache';
      r.writeHead(200, { 'Content-Type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream', 'Cache-Control': cache }); fs.createReadStream(f).pipe(r);
    });
    s.on('error', no); s.listen(port, '127.0.0.1', () => ok(s));
  });
}

// ── in the page ─────────────────────────────────────────────────────
// Seen as a reader sees it: rendered, not in a screen that is not the active one, not a probe the readers measure with.
const PAGE_LIB = () => {
  const off = '.jscreen:not(.active), [data-lf-off], .fit-probe, [data-devbar]';
  const V = (e) => { if (!e || e.closest(off)) return false; const r = e.getBoundingClientRect(); return r.width > 0.5 && r.height > 0.5 && (!e.checkVisibility || e.checkVisibility({ opacityProperty: false, visibilityProperty: true })); };
  const T = (e) => (e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : '');
  const route = () => window.location.hash.replace(/^#\/?/, '');
  const leaf = () => { const l = [...document.querySelectorAll('.lf[data-leaf]')].find(V); return l ? l.dataset.leaf : null; };
  const screen = () => window.__journeyScreen || document.querySelector('.jscreen.active')?.dataset.screen || null;
  const vis = (sel) => { try { return [...document.querySelectorAll(sel)].some(V); } catch { return false; } };
  const textIs = (t) => { if (!t) return true; try { const r = new RegExp(t.re, 'i'); return [...document.querySelectorAll(t.sel)].some((e) => V(e) && r.test(T(e))); } catch { return false; } };
  const guide = () => { const g = [...document.querySelectorAll('.alp-guide')].find(V); return g ? T(g.querySelector('.on') || g.querySelector('b') || g) : null; };
  const tab = () => [...document.querySelectorAll('.dpp-tab.on')].filter(V).map(T).join(' ');
  // the pages of the map whose test this screen meets (pages.json signal.test)
  const meets = (t) => {
    if (t.hash != null && route() !== t.hash) return false;
    if (t.screen != null && screen() !== t.screen) return false;
    if (t.reader != null) { const l = leaf(); if (!l || !new RegExp(t.reader).test(l)) return false; }
    if (t.visible != null && !vis(t.visible)) return false;
    if ((t.absent || []).some(vis)) return false;
    if (t.text != null && !textIs(t.text)) return false;
    if ((t.no_text || []).some(textIs)) return false;
    if (t.guide != null) { const g = guide(); if (g == null || !new RegExp(t.guide, 'i').test(g)) return false; }
    if (t.no_guide && guide() != null) return false;
    if (t.tab != null && !new RegExp(t.tab, 'i').test(tab())) return false;
    if (t.no_tab != null && new RegExp(t.no_tab, 'i').test(tab())) return false;
    return true;
  };
  // the words on screen: the page's text and every label a reader's screen reader hears
  const words = () => {
    // what is off screen (a screen that is not the active one, a probe, the dev bar) is set aside for the reading
    // and put back in the same task, so nothing on the page sees it
    const hide = [...document.querySelectorAll(off)].filter((e) => !e.parentElement?.closest(off));
    const was = hide.map((e) => e.style.getPropertyValue('display'));
    const pri = hide.map((e) => e.style.getPropertyPriority('display'));
    for (const e of hide) e.style.setProperty('display', 'none', 'important');
    const text = document.body.innerText;
    hide.forEach((e, i) => { if (was[i]) e.style.setProperty('display', was[i], pri[i]); else e.style.removeProperty('display'); });
    const labels = [];
    for (const e of document.querySelectorAll('[aria-label], img[alt], [title]')) {
      if (e.closest(off) || !e.getClientRects().length) continue;
      for (const a of ['aria-label', 'alt', 'title']) { const v = e.getAttribute(a); if (v) labels.push(`${a}=${v}`); }
    }
    return { text, labels: labels.join('\n') };
  };
  // the tap targets on screen, each named by what a reader reads on it, and its turn among targets of that name
  const NEVER = /sign ?out|log ?out|delete|erase|reset|remove|forget|restore purchase|manage subscription|cancel (my|your|subscription)|checkout|\$|¥|€|£|pay |buy |purchase|send|share link|copy link|download|save image|install|email|mailto|edit birth|change birth|new reading|start over/i;
  const targets = () => {
    const out = []; const n = new Map();
    const all = document.querySelectorAll('button, [role="button"], a[href], [onclick], summary, label, [tabindex="0"], div, span, li, section, figure, img, svg');
    for (const e of all) {
      if (!V(e) || e.closest('nav.tabbar, [data-devbar]')) continue;
      const tag = e.tagName.toLowerCase();
      const clicky = ['button', 'a', 'summary'].includes(tag) || e.getAttribute('role') === 'button' || e.hasAttribute('onclick') || (getComputedStyle(e).cursor === 'pointer' && !(e.parentElement && getComputedStyle(e.parentElement).cursor === 'pointer'));
      if (!clicky || e.disabled || e.getAttribute('aria-disabled') === 'true') continue;
      if (e.closest('button, a[href], [role="button"]') !== e && e.closest('button, a[href], [role="button"]')) continue;   // a part of a button is the button
      const href = e.getAttribute('href'); if (href && !/^#/.test(href)) continue;
      const name = (e.getAttribute('aria-label') || T(e) || e.getAttribute('alt') || e.getAttribute('title') || e.className?.baseVal || e.className || tag).toString().slice(0, 60);
      if (/^(next|previous) card$/i.test(name) || NEVER.test(name)) continue;
      const k = `${tag}:${name}`; const i = n.get(k) || 0; n.set(k, i + 1);
      out.push(`${k}#${i}`);
    }
    return out;
  };
  const find = (key) => {
    const m = /^([a-z0-9]+):(.*)#(\d+)$/s.exec(key); if (!m) return null;
    const hit = targets(); const idx = hit.indexOf(key); if (idx < 0) return null;
    // walk again to the element itself (targets() names them in document order)
    const all = document.querySelectorAll('button, [role="button"], a[href], [onclick], summary, label, [tabindex="0"], div, span, li, section, figure, img, svg');
    let j = 0;
    for (const e of all) {
      if (!V(e) || e.closest('nav.tabbar, [data-devbar]')) continue;
      const tag = e.tagName.toLowerCase();
      const clicky = ['button', 'a', 'summary'].includes(tag) || e.getAttribute('role') === 'button' || e.hasAttribute('onclick') || (getComputedStyle(e).cursor === 'pointer' && !(e.parentElement && getComputedStyle(e.parentElement).cursor === 'pointer'));
      if (!clicky || e.disabled || e.getAttribute('aria-disabled') === 'true') continue;
      if (e.closest('button, a[href], [role="button"]') !== e && e.closest('button, a[href], [role="button"]')) continue;
      const href = e.getAttribute('href'); if (href && !/^#/.test(href)) continue;
      const name = (e.getAttribute('aria-label') || T(e) || e.getAttribute('alt') || e.getAttribute('title') || e.className?.baseVal || e.className || tag).toString().slice(0, 60);
      if (/^(next|previous) card$/i.test(name) || NEVER.test(name)) continue;
      if (j === idx) return e; j++;
    }
    return null;
  };
  // a DOM click, with no scroll: a scroll moves the wheel pickers of the first run, and the screen is read where it stands
  const tap = (key) => { const e = find(key); if (!e) return false; e.click(); return true; };
  const tapText = (re) => { const r = new RegExp(re, 'i'); const e = [...document.querySelectorAll('button, [role="button"]')].find((x) => V(x) && !x.disabled && r.test(T(x))); if (!e) return false; e.click(); return true; };
  const sheet = () => { const d = [...document.querySelectorAll('[role="dialog"], .mg-sheetwrap.wm-on, .wordpop.open, [data-phase]')].filter(V).map((e) => e.getAttribute('aria-label') || e.dataset.phase || e.className.split(' ')[0]); return d.join('+') || null; };
  const next = () => { const b = [...document.querySelectorAll('button[aria-label="Next card"]')].filter((x) => V(x) && !x.disabled); const e = b[b.length - 1]; if (!e) return false; e.click(); return true; };
  const hasNext = () => [...document.querySelectorAll('button[aria-label="Next card"]')].some((x) => V(x) && !x.disabled);
  window.__qws = { words, targets, tap, tapText, next, hasNext, route, leaf, screen, sheet, meets };
  // the last time anything on the page changed (settle waits for a quiet page)
  window.__qwsChanged = performance.now();
  // (the dev bar of the dev build keeps changing on its own: its changes are not the page's)
  const watch = () => new MutationObserver((list) => { if (list.some((m) => !(m.target.closest ? m.target : m.target.parentElement)?.closest?.('[data-devbar]'))) window.__qwsChanged = performance.now(); }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true });
  if (document.documentElement) watch(); else document.addEventListener('readystatechange', watch, { once: true });
  // the dev bar of the dev build is no part of the app a reader sees: kept off the screenshots
  document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '[data-devbar]{display:none!important}'; document.head.appendChild(st); });
};

// ── capture ────────────────────────────────────────────────────────
async function capture() {
  if (!opt.out || (!opt.dist && !opt.base)) { console.log(USAGE); process.exit(2); }
  const { launchBrowser } = await import('./lib/launchBrowser.mjs');
  const out = path.resolve(opt.out); fs.mkdirSync(path.join(out, 'shots'), { recursive: true });
  const port = Number(opt.port) || 5280;
  const server = opt.dist ? await serve(opt.dist, port) : null;
  const base = opt.base || `http://127.0.0.1:${port}/`;
  const cases = opt.cases === 'quick' ? CASES.filter((c) => QUICK.includes(c.id)) : list(opt.cases) && opt.cases !== 'all' ? CASES.filter((c) => list(opt.cases).includes(c.id)) : CASES;
  const tiers = list(opt.tiers) || TIERS;
  const routes = list(opt.routes) || FLOW;
  const base_depth = opt.depth != null ? Number(opt.depth) : 1; const depth = base_depth;
  // the cases walked one tap deeper (--deep quick|all|none|<ids>): into the readers and sheets of a sub-screen
  const deep = new Set(opt.deep === 'all' ? cases.map((c) => c.id) : opt.deep === 'none' ? [] : opt.deep && opt.deep !== 'quick' ? list(opt.deep) : QUICK);
  const shotCases = opt.shots === 'none' ? new Set() : opt.shots === 'all' ? new Set(cases.map((c) => c.id)) : new Set(QUICK);
  const par = Number(opt.par) || 3;
  const maxStates = Number(opt['max-states']) || 120;
  const browser = await launchBrowser({ args: ['--no-sandbox', '--font-render-hinting=none', '--disable-lcd-text'] });
  const screens = {}; const log = []; const t0 = Date.now();
  const say = (s) => { log.push(s); if (opt.verbose) console.log(s); };

  async function context(c, tier) {
    const signedIn = tier !== 'free';
    const UID = '00000000-0000-4000-8000-0000000000b6';
    const user = { id: UID, aud: 'authenticated', role: 'authenticated', email: 'reader@example.test', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' };
    const seed = {
      'elm.dev.device': 'off',
      elementum_birthdata_v1: JSON.stringify(c.birth),
      ...(signedIn ? {
        'sb-nbactbfxqslzehzbgetp-auth-token': JSON.stringify({ access_token: 'qws.token', refresh_token: 'r', token_type: 'bearer', expires_in: 360000000, expires_at: 1988150400, user }),
        elementum_tiercache_v1: JSON.stringify({ userId: UID, tier, hasFounding: false, hasSelfReport: false }),
      } : {}),
    };
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block', timezoneId: 'Asia/Shanghai', locale: 'en-US' });
    await ctx.addInitScript(([s, day]) => {
      // every load starts from the same storage, so each path of taps is walked from the same state
      try { localStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); } catch { /* storage off */ }
      // the clock: 10:00 in Shanghai on the case's day, running from there
      const RD = Date; const off = new RD(`${day}T10:00:00+08:00`).getTime() - RD.now();
      class FD extends RD { constructor(...a) { if (a.length) super(...a); else super(RD.now() + off); } static now() { return RD.now() + off; } }
      window.Date = FD;
      // Math.random, seeded: the same draws in every run of one build
      let x = 0x9e3779b9; Math.random = () => { x |= 0; x = (x + 0x6d2b79f5) | 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }, [seed, c.day]);
    await ctx.addInitScript(PAGE_LIB);
    await ctx.route((u) => !/^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(String(u)), async (route) => {
      const url = route.request().url();
      if (/supabase\.co\/rest\/v1\/entitlements/.test(url)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(signedIn ? [{ user_id: UID, tier, has_founding: false, has_self_report: false }] : []) });
      if (/supabase\.co\/auth\/v1\/user/.test(url)) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(user) });
      if (/supabase\.co/.test(url)) return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
      if (/fonts\.(googleapis|gstatic)\.com/.test(url)) return route.continue().catch(() => {});
      return route.abort();
    });
    return ctx;
  }

  // wait for the screen to hold still: nothing on the page changed for 350 ms (a MutationObserver of PAGE_LIB),
  // no animation running, every picture in
  let timeouts = 0; const tmo = new WeakMap(); const inflight = new WeakMap();
  // the requests of a page to the app's own server not yet answered
  const track = (page) => { inflight.set(page, 0); const mine = (r) => /^https?:\/\/(127\.0\.0\.1|localhost)[:/]/.test(r.url()); page.on('request', (r) => { if (mine(r)) inflight.set(page, inflight.get(page) + 1); }); for (const ev of ['requestfinished', 'requestfailed']) page.on(ev, (r) => { if (mine(r)) inflight.set(page, Math.max(0, inflight.get(page) - 1)); }); };
  async function settle(page) {
    const end = Date.now() + 9000; let still = false;
    await sleep(90);
    while (Date.now() < end) {
      const st = await page.evaluate(() => {
        const busy = document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getComputedTiming?.().iterations !== Infinity).length
          + [...document.images].filter((i) => i.getClientRects().length && !i.complete).length;
        return { quiet: performance.now() - (window.__qwsChanged || 0), busy, ready: !!window.__qws && !!document.body };
      }).catch(() => null);
      // a lazy screen still on its way (its chunk in flight, the Suspense fallback on screen) is not still
      if (st && st.ready && !st.busy && st.quiet >= 350 && !(inflight.get(page) > 0)) { still = true; break; }
      await sleep(st && !st.busy ? Math.max(40, 360 - st.quiet) : 90);
    }
    if (!still) { timeouts++; tmo.set(page, (tmo.get(page) || 0) + 1); }
    await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  }

  async function record(P, key, meta) {
    const w = await P.page.evaluate(() => window.__qws.words());
    const at = await P.page.evaluate((tests) => ({ route: window.__qws.route(), leaf: window.__qws.leaf(), screen: window.__qws.screen(), sheet: window.__qws.sheet(), pages: tests.filter(([, t]) => { try { return window.__qws.meets(t); } catch { return false; } }).map(([id]) => id) }), TESTS);
    const sig = sha(`${at.route}\u0000${at.screen}\u0000${at.leaf}\u0000${w.text}\u0000${w.labels}`);
    const rec = { ...meta, ...at, text: w.text, labels: w.labels, sig };
    if (P.shots) {
      await sleep(120);
      const buf = await P.page.screenshot({ animations: 'disabled', caret: 'hide' });
      const f = `${sha(key)}.png`; fs.writeFileSync(path.join(out, 'shots', f), buf); rec.shot = f;
    }
    screens[key] = rec;
    return rec;
  }

  // a route, or a scripted start (SCRIPTED): a new document every time (a goto that changes only the hash would keep the
  // screen as it was), then the start's own taps
  async function open(P, root) {
    const sc = SCRIPTED[root];
    await P.page.goto('about:blank').catch(() => {}); inflight.set(P.page, 0);
    await P.page.goto(`${base}#/${sc ? sc.route : root}`, { waitUntil: 'load' }).catch(() => {});
    await P.page.waitForFunction(() => !!window.__qws, null, { timeout: 15000 }).catch(() => {});
    await settle(P.page);
    for (const s of sc?.prelude || []) if (!(await step(P, s))) return false;
    return true;
  }
  // one tap: 'next' (the reader's next card), 'text:<re>' (the first button whose words match), or a target of targets()
  async function step(P, s) {
    let ok = false;
    // a screen still arriving may not show the target yet: look again, three times
    for (let t = 0; t < 4 && !ok; t++) {
      if (t) { await sleep(700); await settle(P.page); }
      ok = await P.page.evaluate((k) => (k === 'next' ? window.__qws.next() : k.startsWith('text:') ? window.__qws.tapText(k.slice(5)) : window.__qws.tap(k)), s).catch(() => false);
    }
    if (ok) await settle(P.page);
    return ok;
  }
  // replay the taps of a path from the start; false when a tap is no longer there
  async function replay(P, root, steps) {
    if (!(await open(P, root))) return false;
    for (const s of steps) if (!(await step(P, s))) return false;
    return true;
  }

  // One route of one case and tier. `seen` (screens) and `places` (where a screen stands: its route, journey screen,
  // reader and sheet) are shared by the routes of the case and tier, walked one after the other in the order of FLOW,
  // so a screen met again from another route is kept once, the same way in every run.
  // Taps are tried from the start of the route, and again (to --depth) from a screen that stands in a place not met
  // before (a sub-screen, a reader, a sheet) and from the last card of a reader opened there (its doors).
  async function walkRoute(P, c, tier, root, seen, places, errs) {
    const { page } = P;
    const depth = deep.has(c.id) ? base_depth + 1 : base_depth;
    const home = SCRIPTED[root]?.home || root;
    const pre = `${c.id}|${tier}|${root}`;
    const queue = [[]]; let n = 0;
    try {
      while (queue.length && n < maxStates) {
        const steps = queue.shift();
        if (!(await replay(P, root, steps))) { say(`${pre}: could not replay ${steps.join(' > ') || 'the start'}`); continue; }
        // the screen, then each card the reader turns to from it
        let chain = steps; let opened = false;
        for (let k = 0; k < 60 && n < maxStates; k++) {
          const key = `${pre}|${chain.join(' > ')}`;
          const d = chain.filter((x) => x !== 'next').length;
          const rec = await record(P, key, { case: c.id, tier, root, steps: chain, depth: d });
          n++;
          const left = rec.route.split('?')[0] !== home && chain.length > 0;
          const place = `${rec.route}|${rec.screen}|${rec.leaf}|${rec.sheet}`;
          if (seen.has(rec.sig) && chain.length > 0) { rec.same_as = seen.get(rec.sig); delete rec.text; delete rec.labels; break; }
          if (left) { rec.left_route = true; break; }
          if (!seen.has(rec.sig)) seen.set(rec.sig, key);
          const fresh = !places.has(place); places.add(place);
          const more = await page.evaluate(() => window.__qws.hasNext());
          if (k === 0) opened = d === 0 || fresh;
          if (d < depth && (k === 0 ? opened : opened && !more)) for (const t of await page.evaluate(() => window.__qws.targets())) queue.push([...chain, t]);
          if (!more) break;
          await page.evaluate(() => window.__qws.next()); await settle(page);
          chain = [...chain, 'next'];
        }
      }
    } catch (e) { say(`${pre}: stopped: ${String(e).slice(0, 200)}`); }
    if (queue.length) say(`${pre}: ${queue.length} taps not tried (the cap of ${maxStates} screens)`);
    if (errs.length) { say(`${pre}: page errors: ${[...new Set(errs)].join(' | ')}`); errs.length = 0; }
    return n;
  }

  // one job per case and tier. The first-run routes read no chart and no tier: the first case at the first tier walks
  // them. The Codex and the friend's birth steps read no chart: the first case walks them at each tier.
  const jobs = [];
  cases.forEach((c, ci) => tiers.forEach((tier, ti) => jobs.push([c, tier, routes.filter((r) => (FIRST_RUN.has(r) ? ci === 0 && ti === 0 : ONE_CASE.has(r) ? ci === 0 : true))])));
  // Each case and tier is kept in jobs/ as soon as it is walked, so a run that stops (a restart of the machine) goes on
  // where it stopped when the same command runs again: a job already in jobs/ is read back, not walked again.
  const JOBS = path.join(out, 'jobs'); fs.mkdirSync(JOBS, { recursive: true });
  const jobFile = (c, tier) => path.join(JOBS, `${c.id}__${tier}.json`);
  let done = 0; let total = 0; let resumed = 0;
  for (let i = jobs.length - 1; i >= 0; i--) {
    const [c, tier] = jobs[i]; const f = jobFile(c, tier);
    if (!fs.existsSync(f)) continue;
    const j = JSON.parse(fs.readFileSync(f, 'utf8')); Object.assign(screens, j.screens); log.push(...j.log); timeouts += j.timeouts || 0;
    jobs.splice(i, 1); resumed++; done++; total += Object.keys(j.screens).length;
  }
  if (resumed) console.log(`  ${resumed} cases and tiers read back from ${JOBS}`);
  await Promise.all(Array.from({ length: par }, async () => {
    while (jobs.length) {
      const [c, tier, rs] = jobs.shift();
      const logAt = log.length;
      const ctx = await context(c, tier); const page = await ctx.newPage(); track(page);
      const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
      const P = { ctx, page, shots: shotCases.has(c.id) };
      const seen = new Map();   // sig -> key
      const places = new Set();
      for (const r of rs) total += await walkRoute(P, c, tier, r, seen, places, errs);
      const own = `${c.id}|${tier}|`;
      fs.writeFileSync(jobFile(c, tier), JSON.stringify({ screens: Object.fromEntries(Object.entries(screens).filter(([k]) => k.startsWith(own))), log: log.slice(logAt).filter((l) => l.startsWith(own)), timeouts: tmo.get(page) || 0 }));
      await ctx.close(); done++;
      console.log(`  ${c.id} ${tier}: ${done} of ${cases.length * tiers.length} walked, ${total} screens, ${Math.round((Date.now() - t0) / 1000)} s`);
    }
  }));
  await browser.close(); if (server) server.close();
  if (timeouts) say(`${timeouts} waits for a still screen ran out at 9 s (the screen kept changing): their screens are read as they stood`);
  const meta = { tool: 'tools/qa-words-same.mjs', label: opt.label || null, dist: opt.dist ? path.resolve(opt.dist) : null, base, cases: cases.map((c) => c.id), tiers, routes, depth, deep: [...deep], shots: [...shotCases], max_states: maxStates, resumed, screens: Object.keys(screens).length, seconds: Math.round((Date.now() - t0) / 1000), taken: new Date().toISOString() };
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify(meta, null, 1) + '\n');
  fs.writeFileSync(path.join(out, 'screens.json'), JSON.stringify(Object.fromEntries(Object.keys(screens).sort().map((k) => [k, screens[k]])), null, 0) + '\n');
  fs.writeFileSync(path.join(out, 'log.txt'), log.join('\n') + '\n');
  console.log(`captured ${meta.screens} screens of ${cases.length} cases x ${tiers.length} tiers in ${meta.seconds} s (${log.length} notes in log.txt) -> ${out}`);
}

// ── compare ────────────────────────────────────────────────────────
async function compare() {
  const [a, b] = pos; if (!a || !b) { console.log(USAGE); process.exit(2); }
  // screens.json, or screens.json.gz (a kept baseline is stored compressed)
  const load = (d) => { const f = path.join(d, 'screens.json'); return JSON.parse(fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : zlib.gunzipSync(fs.readFileSync(`${f}.gz`)).toString('utf8')); };
  const A = load(a); const B = load(b); const C = opt.control ? load(opt.control) : null;
  const FULL = new Map([[A, { ...A }], [B, { ...B }], ...(C ? [[C, { ...C }]] : [])]);   // a screen met again points at its first meeting, kept whole
  // runs of another scope (cases, tiers, routes, depth) do not meet the same screens: say so first
  const metaOf = (d) => { try { return JSON.parse(fs.readFileSync(path.join(d, 'meta.json'), 'utf8')); } catch { return {}; } };
  const scope = (m) => JSON.stringify([m.cases, m.tiers, m.routes, m.depth, m.deep, m.max_states]);
  for (const [n, d] of [['B', b], ['control', opt.control]]) if (d && scope(metaOf(d)) !== scope(metaOf(a))) console.log(`⚠ ${n} was walked with another scope than A (cases, tiers, routes, depth, deep or the cap)`);
  // Only the cases, tiers and routes both runs walked are held against each other (a quick run against the full
  // baseline compares the quick cases). A case keeps its own screens whatever other cases a run walks.
  const ma = metaOf(a); const mb = metaOf(b);
  const both2 = (x, y) => (x && y ? new Set(x.filter((v) => y.includes(v))) : null);
  const inCases = both2(ma.cases, mb.cases); const inTiers = both2(ma.tiers, mb.tiers); const inRoutes = both2(ma.routes, mb.routes);
  // the first-run routes, the Codex and the friend's steps are walked by a run's first case only: when the two runs
  // start from another case, those routes are not held against each other
  const sameFirst = (ma.cases || [])[0] === (mb.cases || [])[0];
  if (!sameFirst) console.log(`  the runs start from other cases (${(ma.cases || [])[0]}, ${(mb.cases || [])[0]}): the first-run routes, the Codex and the friend's steps are left out`);
  const inScope = (k) => { const [c, t, r] = k.split('|'); return (!inCases || inCases.has(c)) && (!inTiers || inTiers.has(t)) && (!inRoutes || inRoutes.has(r)) && (sameFirst || !(FIRST_RUN.has(r) || ONE_CASE.has(r))); };
  for (const S of [A, B, C]) if (S) for (const k of Object.keys(S)) if (!inScope(k)) delete S[k];
  if (inCases && (inCases.size < (ma.cases || []).length || inCases.size < (mb.cases || []).length)) console.log(`  held against each other: the ${inCases.size} cases both runs walked (${[...inCases].join(', ')})`);
  // the words of a screen met again are those of its first meeting
  const words = (S, k) => { const r = S[k]; const f = r.same_as ? FULL.get(S)[r.same_as] : r; return f ? `${f.text}\u0000${f.labels}` : null; };
  const keys = [...new Set([...Object.keys(A), ...Object.keys(B)])].sort();
  // With a control (a second run of A's build): a screen that differs, or is met in one run only, the same way
  // between A and the control is the walk's own noise, named apart and not counted as a difference.
  const noisy = (k) => Boolean(C) && (!(k in C) || !(k in A) || words(A, k) !== words(C, k));
  const onlyA0 = keys.filter((k) => !(k in B)); const onlyB0 = keys.filter((k) => !(k in A));
  const onlyA = onlyA0.filter((k) => !noisy(k)); const onlyB = onlyB0.filter((k) => !(C && k in C));
  const both = keys.filter((k) => k in A && k in B);
  const textDiff0 = both.filter((k) => words(A, k) !== words(B, k));
  const textDiff = textDiff0.filter((k) => !noisy(k));
  const ctlText = C ? both.filter((k) => k in C && words(A, k) !== words(C, k)) : [];
  let sharp = null; try { sharp = (await import('sharp')).default; } catch { /* no pixel compare */ }
  const px = async (da, fa, db, fb) => {
    const x = await sharp(path.join(da, 'shots', fa)).raw().toBuffer({ resolveWithObject: true });
    const y = await sharp(path.join(db, 'shots', fb)).raw().toBuffer({ resolveWithObject: true });
    if (x.info.width !== y.info.width || x.info.height !== y.info.height) return Infinity;
    let n = 0; const ch = x.info.channels;
    for (let i = 0; i < x.data.length; i += ch) { if (Math.abs(x.data[i] - y.data[i]) > 16 || Math.abs(x.data[i + 1] - y.data[i + 1]) > 16 || Math.abs(x.data[i + 2] - y.data[i + 2]) > 16) n++; }
    return n;
  };
  const same = (da, fa, db, fb) => fs.readFileSync(path.join(da, 'shots', fa)).equals(fs.readFileSync(path.join(db, 'shots', fb)));
  const pix = { compared: 0, identical: 0, within: 0, over: [] };
  if (sharp) {
    for (const k of both) {
      const sa = A[k].shot; const sb = B[k].shot; if (!sa || !sb) continue;
      if (!fs.existsSync(path.join(a, 'shots', sa)) || !fs.existsSync(path.join(b, 'shots', sb))) { pix.missing = (pix.missing || 0) + 1; continue; }
      pix.compared++;
      if (same(a, sa, b, sb)) { pix.identical++; continue; }
      const d = await px(a, sa, b, sb);
      const noise = C && C[k]?.shot && fs.existsSync(path.join(opt.control, 'shots', C[k].shot)) ? (same(a, sa, opt.control, C[k].shot) ? 0 : await px(a, sa, opt.control, C[k].shot)) : 0;
      if (d <= noise) pix.within++; else pix.over.push(`${k}: ${d} pixels differ, control ${noise}`);
    }
  }
  const lines = [];
  lines.push(`A ${a} (${Object.keys(A).length} screens)`);
  lines.push(`B ${b} (${Object.keys(B).length} screens)`);
  if (C) lines.push(`control ${opt.control} (${Object.keys(C).length} screens): text differs from A on ${ctlText.length}`);
  lines.push(`text: ${both.length} screens in both, ${both.length - textDiff0.length} the same byte for byte, ${textDiff0.length} differ; ${onlyA0.length} only in A, ${onlyB0.length} only in B`);
  if (C) lines.push(`  of those, the walk's own noise (the same in the control): ${textDiff0.length - textDiff.length} that differ, ${onlyA0.length - onlyA.length} only in A, ${onlyB0.length - onlyB.length} only in B. Left as differences: ${textDiff.length}, ${onlyA.length}, ${onlyB.length}`);
  lines.push(`pixels: ${pix.compared} screenshots compared, ${pix.identical} identical, ${pix.within} within the control's noise, ${pix.over.length} over it${pix.missing ? `, ${pix.missing} with a file missing` : ''}${sharp ? '' : ' (sharp is missing: no pixel compare)'}`);
  const show = (title, l, f = (k) => `    ${k}`) => { if (!l.length) return; lines.push(`  ${title}:`); for (const k of l.slice(0, 30)) lines.push(f(k)); if (l.length > 30) lines.push(`    and ${l.length - 30} more`); };
  show('text differs', textDiff, (k) => {
    const x = words(A, k) || ''; const y = words(B, k) || ''; let i = 0; while (i < x.length && x[i] === y[i]) i++;
    return `    ${k}: A ${JSON.stringify(x.slice(Math.max(0, i - 40), i + 40))} B ${JSON.stringify(y.slice(Math.max(0, i - 40), i + 40))}`;
  });
  show('only in A', onlyA); show('only in B', onlyB); show('pixels over the control', pix.over, (s) => `    ${s}`);
  // coverage of a batch's variables
  const want = new Set(list(opt.pages) || []);
  if (opt.vars) for (const id of list(opt.vars)) { const v = VARS.find((x) => x.id === id); if (!v) lines.push(`  no variable ${id} in variables.json`); for (const p of v?.pages || []) want.add(p); }
  if (want.size) {
    const met = (S) => { const m = new Map(); for (const [k, r] of Object.entries(S)) for (const p of r.pages || []) if (want.has(p)) m.set(p, (m.get(p) || 0) + 1); return m; };
    const ma = met(A); const mb = met(B);
    lines.push(`coverage: ${want.size} pages draw the variables asked; A met ${ma.size}, B met ${mb.size}`);
    for (const p of [...want].sort()) lines.push(`    ${p}: A ${ma.get(p) || 0} screens, B ${mb.get(p) || 0}`);
  }
  const fail = textDiff.length + onlyA.length + onlyB.length + pix.over.length;
  lines.push(fail ? `✗ ${fail} differences` : '✓ the same words and the same screens');
  console.log(lines.join('\n'));
  process.exit(fail ? 1 : 0);
}

// ── sizes ──────────────────────────────────────────────────────────
function sizes() {
  const dist = pos[0]; if (!dist) { console.log(USAGE); process.exit(2); }
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/<(?:script[^>]*\ssrc|link[^>]*rel="(?:modulepreload|stylesheet)"[^>]*\shref)="\/?([^"]+\.(?:js|css))"/g)].map((m) => m[1]);
  const eager = new Set();
  const walk = (f) => {
    if (eager.has(f) || !fs.existsSync(path.join(dist, f))) return; eager.add(f);
    if (!f.endsWith('.js')) return;
    const src = fs.readFileSync(path.join(dist, f), 'utf8');
    // static imports only: import{..}from"./x.js" and import"./x.js" (a dynamic import("./x.js") is not followed)
    for (const m of src.matchAll(/(?:\bfrom\s*|\bimport\s*)["'](\.\/[^"']+\.js)["']/g)) walk(path.posix.join(path.posix.dirname(f), m[1]));
  };
  for (const r of refs) walk(r);
  const kb = (n) => `${(n / 1024).toFixed(2)} KB`;
  const sz = (f) => { const buf = fs.readFileSync(path.join(dist, f)); return [buf.length, zlib.gzipSync(buf, { level: 9 }).length]; };
  let raw = 0; let gz = 0; for (const f of eager) { const [r, g] = sz(f); raw += r; gz += g; }
  console.log(`start-up load (index.html, its scripts, modulepreloads, stylesheets and their static imports): ${eager.size} files, ${kb(raw)} raw, ${kb(gz)} gzip`);
  for (const f of [...eager].sort()) { const [r, g] = sz(f); console.log(`    ${f} ${kb(r)} (${kb(g)} gzip)`); }
  const assets = fs.readdirSync(path.join(dist, 'assets'));
  for (const f of assets.filter((x) => /^(content|reading-content)-.*\.js$/.test(x)).sort()) { const [r, g] = sz(`assets/${f}`); console.log(`content chunk ${f}: ${kb(r)} raw, ${kb(g)} gzip`); }
  const bad = [...eager].filter((f) => /reading-content/.test(f));
  if (bad.length) { console.log(`✗ the start-up load names a reading-content chunk: ${bad.join(', ')}`); process.exit(1); }
  console.log('✓ the start-up load names no reading-content chunk');
}

if (cmd === 'capture') await capture();
else if (cmd === 'compare') await compare();
else if (cmd === 'sizes') sizes();
else { console.log(USAGE); process.exit(2); }
