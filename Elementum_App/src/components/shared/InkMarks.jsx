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
const PAPER = '#f8f1e1';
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
    + '<filter id="ink-rough2" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>'
    + '</defs>';
  document.body.appendChild(svg);
}
const useInk = () => { useEffect(() => { ensureDefs(); }, []); };

// one stroke: a blunt head at the left, a tail that runs thin to the right
const strokePath = (L, h) => {
  const a = Math.min(8, L * 0.2); const f = (n) => n.toFixed(1);
  return `M1,${f(h * 0.52)} C1,${f(h * 0.12)} ${f(a)},0.6 ${f(L * 0.28)},${f(h * 0.1)} C${f(L * 0.62)},${f(h * 0.2)} ${f(L * 0.86)},${f(h * 0.34)} ${f(L)},${f(h * 0.46)} `
    + `C${f(L * 0.88)},${f(h * 0.64)} ${f(L * 0.6)},${f(h * 0.86)} ${f(L * 0.28)},${f(h * 0.93)} C${f(a)},${f(h)} 1,${f(h * 0.9)} 1,${f(h * 0.52)} Z`;
};

/** How much: a brush stroke `level` of `max` long. `tone` is a key of INK_TONE. */
export function BrushLevel({ level = 0, max = 5, tone = 'ink', ticks = true }) {
  useInk();
  const W = 150; const H = 11; const L = Math.max(10, (W * Math.min(level, max)) / max); const color = INK_TONE[tone] || INK;
  return (
    <span className="ink-level" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <path d={strokePath(W, H)} fill={INK} opacity=".08" />
        {level > 0 ? (
          <g filter="url(#ink-rough)">
            <path d={strokePath(L, H)} fill={color} opacity=".9" />
            <path d={`M${(L * 0.5).toFixed(1)},${(H * 0.4).toFixed(1)} L${(L * 0.93).toFixed(1)},${(H * 0.46).toFixed(1)}`} stroke={PAPER} strokeWidth=".9" opacity=".55" fill="none" />
          </g>
        ) : null}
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
