// ═══════════════════════════════════════════════════════════════════════════
// stemVariants.js — pre-generated archetype BAND variants (STEM_VARIANTS)
// 30 entries keyed `${stem}_${band}` (band = concentrated | balanced | open).
//
// Per entry:
//   yourNature.desc — v2 BRIDGE corpus (owner 2026-08-14): opens by receiving
//     the dm_overview myth's image onto the reader (the third→second person
//     baton pass), then the band portrait, then lands on the person. 50–75w.
//     resolveArchetype falls band_pattern → band → baseline.
//   (selfCard, the BAND-C band card, retired 2026-10-17: it left the core's
//     energy page and its 30 texts hibernate in the station's STEM_BAND __ore.)
//
// Station truth: by_axis/json/STEM_BAND/*.json (yourNature_desc + self_card).
// This file holds no words (B26 R1, 9 December 2026): the 30 descriptions are
// read from the content file through the loader. gifts/shadows band
// variation lives in the archetypeSource tagged pools, not here.
// ═══════════════════════════════════════════════════════════════════════════

import { unit } from './readingContentLoader.js';

const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BANDS = ['concentrated', 'balanced', 'open'];

export const STEM_VARIANTS = Object.fromEntries(STEMS.flatMap((stem) => BANDS.map((band) => {
  const key = `${stem}_${band}`;
  const desc = unit('STEM_BAND.yourNature_desc', key);
  if (desc == null) throw new Error(`reading content: no unit at STEM_BAND.yourNature_desc > ${key}`);
  return [key, { yourNature: { desc } }];
})));
