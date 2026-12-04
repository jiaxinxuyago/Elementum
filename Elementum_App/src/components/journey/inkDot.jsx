// ===================================================================
// ELEMENTUM · the ink dot, one energy's painted sign
// ===================================================================
// The painted dot (/concept-arts/dots/dotf-{el}.png) with the element's
// sign on it. Owner 2026-12-04 (INK1): wherever a page introduces an
// energy as its main character, it is drawn as this dot.
// Kept in its own file so any view can use it without importing the
// reading views (which would close an import loop through Life Chapters).
// ===================================================================
import './v5.css';

const DOT = (el) => `/concept-arts/dots/dotf-${el}.png`;

export function InkDot({ el, size = 40, Use, label }) {
  return (
    <span className="v5-dot" style={{ width: size, height: size, backgroundImage: `url('${DOT(el)}')` }} aria-label={label}>
      <Use id={`el-${el}`} />
    </span>
  );
}
