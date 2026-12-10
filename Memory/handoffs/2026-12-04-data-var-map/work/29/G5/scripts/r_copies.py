import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; R = WT + '/Elementum_App/src/components/reading/'
apply(R + 'depthResolve.js', [
  ("import { relationOf } from '../../engine/index.js';", "import { relationOf, STEM_ELEM } from '../../engine/index.js';"),
  ("const STEM_EL = { 甲: 'Wood', 乙: 'Wood', 丙: 'Fire', 丁: 'Fire', 戊: 'Earth', 己: 'Earth', 庚: 'Metal', 辛: 'Metal', 壬: 'Water', 癸: 'Water' };",
   "const STEM_EL = STEM_ELEM; const elWord = (k) => (k ? words('code.archetypeSchema.ELEMENTS', String(k).toLowerCase()) ?? k : k); // the engine's key of a stem's element, and its word"),
  (".map((a) => STEM_EL[a.stem]).filter((x, i, arr) => arr.indexOf(x) === i).join(' first and ')", ".map((a) => elWord(STEM_EL[a.stem])).filter((x, i, arr) => arr.indexOf(x) === i).join(' first and ')"),
  ("fill('TEMPLATED tpl_depth · bridge.season_structure', { element: STEM_EL[warned.stem] }, `Your chart is built on ${STEM_EL[warned.stem]}, and your season asks for less of it.`)", "fill('TEMPLATED tpl_depth · bridge.season_structure', { element: elWord(STEM_EL[warned.stem]) }, `Your chart is built on ${elWord(STEM_EL[warned.stem])}, and your season asks for less of it.`)"),
])
apply(R + 'chaptersResolve.js', [
  ("const put = (t) => String(t).replace(/\\{el\\}/g, fill.el || '').replace(/\\{e\\}/g, fill.el || '').replace(/\\{g\\}/g, fill.g || '');", "const put = (t) => String(t).replace(/\\{el\\}/g, elw(fill.el) || '').replace(/\\{e\\}/g, elw(fill.el) || '').replace(/\\{g\\}/g, elw(fill.g) || '');"),
  ("FN_OF_FAMILY[getTenGod(ctx.dm, top)?.family] || 'Body'", "FN_OF_FAMILY[getTenGod(ctx.dm, top)?.family] || fnLabel('body')"),
  ("FN_OF_FAMILY[getTenGod(ctx.dm, under)?.family] || 'Body'", "FN_OF_FAMILY[getTenGod(ctx.dm, under)?.family] || fnLabel('body')"),
  ("{ values: { an: an(l.el), An: an(l.el).replace(/^a/, 'A'), el: l.el,", "{ values: { an: an(elw(l.el)), An: an(elw(l.el)).replace(/^a/, 'A'), el: elw(l.el),"),
  ("{ values: { el: first, year: brings?.startYear } }", "{ values: { el: elw(first), year: brings?.startYear } }"),
  ("el: chNow?.energy?.el, an: cur ? an(cur.el) : null, decade_el: cur?.el } });", "el: elw(chNow?.energy?.el), an: cur ? an(elw(cur.el)) : null, decade_el: elw(cur?.el) } });"),
  ("current: cur ? { el: cur.el, persona: cur.el,", "current: cur ? { el: cur.el, persona: elw(cur.el),"),
  ("el: l.el, persona: l.el, step: l.lift.step,", "el: l.el, persona: elw(l.el), step: l.lift.step,"),
], imports_line="// the word of an element the engine keys by its name (owner Q35: the key stays, the page prints the station's word)\nfunction elw(k) { return k ? (words('code.archetypeSchema.ELEMENTS', String(k).toLowerCase()) ?? k) : k; }", lines_added=1)
