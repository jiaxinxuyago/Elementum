// ===================================================================
// ELEMENTUM · the ink painting slots (owner 2026-10-27 → 11-05)
// ===================================================================
// One place for every painted slot on the Day Master page and the five-energy
// journey: the file each slot reads, a hook that falls back when a file is not
// painted yet, and the dev-only marker that shows where art is still owed.
// The style law, the prompts and the iteration log behind these files live in
// Design/Library/Design_Pass_2026-10/Ink_Painting_System.md.
//
//   D1–D3 + stage   /concept-arts/stems/dm/{py}-d{1,2,3}.png · {py}-stage.png
//   scroll strips   /concept-arts/pairs/strip_{py}_{el}.png     (Day Master card 4, per stem)
//   pair, 3:2       /concept-arts/pairs/pair_{py}_{el}.png      (energy page relation box, per stem)
//   energy hero     /concept-arts/energy/hero_{el}_{yang|yin}.png (energy page name band, energy sheet)
//   section art     /concept-arts/sections/{fn|dom|star|chapter|compat|guide|year}_{name}.png (Pre-Beta design pass)
// ===================================================================
import { useEffect, useState } from 'react';
import { IS_DEV_TOOLS } from '../../devtools.js';
import './sectionArt.css';
import { DP1, DP2 } from '../../designPass.js';
import ART_MANIFEST from 'virtual:art-manifest';

// the design pass switches live in src/designPass.js; re-exported for the views
export { DP1, DP2 };

const STEM_PY = { 甲: 'jia', 乙: 'yi', 丙: 'bing', 丁: 'ding', 戊: 'wu', 己: 'ji', 庚: 'geng', 辛: 'xin', 壬: 'ren', 癸: 'gui' };
const YANG = { 甲: 1, 丙: 1, 戊: 1, 庚: 1, 壬: 1 };

export const dmArt = (stem, n) => `/concept-arts/stems/dm/${STEM_PY[stem]}-d${n}.png`;
export const dmStage = (stem) => `/concept-arts/stems/dm/${STEM_PY[stem]}-stage.png`;
// per stem (owner 2026-11-05): each stem's own object acts with each energy, so 庚 and 辛 no longer share a set
export const stripArt = (stem, el) => `/concept-arts/pairs/strip_${STEM_PY[stem]}_${el}.png`;
export const energyHero = (el, stem) => (el ? `/concept-arts/energy/hero_${el}_${stem && !YANG[stem] ? 'yin' : 'yang'}.png` : null);

// The painted file when it exists, the fallback until it does. Starts on the
// fallback so a missing painting never flashes an empty band.
// Motion pass (2026-12-02, dev only): the build's painting manifest answers "is it painted?" on the
// first frame, so a card or a page never draws once without its picture and again with it. A path the
// manifest does not cover is still probed, and every answer is kept for the rest of the visit.
const KNOWN = DP2 ? ART_MANIFEST : null;
const SEEN = {};
const known = (src) => {
  if (!KNOWN || !src) return undefined;
  if (SEEN[src] !== undefined) return SEEN[src];
  return src.startsWith('/concept-arts/') ? KNOWN.has(src) : undefined;
};
export function useArtSrc(src, fallback) {
  const [ok, setOk] = useState({});
  const sure = known(src);
  useEffect(() => {
    if (!src || sure !== undefined || ok[src] !== undefined) return undefined;
    let live = true;
    const im = new Image();
    im.onload = () => { SEEN[src] = true; if (live) setOk((o) => ({ ...o, [src]: true })); };
    im.onerror = () => { SEEN[src] = false; if (live) setOk((o) => ({ ...o, [src]: false })); };
    im.src = src;
    return () => { live = false; };
  }, [src, ok, sure]);
  const yes = sure !== undefined ? sure : !!(src && ok[src]);
  return { src: src && yes ? src : fallback, painted: !!(src && yes) };
}

// Dev only: a quiet marker naming the file a slot is waiting for.
export function ArtTodo({ path, className = '' }) {
  if (!IS_DEV_TOOLS || !path) return null;
  return <span className={`art-todo ${className}`} title={path}>art to come · {path.split('/').pop()}</span>;
}

// ── Section paintings (Pre-Beta design pass, owner DP-ART1 A, 2026-11-29) ──
// One painting per function, domain, star family, life chapter, compatibility
// step, guidance practice and year element. `shape` is how it sits: a band
// that heads a card, a leaf beside text, or the head of a grid tile.
export const sectionArt = (kind, name) => (name ? `/concept-arts/sections/${kind}_${String(name).toLowerCase().replace(/[^a-z_]+/g, '')}.png` : null);
// the 19 star guests by painting family (ComparativeAnalysis/Handoffs/2026-10-19-stars-content/GUEST_FAMILIES.md)
export const STAR_FAMILY = { tianyi: 'protectors', tiande: 'protectors', yuede: 'protectors', wenchang: 'learned', huagai: 'learned', lu: 'providers', jinyu: 'providers', hongluan: 'heart', tianxi: 'heart', taohua: 'heart', jiangxing: 'movers', yima: 'movers', yangren: 'fierce', jiesha: 'fierce', kuigang: 'fierce', wangshen: 'solitary', guchen: 'solitary', guasu: 'solitary', kongwang: 'empty' };
// the five steps of the generating cycle, the reason two signs feed each other
const FEEDS = { water: 'wood', wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water' };
// one sign checks the other (fire on metal, metal on wood, wood on earth, earth on water, water on fire), or both are the same.
// Beta 1: one test of each painted (fire_metal, same), the rest after the owner approves the look.
const CHECKS = { fire: 'metal', metal: 'wood', wood: 'earth', earth: 'water', water: 'fire' };
export const compatArt = (a, b) => { const x = String(a || '').toLowerCase(); const y = String(b || '').toLowerCase(); if (FEEDS[x] === y) return sectionArt('compat', `${x}_${y}`); if (FEEDS[y] === x) return sectionArt('compat', `${y}_${x}`); if (!DP2) return null; if (x && x === y) return sectionArt('compat', 'same'); if (CHECKS[x] === y) return sectionArt('compat', `${x}_${y}`); if (CHECKS[y] === x) return sectionArt('compat', `${y}_${x}`); return null; };
export function SectionArt({ kind, name, src = null, shape = 'band', className = '' }) {
  const path = src || sectionArt(kind, name);
  const a = useArtSrc(DP1 ? path : null, null);
  if (!DP1) return null;   // the dev bar's "before" view: no section painting
  if (!a.painted) return <ArtTodo path={path} className="sec-todo" />;
  return <div className={`sec-art ${shape} ${className}`} style={{ backgroundImage: `url('${a.src}')` }} aria-hidden="true" />;
}
