// ===================================================================
// ELEMENTUM · the design pass switches (one place)
// ===================================================================
// DP1  the first half of the Pre-Beta design pass (live on both sites): the
//      welcome plates and line, the pillar strip on the birth steps, the
//      wheel-first album, every section painting, the scroll strip on the
//      energy sheet and the function page, the shorter Life Chapters page,
//      the Almanac's Use-it box.
// DP2  the second half and all Beta 1 design work: the dev site only, until
//      the owner releases it (DP2_LIVE in liveFlags.js).
//
// THE DEV BAR'S "BEFORE" VIEW (owner 2026-11-30: "Post the older version on dev
// using a switch button to present it from the dev bar"). On the dev site the
// dev bar can turn both off, so the same screen shows as it was before the
// pass. It is a layout and painting comparison: the reading words are today's.
// New design work must read DP1 or DP2 from here so "before" keeps meaning
// "before the whole pass". Production never reads the stored choice.
//
// ENG1 the chart's current flow on the solar-term calendar (not design work,
//      but released the same way: the dev link's new version only, until
//      ENG1_LIVE in liveFlags.js). The "before" view shows the older
//      reckoning, as elementum.life does.
// ENG5 the chart's current chapter turns at the birthday, not on 1 January (the same release, ENG5_LIVE).
// ===================================================================
import { IS_DEV_TOOLS } from './devtools.js';
import { DP2_LIVE, DRAW_LIVE, ENG1_LIVE, ENG5_LIVE, ENG6_LIVE, ENG7_LIVE, ENG8_LIVE } from './liveFlags.js';

export const DESIGN_KEY = 'elm.dev.design';
const stored = () => { try { return localStorage.getItem(DESIGN_KEY); } catch { return null; } };
export const DESIGN_BEFORE = IS_DEV_TOOLS && stored() === 'before';
export const DP1 = !DESIGN_BEFORE;
export const DP2 = (DP2_LIVE || IS_DEV_TOOLS) && !DESIGN_BEFORE;
// The Daily Draw shows wherever the pass is off (elementum.life, the dev bar's before view) and is retired
// wherever the pass is on (owner IL3 and REL1): the new Guidance hub has no Draw.
export const DRAW_ON = DRAW_LIVE && !DP2;
export const ENG1 = (ENG1_LIVE || IS_DEV_TOOLS) && !DESIGN_BEFORE;
// ENG5 the chart's current chapter turns at the birthday (owner ENG5 A, 2026-12-03). Released as ENG1 is.
export const ENG5 = (ENG5_LIVE || IS_DEV_TOOLS) && !DESIGN_BEFORE;
// ENG6 the birth instant: one solar time for all four pillars, the clock read in the birthplace's zone, the day
// counted in calendar days (owner ENG3 A, ENG4 A, ENG6 A). Once its _LIVE switch is on it shows in both versions
// (owner 2026-12-05: "on both links and on both versions"), so the before view keeps matching elementum.life.
export const ENG6 = ENG6_LIVE || (IS_DEV_TOOLS && !DESIGN_BEFORE);
// ENG7 a birth window is read as three pillars (owner ENG7 A, 2026-12-04). On in both versions, as ENG6.
export const ENG7 = ENG7_LIVE || (IS_DEV_TOOLS && !DESIGN_BEFORE);
// ENG8 the 节 table from a fuller solar theory (owner ENG8 A, 2026-12-05). On in both versions, as ENG6.
export const ENG8 = ENG8_LIVE || (IS_DEV_TOOLS && !DESIGN_BEFORE);
if (typeof document !== 'undefined') {
  const c = document.documentElement.classList;
  c.toggle('dp1', DP1); c.toggle('dp2', DP2); c.toggle('dp-before', DESIGN_BEFORE);
}
