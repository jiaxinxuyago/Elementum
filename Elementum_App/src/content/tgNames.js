// ===================================================================
// ELEMENTUM · Canonical Ten-God user-facing names
// ===================================================================
// Registry: Reading/Documents/REA_02_Concept_Dictionary.md §2
// (D12a ruling — mythic-persona register). The engine's literal
// translations ("Seven Killings", "Rob Wealth", …) are INTERNAL ONLY
// and must never render. Import from here wherever a Ten God is named
// outside TG_CARD_DATA (which already carries these names).
// 2026-06-30 (FACES handoff — reading/IMPLEMENTATION_README §4): renamed 4 of 10 to
// the new register — 比肩 The Twin (was Mirror), 食神 The Artisan (was Muse),
// 伤官 The Virtuoso (was Edge), 正官 The Magistrate (was Arbiter).
// ===================================================================

import { unit } from './readingContentLoader.js';

// REA_02 §2 mandatory definition lines (V-class carved vocabulary). The
// deflines carry NO dash: the clause that once followed an em dash now
// follows a comma (owner ruling D8, 2026-09-20).
// Surfaced on first god appearance — the Ruling Domains teaser + detail.
export const TG_DEFLINE = {
  '比肩': 'Same nature, same register, the standard you hold yourself to',
  '劫财': 'Same nature, different register, the edge of comparison',
  '食神': 'Output that flows from you, giving that feels like being',
  '伤官': 'Cross-current output, brilliance made of what it meets',
  '偏财': 'Wide-ranging engagement, opportunity sensed at a distance',
  '正财': 'Methodical, directed acquisition, the value built and kept',
  '七杀': "Pressure that doesn't grant permission, the trial that forges",
  '正官': 'Framework-mediated pressure, the standard that steadies',
  '偏印': 'Unconventional nourishment, the insight that transmutes',
  '正印': 'Nourishment that deepens without redirecting, the root that holds',
};

// The ten persona names (GOD.persona_name) are read from the content file through the loader (B26 R1,
// 9 December 2026). The order of the ten is kept. TG_DEFLINE above is no variable of the map and stays.
export const TG_PERSONA = Object.fromEntries(['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'].map((god) => {
  const name = unit('GOD.persona_name', god);
  if (name == null) throw new Error(`reading content: no unit at GOD.persona_name > ${god}`);
  return [god, name];
}));

export const tgPersona = (zh) => TG_PERSONA[zh] || '';
