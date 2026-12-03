// ===================================================================
// ELEMENTUM · THE FUNCTION METRICS · the derivation (owner 2026-10-14; REA_19)
// ===================================================================
// Three bars per energy page, computed from the chart, never authored:
//   bar 1 and bar 2 · the two gods of the function's family · the level from
//     that god's share of the chart (the energy's presence × the god's face
//     share, 0 to 100) on the ruled steps; a god with no face on the chart
//     reads level 1 (shown, not hidden: a missing god is a fact of the chart)
//   bar 3 · the style bar · the level from the energy's volume, or for the
//     core from the chart's condition; two plain ends, no better end
// No gloss line (owner 2026-10-15: static bars; the level glosses retired in
// the station). The words come from the station's FUNCTION_METRICS axis (transcribed
// in src/content/metrics.js), read by pole (catalyst · friction) and level
// band (low 1 to 2 · mid 3 · high 4 to 5); the style bar reads by its end.
// Pure: takes the journey model's energy row and returns plain data.
// ===================================================================
import { FUNCTION_METRICS, FUNCTION_METRIC_SCALE as SCALE } from '../content/metrics.js';
import { GOD_FN, K2_FUNCTIONS } from '../content/k2.js';
import { getTenGod, HIDDEN_STEMS } from './calculator.js';

const FN_NAME = Object.fromEntries(K2_FUNCTIONS.map((f) => [f.key, f.label]));

/** The level (1 to 5) of a god's share of the chart on the ruled steps. */
export function traitLevel(share) {
  const s = Math.max(0, Number(share) || 0);
  const [s1, s2, s3, s4] = SCALE.trait_share_steps;
  if (s <= s1) return 1;
  if (s <= s2) return 2;
  if (s <= s3) return 3;
  if (s <= s4) return 4;
  return 5;
}

/** The style bar's level: the energy's volume, or for the core the chart's condition.
 *  `condition` is the condition's name, the key the scale is written in: Underfueled, Balanced, Overfueled.
 *  A key the scale does not hold reads as Balanced (D1: the older version hands in the band key, which is not held). */
export function styleLevel(r, condition) {
  if (r.isCore) {
    if (r.coreExcess) return SCALE.style_core_band.OverfueledExcess;
    return SCALE.style_core_band[condition] ?? SCALE.style_core_band.Balanced;
  }
  return SCALE.style_volume[r.volume] ?? 3;
}

export const bandOf = (level) => (level <= 2 ? 'low' : level === 3 ? 'mid' : 'high');

/**
 * functionMetrics(r, condition): r is a journey-model energy row (el, presence,
 * isCore, coreExcess, role, volume, faces [{god, share}]); condition is the
 * chart's condition by name (Underfueled, Balanced, Overfueled), read by the
 * core's style bar only. Returns { function, pole, bars: [{key, label, kind, level,
 * band, god?, persona?, share?, ends?}] } or null when the function
 * is unknown.
 */
export function functionMetrics(r, condition) {
  if (!r) return null;
  const fnKey = GOD_FN[r.god];
  const fnName = FN_NAME[fnKey];
  const spec = fnName && FUNCTION_METRICS[fnName];
  if (!spec) return null;
  const pole = (r.role === 'friction' || r.coreExcess) ? 'friction' : 'catalyst';
  const faceShare = (god) => { const f = (r.faces || []).find((x) => x.god === god); return f ? f.share : 0; };
  const bars = spec.bars.map((b) => {
    if (b.style) {
      const level = styleLevel(r, condition);
      const key = bandOf(level);
      return { key: b.key, label: b.label, kind: 'style', ends: b.ends, level, band: key };
    }
    const share = Math.round((Number(r.presence) || 0) * faceShare(b.god) / 100);
    const level = traitLevel(share);
    const key = bandOf(level);
    return { key: b.key, label: b.label, kind: 'trait', god: b.god, persona: b.persona, share, level, band: key };
  });
  return { function: fnKey, functionLabel: fnName, pole, bars };
}

// the bar name each god carries on its energy page (Leadership for 七杀, Stability for 正印, and so on)
const GOD_TRAIT = Object.fromEntries(Object.values(FUNCTION_METRICS).flatMap((f) => f.bars.filter((b) => b.god).map((b) => [b.god, b.label])));

/**
 * periodKeywords(dm, stem, branch): the words a day, month or year means to this reader (MET, owner 2026-12-02:
 * the year "should also include 2-3 keywords that echos with what we have for each energy readings").
 * Rule: the bar names of the two characters the period brings (its stem, and its branch's main stem), then the
 * name of the function its stem belongs to. A Fire Horse year for a Geng Metal reader: Leadership, Responsibility, Order.
 * Never authored: the same words the reader's energy pages already use.
 */
export function periodKeywords(dm, stem, branch) {
  const g1 = getTenGod(dm, stem)?.zh; const main = HIDDEN_STEMS[branch]?.[0]?.s; const g2 = main ? getTenGod(dm, main)?.zh : null;
  const words = [GOD_TRAIT[g1], GOD_TRAIT[g2], FN_NAME[GOD_FN[g1]]].filter(Boolean);
  return [...new Set(words)].slice(0, 3);
}
