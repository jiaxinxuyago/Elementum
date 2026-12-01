// ===================================================================
// ELEMENTUM · the wheel in motion (PROTOTYPE, dev site only, behind DP2)
// ===================================================================
// Owner 2026-12-01: no arrows on the wheel. The switch above it moves the same
// five ink dots between two arrangements, and a tapped energy brings the wheel
// up into the top half of the screen with only that energy lit.
//
//   RELATIONS  five even places, every dot the same size. The energies to release sit together on one
//              stretch of the ring and the energies to grow on the other, each stretch washed and rimmed
//              in its colour, and every dot says Grow, Release or Keep (the reader's words, REA_02 5c;
//              Catalyst and Friction are our own nouns and are not shown). A Balanced chart has no arcs.
//   AMOUNT     the heaviest at the top, then clockwise to the lightest, each
//              dot sized by its share.
//
// The wheel's design does not change: the Day Master sign, the ink dots and
// their labels are the same parts. Only where the dots sit, how they travel
// (along the ring, never across the centre) and the focus state are new. No arrows and no relation stroke
// (owner WM2 A): the lit dot, its words and the card carry the relation.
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
// the two arcs of the relations view: where the Release stretch and the Grow stretch of the ring begin and end
// (degrees clockwise from the top). The five dots are always 72 degrees apart; only the split point moves.
export function wheelArcs(m, g) {
  const core = m.els.find((r) => r.isCore);
  if (m.balanced || !core) return null;
  const coreRel = g.rows[core.el].pole === 'friction';
  const nRel = m.els.filter((r) => !r.isCore && g.rows[r.el].pole === 'friction').length;
  const relStart = coreRel ? -36 : 36; const relEnd = 36 + 72 * nRel; const growEnd = coreRel ? 324 : 396;
  return { release: relEnd > relStart ? [relStart, relEnd] : null, grow: growEnd > relEnd ? [relEnd, growEnd] : null };
}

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
  // RELATIONS (owner 2026-12-01, second round): five even places. The core keeps the top; the energies to
  // release follow it clockwise and the energies to grow counter-clockwise, so each group is one unbroken arc.
  const pole = (r) => g.rows[r.el].pole;
  out[core.el] = { ang: 0, size: EVEN };
  rest.filter((r) => pole(r) === 'friction').forEach((r, i) => { out[r.el] = { ang: 72 * (i + 1), size: EVEN }; });
  rest.filter((r) => pole(r) !== 'friction').forEach((r, i) => { out[r.el] = { ang: 360 - 72 * (i + 1), size: EVEN }; });
  return out;
}

const VERB = { friction: 'Release', catalyst: 'Grow', balanced: 'Keep' };
const pt = (deg, rad) => [WCX + rad * Math.sin((deg * Math.PI) / 180), WCY - rad * Math.cos((deg * Math.PI) / 180)];
const arcPath = (a0, a1, rad) => { const [x0, y0] = pt(a0, rad); const [x1, y1] = pt(a1, rad); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${rad} ${rad} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };

// the two zones: a band of ink behind each stretch of the ring and a brushed rim outside it
function Zones({ arcs, on }) {
  if (!arcs) return null;
  return (
    <svg className={`wm-zones${on ? ' on' : ''}`} viewBox="0 0 320 320" aria-hidden="true">
      <defs><filter id="wm-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      {[['release', '#a85c48'], ['grow', '#4a7a52']].map(([k, col]) => (arcs[k] ? (
        <g key={k}>
          <path d={arcPath(arcs[k][0] + 5, arcs[k][1] - 5, WR)} fill="none" stroke={col} strokeWidth="78" strokeOpacity="0.2" filter="url(#wm-soft)" />
          <path d={arcPath(arcs[k][0] + 9, arcs[k][1] - 9, WR + 43)} fill="none" stroke={col} strokeWidth="2.4" strokeOpacity="0.62" strokeLinecap="round" />
        </g>
      ) : null))}
    </svg>
  );
}

// a still wheel (the share card): the Dominance arrangement as plain left, top and size
export function wheelSeat(m, g, el) {
  const t = wheelLayout(m, g, 'amt')[el]; const a = (t.ang * Math.PI) / 180;
  return { width: t.size, height: t.size, left: +(WCX + WR * Math.sin(a) - t.size / 2).toFixed(1), top: +(WCY - WR * Math.cos(a) - t.size / 2).toFixed(1) };
}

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
        ? <span className={`pip who wm-${row.pole}`}><Disc /><i className="wm-verb">{VERB[row.pole]}</i></span>
        : row.pole === 'friction'
          ? <span className="pip down"><Use id="ar-down" /><i className="wm-verb">Release</i></span>
          : row.pole === 'balanced'
            ? <span className="pip who"><i className="wm-verb">Keep</i></span>
            : <span className={`pip up${r.major ? ' major' : ''}`}><Use id="ar-up" /><i className="wm-verb">Grow</i></span>}
      <span className="fnlab">{fnNoun(r)}</span>
      <span className={`mg-rv ${row.pole}`}>{row.relLabel}</span>
    </motion.button>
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
      {/* the two zones of the relations view (owner WM3, 2026-12-01): a wash of ink behind each side of the ring */}
      <Zones arcs={wheelArcs(m, g)} on={sides && !focus} />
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
