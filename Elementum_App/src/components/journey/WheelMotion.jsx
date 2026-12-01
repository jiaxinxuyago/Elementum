// ===================================================================
// ELEMENTUM · the wheel in motion (PROTOTYPE, dev site only, behind DP2)
// ===================================================================
// Owner 2026-12-01: no arrows on the wheel. The switch above it moves the same
// five ink dots between two arrangements, and a tapped energy brings the wheel
// up into the top half of the screen with only that energy lit.
//
//   RELATIONS  catalysts on the left, frictions on the right, every dot the
//              same size, the core at the top leaning into its own side. A
//              Balanced chart has no sides: the five sit evenly (ruling 1 A).
//   AMOUNT     the heaviest at the top, then clockwise to the lightest, each
//              dot sized by its share.
//
// The wheel's design does not change: the Day Master sign, the ink dots and
// their labels are the same parts. Only where the dots sit, how they travel
// (along the ring, never across the centre) and the focus state are new.
// Motion: framer-motion springs on an ANGLE per dot, so a dot always moves on
// the circle. Reduced motion gets the end state with no travel.
// ===================================================================
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

// our own check: the library's hook logs a console warning in development
const useReducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
import './wheelMotion.css';

export const WCX = 156.4; export const WCY = 147.2; export const WR = 121.4;
const RANK_SIZES = [59, 53, 48, 42, 37];
const EVEN = 48;
const SIDE = { 1: [90], 2: [64, 118], 3: [52, 95, 138], 4: [50, 80, 110, 140] };

// where every dot sits in a view: { el: { ang (degrees clockwise from the top), size } }
export function wheelLayout(m, g, view) {
  const byAmount = [...m.els].sort((a, b) => b.presence - a.presence);
  const out = {};
  if (view === 'amt') {
    byAmount.forEach((r, i) => { out[r.el] = { ang: i * 72, size: RANK_SIZES[i] }; });
    return out;
  }
  const core = m.els.find((r) => r.isCore);
  const rest = byAmount.filter((r) => !r.isCore);
  if (m.balanced || !core) {
    [core, ...rest].filter(Boolean).forEach((r, i) => { out[r.el] = { ang: i * 72, size: EVEN }; });
    return out;
  }
  const pole = (r) => g.rows[r.el].pole;
  out[core.el] = { ang: pole(core) === 'friction' ? 15 : -15, size: EVEN };
  const right = rest.filter((r) => pole(r) === 'friction'); const left = rest.filter((r) => pole(r) !== 'friction');
  right.forEach((r, i) => { out[r.el] = { ang: SIDE[right.length][i], size: EVEN }; });
  left.forEach((r, i) => { out[r.el] = { ang: 360 - SIDE[left.length][i], size: EVEN }; });
  return out;
}

const INK = { catalyst: '#4a7a52', friction: '#a85c48', balanced: '#8b7355' };

function Dot({ r, target, order, row, focus, dim, still, onTap, fnNoun, Use, Disc }) {
  const ang = useMotionValue(target.ang); const size = useMotionValue(target.size);
  const left = useTransform([ang, size], ([a, s]) => WCX + WR * Math.sin((a * Math.PI) / 180) - s / 2);
  const top = useTransform([ang, size], ([a, s]) => WCY - WR * Math.cos((a * Math.PI) / 180) - s / 2);
  useEffect(() => {
    // the shorter way round the ring
    const cur = ang.get(); let d = (((target.ang - cur) % 360) + 540) % 360 - 180; if (d === -180) d = 180;
    const s = target.size * (focus ? 1.22 : 1);
    if (still) { ang.set(cur + d); size.set(s); return undefined; }
    const a1 = animate(ang, cur + d, { type: 'spring', stiffness: 46, damping: 13, mass: 1, delay: order * 0.07 });
    const a2 = animate(size, s, { type: 'spring', stiffness: 120, damping: 18, delay: order * 0.07 });
    return () => { a1.stop(); a2.stop(); };
  }, [target.ang, target.size, focus, order, still, ang, size]);
  return (
    <motion.button data-el={r.el} type="button"
      className={`node n-${r.el}${r.isCore ? ' is-core' : ''}${focus ? ' wm-focus' : ''}${dim ? ' wm-dim' : ''}`}
      style={{ left, top, width: size, height: size }}
      aria-label={`${r.name}, ${r.presence} percent, ${r.isCore ? 'your core' : row.pole}`}
      onClick={() => onTap(r.el)}>
      <Use id={`el-${r.el}`} className="elmark" />
      <span className="pc">{r.presence}%</span>
      {r.isCore
        ? <span className="pip who"><Disc /></span>
        : row.pole === 'friction'
          ? <span className="pip down"><Use id="ar-down" /></span>
          : <span className={`pip up${r.major ? ' major' : ''}`}><Use id="ar-up" /></span>}
      <span className="fnlab">{fnNoun(r)}</span>
      <span className={`mg-rv ${row.pole}`}>{row.relLabel}</span>
    </motion.button>
  );
}

// one brushstroke between the Day Master and the lit energy, drawn from the one that acts to the one acted on
function Stroke({ m, g, layout, el, still }) {
  const r = m.byEl[el]; const row = g.rows[el];
  if (!r || r.isCore) return null;
  const a = (layout[el].ang * Math.PI) / 180; const ux = Math.sin(a); const uy = -Math.cos(a);
  const inner = [WCX + ux * 26, WCY + uy * 26]; const outer = [WCX + ux * (WR - layout[el].size * 0.61 - 8), WCY + uy * (WR - layout[el].size * 0.61 - 8)];
  const inward = row.rel === 'feeds' || row.rel === 'tames';
  const [p, q] = inward ? [outer, inner] : [inner, outer];
  // a tapered brush: wide where the stroke begins, a point where it lands
  const nx = -uy; const ny = ux; const w = 4.4;
  const d = `M${p[0] + nx * w} ${p[1] + ny * w} Q${(p[0] + q[0]) / 2 + nx * w * 0.5} ${(p[1] + q[1]) / 2 + ny * w * 0.5} ${q[0]} ${q[1]} Q${(p[0] + q[0]) / 2 - nx * w * 0.5} ${(p[1] + q[1]) / 2 - ny * w * 0.5} ${p[0] - nx * w} ${p[1] - ny * w} Z`;
  return (
    <svg className="wm-stroke" viewBox="0 0 320 320" aria-hidden="true">
      <defs>
        <filter id="wm-ink" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" /></filter>
        <clipPath id="wm-clip"><motion.circle cx={p[0]} cy={p[1]} initial={{ r: still ? 200 : 0 }} animate={{ r: 200 }} transition={{ duration: 0.62, ease: [0.3, 0.1, 0.2, 1], delay: 0.28 }} /></clipPath>
      </defs>
      <path d={d} fill={INK[row.pole] || INK.balanced} opacity="0.78" filter="url(#wm-ink)" clipPath="url(#wm-clip)" />
    </svg>
  );
}

export function WheelMotion({ m, g, view, focus = null, wheelRef = null, centerCls, centerSrc, onSeal, onDot, fnNoun, Use, Disc, hidden = false, intro = true }) {
  const still = useReducedMotion();
  const layout = wheelLayout(m, g, view);
  const order = Object.fromEntries([...m.els].sort((a, b) => b.presence - a.presence).map((r, i) => [r.el, i]));
  const sides = view === 'do' && !m.balanced;
  return (
    <div className={`wheel mg-wheel wm${view === 'do' ? ' mg-do' : ''}${focus ? ' wm-has-focus' : ''}${intro ? '' : ' wm-nointro'}`} ref={wheelRef}
      style={hidden ? { opacity: 0, pointerEvents: 'none' } : undefined} aria-label="Dominance wheel: tap any energy to open its sheet">
      <button className={centerCls} style={{ backgroundImage: `url('${centerSrc}')` }} aria-label="Your seal: how am I running?" onClick={onSeal} />
      {focus ? <Stroke key={focus + view} m={m} g={g} layout={layout} el={focus} still={still} /> : null}
      <span className={`wm-side l${sides && !focus ? ' on' : ''}`} aria-hidden="true"><Use id="ar-up" />Catalyst</span>
      <span className={`wm-side r${sides && !focus ? ' on' : ''}`} aria-hidden="true">Friction<Use id="ar-down" /></span>
      {m.els.map((r) => (
        <Dot key={r.el} r={r} target={layout[r.el]} order={order[r.el]} row={g.rows[r.el]} still={still}
          focus={focus === r.el} dim={!!focus && focus !== r.el} onTap={onDot} fnNoun={fnNoun} Use={Use} Disc={Disc} />
      ))}
    </div>
  );
}

// THE FOCUS: when an energy is tapped the wheel rises from its tile into the top half of the screen,
// above the sheet, with only that energy lit and one brushstroke for its relation.
export function WheelFocus({ fromRef, ...wheel }) {
  const still = useReducedMotion();
  const box = useRef(null);
  const [geo, setGeo] = useState(null);
  useLayoutEffect(() => {
    const host = box.current?.parentElement; const from = fromRef?.current;
    if (!host || !from) return undefined;
    const measure = () => {
      const h = host.getBoundingClientRect(); const f = from.getBoundingClientRect();
      const sheet = host.querySelector('.mg-sheet'); const st = sheet ? sheet.getBoundingClientRect().top - h.top : h.height * 0.5;
      const free = Math.max(150, st - 14);
      const scale = Math.max(0.5, Math.min(1, (free - 18) / 312));
      setGeo({ x0: f.left - h.left, y0: f.top - h.top, x1: (h.width - 320) / 2, y1: Math.max(4, (free - 312 * scale) / 2 + 6 * scale), scale });
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    const sheet = host.querySelector('.mg-sheet'); if (ro && sheet) ro.observe(sheet);
    return () => { if (ro) ro.disconnect(); };
  }, [fromRef]);
  return (
    <div ref={box} className="wm-focusbox">
      {geo ? (
        <motion.div className="wm-rise" initial={still ? false : { x: geo.x0, y: geo.y0, scale: 1 }} animate={{ x: geo.x1, y: geo.y1, scale: geo.scale }}
          transition={{ type: 'spring', stiffness: 150, damping: 22, mass: 0.9 }}>
          <WheelMotion {...wheel} intro={false} />
        </motion.div>
      ) : null}
    </div>
  );
}
