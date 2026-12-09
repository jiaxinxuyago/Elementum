// ===================================================================
// ELEMENTUM · qa-words-same.selftest — the proof tool held to its own rules, with no browser (B26 L0 part 6)
// ===================================================================
// Hand made runs in a temp folder, the tool run on them, its exit code and its words read. Each test names the
// finding of the check of L0 it holds (work/28/L0check/CHECK.md): M1 the control forgave a real difference, M2 a
// route not walked was silent, M3 a kept job was read back with no check, S5 an empty run passed, S6 sizes passed
// a dist whose files were not found. And of its second check (CHECK2.md): a control that is no second walk of A's
// bytes or of another scope is refused, the screens set aside are counted on the last line, a run with no record of
// its capture logic is refused, CAPTURE_LOGIC is pinned to the sha1 of the walk code, a job with a route that stopped
// or did not open is not read back. And of the dev only part of the content file (9 December): sizes fails a live
// dist that holds a unit the map marks dev only. In npm run check.
//   node tools/qa-words-same.selftest.mjs
//   QWS_TOOL=<path to another qa-words-same.mjs> node tools/qa-words-same.selftest.mjs   (to hold an older tool)
// ===================================================================
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TOOL = path.resolve(process.env.QWS_TOOL || path.join(HERE, 'qa-words-same.mjs'));
const SRC = fs.readFileSync(TOOL, 'utf8');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'qws-selftest-'));
const sha = (s) => crypto.createHash('sha1').update(s).digest('hex');
const run = (...args) => { const r = spawnSync(process.execPath, [TOOL, ...args], { cwd: path.dirname(path.dirname(TOOL)), encoding: 'utf8' }); return { code: r.status, out: `${r.stdout || ''}${r.stderr || ''}` }; };
let n = 0; let bad = 0;
const test = (name, ok, r) => { n++; if (ok) { console.log(`  ✓ ${name}`); return; } bad++; console.log(`  ✗ ${name}${r ? `\n      exit ${r.code}\n${r.out.split('\n').slice(0, 14).map((l) => `      | ${l}`).join('\n')}` : ''}`); };

// a hand made run: screens by key, and the meta of a capture
const KEY = 'c08|free|app-reading|';
const scr = (key, text, extra = {}) => { const [c, t, r, steps] = key.split('|'); return [key, { case: c, tier: t, root: r, steps: steps ? steps.split(' > ') : [], depth: 0, route: r, leaf: null, screen: null, sheet: null, pages: [], text, labels: '', sig: sha(text), ...extra }]; };
// (a folder named B is a walk of the batch's bytes, any other of main's: a control must be a second walk of A's bytes)
const LOGIC = Number((/const CAPTURE_LOGIC = (\d+);/.exec(SRC) || [])[1]);
const mk = (name, screens, meta = {}) => { const d = path.join(TMP, name); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'screens.json'), JSON.stringify(Object.fromEntries(screens))); const m = { tool: 'hand made', logic: LOGIC || 6, dist_digest: /\/B\d*$/.test(name) ? 'b'.repeat(40) : 'a'.repeat(40), cases: ['c08'], tiers: ['free'], routes: ['app-reading'], depth: 1, deep: ['c08'], max_states: 120, untried_at_cap: {}, never_tapped: [], ...meta }; for (const k of Object.keys(m)) if (m[k] === undefined) delete m[k]; fs.writeFileSync(path.join(d, 'meta.json'), JSON.stringify(m)); return d; };
const OAK = 'YOUR READING\nYOU ARE\nThe Oak\nat 10:00'; const ELM = OAK.replace('Oak', 'Elm'); const OAK2 = OAK.replace('10:00', '10:01');
const START = scr('c08|free|app-today|', 'TODAY'); const TWO = { routes: ['app-today', 'app-reading'] };

console.log('M1. with a control, a real difference stands');
{
  const DEEP = 'c08|free|app-reading|button:Open#0';
  const A = mk('m1a/A', [START, scr(KEY, 'READING'), scr(DEEP, OAK)], TWO); const B = mk('m1a/B', [START, scr(KEY, 'READING'), scr(DEEP, ELM)], TWO); const C = mk('m1a/C', [START, scr(KEY, 'READING')], TWO);
  const r = run('compare', A, B, '--control', C);
  test('A reads The Oak, B reads The Elm, the control never met the screen: exit 1 and the screen named', r.code === 1 && /text differs:[\s\S]*c08\|free\|app-reading\|button:Open#0/.test(r.out) && !/✓/.test(r.out), r);
}
{
  const A = mk('m1b/A', [scr(KEY, OAK)]); const B = mk('m1b/B', [scr(KEY, ELM)]); const C = mk('m1b/C', [scr(KEY, OAK2)]);
  const r = run('compare', A, B, '--control', C);
  test('the control differs from A in a clock line only, B in the reading word: exit 1', r.code === 1 && /text differs:[\s\S]*The Elm/.test(r.out), r);
}
{
  const A = mk('m1c/A', [scr(KEY, OAK)]); const B = mk('m1c/B', [scr(KEY, OAK2)]); const C = mk('m1c/C', [scr(KEY, OAK2)]);
  const r = run('compare', A, B, '--control', C);
  test('B reads what the control reads (a clock line): set aside, exit 0, and printed by name with the three reads', r.code === 0 && /set aside[\s\S]*c08\|free\|app-reading\|: A "[^\n]*10:00[^\n]*B "[^\n]*10:01[^\n]*control "[^\n]*10:01/.test(r.out), r);
  test('and the last line is no bare tick: it counts the screen set aside and says to read it', /✓ BUT READ: 1 screens set aside as the walk's own noise \(1 that differ, 0 only in A, 0 only in B\)/.test(r.out) && !/\n✓ the same words/.test(r.out), r);
}
{
  const X = scr('c08|free|app-reading|button:More#0', 'MORE');
  const A = mk('m1d/A', [scr(KEY, OAK), X]); const B = mk('m1d/B', [scr(KEY, OAK)]); const C = mk('m1d/C', [scr(KEY, OAK)]); const C2 = mk('m1d/C2', [scr(KEY, OAK), X]);
  let r = run('compare', A, B, '--control', C);
  test('B lost a screen and the control lost it too: set aside, and printed by name', r.code === 0 && /set aside[\s\S]*c08\|free\|app-reading\|button:More#0: A "MORE" B has no such screen control has no such screen/.test(r.out), r);
  r = run('compare', A, B, '--control', C2);
  test('B lost a screen the control holds: exit 1 and the screen named', r.code === 1 && /only in A:[\s\S]*button:More#0/.test(r.out), r);
  r = run('compare', B, A, '--control', C);
  test('B holds a screen A and the control lack: exit 1', r.code === 1 && /only in B:[\s\S]*button:More#0/.test(r.out), r);
}

console.log('M2. a route asked for and not walked is no silent pass');
{
  const meta = { routes: ['app-reading', 'compat-reveal'] };
  const A = mk('m2a/A', [scr(KEY, OAK)], meta); const B = mk('m2a/B', [scr(KEY, OAK)], meta);
  let r = run('compare', A, B);
  test('compare: both runs asked for compat-reveal and hold no screen of it: exit 1 and the route named', r.code === 1 && /c08\|free\|compat-reveal: asked for and not walked/.test(r.out), r);
  r = run('check', A);
  test('check: the same run is not a sound capture: exit 1', r.code === 1 && /compat-reveal: asked for and not walked/.test(r.out), r);
  const D = mk('m2a/D', [scr(KEY, OAK)], { stopped: [{ job: 'c08|free|app-reading', why: 'Error: page crashed' }] });
  r = run('check', D);
  test('check: a run whose walk of a route stopped: exit 1 and the route named', r.code === 1 && /c08\|free\|app-reading: the walk stopped: Error: page crashed/.test(r.out), r);
  const E = mk('m2a/E', [scr(KEY, OAK)], { routes: ['app-reading', 'upgrade-welcome'], not_reachable: [{ route: 'upgrade-welcome', why: 'a dev hook' }] });
  r = run('check', E);
  test('check: a start this build cannot have is named NOT WALKED and is no failure', r.code === 0 && /NOT WALKED on this build: upgrade-welcome/.test(r.out), r);
}

console.log('M3. a kept job is read back only when its record matches');
if (!/opt\.dry/.test(SRC)) test('the tool has --dry (the plan of a capture with no browser): without it a kept job cannot be held to anything', false);
else {
  const dist = path.join(TMP, 'm3/dist'); fs.mkdirSync(path.join(dist, 'assets'), { recursive: true }); fs.writeFileSync(path.join(dist, 'index.html'), '<html>one</html>'); fs.writeFileSync(path.join(dist, 'assets', 'a.js'), 'export const a = 1;');
  const out = path.join(TMP, 'm3/out'); const args = ['capture', '--dist', dist, '--out', out, '--cases', 'c08', '--tiers', 'free', '--routes', 'app-today,app-day', '--dry'];
  let r = run(...args);
  const m = /a job of c08 free is read back when its record is (\{.*\})/.exec(r.out);
  test('--dry starts no browser, says what will be walked and the record a kept job needs', r.code === 0 && /c08 free: walked \(no kept job\)/.test(r.out) && Boolean(m) && /no browser started/.test(r.out), r);
  if (m) {
    const want = JSON.parse(m[1]); const jf = path.join(out, 'jobs', 'c08__free.json'); fs.mkdirSync(path.dirname(jf), { recursive: true });
    const job = (record) => fs.writeFileSync(jf, JSON.stringify({ ...(record ? { record } : {}), screens: Object.fromEntries([scr('c08|free|app-today|', 'TODAY'), scr('c08|free|app-day|', 'DAY')]), info: {}, log: [], timeouts: 0 }));
    job(want); r = run(...args);
    test('a job with the record of this dist, this scope and this logic is read back', /c08 free: read back from jobs\//.test(r.out) && /1 cases and tiers read back, 0 to walk/.test(r.out), r);
    job(null); r = run(...args);
    test('a job with no record is walked again (a missing record never means safe)', /c08 free: walked again[^\n]*holds no record/.test(r.out) && /0 cases and tiers read back, 1 to walk/.test(r.out), r);
    job({ ...want, logic: want.logic - 1 }); r = run(...args);
    test('a job of another capture logic is walked again', /c08 free: walked again[^\n]*capture logic/.test(r.out), r);
    job(want); r = run(...args.map((x) => (x === 'app-today,app-day' ? 'app-today,app-day,app-month' : x)));
    test('a job walked with other routes is walked again', /c08 free: walked again[^\n]*other routes/.test(r.out), r);
    r = run(...args, '--max-states', '200');
    test('a job walked with another cap is walked again', /c08 free: walked again[^\n]*max states/.test(r.out), r);
    // CHECK2 6: a job with a route that stopped or did not open is no finished walk
    const jobWith = (info) => fs.writeFileSync(jf, JSON.stringify({ record: want, screens: Object.fromEntries([scr('c08|free|app-today|', 'TODAY')]), info, log: [], timeouts: 0 }));
    jobWith({ 'c08|free|app-day': { screens: 0, untried: 0, never: [], not_opened: 'it does not show "DAY"' } }); r = run(...args);
    test('a kept job with a route that did not open is walked again', /c08 free: walked again[^\n]*not a finished walk[^\n]*app-day did not open/.test(r.out) && /0 cases and tiers read back, 1 to walk/.test(r.out), r);
    jobWith({ 'c08|free|app-day': { screens: 3, untried: 0, never: [], stopped: 'Error: page crashed' } }); r = run(...args);
    test('a kept job with a route whose walk stopped is walked again', /c08 free: walked again[^\n]*not a finished walk[^\n]*app-day stopped/.test(r.out), r);
    // CHECK2 5: the plan names the tool that walked a job
    fs.writeFileSync(jf, JSON.stringify({ record: { ...want, tool_sha1: 'f'.repeat(40), taken: '2026-12-09T00:00:00.000Z' }, screens: Object.fromEntries([scr('c08|free|app-today|', 'TODAY'), scr('c08|free|app-day|', 'DAY')]), info: {}, log: [], timeouts: 0 })); r = run(...args);
    test('a job walked by another tool of the same capture logic is read back, and the plan names that tool', /c08 free: read back from jobs\/[^\n]*by the tool ffffffff, NOT this tool/.test(r.out), r);
    job(want);
    fs.writeFileSync(path.join(dist, 'assets', 'a.js'), 'export const a = 2;'); r = run(...args);
    test('the dist rebuilt into the same folder (one byte moved): the kept job is walked again', /c08 free: walked again[^\n]*another dist/.test(r.out) && /0 cases and tiers read back, 1 to walk/.test(r.out), r);
  }
}

console.log('CHECK2 1 and 2. a control that is no second walk of A\'s bytes with A\'s scope is refused');
{
  const A = mk('c1/A', [scr(KEY, OAK)]); const B = mk('c1/B', [scr(KEY, ELM)]);
  let r = run('compare', A, B, '--control', mk('c1/B2', [scr(KEY, ELM)]));
  test('the control is a walk of B\'s bytes: refused, Oak against Elm stands, exit 1', r.code === 1 && /the control is refused[^\n]*other bytes than A/.test(r.out) && /text differs:[\s\S]*The Elm/.test(r.out) && !/✓/.test(r.out), r);
  r = run('compare', A, B, '--control', B);
  test('the folder of B given as the control: refused, exit 1', r.code === 1 && /the control is refused/.test(r.out) && !/✓/.test(r.out), r);
  r = run('compare', A, B, '--control', mk('c1/C0', [scr(KEY, ELM)], { dist_digest: undefined }));
  test('a control with no digest of its dist: refused, exit 1', r.code === 1 && /the control is refused[^\n]*holds no digest/.test(r.out) && !/✓/.test(r.out), r);
  r = run('compare', A, mk('c1/A2', [scr(KEY, OAK)]), '--control', A);
  test('the folder of A given as the control: refused even when the words agree', r.code === 1 && /the control is refused[^\n]*folder of A itself/.test(r.out), r);
  const X = scr('c08|free|app-reading|button:More#0', 'MORE');
  const A3 = mk('c2/A', [scr(KEY, OAK), X]); const B3 = mk('c2/B', [scr(KEY, OAK)]);
  r = run('compare', A3, B3, '--control', mk('c2/C', [scr(KEY, OAK)], { max_states: 1 }));
  test('a control walked with a smaller cap lacks the screen B lost: refused, the lost screen stands, exit 1', r.code === 1 && /the control is refused[^\n]*another scope/.test(r.out) && /only in A:[\s\S]*button:More#0/.test(r.out), r);
  r = run('compare', A3, B3, '--control', mk('c2/C2', [scr(KEY, OAK)], { routes: ['app-reading', 'app-today'] }));
  test('a control walked with other routes: refused, exit 1', r.code === 1 && /the control is refused[^\n]*another scope/.test(r.out), r);
  r = run('compare', A3, B3, '--control', mk('c2/C3', [scr(KEY, OAK)]));
  test('a true control (A\'s bytes, A\'s scope) that lost the screen too: set aside, exit 0, counted on the last line', r.code === 0 && /✓ BUT READ: 1 screens set aside[^\n]*0 that differ, 1 only in A, 0 only in B/.test(r.out), r);
}

console.log('CHECK2 4. a run with no record of its capture logic is not held against another');
{
  const A = mk('c4/A', [scr(KEY, OAK)]); const O = mk('c4/O', [scr(KEY, OAK)], { logic: undefined });
  let r = run('compare', A, O);
  test('the words agree, one run holds no record of its capture logic: exit 1', r.code === 1 && /holds no record of the capture logic/.test(r.out) && !/✓/.test(r.out), r);
  r = run('compare', A, O, '--allow-no-record');
  test('--allow-no-record holds it, with a loud line and a last line that says it is no proof', r.code === 0 && /⚠⚠ --allow-no-record[^\n]*NO RECORD/.test(r.out) && /✓[^\n]*--allow-no-record: NOT a proof/.test(r.out), r);
}

console.log('CHECK2 5. CAPTURE_LOGIC is held to the code that walks');
{
  // The sha1 of the walk code (the text between the tool's "walk code" marks) for each capture logic number. When the
  // walk code changes: bump CAPTURE_LOGIC in the tool, and add the new number with the new sha1 here. Never change
  // the sha1 of a number that has walked.
  const PINS = { 6: 'e8c64dbd519d7b23a8975a21d288e5dea13f28e5' };
  const parts = [...SRC.matchAll(/^ *\/\/ ── walk code: begin[^\n]*\n([\s\S]*?)^ *\/\/ ── walk code: end ──\n/gm)].map((m) => m[1]);
  const got = parts.length ? crypto.createHash('sha1').update(parts.join('')).digest('hex') : null;
  test('the tool marks its walk code (four parts: the cases, the starts, the page library, the walking functions of capture)', parts.length === 4 && /const CASES = /.test(parts[0]) && /const SCRIPTED = /.test(parts[1]) && /const PAGE_LIB = /.test(parts[2]) && /async function walkRoute/.test(parts[3]) && /async function settle/.test(parts[3]));
  test(`CAPTURE_LOGIC ${LOGIC} is pinned, and the walk code has the sha1 pinned for it (${String(got).slice(0, 12)})`, Boolean(PINS[LOGIC]) && got === PINS[LOGIC], { code: '-', out: PINS[LOGIC] ? `the walk code changed (sha1 ${got}) and CAPTURE_LOGIC is still ${LOGIC}.\nBump CAPTURE_LOGIC in tools/qa-words-same.mjs and pin the new number with this sha1 in PINS of the self test.\nKept jobs of the old walk are then walked again, as they must be.` : `CAPTURE_LOGIC ${LOGIC} has no pin: add it to PINS with the sha1 ${got}` });
  // the taps never made (S4), held by its own words: the list and its rule are read from the walk code
  const never = (() => { try { const a = /const NEVER = (\/.*\/i);/.exec(SRC)[1]; const b = /const never = (\(full\) => .*);/.exec(SRC)[1]; return new Function(`const NEVER = ${a}; return ${b};`)(); } catch { return null; } })();
  if (!never) test('the never list can be read from the tool', false);
  else {
    const yes = ['Sign out', 'Delete my account', 'Send reset link', 'Send the email again', 'Continue to checkout', 'Share to TikTok', 'Copy link', 'Save image', 'Restore purchase', '$9.99 a month', 'Founding pass · ¥68'];
    const no = ['Continue', 'Your life chapters', 'Payment and plans', 'The reset of a season begins here, and the old order gives way to it', 'x'.repeat(30) + ' send ' + 'x'.repeat(30), 'Resend', 'Forgetful by nature'];
    test(`the never list keeps these labels from a tap: ${yes.join(', ')}`, yes.every((x) => never(x)), { code: '-', out: `tapped: ${yes.filter((x) => !never(x)).join(', ')}` });
    test('and not a label that holds such a word inside another word, a reading line longer than a button, or a plain button', no.every((x) => !never(x)), { code: '-', out: `never tapped: ${no.filter((x) => never(x)).join(', ')}` });
    test('known and left: a line of 60 characters at most that holds such a word is still never tapped (the capture names it in its log)', never('The reset of a season begins here'));
  }
  // placeholders, field values and the clearing of sessionStorage are read in a page: they stand in the walk code,
  // so the pin above turns red when any of them is taken out with no bump
  test('placeholders, field values and the clearing of sessionStorage stand in the walk code the pin holds', /\[placeholder\]/.test(parts[2] || '') && /labels\.push\(`value=/.test(parts[2] || '') && /sessionStorage\.clear\(\)/.test(parts[3] || ''));
}

console.log('S5. an empty or broken run does not pass');
{
  const A = mk('s5/A', []); const B = mk('s5/B', []);
  let r = run('compare', A, B);
  test('compare of two runs with no screen: exit 1', r.code === 1 && !/✓ the same words/.test(r.out), r);
  const C = mk('s5/C', [scr(KEY, OAK)], { routes: ['app-reading'] }); const D = mk('s5/D', [scr('c13|free|app-reading|', OAK)], { cases: ['c13'] });
  r = run('compare', C, D);
  test('compare of two runs with no screen in common: exit 1', r.code === 1, r);
  const L5 = mk('s5/L5', [scr(KEY, OAK)], { logic: (LOGIC || 6) - 1 }); r = run('compare', C, L5);
  test('compare of runs of different capture logic: exit 1', r.code === 1 && /different capture logic/.test(r.out), r);
  r = run('compare', C, mk('s5/C2', [scr(KEY, OAK)]));
  test('and two sound runs with the same words pass, the last line naming the scope', r.code === 0 && /✓ the same words on the scope walked, and on nothing else: c08 as free, 1 routes, 1 screens/.test(r.out), r);
}

console.log('S6. sizes does not pass a dist whose files it cannot find');
{
  const dist = path.join(TMP, 's6/dist'); fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'index.html'), '<script type="module" crossorigin src="/app/assets/index-x.js"></script>');
  fs.writeFileSync(path.join(dist, 'assets', 'index-x.js'), 'console.log(1)'); fs.writeFileSync(path.join(dist, 'assets', 'appCore-x.js'), 'console.log(2)');
  fs.writeFileSync(path.join(dist, 'sw.js'), 'self.x=[{url:"assets/index-x.js",revision:null}]');
  const r = run('sizes', dist, '--no-content-yet');
  test('index.html names a script under another path: exit 1 and the file named', r.code === 1 && /not in the dist|start-up load is empty/.test(r.out), r);
}

console.log('G1. sizes fails a start-up load that holds a chunk named content');
{
  const dist = path.join(TMP, 'g1/dist'); fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'index.html'), '<script type="module" crossorigin src="/assets/index-x.js"></script>');
  fs.writeFileSync(path.join(dist, 'assets', 'index-x.js'), 'import"./content-x.js";console.log(1)'); fs.writeFileSync(path.join(dist, 'assets', 'content-x.js'), 'console.log(2)');
  fs.writeFileSync(path.join(dist, 'sw.js'), 'self.x=[{url:"assets/index-x.js",revision:null}]');
  const r = run('sizes', dist, '--no-content-yet');
  test('the first screens import the content chunk statically: exit 1 and the chunk named', r.code === 1 && /the start-up load holds a chunk named content: assets\/content-x\.js/.test(r.out), r);
}

console.log('The dev only part. sizes fails a live dist that holds a unit the map marks dev only');
{
  // the dev only part of the tree the tool stands in, and a hand made live dist (no DevBar chunk) with and without it
  const devFile = path.join(path.dirname(path.dirname(TOOL)), 'src', 'content', 'reading-content.dev.json');
  let dev = null; try { dev = JSON.parse(fs.readFileSync(devFile, 'utf8')); } catch { /* an older tree */ }
  if (!dev) test('the tree holds src/content/reading-content.dev.json (the dev only part of the content file)', false);
  else {
    const long = (() => { for (const signs of Object.values(dev.variables)) for (const members of Object.values(signs)) for (const forms of Object.values(members)) for (const alts of Object.values(forms)) for (const w of Object.values(alts)) if (w.replace(/[^\p{L}]/gu, '').length >= 60 && !/[{}`\\]/.test(w)) return w; return null; })();
    const mkDist = (name, extra) => { const d = path.join(TMP, name); fs.mkdirSync(path.join(d, 'assets'), { recursive: true }); fs.writeFileSync(path.join(d, 'index.html'), '<script type="module" crossorigin src="/assets/index-x.js"></script>'); fs.writeFileSync(path.join(d, 'assets', 'index-x.js'), 'console.log(1)'); fs.writeFileSync(path.join(d, 'assets', 'appCore-x.js'), 'console.log(2)'); fs.writeFileSync(path.join(d, 'sw.js'), 'self.x=[{url:"assets/index-x.js",revision:null}]'); for (const [n, t] of Object.entries(extra)) fs.writeFileSync(path.join(d, 'assets', n), t); return d; };
    let r = run('sizes', mkDist('dp/clean', {}), '--no-content-yet');
    test('a live dist with no dev only unit: the gate says so and does not fail on it', /a live dist \(no DevBar chunk\)[^\n]*the file is in no chunk, 0 of its/.test(r.out) && !/holds the dev only part|holds the words of/.test(r.out), r);
    r = run('sizes', mkDist('dp/file', { 'lazy-x.js': `var e={mark:"${dev.mark}"}` }), '--no-content-yet');
    test('a live dist with the dev only file in a chunk: exit 1 and the chunk named', r.code === 1 && /the live dist holds the dev only part "dev" in lazy-x\.js/.test(r.out), r);
    r = run('sizes', mkDist('dp/words', { 'lazy-x.js': `var t=\`${long}\`` }), '--no-content-yet');
    test('a live dist with the words of one dev only unit typed in a chunk: exit 1', Boolean(long) && r.code === 1 && /the live dist holds the words of 1 dev only units/.test(r.out), r);
    r = run('sizes', mkDist('dp/devbuild', { 'DevBar-x.js': 'console.log(3)', 'reading-dev-x.js': `var e={mark:"${dev.mark}"}` }), '--no-content-yet');
    test('a dev dist (it has a DevBar chunk) may hold it, in a chunk of its own named reading-dev', /a dev dist[^\n]*rides in: reading-dev-x\.js/.test(r.out) && !/holds the dev only part|not in a chunk of its own/.test(r.out), r);
    r = run('sizes', mkDist('dp/devwrong', { 'DevBar-x.js': 'console.log(3)', 'content-x.js': `var e={mark:"${dev.mark}"}` }), '--no-content-yet');
    test('a dev dist that holds it in another chunk: exit 1', r.code === 1 && /not in a chunk of its own named reading-dev/.test(r.out), r);
  }
}

fs.rmSync(TMP, { recursive: true, force: true });
console.log(bad ? `✗ qa-words-same selftest: ${bad} of ${n} tests failed (tool ${TOOL})` : `✓ qa-words-same selftest: ${n} tests pass`);
process.exit(bad ? 1 : 0);
