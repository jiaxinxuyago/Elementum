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
const CM_PATHS = {
  chemistry: ['M12 3C12.7 8.4 15.6 11.3 21 12C15.6 12.7 12.7 15.6 12 21C11.3 15.6 8.4 12.7 3 12C8.4 11.3 11.3 8.4 12 3Z'],
  comfort: ['M4 7.5h12.5v4a6.25 6.25 0 0 1-12.5 0z', 'M16.5 9.2h1.3a2.7 2.7 0 0 1 0 5.4h-1.8'],
  trust: ['M13.5 3.5c-.6 7.5-3.8 13-10 17', 'M10.6 11.2c2 4.4 5.2 7.4 9.9 9.3'],
  growth: ['M12 21v-9.5', 'M12 14.5C7.6 14.5 5 12.2 5 8C9.4 8 12 10.3 12 14.5Z', 'M12 11.5C12 7.3 14.6 5 19 5C19 9.2 16.4 11.5 12 11.5Z'],
  lasting: ['M12 12C10 9 8.5 7.5 6.5 7.5a4.5 4.5 0 0 0 0 9C8.5 16.5 10 15 12 12C14 9 15.5 7.5 17.5 7.5a4.5 4.5 0 0 1 0 9C15.5 16.5 14 15 12 12Z'],
  gives: ['M3.5 12a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0-5.6 0', 'M12.5 12h8', 'M17 8.5l3.5 3.5-3.5 3.5'],
  leads: ['M7.5 21V3.5', 'M7.5 4.5l11 3.6-11 3.6'],
};

/** One measure's icon, by its engine key (compatMetrics.js). Its sprite id is cm- and the key.
 *  Draws nothing for a key it does not know. */
export function CmIcon({ k, size = 16, className = '' }) {
  const d = CM_PATHS[k]; if (!d) return null;
  return (
    <svg className={`cm-ico${className ? ` ${className}` : ''}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">{d.map((p) => <path key={p} d={p} />)}</g>
    </svg>
  );
}
