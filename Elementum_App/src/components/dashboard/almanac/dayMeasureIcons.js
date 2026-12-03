// ===================================================================
// ELEMENTUM · the day measures' icons  (IC1 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "Domains such as Career and Family has their icons, the day
// metrics need them to, such as Drive, Mood, Stamina and Closeness".
//
// Five line glyphs in the family of the domain icons: the 24 grid, a 1.6
// stroke, round caps and joins, no fill, currentColor. One everyday thing
// each:
//   Drive      a boat with wind in its sail: how much push the day gives
//   Mood       the sun behind a cloud: the weather inside
//   Stamina    a candle: how much there is left to burn
//   Intimacy   two heads over one pair of shoulders
//   Instinct vs Intellect   a signpost with two arms: one way or the other
// (AD4, owner ruling 2026-12-03: a day is measured by "Drive Mood Stamina Intimacy Instinct vs Intellect". The
// names are printed from the engine's labels. The keys and the icon ids stay `closeness` and `mind`.)
//
// The Almanac draws its icons from the journey sprite (ids prefixed jny-),
// so the five are defined here under that prefix and mounted by the day
// page. The same five sit in ReadingSprite.jsx and in the design library
// (public/Library/Library_Iconography.html, section 4) under dm-*.
// ===================================================================
const G = 'stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const PATHS = {
  drive: '<path d="M11 3.5v12"></path><path d="M11 4.5c4.3 1.9 7 5.3 7.6 10.5H11"></path><path d="M8.6 8.4c-1.9 1.7-3.1 3.8-3.6 6.6h3.6"></path><path d="M3.5 17.5h17c-.9 2-2.5 3-4.7 3H8.2c-2.2 0-3.8-1-4.7-3z"></path>',
  mood: '<path d="M5.3 10.6a3.6 3.6 0 1 1 6.6-2.7"></path><path d="M8 2.6v1.3"></path><path d="M2.6 8h1.3"></path><path d="M4.2 4.2l.9.9"></path><path d="M11.8 4.2l-.9.9"></path><path d="M8.3 20.5h9.1a3.4 3.4 0 0 0 .5-6.8 4.7 4.7 0 0 0-9-.6 3.8 3.8 0 0 0-.6 7.4z"></path>',
  stamina: '<path d="M12 2.8c1.6 1.7 2.4 3 2.4 4.2a2.4 2.4 0 0 1-4.8 0c0-1.2.8-2.5 2.4-4.2z"></path><path d="M12 9.4v1.6"></path><rect x="8.5" y="11" width="7" height="8" rx="1"></rect><path d="M5.5 21h13"></path><path d="M8.5 19c-1.3 0-2.2.7-3 2"></path><path d="M15.5 19c1.3 0 2.2.7 3 2"></path>',
  closeness: '<circle cx="9.1" cy="8" r="2.9"></circle><circle cx="14.9" cy="8" r="2.9"></circle><path d="M4 20c0-3.7 3.3-6.2 8-6.2s8 2.5 8 6.2"></path>',
  mind: '<path d="M12 21V3.5"></path><path d="M12 5.5H6.6L4.4 7.7l2.2 2.2H12"></path><path d="M12 11.5h5.4l2.2 2.2-2.2 2.2H12"></path><path d="M8.5 21h7"></path>',
};
/** the sprite id of a day measure, by its engine key (dayMetrics.js) */
export const DM_ICON = { drive: 'dm-drive', mood: 'dm-mood', stamina: 'dm-stamina', closeness: 'dm-closeness', mind: 'dm-mind' };
/** the five symbols, in the journey sprite's namespace, ready to mount inside a hidden svg */
export const DM_DEFS = Object.entries(PATHS).map(([k, d]) => `<symbol id="jny-dm-${k}" viewBox="0 0 24 24"><g ${G}>${d}</g></symbol>`).join('');
export const DM_SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DM_DEFS}</defs></svg>`;
