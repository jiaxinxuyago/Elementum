// ===================================================================
// ELEMENTUM · the day measures' icons  (IC1 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "Domains such as Career and Family has their icons, the day
// metrics need them to, such as Drive, Mood, Stamina and Closeness".
//
// Five line glyphs in the family of the domain icons: the 24 grid, a 1.6
// stroke, round caps and joins, no fill, currentColor.
//
// Second pass (IC4 A · owner 2026-12-03, the same simpler pass the compatibility
// icons took): one idea each, three strokes at most.
//   Drive      a sail over its hull: how much push the day gives
//   Mood       the sun behind a cloud, no rays: the weather inside
//   Stamina    a candle, flame and body only: how much there is left to burn
//   Intimacy   two heads over one pair of shoulders (already three strokes, unchanged)
//   Instinct vs Intellect   a signpost with two arms and no foot: one way or the other
// The first pass is in the git history at 4ac2cfb.
// (AD4, owner ruling 2026-12-03: a day is measured by "Drive Mood Stamina Intimacy Instinct vs Intellect". The
// names are printed from the engine's labels. The keys and the icon ids stay `closeness` and `mind`.)
//
// The Almanac draws its icons from the journey sprite (ids prefixed jny-),
// so the five are defined here under that prefix and mounted by the day
// page. The same five sit in ReadingSprite.jsx and in the design library
// (public/Library/Library_Iconography.html, section 4) under dm-*.
// ICR-5 B, ICR-2 A (owner 2026-12-03): with the design switch on, the five
// drawings come from the one home, icons/readingIcons.js, in the simpler
// brush. The drawings described above are kept in
// icons/obsolete/readingIconsV1.js for the older screens.
// ===================================================================
import { DP2 } from '../../../designPass.js';
import { READING_ICONS } from '../../../icons/readingIcons.js';
import { DM_G_V1, DM_PATHS_V1 } from '../../../icons/obsolete/readingIconsV1.js';

const DM_KEYS = ['drive', 'mood', 'stamina', 'closeness', 'mind'];
/** the sprite id of a day measure, by its engine key (dayMetrics.js) */
export const DM_ICON = { drive: 'dm-drive', mood: 'dm-mood', stamina: 'dm-stamina', closeness: 'dm-closeness', mind: 'dm-mind' };
/** the five symbols, in the journey sprite's namespace, ready to mount inside a hidden svg */
export const DM_DEFS = DM_KEYS.map((k) => (DP2
  ? `<symbol id="jny-dm-${k}" viewBox="0 0 24 24">${READING_ICONS[`dm-${k}`]}</symbol>`
  : `<symbol id="jny-dm-${k}" viewBox="0 0 24 24"><g ${DM_G_V1}>${DM_PATHS_V1[k]}</g></symbol>`)).join('');
export const DM_SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DM_DEFS}</defs></svg>`;
