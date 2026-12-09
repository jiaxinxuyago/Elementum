// ===================================================================
// ELEMENTUM · D13 Part 2 — reading-page content (TEMPLATED FILLER)
// ===================================================================
// Copy for the reading destinations (P4 Day Master card, P6/P7 energy
// cards). Structure is data-driven from the engine; this prose is
// exemplar/templated filler to be polished later (the 庚 + Earth/Fire
// entries match the design exactly). Keyed by CJK day-master stem and by
// element id. Internal classifier vocabulary is never surfaced here.
// ===================================================================

import { unit } from '../readingContentLoader.js';

const need = (variable, member, form = '-') => {
  const words = unit(variable, member, form);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member} > ${form}`);
  return words;
};

// ── P4 · Day Master card ──────────────────────────────────────────
// claim 1 is always the identity inscription (rendered from buildIdentity);
// these supply claims 2–3 + the "how your edge is built · R+E" layer.
// B26 R4 (9 December 2026): the two claims (STEM.dm_claims) and the edge line (STEM.dm_mechanism) of each stem are
// read from the content file through the loader, the stems in the order the table has always listed them.
// ENERGY_CONTENT and DM_READING_FALLBACK below are no variables of the map (nothing imports them) and stay typed.
export const DM_READING = Object.fromEntries(['庚', '辛', '甲', '乙', '丙', '丁', '戊', '己', '壬', '癸'].map((stem) => [stem, {
  claims: [need('STEM.dm_claims', stem, '1'), need('STEM.dm_claims', stem, '2')],
  edge: need('STEM.dm_mechanism', stem),
}]));

// ── P6/P7 · energy reading cards ──────────────────────────────────
// Keyed by element (the card reads "{Element} in you …"). persona + tail
// build the persona line; r = "what it says about you · R", x = "what to
// do / borrow · X", gate = the locked Seeker layer. Earth + Fire match the
// design exemplars; metal/wood/water are templated filler. Hero art is the
// thumbnail-library wash variant.
export const ENERGY_CONTENT = {
  earth: {
    persona: 'The Alchemist',
    tail: "nourishment that transmutes. It's the ground your edge is forged on.",
    r: 'You steady people without meaning to. When plans wobble, yours is the version everyone quietly adopts.',
    x: 'Build on it deliberately: routines, places, people that ground you sharpen you. Lean here when Fire-seasons burn.',
    gate: { label: 'Seeker — the full Alchemist reading', body: 'Where this nourishment turns to over-protection · how it shapes your work and bonds · the season it peaks.' },
    art: '/concept-arts/library/t_earth_2_w.png',
  },
  fire: {
    persona: 'The General',
    tail: "pressure that doesn't grant permission. You don't carry it; you meet it.",
    r: 'Urgency is never your idea — it arrives from outside, and it costs you more than it costs others.',
    x: "You can't store Fire, but you can visit it: deadlines chosen on purpose, heat in small doses, one bold hour — not a bold life.",
    gate: { label: 'Seeker — the cultivation practice', body: 'The season-by-season practice for a chart that runs cold — when to borrow heat, when to let it pass.' },
    art: '/concept-arts/library/t_fire_1_w.png',
  },
  metal: {
    persona: 'The Magistrate',
    tail: 'judgment that cuts clean. It is the edge the rest of you is organized around.',
    r: 'You name the thing others circle. People trust your read because you do not soften it to be liked.',
    x: 'Spend it where a clear line helps and hold it where warmth matters more — precision lands best when chosen, not constant.',
    gate: { label: 'Seeker — the full Arbiter reading', body: 'Where clarity turns to coldness · how it shapes your work and bonds · the season it sharpens.' },
    art: '/concept-arts/library/t_metal_1_w.png',
  },
  wood: {
    persona: 'The Cultivator',
    tail: 'growth that reaches. It is how you turn pressure into a direction.',
    r: 'You build toward something even at rest. Given a constraint, you find the one way through and grow along it.',
    x: 'Point it at a long arc, not a quick win — your strength compounds when it is planted, not when it is spent.',
    gate: { label: 'Seeker — the full Cultivator reading', body: 'Where ambition turns to overreach · how it shapes your work and bonds · the season it flowers.' },
    art: '/concept-arts/library/t_wood_1_w.png',
  },
  water: {
    persona: 'The Strategist',
    tail: 'depth that moves unseen. It is the patience underneath your decisiveness.',
    r: 'You read the current before the wave. You reach what you want around obstacles, not through them.',
    x: 'Trust the slow route when the fast one is loud — your advantage is seeing two moves ahead, not moving first.',
    gate: { label: 'Seeker — the full Strategist reading', body: 'Where depth turns to withholding · how it shapes your work and bonds · the season it runs deep.' },
    art: '/concept-arts/library/t_water_1_w.png',
  },
};

// generic fallback (should not normally trigger — all 10 stems are covered)
export const DM_READING_FALLBACK = {
  claims: [
    'You carry one quality so consistently that others organize around it.',
    'People come to you for the thing you do without trying.',
    'Your strength was shaped by what it had to push against.',
  ],
  edge: 'An edge forged against resistance, strength that grew in friction, not in ease.',
};
