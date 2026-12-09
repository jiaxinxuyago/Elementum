// ===================================================================
// ELEMENTUM · yearResolve — the year reading's page model (REA_20)
// ===================================================================
// Joins the engine's reading of a year for one chart to the station's
// words, tier by tier. The words are read from the content file's dev only part
// (src/content/reading-content.dev.json) at the map's address (B26 G3). One topic, one titled paragraph
// (owner 2026-12-02): every section is { id, title, mark?, text, key }.
// A unit that is not written leaves its section out and is listed in
// `missing`, so a year whose words are not written yet returns null.
//   resolveYear(chart, { date, birthDate, hourUnknown }) →
//     { sign, name, lunar, mantraTitle, mantra, closing, free: [section], seeker: [section], turns, world: { zh, name, lines, parts: [section] },
//       own: { zh, name, text, lineTitle, lineText } | { none, text }, teaseSeeker, teaseAdvisor, missing }
// ===================================================================
// The year reading's words are dev only units (the map marks every `tpl_year` variable dev_only): they are read
// through the door of the dev only part, which a build holds only when this resolver is reached.
import { unit } from '../../../content/readingContentDev.js';
import { elWord, bondWord, reactionWord, yearNameOf } from './almanacWords.js';
import { buildEnergyChart, getTenGod } from '../../../engine/index.js';
import { arrivingStars } from '../../../engine/depth/index.js';
import { almanacContext, periodOf, readPeriod, RULING, GOD_ID, GATE_DOMAIN, KIND } from '../../../engine/almanac/index.js';
import { yearSign } from '../../../engine/almanac/yearSign.js';
import { turningPoints } from '../../../engine/almanac/yearReactions.js';

const lc = (s) => String(s || '').toLowerCase();
const SIGN = (s) => (s > 0 ? 'grow' : s < 0 ? 'release' : 'even');
const isStrong = (chart) => { const s = String(chart?.dayMaster?.strength || ''); return /strong/.test(s) && !/weak/.test(s); };

// ── the year's words ────────────────────────────────────────────────
// The resolver names a unit by its station key (`feel.丙午.body.grow`, `lived.title.turn`). yearWords turns that key
// into the address the data variable map gives the unit (the variable `tpl_year · <family>`, the member, the form, and
// the year sign as a step of its own) and reads it from the content file. Null where the station holds no words (a state or a year not written: an expected miss, { optional: true }).
// baziYear is the 立春 year of the sign: the world's lines are kept by calendar year.
const GOD_ZH = Object.fromEntries(Object.entries(GOD_ID).map(([zh, id]) => [id, zh]));
const KEEP = (s) => (s === 'even' ? 'keep' : s);
const TITLE_ONE = new Set(['feel', 'makeup', 'mantra', 'seasons', 'turn', 'hex', 'hexline']);
export function yearWords(key, baziYear = null) {
  const lived = key.startsWith('lived.'); const p = (lived ? key.slice(6) : key).split('.'); const n = p.length;
  const at = (family, member, form = '-', sign = '-') => unit(`tpl_year · ${lived ? 'lived.' : ''}${family}`, member, form, '-', { sign, optional: true });
  switch (p[0]) {
    case 'feel': case 'makeup': case 'mantra': case 'seasons': return n === 4 ? at(p[0], `${p[2]}.${p[3]}`, '-', p[1]) : null;
    case 'animal': return n === 4 ? at('animal', `${p[2]}_${p[3]}`, '-', p[1]) : n === 3 ? at('animal', p[2], '-', p[1]) : null;
    case 'closing': return n === 3 ? at('closing', KEEP(p[2]), '-', p[1]) : null;
    case 'domain': return n === 3 && GOD_ZH[p[1]] ? at('domain', `${GOD_ZH[p[1]]}.${p[2]}`) : null;
    case 'land': return n === 3 ? at('land', `${p[1]}_${p[2]}`) : null;
    case 'turn': return n === 3 ? at('turn', `${p[1]}_${KEEP(p[2])}`) : null;
    case 'react': return n === 4 ? at('react', `${p[1]}.${p[2]}.${p[3]}`) : null;
    case 'star': case 'meet': case 'lunar': case 'hexname': return n === 2 ? at(p[0], p[1]) : null;
    case 'hex': return n === 2 ? (p[1] === 'none' ? at('hex.none', 'one') : at('hex', p[1])) : n === 3 ? at('hex', p[1], p[2]) : null;
    case 'world': return n === 3 && baziYear != null ? at('world', String(baziYear), p[2]) : null;
    case 'worldname': return n === 2 && baziYear != null ? at('worldname', String(baziYear)) : null;
    case 'tease': return n === 3 ? at('tease', p[2], p[1]) : null;
    case 'title':
      if (n === 2) return TITLE_ONE.has(p[1]) ? at(`title.${p[1]}`, 'one') : null;
      if (p[1] === 'world') return n === 3 ? at('title.world', 'one', p[2]) : null;
      if (p[1] === 'react') return n === 4 ? at('title.react', `${p[2]}.${p[3]}`) : null;
      return n === 3 && ['animal', 'domain', 'land', 'star', 'meet'].includes(p[1]) ? at(`title.${p[1]}`, p[2]) : null;
    default: return null;
  }
}

export function resolveYear(chart, opts = {}) {
  const date = opts.date || new Date(); const hourUnknown = opts.hourUnknown ?? !!chart?.meta?.hourUnknown;
  const ctx = almanacContext(chart, { hourUnknown, birthDate: opts.birthDate });
  const period = periodOf('year', date); const r = readPeriod(ctx, period, { asOf: typeof date === 'string' ? date : undefined });
  const sign = yearSign(chart, date); const P = sign.pillar; const e = r.energy; const fn = lc(e.fn); const sg = SIGN(e.sign);
  // a year already lived is read in the past tense: its own units carry the prefix "lived." and nothing else is shown
  // for it (owner YT5 A).
  // A subtitle is shared with the present year unless it has a past-tense form of its own (lived.title.…).
  const lived = !!opts.lived; const W = (key) => yearWords(key, sign.baziYear);
  const L = (key) => (!lived ? key : key.startsWith('title.') ? (W(`lived.${key}`) != null ? `lived.${key}` : key) : `lived.${key}`);
  const missing = []; const u = (key0) => { const key = L(key0); const t = W(key); if (t == null) missing.push(key); return t ?? null; };
  const sec = (id, titleKey, textKey, extra = {}) => { const text = u(textKey); const title = u(titleKey); return text && title ? { id, title, text, key: textKey, ...extra } : null; };

  // ── Free: the portrait ──────────────────────────────────────────
  const ec = buildEnergyChart(chart); const dmEl = lc(chart.dayMaster.element);
  const top = [...ec.energies].filter((x) => x.el !== dmEl && x.el !== lc(e.el)).sort((a, b) => b.presence - a.presence)[0]?.el || dmEl;
  const lead = r.lead?.gate ? `${r.lead.kind}.${r.lead.gate}` : 'none';
  const makeup = sec('makeup', 'title.makeup', `makeup.${P}.${fn}.${e.state}`);
  if (makeup) makeup.text = makeup.text.replace(/\{dm\}/g, lc(elWord(dmEl))).replace(/\{top\}/g, lc(elWord(top)));
  const free = [
    sec('feel', 'title.feel', `feel.${P}.${fn}.${e.state}`), makeup,
    sec('animal', `title.animal.${P}`, `animal.${P}.${lead}`), sec('seasons', 'title.seasons', `seasons.${P}.${fn}.${sg}`),
  ];

  // ── Seeker: the reactions, the domains, the landings, the stars, the meetings, the turning points ──
  const strength = isStrong(chart) ? 'strong' : 'weak'; const seeker = [];
  // at most four reactions, so the page stays readable: the first three named ones, and where the year costs
  const cost = sign.reactions.find((x) => x.name === 'feeds_heavy'); const named = sign.reactions.filter((x) => x !== cost).slice(0, cost ? 3 : 4);
  for (const x of [...named, ...(cost ? [cost] : [])]) seeker.push(sec(`react.${x.id}`, `title.react.${x.id}`, `react.${x.id}.${strength}`, x.name === 'feeds_heavy' ? {} : { mark: reactionWord(x.id, x.name) }));
  const god = getTenGod(ctx.dm, period.stem)?.zh;
  for (const d of RULING[god] || []) seeker.push(sec(`domain.${d}`, `title.domain.${d}`, `domain.${GOD_ID[god]}.${d}`));
  const bonds = [...r.bonds].sort((a, b) => KIND[b.kind][0] - KIND[a.kind][0]); const seenGate = new Set();
  for (const b of bonds) { if (seenGate.has(b.gate)) continue; seenGate.add(b.gate); seeker.push(sec(`land.${b.gate}`, `title.land.${b.gate}`, `land.${b.kind}.${b.gate}`, { mark: bondWord(b.kind, b.type), domain: GATE_DOMAIN[b.gate] })); }
  for (const s of arrivingStars(chart, { stem: period.stem, branch: period.branch }, { hourUnknown })) if (!s.natal) seeker.push(sec(`star.${s.id}`, `title.star.${s.id}`, `star.${s.id}`, { mark: s.zh }));
  for (const m of sign.meetings) seeker.push(sec(`meet.${m}`, `title.meet.${m}`, `meet.${m}`));
  const turns = turningPoints(ctx, period.start).map((t) => { const text = u(`turn.${t.kind}.${SIGN(t.sign)}`); return text ? { kind: t.kind, start: t.start, end: t.end, text } : null; }).filter(Boolean);
  const turnTitle = u('title.turn');

  // ── Advisor: the world's sign, then the reader's own (owner YT4 B). Neither describes the figure. ──
  const WORLD_PARTS = ['sign', 'mood', 'light', 'ends', 'work', 'gathers', 'heard', 'body', 'turns', 'asks'];
  const world = sign.world ? { zh: sign.world.zh, number: sign.world.number, lines: sign.world.lines, name: u(`worldname.${P}`), parts: WORLD_PARTS.map((k) => sec(`world.${k}`, `title.world.${k}`, `world.${P}.${k}`)).filter(Boolean) } : null;
  const h = sign.hexagram;
  // the reader's own sign is read for the year in progress and the year after, never for a year already lived
  const own = lived ? null : h
    ? { zh: h.zh, number: h.number, lines: h.lines, line: h.line, title: u('title.hex'), name: u(`hexname.${h.number}`), text: u(`hex.${h.number}`), lineTitle: u('title.hexline'), lineText: u(`hex.${h.number}.${h.line}`) }
    : { none: true, title: u('title.hex'), text: u('hex.none') };

  // the lunar year's line (owner YR3 A): the 立春 date the reading runs on, and the Lunar New Year beside it
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const longDate = (iso, withYear) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}${withYear ? ` ${iso.slice(0, 4)}` : ''}`;
  const yearName = yearNameOf(sign.element, sign.animal);
  const lunarUnit = sign.lunarNewYear ? u(`lunar.${sign.lunarNewYear < sign.start ? 'before' : 'after'}`) : null;
  const lunar = lunarUnit ? lunarUnit.replace('{name}', yearName).replace('{start}', longDate(sign.start, true)).replace('{lny}', longDate(sign.lunarNewYear, false)) : null;

  const out = {
    sign, lived, lunar, name: yearName, mantraTitle: u('title.mantra'), mantra: u(`mantra.${P}.${fn}.${e.state}`), closing: u(`closing.${P}.${sg}`),
    free: free.filter(Boolean), seeker: seeker.filter(Boolean), turns: turnTitle ? { title: turnTitle, items: turns } : null,
    world: world && world.name && world.parts.length ? world : null, own,
    teaseSeeker: lived ? null : u(`tease.seeker.${P}`), teaseAdvisor: lived ? null : u(`tease.advisor.${P}`), missing,
  };
  return out.free.length ? out : null;
}

/**
 * Which years a tier reads today, and how deep (owner YT5 A, YT6 A, 2026-12-02).
 *   Free     the year in progress: the portrait
 *   Seeker   the year in progress in full without the 卦象 · the year before in full, in the past tense ·
 *            the year after as a portrait only, from 1 July
 *   Advisor  all three in full, with the 卦象
 * @param today  a local date 'YYYY-MM-DD'
 * @param tier   'free' | 'seeker' | 'advisor'
 * @returns [{ which: 'before'|'now'|'after', date, lived, depth: 'portrait'|'seeker'|'advisor' }] in time order
 */
export function yearPlan(today, tier) {
  const now = periodOf('year', today); const y = Number(now.start.slice(0, 4));
  const paid = tier === 'seeker' || tier === 'advisor'; const full = tier === 'advisor' ? 'advisor' : 'seeker';
  const out = [];
  if (paid) out.push({ which: 'before', date: `${y - 1}-07-01`, lived: true, depth: full });
  out.push({ which: 'now', date: today, lived: false, depth: paid ? full : 'portrait' });
  if (paid && today >= `${y}-07-01`) out.push({ which: 'after', date: `${y + 1}-07-01`, lived: false, depth: tier === 'advisor' ? 'advisor' : 'portrait' });
  return out;
}
