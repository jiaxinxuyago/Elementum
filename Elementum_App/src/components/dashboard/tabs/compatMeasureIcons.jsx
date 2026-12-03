// ===================================================================
// ELEMENTUM · the compatibility measures' icons  (IC2 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "Can we give iconography for these metrics as well?"
//
// Seven line glyphs in the family of the domain icons and the day
// measures' icons: the 24 grid, a 1.6 stroke, round caps and joins, no
// fill, currentColor. One everyday thing each, readable at 16 px:
//   Chemistry   a spark struck where two flints meet
//   Comfort     a cup of tea with two threads of steam
//   Trust       two cords tied into one knot
//   Growth      steps rising
//   Lasting     an arched bridge over water
//   Who gives   an open hand with one bead over it
//   Who leads   a pennant on its pole
// None repeats an element sign, a domain icon, a function icon or a day
// measure's icon. No hearts, no rings, no zodiac or fate symbols.
//
// The compatibility screen draws its other icons from the shared
// library file, which this pass does not edit, so the seven are drawn
// inline here. The same seven sit in ReadingSprite.jsx and in the design
// library (public/Library/Library_Iconography.html) under cm-*.
// ===================================================================
const CM_PATHS = {
  chemistry: ['M12 2.8l1.35 3.45 3.45 1.35-3.45 1.35L12 12.4l-1.35-3.45L7.2 7.6l3.45-1.35z', 'M4.5 20.8l4.4-5.4', 'M19.5 20.8l-4.4-5.4'],
  comfort: ['M5 11h11v3a5.5 5.5 0 0 1-11 0z', 'M16 12.2h1.2a2.1 2.1 0 0 1 0 4.2h-1.6', 'M4 21h13', 'M8.6 3c1.3 1.3-1.3 2.9 0 4.4', 'M12.4 3c1.3 1.3-1.3 2.9 0 4.4'],
  trust: ['M2.5 7.5h8.5a3.8 3.8 0 0 1 0 7.6H2.5', 'M21.5 9.2H13a3.8 3.8 0 0 0 0 7.6h8.5'],
  growth: ['M3 20.5h5.5v-5h5v-5h5v-5H21'],
  lasting: ['M2.5 15.5c3-5.4 6.2-8.1 9.5-8.1s6.5 2.7 9.5 8.1', 'M7.2 15.5a4.8 4.8 0 0 1 9.6 0', 'M2.5 15.5h4.7', 'M16.8 15.5h4.7', 'M4.5 19.6h15'],
  gives: ['M9.9 6.6a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0', 'M2.5 15.2v5.6', 'M2.5 16.6h3c1.7 0 2.5-1.1 4.1-1.1h4.3c.9 0 1.6.6 1.6 1.4s-.7 1.4-1.6 1.4h-3.1', 'M2.5 20.6h9c1.4 0 2.6-.4 3.7-1.2l5-3.5c.7-.5.8-1.4.3-2s-1.4-.7-2-.2l-3 2.1'],
  leads: ['M6.5 21V3.2', 'M6.5 4.2l11.5 3.7-11.5 3.7', 'M3.8 21h5.4'],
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
