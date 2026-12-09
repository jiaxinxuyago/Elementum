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
//   · routes: every route of App.jsx FLOW (read from the source, never a copied list), and three starts that are no
//     route of their own (SCRIPTED): the compatibility reveal reached through the friend's birth steps (the live
//     steps and the dev steps), the Day Master change note (seeded as the app's own store seeds it), and the
//     Welcome to Seeker screen (a dev hook: the live build has no way to it, and every summary says so). The
//     first-run routes read no chart and no tier: the first case at the first tier walks them. The Codex and the
//     friend's steps: the first case, at each tier.
//     In each route every tap target on the route's start is tried (--depth 1), each card of a reader is turned
//     with "Next card", and from a screen in a place not met before (a sub-screen, a reader, a sheet) and from the
//     last card of its reader the taps are tried again one level deeper for the cases of --deep (default: the
//     four quick cases), to the cap of --max-states screens a route (120). The taps the cap left untried are
//     counted for each route and printed. Every screen met is kept once (a screen met again is listed as the same
//     screen). A tap that opens another route is kept and not walked further (that route is walked from its own
//     start). Taps that leave the app, pay, sign out, delete, or share or save an image are never made: each such
//     label is logged once a route and listed in the summary (the share card's status line comes and goes by its
//     own clock, so no screen reads it).
//   · a route asked for that cannot be opened, a walk that stops on an error and a screen read too early each
//     end the capture with exit 1 and are named in meta.json and on the last lines.
//   · jobs: each case and tier is kept in <out>/jobs/ with a record of what it was walked on (the capture logic
//     version CAPTURE_LOGIC, the digest of the dist, the routes, the depth, the cap, the sha1 of the tool that
//     walked). The same command run again reads a job back only when every part of the record matches, and says
//     which jobs it read back (and which tool walked each) and which it walked. A job with no record is walked
//     again. A job with a route that stopped or did not open is not kept, and one kept by an older tool is not
//     read back: the same command walks it again. --dry prints that plan and starts no browser.
//   · at each screen: the visible text of the page, every aria-label, alt, title and placeholder on screen, the
//     value a field holds, the address, the
//     reader (data-leaf), the pages of the map whose test (pages.json signal.test) the screen meets, and a
//     screenshot of the 390 x 844 frame for the cases of --shots.
//   · a screen is read when it holds still, on a loaded machine too (9 December 2026: two passes of the baseline were
//     taken beside other work and read screens too early). Still means: nothing on the page changed or scrolled for 350 ms, no
//     animation running, every picture in, no request in flight (the ones this tool answers too), no one-shot timer
//     of the page of up to a second waiting, the page's own time has passed (beats of a timer of the page and idle
//     turns of its main thread, not the wall clock alone), the app's loading screen (App.jsx ScreenFallback) is not
//     on, and after a tap that changed the address the words have changed too (the app holds the old screen until
//     the new route's chunk is in). A screen read too early all the same is marked, its case and tier are walked a
//     second time, and if it is still there the job is not kept and the capture ends with exit 1. A kept job that
//     holds one (a capture of an older tool) is walked again when it is read back.
//
// compare   A against B, keyed by case, tier, route and the taps that reached the screen:
//   · text: every screen must hold the same text and labels, byte for byte. A screen in one run and not the other
//     fails too. With --control C (a second walk of A's bytes) a difference is set aside as the walk's own noise
//     only when the control holds that screen AND B reads on it what the control reads. A screen only in one run
//     is set aside only when the control shows the presence B shows. Every screen set aside is printed by name
//     with the three reads and counted on the last line, which then is no bare tick. Every other difference
//     stands. The control must be a second walk of A's bytes (the same dist digest) with A's scope: any other
//     control is refused and the compare fails.
//   · a run that is not sound fails the compare: a route asked for that holds no screen, a walk that stopped, a
//     screen read too early, runs of different capture logic, a run with no record of its capture logic (unless
//     --allow-no-record, which says on the last line that it is no proof), two runs with no screen in common.
//   · pixels are read, not gated (work/28/MERGE.md): each screenshot of B against A's, the count of pixels that
//     differ, the share of the frame and the box that holds them, the largest first (--lines <n>|all).
//   · always printed for each run: the dist digest and capture logic, the taps the cap left untried by route, the
//     labels never tapped, the starts not walked, the pages of the map no screen met. --vars (variable ids) or
//     --pages (page ids): the screens of each run that met the pages which draw those variables.
//   Exit 1 on any text difference and on any run that is not sound. The last line names the scope walked.
//
// check     a kept capture read again with no browser: whole and sound, or what is wrong (exit 1).
//
// sizes     the start-up load of a dist (index.html's script, its modulepreloads, its stylesheets, and every chunk the
//           entry imports statically), the content chunks (content-*, reading-content-*, readingCore-*), raw and gzip,
//           and the guards of the one content file (work/21/PLAN.md sections 3 and 4). Exit 1 when:
//           · the dist bundles the content file (src/content/reading-content.json, known by its digest) and no chunk
//             named reading-content holds it, or another chunk holds it too (9 December 2026: a module of the
//             `content` chunk that read the loader pulled the whole file into `content`, and no check saw it);
//           · the start-up load holds the content file or names a reading-content chunk, or a chunk named content;
//           · the start-up load is over START_UP_LIMIT_KB (900 KB raw. It was 803 KB on 9 December 2026);
//           · a file the service worker precaches (sw.js) is over 2 MiB (the plan keeps every file under it).
//           · no chunk named reading-content exists: the dist bundles the content file nowhere. Only a build in which
//             no screen reads the loader yet (main and L0 on 9 December 2026) may pass that, with --no-content-yet.
//           · a file index.html names, or a chunk imports, is not in the dist, or the start-up load is empty.
//           · a LIVE dist (one with no DevBar chunk) holds a unit of a dev only part of the content file: the part's
//             file in a chunk, or the words of one of its units of 40 letters or more. The map marks those units
//             (dev_only, dev_only_units), and only code the live build drops reads them (readingContentDev.js).
//             In a dev dist the part must ride in a chunk of its own, off the start-up load.
//           It also prints the cold open load of an app route (the start-up load, then the app core chunk and all it
//           imports statically), raw and gzip, and warns when the app core's part passes what the 30 s watchdog of
//           App.jsx is sized for. It runs after every `npm run build` (package.json postbuild, with no flag since
//           the screens read the loader): a build that breaks a guard ends with exit 1.
//
//   node tools/qa-words-same.mjs capture --dist <dist> --out <dir> [--port 5280] [--cases all|quick|<id,id>]
//        [--tiers free,seeker,advisor] [--routes <id,id>] [--depth 1] [--deep quick|all|none|<id,id>]
//        [--shots quick|all|none] [--max-states 120] [--par 2] [--label x] [--dry]
//   node tools/qa-words-same.mjs compare <dirA> <dirB> [--control <dirC>] [--vars <id,id>] [--pages <id,id>] [--lines <n>|all]
//        [--allow-no-record]
//   node tools/qa-words-same.mjs check <dir>
//   node tools/qa-words-same.mjs sizes <dist> [--no-content-yet]
//   (--base <url> in place of --dist walks a server already running: its jobs are never read back. --cases quick:
//   four cases. --par is two at most. EVERY capture goes through the machine's slot wrapper: bash
//   <scratchpad>/capture-slot.sh node tools/qa-words-same.mjs capture ... (work/RULES_FOR_BUILDERS.md).)
// Tests of the tool with no browser: node tools/qa-words-same.selftest.mjs (in npm run check).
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
const USAGE = 'usage: node tools/qa-words-same.mjs capture --dist <dist> --out <dir> [--port 5280] [--cases all|quick|<id,...>] [--tiers free,seeker,advisor] [--routes <id,...>] [--depth 1] [--deep quick|all|none|<id,...>] [--shots quick|all|none] [--max-states 120] [--par 2] [--label x] [--dry]\n'
  + '       node tools/qa-words-same.mjs compare <dirA> <dirB> [--control <dirC>] [--vars <id,...>] [--pages <id,...>] [--lines <n>|all] [--allow-no-record]\n'
  + '       node tools/qa-words-same.mjs check <dir>\n'
  + '       node tools/qa-words-same.mjs sizes <dist> [--no-content-yet]';

// ── walk code: begin (hashed by the self test against CAPTURE_LOGIC) ──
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
// ── walk code: end ──

// ── the capture logic version ──
// BUMP THIS BY HAND whenever a change makes a walk meet, tap, wait for or read anything another way (the taps never
// made, the waits, what is read into a screen, the scripted starts, the cap). A kept job (jobs/) is read back only
// when its record holds this number, the digest of the dist it was walked on and the scope it was walked with.
// A forgotten bump does not pass: the code that walks stands between the two "walk code" marks (the cases, the
// starts, the page library, and the walking functions of capture), and tools/qa-words-same.selftest.mjs holds its
// sha1 against this number. When that code changes, npm run check is red until the number is bumped and the new
// sha1 pinned there. The keeping of jobs, compare, check and sizes stand outside the marks.
// 6: part 6 (placeholders and input values read, the never list on whole labels, sessionStorage cleared, scripted
//    starts for the dev friend flow, the Day Master change note and the Welcome to Seeker screen).
const CAPTURE_LOGIC = 6;

// ── the routes: App.jsx FLOW ── (read only by capture, compare and check: sizes stands on the dist alone)
const NEEDS_APP = ['capture', 'compare', 'check'].includes(cmd);
const APP_SRC = NEEDS_APP ? fs.readFileSync(path.join(APP, 'src', 'App.jsx'), 'utf8') : '';
const FLOW_ROUTES = [...((APP_SRC.match(/const FLOW = \[([\s\S]*?)\n\]/) || [])[1] || '').replace(/\/\/[^\n]*/g, '').matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]);
// The app's own loading screen (App.jsx ScreenFallback): it shows while a lazy screen's chunk is fetched AND while it is
// parsed, after its request has ended. A screen that shows it is not still, and is never kept as a screen of the app.
// Its words are read from the source, so the guard follows them.
const FALLBACK = ((APP_SRC.match(/function ScreenFallback\(\)[\s\S]*?<span[^>]*>\s*([^<{]+?)\s*<\/span>/) || [])[1] || '').trim();
if (NEEDS_APP && !FALLBACK) { console.log('✗ qa-words-same: the words of ScreenFallback were not found in src/App.jsx (the loading screen the walk must wait out)'); process.exit(2); }
const FALLBACK_LINE = new RegExp(`(^|\\n)\\s*${(FALLBACK || '\u0000').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*(\\n|$)`, 'i');
const midLoad = (r) => Boolean(r && (r.loading || (typeof r.text === 'string' && FALLBACK_LINE.test(r.text))));
// A tap that opens another route sets the address at once and holds the screen as it was until the route's chunk is in
// (App.jsx setScreen, a transition). A screen kept after such a tap with the words of the screen before the tap was read
// while the navigation was still held: it is no screen of the app either.
const wordsIn = (S, k) => { const r = S[k]; const f = r && r.same_as ? S[r.same_as] : r; return f && typeof f.text === 'string' ? `${f.text}\u0000${f.labels}` : null; };
const heldNav = (S, k) => { const r = S[k]; if (!r) return false; if (r.held) return true; if (!r.left_route || !(r.steps || []).length) return false; const w = wordsIn(S, k); return w != null && w === wordsIn(S, `${r.case}|${r.tier}|${r.root}|${r.steps.slice(0, -1).join(' > ')}`); };
// the screens of a set that were read too early (on the loading screen, or with a navigation still held)
const tooEarly = (S) => Object.keys(S).filter((k) => midLoad(S[k]) || heldNav(S, k));
// ── walk code: begin (hashed by the self test against CAPTURE_LOGIC) ──
const ONE_CASE = new Set(['app-codex', 'compat-friends']);
// Starts that are no route of their own. Each opens `route`, then:
//   loop      taps tried in order until the address leaves the route (the friend's birth steps with their defaults: the
//             live flow is five Continue and "See the reading", the dev flow (DP2) opens on a name step and ends on
//             "See the two of you"). A tap counts when the page changed after it.
//   seed      a value set in localStorage before the app starts (the Day Master change note is shown once to a
//             reader whose stored chart moved to another day stem: chartContext.jsx DM_CHANGE_KEY)
//   hook      a dev hook of the dev build called once the route stands (a reader has no other way to that screen)
//   must      words the start must show, or the start did not open
//   leaf      the start is read and no tap is tried from it (an overlay over a route walked on its own)
//   optional  why a build can lack this start: then it is named in every summary and is no failure
const SCRIPTED = {
  'compat-reveal': { route: 'compat-friends', home: 'app-compat', loop: { taps: ['text:^See the (reading|two of you)', 'text:^Continue', 'text:^Go on without a name', 'css:.cfb-opt'], max: 14 } },
  'dm-change-note': { route: 'app-today', home: 'app-today', seed: 'dmchange', must: 'Your Day Master is now', leaf: true },
  'upgrade-welcome': { route: 'app-today', home: 'app-today', hook: '__welcomeSeeker', must: 'Welcome back', leaf: true, optional: 'it is reached by the dev hook window.__welcomeSeeker alone, which the live build does not carry' },
};
const STEMS = '甲乙丙丁戊己庚辛壬癸';
const FLOW = [...FLOW_ROUTES, ...Object.keys(SCRIPTED)];
const FIRST_RUN = new Set(['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a', 'loading']);
// the routes one case at one tier walks, of the routes asked (the first-run routes read no chart and no tier: the first
// case at the first tier walks them. The Codex and the friend's birth steps read no chart: the first case walks them)
const routesOfJob = (routes, ci, ti) => routes.filter((r) => (FIRST_RUN.has(r) ? ci === 0 && ti === 0 : ONE_CASE.has(r) ? ci === 0 : true));
// ── walk code: end ──

// ── the map: pages and the variables on them ──
const DATAMAP = path.join(ROOT, 'Reading', 'Database', 'datamap');
const PAGES = NEEDS_APP ? JSON.parse(fs.readFileSync(path.join(DATAMAP, 'pages.json'), 'utf8')).pages : [];
const VARS = NEEDS_APP ? JSON.parse(fs.readFileSync(path.join(DATAMAP, 'variables.json'), 'utf8')).variables : [];
const TESTS = PAGES.map((p) => [p.id, p.signal?.test || null]).filter(([, t]) => t && Object.keys(t).length);

// ── the digest of a dist: its files and their bytes ──
function distDigest(dir) {
  const base = path.resolve(dir); const rows = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1))) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else rows.push(`${path.relative(base, f).split(path.sep).join('/')} ${crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex')}`); } };
  walk(base);
  return { digest: sha(rows.join('\n')), files: rows.length };
}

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

// ── walk code: begin (hashed by the self test against CAPTURE_LOGIC) ──
// ── in the page ─────────────────────────────────────────────────────
// Seen as a reader sees it: rendered, not in a screen that is not the active one, not a probe the readers measure with.
const PAGE_LIB = (FALLBACK_WORDS) => {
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
  // the words on screen: the page's text and every label a reader's screen reader hears, the hint of an empty field
  // (placeholder) and what a field holds (value)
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
    for (const e of document.querySelectorAll('[aria-label], img[alt], [title], [placeholder], input, textarea, select')) {
      if (e.closest(off) || !e.getClientRects().length) continue;
      for (const a of ['aria-label', 'alt', 'title', 'placeholder']) { const v = e.getAttribute(a); if (v) labels.push(`${a}=${v}`); }
      const tag = e.tagName.toLowerCase();
      if ((tag === 'input' && !/^(hidden|password|checkbox|radio|file|button|submit)$/i.test(e.type || '')) || tag === 'textarea' || tag === 'select') { const v = tag === 'select' ? (e.selectedOptions[0]?.textContent || '').trim() : e.value; if (v) labels.push(`value=${v}`); }
    }
    return { text, labels: labels.join('\n') };
  };
  // The taps never made: they leave the app, pay, sign out, delete, or share or save an image. The list is held
  // against the whole label of a tap target, word by word, and only a label of a button's length (60 characters at most): a
  // card whose line holds "reset" or "send" among its reading words is opened like any other. A price is never tapped.
  const NEVER = /\b(sign ?out|log ?out|delete|erase|reset|remove|forget|restore purchase|manage subscription|cancel (my|your|subscription)|checkout|pay|buy|purchase|send|share link|share to|copy link|download|save image|install|email|edit birth|change birth|new reading|start over)\b/i;
  const never = (full) => /[$¥€£]/.test(full) || (full.length <= 60 && NEVER.test(full));
  // the tap targets on screen in document order, each with the words a reader reads on it. `within`: only inside it.
  const SEL = 'button, [role="button"], a[href], [onclick], summary, label, [tabindex="0"], div, span, li, section, figure, img, svg';
  const each = (within, f) => {
    const root = within ? [...document.querySelectorAll(within)].find(V) : document;
    if (!root) return;
    for (const e of root.querySelectorAll(SEL)) {
      if (!V(e) || e.closest('nav.tabbar, [data-devbar]')) continue;
      const tag = e.tagName.toLowerCase();
      const clicky = ['button', 'a', 'summary'].includes(tag) || e.getAttribute('role') === 'button' || e.hasAttribute('onclick') || (getComputedStyle(e).cursor === 'pointer' && !(e.parentElement && getComputedStyle(e.parentElement).cursor === 'pointer'));
      if (!clicky || e.disabled || e.getAttribute('aria-disabled') === 'true') continue;
      if (e.closest('button, a[href], [role="button"]') !== e && e.closest('button, a[href], [role="button"]')) continue;   // a part of a button is the button
      const href = e.getAttribute('href'); if (href && !/^#/.test(href)) continue;
      const full = (e.getAttribute('aria-label') || T(e) || e.getAttribute('alt') || e.getAttribute('title') || e.className?.baseVal || e.className || tag).toString();
      if (/^(next|previous) card$/i.test(full)) continue;
      if (f(e, tag, full) === false) return;
    }
  };
  // each named by what a reader reads on it, and its turn among targets of that name
  const targets = (within) => { const out = []; const n = new Map(); each(within, (e, tag, full) => { if (never(full)) return; const k = `${tag}:${full.slice(0, 60)}`; const i = n.get(k) || 0; n.set(k, i + 1); out.push(`${k}#${i}`); }); return out; };
  // the labels on screen the never list keeps the walk from tapping
  const skipped = (within) => { const out = []; each(within, (e, tag, full) => { if (never(full)) out.push(full.slice(0, 60)); }); return [...new Set(out)]; };
  const find = (key) => { let hit = null; const n = new Map(); each(null, (e, tag, full) => { if (never(full)) return; const k = `${tag}:${full.slice(0, 60)}`; const i = n.get(k) || 0; n.set(k, i + 1); if (`${k}#${i}` === key) { hit = e; return false; } }); return hit; };
  // a DOM click, with no scroll: a scroll moves the wheel pickers of the first run, and the screen is read where it stands
  const tap = (key) => { const e = find(key); if (!e) return false; e.click(); return true; };
  const tapText = (re) => { const r = new RegExp(re, 'i'); const e = [...document.querySelectorAll('button, [role="button"]')].find((x) => V(x) && !x.disabled && r.test(T(x))); if (!e) return false; e.click(); return true; };
  const tapCss = (sel) => { const e = [...document.querySelectorAll(sel)].find((x) => V(x) && !x.disabled); if (!e) return false; e.click(); return true; };
  const sheet = () => { const d = [...document.querySelectorAll('[role="dialog"], .mg-sheetwrap.wm-on, .wordpop.open, [data-phase]')].filter(V).map((e) => e.getAttribute('aria-label') || e.dataset.phase || e.className.split(' ')[0]); return d.join('+') || null; };
  const next = () => { const b = [...document.querySelectorAll('button[aria-label="Next card"]')].filter((x) => V(x) && !x.disabled); const e = b[b.length - 1]; if (!e) return false; e.click(); return true; };
  const hasNext = () => [...document.querySelectorAll('button[aria-label="Next card"]')].some((x) => V(x) && !x.disabled);
  // the app's loading screen is on (ScreenFallback: a lone span of its words, whatever the case it is drawn in)
  const loading = () => { const w = String(FALLBACK_WORDS || '').toLowerCase(); return Boolean(w) && [...document.querySelectorAll('span')].some((e) => !e.childElementCount && (e.textContent || '').trim().toLowerCase() === w && V(e)); };
  window.__qws = { words, targets, skipped, tap, tapText, tapCss, next, hasNext, route, leaf, screen, sheet, meets, loading };
  // the last time anything on the page changed (settle waits for a quiet page)
  window.__qwsChanged = performance.now();
  // The page's own time since the last change. On a loaded machine a page can go without the processor for longer than
  // the quiet wait: by the wall clock nothing changed, yet its timers and its renderer had no turn. So a still screen
  // also needs beats of a timer of the page itself (25 ms each) and idle turns of its main thread since the last change.
  window.__qwsBeat = 0; window.__qwsBeatAt = 0; window.__qwsIdle = 0; window.__qwsIdleAt = 0;
  setInterval(() => { window.__qwsBeat++; }, 25);
  // The one-shot timers of the page of up to a second that have not fired yet: the screen is about to change (the
  // minutes left on the Reading catalogue are set 400 ms after it mounts, React holds a commit back). A still screen has
  // none waiting. Longer timers (a status line that goes after two seconds) are not waited for: the screen is read
  // with the line on it, as a reader first sees it.
  const ST = window.setTimeout.bind(window); const CT = window.clearTimeout.bind(window); const CI = window.clearInterval.bind(window); const short = new Set();
  window.setTimeout = (fn, ms, ...a) => { if (typeof fn !== 'function' || !(Number(ms || 0) <= 1000)) return ST(fn, ms, ...a); const id = ST((...x) => { short.delete(id); return fn(...x); }, ms, ...a); short.add(id); return id; };
  window.clearTimeout = (id) => { short.delete(id); return CT(id); };
  window.clearInterval = (id) => { short.delete(id); return CI(id); };
  window.__qwsTimers = () => short.size;
  const idle = (d) => { if (!d || !d.didTimeout) window.__qwsIdle++; window.requestIdleCallback(idle); };
  if (window.requestIdleCallback) window.requestIdleCallback(idle);
  // (the dev bar of the dev build keeps changing on its own: its changes are not the page's)
  const watch = () => new MutationObserver((list) => { if (list.some((m) => !(m.target.closest ? m.target : m.target.parentElement)?.closest?.('[data-devbar]'))) { window.__qwsChanged = performance.now(); window.__qwsBeatAt = window.__qwsBeat; window.__qwsIdleAt = window.__qwsIdle; } }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true });
  if (document.documentElement) watch(); else document.addEventListener('readystatechange', watch, { once: true });
  // a scroll is a change too: a wheel picker still turning after its button, a page still gliding to its place
  const scrolled = (e) => { const t = e.target && e.target.closest ? e.target : null; if (t && t.closest('[data-devbar]')) return; window.__qwsChanged = performance.now(); window.__qwsBeatAt = window.__qwsBeat; window.__qwsIdleAt = window.__qwsIdle; };
  document.addEventListener('scroll', scrolled, { capture: true, passive: true });
  // the dev bar of the dev build is no part of the app a reader sees: kept off the screenshots
  document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '[data-devbar]{display:none!important}'; document.head.appendChild(st); });
};

// ── walk code: end ──

// ── capture ────────────────────────────────────────────────────────
// the scope of a capture, from its flags
function scopeOf() {
  const cases = opt.cases === 'quick' ? CASES.filter((c) => QUICK.includes(c.id)) : list(opt.cases) && opt.cases !== 'all' ? CASES.filter((c) => list(opt.cases).includes(c.id)) : CASES;
  const tiers = list(opt.tiers) || TIERS;
  const routes = list(opt.routes) || FLOW;
  const unknown = routes.filter((r) => !FLOW.includes(r));
  if (unknown.length) { console.log(`✗ no such route: ${unknown.join(', ')} (the routes: ${FLOW.join(', ')})`); process.exit(2); }
  const depth = opt.depth != null ? Number(opt.depth) : 1;
  // the cases walked one tap deeper (--deep quick|all|none|<ids>): into the readers and sheets of a sub-screen
  const deep = new Set(opt.deep === 'all' ? cases.map((c) => c.id) : opt.deep === 'none' ? [] : opt.deep && opt.deep !== 'quick' ? list(opt.deep) : QUICK);
  const shotCases = opt.shots === 'none' ? new Set() : opt.shots === 'all' ? new Set(cases.map((c) => c.id)) : new Set(QUICK);
  const maxStates = Number(opt['max-states']) || 120;
  return { cases, tiers, routes, depth, deep, shotCases, maxStates };
}
// What a kept job must have been walked with to be read back: this capture logic, these bytes, this scope.
const jobRecord = (sc, dist, c, tier, rs) => ({ logic: CAPTURE_LOGIC, dist: dist ? dist.digest : null, case: c.id, tier, day: c.day, birth: sha(JSON.stringify(c.birth)), routes: rs, depth: sc.deep.has(c.id) ? sc.depth + 1 : sc.depth, max_states: sc.maxStates, shots: sc.shotCases.has(c.id) });
// the routes of a job that did not open or whose walk stopped, in words: such a job is no finished walk
const brokenRoutes = (info) => Object.entries(info || {}).filter(([, v]) => v && (v.stopped || v.not_opened)).map(([k, v]) => `${k} ${v.stopped ? `stopped (${v.stopped})` : `did not open (${v.not_opened})`}`);
// why a kept job cannot be read back (null: it can)
function whyNotReadBack(j, want) {
  const r = j && j.record;
  if (!r) return 'it holds no record of what it was walked on (a missing record never means safe)';
  if (r.logic !== want.logic) return `it was walked with capture logic ${r.logic}, this tool is ${want.logic}`;
  if (!want.dist) return 'this capture walks a running server (--base): no digest of a dist to hold it against';
  if (r.dist !== want.dist) return `it was walked on another dist (digest ${String(r.dist).slice(0, 12)}, this dist ${want.dist.slice(0, 12)})`;
  for (const k of ['case', 'tier', 'day', 'birth', 'depth', 'max_states', 'shots']) if (JSON.stringify(r[k]) !== JSON.stringify(want[k])) return `it was walked with another ${k.replace('_', ' ')} (${JSON.stringify(r[k])}, now ${JSON.stringify(want[k])})`;
  if (JSON.stringify(r.routes) !== JSON.stringify(want.routes)) return `it was walked with other routes (${(r.routes || []).length} then, ${want.routes.length} now)`;
  const early = tooEarly(j.screens || {}).length;
  if (early) return `it holds ${early} screens read too early`;
  const broken = brokenRoutes(j.info);
  if (broken.length) return `it is not a finished walk: ${broken.join('. ')}`;
  return null;
}
// What is wrong with a walked capture, from its screens and its meta (the end of a capture, compare and check use it):
// routes asked that hold no screen, routes whose walk stopped, screens read too early.
function faultsOf(screens, meta) {
  const out = [];
  const n = {}; for (const k of Object.keys(screens)) { const [c, t, r] = k.split('|'); n[`${c}|${t}|${r}`] = (n[`${c}|${t}|${r}`] || 0) + 1; }
  // a start a build cannot have (an optional scripted start), for the jobs that met it absent (every job, where a
  // capture of part 6 did not record which)
  const absent = (c, t, r) => (meta.not_reachable || []).some((x) => x.route === r && (!x.jobs || x.jobs.includes(`${c}|${t}`)));
  (meta.cases || []).forEach((c, ci) => (meta.tiers || []).forEach((t, ti) => { for (const r of routesOfJob(meta.routes || [], ci, ti)) if (!n[`${c}|${t}|${r}`] && !absent(c, t, r)) out.push(`${c}|${t}|${r}: asked for and not walked (0 screens)`); }));
  for (const s of meta.stopped || []) out.push(`${s.job}: the walk stopped: ${s.why}`);
  const early = tooEarly(screens); if (early.length) out.push(`${early.length} screens read too early (the app still showed its loading screen, or a navigation was still held). First: ${early[0]}`);
  if (!Object.keys(screens).length) out.push('the run holds no screen');
  return out;
}

async function capture() {
  if (!opt.out || (!opt.dist && !opt.base)) { console.log(USAGE); process.exit(2); }
  const sc = scopeOf(); const { cases, tiers, routes, depth, deep, shotCases, maxStates } = sc;
  const out = path.resolve(opt.out);
  const dist = opt.dist ? distDigest(opt.dist) : null;
  // one job per case and tier
  const jobs = []; cases.forEach((c, ci) => tiers.forEach((tier, ti) => jobs.push([c, tier, routesOfJob(routes, ci, ti)])));
  // Each case and tier is kept in jobs/ as soon as it is walked, so a run that stops (a restart of the machine) goes on
  // where it stopped when the same command runs again. A kept job is read back only when its record says it was walked
  // with this capture logic, on these bytes, with this scope: any other is walked again.
  const JOBS = path.join(out, 'jobs');
  const jobFile = (c, tier) => path.join(JOBS, `${c.id}__${tier}.json`);
  const screens = {}; const log = []; const t0 = Date.now(); const info = {};
  const say = (s) => { log.push(s); if (opt.verbose) console.log(s); };
  let timeouts = 0; let done = 0; let total = 0; const readBack = []; const walked = []; const plan = [];
  const THIS_TOOL = sha(fs.readFileSync(fileURLToPath(import.meta.url))); const walkedBy = {};   // tool sha1 -> the jobs it walked
  for (let i = jobs.length - 1; i >= 0; i--) {
    const [c, tier, rs] = jobs[i]; const f = jobFile(c, tier); const name = `${c.id} ${tier}`;
    if (opt.dry) plan.unshift(`      a job of ${name} is read back when its record is ${JSON.stringify(jobRecord(sc, dist, c, tier, rs))}`);
    if (!fs.existsSync(f)) { plan.unshift(`  ${name}: walked (no kept job)`); continue; }
    let j = null; try { j = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { /* not JSON: walked again */ }
    const why = j ? whyNotReadBack(j, jobRecord(sc, dist, c, tier, rs)) : 'its file is not JSON';
    if (why) { plan.unshift(`  ${name}: walked again, the kept job is not read back: ${why}`); continue; }
    const by = j.record.tool_sha1 || 'not recorded'; (walkedBy[by] ||= []).unshift(name);
    plan.unshift(`  ${name}: read back from jobs/ (${Object.keys(j.screens).length} screens, walked ${j.record.taken || 'at a time not recorded'} by the tool ${by.slice(0, 8)}${by === THIS_TOOL ? '' : `, NOT this tool (${THIS_TOOL.slice(0, 8)}): the same capture logic ${CAPTURE_LOGIC}, which the self test holds to the walk code`})`);
    Object.assign(screens, j.screens); log.push(...(j.log || [])); timeouts += j.timeouts || 0; Object.assign(info, j.info || {});
    jobs.splice(i, 1); readBack.unshift(name); done++; total += Object.keys(j.screens).length;
  }
  console.log(`dist ${opt.dist ? `${path.resolve(opt.dist)} (digest ${dist.digest.slice(0, 12)}, ${dist.files} files)` : `none: the server at ${opt.base}`}, capture logic ${CAPTURE_LOGIC}, this tool ${THIS_TOOL.slice(0, 8)}`);
  console.log(`${readBack.length} cases and tiers read back, ${jobs.length} to walk:`); for (const l of plan) console.log(l);
  for (const l of plan) log.push(`plan:${l}`);
  if (opt.dry) { console.log('--dry: nothing walked, no browser started'); return; }

  const { launchBrowser } = await import('./lib/launchBrowser.mjs');
  fs.mkdirSync(path.join(out, 'shots'), { recursive: true }); fs.mkdirSync(JOBS, { recursive: true });
  const port = Number(opt.port) || 5280;
  const server = opt.dist ? await serve(opt.dist, port) : null;
  const base = opt.base || `http://127.0.0.1:${port}/`;
  const par = Math.min(2, Number(opt.par) || 2);   // two pages at most: the machine's rule (work/RULES_FOR_BUILDERS.md)
  const browser = await launchBrowser({ args: ['--no-sandbox', '--font-render-hinting=none', '--disable-lcd-text'] });

  // ── walk code: begin (hashed by the self test against CAPTURE_LOGIC) ──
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
      // every load starts from the same storage, so each path of taps is walked from the same state. A scripted start
      // adds its own values through the cookie qws_seed (set by the tool before the load, cleared before the next).
      try {
        localStorage.clear(); sessionStorage.clear(); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v);
        const m = /(?:^|; )qws_seed=([^;]*)/.exec(document.cookie || ''); if (m) for (const [k, v] of Object.entries(JSON.parse(decodeURIComponent(m[1])))) localStorage.setItem(k, v);
      } catch { /* storage off */ }
      // the clock: 10:00 in Shanghai on the case's day, running from there
      const RD = Date; const off = new RD(`${day}T10:00:00+08:00`).getTime() - RD.now();
      class FD extends RD { constructor(...a) { if (a.length) super(...a); else super(RD.now() + off); } static now() { return RD.now() + off; } }
      window.Date = FD;
      // Math.random, seeded: the same draws in every run of one build
      let x = 0x9e3779b9; Math.random = () => { x |= 0; x = (x + 0x6d2b79f5) | 0; let t = Math.imul(x ^ (x >>> 15), 1 | x); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    }, [seed, c.day]);
    await ctx.addInitScript(PAGE_LIB, FALLBACK);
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
  // no animation running, every picture in, no request in flight, no short timer of the page waiting, the page's own
  // time (below), and the app's loading screen (ScreenFallback) not on. While the loading screen is on, the wait is
  // held open, to 45 s: a chunk that has arrived is still parsed for a while on a loaded machine, with nothing in
  // flight and nothing changing. False when the wait ran out.
  const tmo = new WeakMap(); const inflight = new WeakMap();
  // the requests of a page not yet answered: to the app's own server, and the ones this tool answers in its place (the
  // account, the tier): on a loaded machine the answer itself takes a while. The fonts of the open network are left out.
  const track = (page) => { inflight.set(page, 0); const mine = (r) => /^https?:/.test(r.url()) && !/^https?:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url()); page.on('request', (r) => { if (mine(r)) inflight.set(page, inflight.get(page) + 1); }); for (const ev of ['requestfinished', 'requestfailed']) page.on(ev, (r) => { if (mine(r)) inflight.set(page, Math.max(0, inflight.get(page) - 1)); }); };
  async function settle(page) {
    let end = Date.now() + 9000; const hard = Date.now() + 45000; let still = false; let timersAt = null;
    await sleep(90);
    while (Date.now() < end) {
      const st = await page.evaluate(() => {
        const busy = document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getComputedTiming?.().iterations !== Infinity).length
          + [...document.images].filter((i) => i.getClientRects().length && !i.complete).length;
        return { quiet: performance.now() - (window.__qwsChanged || 0), busy, ready: !!window.__qws && !!document.body, loading: !!window.__qws && window.__qws.loading(), beats: (window.__qwsBeat || 0) - (window.__qwsBeatAt || 0), idles: window.requestIdleCallback ? (window.__qwsIdle || 0) - (window.__qwsIdleAt || 0) : 9, beat: window.__qwsBeat || 0, timers: window.__qwsTimers ? window.__qwsTimers() : 0 };
      }).catch(() => null);
      // the page's own time: ten beats of its timer since the last change, and its main thread idle twice (or forty beats)
      const calm = st && st.beats >= 10 && (st.idles >= 2 || st.beats >= 40);
      if (st && st.ready && !st.busy && !st.loading && calm && st.quiet >= 350 && !(inflight.get(page) > 0)) {
        // a short timer of the page still waiting: not still yet. Not held longer than sixty beats (a second and a half
        // of the page's own time): each such timer fires within a second, and a chain of them must not stop the walk.
        if (!st.timers) { still = true; break; }
        if (timersAt == null) timersAt = st.beat; else if (st.beat - timersAt >= 60) { still = true; break; }
      } else timersAt = null;
      if (st && st.loading) end = Math.min(hard, Math.max(end, Date.now() + 9000));
      await sleep(st && !st.busy ? Math.max(40, 360 - st.quiet) : 90);
    }
    if (!still) { timeouts++; tmo.set(page, (tmo.get(page) || 0) + 1); }
    await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
    return still;
  }

  async function record(P, key, meta) {
    const w = await P.page.evaluate(() => window.__qws.words());
    const at = await P.page.evaluate((tests) => ({ route: window.__qws.route(), leaf: window.__qws.leaf(), screen: window.__qws.screen(), sheet: window.__qws.sheet(), loading: window.__qws.loading(), pages: tests.filter(([, t]) => { try { return window.__qws.meets(t); } catch { return false; } }).map(([id]) => id) }), TESTS);
    const sig = sha(`${at.route}\u0000${at.screen}\u0000${at.leaf}\u0000${w.text}\u0000${w.labels}`);
    const rec = { ...meta, ...at, text: w.text, labels: w.labels, sig };
    if (P.held) { rec.held = true; say(`${key}: read with the navigation still held (the address changed, the words did not)`); }
    if (!rec.loading) delete rec.loading; else say(`${key}: read while the app still showed its loading screen ("${FALLBACK}")`);
    // the wait for a still screen ran out before this read: the screen is read as it stood, and marked
    if (P.unstill) { rec.wait_ran_out = true; say(`${key}: the wait for a still screen ran out at 9 s, read as it stood`); }
    if (P.shots) {
      await sleep(120);
      const buf = await P.page.screenshot({ animations: 'disabled', caret: 'hide' });
      const f = `${sha(key)}.png`; fs.writeFileSync(path.join(out, 'shots', f), buf); rec.shot = f;
    }
    screens[key] = rec;
    return rec;
  }

  const sight = (P) => P.page.evaluate(() => { const w = window.__qws.words(); return { route: window.__qws.route().split('?')[0], words: `${w.text}\u0000${w.labels}` }; }).catch(() => null);
  const load = async (P, route) => {
    await P.page.goto('about:blank').catch(() => {}); inflight.set(P.page, 0); P.held = false;
    await P.page.goto(`${base}#/${route}`, { waitUntil: 'load' }).catch(() => {});
    await P.page.waitForFunction(() => !!window.__qws, null, { timeout: 15000 }).catch(() => {});
    P.unstill = !(await settle(P.page));
  };
  // A route, or a scripted start (SCRIPTED): a new document every time (a goto that changes only the hash would keep the
  // screen as it was), then the start's own way in. True when it stands, 'absent' when this build has no such start
  // (an optional start), else the reason it did not open.
  async function open(P, root) {
    const sc = SCRIPTED[root];
    await P.ctx.clearCookies().catch(() => {});
    await load(P, sc ? sc.route : root);
    if (!sc) return true;
    if (sc.seed === 'dmchange') {
      // the note speaks of the chart on screen: its day stem, read from the chart the app has just stored
      const stem = await P.page.evaluate(() => { try { return JSON.parse(localStorage.getItem('elementum_chart_v1') || 'null')?.chart?.dayMaster?.stem || null; } catch { return null; } }).catch(() => null);
      if (!stem || !STEMS.includes(stem)) return 'the app stored no chart with a day stem to seed the note from';
      const from = STEMS[(STEMS.indexOf(stem) + 1) % STEMS.length];
      await P.ctx.addCookies([{ name: 'qws_seed', value: encodeURIComponent(JSON.stringify({ elementum_dmchange_v1: JSON.stringify({ from, to: stem }) })), url: base }]);
      await load(P, sc.route);
    }
    if (sc.hook) {
      const has = await P.page.evaluate((h) => { if (typeof window[h] !== 'function') return false; window[h](); return true; }, sc.hook).catch(() => false);
      if (!has) return sc.optional ? 'absent' : `the build has no window.${sc.hook}`;
      P.unstill = !(await settle(P.page));
    }
    if (sc.loop) {
      // taps tried in order until the address leaves the start's route. A tap counts when the page changed after it.
      let left = false;
      for (let i = 0; i < sc.loop.max && !left; i++) {
        let moved = false;
        for (const t of sc.loop.taps) {
          const at = await P.page.evaluate(() => window.__qwsChanged).catch(() => 0);
          const ok = await P.page.evaluate((k) => (k.startsWith('css:') ? window.__qws.tapCss(k.slice(4)) : window.__qws.tapText(k.slice(5))), t).catch(() => false);
          if (!ok) continue;
          P.unstill = !(await settle(P.page));
          const now = await P.page.evaluate(() => ({ changed: window.__qwsChanged, route: window.__qws.route().split('?')[0] })).catch(() => null);
          if (now && now.route !== sc.route) { left = true; moved = true; break; }
          if (now && now.changed !== at) { moved = true; break; }
        }
        if (!moved) { const s = await sight(P); return `its way in stopped at step ${i + 1}: no tap of ${sc.loop.taps.join(', ')} changed the page, which reads ${JSON.stringify((s?.words || '').replace(/\s+/g, ' ').slice(0, 90))}`; }
      }
      if (!left) return `its way in did not leave ${sc.route} in ${sc.loop.max} taps`;
    }
    if (sc.must) { const s = await sight(P); if (!s || !s.words.includes(sc.must)) return `it does not show ${JSON.stringify(sc.must)}`; }
    return true;
  }
  // one tap: 'next' (the reader's next card), 'text:<re>' (the first button whose words match), or a target of targets()
  async function step(P, s) {
    let ok = false;
    const before = await sight(P);
    // a screen still arriving may not show the target yet: look again, three times
    for (let t = 0; t < 4 && !ok; t++) {
      if (t) { await sleep(700); await settle(P.page); }
      ok = await P.page.evaluate((k) => (k === 'next' ? window.__qws.next() : k.startsWith('text:') ? window.__qws.tapText(k.slice(5)) : window.__qws.tap(k)), s).catch(() => false);
    }
    if (!ok) return false;
    P.unstill = !(await settle(P.page));
    // the address changed and the words did not: the navigation is still held (see heldNav). Wait for the words, to 30 s.
    P.held = false;
    if (before) {
      const end = Date.now() + 30000;
      for (;;) {
        const now = await sight(P);
        P.held = Boolean(now && now.route !== before.route && now.words === before.words);
        if (!P.held || Date.now() > end) break;
        await sleep(300); P.unstill = !(await settle(P.page));
      }
    }
    return true;
  }
  // replay the taps of a path from the start: true, or why not
  async function replay(P, root, steps) {
    const o = await open(P, root); if (o !== true) return o;
    for (const s of steps) if (!(await step(P, s))) return `the tap ${s} is no longer there`;
    return true;
  }

  // One route of one case and tier. `seen` (screens) and `places` (where a screen stands: its route, journey screen,
  // reader and sheet) are shared by the routes of the case and tier, walked one after the other in the order of FLOW,
  // so a screen met again from another route is kept once, the same way in every run.
  // Taps are tried from the start of the route, and again (to --depth) from a screen that stands in a place not met
  // before (a sub-screen, a reader, a sheet) and from the last card of a reader opened there (its doors).
  // What became of the route is kept in info[case|tier|route]: its screens, the taps left untried at the cap, the
  // labels the never list kept from a tap, and why it was not opened or stopped.
  async function walkRoute(P, c, tier, root, seen, places, errs) {
    const { page } = P;
    const sr = SCRIPTED[root];
    const depth = sr?.leaf ? 0 : deep.has(c.id) ? sc.depth + 1 : sc.depth;
    const home = sr?.home || root;
    const pre = `${c.id}|${tier}|${root}`;
    const me = (info[pre] = { screens: 0, untried: 0, never: [] });
    const queue = [[]]; let n = 0;
    try {
      while (queue.length && n < maxStates) {
        const steps = queue.shift();
        const r = await replay(P, root, steps);
        if (r !== true) {
          if (!steps.length) { if (r === 'absent') { me.absent = sr.optional; say(`${pre}: not on this build: ${sr.optional}`); } else { me.not_opened = r; say(`${pre}: the start did not open: ${r}`); } break; }
          say(`${pre}: could not replay ${steps.join(' > ')}: ${r}`); me.lost = (me.lost || 0) + 1; continue;
        }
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
          // the labels on this screen the never list keeps from a tap, each named once a route (on the deepest screens
          // too, where no tap is tried: what such a tap would have shown is read on no screen)
          for (const name of await page.evaluate(() => window.__qws.skipped())) if (!me.never.includes(name)) { me.never.push(name); say(`${pre}: never tapped (the list of taps never made): ${JSON.stringify(name)}`); }
          if (!more) break;
          await page.evaluate(() => window.__qws.next()); P.unstill = !(await settle(page)); P.held = false;
          chain = [...chain, 'next'];
        }
      }
    } catch (e) { me.stopped = String(e).slice(0, 200); say(`${pre}: stopped: ${me.stopped}`); }
    me.screens = n;
    if (queue.length && n >= maxStates) { me.untried = queue.length; say(`${pre}: ${queue.length} taps not tried (the cap of ${maxStates} screens)`); }
    if (errs.length) { say(`${pre}: page errors: ${[...new Set(errs)].join(' | ')}`); errs.length = 0; }
    return n;
  }
  // ── walk code: end ──

  await Promise.all(Array.from({ length: par }, async () => {
    while (jobs.length) {
      const [c, tier, rs] = jobs.shift();
      const own = `${c.id}|${tier}|`;
      const mine = () => Object.entries(screens).filter(([k]) => k.startsWith(own));
      for (let turn = 1; turn <= 2; turn++) {
        const ctx = await context(c, tier); const page = await ctx.newPage(); track(page);
        const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
        const P = { ctx, page, shots: shotCases.has(c.id) };
        const seen = new Map();   // sig -> key
        const places = new Set();
        for (const r of rs) await walkRoute(P, c, tier, r, seen, places, errs);
        const bad = tooEarly(Object.fromEntries(mine())).length;
        const ownInfo = Object.fromEntries(Object.entries(info).filter(([k]) => k.startsWith(own)));
        // Kept in jobs/ with the record of what it was walked on, unless a screen was read too early. A job with a
        // route that stopped or did not open is no finished walk: it is not kept, so the same command walks it again.
        const broken = brokenRoutes(ownInfo);
        if (broken.length) { try { fs.rmSync(jobFile(c, tier), { force: true }); } catch { /* none kept */ } console.log(`  ✗ ${c.id} ${tier}: not kept in jobs/ (${broken.length} routes stopped or did not open): the same command walks it again`); }
        else if (!bad) fs.writeFileSync(jobFile(c, tier), JSON.stringify({ record: { ...jobRecord(sc, dist, c, tier, rs), tool_sha1: THIS_TOOL, taken: new Date().toISOString() }, screens: Object.fromEntries(mine()), info: ownInfo, log: log.filter((l) => l.startsWith(own)), timeouts: tmo.get(page) || 0 }));
        await ctx.close();
        if (!bad) break;
        if (turn === 1) {
          // walked again from nothing: its screens and notes of the first turn are dropped
          console.log(`  ${c.id} ${tier}: ${bad} screens read too early, walked again`);
          for (const [k] of mine()) delete screens[k];
          for (let i = log.length - 1; i >= 0; i--) if (log[i].startsWith(own)) log.splice(i, 1);
        } else console.log(`  ✗ ${c.id} ${tier}: ${bad} screens read too early in two walks, not kept in jobs/`);
      }
      total += mine().length; done++; walked.push(`${c.id} ${tier}`); (walkedBy[THIS_TOOL] ||= []).push(`${c.id} ${tier}`);
      console.log(`  ${c.id} ${tier}: ${done} of ${cases.length * tiers.length} walked, ${total} screens, ${Math.round((Date.now() - t0) / 1000)} s`);
    }
  }));
  await browser.close(); if (server) server.close();
  if (timeouts) say(`${timeouts} waits for a still screen ran out at 9 s (the screen kept changing): their screens are read as they stood and marked wait_ran_out`);
  // what became of each route
  const of = (f) => Object.entries(info).filter(([, v]) => f(v));
  const meta = {
    // tool_sha1: the tool that WALKED the jobs ('mixed' when more than one did: walked_by names each). written_by: this tool.
    tool: 'tools/qa-words-same.mjs', tool_sha1: Object.keys(walkedBy).length === 1 ? Object.keys(walkedBy)[0] : Object.keys(walkedBy).length ? 'mixed' : THIS_TOOL, walked_by: walkedBy, written_by: THIS_TOOL, logic: CAPTURE_LOGIC, label: opt.label || null,
    dist: opt.dist ? path.resolve(opt.dist) : null, dist_digest: dist ? dist.digest : null, base,
    cases: cases.map((c) => c.id), tiers, routes, depth, deep: [...deep], shots: [...shotCases], max_states: maxStates,
    read_back: readBack, walked, screens: Object.keys(screens).length, read_too_early: tooEarly(screens).length,
    not_opened: of((v) => v.not_opened).map(([k, v]) => ({ job: k, why: v.not_opened })),
    not_reachable: [...new Set(of((v) => v.absent).map(([k]) => k.split('|')[2]))].map((r) => ({ route: r, why: SCRIPTED[r].optional, jobs: of((v) => v.absent).filter(([k]) => k.split('|')[2] === r).map(([k]) => k.split('|').slice(0, 2).join('|')) })),
    stopped: of((v) => v.stopped).map(([k, v]) => ({ job: k, why: v.stopped })),
    untried_at_cap: Object.fromEntries(of((v) => v.untried).map(([k, v]) => [k, v.untried])),
    never_tapped: [...new Set(Object.values(info).flatMap((v) => v.never || []))].sort(),
    waits_ran_out: Object.keys(screens).filter((k) => screens[k].wait_ran_out).length,
    seconds: Math.round((Date.now() - t0) / 1000), taken: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify(meta, null, 1) + '\n');
  fs.writeFileSync(path.join(out, 'screens.json'), JSON.stringify(Object.fromEntries(Object.keys(screens).sort().map((k) => [k, screens[k]])), null, 0) + '\n');
  fs.writeFileSync(path.join(out, 'log.txt'), log.join('\n') + '\n');
  console.log(`captured ${meta.screens} screens of ${cases.length} cases x ${tiers.length} tiers in ${meta.seconds} s (${readBack.length} jobs read back, ${walked.length} walked, ${log.length} notes in log.txt) -> ${out}`);
  for (const l of summaryOf(screens, meta)) console.log(l);
  const faults = faultsOf(screens, meta);
  for (const f of meta.not_opened) console.log(`✗ ${f.job}: the start did not open: ${f.why}`);
  for (const f of faults) console.log(`✗ ${f}`);
  if (faults.length) { console.log('✗ the capture is not sound. Mend the cause, then run the same command again (kept jobs with nothing wrong are read back).'); process.exitCode = 1; }
}

// What a capture did and did not walk, in words (the end of a capture, compare and check print it)
function summaryOf(screens, meta, name = '') {
  const out = []; const p = name ? `${name}: ` : '';
  const cap = Object.entries(meta.untried_at_cap || {});
  if (cap.length) {
    out.push(`  ${p}the cap of ${meta.max_states} screens cut ${cap.length} route walks: ${cap.reduce((a, [, n]) => a + n, 0)} taps of the second level left untried (raise it with --max-states: each tap left is one screen or more, about 1.7 s each)`);
    for (const [k, n] of cap.sort()) out.push(`      ${k}: ${n} taps left untried`);
  } else if (meta.untried_at_cap) out.push(`  ${p}no route walk met the cap of ${meta.max_states} screens`);
  else out.push(`  ${p}no record of the taps the cap left untried (a capture of an older tool: read its log.txt)`);
  const never = meta.never_tapped || [];
  if (meta.never_tapped) out.push(`  ${p}never tapped (they leave the app, pay, sign out, delete, share or save): ${never.length} labels${never.length ? `: ${never.map((x) => JSON.stringify(x)).join(', ')}` : ''}`);
  if (never.some((x) => /share to/i.test(x))) out.push(`  ${p}so the share card's status lines ("Rendering your card…", "Image saved …", the failure line) are read on no screen: they come and go by their own clock`);
  for (const x of meta.not_reachable || []) out.push(`  ${p}NOT WALKED on this build: ${x.route} (${x.why})`);
  const routes = meta.routes || [];
  for (const r of Object.keys(SCRIPTED)) if (!routes.includes(r)) out.push(`  ${p}NOT WALKED, not asked for: ${r}`);
  if (meta.waits_ran_out) out.push(`  ${p}${meta.waits_ran_out} screens read after a wait that ran out (marked wait_ran_out)`);
  // the pages of the map a screen met, and the ones none met
  const met = new Set(); for (const r of Object.values(screens)) for (const id of r.pages || []) met.add(id);
  const tested = TESTS.map(([id]) => id); const not = tested.filter((id) => !met.has(id));
  out.push(`  ${p}map pages with a test: ${tested.length}, met by a screen: ${tested.length - not.length}, met by none: ${not.length}${not.length ? ` (the tests describe the dev design: on a live build most are not met)` : ''}`);
  if (not.length) out.push(`      not met: ${not.join(', ')}`);
  return out;
}

// ── compare ────────────────────────────────────────────────────────
// screens.json, or screens.json.gz (a kept baseline is stored compressed), and the capture's meta.json
const loadRun = (d) => { const f = path.join(d, 'screens.json'); const screens = JSON.parse(fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : zlib.gunzipSync(fs.readFileSync(`${f}.gz`)).toString('utf8')); let meta = {}; try { meta = JSON.parse(fs.readFileSync(path.join(d, 'meta.json'), 'utf8')); } catch { /* no meta */ } return { dir: d, screens, meta }; };
async function compare() {
  const [a, b] = pos; if (!a || !b) { console.log(USAGE); process.exit(2); }
  const RA = loadRun(a); const RB = loadRun(b); const RC = opt.control ? loadRun(opt.control) : null;
  const ma = RA.meta; const mb = RB.meta;
  const lines = []; const fails = [];
  const scope = (m) => JSON.stringify([m.cases, m.tiers, m.routes, m.depth, m.deep, m.max_states]);
  // The control is a measure of the walk's own noise only when it is a second walk of A's bytes with A's scope. A
  // walk of other bytes (B's own folder, a walk of B's build), a control with no digest, and a control of another
  // scope (fewer routes, another cap: it lacks screens for that reason alone) are refused: the compare fails, and
  // nothing is set aside on their word.
  let controlRefused = null;
  if (RC) {
    if (!RC.meta.dist_digest || !ma.dist_digest) controlRefused = `${!RC.meta.dist_digest ? 'the control' : 'A'} holds no digest of the dist it was walked on, so the control cannot be shown to be a second walk of A's bytes`;
    else if (RC.meta.dist_digest !== ma.dist_digest) controlRefused = `the control was walked on other bytes than A (dist digest ${RC.meta.dist_digest.slice(0, 12)}, A ${ma.dist_digest.slice(0, 12)}${RC.meta.dist_digest === mb.dist_digest ? ': they are B\'s bytes' : ''})`;
    else if (scope(RC.meta) !== scope(ma)) controlRefused = 'the control was walked with another scope than A (cases, tiers, routes, depth, deep or the cap), so a screen it lacks says nothing';
    else if (path.resolve(opt.control) === path.resolve(a) || path.resolve(opt.control) === path.resolve(b)) controlRefused = `the control is the folder of ${path.resolve(opt.control) === path.resolve(a) ? 'A' : 'B'} itself, not a second walk`;
    if (controlRefused) fails.push(`the control is refused, nothing is set aside as noise: ${controlRefused}`);
  }
  const A = { ...RA.screens }; const B = { ...RB.screens }; const C = RC && !controlRefused ? { ...RC.screens } : null;
  const FULL = new Map([[A, RA.screens], [B, RB.screens], ...(C ? [[C, RC.screens]] : [])]);   // a screen met again points at its first meeting, kept whole
  const maxLines = opt.lines === 'all' ? Infinity : Number(opt.lines) || 30;
  // what each run was walked on, and with what
  for (const [n, R] of [['A', RA], ['B', RB], ['control', RC]]) if (R) lines.push(`${n} ${R.dir}: ${Object.keys(R.screens).length} screens, dist digest ${R.meta.dist_digest ? R.meta.dist_digest.slice(0, 12) : 'not recorded'}, capture logic ${R.meta.logic ?? 'not recorded'}, tool ${String(R.meta.tool_sha1 || 'not recorded').slice(0, 8)}${R.meta.label ? `, "${R.meta.label}"` : ''}`);
  // A run with no record of its capture logic (a capture of a tool before part 6) is not held against another: a
  // missing record never means safe. --allow-no-record holds it all the same, and says so on the last line too.
  const logics = [RA, RB, RC].filter(Boolean).map((R) => R.meta.logic);
  const noRecord = [['A', RA], ['B', RB], ['control', RC]].filter(([, R]) => R && R.meta.logic == null).map(([n]) => n);
  if (noRecord.length && !opt['allow-no-record']) fails.push(`${noRecord.join(' and ')} ${noRecord.length > 1 ? 'hold' : 'holds'} no record of the capture logic (a capture of an older tool): the walks may tap, wait and read another way. Walk it again, or pass --allow-no-record and read every line`);
  else if (noRecord.length) lines.push(`⚠⚠ --allow-no-record: ${noRecord.join(' and ')} ${noRecord.length > 1 ? 'hold' : 'holds'} NO RECORD of the capture logic. This compare proves nothing by its exit code: the walks may tap, wait and read another way.`);
  else if (new Set(logics).size > 1) fails.push(`the runs were walked with different capture logic (${logics.join(', ')}): they do not meet the same screens`);
  for (const [n, R] of [['A', RA], ['B', RB], ['control', RC]]) if (R && R.meta.tool_sha1 === 'mixed') lines.push(`  ${n} was walked by more than one tool of the same capture logic: ${Object.entries(R.meta.walked_by || {}).map(([t, j]) => `${t.slice(0, 8)} (${j.length} jobs)`).join(', ')}`);
  // B of another scope (cases, tiers, routes, depth) does not meet the same screens: say so first
  if (scope(mb) !== scope(ma)) lines.push('⚠ B was walked with another scope than A (cases, tiers, routes, depth, deep or the cap): only what both walked is held against each other');
  // Only the cases, tiers and routes both runs walked are held against each other (a quick run against the full
  // baseline compares the quick cases). A case keeps its own screens whatever other cases a run walks.
  const both2 = (x, y) => (x && y ? new Set(x.filter((v) => y.includes(v))) : null);
  const inCases = both2(ma.cases, mb.cases); const inTiers = both2(ma.tiers, mb.tiers); const inRoutes = both2(ma.routes, mb.routes);
  // the first-run routes, the Codex and the friend's steps are walked by a run's first case only: when the two runs
  // start from another case, those routes are not held against each other
  const sameFirst = (ma.cases || [])[0] === (mb.cases || [])[0];
  if (!sameFirst) lines.push(`  the runs start from other cases (${(ma.cases || [])[0]}, ${(mb.cases || [])[0]}): the first-run routes, the Codex and the friend's steps are left out`);
  const inScope = (k) => { const [c, t, r] = k.split('|'); return (!inCases || inCases.has(c)) && (!inTiers || inTiers.has(t)) && (!inRoutes || inRoutes.has(r)) && (sameFirst || !(FIRST_RUN.has(r) || ONE_CASE.has(r))); };
  for (const S of [A, B, C]) if (S) for (const k of Object.keys(S)) if (!inScope(k)) delete S[k];
  if (inCases && (inCases.size < (ma.cases || []).length || inCases.size < (mb.cases || []).length)) lines.push(`  held against each other: the ${inCases.size} cases both runs walked (${[...inCases].join(', ')})`);
  // the words of a screen met again are those of its first meeting
  const words = (S, k) => { const r = S[k]; if (!r) return null; const f = r.same_as ? FULL.get(S)[r.same_as] : r; return f ? `${f.text}\u0000${f.labels}` : null; };
  const keys = [...new Set([...Object.keys(A), ...Object.keys(B)])].sort();
  const both = keys.filter((k) => k in A && k in B);
  // The control is a second walk of A's bytes. A difference between A and B is the walk's own noise only when the
  // control holds that screen AND B reads on it what A or the control reads. A screen in one run only is noise only
  // when the control shows the presence B shows (and, where both hold it, B's words). Every other difference stands.
  // Each screen set aside is printed by name with the three reads, never only counted.
  const textDiff0 = both.filter((k) => words(A, k) !== words(B, k));
  const onlyA0 = keys.filter((k) => !(k in B)); const onlyB0 = keys.filter((k) => !(k in A));
  const noiseDiff = C ? textDiff0.filter((k) => k in C && words(B, k) === words(C, k)) : [];
  const noiseOnlyA = C ? onlyA0.filter((k) => !(k in C)) : [];
  const noiseOnlyB = C ? onlyB0.filter((k) => k in C && words(B, k) === words(C, k)) : [];
  const textDiff = textDiff0.filter((k) => !noiseDiff.includes(k)); const onlyA = onlyA0.filter((k) => !noiseOnlyA.includes(k)); const onlyB = onlyB0.filter((k) => !noiseOnlyB.includes(k));
  const ctlText = C ? Object.keys(A).filter((k) => k in C && words(A, k) !== words(C, k)) : [];
  let sharp = null; try { sharp = (await import('sharp')).default; } catch { /* no pixel compare */ }
  // the pixels that differ (a channel moved by more than 16) and the box that holds them
  const px = async (da, fa, db, fb) => {
    const x = await sharp(path.join(da, 'shots', fa)).raw().toBuffer({ resolveWithObject: true });
    const y = await sharp(path.join(db, 'shots', fb)).raw().toBuffer({ resolveWithObject: true });
    if (x.info.width !== y.info.width || x.info.height !== y.info.height) return { n: Infinity, box: 'another frame size' };
    let n = 0; const ch = x.info.channels; const w = x.info.width; let x0 = Infinity; let y0 = Infinity; let x1 = -1; let y1 = -1;
    for (let i = 0, p = 0; i < x.data.length; i += ch, p++) { if (Math.abs(x.data[i] - y.data[i]) > 16 || Math.abs(x.data[i + 1] - y.data[i + 1]) > 16 || Math.abs(x.data[i + 2] - y.data[i + 2]) > 16) { n++; const cx = p % w; const cy = (p - cx) / w; if (cx < x0) x0 = cx; if (cx > x1) x1 = cx; if (cy < y0) y0 = cy; if (cy > y1) y1 = cy; } }
    return { n, box: n ? `box x ${x0} to ${x1}, y ${y0} to ${y1} (${x1 - x0 + 1} by ${y1 - y0 + 1})` : '' };
  };
  const same = (da, fa, db, fb) => fs.readFileSync(path.join(da, 'shots', fa)).equals(fs.readFileSync(path.join(db, 'shots', fb)));
  const pix = { compared: 0, identical: 0, none: 0, within: 0, over: [] };
  if (sharp) {
    for (const k of both) {
      const sa = A[k].shot; const sb = B[k].shot; if (!sa || !sb) continue;
      if (!fs.existsSync(path.join(a, 'shots', sa)) || !fs.existsSync(path.join(b, 'shots', sb))) { pix.missing = (pix.missing || 0) + 1; continue; }
      pix.compared++;
      if (same(a, sa, b, sb)) { pix.identical++; continue; }
      const d = await px(a, sa, b, sb);
      const noise = C && C[k]?.shot && fs.existsSync(path.join(opt.control, 'shots', C[k].shot)) ? (same(a, sa, opt.control, C[k].shot) ? 0 : (await px(a, sa, opt.control, C[k].shot)).n) : 0;
      if (!d.n) { pix.none++; continue; }
      if (d.n <= noise) pix.within++;
      pix.over.push([d.n, `${k}: ${d.n} pixels differ (${(100 * d.n / (390 * 844)).toFixed(2)}% of the frame), ${d.box}${C ? `, the control differs from A by ${noise} on this screen` : ''}`]);
    }
    pix.over.sort((p, q) => q[0] - p[0]);
  }
  if (C) lines.push(`control: text differs from A on ${ctlText.length} screens`);
  lines.push(`text: ${both.length} screens in both, ${both.length - textDiff0.length} the same byte for byte, ${textDiff0.length} differ; ${onlyA0.length} only in A, ${onlyB0.length} only in B`);
  const show = (title, l, f = (k) => `    ${k}`) => { if (!l.length) return; lines.push(`  ${title}:`); for (const k of l.slice(0, maxLines)) lines.push(f(k)); if (l.length > maxLines) lines.push(`    and ${l.length - maxLines} more (--lines all prints every one)`); };
  const around = (x, y) => { let i = 0; while (i < x.length && i < y.length && x[i] === y[i]) i++; return (s) => JSON.stringify(s.slice(Math.max(0, i - 40), i + 40)); };
  // the page's words, then its labels (they are kept apart by a NUL in the files)
  const disp = (w) => (w == null ? null : w.endsWith('\u0000') ? w.slice(0, -1) : w.replace('\u0000', '\n[labels]\n'));
  const three = (k) => { const x = disp(words(A, k)); const y = disp(words(B, k)); const z = C ? disp(words(C, k)) : null; const cut = around(x ?? y ?? '', y ?? x ?? ''); return `    ${k}: A ${x == null ? 'has no such screen' : cut(x)} B ${y == null ? 'has no such screen' : cut(y)}${C ? ` control ${z == null ? 'has no such screen' : cut(z)}` : ''}`; };
  const aside = noiseDiff.length + noiseOnlyA.length + noiseOnlyB.length;
  if (C) {
    lines.push(`  set aside as the walk's own noise (the control holds the screen and B reads what the control reads, or the control lacks the screen B lacks): ${noiseDiff.length} that differ, ${noiseOnlyA.length} only in A, ${noiseOnlyB.length} only in B. Left as differences: ${textDiff.length}, ${onlyA.length}, ${onlyB.length}`);
    const all = [...noiseDiff, ...noiseOnlyA, ...noiseOnlyB]; if (all.length) { lines.push('  each screen set aside, with the three reads (read them: a word that comes and goes is a finding):'); for (const k of all) lines.push(three(k)); }
  }
  show('text differs', textDiff, three); show('only in A', onlyA, three); show('only in B', onlyB, three);
  lines.push(`pixels (read, not gated: work/28/MERGE.md): ${pix.compared} screenshots compared, ${pix.identical} the same file, ${pix.none} more with no pixel over the threshold, ${pix.over.length} with pixels that differ${C ? ` (${pix.within} of them by no more pixels than the control differs from A on that screen, which may be in another place)` : ''}${pix.missing ? `, ${pix.missing} with a file missing` : ''}${sharp ? '' : ' (sharp is missing: no pixel compare)'}`);
  show('screenshots that differ, the largest first', pix.over, (s) => `    ${s[1]}`);
  // what each run walked and did not walk: the cap, the taps never made, the starts not walked, the map's pages
  for (const [n, R] of [['A', RA], ['B', RB], ['control', RC]]) if (R) lines.push(...summaryOf(R.screens, R.meta, n));
  // the pages that draw a batch's variables
  const want = new Set(list(opt.pages) || []);
  if (opt.vars) for (const id of list(opt.vars)) { const v = VARS.find((x) => x.id === id); if (!v) lines.push(`  no variable ${id} in variables.json`); for (const p of v?.pages || []) want.add(p); }
  if (want.size) {
    const met = (S) => { const m = new Map(); for (const r of Object.values(S)) for (const p of r.pages || []) if (want.has(p)) m.set(p, (m.get(p) || 0) + 1); return m; };
    const xa = met(A); const xb = met(B);
    lines.push(`coverage: ${want.size} pages draw the variables asked; A met ${xa.size}, B met ${xb.size}`);
    for (const p of [...want].sort()) lines.push(`    ${p}: A ${xa.get(p) || 0} screens, B ${xb.get(p) || 0}${xa.get(p) && xb.get(p) ? '' : '   <- NOT PROVED: no screen met this page'}`);
  }
  // a run that is not sound proves nothing: routes asked and not walked, walks that stopped, screens read too early, no screen at all
  for (const [n, R] of [['A', RA], ['B', RB], ['control', RC]]) if (R) for (const f of faultsOf(R.screens, R.meta)) fails.push(`${n}: ${f}`);
  if (!both.length) fails.push('no screen is in both runs: nothing was held against anything');
  const diffs = textDiff.length + onlyA.length + onlyB.length;
  if (diffs) fails.push(`${diffs} text differences (${textDiff.length} screens differ, ${onlyA.length} only in A, ${onlyB.length} only in B)`);
  for (const f of fails) lines.push(`✗ ${f}`);
  const sc = `${[...(inCases || ma.cases || [])].join(', ') || 'cases not recorded'} as ${[...(inTiers || ma.tiers || [])].join(', ') || 'tiers not recorded'}, ${inRoutes ? inRoutes.size : (ma.routes || []).length} routes, ${both.length} screens`;
  const tail = `${pix.over.length ? `. ${pix.over.length} screenshots differ in pixels: read the table above` : ''}${noRecord.length ? '. --allow-no-record: NOT a proof, a run holds no record of its capture logic' : ''}`;
  lines.push(fails.length ? `✗ not the same, or not proved, on the scope walked (${sc})${aside ? `. ${aside} more screens were set aside as noise` : ''}`
    : aside ? `✓ BUT READ: ${aside} screens set aside as the walk's own noise (${noiseDiff.length} that differ, ${noiseOnlyA.length} only in A, ${noiseOnlyB.length} only in B), each printed above with the three reads. They are not proved the same: read each, and walk the job of a screen only in A once more. The other words are the same on the scope walked, and on nothing else: ${sc}${tail}`
      : `✓ the same words on the scope walked, and on nothing else: ${sc}${tail}`);
  console.log(lines.join('\n'));
  process.exit(fails.length ? 1 : 0);
}

// ── check ──────────────────────────────────────────────────────────
// a kept capture read again with no browser: is it whole and sound (the baseline's closing, a checker's first look)
function check() {
  const d = pos[0]; if (!d) { console.log(USAGE); process.exit(2); }
  const R = loadRun(d); const m = R.meta;
  console.log(`${d}: ${Object.keys(R.screens).length} screens, dist digest ${m.dist_digest ? m.dist_digest.slice(0, 12) : 'not recorded'}, capture logic ${m.logic ?? 'not recorded'}, tool ${String(m.tool_sha1 || 'not recorded').slice(0, 8)}`);
  console.log(`  cases ${(m.cases || []).join(', ') || 'not recorded'}; tiers ${(m.tiers || []).join(', ') || 'not recorded'}; ${(m.routes || []).length} routes; read back ${(m.read_back || []).length} jobs, walked ${(m.walked || []).length}`);
  for (const l of summaryOf(R.screens, m)) console.log(l);
  const faults = faultsOf(R.screens, m);
  if (m.logic == null) faults.push('no record of the capture logic (a capture of an older tool)');
  // the jobs kept beside it, each held to its record
  const J = path.join(d, 'jobs');
  if (fs.existsSync(J)) for (const f of fs.readdirSync(J).filter((x) => x.endsWith('.json')).sort()) { const j = JSON.parse(fs.readFileSync(path.join(J, f), 'utf8')); if (!j.record) faults.push(`jobs/${f}: no record of what it was walked on`); else if (m.dist_digest && j.record.dist !== m.dist_digest) faults.push(`jobs/${f}: walked on another dist (${String(j.record.dist).slice(0, 12)})`); else if (j.record.logic !== m.logic) faults.push(`jobs/${f}: walked with capture logic ${j.record.logic}`); }
  for (const f of faults) console.log(`✗ ${f}`);
  console.log(faults.length ? '✗ not a sound capture' : '✓ a whole and sound capture: every route asked holds a screen, no walk stopped, no screen read too early');
  process.exit(faults.length ? 1 : 0);
}

// ── sizes ──────────────────────────────────────────────────────────
// the limit of the start-up load (KB raw): 803 KB on 9 December 2026, with a margin for the shell's own growth. The
// fault it is here for took it to 3,148 KB.
const START_UP_LIMIT_KB = 900;
const PRECACHE_LINE = 2 * 1024 * 1024;
// The cold open on an app route waits on the app core chunk and everything it imports statically, on the loading
// screen, and App.jsx reloads the page after CHUNK_WATCHDOG_MS (30 s). Its comment sizes that for about 730 KB gzip.
// From the first batch that reads the loader until the old generators retire, both content chunks ride there.
const COLD_OPEN_SIZED_FOR_KB_GZIP = 730;
function sizes() {
  const dist = pos[0]; if (!dist) { console.log(USAGE); process.exit(2); }
  const fails = [];
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/<(?:script[^>]*\ssrc|link[^>]*rel="(?:modulepreload|stylesheet)"[^>]*\shref)="\/?([^"]+\.(?:js|css))"/g)].map((m) => m[1]);
  const lost = new Set();
  const closure = (roots) => {
    const set = new Set();
    const walk = (f) => {
      if (set.has(f)) return;
      if (!fs.existsSync(path.join(dist, f))) { lost.add(f); return; }
      set.add(f);
      if (!f.endsWith('.js')) return;
      const src = fs.readFileSync(path.join(dist, f), 'utf8');
      // static imports only: import{..}from"./x.js" and import"./x.js" (a dynamic import("./x.js") is not followed)
      for (const m of src.matchAll(/(?:\bfrom\s*|\bimport\s*)["'](\.\/[^"']+\.js)["']/g)) walk(path.posix.join(path.posix.dirname(f), m[1]));
    };
    for (const r of roots) walk(r);
    return set;
  };
  const eager = closure(refs);
  const kb = (n) => `${(n / 1024).toFixed(2)} KB`;
  const sz = (f) => { const buf = fs.readFileSync(path.join(dist, f)); return [buf.length, zlib.gzipSync(buf, { level: 9 }).length]; };
  const sum = (set) => { let r = 0; let g = 0; for (const f of set) { const [x, y] = sz(f); r += x; g += y; } return [r, g]; };
  const [raw, gz] = sum(eager);
  console.log(`start-up load (index.html, its scripts, modulepreloads, stylesheets and their static imports): ${eager.size} files, ${kb(raw)} raw, ${kb(gz)} gzip`);
  for (const f of [...eager].sort()) { const [r, g] = sz(f); console.log(`    ${f} ${kb(r)} (${kb(g)} gzip)`); }
  // a file index.html names that is not in the dist, or no file at all: the load was not measured
  if (!refs.length) fails.push('index.html names no script and no stylesheet this tool can read: the start-up load was not measured');
  if (!eager.size) fails.push('the start-up load is empty: no file index.html names was found in the dist');
  const assets = fs.readdirSync(path.join(dist, 'assets'));
  for (const f of assets.filter((x) => /^(content|reading-content|readingCore)-.*\.js$/.test(x)).sort()) { const [r, g] = sz(`assets/${f}`); console.log(`content chunk ${f}: ${kb(r)} raw, ${kb(g)} gzip`); }
  // 1. where the one content file rides: known by its digest (the early slice has another). The digest is read from
  //    the tree this tool stands in: run it from the worktree the dist was built in.
  const digest = (() => { try { return String(JSON.parse(fs.readFileSync(path.join(APP, 'src', 'content', 'reading-content.json'), 'utf8')).digest || '').replace(/^sha256:/, ''); } catch { return ''; } })();
  if (!digest) fails.push('src/content/reading-content.json or its digest could not be read: the place of the content file is not checked');
  const holders = digest ? assets.filter((x) => x.endsWith('.js') && fs.readFileSync(path.join(dist, 'assets', x), 'utf8').includes(digest)) : [];
  const named = assets.filter((x) => /^reading-content-.*\.js$/.test(x));
  if (digest && !holders.length) {
    console.log(`the content file (digest ${digest.slice(0, 12)}, of the tree at ${APP}) is bundled in no chunk: no screen of this build reads the loader`);
    if (!opt['no-content-yet']) fails.push('no chunk named reading-content: this build bundles the content file nowhere (pass --no-content-yet only for a build in which no screen reads the loader yet)');
    if (named.length) fails.push(`a chunk is named reading-content (${named.join(', ')}) and does not hold the content file of this tree (digest ${digest.slice(0, 12)}). If the dist was built in another worktree, run sizes from that worktree`);
  } else if (digest) {
    console.log(`the content file (digest ${digest.slice(0, 12)}) rides in: ${holders.join(', ')}`);
    const stray = holders.filter((x) => !named.includes(x));
    if (!named.length) fails.push(`no chunk named reading-content: the content file was pulled into ${holders.join(', ')} (vite.config.js, the reading-content group)`);
    else if (stray.length) fails.push(`the content file also rides outside its chunk, in ${stray.join(', ')}`);
    if (holders.filter((x) => named.includes(x)).length > 1) fails.push(`more than one chunk named reading-content holds the content file: ${named.join(', ')}`);
  }
  // 2. the start-up load: no content file, no reading-content chunk, under the limit
  const early = [...eager].filter((f) => /reading-content/.test(f) || holders.includes(path.posix.basename(f)));
  if (early.length) fails.push(`the start-up load holds the content file or names a reading-content chunk: ${early.join(', ')}`);
  // the old content chunk (vite.config.js, the content group) loads with the app core, never at start: with L0's first
  // chunk rule the content file joined it and the whole of it loaded at start while the guard above stayed green (G1)
  const oldContent = [...eager].filter((f) => /^content-.*\.js$/.test(path.posix.basename(f)));
  if (oldContent.length) fails.push(`the start-up load holds a chunk named content: ${oldContent.join(', ')}. It loads with the app core (vite.config.js, the content group), never with the first screens`);
  console.log(`start-up load ${kb(raw)} raw against the limit of ${START_UP_LIMIT_KB} KB`);
  if (raw > START_UP_LIMIT_KB * 1024) fails.push(`the start-up load is ${kb(raw)} raw, over the limit of ${START_UP_LIMIT_KB} KB (it was 803 KB on 9 December 2026). If the shell grew for a reason, raise START_UP_LIMIT_KB in this tool on purpose`);
  // 3. the cold open on an app route: the start-up load and the app core with all it imports statically
  const core = assets.filter((x) => /^appCore-.*\.(js|css)$/.test(x)).map((x) => `assets/${x}`);
  if (!core.length) console.log('⚠ no appCore chunk in the dist (App.jsx loadAppCore): the cold open load was not measured. Not a failure: this measure only ever warns');
  else {
    const cold = closure([...eager, ...core]); const [cr, cg] = sum(cold); const only = [...cold].filter((f) => !eager.has(f)); const [or, og] = sum(only);
    console.log(`cold open on an app route (the start-up load, then the app core and its static imports): ${cold.size} files, ${kb(cr)} raw, ${kb(cg)} gzip. The app core's own part: ${only.length} files, ${kb(or)} raw, ${kb(og)} gzip`);
    for (const f of only.map((x) => [x, sz(x)]).sort((p, q) => q[1][0] - p[1][0]).slice(0, 6)) console.log(`    ${f[0]} ${kb(f[1][0])} (${kb(f[1][1])} gzip)`);
    if (og > COLD_OPEN_SIZED_FOR_KB_GZIP * 1024) console.log(`⚠ the app core's part is ${kb(og)} gzip: the 30 s watchdog of App.jsx (CHUNK_WATCHDOG_MS) is sized for about ${COLD_OPEN_SIZED_FOR_KB_GZIP} KB gzip. Not a failure: look at the watchdog while both content chunks ride here`);
  }
  // 4. The dev only parts of the content file (the owner: elementum.life stays the older version for everything). The
  //    data variable map marks the units only the design pass draws, the content tool writes them to a part of their
  //    own, and only code the live build drops imports it. A LIVE dist (no DevBar chunk) must hold no unit of such a
  //    part: not the file (known by its mark), and not the words of a unit of 40 letters or more. A dev dist carries
  //    the part in a chunk of its own, named after it, off the start-up load.
  const letters = (t) => t.replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\[ntr]/g, ' ').normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '');
  const devBuild = assets.some((x) => /^DevBar-.*\.js$/.test(x));
  const partsOf = (() => { try { const m = JSON.parse(fs.readFileSync(path.join(APP, 'src', 'content', 'reading-content.json'), 'utf8')); return Object.entries(m.parts || {}).map(([name, p]) => ({ name, ...p, data: JSON.parse(fs.readFileSync(path.join(APP, 'src', 'content', p.file), 'utf8')) })); } catch (e) { fails.push(`the parts of the content file could not be read (${String(e.message).slice(0, 80)}): the dev only words are not checked`); return []; } })();
  const jsFiles = assets.filter((x) => x.endsWith('.js')); const jsText = Object.fromEntries(jsFiles.map((x) => [x, fs.readFileSync(path.join(dist, 'assets', x), 'utf8')]));
  for (const p of partsOf.filter((x) => x.dev_only)) {
    const hold = jsFiles.filter((x) => p.data.mark && jsText[x].includes(p.data.mark));
    if (!p.data.mark) fails.push(`the dev only part "${p.name}" has no mark: build it again (node tools/build-reading-content.mjs)`);
    if (!devBuild) {
      // a live dist: none of it
      const all = letters(Object.values(jsText).join('|') + '|' + html); const found = []; let n = 0;
      for (const signs of Object.values(p.data.variables)) for (const members of Object.values(signs)) for (const forms of Object.values(members)) for (const alts of Object.values(forms)) for (const w of Object.values(alts)) { const L = letters(w); if (L.length >= 40) { n++; if (all.includes(L)) found.push(w); } }
      console.log(`a live dist (no DevBar chunk). The dev only part "${p.name}" (${p.units} units, ${p.file}): ${hold.length ? `IN ${hold.join(', ')}` : 'the file is in no chunk'}, ${found.length} of its ${n} units of 40 letters or more are in the dist as words`);
      if (hold.length) fails.push(`the live dist holds the dev only part "${p.name}" in ${hold.join(', ')}: a function the live build reaches reads through src/content/readingContentDev.js. A dev only unit is read there only by code the live build drops`);
      if (found.length) fails.push(`the live dist holds the words of ${found.length} dev only units, the first: ${JSON.stringify(found[0].slice(0, 70))}`);
    } else {
      const eagerHold = [...eager].filter((x) => hold.includes(path.posix.basename(x)));
      const coreSet = core.length ? closure(core) : new Set(); const inCore = hold.some((x) => coreSet.has(`assets/${x}`));
      console.log(`a dev dist (it has a DevBar chunk). The dev only part "${p.name}" (${p.units} units) rides in: ${hold.join(', ') || 'no chunk'}${hold.length ? ` (${hold.map((x) => kb(sz(`assets/${x}`)[0])).join(', ')} raw, ${hold.map((x) => kb(sz(`assets/${x}`)[1])).join(', ')} gzip). In the app core's static imports: ${inCore ? 'yes' : 'no'}` : ''}`);
      if (eagerHold.length) fails.push(`the start-up load holds the dev only part "${p.name}": ${eagerHold.join(', ')}`);
      if (hold.length > 1) fails.push(`the dev only part "${p.name}" rides in more than one chunk: ${hold.join(', ')}`);
      if (hold.some((x) => !new RegExp(`^reading-${p.name}-`).test(x))) fails.push(`the dev only part "${p.name}" rides in ${hold.join(', ')}, not in a chunk of its own named reading-${p.name} (vite.config.js)`);
    }
  }
  if (lost.size) fails.push(`${lost.size} files named by index.html or imported by a chunk are not in the dist: ${[...lost].slice(0, 5).join(', ')}${lost.size > 5 ? ' …' : ''}. The loads above are not whole`);
  // 5. no precached file over 2 MiB
  const swf = path.join(dist, 'sw.js');
  const pre = fs.existsSync(swf) ? [...new Set([...fs.readFileSync(swf, 'utf8').matchAll(/url:\s*["']([^"']+)["']/g)].map((m) => m[1]))].filter((u) => fs.existsSync(path.join(dist, u))) : null;
  if (!pre || !pre.length) fails.push('no precache list was read from sw.js: the 2 MiB line is not checked');
  else {
    const big = pre.map((u) => [u, fs.statSync(path.join(dist, u)).size]).sort((x, y) => y[1] - x[1]);
    console.log(`precached by the service worker: ${pre.length} files, the largest ${big[0][0]} ${kb(big[0][1])} (the line is ${kb(PRECACHE_LINE)}, 2 MiB)`);
    for (const [u, n] of big.filter(([, n]) => n > PRECACHE_LINE)) fails.push(`${u} is ${kb(n)}, over 2 MiB: split it (work/21/PLAN.md section 4)`);
  }
  if (fails.length) { for (const f of fails) console.log(`✗ ${f}`); process.exit(1); }
  console.log(holders.length ? '✓ the content file rides alone in its reading-content chunk, off the start-up load, and every precached file is under 2 MiB' : '✓ the start-up load is under its limit and every precached file is under 2 MiB (--no-content-yet: the content file is not bundled)');
}

if (cmd === 'capture') await capture();
else if (cmd === 'compare') await compare();
else if (cmd === 'check') check();
else if (cmd === 'sizes') sizes();
else { console.log(USAGE); process.exit(2); }
