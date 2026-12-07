// ===================================================================
// ELEMENTUM · the Schema tab sweep (dev tooling, not shipped)
// ===================================================================
// Proves the dev bar's Schema tab names the page that is on screen, for every page
// template of the data variable map (Reading/Database/datamap, read here through its
// slim copy src/components/dev/dataVarMap.generated.json).
//
// What it walks:
//   · two charts in full at three tiers, at a frame of 390 x 844 (six runs)
//   · short runs for what those charts never show (two readers with no birth hour,
//     whose Late Chapter is a gap, and a reader who meets the year sign)
//   · the readers that pack blocks onto pages by the height of the screen (Life
//     Chapters, the domains, Stars, the Blueprint, the Almanac, compatibility) again
//     at a frame of 390 x 667 and of 390 x 600, where the pages break in other places
//   · fixed cases, always run (those the buddy checks of 2026-12-04 found):
//     the address with no hash, two more the app has to read, and every older link
//     of ROUTE_ALIAS (read out of src/App.jsx, never a copied list), each opened cold.
//     The month reading at 667 on a pinned date, Life Chapters at 667 on a pinned date
//   · eight more fixed cases, one for each page the census read from code and nobody had
//     walked: the meetings page of a year's zodiac reading (a chart born in a 丙午 year, on a
//     pinned date in the 丙午 year 2026), the profile, the sign-in sheet (a tap on the profile,
//     no form is filled in or sent), the Mentor, the returning welcome (the dev hook
//     __welcomeSeeker), and three that have no dev hook: the error screen, the purchase
//     ceremony and the password recovery sheet. Those three are shown through React's own
//     tree in the dev build (reactReach, below). Nothing is signed in, bought or sent
//   · the tab itself: one run in a 1280 wide window that opens the Schema tab and
//     holds what it draws against the hook: the pages, and the words of every row
//     at eleven stops, and after twenty-one changes of route between pages told by the
//     route alone (a tab that falls behind the screen fails)
//
// At every stop it asks window.__schemaPage() (the dev hook of src/devtools.js) what
// the tab would show, and fails the stop when:
//   · no page id comes back, or the tab bar is offered as the page
//   · the id is not the page the walk reached. A route or a sheet has one exact id.
//     A card of a reader is told by the sweep's own eyes (the classes and headings on
//     the card, never signal.test): the first block must be the tab's first page, and
//     the tab may name no page whose block is not on the card. So two pages swapped
//     inside a reader fail.
//   · a sheet is open and the page under it is not named
//   · a page with fields in the map shows no rows
//   · a page told by its route or its screen alone (no selector, text, part guide or reader in
//     its test: the first run steps, the profile, the birth chart, the Mentor, the Codex hub)
//     shows nothing of its own: none of its fields is found on the page and none of its fixed
//     labels is read on it. The tab would name such a page on an empty screen too, so the
//     route alone is no proof. When no field of the page is due at the tier of the run, or
//     none has a path, and no label is read, the stop is no fault: the page is listed as
//     "unseen" with the reason, apart from the passes
//   · a row has no variable, no axis or no count (a number or a date has the axis
//     NONE and prints "no axis", which passes)
//   · a card of Life Chapters holds a chapter's reading ("The energy", "Underneath",
//     "Working with it") and no row lists its variable
//   · a second block lists a row whose element is not on the card, or a row of a
//     chapter's reading where the card holds no such heading of a chapter
//   · the tab calls a card a continuation of its reader's reading (the hook's mark
//     `continued`) and the sweep does not see for itself that the card holds a lock or
//     nothing but labels, or the page named is not the reader's opening template, or a
//     row is listed that is not on the card. Any other card with no page fails.
//     The continuation cards met are listed in the report.
// A stop is tried up to three times, since a screen may still be arriving.
// A page error, and a step the walk could not make, fail the sweep too.
//
// Pages the census read from code (from_code) each have a fixed case now, so with the run
// `fixed` none is left "not walked". The report marks them "read from code, stood on by
// this sweep". If React's tree can no longer be read (reactReach), the page falls back to
// "not walked" with a note, and the sweep does not fail for it.
//
// Output: tools/qa-output/schema/latest/report.json, one line a page, and a total on
// the last line. Exit 0 when every walked page passed and none was missed, 1 otherwise.
// A short form (SCHEMA_RUNS) always exits 1, since the pages it does not walk count as
// missed: read "failed" on its last line, never the exit code.
//
// Run with a dev server up, new design on (the default of the dev server):
//   QA_BASE=http://localhost:5199/ node tools/qa-schema-sweep.mjs
//   SCHEMA_RUNS=ref:advisor,b:free:667,fixed,tab   only those runs (chart:tier, with :667 for the short frame)
//   SCHEMA_PAR=2   runs at once
// In the cloud container Playwright needs the launch patch:
//   node --import <scratchpad>/pwpatch.mjs tools/qa-schema-sweep.mjs
// ===================================================================

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = process.env.QA_BASE || 'http://localhost:5173/';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'qa-output', 'schema', 'latest');
const MAP = JSON.parse(fs.readFileSync(path.join(HERE, '..', 'src', 'components', 'dev', 'dataVarMap.generated.json'), 'utf8'));
const PAGE = Object.fromEntries(MAP.pages.map((p) => [p.id, p]));
// The app's own table of older links, read out of its source so no copy can fall behind.
const APP_SRC = fs.readFileSync(path.join(HERE, '..', 'src', 'App.jsx'), 'utf8');
const OLD_LINKS = [...((APP_SRC.match(/const ROUTE_ALIAS = \{([\s\S]*?)\n\};/) || [])[1] || '').matchAll(/'([a-z0-9-]+)':\s*'([a-z0-9-]+)'/g)].map((m) => [m[1], m[2]]);
const ROUTE_PAGE = { 'app-reading': 'reading.catalogue', 'app-pillars': 'profile.chart', 'app-guidance': 'guidance.hub', 'app-today': 'almanac.hub' };   // the page a route opens on
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CHARTS = {
  ref: { year: 1995, month: 4, day: 29, hour: 18 },          // the reference chart, a Yang Metal Day Master
  b: { year: 1990, month: 9, day: 17, hour: 5 },
  meet: { year: 1966, month: 6, day: 15, hour: 10 },         // born in a 丙午 year: the year's zodiac reading has a meetings part
  nohour: { year: 1995, month: 5, day: 5, hour: null, hourUnknown: true },     // no birth hour: the Late Chapter is a gap
  nohour2: { year: 1968, month: 12, day: 25, hour: null, hourUnknown: true },
  bal: { year: 1995, month: 5, day: 13, hour: 16 },          // a balanced chart: the one the fixed cases stand on
};
const SHORT = ['meet', 'nohour', 'nohour2'];   // charts walked for a few pages only
const PERSON = { ref: { year: 1995, month: 5, day: 5, hour: 12 }, b: { year: 1996, month: 12, day: 14 }, meet: { year: 1995, month: 5, day: 1, hour: 12 }, bal: { year: 1988, month: 1, day: 23, hour: 9 } };
const TIERS = ['free', 'seeker', 'advisor'];
const RUNS = (process.env.SCHEMA_RUNS || [
  'fixed', 'tab',
  'ref:free', 'ref:seeker', 'ref:advisor', 'b:free', 'b:seeker', 'b:advisor', 'nohour:free', 'nohour:seeker', 'nohour:advisor', 'nohour2:advisor', 'meet:advisor',
  'ref:free:667', 'ref:seeker:667', 'ref:advisor:667', 'b:free:667', 'b:seeker:667', 'b:advisor:667', 'bal:advisor:667', 'bal:seeker:667', 'bal:free:667', 'nohour:advisor:667',
  'ref:free:600', 'ref:seeker:600', 'b:free:600', 'b:seeker:600', 'bal:advisor:600',
].join(',')).split(',').map((s) => s.trim()).filter(Boolean);
const HEIGHTS = [844, 667, 600];
const PINNED = '2026-12-04T04:00:00Z';   // the day the buddy check met its two page faults at 667
const PAR = Number(process.env.SCHEMA_PAR) || 4;
const ELS = ['wood', 'fire', 'earth', 'metal', 'water'];
const DOMAINS = ['Career', 'Wealth', 'Love', 'Health'];

// The family of a reader, from its data-leaf. The sweep reads the leaf itself, so this is a second opinion on the tab's answer.
const FAMILY = [
  [/^run$/, 'reading.dm.'], [/^fn-/, 'reading.energy.fn.'], [/^en-/, 'reading.energy.own.'],
  [/^chapters$/, 'guidance.chapters.'], [/^domain-/, 'guidance.domain.'], [/^stars$/, 'guidance.stars.'], [/^blueprint$/, 'guidance.blueprint.'],
  [/^almanac-day-sits-/, 'almanac.day.sits.'], [/^almanac-day-cond-/, 'almanac.day.cond.'],
  [/^almanac-month-sits-/, 'almanac.month.sits.'], [/^almanac-month-lands-/, 'almanac.month.lands.'],
  [/^almanac-year-(before|now|after)-energy$/, 'almanac.year.energy.'], [/^almanac-year-(before|now|after)-zodiac$/, 'almanac.year.zodiac.'], [/^almanac-year-(before|now|after)-measures$/, 'almanac.year.measures.'],
  [/^compat-fit$/, 'compat.fit.'], [/^compat-meas$/, 'compat.meas.'],
];
const ROW_FORM = /^.+ - .+ - (.+ × \d+.*|no axis)$/;

// The sweep's own telling of a reader's card, from what its eyes saw (classes, headings, the part guide,
// the chosen tab). Written from the census description of each page, never from signal.test. The rules
// are those of the buddy check of 2026-12-04 (work/5/qa/oracle.mjs of the map task), each settled by
// looking at the card. Returns null when the card belongs to no reader the sweep knows, or
// { blocks, set, packed, extra, runOn }:
//   blocks  the page templates whose block is on the card, first in the census order of precedence
//   set     the order tells nothing, any of them may lead
//   packed  the reader packs blocks by the height of the screen, so a page may hold only a part of them
//   extra   templates the tab may also name (their fields sit on the card under another block's name)
//   runOn   a chapter's own reading run on to a page with no head: the tab names the sections page
function tellCard(f) {
  const C = new Set(f.cls); const has = (...k) => k.every((x) => C.has(x)); const any = (...k) => k.some((x) => C.has(x));
  const heads = `${f.heads.join(' | ')} | ${f.card || ''}`; const H = (re) => re.test(heads);
  const leaf = f.leaf || ''; const out = [];
  if (f.screen === 'daymaster') {
    for (const [k, id] of [['dmp-head', 'head'], ['dmp-signcard', 'sign'], ['dmp-typecard', 'type'], ['dmp-claims', 'claims'], ['dmp-five', 'five']]) if (has(k)) out.push(`reading.daymaster.${id}`);
    if (has('dmp-inked')) out.push('reading.daymaster.edge');
    if (has('dmp-doors') && !has('dmp-typecard')) out.push('reading.daymaster.run');
    return { blocks: out, set: true, loose: true };
  }
  if (leaf === 'run') {
    // F12: the pages folded in from the seven-section page are dmr-pline, dmr-pnature and dmr-ptype
    for (const [k, id] of [['dmr-p1', 'who'], ['dmr-pline', 'line'], ['dmr-p2', 'core'], ['dmr-pnature', 'nature'], ['dmr-p3', 'run'], ['dmr-p4', 'condition'], ['dmr-p5', 'energies'], ['dmr-p6', 'energies'], ['dmr-ptype', 'type']]) if (has(k) && !out.includes(`reading.dm.${id}`)) out.push(`reading.dm.${id}`);
    return { blocks: out };
  }
  if (/^fn-/.test(leaf)) {
    if (has('fnp-kwpage')) out.push('reading.energy.fn.keywords');
    if (has('fnp-measures')) out.push('reading.energy.fn.measures');
    if (has('fnp-remedy')) out.push(H(/Where it runs in your life/i) || has('ej-doors') ? 'reading.energy.fn.where' : 'reading.energy.fn.remedy');
    if (!out.length && has('fnp-open')) out.push('reading.energy.fn.open');
    return { blocks: out };
  }
  if (/^en-/.test(leaf)) {
    if (has('enp-hold')) out.push('reading.energy.own.hold');
    if (has('enp-why')) out.push('reading.energy.own.why');
    if (!out.length && has('enp-page')) out.push('reading.energy.own.nature');
    return { blocks: out };
  }
  if (leaf === 'chapters') {
    if (has('lc-open')) return { blocks: ['guidance.chapters.open'] };
    if (has('dp-gaprow')) out.push('guidance.chapters.gap');
    if (has('lc-ehead')) out.push('guidance.chapters.chapter');
    if (has('lc-board')) out.push('guidance.chapters.board');
    if (has('lc-dec')) out.push('guidance.chapters.decade');
    if (has('lc-years')) out.push('guidance.chapters.years');
    if (!out.length && has('fit-closing')) out.push('guidance.chapters.close');
    const run = f.chapter && (f.chapter.energy || f.chapter.under) && !out.length;
    if (!out.length && any('lc-sec', 'lc-line', 'lc-favs', 'lc-seek', 'lc-lived')) out.push('guidance.chapters.sections');
    return { blocks: out, packed: true, runOn: !!run, extra: any('lc-sec', 'lc-line', 'lc-favs', 'lc-seek', 'lc-lived') ? ['guidance.chapters.sections'] : [] };
  }
  if (/^domain-/.test(leaf)) {
    if (has('dpp-open')) return { blocks: ['guidance.domain.open'] };
    if (has('dpp-lock')) out.push('guidance.domain.locked');
    else if (/By decade/i.test(f.tabs)) out.push('guidance.domain.decade');
    else if (/By year/i.test(f.tabs)) out.push('guidance.domain.year');
    else out.push(f.heads.some((h) => /^How you are/i.test(h)) ? 'guidance.domain.how' : 'guidance.domain.seats');
    return { blocks: out, packed: true, set: true };
  }
  if (leaf === 'stars') {
    if (has('dpp-open')) return { blocks: ['guidance.stars.open'] };
    if (has('dpp-starpage') && has('fit-closing')) return { blocks: ['guidance.stars.close'] };
    if (has('dpp-starpage') && any('help', 'test', 'come')) out.push('guidance.stars.guests');
    if (has('dpp-starpage') && has('years')) out.push('guidance.stars.years');
    return { blocks: out, packed: true };
  }
  if (leaf === 'blueprint') {
    if (has('dpp-bpopen')) return { blocks: ['guidance.blueprint.open'] };
    for (const [re, id] of [[/Your structure/i, 'structure'], [/runs on/i, 'runs'], [/season asks/i, 'season'], [/·\s*Seen/i, 'seen'], [/Unseen/i, 'unseen'], [/Pairings/i, 'pairings']]) if (f.heads.some((h) => re.test(h))) out.push(`guidance.blueprint.${id}`);
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-day-sits-/.test(leaf)) {
    if (any('adb-flow', 'al-advice')) out.push('almanac.day.sits.open');
    if (any('al-top2', 'al-also')) out.push('almanac.day.sits.lands');
    if (any('al-signs', 'al-list')) out.push('almanac.day.sits.week');
    if (has('al-card', 'al-behind')) out.push('almanac.day.sits.behind');
    if (has('alp-work')) for (const [k, id] of [['w1', 'energy'], ['w2', 'land'], ['w3', 'five']]) if (has(k)) out.push(`almanac.day.sits.work.${id}`);
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-day-cond-/.test(leaf)) {
    if (has('adb-bars')) out.push('almanac.day.cond.open');
    const meas = has('adb-m');
    if (meas) out.push('almanac.day.cond.measures');
    if (has('al-behind')) { if (meas) return { blocks: out, packed: true, set: true, extra: ['almanac.day.cond.behind'] }; out.push('almanac.day.cond.behind'); }
    if (has('adb-why')) out.push(has('paper-ey') ? 'almanac.day.cond.why.1' : 'almanac.day.cond.why.2');
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-month-sits-/.test(leaf)) {
    if (any('amb-art', 'al-advice')) out.push('almanac.month.sits.open');
    if (has('al-card', 'al-behind') || has('al-list')) out.push('almanac.month.sits.behind');
    if (has('alp-work')) for (const [k, id] of [['w1', 'energy'], ['w2', 'land'], ['w3', 'five']]) if (has(k)) out.push(`almanac.month.sits.work.${id}`);
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-month-lands-/.test(leaf)) {
    if (has('amb-bars')) out.push('almanac.month.lands.open');
    if (has('amb-part')) out.push('almanac.month.lands.domains');
    return { blocks: out, packed: true, set: true };
  }
  const g = f.guide || '';
  if (/^almanac-year-(before|now|after)-energy$/.test(leaf)) {
    if (has('yc-openrow')) out.push('almanac.year.energy.open');
    if (/portrait/i.test(g)) out.push('almanac.year.energy.portrait');
    if (/reaction/i.test(g)) out.push('almanac.year.energy.reactions');
    if (/sign/i.test(g)) out.push('almanac.year.energy.signs');
    if (/close/i.test(g)) out.push('almanac.year.energy.close');
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-year-(before|now|after)-zodiac$/.test(leaf)) {
    if (f.guide == null && has('yc-art')) out.push('almanac.year.zodiac.open');
    if (/animal/i.test(g)) out.push('almanac.year.zodiac.animal');
    if (/month/i.test(g)) out.push('almanac.year.zodiac.months');
    if (/star/i.test(g)) out.push('almanac.year.zodiac.stars');
    if (/turning/i.test(g)) out.push('almanac.year.zodiac.turns');
    if (/meeting/i.test(g)) out.push('almanac.year.zodiac.meetings');
    return { blocks: out, packed: true, set: true };
  }
  if (/^almanac-year-(before|now|after)-measures$/.test(leaf)) {
    if (f.guide == null && has('yc-sixbox')) out.push('almanac.year.measures.open');
    if (f.guide != null) out.push('almanac.year.measures.domain');
    return { blocks: out, packed: true, set: true };
  }
  if (leaf === 'compat-fit') return { blocks: [has('cmp-leaf-read') ? 'compat.fit.reading' : 'compat.fit.open'] };
  if (leaf === 'compat-meas') {
    if (has('cmp-bars')) out.push('compat.meas.open');
    if (has('cmp-measures')) out.push('compat.meas.measure');
    if (has('cmp-behind')) out.push('compat.meas.behind');
    return { blocks: out, packed: true, set: true };
  }
  return null;
}
// The tab's answer against the sweep's telling of the card. Returns the faults, none when they agree.
function judgeCard(told, res, eyesNow, where) {
  const out = []; const ids = res.ids; const first = ids.filter((id) => !res.second.includes(id));
  if (res.continued) {
    // The tab says: no test names this card, it continues the reader's reading. True only of a card that holds
    // a lock or nothing but labels, and no block the sweep knows.
    const fam = (FAMILY.find(([rx]) => rx.test(eyesNow.leaf || '')) || [])[1] || '';
    const opening = PAGE[`${fam}open`] ? `${fam}open` : ids[0];
    const lock = eyesNow.cls.filter((c) => /(^|-)lock(ed)?$/.test(c));
    const labels = MAP.pages.filter((p) => p.id.startsWith(fam)).flatMap((p) => p.fixed.labels || []).map((x) => x.replace(/\s+/g, ' ').trim().toLowerCase());
    const chrome = /^(\d+ of \d+|\d+ min|\d+:\d+|tap to go on|[●▮⌃\s]+|.{0,2})$/i;
    const loose = (eyesNow.card || '').split(' · ').map((x) => x.trim().toLowerCase()).filter((x) => x && !chrome.test(x) && !labels.some((l) => l.includes(x) || x.includes(l)));
    if (told && told.blocks.length) return [`the tab calls this card a continuation, the card holds ${told.blocks.join(' + ')}`];
    if (!lock.length && loose.length) return [`a card with no page: neither a lock nor labels only (classes ${eyesNow.cls.filter((c) => /^(lc|dpp|dp|al|adb|amb|yc|yr|cmp|fnp|enp|dmr|dmp)-/.test(c)).slice(0, 12).join(' ')}. text that is no label: ${loose.slice(0, 3).join(' / ')})`];
    if (ids.length !== 1 || ids[0] !== opening) return [`a continuation card must be named ${opening}: got ${ids.join(', ')}`];
    const off = res.rows.filter((r) => !r.on);
    if (off.length) return [`a continuation card lists a row that is not on the card: ${off[0].text}`];
    continuedSeen.push({ run: where.run, label: where.label, page: ids[0], frame: where.height, holds: lock.length ? `a lock (${lock.join(' ')})` : 'labels only', rows: res.rows.length });
    return [];
  }
  if (!told) return ['a card the sweep cannot tell'];
  if (!told.blocks.length) return [`the sweep sees no block it knows on this card (classes ${eyesNow.cls.filter((c) => /^(lc|dpp|dp|al|adb|amb|yc|yr|cmp|fnp|enp|dmr|dmp)-/.test(c)).slice(0, 14).join(' ')})`];
  const allowed = new Set([...told.blocks, ...(told.extra || [])]);
  const stray = ids.filter((x) => !allowed.has(x));
  if (stray.length) out.push(`the tab names ${stray.join(', ')}, the card holds ${told.blocks.join(' + ')}`);
  else if (!told.set && !told.runOn && first[0] !== told.blocks[0]) out.push(`the tab leads with ${first[0]}, the card's first block is ${told.blocks[0]} (${told.blocks.join(' + ')})`);
  else if (told.set && !told.packed && !told.loose && first.length !== told.blocks.length) out.push(`the tab names ${ids.join(' + ')}, the card holds ${told.blocks.join(' + ')}`);
  else if (told.set && !first.some((x) => told.blocks.includes(x))) out.push(`the tab names ${ids.join(' + ')}, the card holds ${told.blocks.join(' + ')}`);
  // A second block is shown for the fields it adds, so each of its rows must be on the card: by the hook's own
  // count, and for a chapter's reading by the sweep's eyes (a chapter's heading, not a decade's).
  const added = res.rows.filter((r) => res.second.includes(r.page));
  const gone = added.find((r) => !r.on);
  if (gone) out.push(`a second block lists a row that is not on the card: ${gone.text}`);
  const ch = eyesNow.chapter || {};
  const needs = { 'Chapter energy reading': ch.energy, 'Underneath heading of the chapter': ch.under, 'Chapter ground line': ch.under, 'Working with it line': ch.working };
  const ghost = eyesNow.leaf === 'chapters' ? added.find((r) => r.field in needs && !needs[r.field]) : null;
  if (ghost) out.push(`a second block lists "${ghost.field}" and the card holds no such section of a chapter`);
  // A chapter's own reading on the card must be in the rows, whatever page is named.
  const vars = new Set(res.rows.map((r) => r.var));
  if (eyesNow.leaf === 'chapters' && eyesNow.chapter) {
    if (eyesNow.chapter.energy && !vars.has('tpl_chapters · ENERGY · chapter')) out.push('the card holds "The energy" and no row lists tpl_chapters · ENERGY · chapter');
    if (eyesNow.chapter.under && !vars.has('tpl_chapters · TEMPLATED · ground')) out.push('the card holds a chapter\'s "Underneath" and no row lists tpl_chapters · TEMPLATED · ground');
    if (eyesNow.chapter.working && !vars.has('tpl_chapters · ENERGY · chapter_manual')) out.push('the card holds "Working with it" and no row lists tpl_chapters · ENERGY · chapter_manual');
  }
  return out;
}

// ── the record ──────────────────────────────────────────────────────
const seen = {};      // page id -> { runs:Set, stops, fails:[], fields, lit }
const strays = [];    // stops that failed with no page to pin them on
const walkLog = [];   // steps that could not be walked
const notes = [];     // what happened on the way that is not a failure
let tabRows = 0;      // rows whose words in the tab were held against the hook
const continuedSeen = [];   // cards that continue a reading: a lock or labels only, no page of their own
const rec = (id) => (seen[id] ||= { runs: new Set(), heights: new Set(), stops: 0, second: 0, fails: [], lit: 0, own: 0, unseen: null });
const byHeight = {}; const failsByHeight = {};
let nStops = 0;

// In the page: what is on screen, by the sweep's own eyes.
const eyes = () => {
  const V = (e) => { if (!e || e.closest('.jscreen:not(.active), [data-lf-off], [data-devbar]')) return false; const r = e.getBoundingClientRect(); return r.width > 0.5 && r.height > 0.5 && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
  const lf = [...document.querySelectorAll('.lf')].find(V);
  const cfb = [...document.querySelectorAll('div.cfb')].find(V);
  const fr = [...document.querySelectorAll('.mg-fr')].find(V);
  const T = (e) => (e ? (e.textContent || '').replace(/\s+/g, ' ').trim() : '');
  // What a card holds: every class on screen, the headings, the text. This is what the sweep tells a reader's page by.
  const frame = document.querySelector('.el-frame'); const box = frame ? frame.getBoundingClientRect() : null;
  const cls = new Set(); const heads = [];
  if (lf || window.__journeyScreen === 'daymaster') {
    for (const e of document.body.querySelectorAll('[class]')) { const c = e.getAttribute('class'); if (!c || typeof c !== 'string' || !V(e)) continue; for (const k of c.split(/\s+/)) if (k) cls.add(k); }
    for (const e of document.body.querySelectorAll('h1,h2,h3,h4,[class*="eyebrow"],[class*="kick"],[class*="-eye"],[class*="-h"],.paper-ey')) { if (heads.length >= 16) break; if (V(e)) { const t = T(e); if (t && t.length < 90) heads.push(t); } }
  }
  const g = [...document.querySelectorAll('.alp-guide')].find(V);
  const card = (() => { if (!frame || !lf) return ''; const out = []; const w = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT); let nd; let len = 0; while ((nd = w.nextNode()) && len < 900) { const e = nd.parentElement; const t = nd.nodeValue.trim(); if (!t || !V(e)) continue; const r = e.getBoundingClientRect(); if (r.bottom < box.top || r.top > box.bottom) continue; out.push(t); len += t.length + 3; } return out.join(' · ').slice(0, 900); })();
  // The headings of a chapter's own reading in Life Chapters (not those inside a decade block).
  const secs = [...document.querySelectorAll('.dpp-chapters .dpp-page .lc-sec')].filter((e) => V(e) && !e.closest('.lc-dec, .lc-year')).map(T);
  return {
    cls: [...cls], heads, card, guide: g ? T(g.querySelector('.on') || g.querySelector('b') || g) : null,
    tabs: [...document.querySelectorAll('.jscreen.active .dpp-domain .dpp-tab.on')].map(T).join(' '),
    frame: box ? [Math.round(box.width), Math.round(box.height)] : null,
    chapter: { energy: secs.some((t) => /^The energy/i.test(t)), under: secs.some((t) => /^Underneath/i.test(t)), working: secs.some((t) => /^Working with it/i.test(t)) },
    hash: window.location.hash.replace(/^#\/?/, ''), screen: window.__journeyScreen || '',
    leaf: lf ? lf.getAttribute('data-leaf') : null,
    phase: cfb ? cfb.getAttribute('data-phase') : null,
    story: fr ? ((fr.getAttribute('class') || '').match(/\bt-([a-z]+)\b/) || [])[1] || '' : null,
    upgrade: [...document.querySelectorAll('div[role="dialog"][aria-label="Upgrade"]')].some(V),
    dialog: [...document.querySelectorAll('[role="dialog"]')].filter(V).map((e) => e.getAttribute('aria-label') || e.getAttribute('class') || 'dialog'),
  };
};

async function open(browser, chartName, tier, { height = 844, width = 390, date = null, seed = true, name = null } = {}) {
  // Under 720 wide the phone frame fills the window. In a wide window it is the window's height less 40.
  const ctx = await browser.newContext({ viewport: { width, height: width >= 720 ? height + 40 : height }, reducedMotion: 'reduce' });
  if (date) await ctx.clock.setFixedTime(new Date(date));
  await ctx.addInitScript(() => { try { localStorage.setItem('elm.dev.device', 'off'); localStorage.removeItem('elm.dev.design'); } catch { /* storage off */ } });
  const page = await ctx.newPage();
  const R = { ctx, page, chartName, tier, height, name: name || `${chartName}:${tier}${height === 844 ? '' : `:${height}`}`, errs: [] };
  page.on('pageerror', (e) => R.errs.push(String(e).slice(0, 200)));
  R.seed = async () => {
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => !!window.__seedBirth && !!window.__goto && !!window.__schemaPage, null, { timeout: 20000 });
    if (seed) await page.evaluate(([c, t]) => { window.__seedBirth(c); window.__setTier(t); }, [CHARTS[chartName], tier]);
    await sleep(500);
  };
  await R.seed();
  // A file saved under the dev server reloads the page and the dev hooks go with it. Load and seed again.
  R.ensure = async () => {
    const ok = await page.evaluate(() => typeof window.__goto === 'function' && typeof window.__schemaPage === 'function' && typeof window.__seedBirth === 'function').catch(() => false);
    if (ok) return;
    notes.push(`${R.name}: the page lost its dev hooks (the dev server reloaded it). Loaded and seeded again.`);
    await R.seed();
  };
  R.go = async (r, ms = 900) => { await page.evaluate((x) => window.__goto(x), r); await sleep(ms); };
  R.jwait = () => page.waitForFunction(() => typeof window.__journeyGo === 'function', null, { timeout: 8000 }).catch(() => {});
  R.jr = async (...a) => { await R.go('app-reading', 650); await R.jwait(); await page.evaluate((x) => window.__journeyGo(...x), a); await sleep(950); };
  R.eyes = () => page.evaluate(eyes);
  R.click = async (sel, i = 0, ms = 800) => {
    const ok = await page.evaluate(([s, k]) => {
      const V = (e) => { if (e.closest('.jscreen:not(.active), [data-lf-off], [data-devbar]')) return false; const r = e.getBoundingClientRect(); return r.width > 0.5 && r.height > 0.5 && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
      const v = [...document.querySelectorAll(s)].filter((e) => V(e) && !e.disabled); if (!v[k]) return false; v[k].click(); return true;
    }, [sel, i]);
    await sleep(ok ? ms : 60); return ok;
  };
  R.clickText = async (sel, re, ms = 800) => {
    const ok = await page.evaluate(([s, src]) => {
      const rx = new RegExp(src, 'i');
      const b = [...document.querySelectorAll(s)].find((e) => { if (e.closest('[data-devbar], .jscreen:not(.active), [data-lf-off]')) return false; const r = e.getBoundingClientRect(); return r.width > 0.5 && rx.test((e.textContent || '') + ' ' + (e.getAttribute('aria-label') || '')) && !e.disabled; });
      if (!b) return false; b.click(); return true;
    }, [sel, re.source]);
    await sleep(ok ? ms : 60); return ok;
  };
  R.count = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => !e.closest('.jscreen:not(.active), [data-lf-off], [data-devbar]') && e.getBoundingClientRect().width > 0.5).length, sel);
  R.next = () => R.click('button[aria-label="Next card"]', 0, 420);
  R.rewind = async () => { for (let n = 0; n < 50; n++) { if (!(await R.click('button[aria-label="Previous card"]', 0, 90))) break; } await sleep(300); };
  R.esc = async () => { await page.keyboard.press('Escape').catch(() => {}); await sleep(200); };
  R.closeSheets = async () => {
    for (let k = 0; k < 3; k++) {
      const e = await R.eyes(); if (!e.dialog.length && !(await R.count('.wordpop.open, .scov'))) return;
      await R.esc();
      await page.evaluate(() => { for (const m of document.querySelectorAll('[role="dialog"], .wordpop.open, .scov')) { const x = m.querySelector('[aria-label="Close"], .wp-x, .scclose') || [...m.querySelectorAll('button')].find((b) => /^(close|not now|maybe later|stay)$/i.test((b.getAttribute('aria-label') || b.textContent).trim())); if (x) x.click(); } });
      await sleep(450);
    }
  };
  return R;
}

// A page whose test reads the route or the journey screen and nothing on the page.
const BARE = (p) => { const t = p.test || {}; return t.visible == null && t.text == null && t.guide == null && t.reader == null; };
const TIER_RANK = { free: 0, seeker: 1, advisor: 2 };
const plain = (x) => String(x || '').replace(/\s+/g, ' ').trim().toLowerCase();
// In the page: the words on show inside the phone frame.
const frameText = () => {
  const V = (e) => { if (!e || e.closest('.jscreen:not(.active), [data-lf-off], [data-devbar]')) return false; const r = e.getBoundingClientRect(); return r.width > 0.5 && r.height > 0.5 && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })); };
  const out = []; const w = document.createTreeWalker(document.querySelector('.el-frame') || document.body, NodeFilter.SHOW_TEXT); let nd; let len = 0;
  while ((nd = w.nextNode()) && len < 12000) { const t = nd.nodeValue.trim(); if (!t || !V(nd.parentElement)) continue; out.push(t); len += t.length + 1; }
  return out.join(' ');
};
// Does a page told by its route alone show something of its own? Returns { fail }, { unseen: reason } or {}.
async function ownContent(R, id, res) {
  const rows = res.rows.filter((r) => r.page === id);
  if (rows.some((r) => r.on)) return {};
  const labels = ((PAGE[id].fixed && PAGE[id].fixed.labels) || []).map(plain).filter((x) => x.length >= 4);
  const text = plain(await R.page.evaluate(frameText));
  if (labels.some((l) => text.includes(l))) return {};
  const pathed = (r) => { const sel = PAGE[id].fields[r.fi].sel; return !!sel && !/^\(from code\)/.test(sel); };
  const open = rows.filter((r) => (TIER_RANK[r.from] ?? 0) <= TIER_RANK[R.tier] && !(r.locked || []).includes(R.tier));
  const due = new Set(open.filter(pathed).map((r) => r.fi)).size;
  const by = PAGE[id].test.hash != null ? 'route' : 'screen';
  if (due) return { fail: `${id} is told by its ${by} alone and the page shows nothing of its own: none of its ${due} fields is found, none of its ${labels.length} labels is read` };
  if (!rows.length) return labels.length ? { fail: `${id} is told by its ${by} alone and the page shows nothing of its own: none of its ${labels.length} labels is read (the map lists no field for it)` } : { unseen: 'the map lists no field and no label for this page' };
  return { unseen: open.length ? 'no field of this page has a path on the page (read from code), and none of its labels is read' : `every field of this page is locked at ${R.tier}, and none of its labels is read` };
}

// One stop. `exp` is { id } for an exact page (with `also` for templates that share its screen) or { family } for a card of a reader.
async function stop(R, exp, label) {
  let res = null; let problems = []; let bare = {};
  for (const wait of [0, 450, 1000]) {
    if (wait) await sleep(wait);
    problems = []; bare = {};
    try { res = await R.page.evaluate(() => window.__schemaPage({ probe: true })); } catch (e) { res = null; problems.push(`__schemaPage threw: ${String(e).slice(0, 120)}`); continue; }
    const first = res.ids.filter((id) => !res.second.includes(id));
    if (!res.ids.length) problems.push(`no id (route ${res.at.hash}, screen ${res.at.screen}, reader ${res.at.reader})`);
    if (res.ids.includes('app.tabbar')) problems.push('the tab bar is offered as the page');
    if (exp.id) {
      if (!first.includes(exp.id)) problems.push(`not ${exp.id}: got ${res.ids.join(', ') || 'nothing'}`);
      const extra = first.filter((id) => id !== exp.id && !(exp.also || []).includes(id));
      if (extra.length) problems.push(`${exp.id} and also ${extra.join(', ')}`);
      if (exp.under && !(res.sheet && res.under.includes(exp.under))) problems.push(`the page under the sheet is not named ${exp.under}: under ${res.under.join(', ') || 'nothing'}`);
    }
    if (exp.family) {
      const out = res.ids.filter((id) => !id.startsWith(exp.family));
      if (out.length) problems.push(`outside ${exp.family}*: ${out.join(', ')}`);
    }
    for (const id of res.ids) {
      const rows = res.rows.filter((r) => r.page === id);
      if (PAGE[id].fields.length > 0 && rows.length === 0 && !res.continued) problems.push(`${id}: no rows`);
    }
    if (res.continued && !exp.card) problems.push('the tab calls a page that is no reader card a continuation');
    if (!res.sheet) for (const id of first) if (BARE(PAGE[id])) { const v = await ownContent(R, id, res); if (v.fail) problems.push(v.fail); else bare[id] = v.unseen || ''; }
    for (const r of res.rows) if (!r.var || !r.axis || (r.axis !== 'NONE' && !(r.count > 0)) || !ROW_FORM.test(r.text)) problems.push(`row without variable, axis or count: ${r.text}`);
    if (exp.card) { const now = await R.eyes(); const n0 = continuedSeen.length; const faults = judgeCard(tellCard(now), res, now, { run: R.name, label, height: R.height }); if (faults.length) continuedSeen.length = n0; problems.push(...faults); }
    if (!problems.length) break;
  }
  nStops++;
  const ids = res ? res.ids : [];
  byHeight[R.height] = (byHeight[R.height] || 0) + 1;
  for (const id of ids) {
    const s = rec(id); s.runs.add(R.name); s.heights.add(R.height); s.stops++; if (res.second.includes(id)) s.second++;
    const keys = new Set(); let on = 0;
    for (const r of res.rows) if (r.page === id) { const k = r.fi; if (!keys.has(k)) { keys.add(k); if (r.on) on++; } }
    if (keys.size) s.lit = Math.max(s.lit, on / keys.size);
    if (!problems.length && id in bare) { if (bare[id]) s.unseen = bare[id]; else s.own++; }
  }
  if (problems.length) {
    const line = `${R.name} ${label}: ${problems.slice(0, 3).join(' | ')}`;
    failsByHeight[R.height] = (failsByHeight[R.height] || 0) + 1;
    const pin = exp.id || ids.find((id) => exp.family && id.startsWith(exp.family)) || ids[0] || exp.pin;
    if (pin && PAGE[pin]) { const s = rec(pin); s.fails.push(line); if (exp.id) s.runs.add(R.name); } else strays.push(line);
    console.log(`  FAIL ${line}`);
  }
  return { ok: !problems.length, ids };
}

// Every card of the reader on screen. The family comes from the reader's own data-leaf.
async function cards(R, label, max = 48) {
  await R.rewind();
  let n = 0;
  for (; n < max; n++) {
    const e = await R.eyes();
    const fam = e.leaf != null ? (FAMILY.find(([rx]) => rx.test(e.leaf)) || [])[1] : null;
    if (e.leaf == null) { if (n === 0) walkLog.push(`${R.name} ${label}: no reader opened (route ${e.hash}, screen ${e.screen})`); break; }
    if (!fam) { walkLog.push(`${R.name} ${label}: a reader the sweep does not know (${e.leaf})`); break; }
    await stop(R, { family: fam, card: true, pin: `${fam}open` }, `${label} card ${n + 1} (${e.leaf})`);
    if (!(await R.next())) { n++; break; }
  }
  return n;
}
// A door of a reader's last page that adds pages (the workings of the Almanac, Advisor only).
async function addedCards(R, label) {
  if (!(await R.clickText('.al-door', /read from|worked|解/, 900))) return 0;
  let n = 0;
  while (n < 14 && (await R.next())) { const e = await R.eyes(); const fam = e.leaf != null ? (FAMILY.find(([rx]) => rx.test(e.leaf)) || [])[1] : null; if (!fam) break; await stop(R, { family: fam, card: true, pin: `${fam}open` }, `${label} workings ${++n} (${e.leaf})`); }
  return n;
}
const step = async (R, name, fn) => { try { await R.ensure(); await fn(); } catch (e) { walkLog.push(`${R.name} ${name}: ${String(e && e.message ? e.message : e).slice(0, 160)}`); } await R.closeSheets().catch(() => {}); };
// A tile that a tier cannot open shows the upgrade sheet over the page: that sheet is then the page.
const sheetOrCards = async (R, label) => {
  const e = await R.eyes();
  if (e.upgrade) { await stop(R, { id: 'upgrade.sheet' }, `${label}: the tile opens the upgrade sheet`); await R.closeSheets(); return; }
  if (e.leaf == null) { walkLog.push(`${R.name} ${label}: the tile opens nothing`); return; }
  await cards(R, label);
};

async function walk(R) {
  const adv = R.tier === 'advisor';
  const alm = async (route, tile, yr = 1) => { await R.go('app-today', 700); await R.go(route, 950); if (route === 'app-year' && yr !== 1) await R.click('.yr-switch button', yr, 750); if (tile) await R.click(tile, 0, 950); };
  // The readers that pack blocks onto pages by the height of the screen.
  const packed = async () => {
    for (const d of DOMAINS) await step(R, `domain ${d}`, async () => {
      await R.jr('domain', d); await cards(R, `guidance.domain ${d}`);
      await R.rewind(); const nt = await R.count('.jscreen.active .dpp-tab');
      for (let t = 1; t < nt; t++) {
        await R.jr('domain', d); await R.rewind(); await R.click('.jscreen.active .dpp-tab', t, 900);
        const e = await R.eyes();
        if (e.upgrade) { await stop(R, { id: 'upgrade.sheet' }, `guidance.domain ${d} tab ${t}: the upgrade sheet`); await R.closeSheets(); continue; }
        await cards(R, `guidance.domain ${d} tab ${t}`);
      }
    });
    await step(R, 'life chapters', async () => { await R.jr('chapters'); await cards(R, 'guidance.chapters'); await R.jr('chapters'); await R.rewind(); if (await R.click('.lc-full', 0, 900)) await cards(R, 'guidance.chapters, in full'); });
    await step(R, 'stars', async () => { await R.jr('stars'); await cards(R, 'guidance.stars'); });
    await step(R, 'blueprint', async () => { await R.jr('blueprint'); await cards(R, 'guidance.blueprint'); });
    for (const [label, tile] of [['almanac.day.sits', '.adb-tile-sits'], ['almanac.day.cond', '.adb-tile-cond']]) await step(R, label, async () => { await alm('app-day', tile); await sheetOrCards(R, label); if (adv) await addedCards(R, label); });
    for (const [label, tile] of [['almanac.month.sits', '.adb-tile-sits'], ['almanac.month.lands', '.amb-tile-lands']]) await step(R, label, async () => { await alm('app-month', tile); await sheetOrCards(R, label); if (adv && label.endsWith('sits')) await addedCards(R, label); });
    for (const yr of (adv && R.height === 844 ? [1, 0, 2] : [1])) {
      const which = ['before', 'now', 'after'][yr];
      let isNew = true;
      await step(R, `almanac year ${which}`, async () => { await alm('app-year', null, yr); await R.closeSheets(); isNew = (await R.count('main.al.yc')) > 0; if (isNew) await stop(R, { id: 'almanac.year' }, `almanac.year ${which}`); else notes.push(`${R.name} almanac.year ${which}: the older year page shows (no reading for that year)`); });
      if (!isNew) continue;
      for (const [label, tile] of [['almanac.year.energy', '.yc-tile-energy'], ['almanac.year.zodiac', '.yc-tile-zodiac'], ['almanac.year.measures', '.yc-tile-measures']]) await step(R, `${label} ${which}`, async () => { await alm('app-year', null, yr); await R.closeSheets(); await R.click(tile, 0, 950); await sheetOrCards(R, `${label} ${which}`); });
    }
  };
  const compat = async () => {
    await step(R, 'compat reveal', async () => {
      const reveal = async () => { await R.go('app-today', 500); await R.page.evaluate((x) => window.__seedCompat(x), PERSON[R.chartName] || PERSON.ref); await sleep(900); await R.go('app-compat', 900); if (await R.count('.cmp-door .cmp-person')) await R.click('.cmp-door .cmp-person', 0, 900); };
      await reveal(); await stop(R, { id: 'compat.reveal' }, 'compat.reveal');
      await R.click('.cmp .cmp-tile-fit', 0, 900); await sheetOrCards(R, 'compat.fit');
      await reveal(); await R.click('.cmp .cmp-tile-meas', 0, 900); await sheetOrCards(R, 'compat.meas');
      await reveal(); if (await R.click('.cmp .cmp-back', 0, 900)) await stop(R, { id: 'compat.door' }, 'compat.door, with a person');
    });
  };
  if (R.height !== 844) {
    // The short frame: the packed readers, where the pages break in other places, and the readers of fixed pages once.
    await packed(); await compat();
    await step(R, 'day master reading', async () => { await R.jr('run'); await cards(R, 'reading.dm'); });
    await step(R, 'function reading fire', async () => { await R.jr('elsec', 'fire', 'fn'); await cards(R, 'reading.energy fire, function'); });
    await step(R, 'energy reading metal', async () => { await R.jr('elsec', 'metal', 'mech'); await cards(R, 'reading.energy metal, mechanism'); });
    return;
  }
  if (R.chartName === 'meet') {
    // One reach only: the meetings part of the year's zodiac reading, which the census read from code.
    await step(R, 'year zodiac, meetings', async () => { await alm('app-year', '.yc-tile-zodiac'); await sheetOrCards(R, 'almanac.year.zodiac'); });
    return;
  }
  if (SHORT.includes(R.chartName)) {
    // No birth hour: Life Chapters (the gap), and the pages that draw the hour pillar.
    await step(R, 'life chapters', async () => { await R.jr('chapters'); await cards(R, 'guidance.chapters'); await R.jr('chapters'); await R.rewind(); if (await R.click('.lc-full', 0, 900)) await cards(R, 'guidance.chapters, in full'); });
    await step(R, 'catalogue', async () => { await R.jr('catalogue'); await stop(R, { id: 'reading.catalogue' }, 'reading.catalogue'); });
    await step(R, 'day master reading', async () => { await R.jr('run'); await cards(R, 'reading.dm'); });
    await step(R, 'birth chart', async () => { await R.go('app-pillars', 1200); await stop(R, { id: 'profile.chart' }, 'profile.chart'); });
    await step(R, 'stars', async () => { await R.jr('stars'); await cards(R, 'guidance.stars'); });
    // The day's measures and their workings pack differently from chart to chart: a third and a fourth look.
    await step(R, 'almanac.day.cond', async () => { await alm('app-day', '.adb-tile-cond'); await sheetOrCards(R, 'almanac.day.cond'); if (adv) await addedCards(R, 'almanac.day.cond'); });
    return;
  }
  // ---- first run and the revelation
  for (const st of ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a']) await step(R, `firstrun ${st}`, async () => { await R.go(st, 800); await stop(R, { id: `firstrun.${st}` }, `firstrun.${st}`); });
  await step(R, 'loading', async () => { await R.page.evaluate(() => window.__goto('loading')); await sleep(350); await stop(R, { id: 'firstrun.loading' }, 'firstrun.loading'); await sleep(900); });
  await step(R, 'revelation', async () => {
    await R.go('app-reading', 600); await R.page.evaluate(() => window.__goto('reveal')); await sleep(800);
    if (await R.count('.rvl-overlay')) await stop(R, { id: 'revelation.naming' }, 'revelation.naming'); else walkLog.push(`${R.name} revelation: no naming overlay`);
    await R.jwait();
    for (let k = 0; k < 14; k++) {
      await R.page.evaluate((i) => window.__journeyGo('story', i), k); await sleep(850);
      const e = await R.eyes(); if (e.story == null) break;
      await stop(R, { id: `revelation.story.${e.story}` }, `revelation story card ${k + 1}`);
      const done = await R.page.evaluate(() => { const f = document.querySelector('.mg-fr'); return !f || f.querySelectorAll('.mg-prog i.on').length >= f.querySelectorAll('.mg-prog i').length; }); if (done) break;
    }
  });
  // ---- your reading
  await step(R, 'catalogue', async () => { await R.jr('catalogue'); await stop(R, { id: 'reading.catalogue' }, 'reading.catalogue'); await R.click('.mg-seg button', 1, 700); await stop(R, { id: 'reading.catalogue' }, 'reading.catalogue, relations'); });
  await step(R, 'share card', async () => { await R.jr('catalogue'); if (await R.click('.mg-wshare', 0, 1300)) await stop(R, { id: 'reading.share', under: 'reading.catalogue' }, 'reading.share'); else walkLog.push(`${R.name} share card: no button`); });
  await step(R, 'words sheet', async () => { await R.jr('catalogue'); if (await R.click('.wordsnote .wn-chips button', 0, 900)) await stop(R, { id: 'reading.wordsheet', under: 'reading.catalogue' }, 'reading.wordsheet'); else walkLog.push(`${R.name} words sheet: no chip`); });
  await step(R, 'upgrade sheet over the catalogue', async () => { await R.jr('catalogue'); await R.page.evaluate(() => window.__openUpgrade && window.__openUpgrade()); await sleep(1200); await stop(R, { id: 'upgrade.sheet', under: 'reading.catalogue' }, 'upgrade.sheet over the catalogue'); });
  for (const el of ELS) {
    await step(R, `sheet ${el}`, async () => { await R.jr('sheet', el); await sleep(400); await stop(R, { id: 'reading.sheet', under: 'reading.catalogue' }, `reading.sheet ${el}`); });
    await step(R, `energy ${el}`, async () => { await R.jr('element', el); await stop(R, { id: 'reading.energy' }, `reading.energy ${el}`); });
    await step(R, `energy reading ${el}`, async () => { await R.jr('elsec', el, 'mech'); await cards(R, `reading.energy ${el}, mechanism`); });
    await step(R, `function reading ${el}`, async () => { await R.jr('elsec', el, 'fn'); await cards(R, `reading.energy ${el}, function`); });
  }
  await step(R, 'day master reading', async () => { await R.jr('run'); await cards(R, 'reading.dm'); });
  await step(R, 'day master page', async () => {
    // F12 (owner Q13): on the dev link the name opens the guided reading, so the seven-section page is reached by its dev door
    await R.jr('catalogue'); await R.click('.v5-iddoor', 0, 1000);
    const d = await R.eyes(); if (d.screen !== 'run') walkLog.push(`${R.name} the name on the catalogue lands on ${d.screen}, not the guided reading`);
    await R.jr('daymaster');
    const e = await R.eyes(); if (e.screen !== 'daymaster') { walkLog.push(`${R.name} day master page: the dev door lands on ${e.screen}`); return; }
    await R.rewind();
    for (let n = 0; n < 12; n++) { const r = await stop(R, { family: 'reading.daymaster.', card: true }, `reading.daymaster card ${n + 1}`); if (!r.ids.length) break; if (!(await R.next())) break; }
  });
  await step(R, 'birth chart', async () => { await R.go('app-pillars', 1200); await stop(R, { id: 'profile.chart' }, 'profile.chart'); });
  // ---- guidance
  await step(R, 'guidance hub', async () => { await R.go('app-today', 500); await R.go('app-guidance', 1300); await stop(R, { id: 'guidance.hub' }, 'guidance.hub'); if (await R.click('.gh-unroll', 0, 900)) await stop(R, { id: 'guidance.hub' }, 'guidance.hub, unrolled'); });
  await step(R, 'upgrade sheet over the hub', async () => { await R.go('app-guidance', 1000); await R.page.evaluate(() => window.__openUpgrade && window.__openUpgrade('The Domains')); await sleep(1200); await stop(R, { id: 'upgrade.sheet', under: 'guidance.hub' }, 'upgrade.sheet over the Guidance hub'); });
  await step(R, 'domains', async () => { await R.jr('domains'); await stop(R, { id: 'guidance.domains' }, 'guidance.domains'); });
  // (Domains, Life Chapters, Stars, the Blueprint and the Almanac readers are walked by packed(), below.)
  await step(R, 'codex', async () => {
    await R.go('app-today', 400); await R.go('app-codex', 1200);
    // The Codex opens with its first entry open: one screen, two templates.
    const openNow = await R.count('[data-codex] .mo-in');
    await stop(R, openNow ? { id: 'codex.entry', also: ['codex.hub'] } : { id: 'codex.hub' }, 'codex as it opens');
    await stop(R, { id: 'codex.hub', also: ['codex.entry'] }, 'codex.hub');
  });
  await step(R, 'mentor', async () => { await R.go('app-today', 400); await R.go('app-consultant', 1400); await stop(R, { id: 'guidance.mentor' }, 'guidance.mentor'); });
  // ---- the Almanac
  await step(R, 'almanac hub', async () => { await R.go('app-reading', 500); await R.go('app-today', 1300); await stop(R, { id: 'almanac.hub' }, 'almanac.hub'); });
  await step(R, 'almanac day', async () => { await alm('app-day'); await stop(R, { id: 'almanac.day' }, 'almanac.day'); });
  await step(R, 'almanac month', async () => { await alm('app-month'); await stop(R, { id: 'almanac.month' }, 'almanac.month'); });
  await packed();
  // ---- compatibility
  await step(R, 'compat door', async () => { await R.go('app-today', 400); await R.go('app-compat', 1200); await stop(R, { id: 'compat.door' }, 'compat.door, empty'); });
  await step(R, 'add a person', async () => {
    const at = async (note) => { const e = await R.eyes(); if (e.phase) await stop(R, { id: `compat.add.${e.phase}` }, `compat.add.${e.phase} ${note}`); return e.phase; };
    await R.go('app-compat', 600); await R.go('compat-friends', 1100); await at('');
    await R.page.fill('.cfb-field input', 'Mara').catch(() => {}); await sleep(300); await R.click('.cfb-next', 0, 900); await at('');   // date
    await R.click('.cfb-next', 0, 900); await at('');                                  // hour
    await R.click('.cfb-link:not(.soft)', 0, 800); await at('');                       // hour window
    await R.click('.cfb-opt', 2, 300); await R.click('.cfb-next', 0, 900); await at('');   // gender
    await R.click('.cfb-opt', 2, 300); await R.click('.cfb-next', 0, 900); await at('');   // current
    await R.click('.cfb-back', 0, 700);
    if (await R.count('.cfb-ask[role="dialog"]')) await stop(R, { id: 'compat.add.leave', under: 'compat.add.current' }, 'compat.add.leave'); else walkLog.push(`${R.name} add a person: no leave dialog`);
  });
  await compat();
  // ---- profile, the hour finder, the welcome back screen
  await step(R, 'profile', async () => {
    await R.go('app-today', 400); await R.go('app-profile', 1200); await stop(R, { id: 'profile' }, 'profile');
    if (await R.clickText('button', /sign in|create account|save your|log in/, 1000)) { const e = await R.eyes(); if (e.dialog.includes('Sign in')) await stop(R, { id: 'profile.auth', under: 'profile' }, 'profile.auth'); }
  });
  await step(R, 'hour finder', async () => {
    await R.go('app-profile', 400); await R.go('chart-resonance', 1200);
    const which = () => R.page.evaluate(() => { const t = (document.querySelector('.el-frame')?.textContent || '').replace(/\s+/g, ' '); return /Your hour resonates with/i.test(t) ? 'result' : /[123] of 3/.test(t) ? 'question' : 'intro'; });
    await stop(R, { id: `profile.hour.${await which()}` }, 'profile.hour, as it opens');
    for (let k = 1; k <= 14; k++) {
      const tapped = await R.page.evaluate(() => { const bs = [...document.querySelectorAll('.el-frame button')].filter((e) => e.getBoundingClientRect().width > 0.5 && !/^back$/i.test(e.textContent.trim()) && !e.closest('nav')); const pick = bs.find((e) => /begin|continue|next|see|reveal|→/i.test(e.textContent)) || bs[0]; if (!pick) return false; pick.click(); return true; });
      await sleep(900); if (!tapped) break;
      if ((await R.eyes()).hash !== 'chart-resonance') break;
      await stop(R, { id: `profile.hour.${await which()}` }, `profile.hour, tap ${k}`);
    }
  });
  await step(R, 'welcome back', async () => {
    await R.go('app-today', 700);
    const has = await R.page.evaluate(() => { if (typeof window.__welcomeSeeker !== 'function') return false; window.__welcomeSeeker(); return true; });
    await sleep(1400);
    const up = await R.page.evaluate(() => /Welcome back, /.test([...document.querySelectorAll('.el-frame')].map((e) => e.textContent).join(' ')));
    if (has && up) await stop(R, { id: 'upgrade.welcome' }, 'upgrade.welcome'); else walkLog.push(`${R.name} welcome back: the screen did not show (${R.tier})`);
    await R.page.evaluate(() => { const b = [...document.querySelectorAll('.el-frame button')].find((e) => /continue|enter|begin|close/i.test(e.textContent)); if (b) b.click(); }); await sleep(600);
  });
}

// Three pages have no dev hook and no way in without an account, a purchase or a crash. In the dev
// build a script can still show them through React's own tree, with no change to the app:
//   error     the app's ErrorBoundary (the one that takes resetKey) is told it has an error. Nothing
//             is thrown, and the next change of route clears it, as it does for a reader
//   ceremony  playCeremony() of the upgrade context: what the app calls once a purchase is confirmed.
//             It only shows the screen. No tier is set and nothing is bought
//   recovery  the recovery state of the auth provider is set, as the PASSWORD_RECOVERY event sets it.
//             The sheet shows its one field. Nothing is typed or sent
// Runs in the page. Returns 'ok', or why it could not.
const reactReach = (what) => {
  const root = document.getElementById('root'); const key = root && Object.keys(root).find((k) => k.startsWith('__reactContainer$'));
  if (!key) return 'React\'s root is not readable';
  const stack = [root[key]]; let n = 0;
  while (stack.length && n++ < 300000) {
    const f = stack.pop(); if (!f) continue;
    if (f.sibling) stack.push(f.sibling);
    if (f.child) stack.push(f.child);
    const inst = f.stateNode; const val = f.memoizedProps && f.memoizedProps.value;
    if (what === 'error' && inst && typeof inst.setState === 'function' && inst.state && 'hasError' in inst.state && f.memoizedProps && 'resetKey' in f.memoizedProps) { inst.setState({ hasError: true }); return 'ok'; }
    if (what === 'ceremony' && val && typeof val.playCeremony === 'function') { val.playCeremony(); return 'ok'; }
    if (what === 'recovery' && val && typeof val.endRecovery === 'function' && 'recovery' in val) {
      // The provider keeps `recovery` in a state of its own: the one state that is false once the session has been read.
      if (!val.ready) return 'the auth provider is not ready';
      const hooks = []; for (let h = f.return && f.return.memoizedState; h; h = h.next) if (h.queue && typeof h.queue.dispatch === 'function' && h.memoizedState === false) hooks.push(h);
      if (hooks.length !== 1) return `the auth provider holds ${hooks.length} states that could be the recovery state`;
      hooks[0].queue.dispatch(true); return 'ok';
    }
  }
  return `nothing of that kind in React's tree (${n} nodes)`;
};

// ── the fixed cases ─────────────────────────────────────────────────
// The three faults the buddy check of 2026-12-04 found, kept as cases the sweep always runs.
async function fixedCases(browser) {
  const shut = async (R) => { for (const x of [...new Set(R.errs)]) pageErrs.push(`${R.name}: ${x}`); await R.ctx.close().catch(() => {}); };
  // 1. The address. The app opens on the Welcome screen when the address has no hash or names no screen,
  //    and an older link lands on the page that replaced it (App.jsx readHash). No __goto here.
  {
    const R = await open(browser, 'bal', 'free', { seed: false, name: 'fixed-cold:free' });
    await sleep(900); await stop(R, { id: 'firstrun.welcome' }, 'the address with no hash, a new reader');
    await shut(R);
  }
  {
    const R = await open(browser, 'bal', 'advisor', { name: 'fixed-address:advisor' });
    await R.go('app-reading', 900);
    if (OLD_LINKS.length < 5) walkLog.push(`${R.name}: ROUTE_ALIAS could not be read out of src/App.jsx (${OLD_LINKS.length} links)`);
    const links = OLD_LINKS.map(([from, to]) => { if (!ROUTE_PAGE[to]) walkLog.push(`${R.name}: the sweep does not know the page of the route ${to}`); return [`#/${from}`, ROUTE_PAGE[to]]; }).filter(([, id]) => id);
    for (const [h, id] of [['', 'firstrun.welcome'], ['#/nowhere', 'firstrun.welcome'], ['#/APP-TODAY', 'almanac.hub'], ...links]) {
      await R.page.goto('about:blank'); await R.page.goto(BASE + h, { waitUntil: 'networkidle' });
      await R.page.waitForFunction(() => !!window.__schemaPage, null, { timeout: 20000 }); await sleep(1300);
      await stop(R, { id }, `the address ${h || 'with no hash'}, a reader with a chart`);
    }
    await shut(R);
  }
  // 2 and 3. A frame of 390 x 667 on a pinned date: the month reading, whose advice line falls on a page of
  //    its own, and Life Chapters, where a chapter's reading runs on to a page with no head.
  {
    const R = await open(browser, 'bal', 'advisor', { height: 667, date: PINNED, name: 'fixed-667:advisor:667' });
    await step(R, 'the month reading at 667', async () => { await R.go('app-today', 700); await R.go('app-month', 950); await R.click('.adb-tile-sits', 0, 950); const n = await cards(R, 'almanac.month.sits at 667, pinned'); if (n < 2) walkLog.push(`${R.name}: the month reading has ${n} pages, the case needs two or more`); });
    await step(R, 'Life Chapters at 667', async () => { await R.jr('chapters'); await cards(R, 'guidance.chapters at 667, pinned'); await R.jr('chapters'); await R.rewind(); if (await R.click('.lc-full', 0, 900)) await cards(R, 'guidance.chapters in full at 667, pinned'); });
    await shut(R);
  }
  // 4. The pages the census read from code (backlog B8, 2026-12-04). Each has a way in that signs
  //    nobody in, buys nothing and sends no form.
  {
    // The meetings page of a year's zodiac reading. A reader meets it in a year that repeats or opposes one of
    // their own pillars: this chart was born in a 丙午 year and the pinned date is in the 丙午 year 2026.
    const R = await open(browser, 'meet', 'advisor', { date: PINNED, name: 'fixed-meet:advisor' });
    await step(R, 'the meetings page of a year', async () => {
      await R.go('app-today', 700); await R.go('app-year', 1000); await R.closeSheets(); await R.click('.yc-tile-zodiac', 0, 1000); await R.rewind();
      let met = 0;
      for (let n = 0; n < 30; n++) {
        const e = await R.eyes(); if (e.leaf == null) break;
        if (/meeting/i.test(e.guide || '')) { met++; await stop(R, { id: 'almanac.year.zodiac.meetings', card: true }, `almanac.year.zodiac.meetings, card ${n + 1} of the zodiac reading (born 1966, the year 2026)`); }
        if (!(await R.next())) break;
      }
      if (!met) walkLog.push(`${R.name}: the zodiac reading of 2026 holds no meetings page for a chart born 1966-06-15. The case needs a chart and a year that meet`);
    });
    await shut(R);
  }
  {
    const R = await open(browser, 'bal', 'advisor', { name: 'fixed-code:advisor' });
    // The profile, and the sign-in sheet over it. The sheet is opened and read. No field is filled in.
    await step(R, 'the profile and the sign-in sheet', async () => {
      await R.go('app-today', 400); await R.go('app-profile', 1200); await stop(R, { id: 'profile' }, 'profile');
      if (!(await R.clickText('.el-frame button', /sign in|create account|save your|log in/, 1000))) { walkLog.push(`${R.name}: the profile holds no sign-in button`); return; }
      if ((await R.eyes()).dialog.includes('Sign in')) await stop(R, { id: 'profile.auth', under: 'profile' }, 'profile.auth, the sign-in sheet over the profile'); else walkLog.push(`${R.name}: the tap on the profile's sign-in button opens no sheet`);
    });
    // The Mentor, as it opens. Nothing is asked.
    await step(R, 'the Mentor', async () => { await R.go('app-today', 400); await R.go('app-consultant', 1400); await stop(R, { id: 'guidance.mentor' }, 'guidance.mentor, as it opens'); });
    // The returning welcome: the dev hook plays it over the page.
    await step(R, 'the returning welcome', async () => {
      await R.go('app-today', 900);
      const has = await R.page.evaluate(() => { if (typeof window.__welcomeSeeker !== 'function') return false; window.__welcomeSeeker(); return true; });
      await sleep(1400);
      if (has) await stop(R, { id: 'upgrade.welcome', under: 'almanac.hub' }, 'upgrade.welcome, over the Almanac hub'); else walkLog.push(`${R.name}: the dev hook __welcomeSeeker is gone`);
    });
    await shut(R);
  }
  // The three with no hook. When React's tree cannot be read the page stays "not walked", with a note.
  for (const [what, tier, route, exp, label, after] of [
    ['error', 'advisor', 'app-reading', { id: 'app.error' }, 'app.error, in place of Your reading', 'reading.catalogue'],
    ['ceremony', 'free', 'app-reading', { id: 'upgrade.ceremony', under: 'reading.catalogue' }, 'upgrade.ceremony, over Your reading', null],
    ['recovery', 'advisor', 'app-profile', { id: 'profile.recovery', under: 'profile' }, 'profile.recovery, over the profile', null],
  ]) {
    const R = await open(browser, 'bal', tier, { name: `fixed-${what}:${tier}` });
    await step(R, `the ${what} screen`, async () => {
      await R.go('app-today', 500); await R.go(route, 1100);
      const how = await R.page.evaluate(reactReach, what); await sleep(what === 'ceremony' ? 1500 : 800);
      if (how !== 'ok') { notes.push(`${R.name}: ${exp.id} not walked, ${how}. A dev hook in the app would make this case sure`); return; }
      await stop(R, exp, label);
      // The error screen clears on the next change of route, as it does for a reader: the page behind is named again.
      if (after) { await R.go('app-today', 900); await R.jr('catalogue'); await stop(R, { id: after }, `${after}, after the error screen has cleared`); }
    });
    await R.ctx.close().catch(() => {});   // closed without a tap: no button of these screens is pressed
    for (const x of [...new Set(R.errs)]) pageErrs.push(`${R.name}: ${x}`);
  }
}

// ── the tab itself ──────────────────────────────────────────────────
// A 1280 wide window, where the dev bar draws. Opens the Schema tab and holds what it draws against the hook.
async function tabRun(browser) {
  const R = await open(browser, 'ref', 'advisor', { width: 1280, name: 'tab:advisor' });
  const bar = R.page.locator('[data-devbar="panel"]');
  const same = async (label) => {
    let why = '';
    for (const wait of [300, 600, 1100]) {
      await sleep(wait);
      const hook = await R.page.evaluate(() => window.__schemaPage());
      const tab = await R.page.evaluate(() => ({ ids: [...document.querySelectorAll('[data-devbar] [data-schema-page]')].map((e) => e.getAttribute('data-schema-page')), rows: document.querySelectorAll('[data-devbar] [data-schema-row]').length, lines: [...document.querySelectorAll('[data-devbar] [data-schema-line]')].map((e) => [...e.querySelectorAll(':scope > [data-w]')].map((w) => (w.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()).join(' - ')) }));
      const fields = new Set(hook.rows.map((r) => `${r.page}#${r.fi}`)).size;
      const words = hook.rows.map((r) => r.text.replace(/\s+/g, ' ').trim());
      const odd = words.findIndex((w, i) => tab.lines[i] !== w);
      why = !hook.ids.length ? 'the hook names no page' : tab.ids.join('+') !== hook.ids.join('+') ? `the tab draws ${tab.ids.join('+') || 'no page'}, the hook says ${hook.ids.join('+')}` : tab.rows !== fields ? `the tab draws ${tab.rows} fields, the hook gives ${fields}`
        : tab.lines.length !== words.length ? `the tab draws ${tab.lines.length} rows, the hook gives ${words.length}` : odd >= 0 ? `row ${odd + 1} reads "${tab.lines[odd]}" in the tab and "${words[odd]}" from the hook` : '';
      tabRows += why ? 0 : words.length;
      if (!why) break;
    }
    nStops++; byHeight[R.height] = (byHeight[R.height] || 0) + 1;
    if (why) { failsByHeight[R.height] = (failsByHeight[R.height] || 0) + 1; strays.push(`${R.name} ${label}: ${why}`); console.log(`  FAIL ${R.name} ${label}: ${why}`); }
  };
  try {
    await R.jr('catalogue');
    await bar.locator('button', { hasText: /^Schema$/ }).click(); await sleep(1500);
    await same('the catalogue');
    await R.jr('elsec', 'fire', 'fn'); for (let k = 0; k < 3; k++) { await same(`a function reading, card ${k + 1}`); await R.next(); }
    await R.jr('chapters'); for (let k = 0; k < 4; k++) { await same(`Life Chapters, card ${k + 1}`); await R.next(); }
    await R.go('app-today', 700); await R.go('app-day', 1100); await same('the Almanac day');
    await R.go('app-guidance', 1100); await R.page.evaluate(() => window.__openUpgrade && window.__openUpgrade()); await sleep(1200); await same('the upgrade sheet over the Guidance hub'); await R.closeSheets();
    // The tab keeps up with a change of route between pages told by the route alone. The app sets
    // window.__screen in an effect, after the page has changed and with no event, so a tab that only
    // wakes on the DOM and the address can stay on the page before (third look of the buddy check,
    // 2026-12-04). Motion on, as a browser has it by default.
    await R.page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const r of ['welcome', 'step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'app-profile', 'app-pillars', 'app-codex', 'chart-resonance', 'app-consultant', 'app-profile', 'welcome', 'step3', 'app-codex', 'step6', 'app-pillars', 'step1', 'app-guidance']) {
      await R.page.evaluate((x) => window.__goto(x), r);
      await same(`after a change of route to ${r}`);
    }
    await R.page.emulateMedia({ reducedMotion: 'reduce' });
    // The other two views draw, and a tap on a row opens it.
    await bar.locator('button', { hasText: /^Axes/ }).first().click(); await sleep(400);
    const axes = await bar.locator('button[aria-expanded]').count(); if (axes < Object.keys(MAP.axes).length) strays.push(`${R.name} the Axes view draws ${axes} rows of ${Object.keys(MAP.axes).length}`);
    await bar.locator('button', { hasText: /^Flags$/ }).click(); await sleep(400);
    const folds = await bar.locator('button[aria-expanded]').count(); if (folds < 4) strays.push(`${R.name} the Flags view draws ${folds} folds`);
    await bar.locator('button', { hasText: /^Page$/ }).click(); await sleep(400);
    await bar.locator('[data-schema-row] > button').first().click(); await sleep(300);
    if (!(await bar.locator('[data-schema-row] > button[aria-expanded="true"]').count())) strays.push(`${R.name} a tap on a row does not open it`);
  } catch (e) { walkLog.push(`${R.name} stopped: ${String(e && e.message ? e.message : e).slice(0, 200)}`); }
  for (const x of [...new Set(R.errs)]) pageErrs.push(`${R.name}: ${x}`);
  await R.ctx.close().catch(() => {});
}

// ── run ─────────────────────────────────────────────────────────────
const t0 = Date.now();
fs.mkdirSync(OUT, { recursive: true });
console.log(`Schema sweep on ${BASE}: ${RUNS.join(', ')} (map ${String(MAP.hash).slice(0, 12)}, ${MAP.pages.length} pages)`);
const browser = await chromium.launch();
const queue = [...RUNS]; const pageErrs = [];
await Promise.all(Array.from({ length: Math.min(PAR, queue.length) }, async () => {
  while (queue.length) {
    const spec = queue.shift();
    if (spec === 'fixed' || spec === 'tab') {
      try { await (spec === 'fixed' ? fixedCases(browser) : tabRun(browser)); } catch (e) { walkLog.push(`${spec} stopped: ${String(e && e.message ? e.message : e).slice(0, 200)}`); }
      console.log(`  run ${spec} done, ${nStops} stops so far`);
      continue;
    }
    const [chartName, tier, h] = spec.split(':'); const height = Number(h) || 844;
    if (!CHARTS[chartName] || !TIERS.includes(tier) || !HEIGHTS.includes(height)) { walkLog.push(`unknown run ${spec}`); continue; }
    let R = null;
    try { R = await open(browser, chartName, tier, { height }); await walk(R); } catch (e) { walkLog.push(`${spec} stopped: ${String(e && e.message ? e.message : e).slice(0, 200)}`); }
    if (R) { for (const x of [...new Set(R.errs)]) pageErrs.push(`${R.name}: ${x}`); await R.ctx.close().catch(() => {}); }
    console.log(`  run ${spec} done, ${nStops} stops so far`);
  }
}));
await browser.close();

// ── the report ──────────────────────────────────────────────────────
const fullRuns = RUNS.filter((r) => CHARTS[r.split(':')[0]] && !SHORT.includes(r.split(':')[0]) && !r.split(':')[2]);
const rows = []; let pass = 0; let fail = 0; let missed = 0; let notWalked = 0; let thin = 0; let unseen = 0;
for (const p of MAP.pages) {
  const s = seen[p.id];
  const runs = s ? [...s.runs].sort() : [];
  const charts = new Set(runs.map((r) => r.split(':')[0]).filter((c) => CHARTS[c])); const tiers = new Set(runs.map((r) => r.split(':')[1]));
  let state;
  if (p.overlay) state = s && s.stops ? 'FAIL' : 'bar';
  else if (s && s.fails.length) state = 'FAIL';
  else if (s && s.stops && BARE(p) && !s.own && s.unseen) state = 'unseen';   // told by its route alone, and nothing of its own could be looked for
  else if (s && s.stops) state = 'pass';
  else state = p.from_code ? 'not walked' : 'MISSED';
  const wantTiers = (p.tiers || TIERS).filter((t) => fullRuns.some((r) => r.endsWith(`:${t}`)));
  const short = state === 'pass' && !p.from_code && (charts.size < Math.min(2, new Set(RUNS.map((r) => r.split(':')[0]).filter((c) => CHARTS[c])).size) || wantTiers.some((t) => !tiers.has(t)));
  if (state === 'pass') pass++; else if (state === 'FAIL') fail++; else if (state === 'MISSED') missed++; else if (state === 'not walked') notWalked++; else if (state === 'unseen') unseen++;
  if (short) thin++;
  rows.push({ id: p.id, state, from_code: !!p.from_code, stops: s ? s.stops : 0, as_second_block: s ? s.second : 0, charts: [...charts], tiers: TIERS.filter((t) => tiers.has(t)), page_tiers: p.tiers, heights: s ? [...s.heights].sort() : [], short, fields: p.fields.length, lit: s ? Math.round(s.lit * 100) : null, bare: BARE(p), unseen: state === 'unseen' ? s.unseen : null, fails: s ? s.fails.slice(0, 6) : [] });
}
console.log('\npage · state · stops (of which as a second block on a page) · charts · tiers · frame heights · fields found on the page at best');
for (const r of rows) console.log(`${r.id.padEnd(34)} ${r.state.padEnd(10)} ${String(r.stops).padStart(4)}${(r.as_second_block ? ` (${r.as_second_block})` : '').padEnd(7)} ${r.charts.join(',').padEnd(10)} ${r.tiers.map((t) => t[0]).join(',').padEnd(6)} ${r.heights.join('/').padEnd(8)} ${r.fields ? `${r.lit == null ? '-' : r.lit + '%'} of ${r.fields}` : 'no field'}${r.from_code ? (r.state === 'pass' ? '  (read from code, stood on by this sweep)' : '  (from code)') : ''}${r.short ? '  (thin: not on two charts and each of its tiers)' : ''}${r.unseen ? `  (told by its route alone, nothing of its own to see: ${r.unseen})` : ''}`);
if (walkLog.length) { console.log('\nSteps the walk could not make:'); for (const w of walkLog) console.log(`  ${w}`); }
if (notes.length) { console.log('\nNotes:'); for (const w of notes) console.log(`  ${w}`); }
if (continuedSeen.length) { console.log('\nCards that continue a reading and have no page of their own (the tab names the reading and says so):'); for (const c of continuedSeen) console.log(`  ${c.run} ${c.label}: ${c.page}, holds ${c.holds}, ${c.rows} rows`); }
if (strays.length) { console.log('\nFailed stops with no page to pin them on:'); for (const w of strays) console.log(`  ${w}`); }
if (pageErrs.length) { console.log('\nPage errors:'); for (const w of pageErrs.slice(0, 20)) console.log(`  ${w}`); }
const failed = rows.filter((r) => r.state === 'FAIL');
if (failed.length) { console.log('\nFailures:'); for (const r of failed) for (const f of r.fails) console.log(`  ${r.id}: ${f}`); }
const walkedFromCode = rows.filter((r) => r.from_code && r.state === 'pass').map((r) => r.id);
const total = { pages: MAP.pages.length, pass, fail, missed, unseen, not_walked: notWalked, bar: rows.filter((r) => r.state === 'bar').length, thin, from_code_signal_tested: walkedFromCode, stops: nStops, stray_fails: strays.length, runs: RUNS, seconds: Math.round((Date.now() - t0) / 1000) };
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ base: BASE, map: MAP.hash, total, by_height: HEIGHTS.map((h) => ({ frame: h, stops: byHeight[h] || 0, failed: failsByHeight[h] || 0 })), continued_cards: continuedSeen, rows, walkLog, notes, strays, pageErrs }, null, 1));
const ok = fail === 0 && missed === 0 && strays.length === 0 && walkLog.length === 0 && pageErrs.length === 0;
const heightLine = HEIGHTS.map((h) => `Frame ${h}: ${byHeight[h] || 0} stops, ${failsByHeight[h] || 0} failed.`).join(' ');
console.log(`\nSCHEMA SWEEP ${ok ? 'PASS' : 'FAIL'}: ${MAP.pages.length} pages. ${pass} pass, ${fail} fail, ${missed} missed, ${unseen} unseen (told by the route alone, nothing of their own to see), ${notWalked} not walked (from code), ${total.bar} a bar and never a page. ${thin} thin. ${rows.reduce((n, r) => n + r.as_second_block, 0)} second blocks met. ${heightLine} ${continuedSeen.length} continuation cards. ${tabRows} rows read in the tab. ${walkLog.length} steps not made, ${pageErrs.length} page errors. ${nStops} stops on ${RUNS.length} runs in ${total.seconds}s.`);
process.exit(ok ? 0 : 1);
