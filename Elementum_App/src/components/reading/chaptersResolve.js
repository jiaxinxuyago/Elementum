// ===================================================================
// ELEMENTUM · chaptersResolve — Life Chapters, energy first
// ===================================================================
// Owner direction 2026-10-21 ("keep the energy as the subject for each life
// chapter … then dive into each domain's, energy manual's advise") and
// rulings L1–L10, R1–R4 all A (record: Memory/handoffs/
// 2026-10-19-life-chapters-content/03_RULINGS.md). Each chapter is the
// energy its gate carries, read in Your Almanac's words and measures
// (engine/almanac): the energy and its function, grow or release, the lift,
// the ground underneath, where it lands (the eight-domain board, then the
// gate's domain and the two weightiest), working with it (the chapter the
// reader is in), its decades as energies, and the years from this one on.
// Units come from the one content file by their station key (stationUnits.js): the station's tpl_chapters, then
// Your Almanac's shared ground and year lines. A unit not yet written gets a plain draft line flagged `draft` (B3).
// B26 (9 December 2026): the labels and words typed here before are read from the content file too. The keys stay.
// ===================================================================

import { unit as words } from '../../content/readingContentLoader.js';
import { stationWords } from './stationUnits.js';
import { STEM_ELEM, HIDDEN_STEMS, getTenGod } from '../../engine/index.js';
import { flowYears, arrivingStars } from '../../engine/depth/index.js';
import { almanacContext, energyMix, liftOf, groundRelation, energyState, periodOf, DOMAINS, RULING, GATE_DOMAIN } from '../../engine/almanac/index.js';
import { readerAge, GATE_ORDER, GATE_START, GATE_SPAN, DEC_MIN, DEC_MAX, MINOR_AGE, ADULT_DOMAINS, ROMANCE_GUESTS } from './domainsResolve.js';


const gateWords = (form) => Object.fromEntries(GATE_ORDER.map((g) => [g, words('code.positions.GATES', g, form)])); const CHAPTER = gateWords('chapter_short');
const GATE_NAME = gateWords('name'); const NONE = '-'; const fnLabel = (k) => words('code.k2.K2_FUNCTIONS', k);
const FN_OF_FAMILY = { self: fnLabel('body'), seal: fnLabel('mind'), output: fnLabel('expression'), wealth: fnLabel('action'), officer: fnLabel('order') };
const FN_WORD = Object.fromEntries(['body', 'mind', 'expression', 'action', 'order'].map((k) => [fnLabel(k), words('code.chaptersResolve.FN_WORD', k)]));
const LIFT_WORD = ['Weighs on you', 'Leans against you', 'Even', 'Leans with you', 'Lifts you'].map((step) => words('code.almanacResolve.LIFT_WORD', step)); // the five steps are keyed by their own words
const BOND_KIND = { 六合: 'bind', 六冲: 'clash', 刑: 'punish', 六害: 'harm', 半合: 'frame', 三合: 'frame', 自刑: 'repeat' };
const BOND_PRI = { 六冲: 5, 刑: 4, 六害: 3, 六合: 2, 半合: 2, 三合: 2, 自刑: 1 };
const GATE_RANK = { month: 4, day: 3, hour: 2, year: 1 };
const LAND_VERB = Object.fromEntries(['clash', 'punish', 'harm', 'bind', 'frame', 'repeat'].map((k) => [k, words('code.chaptersResolve.LAND_VERB', k)]));
const gateOfAge = (a) => (a < 16 ? 'year' : a < 35 ? 'month' : a < 48 ? 'day' : 'hour');
const an = (w) => (/^[AEIOU]/.test(w) ? 'an' : 'a');

/** A unit by key (or the first written of several keys): the text with the elements filled in, or the draft line standing in for it. */
function unit(keys, draft, fill = {}) {
  const list = [].concat(keys); const key = list.find((k) => stationWords(k) != null) || list[0];
  const raw = stationWords(key);
  const put = (t) => String(t).replace(/\{el\}/g, elw(fill.el) || '').replace(/\{e\}/g, elw(fill.el) || '').replace(/\{g\}/g, elw(fill.g) || '');
  return raw != null ? { key, text: put(raw), draft: false } : { key, text: put(draft), draft: true };
}
// the ground line by the relation and the direction of the energy above it (audit M3 A); the older keys stand in until written
const groundKeys = (rel, dir, lived) => (lived ? [`TEMPLATED tpl_chapters · ground.${rel}.${dir}.lived`, `TEMPLATED tpl_chapters · ground.${rel}.lived`] : [`TEMPLATED tpl_chapters · ground.${rel}.${dir}`, `TEMPLATED tpl_almanac · ground.${rel}`]);
const LATE_AGE = 55; // a decade from 55 on, and a reader from 55 on, read their own lines (audit M5 A)
const pair = (key, draft) => { const u = unit(key, draft); const [lean, over] = u.text.split('|'); return { ...u, lean, over }; };

const mainHidden = (b) => (HIDDEN_STEMS[b] || []).slice().sort((x, y) => y.w - x.w)[0]?.s;
/** What a stem over a branch carries for this reader: energy, function, grow/release, lift, the ground, the domain weights. */
function readEnergy(ctx, stem, branch, gate) {
  const top = stem || mainHidden(branch); const under = mainHidden(branch);
  const el = STEM_ELEM[top]; const god = getTenGod(ctx.dm, top)?.zh; const ugod = getTenGod(ctx.dm, under)?.zh;
  const dir = (e) => ((ctx.sign[e] ?? 0) < 0 ? 'release' : 'grow'); // a rare even energy reads with grow
  const w = Object.fromEntries(DOMAINS.map((d) => [d, 0]));
  for (const d of RULING[god] || []) w[d] += 2;
  if (stem) for (const d of RULING[ugod] || []) w[d] += 1;
  if (gate) w[GATE_DOMAIN[gate]] += 1;
  const gEl = STEM_ELEM[under];
  return {
    el, fn: FN_OF_FAMILY[getTenGod(ctx.dm, top)?.family] || fnLabel('body'), dir: dir(el), state: energyState(ctx, el),
    lift: (() => { const l = liftOf(ctx, energyMix(top, branch)); return { ...l, word: LIFT_WORD[l.step] }; })(),
    ground: stem ? { el: gEl, fn: FN_OF_FAMILY[getTenGod(ctx.dm, under)?.family] || fnLabel('body'), dir: dir(gEl), rel: groundRelation(el, gEl) } : null,
    weights: w,
  };
}
const ranked = (w) => DOMAINS.filter((d) => w[d] > 0).sort((a, b) => w[b] - w[a] || DOMAINS.indexOf(a) - DOMAINS.indexOf(b));

// ── draft lines (B3) ───────────────────────────────────────────────
const dChapter = (name, e, t) => `Your ${name} ${t === 'lived' ? 'carried' : 'carries'} {el}, the energy of ${e.fn}, and your chart ${e.dir === 'grow' ? (t === 'lived' ? 'welcomed' : 'welcomes') : (t === 'lived' ? 'had' : 'has')} ${e.dir === 'grow' ? 'it' : 'more of it than it needs'}.`;
const dGround = (t) => (t === 'lived' ? 'Under it ran {g}, and you felt the two together.' : 'Under it runs {g}, and you feel the two together.');
const dDomain = (d, e) => `In ${d}, this chapter favours what ${e.fn} brings, and you ${e.dir === 'grow' ? 'take it up' : 'spend it well'}.`;
const dDecade = (e, t) => (t === 'lived' || t === 'early' ? `These years brought {el}, ${e.dir === 'grow' ? 'and they worked for you' : 'and they weighed on you'}.` : `This decade brings {el}, ${e.dir === 'grow' ? 'and it works for you' : 'and it weighs on you'}.`);

/**
 * Life Chapters, energy first.
 * @returns { energy:true, age, birthYear, nowYear, gateNow, claim, current, strip, chapters, years, lived }
 */
export function resolveEnergyChapters(chart, positions, opts = {}) {
  const who = readerAge(chart, opts.year) || { age: 30, birthYear: null, nowYear: new Date().getFullYear() };
  const { age, birthYear, nowYear } = who;
  const ctx = almanacContext(chart, { hourUnknown: !!opts.hourUnknown });
  const gateNow = gateOfAge(age);
  const luck = (chart?.luckPillars || []).map((l) => ({ stem: l.stem, branch: l.branch, startAge: l.startAge, endAge: l.endAge ?? l.startAge + 9, startYear: l.startYear, endYear: l.endYear ?? l.startYear + 9, ...readEnergy(ctx, l.stem, l.branch, null) }));
  const cur = luck.find((l) => l.startAge <= age && age <= l.endAge) || null;
  // the decades stop at DEC_MAX, except that the reader's own decade always shows (owner E-2 A, 2026-12-01): the claim
  // line names it, so a reader of 76 or over still gets it, with any lived decade between 75 and it
  const decMax = Math.max(DEC_MAX, cur?.startAge ?? 0);
  const decTense = (l) => (l.endAge < age ? 'lived' : l.startAge <= age ? 'now' : 'coming');
  // a reader under sixteen (owner P-3 A, 2026-12-01): no Career, Wealth or Love domain line or chip, no year landing in a
  // year lived under sixteen, and neither romance guest under such a year. Code only; the child lines are a later batch.
  const minor = age < MINOR_AGE; const held = (d) => minor && ADULT_DOMAINS.has(d);
  const used = new Set(); const variants = {};
  // the Energy Map's seek: the energies the chart grows, scarcest first; the decade that brings the first
  const seekEls = Object.entries(ctx.sign).filter(([, s]) => s > 0).sort((a, b) => (ctx.presence[a[0]] ?? 0) - (ctx.presence[b[0]] ?? 0)).map(([e]) => e);
  // only the scarcest welcomed energy reads the "need" lines; another as scarce reads "grow" (audit M8 A)
  const needEl = seekEls.find((x) => x !== STEM_ELEM[ctx.dm]) || null;
  const stateOf = (e) => (e.state === 'need' && e.el !== needEl ? 'grow' : e.state);

  const chapters = GATE_ORDER.map((g) => {
    const t = age < GATE_START[g] ? 'coming' : gateOfAge(age) === g ? 'now' : 'lived';
    const closed = ctx.hourUnknown && g === 'hour';
    const p = chart.pillars[g];
    const base = { key: g, name: words('code.positions.GATES', g, 'chapter'), short: CHAPTER[g], span: GATE_SPAN[g], status: t, closed, fromYear: birthYear == null ? null : birthYear + GATE_START[g], seats: positions.filter((x) => x.gateKey === g) };
    const e = closed ? null : readEnergy(ctx, g === 'day' ? null : p.stem, p.branch, g);
    const fill = e ? { el: e.el, g: e.ground?.el } : {};
    let lines = [];
    // a reader under sixteen reads no domain line in the chapter they are in (owner P-3 A: the resolver hides WHERE IT LANDS
    // and WORKING WITH IT, code only); from sixty-five a current Late Chapter picks no Career (re-score rule 5, 2026-12-04)
    const noCareer = t === 'now' && g === 'hour' && age >= 65;
    if (e && t !== 'lived' && !(minor && t === 'now')) {
      const gd = GATE_DOMAIN[g]; const fk = (d) => `ENERGY ${e.fn.toLowerCase()} · chapter_domain.${d}.${e.dir}`;
      let pick = [gd, ...ranked(e.weights).filter((d) => d !== gd)].filter((d) => !held(d) && !(noCareer && d === 'Career') && !used.has(fk(d))).slice(0, 3);
      // a chapter keeps at least two lines: when the repeats are dropped, the next domains not yet read fill in (re-audit G1-016)
      if (pick.length < 2) pick = [...pick, ...DOMAINS.filter((d) => !held(d) && !(noCareer && d === 'Career') && !pick.includes(d) && !used.has(fk(d)))].slice(0, 2);
      pick.forEach((d) => used.add(fk(d)));
      lines = pick.map((d) => ({ domain: d, ...unit(fk(d), dDomain(d, e), fill) }));
    }
    // decades by start age; the current one sits in the chapter the reader is in (R2 A)
    const decs = luck.filter((l) => l.endAge >= DEC_MIN && l.startAge <= decMax && (l === cur ? g === gateNow : gateOfAge(Math.max(l.startAge, 0)) === g)).map((l) => {
      const dt = decTense(l);
      // the child lines only for a decade lived mostly before sixteen (audit M9 A); the late lines from fifty-five (M5 A)
      const early = dt === 'lived' && g === 'year' && l.startAge <= 10; // at least six of its ten years before 16 (re-audit XR-07)
      const late = l.startAge >= LATE_AGE;
      const k0 = `ENERGY ${l.fn.toLowerCase()} · decade.${l.dir}.${early ? 'early' : dt}`;
      const k0late = `ENERGY ${l.fn.toLowerCase()} · decade.${l.dir}.late.${dt}`;
      let keys = late ? [k0late, k0] : [k0];
      // a lived decade that began at 11 to 15 reads its own teen line where one is written (LC-3 A, 2026-12-03); it then
      // takes no a or b from the lived lines. A reader under sixteen reads the child line for the decade they are in (P-3 A).
      const teenK = dt === 'lived' && !early && l.startAge >= 11 && l.startAge < MINOR_AGE ? `ENERGY ${l.fn.toLowerCase()} · decade.${l.dir}.teen.a` : null;
      const teen = teenK && stationWords(teenK) != null;
      if (dt !== 'now' && !teen) { const vk = keys[0]; variants[vk] = (variants[vk] || 0) + 1; const v = variants[vk] === 1 ? 'a' : 'b'; keys = keys.map((k) => `${k}.${v}`); }
      if (teen) keys = [teenK];
      if (dt === 'now' && minor) keys = [`ENERGY ${l.fn.toLowerCase()} · decade.${l.dir}.early.now`, ...keys];
      const d = { el: l.el, fn: l.fn, dir: l.dir, lift: l.lift, startAge: l.startAge, startYear: l.startYear, endYear: l.endYear, tense: dt,
        // ages, not calendar years: the decade turns near a birthday, so a year span would end before the reader leaves it (re-audit)
        label: words('code.chaptersResolve.decade_label', 'one', dt === 'now' ? 'now' : 'line', NONE, { values: { an: an(elw(l.el)), An: an(elw(l.el)).replace(/^a/, 'A'), el: elw(l.el), start_age: l.startAge, end_age: l.endAge, start_year: l.startYear } }),
        ...unit(keys, dDecade(l, early ? 'early' : dt), { el: l.el, g: l.ground?.el }) };
      if (dt === 'now') {
        d.groundEl = l.ground?.el;
        d.ground = l.ground ? unit(groundKeys(l.ground.rel, l.dir, false), dGround('now'), { el: l.el, g: l.ground.el }) : null;
        // the favours skip the domains the chapter has already read (audit M6 A)
        const shown = new Set(lines.map((x) => x.domain));
        // a decade from sixty-five shows no Career chip; the next domain by the ranking fills in (re-score rule 5, 2026-12-04).
        // From the reader's sixty-fifth year no current decade shows one either, whenever it began (final pass, Q4-001)
        d.favours = ranked(l.weights).filter((dm) => !held(dm) && !shown.has(dm) && !((l.startAge >= 65 || age >= 65) && dm === 'Career')).slice(0, 3).map((dm) => ({ domain: dm, ...pair(`ENERGY ${l.fn.toLowerCase()} · favours.decade.${dm}.${l.dir}`, `What ${l.fn} brings|the rest`) }));
      }
      return d;
    });
    if (closed) return { ...base, decades: decs };
    const out = { ...base, energy: e, decades: decs,
      // a reader under sixteen reads the child coming Home line where one is written (re-score rule 4c, 2026-12-04)
      energyU: unit([...(minor && g === 'day' && t === 'coming' ? [`ENERGY ${e.fn.toLowerCase()} · chapter.day.${e.dir}.coming.early`] : []), `ENERGY ${e.fn.toLowerCase()} · chapter.${g}.${e.dir}.${t}`], dChapter(CHAPTER[g], e, t), fill),
      groundU: e.ground ? unit(groundKeys(e.ground.rel, e.dir, t === 'lived'), dGround(t), fill) : null,
      board: DOMAINS.filter((d) => !held(d)).map((d) => ({ domain: d, w: e.weights[d] })),
      lines, manual: null };
    if (t === 'now' && !minor) {
      const first = seekEls[0];
      const brings = first ? luck.find((l) => l.el === first && decTense(l) !== 'lived') : null;
      out.manual = { ...unit(`ENERGY ${e.fn.toLowerCase()} · chapter_manual.${e.dir}`, `This chapter works for you when its ${e.fn} is put to use, and you feel the difference.`, fill),
        seek: seekEls.slice(0, 2).map((el) => ({ el, fn: ctx.fn[el] })),
        brings: first ? words('code.chaptersResolve.brings', 'one', brings ? (decTense(brings) === 'now' ? 'now' : 'coming') : 'none', NONE, { values: { el: elw(first), year: brings?.startYear } }) : null };
    }
    return out;
  });
  // LC-2 A (2026-12-03): a ground key read a second time on the page reads its .b line where one is written. Final pass
  // (2026-12-04, Q1-001): the uses are counted in page order (each chapter, then its current decade, then the later
  // chapters), and a third use reads its .c line where one is written; otherwise the base line, as before
  { const seen = {}; const nth = (u, fill) => { if (!u || u.draft) return u; const n = (seen[u.key] = (seen[u.key] || 0) + 1); const v = n === 2 ? 'b' : n === 3 ? 'c' : null;
      return v && stationWords(`${u.key}.${v}`) != null ? unit(`${u.key}.${v}`, '', fill) : u; };
    for (const c of chapters) {
      if (c.groundU) c.groundU = nth(c.groundU, { el: c.energy.el, g: c.energy.ground.el });
      for (const d of c.decades) if (d.ground) d.ground = nth(d.ground, { el: d.el, g: d.groundEl });
    } }

  // the years: this year and the next five, across the decade's end (R1 A); lived years of the decade as chips
  const nextDec = cur ? luck.find((l) => l.startYear === cur.endYear + 1) : null;
  // a year runs from 立春 (about 4 February): before it, the year still running is the one before (section audit 2026-10-21)
  const yearNow = opts.year ?? periodOf('year', new Date()).baziYear ?? nowYear;
  let prevKey = null; const landSeen = {};
  const years = flowYears(chart, yearNow, yearNow + 5, { hourUnknown: ctx.hourUnknown }).map((y) => {
    const e = readEnergy(ctx, y.stem, y.branch, null);
    // years come in pairs of one element: the second of a pair reads the .b line
    const yk = `ENERGY ${e.fn.toLowerCase()} · year.${stateOf(e)}`; const ykey = yk === prevKey ? `${yk}.b` : yk; prevKey = yk;
    const b0 = y.bonds.map((x) => ({ ...x, g: x.gates.find((gg) => GATE_ORDER.includes(gg)) })).filter((x) => x.g)
      .sort((a, c) => (BOND_PRI[c.type] - BOND_PRI[a.type]) || (GATE_RANK[c.g] - GATE_RANK[a.g]))[0] || null;
    // P-3 A: a year lived under sixteen shows its landing only where the child line (.early) is written (2026-12-03), else none
    const under = age + (y.year - yearNow) < MINOR_AGE;
    // the landing follows the reader's age today (P-3 is about what a reader under 16 sees; Life Chapters re-score R4-001,
    // R2-002, R3-002): a reader under 16 reads the child line for every year ahead, and no landing where none is written
    const earlyK = minor && b0 ? `TEMPLATED tpl_almanac · land.year.${BOND_KIND[b0.type]}.${b0.g}.early` : null;
    const b = minor ? (earlyK && stationWords(earlyK) != null ? b0 : null) : b0;
    const kind = b ? BOND_KIND[b.type] : null;
    let landU = !b ? null : minor ? unit(earlyK, '') : unit([...(age + (y.year - yearNow) >= LATE_AGE && (b.g === 'year' || b.g === 'month') ? [`TEMPLATED tpl_almanac · land.year.${kind}.${b.g}.late`] : []), `TEMPLATED tpl_almanac · land.year.${kind}.${b.g}`], `This year reaches your ${GATE_NAME[b.g]}, and you feel it there.`);
    // LC-2 A (2026-12-03): the second year card that reads one landing key reads its .b line where one is written
    if (landU && !landU.draft) { landSeen[landU.key] = (landSeen[landU.key] || 0) + 1; if (landSeen[landU.key] === 2 && stationWords(`${landU.key}.b`) != null) landU = unit(`${landU.key}.b`, ''); }
    return {
      year: y.year, el: e.el, fn: e.fn, dir: e.dir, state: stateOf(e), lift: e.lift, status: y.year === yearNow ? 'now' : 'coming',
      newDecade: nextDec && y.year === nextDec.startYear ? nextDec.el : null,
      // a reader under sixteen reads the child year line (.early) where one is written (re-score rule 4a, 2026-12-04)
      ...unit([...(minor ? [`${ykey}.early`] : []), ykey], `{el} brings ${e.fn} for a whole year, and you feel it ${e.dir === 'grow' ? 'lift you' : 'weigh on you'}.`, { el: e.el }),
      land: b ? { kind, gate: b.g, label: words('code.chaptersResolve.land_label', 'one', NONE, NONE, { values: { verb: LAND_VERB[kind], gate: GATE_NAME[b.g] } }), ...landU } : null,
      stars: arrivingStars(chart, { stem: y.stem, branch: y.branch }, { hourUnknown: ctx.hourUnknown }).filter((s) => !s.natal && s.en && !(under && ROMANCE_GUESTS.has(s.id))).map((s) => ({ id: s.id, en: s.en })),
    };
  });
  const lived = cur ? Array.from({ length: Math.max(0, yearNow - cur.startYear) }, (_, i) => { const yr = cur.startYear + i; const HS = '甲乙丙丁戊己庚辛壬癸'; const EB = '子丑寅卯辰巳午未申酉戌亥'; const st = HS[(((yr - 4) % 10) + 10) % 10]; return { year: yr, el: STEM_ELEM[st], step: liftOf(ctx, energyMix(st, EB[(((yr - 4) % 12) + 12) % 12])).step }; }) : [];

  const chNow = chapters.find((c) => c.key === gateNow);
  const claim = words('code.chaptersResolve.claim', 'one', chNow?.energy ? (cur ? 'carrying_decade' : 'carrying') : cur ? 'decade' : 'plain', NONE, { values: { chapter: CHAPTER[gateNow], el: elw(chNow?.energy?.el), an: cur ? an(elw(cur.el)) : null, decade_el: elw(cur?.el) } });
  return {
    energy: true, age, birthYear, nowYear, gateNow,
    claim: { key: 'TEMPLATED tpl_chapters · claim', text: claim, draft: false },
    // the catalogue beat reads `current.persona` as the decade's name
    current: cur ? { el: cur.el, persona: elw(cur.el), startYear: cur.startYear, endYear: cur.endYear } : null,
    strip: luck.filter((l) => l.startAge <= decMax).map((l) => ({ startAge: l.startAge, startYear: l.startYear, el: l.el, persona: elw(l.el), step: l.lift.step, pole: l.lift.step >= 2 ? 'helping' : 'heavy', now: l === cur })),
    chapters, years, lived, fnWord: FN_WORD,
  };
}
// the word of an element the engine keys by its name (owner Q35: the key stays, the page prints the station's word)
function elw(k) { return k ? (words('code.archetypeSchema.ELEMENTS', String(k).toLowerCase()) ?? k) : k; }
