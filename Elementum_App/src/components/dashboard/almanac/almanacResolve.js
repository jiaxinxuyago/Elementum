// ===================================================================
// ELEMENTUM · almanacResolve — Your Almanac's page models (EVT-1)
// ===================================================================
// The Day, Month and Year pages and the hub tiles, energy first (owner
// 2026-10-20) and drawn (round 3, G1–G9 A): the energies and what they do
// in this reader, the lift, where the period lands, the eight domains with
// what it favours, the rhythm around it. Units are read from the content file
// (src/content/reading-content.json) at the map's address (B26 G3);
// a unit not yet written gets a plain draft line flagged `draft` (B3). The
// year's energy line and landing are Life Chapters' units (owner L9 A, one
// set of year lines), its domain lines the Domains section's By-year units
// (E4 A), read here, never rewritten.
// ===================================================================

import { unit as words } from '../../../content/readingContentLoader.js';
import { elWord, fnWord } from './almanacWords.js';
import { GATES } from '../../../content/positions.js';
import { buildEnergyChart, HIDDEN_STEMS, STEM_ELEM } from '../../../engine/index.js';
import { seasonOf } from '../../../engine/depth/index.js';
import {
  almanacContext, periodOf, readPeriod, leadsFor, pushSchedule, isoDay,
  DOMAINS, GATE_LIFE, GOD_ID, KIND, MINOR_AGE,
} from '../../../engine/almanac/index.js';

// ── the words ─────────────────────────────────────────────────────
// The resolver names a unit by its station key (`ENERGY body · day.grow.a`, `TEMPLATED tpl_almanac · rule.even`). Each
// function below turns that key into the address the data variable map gives the unit (variable, member, form,
// alternate) and reads it from the content file. Null where the station holds no words: the resolver then takes its draft line, so these reads say a miss is expected (probe: { optional: true }).
const GOD_ZH = Object.fromEntries(Object.entries(GOD_ID).map(([zh, id]) => [id, zh]));
const TPL = 'TEMPLATED tpl_almanac · '; const probe = (variable, member, form, alternate) => words(variable, member, form, alternate, { optional: true });
/** A unit of TEMPLATED/tpl_almanac.json. */
export function almanacWords(key) {
  let m;
  if ((m = /^ENERGY ([a-z]+) · (day|month|year)\.([a-z_]+)(?:\.([ab]))?$/.exec(key))) return probe(`tpl_almanac · ENERGY · ${m[2]}`, `${m[1]}.${m[3]}`, '-', m[4] || '-');
  if ((m = /^GOD ([a-z]+) · favours\.(day|month)\.([A-Za-z]+)\.(helping|heavy)$/.exec(key))) return GOD_ZH[m[1]] ? probe('tpl_almanac · GOD · favours', `${GOD_ZH[m[1]]}.${m[3]}.${m[4]}`, m[2]) : null;
  if ((m = /^STAR ([a-z]+) · day$/.exec(key))) return probe('tpl_almanac · STAR · day', m[1]);
  if (!key.startsWith(TPL)) return null;
  const p = key.slice(TPL.length).split('.'); const n = p.length; const at = (family, member, form = '-') => probe(`tpl_almanac · TEMPLATED · ${family}`, member, form);
  switch (p[0]) {
    case 'head':
      if (p[1] === 'energy') return n === 4 ? at('head.energy', `${p[2]}.${p[3]}`) : null;
      if (p[1] === 'land') return n === 4 ? at('head.lead', `${p[2]}.${p[3]}`, 'land') : null;
      if (p[1] === 'mark' || p[1] === 'star') return n === 3 ? at('head.lead', `${p[1]}.${p[2]}`) : null;
      return n === 2 && ['return', 'turned', 'void'].includes(p[1]) ? at('head.lead', p[1]) : null;
    case 'rule': return n === 2 ? (p[1] === 'even' ? at('rule.even', 'one') : null) : n === 3 ? at('rule', `${p[1]}_${p[2]}`) : null;
    case 'land':
      if (n === 2) return p[1] === 'void' || p[1] === 'quiet' ? at(`land.${p[1]}`, 'one') : null;
      return n === 4 && (p[1] === 'day' || p[1] === 'month') ? at('land', `${p[2]}_${p[3]}`, p[1]) : null;
    case 'ground': case 'echo': case 'mark': case 'pillar': return n === 2 ? at(p[0], p[1]) : null;
    case 'favours_land': return n === 3 ? at('favours_land', `${p[1]}_${p[2]}`) : null;
    default: return null;
  }
}
/** A year line of Life Chapters (TEMPLATED/tpl_chapters.json): the year's energy line and its landing, with the child line (.early). */
export function chapterWords(key) {
  let m;
  if ((m = /^ENERGY ([a-z]+) · year\.([a-z_]+?)(\.b)?(\.early)?$/.exec(key))) return probe('tpl_chapters · ENERGY · year', `${m[1]}.${m[2]}`, m[4] ? (m[3] ? 'b.early' : 'early') : '-', m[3] && !m[4] ? 'b' : '-');
  if ((m = /^TEMPLATED tpl_almanac · land\.year\.([a-z]+)\.([a-z]+)(?:\.(early|late))?(\.b)?$/.exec(key))) return probe('tpl_chapters · TEMPLATED · land', `${m[1]}_${m[2]}`, m[3] ? `year.${m[3]}` : 'year', m[4] ? 'b' : '-');
  return null;
}
/** A unit of the Blueprint the year page borrows (TEMPLATED/tpl_depth.json): the year's bond and the year's line for a part of life. */
export function depthWords(key) {
  let m;
  if ((m = /^TEMPLATED tpl_depth · year_bond\.([a-z]+)\.([a-z]+)$/.exec(key))) return probe('tpl_depth · TEMPLATED · year_bond', `${m[1]}_${m[2]}`);
  if ((m = /^GOD ([a-z]+) · year_domain\.([A-Za-z]+)$/.exec(key))) return GOD_ZH[m[1]] ? probe('tpl_depth · GOD · year_domain', `${GOD_ZH[m[1]]}.${m[2]}`) : null;
  return null;
}
const unit = (key, draft) => { const t = almanacWords(key); return t ? { key, text: t, draft: false } : { key, text: draft, draft: true }; };
const depthUnit = (key, draft) => { const t = depthWords(key); return t ? { key, text: t, draft: false } : { key, text: draft, draft: true }; };
// owner L9 A: one set of year lines, written by Life Chapters and read by both pages; ours stand in where theirs are not written
const chapterUnit = (key, fallback) => { const t = chapterWords(key); return t ? { key, text: t, draft: false } : fallback; };
const pairUnit = (key, draft) => { const u = unit(key, draft); const [lean, over] = String(u.text || '').split('|'); return { ...u, lean, over }; };
const lc = (s) => String(s || '').toLowerCase();

// the verb of a landing, set into the landing clause with a small first letter (the station holds it with a capital)
const landVerb = (kind) => { const v = words('code.chaptersResolve.LAND_VERB', kind); return v ? v.charAt(0).toLowerCase() + v.slice(1) : v; };
const LAND_PHRASE = { clash: 'is shaken', punish: 'grinds', harm: 'wears thin', bind: 'draws closer', frame: 'gathers strength', repeat: 'echoes itself' };
const SIGN_WORD = (s) => (s > 0 ? 'grow' : s < 0 ? 'release' : 'even');
// the five steps of the lift, by the member the map names each (the LIFT axis), from the heaviest to the lightest
const LIFT_STEP = ['Weighs on you', 'Leans against you', 'Even', 'Leans with you', 'Lifts you'];
const liftWord = (step) => words('code.almanacResolve.LIFT_WORD', LIFT_STEP[step]) ?? undefined;
const GROUND = { matches: 'more {g}, and it does not let up', feeds: '{g}, which feeds the {e}', drains: '{g}, which the {e} feeds in turn', presses: '{g}, which the {e} holds down', resists: '{g}, which pushes back against the {e}' };
const MARK_HEAD = { month: 'A new month opens', year: 'A new year opens', birthday: 'Your birthday', gate: 'A new gate opens', decade: 'A new decade begins' };
const BOND_KEY_DEPTH = { bind: 'bind', clash: 'clash', punish: 'punish', harm: 'harm', frame: 'frame', repeat: 'selfpunish' };

function rolesOf(chart) {
  const ec = buildEnergyChart(chart); const out = {};
  for (const e of ec.energies) { const r = e.roles || []; out[e.el] = r.includes('core') ? 'core' : r.includes('friction') ? 'friction' : r.includes('catalyst') ? 'catalyst' : r.includes('ally') ? 'ally' : 'catalyst'; }
  return { roles: out, presence: Object.fromEntries(ec.energies.map((e) => [e.el[0].toUpperCase() + e.el.slice(1), e.presence])) };
}

// ── the parts of a reading ────────────────────────────────────────
function headline(r) {
  const e = r.energy; const s = SIGN_WORD(e.sign);
  const a0 = unit(`TEMPLATED tpl_almanac · head.energy.${lc(e.fn)}.${s}`, `{el} ${s === 'grow' ? 'lifts' : s === 'release' ? 'weighs on' : 'steadies'} you`);
  const a = { ...a0, text: a0.text.replace(/\{el\}/g, elWord(e.el)) };
  const L = r.lead; let b = null;
  if (L.gate) b = unit(`TEMPLATED tpl_almanac · head.land.${L.kind}.${L.gate}`, `your ${GATES[L.gate]} ${LAND_PHRASE[L.kind]}`);
  else if (L.kind === 'mark') b = unit(`TEMPLATED tpl_almanac · head.mark.${L.mark}`, lc(MARK_HEAD[L.mark]));
  else if (L.kind === 'return' || L.kind === 'turned') b = unit(`TEMPLATED tpl_almanac · head.${L.kind}`, L.kind === 'return' ? 'your own day returns' : 'your day turns over');
  else if (L.kind === 'void') b = unit('TEMPLATED tpl_almanac · head.void', 'the day runs light');
  else if (L.kind === 'star') b = unit(`TEMPLATED tpl_almanac · head.star.${L.star}`, `${lc(L.domain)} opens`);
  return { text: b ? `${a.text}, and ${b.text}` : a.text, draft: a.draft || !!b?.draft, keys: [a.key, b?.key].filter(Boolean) };
}
function energyLine(r, hor) {
  const e = r.energy;
  // V1 A: two day variants, alternating each time the same stem returns. AP5 A: stems pair yang then yin, so two
  // months in a row often share an element and a function; the yin month reads its own variant (.b).
  const v = hor === 'day' ? `.${Math.floor(Math.round(atNoon(r.period.start) / 86400000) / 10) % 2 ? 'b' : 'a'}`
    : hor === 'month' && '乙丁己辛癸'.includes(r.stem) ? '.b' : '';
  const draft = `${e.fn}, an energy you ${e.sign > 0 ? 'grow' : e.sign < 0 ? 'release' : 'hold even'}. ${{ need: 'Your chart is short of it, and this brings it.', grow: 'Your chart holds it already, and more of it helps.', heavy: 'Your chart already holds too much of it.', core_over: 'It is your own element, and you already run over.', core_under: 'It is your own element, and it refills you.', core_even: 'It is your own element.', even: 'It neither lifts nor weighs on you.' }[e.state]}`;
  // keyed by the energy's function, so the text holds for every chart in that state; {el} is filled here
  const key = `ENERGY ${lc(e.fn)} · ${hor}.${e.state}${v}`;
  // a reader under sixteen reads the year line's child line (.early) where one is written (Life Chapters re-score, 2026-12-04)
  let u = hor === 'year' ? chapterUnit(key, unit(key, draft)) : unit(key, draft);
  if (hor === 'year' && r.age != null && r.age < MINOR_AGE) u = chapterUnit(`${key}.early`, u);
  if (u.draft && hor === 'month' && v) u = unit(key.slice(0, -2), draft); // a yin variant not yet written reads its base
  return { ...u, text: u.text.replace(/\{el\}/g, elWord(e.el)) };
}
// ALM-AR1 A: one action rule per energy, by the reader's direction (grow, release or even)
function ruleLine(r) {
  const e = r.energy; const dir = e.sign > 0 ? 'grow' : e.sign < 0 ? 'release' : null;
  const u = dir ? unit(`TEMPLATED tpl_almanac · rule.${lc(e.fn)}.${dir}`, `Use your ${e.fn} as it comes.`) : unit('TEMPLATED tpl_almanac · rule.even', `Use your ${e.fn} at your usual pace.`);
  return { ...u, text: u.text.replace(/\{fn\}/g, fnWord(e.fn)) };
}
function groundLine(r) {
  const e = r.energy; const u = unit(`TEMPLATED tpl_almanac · ground.${e.ground}`, `Under it runs ${GROUND[e.ground]}.`);
  return { ...u, text: u.text.replace(/\{g\}/g, elWord(e.gel)).replace(/\{e\}/g, elWord(e.el)) };
}
function landing(ctx, r, hor) {
  const L = r.lead; const who = words('code.almanacResolve.who', 'one', hor);
  if (L.gate) {
    const seat = ctx.gates[L.gate];
    const clause = words('code.almanacResolve.landing_clause', 'one', '-', '-', { values: { Period: who, ground: elWord(r.energy.gel), verb: landVerb(L.kind), seat: elWord(seat.el), gate: GATES[L.gate], life: GATE_LIFE[L.gate] } });
    // a reader under sixteen reads the year landing's child line (.early) where one is written (P-3 A, 2026-12-03)
    const yk = `TEMPLATED tpl_almanac · land.year.${L.kind}.${L.gate}`; const yearBody = () => chapterUnit(yk, depthUnit(`TEMPLATED tpl_depth · year_bond.${BOND_KEY_DEPTH[L.kind]}.${L.gate}`, `This year ${GATE_LIFE[L.gate]} ${LAND_PHRASE[L.kind]}.`));
    const body = hor === 'year'
      ? (r.age != null && r.age < MINOR_AGE ? chapterUnit(`${yk}.early`, yearBody()) : yearBody())
      : unit(`TEMPLATED tpl_almanac · land.${hor}.${L.kind}.${L.gate}`, null);
    const echo = L.echo ? unit(`TEMPLATED tpl_almanac · echo.${L.gate}`, 'The month presses on the same gate, and today it comes to a head.') : null;
    return { clause, body, echo };
  }
  if (L.kind === 'mark') return { clause: null, body: unit(`TEMPLATED tpl_almanac · mark.${L.mark}`, `${MARK_HEAD[L.mark]} today${L.term ? `, with ${L.term}` : ''}.`) };
  if (L.kind === 'return' || L.kind === 'turned') return { clause: null, body: unit(`TEMPLATED tpl_almanac · pillar.${L.kind}`, L.kind === 'return' ? 'Today repeats the day you were born on.' : 'Today is your own day turned over, its stem striking yours and its branch clashing your Day Gate.') };
  if (L.kind === 'void') return { clause: null, body: unit('TEMPLATED tpl_almanac · land.void', 'The day falls in your Void, and what starts today arrives late or light.') };
  if (L.kind === 'star') return { clause: null, body: unit(`STAR ${L.star} · day`, `The day opens your ${lc(L.domain)}.`) };
  return { clause: null, body: unit('TEMPLATED tpl_almanac · land.quiet', 'Nothing touches your gates, and the time is yours to spend.') };
}
function domainBoard(r, hor, yearGod) {
  const pole = r.pole > 0 ? 'helping' : 'heavy';
  return DOMAINS.map((d) => {
    const x = r.domains[d]; const row = { domain: d, lvl: x.lvl, dir: x.dir, why: x.why };
    if (x.lvl < 2) return row;
    if (hor === 'year') {
      if (x.why.includes('energy')) row.line = depthUnit(`GOD ${GOD_ID[yearGod]} · year_domain.${d}`, `The year touches your ${lc(d)}.`);
      return row;
    }
    // a reader under sixteen is not shown the Career and Wealth pairs (owner P-3 A, 2026-12-01)
    if (r.age != null && r.age < MINOR_AGE && (d === 'Career' || d === 'Wealth')) { row.held = 'age'; return row; }
    // the pair follows the state of its row (owner ALM-3 A, 2026-12-01). The god's pair shows only where the row still
    // reads as the energy alone would mark it: open on a helping energy, tested on a heavy one. A row a landing has
    // turned (tested or mixed under a helping energy, mixed or open under a heavy one) shows that landing's pair, and
    // on an even energy the god's pairs are not shown at all.
    const even = !r.energy.sign; const own = r.pole > 0 ? 'open' : 'tested';
    if (x.why.includes('energy') && !even && x.dir === own) { row.fav = pairUnit(`GOD ${GOD_ID[r.god]} · favours.${hor}.${d}.${pole}`, null); return row; }
    // the landing that turned the row leads: against the energy's pole first, then the heavier kind
    const lands = x.why.filter((w) => w.startsWith('land.')).map((w) => { const [, k, g] = w.split('.'); return { k, g, w: KIND[k][1], against: KIND[k][2] !== r.pole }; })
      .sort((a, c) => (c.against - a.against) || (c.w - a.w));
    if (lands[0]) row.fav = pairUnit(`TEMPLATED tpl_almanac · favours_land.${lands[0].k}.${lands[0].g}`, null);
    else if (x.why.includes('energy') && even) row.held = 'even';
    return row;
  });
}
function seasonSlots(chart, r, hourUnknown) {
  const s = seasonOf(chart, { hourUnknown }); if (!s) return null;
  const hidden = (HIDDEN_STEMS[r.branch] || []).map((h) => h.s);
  return s.asks.filter((a) => a.rank === 'primary').map((a) => ({ stem: a.stem, el: STEM_ELEM[a.stem], state: r.stem === a.stem ? 'met' : hidden.includes(a.stem) ? 'trace' : 'none' }));
}
function common(ctx, r, hor, presence) {
  const add = Object.fromEntries(Object.entries(r.mix).map(([k, v]) => [k, Math.round(v * 20)]));
  return {
    kind: hor, period: r.period, stem: r.stem, branch: r.branch, energy: r.energy, mix: r.mix,
    lift: { ...r.lift, word: liftWord(r.lift.step) }, loud: r.loud, rarity: r.rarity, lead: r.lead, bonds: r.bonds, isVoid: r.isVoid,
    head: headline(r), line: energyLine(r, hor), ground: groundLine(r), rule: ruleLine(r), landing: landing(ctx, r, hor),
    chartToday: { presence, add, sign: ctx.sign }, gates: ctx.gates, live: r.live, age: r.age,
  };
}
const ribbonItem = (r, lab) => ({ date: r.period.start, el: r.energy.el, lift: r.lift.value, loud: r.loud, sign: r.lead.kind, lab });
const WD = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const atNoon = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d, 12); };

/**
 * @param chart  the engine chart
 * @param opts   { kind: 'day'|'month'|'year'|'hub', date (Date or ISO), hourUnknown, birthDate }
 */
export function resolveAlmanac(chart, opts = {}) {
  const day = typeof opts.date === 'string' ? opts.date : isoDay(opts.date || new Date());
  const ctx = almanacContext(chart, { hourUnknown: opts.hourUnknown, birthDate: opts.birthDate });
  const { presence } = rolesOf(chart);
  const kind = opts.kind || 'day';
  if (kind === 'day' || kind === 'hub') {
    // the week (G9 A), with the freshness rule run in order
    const t = atNoon(day); t.setDate(t.getDate() - ((t.getDay() + 6) % 7)); const monday = isoDay(t);
    const week = leadsFor(ctx, monday, 7); const r = week.find((x) => x.period.start === day);
    const m = { ...common(ctx, r, 'day', presence), domains: domainBoard(r, 'day'), week: week.map((x) => ribbonItem(x, WD[atNoon(x.period.start).getDay()])) };
    m.ahead = leadsFor(ctx, day, 36).slice(1).filter((x) => x.loud >= 4).slice(0, 6).map((x) => ({ date: x.period.start, el: x.energy.el, sign: x.lead.kind, head: headline(x) }));
    if (kind === 'hub') {
      const mo = readPeriod(ctx, periodOf('month', day), { asOf: day }); const yr = readPeriod(ctx, periodOf('year', day), { asOf: day });
      const cur = ctx.luck.find((l) => l.startYear <= Number(day.slice(0, 4)) && Number(day.slice(0, 4)) <= (l.endYear ?? l.startYear + 9));
      m.hub = {
        month: { el: mo.energy.el, head: headline(mo), lift: mo.lift, loud: mo.loud, period: mo.period },
        year: { el: yr.energy.el, head: headline(yr), lift: yr.lift, loud: yr.loud, period: yr.period },
        decade: cur ? { el: STEM_ELEM[cur.stem], startYear: cur.startYear, endYear: cur.endYear ?? cur.startYear + 9, yearOf: Number(day.slice(0, 4)) - cur.startYear + 1 } : null,
      };
    }
    return m;
  }
  if (kind === 'month') {
    const p = periodOf('month', day); const r = readPeriod(ctx, p, { asOf: day });
    const n = Math.round((atNoon(p.end) - atNoon(p.start)) / 86400000) + 1;
    const days = leadsFor(ctx, p.start, n);
    return { ...common(ctx, r, 'month', presence), domains: domainBoard(r, 'month'), season: seasonSlots(chart, r, opts.hourUnknown),
      days: days.map((x) => { const n = atNoon(x.period.start).getDate(); return ribbonItem(x, n === 1 || n % 5 === 0 ? String(n) : ''); }), today: day,
      marked: days.filter((x) => x.loud >= 4).map((x) => ({ date: x.period.start, el: x.energy.el, sign: x.lead.kind, head: headline(x) })) };
  }
  // the year: Life Chapters' line, the Domains section's By-year lines
  const p = periodOf('year', day); const r = readPeriod(ctx, p, { asOf: day });
  const months = []; let d = p.start;
  for (let i = 0; i < 12 && d <= p.end; i++) { const mp = periodOf('month', d); const mr = readPeriod(ctx, mp); const s = seasonSlots(chart, mr, opts.hourUnknown);
    months.push({ ...ribbonItem(mr, atNoon(mp.start).toLocaleString('en-GB', { month: 'short' }).slice(0, 1)), asks: !!s?.some((x) => x.state === 'met'), now: mp.start <= day && day <= mp.end });
    d = (() => { const t = atNoon(mp.end); t.setDate(t.getDate() + 1); return isoDay(t); })(); }
  const cur = ctx.luck.find((l) => l.startYear <= p.baziYear && p.baziYear <= (l.endYear ?? l.startYear + 9));
  const ahead = [];
  const nextYear = readPeriod(ctx, periodOf('year', (() => { const t = atNoon(p.end); t.setDate(t.getDate() + 1); return isoDay(t); })()));
  const aheadLine = (form, values) => words('code.almanacResolve.ahead', 'one', form, '-', { values });
  const nextEl = elWord(nextYear.energy.el);
  ahead.push({ when: nextYear.period.start, el: nextYear.energy.el, text: aheadLine('year', { A: aheadLine(/^[AEIOU]/.test(nextEl) ? 'article.an' : 'article.a'), element: nextEl }) });
  // every gate still ahead, the Month Gate at 16 included (owner ALM-9 A, 2026-12-01)
  for (const g of [['month', 16], ['day', 35], ['hour', 48]]) if (ctx.birthYear && r.age < g[1]) ahead.push({ when: String(ctx.birthYear + g[1]), gate: g[0], text: aheadLine('gate', { gate: GATES[g[0]], age: g[1] }) });
  const nextDec = ctx.luck.find((l) => l.startYear > p.baziYear); if (nextDec) ahead.push({ when: String(nextDec.startYear), el: STEM_ELEM[nextDec.stem], text: aheadLine('decade', { age: nextDec.startAge }) });
  // a gate or a decade turns on the birthday, so a year-only row sorts by it and not ahead of a dated row of its year (owner ALM-9 A, 2026-12-01)
  const bday = ctx.birthDate ? ctx.birthDate.slice(4) : '-12-31'; const at = (x) => (x.when.length === 4 ? x.when + bday : x.when);
  return { ...common(ctx, r, 'year', presence), domains: domainBoard(r, 'year', r.god), season: seasonSlots(chart, r, opts.hourUnknown), months,
    decade: cur ? { el: STEM_ELEM[cur.stem], yearOf: p.baziYear - cur.startYear + 1, startYear: cur.startYear } : null, ahead: ahead.sort((a, b) => (at(a) < at(b) ? -1 : at(a) > at(b) ? 1 : 0)).slice(0, 3) };
}

/** The codes the phone posts with its subscription (P1 A). */
export function almanacPushCodes(chart, opts = {}) {
  const ctx = almanacContext(chart, { hourUnknown: opts.hourUnknown, birthDate: opts.birthDate });
  return pushSchedule(ctx, opts.date || new Date(), 35);
}

export { KIND as ALMANAC_KIND };
