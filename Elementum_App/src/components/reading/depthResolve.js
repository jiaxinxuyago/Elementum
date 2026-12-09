// ===================================================================
// ELEMENTUM · depthResolve — the in-depth sections' page models (round 8)
// ===================================================================
// Owner rulings 2026-10-17/18 (A–G, R1–R5, P1–P6, W1–W15 all A; build
// B1–B4): the Domains reading By position, Life Chapters (the gates with
// their decades, and the years of the current decade), Stars and the
// Energy Blueprint, composed from the in-depth engine (engine/depth) and
// the units written so far (the one content file). Every unit is keyed by its
// station key; a unit not yet written is filled with a plain draft line
// built from the chart and flagged `draft` (B3), so every page reads end
// to end on any chart while the batch is written. Pure: the same models
// feed the screens, the audit kit and the review pages.
// ===================================================================

import { unit as words } from '../../content/readingContentLoader.js';
// B26 (9 December 2026): a unit is read from the content file by its station key (stationUnits.js turns the key into
// the map's address), and the labels and words typed here before are read from the content file too (`words`, and
// `one` for a line of a TEMPLATED family, whose member is `one`). The keys stay here (owner Q35).
import { stationWords, seatDomain } from './stationUnits.js';
const NONE = '-'; const one = (variable, form, values) => words(variable, 'one', form, NONE, values ? { values } : undefined);
import { TG_PERSONA } from '../../content/index.js';
import { TG_PATTERNS } from '../../content/tgPatterns.js';
import { GATES } from '../../content/positions.js';
import { readerAge, decadePole, RULING, GATE_ORDER, GATE_START, GATE_SPAN, DEC_MIN, DEC_MAX, DEPTH_RULES_V2, DOM7, childhoodDecade, MINOR_AGE, ROMANCE_GUESTS } from './domainsResolve.js';
import { pairingContext, pairingHolds, STATE_PAIRING, stateHoldsPairing, ruleStrength } from '../../engine/depth/index.js';
import { structureOf, branchBonds, godProfile, flowYears, starsOf, arrivingStars, voidOf, seasonOf, STRUCTURE_NAME } from '../../engine/depth/index.js';
import { relationOf, STEM_ELEM } from '../../engine/index.js';
// Life Chapters, energy first (owner 2026-10-21, L1–L10 A, live): its own resolver; the round-1 path retired (A4)
import { resolveEnergyChapters } from './chaptersResolve.js';

const GOD_ID = { 比肩: 'bijian', 劫财: 'jiecai', 食神: 'shishen', 伤官: 'shangguan', 偏财: 'piancai', 正财: 'zhengcai', 七杀: 'qisha', 正官: 'zhengguan', 偏印: 'pianyin', 正印: 'zhengyin' };
const STEM_EL = STEM_ELEM; const elWord = (k) => (k ? words('code.archetypeSchema.ELEMENTS', String(k).toLowerCase()) ?? k : k); // the engine's key of a stem's element, and its word
const PINYIN = { 甲: 'jia', 乙: 'yi', 丙: 'bing', 丁: 'ding', 戊: 'wu', 己: 'ji', 庚: 'geng', 辛: 'xin', 壬: 'ren', 癸: 'gui', 子: 'zi', 丑: 'chou', 寅: 'yin', 卯: 'mao', 辰: 'chen', 巳: 'si', 午: 'wu', 未: 'wei', 申: 'shen', 酉: 'you', 戌: 'xu', 亥: 'hai' };
export const CHAPTER = Object.fromEntries(GATE_ORDER.map((g) => [g, words('code.positions.GATES', g, 'chapter_short')]));
const GATE_END = { year: 15, month: 34, day: 47, hour: 120 };
const NUMW = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
const persona = (g) => (TG_PERSONA[g] || g || '').replace(/^The /, '');
const an = (w) => (/^[AEIOU]/.test(w) ? 'an' : 'a');
const pl = (n, one, many) => (n === 1 ? one : many);

// Draft vocabulary (B3): a plain noun phrase per character, used only in
// the draft lines that stand in for units not yet written.
const GLOSS = Object.fromEntries(Object.keys(GOD_ID).map((g) => [g, words('code.depthResolve.GLOSS', g)]));
const STAR_GLOSS = Object.fromEntries([
  'tianyi', 'wenchang', 'tiande',
  'yuede', 'lu', 'jinyu',
  'jiangxing', 'hongluan', 'tianxi',
  'huagai', 'yima', 'taohua',
  'yangren', 'jiesha', 'wangshen',
  'guchen', 'guasu', 'kongwang',
  'kuigang',
].map((id) => [id, words('code.depthResolve.STAR_GLOSS', id)]));
const STAR_NAME = { kongwang: [words('code.stars.STARS', 'kongwang', 'en'), words('code.stars.STARS', 'kongwang', 'zh'), 'test'] };
const GATE_LIFE = Object.fromEntries(GATE_ORDER.map((g) => [g, words('code.positions.GATES', g, 'life_draft')]));
const BOND_KEY = { 六合: 'bind', 六冲: 'clash', 刑: 'punish', 六害: 'harm', 半合: 'frame', 三合: 'frame', 自刑: 'selfpunish' };
const BL = 'code.depthResolve.bond_label'; const BOND_LABEL = Object.fromEntries(['bind', 'clash', 'punish', 'harm', 'frame', 'selfpunish'].map((k) => [k, words(BL, k, 'verb')]));
// the classical spelling order of a branch pair (寅亥合, 卯酉冲), whatever order the gates gave
const CANON = '子丑 寅亥 卯戌 辰酉 巳申 午未 子午 丑未 寅申 卯酉 辰戌 巳亥 子未 丑午 寅巳 卯辰 申亥 酉戌 丑戌 戌未 子卯 子辰 申辰 寅午 午戌 寅戌 亥卯 卯未 亥未 巳酉 酉丑 巳丑'.split(' ');
const canon = (br) => (br.length === 2 && !CANON.includes(br) && CANON.includes(br[1] + br[0]) ? br[1] + br[0] : br);
const FAMILY_NOUN = Object.fromEntries(Object.entries({ wealth: 'action', resource: 'mind', self: 'body', output: 'expression', officer: 'order' }).map(([fam, fn]) => [fam, words('code.depthResolve.FAMILY_NOUN', fn)]));
const SEASON_PHRASE = { 寅: 'early spring', 卯: 'mid-spring', 辰: 'late spring', 巳: 'early summer', 午: 'midsummer', 未: 'late summer', 申: 'early autumn', 酉: 'mid-autumn', 戌: 'late autumn', 亥: 'early winter', 子: 'midwinter', 丑: 'late winter' };
const STRUCT_ID = { 正官: 'zhengguan_ge', 七杀: 'qisha_ge', 正财: 'zhengcai_ge', 偏财: 'piancai_ge', 正印: 'zhengyin_ge', 偏印: 'pianyin_ge', 食神: 'shishen_ge', 伤官: 'shangguan_ge', 建禄: 'jianlu_ge', 月刃: 'yueren_ge', 月劫: 'yuejie_ge' };
const STRUCT_GOD = { 建禄: '比肩', 月刃: '劫财', 月劫: '劫财' };
const FAMILY_OF = { 比肩: 'self', 劫财: 'self', 食神: 'output', 伤官: 'output', 偏财: 'wealth', 正财: 'wealth', 七杀: 'officer', 正官: 'officer', 偏印: 'seal', 正印: 'seal', 建禄: 'self', 月刃: 'self', 月劫: 'self' };

/** A unit by station key: the written text, or the draft line standing in for it. */
const unit = (key, draft) => { const t = stationWords(key); return t ? { key, text: t, draft: false } : { key, text: draft, draft: true }; };

/** A slot template by station key ({god}, {when} …), filled; the draft line stands in while the template is unwritten. */
const fill = (key, slots, draft) => {
  const t = stationWords(key);
  if (!t) return { key, text: draft, draft: true };
  return { key, text: t.replace(/\{(\w+)\}/g, (m, k) => (slots[k] ?? m)), draft: false };
};

/** Where the reader stands in a gate: lived, now or coming. */
export function gateTense(g, age) {
  if (age < GATE_START[g]) return 'coming';
  return age <= GATE_END[g] ? 'now' : 'lived';
}
const gateOfAge = (a) => (a < 16 ? 'year' : a < 35 ? 'month' : a < 48 ? 'day' : 'hour');
const lc = (s) => String(s || '').toLowerCase();

function context(chart, opts) {
  const who = readerAge(chart, opts.year, opts.today) || { age: 30, birthYear: null, nowYear: new Date().getFullYear() };
  const luck = (chart?.luckPillars || []).map((l) => {
    const el = lc(l.element);
    return { god: l.stemTenGod?.zh, el, stem: l.stem, branch: l.branch, startAge: l.startAge, endAge: l.endAge ?? l.startAge + 9, startYear: l.startYear, endYear: l.endYear ?? l.startYear + 9, pole: decadePole(el, opts.roles, opts.condition) };
  });
  const cur = luck.find((l) => l.startAge <= who.age && who.age <= l.endAge) || null;
  return { ...who, luck, cur, hourUnknown: !!opts.hourUnknown };
}
const decLabel = (l, now) => one('code.depthResolve.period_label', now ? 'decade_now' : 'decade', { A: an(persona(l.god)).replace(/^a/, 'A'), persona: persona(l.god), start: l.startYear, end: l.endYear });

// ── Life Chapters ───────────────────────────────────────────────────
/** Life Chapters, energy first: chaptersResolve.js (owner 2026-10-21, L1–L10 A). */
export function resolveChapters(chart, positions, opts = {}) {
  return resolveEnergyChapters(chart, positions, opts);
}

// ── Stars ───────────────────────────────────────────────────────────
function starMeta(id, natalRow) {
  if (STAR_NAME[id]) { const [en, zh, kind] = STAR_NAME[id]; return { en, zh, kind }; }
  return { en: natalRow.en, zh: natalRow.zh, kind: natalRow.kind };
}
const SW = 'code.depthResolve.star_where'; const gateWhere = (g, age, birthYear) => { const t = gateTense(g, age); return one(SW, t === 'now' ? 'gate_now' : t === 'coming' && birthYear != null ? 'gate_from' : 'gate', { gate: GATES[g], chapter: CHAPTER[g], year: birthYear == null ? null : birthYear + GATE_START[g] }); };
const bare = (en) => en.replace(/^the /, '');
/** The Empty Seat note, by form (help, test) and the reading's tense: the `.lived` key under a lived reading, else (or if it is unwritten) the present form. */
const voidNote = (form, tense) => { const k = `TEMPLATED tpl_stars · star_void.${form}`; return unit(tense === 'lived' && stationWords(`${k}.lived`) ? `${k}.lived` : k, 'This guest shares a place with your Empty Seat, and you meet it more lightly.'); };
/**
 * The guests who help, the guests who test, and the guests on their way with the
 * decades (Seeker) and the years (Advisor). Owner round 9 v5, all A (2026-11-14):
 * G0 a star visits a gate and never sits in a seat; S3 one card per star with a
 * labelled reading per gate; S4 a note under a star whose branch sits on the
 * Empty Seat (空亡); S6 the years are this year and the next four.
 */
export function resolveStars(chart, opts = {}) {
  const c = context(chart, opts); const { age, birthYear, nowYear, luck, cur } = c;
  const natal = starsOf(chart, { hourUnknown: c.hourUnknown });
  const empty = voidOf(chart.pillars.day);
  const byId = new Map();
  for (const s of natal) { if (!byId.has(s.id)) byId.set(s.id, { id: s.id, ...starMeta(s.id, s), gates: [], parts: [] }); byId.get(s.id).gates.push(s.gate); byId.get(s.id).parts.push(s.part); }
  const card = (s) => ({
    ...s,
    where: s.gates.length === 1 ? gateWhere(s.gates[0], age, birthYear) : s.gates.map((g) => GATES[g]).join(' · '),
    line: unit(`STAR ${s.id} · line`, STAR_GLOSS[s.id]),
    readings: s.gates.map((g, i) => {
      const t = gateTense(g, age);
      const onEmpty = s.id !== 'kongwang' && s.parts[i] === 'branch' && empty.includes(chart.pillars[g].branch);
      return { gate: g, tense: t, label: s.gates.length > 1 ? gateWhere(g, age, birthYear) : null,
        ...unit(`STAR ${s.id} · reading.${g}.${t}`, `${bare(s.en).replace(/^./, (x) => x.toUpperCase())} visits your ${GATES[g]}, in your ${CHAPTER[g]}. ${STAR_GLOSS[s.id]}`),
        emptyNote: onEmpty ? voidNote(s.kind === 'help' ? 'help' : 'test', t) : null };
    }),
  });
  const cards = [...byId.values()].map(card);
  // the Empty Seat note (owner ST-3 A, 2026-12-01): once per card, under the last reading that carries it; when three or
  // more cards carry it, once only, on the Empty Seat's own card (a `star_void.own` unit if one is written, else the test form)
  const noted = cards.filter((s) => s.readings.some((r) => r.emptyNote));
  const own = noted.length >= 3 ? cards.find((s) => s.id === 'kongwang') : null;
  for (const s of noted) { const keep = own ? -1 : s.readings.map((r) => !!r.emptyNote).lastIndexOf(true); s.readings.forEach((r, i) => { if (i !== keep) r.emptyNote = null; }); }
  if (own) { const r = own.readings[own.readings.length - 1]; r.emptyNote = voidNote(stationWords('TEMPLATED tpl_stars · star_void.own') ? 'own' : 'test', r.tense); }
  const help = cards.filter((s) => s.kind === 'help'); const test = cards.filter((s) => s.kind !== 'help');
  // on their way: the current decade and the next (Seeker), this year and the next four (Advisor, S6)
  const next = cur ? luck[luck.indexOf(cur) + 1] : luck.find((l) => l.startAge > age);
  const arriving = [];
  for (const l of [cur, next].filter(Boolean)) {
    const t = l === cur ? 'now' : 'coming';
    // P-3 A (owner 2026-12-01): neither romance guest comes with a decade the reader is in, or enters, under sixteen
    const young = age < MINOR_AGE && l.startAge < MINOR_AGE;
    for (const s of arrivingStars(chart, l, { hourUnknown: c.hourUnknown }).filter((x) => !x.natal && !(young && ROMANCE_GUESTS.has(x.id)))) {
      const m = starMeta(s.id, s);
      arriving.push({ id: s.id, ...m, decade: { ...l, persona: persona(l.god) }, where: one(SW, 'decade', { persona: persona(l.god), start: l.startYear, end: l.endYear }), line: unit(`STAR ${s.id} · line.arriving`, `${bare(m.en).replace(/^./, (x) => x.toUpperCase())} visits with this decade.`),
        reading: unit(`STAR ${s.id} · arriving.decade.${t}`, `${bare(m.en).replace(/^./, (x) => x.toUpperCase())} visits with this decade. ${STAR_GLOSS[s.id]}`) });
    }
  }
  // one card, and one chip, for a guest that visits this decade and the next (owner ST-6 A, 2026-12-01; in practice the
  // Empty Seat): the current decade's card stays and its label and chip run to the end of the next decade
  for (let i = arriving.length - 1; i > 0; i--) {
    const first = arriving.findIndex((x) => x.id === arriving[i].id); if (first === i) continue;
    const a = arriving[first]; const b = arriving[i];
    a.decades = [...(a.decades || [a.decade]), b.decade];
    { const names = a.decades.map((d) => d.persona).filter((x, k, all) => all.indexOf(x) === k).join(' and '); a.where = one(SW, pl(a.decades.length, 'decade', 'decades'), { persona: names, personas: names, start: a.decade.startYear, end: b.decade.endYear }); }
    a.decade = { ...a.decade, endYear: b.decade.endYear };
    arriving.splice(i, 1);
  }
  const yearRows = [];
  if (nowYear != null) for (let y = nowYear; y <= nowYear + 4; y++) {
    const HS = '甲乙丙丁戊己庚辛壬癸'; const EB = '子丑寅卯辰巳午未申酉戌亥';
    const p = { stem: HS[(((y - 4) % 10) + 10) % 10], branch: EB[(((y - 4) % 12) + 12) % 12] };
    const young = age + (y - nowYear) < MINOR_AGE; // P-3 A: nor under a year the reader lives under sixteen
    for (const s of arrivingStars(chart, p, { hourUnknown: c.hourUnknown }).filter((x) => !x.natal && !(young && ROMANCE_GUESTS.has(x.id)))) {
      const m = starMeta(s.id, s);
      yearRows.push({ id: s.id, year: y, ...m, reading: unit(`STAR ${s.id} · arriving.year`, `${bare(m.en).replace(/^./, (x) => x.toUpperCase())} visits ${y === nowYear ? 'this year' : 'that year'}. ${STAR_GLOSS[s.id]}`) });
    }
  }
  // by year: one row per guest, with every year it visits in its label (owner ST-6 A, 2026-12-01), in order of first visit
  const yearStars = [];
  for (const r of yearRows) { const g = yearStars.find((x) => x.id === r.id); if (g) g.years.push(r.year); else yearStars.push({ ...r, years: [r.year] }); }
  for (const g of yearStars) { const ys = g.years.map(String); g.when = ys.length < 2 ? ys[0] : `${ys.slice(0, -1).join(', ')} and ${ys[ys.length - 1]}`; g.label = `${g.when} · ${g.en}`; }
  const helper = arriving.some((s) => s.kind === 'help');
  const n = cards.length;
  const claim = one('code.depthResolve.stars_claim', `${pl(n, 'single', 'many')}${helper ? '_helper' : ''}`, { Count: NUMW[n] || n });
  return { age, claim: { key: 'TEMPLATED tpl_depth · stars.claim', text: claim, draft: false }, help, test, arriving, yearStars, count: n };
}

// ── Energy Blueprint ────────────────────────────────────────────────
// R3 A: one bond line per pair of gates, the strongest relation first; a full 三刑 (寅巳申, 丑戌未) prints once across its gates
const BOND_RANK = { 六冲: 6, 刑: 5, 六害: 4, 六合: 3, 三合: 2, 半合: 2, 自刑: 1 };
const TRIOS = ['寅巳申', '丑戌未'];
function oneBondPerPair(list) {
  let out = list;
  for (const t of TRIOS) {
    const xs = out.filter((b) => b.type === '刑' && [...b.branches].every((x) => t.includes(x)));
    const has = new Set(xs.flatMap((b) => [...b.branches]));
    if ([...t].every((x) => has.has(x))) {
      const gates = [...new Set(xs.flatMap((b) => b.gates))];
      out = [...out.filter((b) => !xs.includes(b)), { type: '刑', en: 'punishment', gates, branches: t, trio: true }];
    }
  }
  const best = new Map();
  for (const b of out) {
    const k = [...b.gates].sort().join('|'); const o = best.get(k);
    if (!o || BOND_RANK[b.type] > BOND_RANK[o.type]) best.set(k, b);
  }
  return [...best.values()];
}
const NUM_LOWER = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
const shareWords = (x) => one('code.depthResolve.shareWords', x >= 0.72 ? 'from_72' : x >= 0.6 ? 'from_60' : x >= 0.5 ? 'from_50' : 'under_50');
// the station slug of each breaker (the engine names them in classical terms)
const BREAKER_ID = { 比劫: 'peers', 官杀混杂: 'mixed', 伤官: 'virtuoso', 七杀: 'general', 偏印: 'alchemist', 正官: 'magistrate', 财: 'money', '食神 starved': 'starved', 'uncontrolled pressure': 'unchecked', 'nothing to use the strength on': 'idle' };
const BREAKER = { 比劫: 'equals beside it', 官杀混杂: 'the Magistrate and the General mixing', 伤官: 'the Virtuoso', 七杀: 'the General', 偏印: 'the Alchemist', 正官: 'the Magistrate', 财: 'money pressing on it', '食神 starved': 'thinking that starves making', 'uncontrolled pressure': 'pressure nothing holds in check', 'nothing to use the strength on': 'strength with no outlet' };
// what protects a structure, then how the decades bring it ({when}: now, next, later), have brought it, or never do
const RESCUE = {
  officer: ['Outside pressure protects it, a boss or a rule or a deadline', 'and you meet that pressure in your decades {when}'],
  output: ['What you make protects it, work you finish and show', 'and you find the time to make it in your decades {when}'],
  seal: ['Support protects it, a teacher or a backer or a home base', 'and you find that support in your decades {when}'],
  wealth: ['Money protects it, a steady income or a shared venture', 'and you meet it in your decades {when}'],
};
// {when} names the decades in words that follow "in" (R8 A): this decade, your next decade, a later decade …
const WHEN = Object.fromEntries(['now', 'next', 'later', 'now next', 'now later', 'next later', 'now next later'].map((k) => [k, one('code.depthResolve.WHEN', k.replace(/ /g, '_'))]));
// the dev-site state notes name the strain in plain words when a note is unwritten
const BREAKER_V2 = { peers: 'equals beside it', mixed: 'the Magistrate and the General mixing', virtuoso: 'the Virtuoso', general: 'the General', alchemist: 'the Alchemist', magistrate: 'the Magistrate', money: 'money pressing on it', starved: 'thinking that starves making', unchecked: 'pressure nothing holds in check', idle: 'strength with no outlet', heavy: 'a weight heavier than your own strength', heavywealth: 'more money than your strength can hold', excess: 'more of one force than you can use', drained: 'more output than your strength can feed' };
const rescueText = (fam, when) => `${RESCUE[fam][0]}, ${when === null ? 'and no decade of yours brings it' : when === 'already lived' ? 'and the decades that brought it are behind you' : RESCUE[fam][1].replace('{when}', when)}.`;
/** The four parts: the structure, what the chart runs on and lacks (with the season), seen and unseen, pairings and clashes. */
export function resolveBlueprint(chart, positions, opts = {}) {
  const c = context(chart, opts); const { age, luck, cur } = c; const hu = c.hourUnknown;
  const dm = chart.pillars.day.stem; const dmEl = STEM_EL[dm];
  // 1 · the structure
  const v2 = opts.bpRules ?? DEPTH_RULES_V2;
  const dom7 = opts.dom7 ?? DOM7; // DOM-7 A (owner 2026-12-01): the dev site first
  const s = structureOf(chart, { strength: ruleStrength(chart), hourUnknown: hu, luck: chart.luckPillars, rules: v2 ? 'v2' : 'v1', dom7 });
  const sGod = STRUCT_GOD[s.key] || s.key; const P = persona(sGod);
  const reading = unit(`STRUCTURE ${STRUCT_ID[s.key]} · reading`, `Your chart is built around the ${P}, and its ${GLOSS[sGod]} organises the rest of your reading.`);
  const w = s.why; const holder = persona(w.holder);
  const ruleText = w.how === 'lu' ? 'Your strongest seat holds your own element at full strength, and you answer first to what you make of yourself.'
    : w.how === 'ren' ? 'Your strongest seat holds your own element at its sharpest, and you answer first to your own will.'
      : w.how === 'none' ? `Nothing hidden in your strongest seat shows on your stems. The ${P} who holds it is the organising force of your life, and you answer to it first.`
        : w.how === 'main' ? `The ${P} who holds your strongest seat also shows on ${NUM_LOWER[w.shown] || w.shown} of your stems, and you answer to it before anything else in your chart.`
          : `The ${w.element} hidden in your strongest seat shows on ${NUM_LOWER[w.shown] || w.shown} of your stems. That makes the ${P} the organising force of your life, and you answer to it more than to the ${holder} who holds the seat.`;
  const statusLabel = words('code.depthResolve.statusLabel', s.status) ?? undefined;
  const breakers = s.breaker === '比劫' || s.breaker === 'peers' ? [...new Set(positions.filter((p) => p.god === '比肩' || p.god === '劫财').map((p) => persona(p.god)))] : [];
  const fam = FAMILY_OF[s.key];
  const statusText = s.status === 'formed' ? 'Nothing in your chart pulls against it, and you can lean on it without a second thought.'
    : fam === 'wealth' && s.breaker === '比劫' && breakers.length ? `The ${breakers.join(' and the ')} ${pl(breakers.length, 'stands', 'stand')} close to your ${P}${positions.filter((p) => p.god === sGod).length > 1 ? 's' : ''}, and you keep losing a share of what you earn to equals.`
      : s.status === 'broken' ? `It is broken by ${BREAKER[s.breaker] || s.breaker}, and you carry the strain of it until something in your decades repairs it.`
        : `It holds, and ${BREAKER[s.breaker] || s.breaker} keeps pulling at it, and you feel that pull most in the years that feed it.`;
  // the state note, keyed by structure (R7 A), then by family while a structure's own note is unwritten
  const bId = v2 ? s.breakerId : BREAKER_ID[s.breaker] || 'none';
  const statusText2 = v2 ? (s.status === 'formed' ? (bId === 'cured' ? 'Something in your chart pulls against it, and something else in your chart answers it, and you can lean on it.' : 'Nothing in your chart pulls against it, and you can lean on it without a second thought.')
    : `It ${s.status === 'broken' ? 'is broken by' : 'holds, and feels the pull of'} ${BREAKER_V2[bId] || bId}, and you feel it most in the years that feed it.`) : statusText;
  const byStructure = `STRUCTURE ${STRUCT_ID[s.key]} · status.${s.status}.${bId}`;
  // AU-7 A (owner 2026-11-29): a formed note keyed by the classical path that formed it, when that note is written
  const byPath = v2 && s.path ? `${byStructure}.${s.path}` : null;
  const statusKey = byPath && stationWords(byPath) ? byPath : stationWords(byStructure) || v2 ? byStructure : `STRUCTURE ${fam} · status.${s.status}.${bId}`;
  const statusUnit = fill(statusKey, { breakers: breakers.join(' and the '), stand: pl(breakers.length, 'stands', 'stand'), gods: P }, statusText2);
  const rel = (l) => (l === cur ? 'now' : cur && l.startYear === (luck[luck.indexOf(cur) + 1] || {}).startYear ? 'next' : l.endAge < age ? 'already lived' : 'later');
  let rescueDecs = s.rescueDecades.map((r) => luck.find((l) => l.startYear === r.startYear)).filter((l) => l && l.startAge <= DEC_MAX);
  // RB-003: with none inside the reading window, the decades past 75 the engine computes, before the .none form says no
  // decade brings it
  if (!rescueDecs.length) rescueDecs = s.rescueDecades.map((r) => luck.find((l) => l.startYear === r.startYear)).filter(Boolean);
  // DOM-7 A (B-005): an idle self structure names the family of its nearest decade still to come (officer, wealth or
  // output), with that family's decades; with none to come it reads the officer, as before
  let rescueFam = s.rescue;
  if (dom7 && s.breakerId === 'idle') { const near = rescueDecs.find((l) => rel(l) !== 'already lived'); rescueFam = near ? FAMILY_OF[near.god] : 'officer'; rescueDecs = rescueDecs.filter((l) => FAMILY_OF[l.god] === rescueFam); }
  const ahead = rescueDecs.filter((l) => rel(l) !== 'already lived');
  const when = WHEN[[...new Set(ahead.map(rel))].join(' ')] || WHEN.later;
  const rescueForm = !rescueDecs.length ? '.none' : !ahead.length ? '.lived' : '';
  const rescue = rescueFam ? {
    label: [one('code.depthResolve.rescue_label', 'label'), ...rescueDecs.map((l) => one('code.depthResolve.rescue_label', 'decade', { god: persona(l.god), start_year: l.startYear, end_year: l.endYear }))].join(' · '),
    ...fill(`TEMPLATED tpl_depth · rescue.${rescueFam}${rescueForm}`, { when }, rescueText(rescueFam, !rescueDecs.length ? null : ahead.length ? when : 'already lived')),
  } : null;
  // 2 · strongest, missing, the season
  const els = Object.entries(chart.elements || {}).map(([e, v]) => [e, v.score || 0]).sort((a, b) => b[1] - a[1]);
  const [e1, e2] = els; const noun = (e) => FAMILY_NOUN[relationOf(e, dmEl)] || 'your own strength';
  const strongest = e1[1] >= 0.5
    ? fill('TEMPLATED tpl_depth · strongest.one', { a: e1[0], share: shareWords(e1[1]), a_noun: noun(e1[0]) }, `${e1[0]} alone carries ${shareWords(e1[1])} of your chart, and you live mostly through ${noun(e1[0])}.`)
    : fill('TEMPLATED tpl_depth · strongest.two', { a: e1[0], b: e2[0], share: shareWords(e1[1] + e2[1]), a_noun: noun(e1[0]), b_noun: noun(e2[0]) }, `${e1[0]} and ${e2[0]} carry ${shareWords(e1[1] + e2[1])} of your chart, and you live mostly through ${noun(e1[0])} and ${noun(e2[0])}.`);
  const profile = godProfile(chart, { hourUnknown: hu });
  const season = seasonOf(chart, { hourUnknown: hu });
  const seasonGods = new Set((season?.asks || []).map((a) => a.god));
  const missing = profile.filter((g) => g.state === 'absent').map((g) => {
    // every decade the engine computes, not only those to 75: "no decade of yours brings it" only where none does (RB-003)
    const decs = luck.filter((l) => l.god === g.god);
    const nowOrNext = decs.find((l) => l.endAge >= age);
    const ML = (form, l) => one('code.depthResolve.missing_label', form, { god: persona(g.god), start_year: l?.startYear, end_year: l?.endYear }); const tag = [ML(hu ? 'hour_unknown' : 'no_god'), seasonGods.has(g.god) ? ML('season') : null,
      nowOrNext ? ML(nowOrNext.startAge <= age ? 'decade_now' : 'decade_coming', nowOrNext) : decs.length ? ML('decade_lived', decs[decs.length - 1]) : ML('no_decade')].filter(Boolean).join(' · ');
    // AU-8 A (owner 2026-11-29): with no birth hour the label carries the Hour Gate caveat, and the line under it is the
    // plain missing line (the missing.open versions repeated the caveat and tied a habit to the unknown hour; retired).
    return { god: g.god, label: tag, ...unit(`GOD ${GOD_ID[g.god]} · missing`, `No ${persona(g.god)} sits in your chart, and its ${GLOSS[g.god]} reaches you only from outside.`) };
  });
  const seasonReading = season ? unit(`SEASON ${PINYIN[dm]}.${PINYIN[season.month]} · reading`, `You were born in ${SEASON_PHRASE[season.month]}, and your season asks for ${season.asks.filter((a) => a.rank === 'primary').map((a) => elWord(STEM_EL[a.stem])).filter((x, i, arr) => arr.indexOf(x) === i).join(' first and ')}${season.asks.filter((a) => a.rank === 'primary').length > 1 ? ' second' : ''}.`) : null;
  // AU-14 A (owner 2026-11-29, under I1 A): when the season warns against the very character the structure is built on,
  // one line joins the two statements on the page
  // DOM-7 A (B-002, RB-007): not when the season asks for the avoided stem's element through another stem (辛 in 子 avoids
  // 癸 and asks 壬), since the line names the whole element
  const warned = season ? season.avoid.find((a) => a.god === sGod && !(dom7 && season.asks.some((x) => STEM_EL[x.stem] === STEM_EL[a.stem]))) : null;
  const bridge = warned ? fill('TEMPLATED tpl_depth · bridge.season_structure', { element: elWord(STEM_EL[warned.stem]) }, `Your chart is built on ${elWord(STEM_EL[warned.stem])}, and your season asks for less of it.`) : null;
  const NL = 'code.depthResolve.need_label'; const STATE_WORD = Object.fromEntries(['shown', 'rooted', 'hidden'].map((st) => [st, words(NL, st, 'word')]));
  const primaryOrder = (season?.asks || []).filter((a) => a.rank === 'primary').map((a) => a.stem);
  const needs = (season?.asks || []).filter((a) => a.state !== 'absent').map((a) => ({
    label: words(NL, 'frame', NONE, NONE, { values: { rank: words(NL, 'rank', a.rank === 'primary' ? (['first', 'second', 'third'][primaryOrder.indexOf(a.stem)] || 'need') : 'support'), stem: a.stem, persona: persona(a.god), state: STATE_WORD[a.state] } }),
    ...unit(`GOD ${GOD_ID[a.god]} · season_need.${a.state}`, `The ${persona(a.god)} your season asks for ${{ shown: 'shows plainly', rooted: 'sits inside a branch', hidden: 'hides deep' }[a.state]} in your chart.`),
  }));
  const seasonCell = season ? { name: `${season.monthName}${dm}`, asks: season.asks.map((a) => a.stem).join(''), absentNeeds: season.asks.filter((a) => a.state === 'absent').map((a) => persona(a.god)) } : null;
  // 3 · seen and unseen
  const plainGods = []; const insideGods = [];
  for (const p of positions) (p.kind === 'stem' ? plainGods : insideGods).push(p.god);
  const tally = (arr) => [...new Set(arr)].map((g) => ({ god: g, n: arr.filter((x) => x === g).length }));
  const plain = tally(plainGods).map(({ god, n }) => ({ label: `the ${persona(god)}${n > 1 ? `, ${n === 2 ? 'twice' : `${NUM_LOWER[n]} times`}` : ''}`, ...unit(`GOD ${GOD_ID[god]} · seen.plain`, `You come across with the ${persona(god)}'s ${GLOSS[god]}.`) }));
  const inside = tally(insideGods).map(({ god }) => ({ label: `the ${persona(god)}`, ...unit(`GOD ${GOD_ID[god]} · seen.inside`, `Inside, you carry the ${persona(god)}'s ${GLOSS[god]}.`) }));
  const seenClose = unit('TEMPLATED tpl_depth · seen.close', 'Only the people you live with meet the second list.');
  // 4 · pairings and clashes: the god pairings the seats carry (one per seat, TG_PATTERNS order), then the branch bonds
  const present = new Set(positions.map((p) => p.god)); const taken = new Set(); const pairs = [];
  const pctx = v2 ? pairingContext(chart, positions, { structure: s.key }) : null;
  for (const tp of TG_PATTERNS) {
    const [a, b] = tp.gods; if (!a.some((g) => present.has(g)) || !b.some((g) => present.has(g))) continue;
    if (pctx && (!pairingHolds(tp.key, pctx) || STATE_PAIRING[s.breakerId] === tp.key)) continue;
    if (pctx && dom7 && stateHoldsPairing(tp.key, s, positions)) continue; // DOM-7 A: nor one the state names as its cure or overrules
    const carriers = positions.filter((p) => !taken.has(p.id) && (a.includes(p.god) || b.includes(p.god)));
    if (!carriers.length) continue; carriers.forEach((p) => taken.add(p.id));
    pairs.push({ label: `${tp.en} · ${tp.zh}`, ...unit(`TG_PATTERN ${tp.key} · blueprint_line`, `${tp.en} runs through your chart, and you feel it in more than one part of your life.`) });
  }
  const bonds = oneBondPerPair(branchBonds(chart, { hourUnknown: hu })).map((b) => {
    const gs = b.gates.filter((g) => GATE_ORDER.includes(g)).sort((x, y) => GATE_ORDER.indexOf(x) - GATE_ORDER.indexOf(y));
    const k = BOND_KEY[b.type];
    // a bond that dates a change to a gate reads lived or coming by the reader's age (R3 A)
    const baseKey = `TEMPLATED tpl_depth · bond.${k}.${b.trio ? `${gs[0]}_${gs[gs.length - 1]}` : gs.join('_')}`; const tenseKey = `${baseKey}.${age >= GATE_START[gs[gs.length - 1]] ? 'lived' : 'coming'}`;
    // DOM-6 A (owner 2026-12-01, R13 extended to the bonds): past the end of the bond's later gate, its past version when one is written
    const pastKey = age > GATE_END[gs[gs.length - 1]] && stationWords(`${baseKey}.lived_past`) ? `${baseKey}.lived_past` : null; const short = (g) => GATES[g].replace(' Gate', ''); const ends = { earlier: short(gs[0]), later: short(gs[gs.length - 1]) };
    const label = words(BL, k, 'line', NONE, { values: b.type === '自刑' ? { ...ends, branch: b.branches[0] } : { ...ends, verb: BOND_LABEL[k].toLowerCase(), branches: canon(b.branches) } }); // the line of the kind: 自刑 names the shared branch, the others the verb and the branches with their mark
    const lab = b.trio ? words(BL, 'punish', 'trio', NONE, { values: { ...ends, middle: gs.slice(1, -1).map(short).join(', '), branches: b.branches } }) : label;
    // kind and gates are for the page's figure (which gates a tie joins), not reading text
    return { type: b.type, kind: k, gates: gs, label: lab.charAt(0).toUpperCase() + lab.slice(1), ...unit(pastKey || (stationWords(tenseKey) ? tenseKey : baseKey), `Your ${GATES[gs[gs.length - 1]]} ${BOND_LABEL[k].toLowerCase()} your ${GATES[gs[0]]}, and ${GATE_LIFE[gs[gs.length - 1]]} and ${GATE_LIFE[gs[0]]} move together.`) };
  });
  const hard = bonds.some((b) => ['六冲', '刑', '六害', '自刑'].includes(b.type));
  const noneHard = hard ? null : unit('TEMPLATED tpl_depth · bond.none_hard', 'No clashes, punishments or harms sit between your gates, and you argue with yourself less than most people do.');
  const [zh, en] = STRUCTURE_NAME[s.key] || [s.key, s.key];
  return {
    title: one('code.depthResolve.blueprint_title', NONE, { An: an(en).replace(/^a/, 'A'), name: en, zh }), zh, en,
    structure: { reading, rule: fill(`TEMPLATED tpl_depth · structure_rule.${w.how}`, { element: w.element, count: NUM_LOWER[w.shown] || w.shown, god: P, holder }, ruleText), statusLabel, status: statusUnit, rescue },
    runs: { strongest, missing, season: seasonReading, bridge, needs, seasonCell },
    seen: { plain, inside, close: seenClose },
    pairs: { pairs, bonds, noneHard },
    // figures only (design pass BP1 A): the leading elements and what the season asks for, as data
    fig: { top: (e1[1] >= 0.5 ? [e1[0]] : [e1[0], e2[0]]).map((e) => String(e).toLowerCase()), asks: (season?.asks || []).map((a) => ({ stem: a.stem, rank: a.rank, state: a.state })), pick: w.stem || null, shown: w.shown || 0 },
  };
}

// ── Domains, By position (B4 A) ─────────────────────────────────────
/** A domain page from resolveDomains, re-cut By position: How you are, then each ruling seat in gate order with the gap row, plus the Advisor tabs. */
export function resolveDomainView(page, chart, content, opts = {}) {
  const c = context(chart, opts); const { age, birthYear, nowYear, luck, cur } = c; const d = page.domain;
  const SM = (form, values) => one('code.depthResolve.seat_meta', form, values); const DI = 'code.depthResolve.domain_intro'; // (`content` stays for the callers and is not read: the words come from the content file)
  const gateNow = gateOfAge(age);
  const blocks = [];
  for (const p of page.seats) {
    const t = gateTense(p.gateKey, age); const u = seatDomain(p.id, d) || {};
    const useAhead = t === 'coming' && u.ahead;
    // a reader past the Month or Day Gate reads its beat in the past (R13 A)
    const usePast = !useAhead && t === 'lived' && (p.gateKey === 'month' || p.gateKey === 'day') && u.lived_past;
    const text = useAhead ? u.ahead : usePast ? u.lived_past : u.lived || u.ahead || null;
    const meta = [CHAPTER[p.gateKey], t === 'coming' ? SM(birthYear == null ? 'from' : 'from_year', { age: GATE_START[p.gateKey], year: birthYear == null ? null : birthYear + GATE_START[p.gateKey] }) : GATE_SPAN[p.gateKey], p.kind === 'stem' ? SM('plain_view') : null, SM(`tense_${t}`)].filter(Boolean).join(' · ');
    // AU-11 A (owner 2026-11-29): a forward beat gives way to the same character's heavy decade in the same years
    const heavy = useAhead && luck.some((l) => l.god === p.god && l.pole === 'heavy' && l.startAge <= GATE_END[p.gateKey] && l.endAge >= GATE_START[p.gateKey]);
    const bow = heavy ? stationWords('TEMPLATED tpl_depth · seat.heavy_decade') : null;
    blocks.push({ kind: 'seat', gate: p.gateKey, seat: p, name: p.term, meta, text: bow && text ? `${text} ${bow}` : text, src: `POSITION ${p.id} · domain_climb.${d}.${useAhead ? 'ahead' : usePast ? 'lived_past' : 'lived'}`, count: 1 });
  }
  // AU-11 A: two seats in one gate are one paragraph, the first seat's beat with both named (each writing its own past
  // for the same years repeated or contradicted the other, re-audit DB-003)
  for (let i = blocks.length - 1; i > 0; i--) {
    const j = blocks.findIndex((x) => x.kind === 'seat' && x.gate === blocks[i].gate);
    if (j < i && blocks[i].kind === 'seat') {
      const lead = blocks[j]; const other = blocks[i];
      // DOM-7 A (D-001): when the page's lead seat (How you are) is the second seat, the block reads its beat, so the page
      // does not give two habits for the same years; the other seat is named in the label only
      if ((opts.dom7 ?? DOM7) && page.lead && other.seat.id === page.lead.id) { lead.text = other.text; lead.src = other.src; }
      lead.name = `${lead.seat.persona} and ${other.seat.persona.replace(/^The /, 'the ')} in your ${GATES[lead.gate]}`;
      lead.count += other.count; blocks.splice(i, 1);
    }
  }
  // the gap row: the reader's own gate holds no seat for this domain. A decade that rules this domain may run in that
  // gate; its line shows only on the Advisor tab, so the row is kept and flagged, and the page hides it only for a reader
  // whose tier shows that decade (AU-10 A, owner 2026-11-29; it was dropped for everyone, section audit DA-001)
  const decInGate = luck.some((l) => RULING[l.god]?.includes(d) && l.startAge <= age && l.endAge >= GATE_START[gateNow]);
  if (page.seats.length && gateNow !== 'year' && !page.seats.some((p) => p.gateKey === gateNow) && !(gateNow === 'hour' && c.hourUnknown)) {
    const g = stationWords(`TEMPLATED tpl_domains · domain_gaps.${d}.${gateNow}`);
    if (g) blocks.push({ kind: 'gap', gate: gateNow, decInGate, label: one('code.depthResolve.gap_label', NONE, { chapter: CHAPTER[gateNow], age: GATE_START[gateNow], domain: d }), text: g, src: `TEMPLATED tpl_domains · domain_gaps.${d}.${gateNow}` });
  }
  blocks.sort((a, b) => GATE_ORDER.indexOf(a.gate) - GATE_ORDER.indexOf(b.gate) || (a.kind === 'gap' ? -1 : 0));
  const per = GATE_ORDER.map((g) => [g, page.seats.filter((p) => p.gateKey === g).length]).filter(([, n]) => n);
  const n = page.seats.length;
  // one chapter holds them all: say so once (section audit DA-028, DD-033, DE-035)
  const where = per.length === 1 ? one(DI, n === 1 ? 'sits_one' : n === 2 ? 'sits_both' : 'sits_all', { number: NUMW[n].toLowerCase(), chapter: CHAPTER[per[0][0]] })
    : `${per.map(([g, k], i) => one(DI, i === 0 ? pl(k, 'split_first_one', 'split_first_many') : 'split_next', { Number: NUMW[k], number: NUMW[k].toLowerCase(), chapter: CHAPTER[g] })).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`;
  const intro = n ? `${one(DI, pl(n, 'rules_one', 'rules_many'), { Number: NUMW[n], domain: d })} ${where}` : one(DI, 'rules_none', { domain: d });
  // the Advisor tabs: By decade (the decade lines already written) and By year (drafts)
  const byDecade = luck.filter((l) => RULING[l.god]?.includes(d) && l.startAge >= DEC_MIN && l.startAge <= DEC_MAX && !childhoodDecade(l, d)).map((l) => {
    const t = l.endAge < age ? 'lived' : 'ahead';
    return { label: decLabel(l, l === cur), text: stationWords(`GOD ${GOD_ID[l.god]} · decade_lines.${d}.${l.pole}.${t}`) || null, src: `GOD ${GOD_ID[l.god]} · decade_lines.${d}.${l.pole}.${t}` };
  }).filter((x) => x.text);
  const byYear = cur ? flowYears(chart, Math.max(nowYear, cur.startYear), cur.endYear, { hourUnknown: c.hourUnknown }).filter((y) => RULING[y.god]?.includes(d)).map((y) => ({
    label: one('code.depthResolve.period_label', 'year', { year: y.year, a: an(persona(y.god)), persona: persona(y.god) }), ...unit(`GOD ${GOD_ID[y.god]} · year_domain.${d}`, `${an(persona(y.god)).replace(/^a/, 'A')} ${persona(y.god)} year touches your ${d.toLowerCase()}, and its ${GLOSS[y.god]} runs through it.`),
  })) : [];
  return { domain: d, headline: page.headline, intro, how: page.how, pattern: page.pattern, blocks, byDecade, byYear, lit: page.seats.map((p) => p.id), empty: page.empty, notes: page.notes };
}
