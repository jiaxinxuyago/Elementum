// ===================================================================
// ELEMENTUM · the ink marks  (owner DV0 A, 2026-12-02)
// ===================================================================
// One mark for each kind of number, drawn in ink, used by every measure
// in the app behind the dev-only design switch:
//
//   BrushLevel   how much (1 to N): one stroke of the brush, longer for
//                more, over the faint trace of a full stroke
//   ThreadBead   where between two ends: one bead on a thread
//   BeadCount    how many of a set: beads on a thread, counted
//   Ripples      how loudly a time lands: rings on water, 1 to 5
//   BrushRing    one headline number inside an open brush ring
//   LiftArrows   which way a time leans and how far: brushed arrows up
//                (lifts) or down (weighs), one or two, a level stroke for even
//
// A tie between two things (one line, broken once for a clash) is drawn
// where it lives (BlueprintFigures, the Almanac's landing map). Locked,
// missing and unknown things are a pale wash, set in sectionArt.css.
// The five element signs, the stem signs and the dominance wheel are
// not touched. Legend: Design_Pass records, DESIGN_PASS_PLAN.md (DV).
// ===================================================================
import { useEffect } from 'react';
import './inkMarks.css';

const INK = '#2f2a24';
export const INK_TONE = { ink: INK, down: '#9e5540', open: '#587a4d', tested: '#9e5540', mixed: '#927750', quiet: INK, seal: '#a8402e' };

// the two filters that roughen an edge the way a brush does. Added to the page once.
let defsDone = false;
function ensureDefs() {
  if (defsDone || typeof document === 'undefined') return;
  defsDone = true;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = '<defs>'
    + '<filter id="ink-rough" x="-8%" y="-40%" width="116%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter>'
    + '<filter id="ink-soft" x="-4%" y="-30%" width="108%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0.7" xChannelSelector="R" yChannelSelector="G"/></filter>'
    + '<filter id="ink-rough2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>'
    + '</defs>';
  document.body.appendChild(svg);
}
const useInk = () => { useEffect(() => { ensureDefs(); }, []); };
/** For a drawing elsewhere that uses the same brush edge (filter ids ink-rough, ink-rough2, ink-soft). */
export const useInkDefs = useInk;

// one even line of ink: a soft round head, a steady body, and a tail that thins only over its last stretch.
// Owner, 2026-12-02: "the ink-stroke on the bar should be more subtle than looking like a swift stroke from a big brush".
const strokePath = (L, h) => {
  const f = (n) => n.toFixed(1); const t = Math.max(6, L - Math.min(16, L * 0.22));   // where the tail begins
  return `M1.5,${f(h * 0.5)} C1.5,${f(h * 0.2)} 3,${f(h * 0.14)} 5,${f(h * 0.14)} L${f(t)},${f(h * 0.2)} C${f(t + (L - t) * 0.6)},${f(h * 0.26)} ${f(L)},${f(h * 0.42)} ${f(L)},${f(h * 0.5)} `
    + `C${f(L)},${f(h * 0.58)} ${f(t + (L - t) * 0.6)},${f(h * 0.74)} ${f(t)},${f(h * 0.8)} L5,${f(h * 0.86)} C3,${f(h * 0.86)} 1.5,${f(h * 0.8)} 1.5,${f(h * 0.5)} Z`;
};

/** How much: a brush stroke `level` of `max` long. `tone` is a key of INK_TONE. */
export function BrushLevel({ level = 0, max = 5, tone = 'ink', ticks = true }) {
  useInk();
  const W = 150; const H = 7; const L = Math.max(10, (W * Math.min(level, max)) / max); const color = INK_TONE[tone] || INK;
  return (
    <span className="ink-level" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <path d={strokePath(W, H)} fill={INK} opacity=".09" />
        {level > 0 ? <path d={strokePath(L, H)} fill={color} opacity=".82" filter="url(#ink-soft)" /> : null}
      </svg>
      {ticks ? <span className="ink-ticks" style={{ gridTemplateColumns: `repeat(${max}, 1fr)` }}>{Array.from({ length: max }, (_, i) => <i key={i} />)}</span> : null}
    </span>
  );
}

/** Where between two ends: a bead at step `at` of `max` on a thread. `wash` tints the two ends (weighs to lifts). */
export function ThreadBead({ at = 3, max = 5, tone = 'seal', wash = false }) {
  useInk();
  const frac = max > 1 ? (Math.min(Math.max(at, 1), max) - 1) / (max - 1) : 0.5;
  return (
    <span className={`ink-thread${wash ? ' wash' : ''}`} aria-hidden="true">
      <span className="ink-threadticks">{Array.from({ length: max }, (_, i) => <i key={i} />)}</span>
      <svg className="ink-bead" viewBox="0 0 12 12" style={{ left: `calc(6px + (100% - 12px) * ${frac})` }}><circle cx="6" cy="6" r="5" fill={INK_TONE[tone] || INK_TONE.seal} filter="url(#ink-rough)" /></svg>
    </span>
  );
}

/** How many of a set: `n` beads on a thread, `k` of them passed, the kth in vermilion. */
export function BeadCount({ k = 0, n = 10 }) {
  useInk();
  return (
    <span className="ink-count" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => <i key={i} className={i === k - 1 ? 'now' : i < k ? 'on' : ''} />)}
    </span>
  );
}

/** Which way a time leans, and how far (LCV1, owner 2026-12-03: "arrows for lift and weights"). The reader already knows
 *  the arrow from Grow and Release: up lifts, down weighs. `step` is the lift's five levels, none lost:
 *  0 weighs (two down) · 1 leans against (one down) · 2 even (a level stroke) · 3 leans with (one up) · 4 lifts (two up).
 *  One arrow keeps the pale trace of the second, so it reads as one of two. */
export function LiftArrows({ step = 2, size = 13, label }) {
  useInk();
  const s = Math.max(0, Math.min(4, Math.round(step))); const n = s === 2 ? 0 : s === 0 || s === 4 ? 2 : 1; const up = s > 2;
  const arrow = (on, i) => (
    <svg key={i} viewBox="0 0 24 24" width={size} height={size} className={on ? '' : 'off'}>
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" filter={on ? 'url(#ink-rough)' : undefined}>
        {up ? <><path d="M12 20.5V5.5" /><path d="M5.5 11.5 12 5l6.5 6.5" /></> : <><path d="M12 3.5v15" /><path d="M5.5 12.5 12 19l6.5-6.5" /></>}
      </g>
    </svg>
  );
  return (
    <span className={`ink-lift ${n === 0 ? 'even' : up ? 'up' : 'down'}`} role="img" aria-label={label}>
      {n === 0
        ? <svg viewBox="0 0 22 6" width={size * 1.5} height={size * 0.42} preserveAspectRatio="none"><path d={strokePath(22, 6)} fill="currentColor" filter="url(#ink-soft)" /></svg>
        : [arrow(true, 0), arrow(n > 1, 1)]}
    </span>
  );
}

/** How loudly a time lands: 1 to 5 rings on water. */
export function Ripples({ n = 0 }) {
  return (
    <svg className="ink-ripples" viewBox="0 0 40 21" aria-hidden="true">
      <circle cx="20" cy="19" r="1.8" fill={INK} />
      {[0, 1, 2, 3, 4].map((i) => { const r = 5 + i * 3.6; const on = i < n; return <path key={i} d={`M${20 - r},19 A${r},${r} 0 0 1 ${20 + r},19`} fill="none" stroke={INK} strokeWidth={on ? 1.5 : 1} strokeLinecap="round" opacity={on ? 0.85 : 0.14} />; })}
    </svg>
  );
}

/** One headline number inside an open brush ring (the ring that frames every stem sign). */
export function BrushRing({ children, size = 64 }) {
  useInk();
  return (
    <span className="ink-ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <g filter="url(#ink-rough2)">
          <path d="M46,10 A26,26 0 1 0 55,22" fill="none" stroke={INK} strokeWidth="4.2" strokeLinecap="round" opacity=".85" />
          <path d="M55,22 A26,26 0 0 0 50,13" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity=".5" />
        </g>
      </svg>
      <span className="ink-ringin">{children}</span>
    </span>
  );
}

/** A two-ended measure with its ends named under it. */
export function ThreadEnds({ at, max = 5, ends, tone, wash = false }) {
  return (
    <span className="ink-ended">
      <ThreadBead at={at} max={max} tone={tone} wash={wash} />
      {ends ? <span className="ink-ends"><span>{ends[0]}</span><span>{ends[1]}</span></span> : null}
    </span>
  );
}
