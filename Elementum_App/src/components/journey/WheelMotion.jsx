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
import './wheelRelation.css';
import { FEEDS, TAMES } from '../../content/cycles.js';

export const WCX = 156.4; export const WCY = 147.2; export const WR = 121.4;
const RANK_SIZES = [59, 53, 48, 42, 37];
const EVEN = 48;
// the two arcs of the relations view: where the Release stretch and the Grow stretch of the ring begin and end
// (degrees clockwise from the top). The five dots are always 72 degrees apart; only the split point moves.
export function wheelArcs(m, g) {
  const core = m.els.find((r) => r.isCore);
  if (m.balanced || !core) return null;
  const nRel = m.els.filter((r) => g.rows[r.el].pole === 'friction').length; const nGrow = m.els.length - nRel;
  // side by side (owner 2026-12-01, third round): Release is centred on the right of the ring, Grow on the left
  const half = 36 * nRel;
  return { release: nRel ? [90 - half, 90 + half] : null, grow: nGrow ? [90 + half, 450 - half] : null, nRel, nGrow };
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
  // RELATIONS: five even places, two sides. Each side runs from the top downward: the core first if it
  // belongs to that side, then the heaviest. Release goes down the right, Grow goes down the left.
  const arcs = wheelArcs(m, g);
  const pole = (r) => g.rows[r.el].pole;
  const side = (want) => [core, ...rest].filter((r) => (pole(r) === 'friction') === want);
  side(true).forEach((r, i) => { out[r.el] = { ang: arcs.release[0] + 36 + 72 * i, size: EVEN }; });
  side(false).forEach((r, i) => { out[r.el] = { ang: arcs.grow[1] - 36 - 72 * i, size: EVEN }; });
  return out;
}

const VERB = { friction: roleWord('release'), catalyst: roleWord('grow'), balanced: roleWord('keep') };
const pt = (deg, rad) => [WCX + rad * Math.sin((deg * Math.PI) / 180), WCY - rad * Math.cos((deg * Math.PI) / 180)];
const arcPath = (a0, a1, rad) => { const [x0, y0] = pt(a0, rad); const [x1, y1] = pt(a1, rad); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${rad} ${rad} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };

// VARIANTS UNDER REVIEW (owner 2026-12-01: the vector rim "makes it less fit with the Chinese ink stroke
// aesthetics"). The dev site reads localStorage elm.dev.wmzone: rim (as shipped) | wash | brush | bloom | break.
const zoneVariant = () => { try { return localStorage.getItem('elm.dev.wmzone') || 'taichibw:pale'; } catch { return 'taichibw:pale'; } };
const RING = 103;   // where the sign's own brushed ring sits, in wheel units
const COL = { release: '#a85c48', grow: '#4a7a52' };
// a brushed sweep: a filled shape along the arc, heavy where the brush lands and thinning to a point
const brushPath = (a0, a1, rad, w0, w1) => {
  const n = 28; const out = []; const inn = [];
  for (let k = 0; k <= n; k++) { const t = k / n; const a = a0 + (a1 - a0) * t; const w = w1 + (w0 - w1) * Math.pow(1 - t, 0.75) * (0.35 + 0.65 * Math.sin(Math.min(1, t * 9) * Math.PI / 2)); out.push(pt(a, rad + w)); inn.unshift(pt(a, rad - w * 0.8)); }
  return `M${[...out, ...inn].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
};
function Zones({ arcs, on, dots, coreEl = 'metal', still = false }) {
  if (!arcs) return null;
  const v = zoneVariant();
  const keys = ['release', 'grow'].filter((k) => arcs[k]);
  return (
    <svg className={`wm-zones zv-${v.split(':')[0]}${on ? ' on' : ''}`} viewBox="0 0 320 320" aria-hidden="true">
      <defs>
        <filter id="wm-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
        <filter id="wm-bleed" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="3" seed="11" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="34" result="d" /><feGaussianBlur in="d" stdDeviation="5.5" /></filter>
        <filter id="wm-dry" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.9" numOctaves="2" seed="5" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d" /><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="1" seed="2" result="g" /><feComposite in="d" in2="g" operator="arithmetic" k1="1.5" k2="0.25" k3="0" k4="0" /></filter>
        {keys.map((k) => <radialGradient key={k} id={`wm-bl-${k}`}><stop offset="0" stopColor={COL[k]} stopOpacity="0.5" /><stop offset="0.55" stopColor={COL[k]} stopOpacity="0.22" /><stop offset="1" stopColor={COL[k]} stopOpacity="0" /></radialGradient>)}
      </defs>
      {/* TAICHI (owner 2026-12-01, third round): the sign's own ring gives way to two brushed strokes that
          chase each other round it, rust for Release and green for Grow, each heavy at its head and thinning
          to its tail, sharing the circle in the chart's own proportion. No outer ring. */}
      {v === 'taichi' ? keys.map((k) => (
        <g key={k}>
          <path d={arcPath(arcs[k][0] + 8, arcs[k][1] - 8, WR + 6)} fill="none" stroke={COL[k]} strokeWidth="66" strokeOpacity="0.1" filter="url(#wm-soft)" />
          <path d={brushPath(arcs[k][0] + (keys.length === 2 ? 3 : 0), arcs[k][1] + (keys.length === 2 ? 20 : 0), RING, 13, 0.9)} fill={COL[k]} fillOpacity="0.74" filter="url(#wm-dry)" />
        </g>
      )) : null}
      {/* TAICHI IN BLACK AND WHITE (owner 2026-12-01): the same two strokes in ink and in paper white. Black is
          Release (yin, let go) and white is Grow (yang, bring in); the white stroke carries a hair of ink at its edge
          so it reads on the paper. */}
      {v.startsWith('taichibw') ? keys.map((k, idx) => { const a0 = arcs[k][0] + (keys.length === 2 ? 3 : 0); const a1 = arcs[k][1] + (keys.length === 2 ? 20 : 0); const d = brushPath(a0, a1, RING, 13, 0.9);
        const light = v.split(':')[1] || 'pale';
        // each stroke is drawn by the brush: a mask sweeps along its arc from the head to the tail (black first,
        // the pale one a beat after), and is lifted the same way, faster, when the view goes back to Dominance
        const sweep = (
          <mask id={`wm-sw-${k}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="360" height="360">
            <motion.path d={arcPath(a0 - 4, a1 + 6, RING)} fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="butt"
              initial={false} animate={{ pathLength: on ? 1 : 0 }}
              transition={still ? { duration: 0 } : on ? { duration: 1.25, ease: [0.3, 0.05, 0.2, 1], delay: 0.55 + idx * 0.42 } : { duration: 0.55, ease: 'easeIn' }} />
          </mask>
        );
        const ink = k === 'release'
          ? <path d={d} fill="#26221d" fillOpacity="0.86" filter="url(#wm-dry)" />
          : light === 'white' ? <g><path d={d} fill="#5a4a36" fillOpacity="0.22" filter="url(#wm-soft)" transform="translate(0 1)" /><path d={d} fill="#fffdf7" filter="url(#wm-dry)" /></g>
            : light === 'gold' ? <path d={d} fill="#b08a4a" fillOpacity="0.78" filter="url(#wm-dry)" />
              : light === 'own' ? <path d={d} style={{ fill: `var(--${coreEl}Deep, #8b7355)` }} fillOpacity="0.8" filter="url(#wm-dry)" />
                : <path d={d} fill="#6f675c" fillOpacity="0.4" filter="url(#wm-dry)" />;   // pale ink (owner WM13 C): the same ink thinned with water
        return <g key={k}>{sweep}<g mask={`url(#wm-sw-${k})`}>{ink}</g></g>; }) : null}
      {v === 'rim' ? keys.map((k) => (
        <g key={k}>
          <path d={arcPath(arcs[k][0] + 5, arcs[k][1] - 5, WR)} fill="none" stroke={COL[k]} strokeWidth="78" strokeOpacity="0.2" filter="url(#wm-soft)" />
          <path d={arcPath(arcs[k][0] + 9, arcs[k][1] - 9, WR + 43)} fill="none" stroke={COL[k]} strokeWidth="2.4" strokeOpacity="0.62" strokeLinecap="round" />
        </g>
      )) : null}
      {/* A · wash only: one pool of diluted ink per group, with a bled, uneven edge */}
      {v === 'wash' ? keys.map((k) => <path key={k} d={arcPath(arcs[k][0] + 8, arcs[k][1] - 8, WR + 4)} fill="none" stroke={COL[k]} strokeWidth="84" strokeOpacity="0.3" strokeLinecap="round" filter="url(#wm-bleed)" />) : null}
      {/* B · brush sweep: a faint wash and one dry-brush stroke along each group, heavy where it lands, thinning out */}
      {v === 'brush' ? keys.map((k) => (
        <g key={k}>
          <path d={arcPath(arcs[k][0] + 6, arcs[k][1] - 6, WR)} fill="none" stroke={COL[k]} strokeWidth="76" strokeOpacity="0.13" filter="url(#wm-soft)" />
          <path d={brushPath(arcs[k][0] + 7, arcs[k][1] - 7, WR + 44, 6.5, 0.6)} fill={COL[k]} fillOpacity="0.62" filter="url(#wm-dry)" />
        </g>
      )) : null}
      {/* C · bloom: no arcs; pigment bleeds out from under each dot in its group's colour */}
      {v === 'bloom' ? dots.map((d) => { const [x, y] = pt(d.ang, WR); const k = d.pole === 'friction' ? 'release' : 'grow'; return <circle key={d.el} cx={x} cy={y} r="50" fill={`url(#wm-bl-${k})`} filter="url(#wm-bleed)" />; }) : null}
      {/* D · the break: a quiet wash, and one short dry stroke of ink across the ring where the two groups part */}
      {v === 'break' ? (<>
        {keys.map((k) => <path key={k} d={arcPath(arcs[k][0] + 8, arcs[k][1] - 8, WR)} fill="none" stroke={COL[k]} strokeWidth="78" strokeOpacity="0.2" filter="url(#wm-soft)" />)}
        {keys.length === 2 ? [arcs.release[0], arcs.release[1]].map((a) => { const [x0, y0] = pt(a, WR - 34); const [x1, y1] = pt(a + 2, WR + 40); return <path key={a} d={`M${x0.toFixed(1)} ${y0.toFixed(1)} Q${pt(a + 5, WR)[0].toFixed(1)} ${pt(a + 5, WR)[1].toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`} fill="none" stroke="#3b342c" strokeWidth="3.4" strokeOpacity="0.5" strokeLinecap="round" filter="url(#wm-dry)" />; }) : null}
      </>) : null}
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
    // ceremonial pace (owner WM15 C): a slow, weighted travel, each dot leaving a clear beat after the one before
    const a1 = animate(ang, cur + d, { type: 'spring', stiffness: 21, damping: 9.5, mass: 1.15, delay: order * 0.13 });
    const a2 = animate(size, s, { type: 'spring', stiffness: 60, damping: 16, delay: order * 0.13 });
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
          ? <span className="pip down"><Use id="ar-down" /><i className="wm-verb">{VERB.friction}</i></span>
          : row.pole === 'balanced'
            ? <span className="pip who"><i className="wm-verb">{VERB.balanced}</i></span>
            : <span className={`pip up${r.major ? ' major' : ''}`}><Use id="ar-up" /><i className="wm-verb">{VERB.catalyst}</i></span>}
      <span className="fnlab">{fnNoun(r)}</span>
      <span className={`mg-rv ${row.pole}`}>{row.relLabel}</span>
    </motion.button>
  );
}

// WM1 (owner 2026-12-03, ruled A the same day, dev only): "This big wheel when highlighted to play
// the motion of the relations as well but in a much larger scale and obvious motion, looping until clicked into new
// pages." When an energy is lit above its sheet, the lit sign and the seal at the centre play the tie between them
// along the line that joins them, in the small mark's own vocabulary (relationMark.css) made large: what feeds runs
// its colour down the line and the fed one swells, what shapes draws back and strikes and the shaped one is knocked.
// Nothing in the wheel's resting drawing changes: only motion is added, and every loop returns to rest.
function wheelTie(el, core) {
  if (!el || !core || el === core) return null;
  if (FEEDS[el] === core) return { verb: 'feeds', actor: 'node', by: el };
  if (FEEDS[core] === el) return { verb: 'feeds', actor: 'seal', by: core };
  if (TAMES[el] === core) return { verb: 'shapes', actor: 'node', by: el };
  if (TAMES[core] === el) return { verb: 'shapes', actor: 'seal', by: core };
  return null;
}

export function WheelMotion({ m, g, view, focus = null, wheelRef = null, centerCls, centerSrc, onSeal, onDot, fnNoun, Use, Disc, hidden = false, intro = true }) {
  const still = useReducedMotion();
  const layout = wheelLayout(m, g, view);
  const coreEl = (m.els.find((r) => r.isCore) || {}).el;
  const tie = focus && !still ? wheelTie(focus, coreEl) : null;
  const tieAng = tie ? layout[focus].ang : 0; const tieRad = (tieAng * Math.PI) / 180;
  // the unit vector from the lit sign toward the centre, and the lane's turn (its own x axis runs from the centre out to the sign)
  const tieStyle = tie ? { '--wx': (-Math.sin(tieRad)).toFixed(4), '--wy': Math.cos(tieRad).toFixed(4) } : null;
  const order = Object.fromEntries([...m.els].sort((a, b) => b.presence - a.presence).map((r, i) => [r.el, i]));
  const sides = view === 'do' && !m.balanced;
  return (
    <div className={`wheel mg-wheel wm${view === 'do' ? ' mg-do' : ''}${sides && zoneVariant().startsWith('taichi') ? ' wm-taichi' : ''}${focus ? ' wm-has-focus' : ''}${intro ? '' : ' wm-nointro'}${tie ? ` wm-rel ${tie.verb} by-${tie.by} act-${tie.actor}` : focus && !still && focus === coreEl ? ' wm-rel own' : ''}`} ref={wheelRef}
      style={hidden ? { opacity: 0, pointerEvents: 'none' } : tieStyle || undefined} aria-label="Dominance wheel: tap any energy to open its sheet">
      <button className={centerCls} style={{ backgroundImage: `url('${centerSrc}')` }} aria-label="Your seal: how am I running?" onClick={onSeal} />
      {/* the two zones of the relations view (owner WM3, 2026-12-01): a wash of ink behind each side of the ring */}
      <Zones arcs={wheelArcs(m, g)} on={sides && (!focus || zoneVariant().startsWith('taichi'))} still={still} coreEl={(m.els.find((r) => r.isCore) || {}).el} dots={m.els.map((r) => ({ el: r.el, ang: layout[r.el].ang, pole: g.rows[r.el].pole }))} />
      {m.els.map((r) => (
        <Dot key={r.el} r={r} target={layout[r.el]} order={order[r.el]} row={g.rows[r.el]} still={still}
          focus={focus === r.el} dim={!!focus && focus !== r.el} onTap={onDot} fnNoun={fnNoun} Use={Use} Disc={Disc} />
      ))}
      {tie ? (
        <span className="wm-lane" style={{ left: WCX, top: WCY, rotate: `${(tieAng - 90).toFixed(1)}deg` }} aria-hidden="true">
          {tie.verb === 'feeds' ? <i className="wm-relbleed" /> : <i className="wm-relfx" />}
        </span>
      ) : null}
    </div>
  );
}

// THE FOCUS: when an energy is tapped the wheel rises from its tile into the top half of the screen,
// above the sheet, with only that energy lit and one brushstroke for its relation.
export function WheelFocus({ fromRef, ...wheel }) {
  const still = useReducedMotion();
  const box = useRef(null);
  const [geo, setGeo] = useState(null);
  const [back, setBack] = useState(false);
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
    // the sheet is leaving (motion.js leaveThen): the wheel flies home to its tile
    const home = () => setBack(true);
    host.addEventListener('mo-leave', home);
    return () => { if (ro) ro.disconnect(); host.removeEventListener('mo-leave', home); };
  }, [fromRef]);
  return (
    <div ref={box} className="wm-focusbox">
      {geo ? (
        <motion.div className="wm-rise" initial={still ? false : { x: geo.x0, y: geo.y0, scale: 1 }} animate={back ? { x: geo.x0, y: geo.y0, scale: 1 } : { x: geo.x1, y: geo.y1, scale: geo.scale }}
          transition={back ? { duration: 0.28, ease: [0.4, 0, 0.2, 1] } : { type: 'spring', stiffness: 150, damping: 22, mass: 0.9 }}>
          <WheelMotion {...wheel} intro={false} />
        </motion.div>
      ) : null}
    </div>
  );
}
import { roleWord } from './journeyWords.js';
