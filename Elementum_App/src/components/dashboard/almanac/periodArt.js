// ===================================================================
// ELEMENTUM · the Almanac's picture collection  (AH1 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "the Almanac hub has the outdated illustration for Year Month
// and day for each different elements, pick a collection of illustration
// for each one and each elements in consistent aesthetic based on the
// approved ones we already have".
//
// Fifteen paintings, all already approved in the current ink style, all
// the same wide format, none of them new. One family for each period, so
// the five elements read as one set and the three periods can be told
// apart by how much of the world is in view:
//   the year    the element's season, a whole country in view
//               (sections/year_{el}: spring valley, summer sun, harvest
//               fields, bare crags under a new moon, the river in snow).
//               The year's own painted animal takes its place where one
//               exists (sections/yearsign_{el}_{animal}), as on the Year page.
//   the month   the element at its full size, one great form
//               (energy/hero_{el}_yang: the pine ridge, the sun over the
//               peaks, the mountain, the cliff, the sea)
//   the day     the element in one small thing, close by
//               (energy/hero_{el}_yin: the vine, the lamp, the seedlings,
//               the stone, the reeds)
// The old library tiles (library/t_{el}_n) leave the hub.
// ===================================================================
const low = (e) => String(e || '').toLowerCase();
export const PERIOD_ART = {
  year: (e) => `/concept-arts/sections/year_${low(e)}.png`,
  month: (e) => `/concept-arts/energy/hero_${low(e)}_yang.png`,
  day: (e) => `/concept-arts/energy/hero_${low(e)}_yin.png`,
};
/** periodArt('day' | 'month' | 'year', 'Fire') → the painting's path, or null */
export function periodArt(period, element) {
  const f = PERIOD_ART[period];
  return f && element ? f(element) : null;
}

// Where each painting's subject sits, so a tile's crop keeps it in view: the day's band is wide and low, the
// month's and the year's thumbnails are tall and narrow. A CSS background-position for each cell.
const FOCUS = {
  day: { wood: '50% 38%', fire: '40% 42%', earth: '50% 50%', metal: '60% 30%', water: '50% 42%' },
  month: { wood: '66% 50%', fire: '72% 50%', earth: '32% 50%', metal: '36% 50%', water: '74% 50%' },
  year: { wood: '82% 50%', fire: '74% 50%', earth: '84% 50%', metal: '20% 50%', water: '12% 50%' },
};
// a year's painted animal stands left of centre in its painting
export const YEARSIGN_FOCUS = '20% 50%';
/** periodFocus('month', 'Earth') → the background-position that keeps the painting's subject inside its tile */
export function periodFocus(period, element) {
  return FOCUS[period]?.[low(element)] || '50% 50%';
}
