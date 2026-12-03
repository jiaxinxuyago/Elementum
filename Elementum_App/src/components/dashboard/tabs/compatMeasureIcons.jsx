// ===================================================================
// ELEMENTUM · the compatibility measures' icons  (IC2 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "Can we give iconography for these metrics as well?"
//
// Seven line glyphs on the 24 grid, a 1.6 stroke, round caps and joins,
// no fill, currentColor.
//
// Second pass (IC3 · owner 2026-12-03): "Can we do another pass of those
// icons that are more simplistic and elegant?" Each is now one idea in
// three strokes at most, with no detail that does not carry the idea:
//   Chemistry   a spark
//   Comfort     a cup
//   Trust       two strokes that lean on each other, as 人 is written
//   Growth      a sprout
//   Lasting     one line that never ends
//   Who gives   a bead sent on
//   Who leads   a pennant
// The first pass (flints, steam and saucer, a knot, steps, a bridge over
// water, a drawn hand, a pennant on a foot) is in the git history at b06c1b9.
// None repeats an element sign, a domain icon, a function icon, a day
// measure's icon or an archetype's own thing (no mountain, no sun). No
// hearts, no rings, no zodiac or fate symbols.
//
// The compatibility screen draws its other icons from the shared
// library file, which this pass does not edit, so the seven are drawn
// inline here. The same seven sit in ReadingSprite.jsx and in the design
// library (public/Library/Library_Iconography.html) under cm-*.
// ===================================================================

import { DP2 } from '../../../designPass.js';
import { READING_ICONS } from '../../../icons/readingIcons.js';
import { CM_PATHS_V1 } from '../../../icons/obsolete/readingIconsV1.js';

/** One measure's icon, by its engine key (compatMetrics.js). Its sprite id is cm- and the key.
 *  Draws nothing for a key it does not know. */
export function CmIcon({ k, size = 16, className = '' }) {
  const cls = `cm-ico${className ? ` ${className}` : ''}`;
  // ICR-5 B (owner 2026-12-03): the simpler brush, from the one home
  if (DP2) { const m = READING_ICONS[`cm-${k}`]; return m ? <svg className={cls} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: m }} /> : null; }
  const d = CM_PATHS_V1[k]; if (!d) return null;
  return (
    <svg className={cls} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">{d.map((p) => <path key={p} d={p} />)}</g>
    </svg>
  );
}
