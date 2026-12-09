// ===================================================================
// ELEMENTUM · the function's face wherever it is named  (FNI1 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner: "Try to make the Function icons presented whenever and wherever
// the energy function is introduced on energy pages and day master pages,
// and make them larger so they are recognizable and memorable".
//
// The rule (DESIGN_PASS_PLAN.md, FNI1): on the energy pages and the Day
// Master pages a function's name never stands in a heading, an eyebrow, a
// label or a list without its icon. Running prose carries none. Three sizes:
//   emblem  44 px  where a surface introduces the function, beside the
//                  eyebrow and the heading, once a surface
//   mark    26 px  at the name, in headings and in lists of energies
//   inline  18 px  at the name in labels, and in the eyebrow of a later
//                  page of the function's reading that does not name it
// Ink only: the pole (grow, keep, release) stays on the pill. The icons are
// the reading icons (src/icons/readingIcons.js), drawn from the page's own
// sprite by id through the `Use` the page already has.
// ===================================================================
import './fnMark.css'; import { unit } from '../../content/readingContentLoader.js';

const FN_KEY = Object.fromEntries(['body', 'mind', 'expression', 'action', 'order'].map((k) => [unit('code.k2.K2_FUNCTIONS', k), k])); // B26 G6 S3: the printed name of each key, from the content file
const FN_SPLIT = new RegExp(`\\b(${Object.keys(FN_KEY).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`);

/** One function's icon at one of the three sizes. */
export function FnMark({ fnKey, size = 'inline', Use }) {
  if (!fnKey || !Use) return null;
  return <span className={`fnm fnm-${size}`} aria-hidden="true"><Use id={`fn-${fnKey}`} /></span>;
}

/** The key of the first function a line names, or null. */
export function fnKeyIn(text) { const m = String(text ?? '').match(FN_SPLIT); return m ? FN_KEY[m[1]] : null; }

/** A line with each function's name led by its own icon. The icon and its word never part at a line's end.
 *  Any other word is left exactly as written. */
export function FnText({ text, size = 'inline', Use }) {
  const parts = String(text ?? '').split(FN_SPLIT);
  if (parts.length < 2) return text ?? null;
  return parts.map((p, i) => (i % 2
    ? <span key={i} className="fnt-w"><FnMark fnKey={FN_KEY[p]} size={size} Use={Use} />{p}</span>
    : p));
}
