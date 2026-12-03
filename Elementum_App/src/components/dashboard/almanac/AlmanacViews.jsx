// ===================================================================
// ELEMENTUM · AlmanacViews — Your Almanac, the Today tab (EVT-1)
// ===================================================================
// Rounds 1–3, all ruled (record: ComparativeAnalysis/Handoffs/
// 2026-10-19-event-signature/03_RULINGS.md). Energy first, drawn: every
// card shows one measured thing and the words explain it in a line.
// Tiers (T1 A): free reads the hub, each day's energy and its landing;
// Seeker the full Day and Month; Advisor the Year and the look-ahead.
// Dev build only until the owner rules otherwise (ALMANAC_V1).
// ===================================================================

import React from 'react';
import { useChart } from '../../../store/chartContext.jsx';
import { useUpgrade } from '../UpgradeModal.jsx';
import { JOURNEY_DEFS } from '../../journey/journeyDefs.js';
import { GATES } from '../../../content/positions.js';
import { resolveAlmanac, almanacPushCodes } from './almanacResolve.js';
import { syncPushSchedule } from '../../../infra/push.js';
import { ALMANAC_PUSH } from '../../../liveFlags.js';
import { IS_DEV_TOOLS } from '../../../devtools.js';
import { isoDay, ELEMENTS, KIND, periodOf } from '../../../engine/almanac/index.js';
import { hexOf } from '../../../engine/almanac/heluo.js';
import { STEM_ELEM } from '../../../engine/index.js';
import { yearPlan, resolveYear } from './yearResolve.js';
import AlmanacYearB2 from './AlmanacYearB2.jsx';
import AlmanacDayB1 from './AlmanacDayB1.jsx';
import AlmanacMonthB1 from './AlmanacMonthB1.jsx';
import AlmanacHubB1 from './AlmanacHubB1.jsx';
import './almanac.css';
import { V5_LIVE } from '../../../liveFlags.js';
import { LeafReader, ContinueCard } from '../../journey/V5Reader.jsx';
import { elementArt } from '../../../styles/backgrounds.js';
import { DP2, SectionArt, sectionArt, stripArt, useArtSrc } from '../../journey/inkArt.jsx';
import { periodKeywords } from '../../../engine/functionMetrics.js';
import { BrushLevel, ThreadBead, BeadCount, Ripples } from '../../shared/InkMarks.jsx';

const isSeeker = (t) => t === 'seeker' || t === 'advisor';
const DOMI = { Wealth: 'dom-wealth', Health: 'dom-health', Career: 'dom-career', Love: 'dom-love', Family: 'dom-family', Social: 'dom-social', Mind: 'dom-mind', Growth: 'dom-growth' };
const FNI = { Body: 'fn-body', Mind: 'fn-mind', Expression: 'fn-expression', Action: 'fn-action', Order: 'fn-order' };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WDL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const atNoon = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const fmt = (iso) => { const t = atNoon(iso); return `${t.getDate()} ${MON[t.getMonth()]}`; };

// the eight signs (G8 A), in the sprite's line weight
const SIGN = {
  clash: <path d="M13 3 6.5 13H12l-1 8 6.5-10H12l1-8Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />,
  bind: <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M9.6 14.4l4.8-4.8" /><path d="M8.2 11.1l-1.9 1.9a3 3 0 0 0 4.24 4.24l1.9-1.9" /><path d="M15.8 12.9l1.9-1.9a3 3 0 0 0-4.24-4.24l-1.9 1.9" /></g>,
  punish: <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><rect x="4.5" y="4.5" width="15" height="15" rx="2" /><path d="M9 9l6 6M15 9l-6 6" /></g>,
  harm: <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M3.5 12h6M14.5 12h6" /><path d="M10.5 8.5l3 7" /></g>,
  frame: <path d="M12 4.5 20 19H4L12 4.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />,
  repeat: <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12a7 7 0 1 1-2.1-5" /><path d="M17.5 3.5v3.8h-3.8" /></g>,
  star: <path d="M12 3.5 13.9 10.1 20.5 12 13.9 13.9 12 20.5 10.1 13.9 3.5 12 10.1 10.1Z" fill="currentColor" />,
  void: DP2 ? <path d="M17.6 6.8A7.5 7.5 0 1 0 19.4 11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /> : <circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeDasharray="2.6 2.6" />,
};
const signOf = (kind) => (kind in KIND ? kind : kind === 'star' ? 'star' : kind === 'void' ? 'void' : kind === 'return' || kind === 'turned' || kind === 'mark' ? 'repeat' : null);
const signColor = (k) => (k === 'star' ? '#b8962e' : k === 'void' ? 'var(--inkl)' : k in KIND ? (KIND[k][2] > 0 ? 'var(--grow)' : 'var(--rel)') : 'var(--inkl)');
function Sign({ kind, size = 14 }) { const k = signOf(kind); if (!k) return null; return <svg viewBox="0 0 24 24" width={size} height={size} style={{ color: signColor(k) }} aria-hidden="true">{SIGN[k]}</svg>; }

const Use = ({ id, style }) => <svg viewBox="0 0 24 24" style={style} aria-hidden="true"><use href={`#jny-${id}`} /></svg>;
const Sprite = () => <span style={{ display: 'none' }} dangerouslySetInnerHTML={{ __html: `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${JOURNEY_DEFS}</defs></svg>` }} />;

/** A unit's text, with the dev tag while it is a draft (B3). */
function T({ u, className = 'al-t' }) {
  if (!u?.text) return null;
  return <p className={className}>{u.text}{u.draft ? <span className="al-draft">draft</span> : null}</p>;
}
function Dot({ el, size = 48, sign }) {
  // Beta 1 (owner AL1, 2026-12-01): the Almanac shows each energy as its ink dot sign, the same sign as Your reading
  if (DP2) return (
    <span className="al-dot al-inkdot" style={{ width: size, height: size, backgroundImage: `url('/concept-arts/dots/dotf-${el.toLowerCase()}.png')` }}>
      <Use id={`el-${el.toLowerCase()}`} />
      {sign !== undefined && sign !== 0 ? <span className="al-badge" style={{ color: sign > 0 ? 'var(--grow)' : 'var(--rel)' }}><Use id={sign > 0 ? 'ar-up' : 'ar-down'} /></span> : null}
    </span>
  );
  return (
    <span className="al-dot" style={{ width: size, height: size, background: `radial-gradient(circle at 40% 35%, var(--w${el}) 0 55%, color-mix(in srgb, var(--${el}) 20%, transparent) 100%)`, color: `var(--${el})` }}>
      <Use id={`el-${el.toLowerCase()}`} />
      {sign !== undefined && sign !== 0 ? <span className="al-badge" style={{ color: sign > 0 ? 'var(--grow)' : 'var(--rel)' }}><Use id={sign > 0 ? 'ar-up' : 'ar-down'} /></span> : null}
    </span>
  );
}
function Loud({ n }) { if (DP2) return <span className="al-ripple" role="img" aria-label={`Loudness ${n} of 5`}><Ripples n={n} /></span>; return <span className="al-loud" aria-label={`Loudness ${n} of 5`}>{[1, 2, 3, 4, 5].map((i) => <i key={i} className={i <= n ? 'on' : ''} style={{ height: 4 + i * 2.4 }} />)}</span>; }
function Meter({ lift }) {
  if (DP2) return (
    <div className="al-lift" role="img" aria-label={lift.word}>
      <ThreadBead at={lift.step + 1} max={5} tone="ink" wash />
      <div className="al-meterl"><span>weighs</span><b>{lift.word}</b><span>lifts</span></div>
    </div>
  );
  const cols = ['#9e5540', '#c08a6f', '#cdbe9e', '#8fa982', '#587a4d']; const s = lift.step;
  return (
    <>
      <div className="al-meter" role="img" aria-label={lift.word}>{cols.map((c, i) => <i key={i} className={i === s ? 'on' : ''} style={{ background: (s >= 2 ? i >= 2 && i <= s : i >= s && i <= 2) ? c : undefined }} />)}</div>
      <div className="al-meterl"><span>↓ weighs</span><b>{lift.word}</b><span>lifts ↑</span></div>
    </>
  );
}
const MixBar = ({ mix }) => <div className="al-mix">{ELEMENTS.filter((e) => mix[e] > 0).map((e) => <i key={e} style={{ width: `${mix[e] * 100}%`, background: `var(--${e})` }} />)}</div>;
function ChartToday({ c, what }) {
  // Beta 1 (owner AL1: ink dot signs, no column charts): the five signs sized by their share, a plus where the period adds
  if (DP2) {
    const max = Math.max(1, ...ELEMENTS.map((e) => c.presence[e] ?? 0));
    return (
      <>
        <div className="al-five">{ELEMENTS.map((e) => { const n = c.presence[e] ?? 0; const add = c.add[e] || 0; const s = c.sign[e] || 0; return (
          <div className="al-fivecell" key={e}>
            <span className="al-fivedot"><Dot el={e} size={Math.round(24 + 30 * (n / max))} />{add ? <b style={{ color: `var(--${e})` }}>+</b> : null}</span>
            <small>{n}%</small>
            {s ? <span style={{ color: s > 0 ? 'var(--grow)' : 'var(--rel)' }}><Use id={s > 0 ? 'ar-up' : 'ar-down'} style={{ width: 10, height: 10 }} /></span> : <span style={{ height: 10 }} />}
          </div>); })}</div>
        <p className="al-t" style={{ fontSize: 12.5, color: 'var(--inkl)' }}>Your five energies by size. A plus marks what {what} adds. The arrows show the ones you grow and the ones you release.</p>
      </>
    );
  }
  return (
    <>
      <div className="al-pills">{ELEMENTS.map((e) => { const n = c.presence[e] ?? 0; const add = c.add[e] || 0; const s = c.sign[e] || 0; return (
        <div className="al-pill" key={e}>
          <span style={{ color: `var(--${e})` }}><Use id={`el-${e.toLowerCase()}`} style={{ width: 14, height: 14 }} /></span>
          <div className="al-col"><i style={{ bottom: 0, height: `${n}%`, background: `color-mix(in srgb, var(--${e}) 55%, transparent)` }} />{add ? <em style={{ bottom: `${n}%`, height: `${add}%`, backgroundColor: `var(--${e})` }} /> : null}</div>
          <small>{n}%{add ? <b style={{ color: `var(--${e})` }}> +</b> : null}</small>
          {s ? <span style={{ color: s > 0 ? 'var(--grow)' : 'var(--rel)' }}><Use id={s > 0 ? 'ar-up' : 'ar-down'} style={{ width: 10, height: 10 }} /></span> : <span style={{ height: 10 }} />}
        </div>); })}</div>
      <p className="al-t" style={{ fontSize: 12.5, color: 'var(--inkl)' }}>Your five energies, with what {what} adds hatched on top. The arrows: the ones you grow and the ones you release.</p>
    </>
  );
}
// Beta 1 (owner AL1, AL2 A): where the period lands, drawn with the ink dot signs. The gates it touches stay lit.
function LandMap({ gel, bonds, gates, live, age, who }) {
  const gx = { year: 12.5, month: 37.5, day: 62.5, hour: 87.5 };
  return (
    <div className="al-land" role="img" aria-label={`Where ${who} lands on your four gates`}>
      <div className="al-landtop"><Dot el={gel} size={40} /><small>{who}</small></div>
      <div className="al-landlines">
        <svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true">{bonds.map((b, i) => <line key={i} x1="50" y1="0" x2={gx[b.gate]} y2="44" stroke={signColor(b.kind)} strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />)}</svg>
        {bonds.map((b, i) => <span key={i} className={`al-landsign${KIND[b.kind]?.[2] > 0 ? ' soft' : ''}`} style={{ left: `${(50 + gx[b.gate]) / 2}%` }}><Sign kind={b.kind} size={14} /></span>)}
      </div>
      <div className="al-landrow">{['year', 'month', 'day', 'hour'].map((g) => { const seat = gates[g]; if (!seat) return <span key={g} className="al-landgate none"><small>hour unknown</small></span>; const hit = bonds.some((b) => b.gate === g); return (
        <span key={g} className={`al-landgate${hit ? ' hit' : ''}`}><Dot el={seat.el} size={34} /><small>{GATES[g]}</small>{g === live && age != null ? <em>you · {age}</em> : null}</span>); })}</div>
    </div>
  );
}
function GateMap({ gel, bonds, gates, live, age, who }) {
  const gx = { year: 44, month: 124, day: 204, hour: 284 }; const ty = 26, gy = 112;
  return (
    <svg viewBox="0 0 320 160" width="100%" role="img" aria-label={`Where ${who} lands on your four gates`}>
      {bonds.map((b, i) => { const k = b.kind; const c = signColor(k); const mx = (160 + gx[b.gate]) / 2, my = (ty + 16 + gy - 18) / 2; return (
        <g key={i}>
          <line x1="160" y1={ty + 16} x2={gx[b.gate]} y2={gy - 18} stroke={c} strokeWidth={k === 'clash' || k === 'punish' ? 2.4 : 1.6} strokeDasharray={k === 'harm' ? '4 4' : k === 'frame' || k === 'repeat' ? '1 4' : undefined} strokeLinecap="round" />
          <circle cx={mx} cy={my} r="10" fill="#fbf6ea" stroke={c} strokeWidth="1" />
          <g transform={`translate(${mx - 7} ${my - 7}) scale(.583)`} style={{ color: c }}>{SIGN[k]}</g>
        </g>); })}
      <circle cx="160" cy={ty} r="17" fill={`var(--w${gel})`} stroke={`var(--${gel})`} strokeWidth="1.6" />
      <g transform={`translate(151 ${ty - 9}) scale(.75)`} style={{ color: `var(--${gel})` }}><use href={`#jny-el-${gel.toLowerCase()}`} width="24" height="24" /></g>
      <text x="184" y={ty + 4} fontSize="9.5" fill="#2B2722" letterSpacing="1">{who.toUpperCase()}</text>
      {['year', 'month', 'day', 'hour'].map((g) => { const seat = gates[g]; const x = gx[g]; if (!seat) return <text key={g} x={x} y={gy + 4} textAnchor="middle" fontSize="9" fill="#857D72">hour unknown</text>; const hit = bonds.some((b) => b.gate === g); return (
        <g key={g}>
          <circle cx={x} cy={gy} r="17" fill={`var(--w${seat.el})`} stroke={hit ? `var(--${seat.el})` : '#cdbe9e'} strokeWidth={hit ? 1.6 : 1} />
          <g transform={`translate(${x - 9} ${gy - 9}) scale(.75)`} style={{ color: `var(--${seat.el})` }}><use href={`#jny-el-${seat.el.toLowerCase()}`} width="24" height="24" /></g>
          <text x={x} y={gy + 30} textAnchor="middle" fontSize="9.5" fill={hit ? '#2B2722' : '#857D72'} letterSpacing="1">{GATES[g].toUpperCase()}</text>
          {g === live && age != null ? <text x={x + 20} y={gy - 14} fontSize="8.5" fill="#6b5339">you · {age}</text> : null}
        </g>); })}
    </svg>
  );
}
function Ring({ lvl, dir }) {
  const c = dir === 'open' ? '#587a4d' : dir === 'tested' ? '#9e5540' : '#927750';
  return (
    <svg viewBox="0 0 44 44">{[0, 1, 2].map((i) => { const a0 = -90 + i * 120 + 6, a1 = a0 + 108; const p = (a) => [22 + 19 * Math.cos((a * Math.PI) / 180), 22 + 19 * Math.sin((a * Math.PI) / 180)]; const [x0, y0] = p(a0); const [x1, y1] = p(a1);
      return <path key={i} d={`M${x0} ${y0} A19 19 0 0 1 ${x1} ${y1}`} fill="none" stroke={i < lvl ? c : '#e3d8c2'} strokeWidth="3" strokeLinecap="round" />; })}</svg>
  );
}
const CUE = { quiet: 'Quiet', open: 'Open', tested: 'Tested', mixed: 'Mixed' };
function Domains({ rows, hor, bare = false }) {
  // elementum.life never shows an unwritten line; the dev site shows it tagged
  const written = (r) => IS_DEV_TOOLS || (r.line ? !r.line.draft : !!(r.fav && !r.fav.draft));
  // a row held back by rule (r.held: an even energy shows no god pair, ALM-3 A) is not a line waiting to be written
  const lit = rows.filter((r) => r.lvl >= 2 && !r.held && written(r)).sort((a, b) => b.lvl - a.lvl);
  // MET (owner 2026-12-02): the eight areas as bars, the way the energy pages measure. Three steps of weight,
  // coloured by direction. AL2 A: what the period favours as two facing columns under a grow and a release sign.
  if (DP2) {
    const pairs = lit.filter((r) => !r.line && r.fav && !r.fav.draft); const lines = lit.filter((r) => r.line);
    return (
      <>
        <div className="al-bars" role="list">{rows.map((r) => (
          <div className={`al-bar d-${r.dir}`} key={r.domain} role="listitem" aria-label={`${r.domain}: ${CUE[r.dir]}, weight ${r.lvl} of 3`}>
            <Use id={DOMI[r.domain]} /><b>{r.domain}</b>
            <BrushLevel level={r.lvl} max={3} tone={r.dir} ticks={false} />
            <em>{CUE[r.dir]}</em>
          </div>))}</div>
        {!bare && pairs.length ? <div className="al-face">
          <div className="al-l"><span>What the {hor} favours</span></div>
          <div className="al-facehead"><span className="g"><Use id="ar-up" />Lean into</span><i /><span className="r"><Use id="ar-down" />Ease off</span></div>
          {pairs.map((r) => <div className="al-facerow" key={r.domain}><span className="lean">{r.fav.lean}</span><i><Use id={DOMI[r.domain]} /></i><span className="not">{r.fav.over}</span></div>)}
        </div> : null}
        {!bare && lines.length ? <div style={{ borderTop: '1px solid var(--hair)', paddingTop: 6 }}>
          {pairs.length ? null : <div className="al-l"><span>What the {hor} favours</span></div>}
          {lines.map((r) => <div className="al-fav" key={r.domain}><Use id={DOMI[r.domain]} /><T u={r.line} /></div>)}
        </div> : null}
      </>
    );
  }
  return (
    <>
      <div className="al-doms">{rows.map((r) => (
        <div className="al-dom" key={r.domain}><div className="al-ring"><Ring lvl={r.lvl} dir={r.dir} /><Use id={DOMI[r.domain]} style={{ position: 'absolute', left: 12, top: 12, width: 20, height: 20, color: r.lvl ? 'var(--ink)' : 'var(--inkl)' }} /></div><b>{r.domain}</b><span>{CUE[r.dir]}</span></div>
      ))}</div>
      {lit.length ? <div style={{ borderTop: '1px solid var(--hair)', paddingTop: 6 }}>
        <div className="al-l"><span>What the {hor} favours</span></div>
        {lit.map((r) => (
          <div className="al-fav" key={r.domain}><Use id={DOMI[r.domain]} />
            {r.line ? <T u={r.line} /> : r.fav && !r.fav.draft ? <div className="p"><span className="lean">{r.fav.lean}</span><span className="over">over</span><span className="not">{r.fav.over}</span></div>
              : <div className="p"><span className="lean" style={{ color: 'var(--inkl)' }}>{r.domain} · {CUE[r.dir].toLowerCase()}</span><span className="al-draft">pair to write</span></div>}
          </div>))}
      </div> : null}
    </>
  );
}
function Ribbon({ items, now, bare, onPick, note }) {
  // Beta 1 (owner AL1, 2026-12-01): no column chart. Each day, or month, shows the ink dot sign of its energy.
  if (DP2) {
    const cols = items.length <= 7 ? items.length : items.length === 12 ? 6 : 7;
    return (
      <>
        <div className="al-signs" style={{ gridTemplateColumns: `repeat(${cols},1fr)` }}>{items.map((it) => { const Tag = onPick ? 'button' : 'div'; return (
          <Tag key={it.date} type={onPick ? 'button' : undefined} className={`al-sc${it.date === now || it.now ? ' now' : ''}`} onClick={onPick ? () => onPick(it.date) : undefined} aria-label={onPick ? `Open ${fmt(it.date)}` : undefined}>
            <small>{it.lab}</small>
            <Dot el={it.el} size={items.length <= 7 ? 34 : 26} />
            <span className="sg">{it.loud >= (bare ? 4 : 2) ? <Sign kind={it.sign} size={10} /> : null}</span>
          </Tag>); })}</div>
        <p className="al-t" style={{ fontSize: 12, color: 'var(--inkl)' }}>Each sign is the energy of that {items.length === 12 ? 'month' : 'day'}.{onPick ? ' Tap one to open it.' : ''}</p>
      </>
    );
  }
  return (
    <>
      <div className="al-ribbon" style={{ gridTemplateColumns: `repeat(${items.length},1fr)` }}>{items.map((it) => { const h = Math.abs(it.lift) * 50; const up = it.lift >= 0; const Tag = onPick ? 'button' : 'div'; return (
        <Tag key={it.date} type={onPick ? 'button' : undefined} className={`al-rc${it.date === now || it.now ? ' now' : ''}`} onClick={onPick ? () => onPick(it.date) : undefined} aria-label={onPick ? `Open ${fmt(it.date)}` : undefined}>
          <span className="sg">{it.loud >= (bare ? 4 : 2) ? <Sign kind={it.sign} size={11} /> : null}</span>
          <span className="bx"><i style={{ ...(up ? { bottom: '50%', height: `${h}%` } : { top: '50%', height: `${h}%` }), background: `var(--${it.el})`, opacity: up ? 1 : 0.7 }} /></span>
          {bare ? null : <span className="mk" style={{ color: `var(--${it.el})` }}><Use id={`el-${it.el.toLowerCase()}`} /></span>}
          <small>{it.lab}{it.asks ? '●' : ''}</small>
        </Tag>); })}</div>
      {note ? <p className="al-t" style={{ fontSize: 12, color: 'var(--inkl)' }}>{note}</p> : null}
    </>
  );
}
function Lock({ tier, what }) {
  const { openUpgrade } = useUpgrade();
  return <div className="al-card al-lock"><p className="al-t">{what}</p><button type="button" onClick={() => openUpgrade?.(tier)}>Open with {tier}</button></div>;
}
function Back({ label, onBack }) { return <button type="button" className="al-back" onClick={onBack}><Use id="ico-chev-l" /> {label}</button>; }

function useModel(kind, date) {
  const { chart, birthData } = useChart();
  return React.useMemo(() => {
    if (!chart) return null;
    const bd = birthData?.year ? `${birthData.year}-${String(birthData.month).padStart(2, '0')}-${String(birthData.day).padStart(2, '0')}` : null;
    try { return resolveAlmanac(chart, { kind, date, hourUnknown: !!birthData?.hourUnknown, birthDate: bd }); } catch (err) { console.warn('[almanac]', err); return null; }
  }, [chart, birthData, kind, date]);
}

// V5 (DES_15 R2/R7): the page's cards read one at a time; the back row and the
// hero stay above them. Layout only.
const Leaves = ({ id, title, children }) => (V5_LIVE
  ? <LeafReader id={id} title={title} track={false} units=".al-card" minChars={DP2 ? 200 : 900} Use={Use}>{children}</LeafReader>
  : children);

// ── the energy card, shared by the three pages ──────────────────────
function EnergyCard({ m, who, strip = false }) {
  const e = m.energy;
  const { chart } = useChart();
  // Beta 1 (owner AL1 and the subject rule): the day's and the month's energy card shows the reader's Day Master meeting that energy
  const art = DP2 && strip && chart?.dayMaster?.stem ? stripArt(chart.dayMaster.stem, e.el.toLowerCase()) : null;
  return (
    <div className="al-card">
      <div className="al-l"><span>What {who} carries</span><Loud n={m.loud} /></div>
      <div className="al-row"><Dot el={e.el} size={48} sign={e.sign} /><div className="al-fx"><b>{e.el}{e.ground === 'matches' ? `, over ${e.gel}` : ''}</b><span><Use id={FNI[e.fn]} /> {e.fn} · {e.sign > 0 ? 'you grow it' : e.sign < 0 ? 'you release it' : 'you hold it even'}</span></div></div>
      {e.ground !== 'matches' ? <div className="al-row" style={{ paddingLeft: 8 }}><Dot el={e.gel} size={34} sign={e.signGround} /><div className="al-fx"><b style={{ fontSize: 15 }}>{e.gel} underneath</b><span><Use id={FNI[e.fnGround]} /> {e.fnGround}</span></div></div> : null}
      <MixBar mix={m.mix} />
      <Meter lift={m.lift} />
      {art ? <div className="al-natrow"><div className="al-nattext"><T u={m.line} /><T u={m.ground} /></div><SectionArt src={art} shape="strip" /></div> : <><T u={m.line} /><T u={m.ground} /></>}
      {m.rule?.text ? <div className={`al-use${DP2 ? ' al-advice' : ''}`}><div className="al-l"><span>{DP2 ? <><svg className="al-brush" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 2.5l4 4-9.2 9.2-4-4z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8.3 11.7l4 4c-.6 2.4-2.6 4.6-6.3 5.6-1.6.4-3 .2-3.6-.2 1.6-.7 2.2-2 2.6-3.6.5-2.3 1.4-4.5 3.3-5.8z" fill="currentColor" /></svg>Advice</> : 'Use it'}</span></div><T u={m.rule} className="al-t al-use-t" /></div> : null}
    </div>
  );
}
function LandingCard({ m, who }) {
  const L = m.landing;
  return (
    <div className="al-card">
      <div className="al-l"><span>Where it lands</span><span className="r">{m.rarity}</span></div>
      {DP2 ? <LandMap gel={m.energy.gel} bonds={m.bonds} gates={m.gates} live={m.live} age={m.age} who={who} /> : <GateMap gel={m.energy.gel} bonds={m.bonds} gates={m.gates} live={m.live} age={m.age} who={who} />}
      {m.isVoid ? <div className="al-row" style={{ gap: 8 }}><Sign kind="void" size={18} /><span className="al-t" style={{ fontSize: 13 }}>A Void day: what starts today arrives late or light.</span></div> : null}
      {L.clause ? <p className="al-t">{L.clause}</p> : null}
      <T u={L.body} />
      <T u={L.echo} />
    </div>
  );
}
// the twelve animals of the year's branch (the year's own sign, never the reader's identity: BIZ_07 pillar 1)
const YEAR_ANIMAL = { 子: 'Rat', 丑: 'Ox', 寅: 'Tiger', 卯: 'Rabbit', 辰: 'Dragon', 巳: 'Snake', 午: 'Horse', 未: 'Goat', 申: 'Monkey', 酉: 'Rooster', 戌: 'Dog', 亥: 'Pig' };
// the year's painting: its animal in its element's season when that one is painted, the element's season until then
function YearArt({ el, animal }) {
  const a = useArtSrc(animal ? sectionArt('yearsign', `${el}_${animal}`) : null, sectionArt('year', el));
  return <SectionArt src={a.src} shape="band" />;
}
// MET (owner 2026-12-02): the two or three words a period means to this reader, the same words as their energy bars
function Words({ m }) {
  const { chart } = useChart();
  const dm = chart?.dayMaster?.stem; if (!DP2 || !dm || !m?.stem || !m?.branch) return null;
  const words = periodKeywords(dm, m.stem, m.branch); if (!words.length) return null;
  return <div className="al-words" aria-label={`What this ${m.kind} means to you: ${words.join(', ')}`}>{words.map((w) => <span key={w}>{w}</span>)}</div>;
}
function Hero({ el, sign, eyebrow, head, art = null, m = null }) {
  // Beta 1 (owner 2026-12-01): a painting opens its card, it never floats between cards
  if (art) return (
    <div className="al-hero dp-open">{art}<div className="al-herorow"><Dot el={el} size={64} sign={sign} /><div style={{ minWidth: 0 }}><div className="e">{eyebrow}</div><h1>{head.text}{head.draft ? <span className="al-draft">draft</span> : null}</h1><Words m={m} /></div></div></div>
  );
  return (
    <div className="al-hero"><Dot el={el} size={64} sign={sign} /><div style={{ minWidth: 0 }}><div className="e">{eyebrow}</div><h1>{head.text}{head.draft ? <span className="al-draft">draft</span> : null}</h1><Words m={m} /></div></div>
  );
}

// ── the Day ─────────────────────────────────────────────────────────
// ── the Almanac, laid out by the owner's rules of 2026-12-02 (UX-R1 to UX-R5, dev only) ─────────────
// R1 the reading about the person first, nothing that explains the system · R2 at most two data marks in view ·
// R3 one page, one job, and a reason to go on · R5 the technical reading is not thrown away: the general part is a
// door to the Codex, the part read from this chart is the Advisor layer, locked with a line for the other tiers.
const WHO = { day: 'today', month: 'this month', year: 'this year' };
const CODEX_NOTE = { clashescombos: 'Clashes and combinations', voidbranch: 'Void days', fiveelements: 'The five elements', luckcycles: 'Decades and years' };
function Advice({ m }) {
  if (!m.rule?.text) return null;
  return (
    <div className="al-use al-advice"><div className="al-l"><span><svg className="al-brush" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 2.5l4 4-9.2 9.2-4-4z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8.3 11.7l4 4c-.6 2.4-2.6 4.6-6.3 5.6-1.6.4-3 .2-3.6-.2 1.6-.7 2.2-2 2.6-3.6.5-2.3 1.4-4.5 3.3-5.8z" fill="currentColor" /></svg>Advice</span></div><T u={m.rule} className="al-t al-use-t" /></div>
  );
}
// the two parts of life a time touches most, each with one stroke. The rest are named in a line, never drawn.
function TopAreas({ rows, hor, bare = false }) {
  const lit = rows.filter((r) => r.lvl >= 1 && !r.held).sort((a, b) => b.lvl - a.lvl);
  const top = lit.slice(0, 2); const rest = lit.slice(2); const quiet = rows.filter((r) => r.lvl < 1);
  if (!top.length) return <p className="al-also">All eight parts of your life are quiet {WHO[hor]}.</p>;
  return (
    <>
      <div className="al-top2">{top.map((r) => (
        <div className={`al-area d-${r.dir}`} key={r.domain} role="group" aria-label={`${r.domain}: ${CUE[r.dir]}, weight ${r.lvl} of 3`}>
          <div className="al-areahead"><Use id={DOMI[r.domain]} /><b>{r.domain}</b><em>{CUE[r.dir]}</em></div>
          <BrushLevel level={r.lvl} max={3} tone={r.dir} ticks={false} />
          {bare ? null : r.line ? <T u={r.line} /> : r.fav && !r.fav.draft ? <p className="al-t al-favline"><b>{r.fav.lean}</b> over {r.fav.over}</p> : null}
        </div>))}</div>
      {rest.length || quiet.length ? <p className="al-also">{rest.length ? `Also touched: ${rest.map((r) => r.domain).join(', ')}. ` : ''}{quiet.length ? `Quiet: ${quiet.map((r) => r.domain).join(', ')}.` : ''}</p> : null}
    </>
  );
}
// the two doors behind a reading: how it was read from this chart (Advisor), and the terms (the Codex)
function Behind({ hor, tier, open, onToggle, onOpenCodex, codexKey = 'fiveelements' }) {
  const { openUpgrade } = useUpgrade(); const adv = tier === 'advisor';
  return (
    <div className="al-card al-behind">
      <div className="al-l"><span>Behind this reading</span></div>
      <button type="button" className="al-door" aria-expanded={adv ? open : undefined} onClick={() => (adv ? onToggle() : openUpgrade?.('Advisor'))}>
        <span className="al-doorseal" aria-hidden="true">解</span>
        <span className="al-doortxt"><b>How {WHO[hor]} was read from your chart</b><small>The gates it touches, the energy under it and what it adds to your five energies{adv ? '' : '. With Advisor'}</small></span>
        <span className={`al-doorgo${adv && open ? ' open' : ''}`} aria-hidden="true"><Use id={adv ? 'ico-chev-r' : 'ico-lock'} /></span>
      </button>
      {onOpenCodex ? (
        <button type="button" className="al-door" onClick={() => onOpenCodex(codexKey)}>
          <span className="al-doorseal" aria-hidden="true">典</span>
          <span className="al-doortxt"><b>The terms, in the Codex</b><small>{CODEX_NOTE[codexKey] || 'How a chart is read'}</small></span>
          <span className="al-doorgo" aria-hidden="true"><Use id="ico-arrow-r" /></span>
        </button>
      ) : null}
    </div>
  );
}
// the Advisor layer: the technical reading of this period from this chart, kept whole
function Workings({ m, who, what, season = false }) {
  const e = m.energy; const L = m.landing;
  return (
    <>
      <div className="al-card al-work"><div className="al-l"><span>The energy {who} carries</span><Loud n={m.loud} /></div>
        <div className="al-row"><Dot el={e.el} size={44} sign={e.sign} /><div className="al-fx"><b>{e.el}{e.ground === 'matches' ? `, over ${e.gel}` : ''}</b><span><Use id={FNI[e.fn]} /> {e.fn} · {e.sign > 0 ? 'you grow it' : e.sign < 0 ? 'you release it' : 'you hold it even'}</span></div></div>
        {e.ground !== 'matches' ? <div className="al-row" style={{ paddingLeft: 8 }}><Dot el={e.gel} size={32} sign={e.signGround} /><div className="al-fx"><b style={{ fontSize: 15 }}>{e.gel} underneath</b><span><Use id={FNI[e.fnGround]} /> {e.fnGround}</span></div></div> : null}
        <T u={m.line} /><T u={m.ground} /></div>
      <div className="al-card al-work"><div className="al-l"><span>Where it lands</span><span className="r">{m.rarity}</span></div>
        <LandMap gel={e.gel} bonds={m.bonds} gates={m.gates} live={m.live} age={m.age} who={who} />
        {L.clause ? <p className="al-t">{L.clause}</p> : null}</div>
      <div className="al-card al-work"><div className="al-l"><span>Your five energies {what}</span></div><ChartToday c={m.chartToday} what={what} /></div>
      {season && m.season ? <div className="al-card al-work"><div className="al-l"><span>What your birth season asks for</span></div>
        <div className="al-slots">{m.season.map((x) => <span key={x.stem} className={`al-slot wash s-${x.state}`} style={{ color: `var(--${x.el})`, background: x.state === 'met' ? `var(--w${x.el})` : x.state === 'trace' ? `linear-gradient(to top, var(--w${x.el}) 25%, transparent 25%)` : undefined }}><Use id={`el-${x.el.toLowerCase()}`} /></span>)}
          <span className="al-t" style={{ fontSize: 13 }}>{m.season.map((x) => x.el).join(' and ')}. {m.season.some((x) => x.state === 'met') ? 'This month brings it.' : m.season.some((x) => x.state === 'trace') ? 'This month holds a trace.' : 'This month brings none.'}</span></div></div> : null}
    </>
  );
}
function DayFlow({ m, date, setDate, tier, onOpenCodex }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor'; const L = m.landing; const [work, setWork] = React.useState(false);
  const codexKey = m.isVoid ? 'voidbranch' : m.bonds.length ? 'clashescombos' : 'fiveelements';
  return (
    <Leaves id="almanac-day" title="Today">
      <div className="al-card al-glance">
        <Meter lift={m.lift} />
        <T u={L.body} /><T u={L.echo} />
        {m.isVoid ? <div className="al-row" style={{ gap: 8 }}><Sign kind="void" size={18} /><span className="al-t" style={{ fontSize: 13 }}>A Void day: what starts today arrives late or light.</span></div> : null}
        <Advice m={m} />
      </div>
      {seeker ? <>
        <div className="al-card"><div className="al-l"><span>Where today lands in your life</span></div><TopAreas rows={m.domains} hor="day" /></div>
        <div className="al-card"><div className="al-l"><span>This week</span></div><Ribbon items={m.week} now={date} onPick={setDate} note="Tap a day to open it." /></div>
      </> : <Lock tier="Seeker" what="The two parts of your life today touches most, and your week, open with Seeker." />}
      {adv ? <div className="al-card"><div className="al-l"><span>Days to plan around</span><span className="r">the next five weeks</span></div>
        <div className="al-list">{m.ahead.map((a) => <button type="button" key={a.date} className="al-li" onClick={() => setDate(a.date)}><span className="d">{fmt(a.date)}</span><Dot el={a.el} size={22} /><span>{a.head.text}</span></button>)}</div></div>
        : seeker ? <Lock tier="Advisor" what="The days to plan around in the next five weeks open with Advisor." /> : null}
      <Behind hor="day" tier={tier} open={work} onToggle={() => setWork((v) => !v)} onOpenCodex={onOpenCodex} codexKey={codexKey} />
      {adv && work ? <Workings m={m} who="today" what="today" /> : null}
    </Leaves>
  );
}
function MonthFlow({ m, tier, onOpenCodex }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor'; const L = m.landing; const [work, setWork] = React.useState(false);
  return (
    <Leaves id="almanac-month" title="This month">
      <div className="al-card al-glance">
        <Meter lift={m.lift} />
        {seeker ? <><T u={L.body} /><T u={L.echo} /></> : null}
        <Advice m={m} />
      </div>
      {seeker ? <div className="al-card"><div className="al-l"><span>Where this month lands in your life</span></div><TopAreas rows={m.domains} hor="month" /></div>
        : <Lock tier="Seeker" what="What this month brings you, and the two parts of your life it touches most, open with Seeker." />}
      <Behind hor="month" tier={tier} open={work} onToggle={() => setWork((v) => !v)} onOpenCodex={onOpenCodex} codexKey={m.bonds.length ? 'clashescombos' : 'fiveelements'} />
      {adv && work ? <Workings m={m} who="the month" what="this month" season /> : null}
    </Leaves>
  );
}
// AD (owner 2026-12-03, dev only): the Day page as a catalogue of two tiles, each opening a page of reading
// (AlmanacDayB1.jsx). It takes the Almanac's own pieces as a kit, so nothing is drawn twice.
const DAY_KIT = { Use, Sprite, T, Dot, Sign, Meter, Ribbon, Lock, Back, useModel, Hero, Advice, TopAreas, Behind, Workings, fmt, atNoon, isSeeker, WDL };
export function AlmanacDay(props) { return DP2 ? <AlmanacDayB1 {...props} kit={DAY_KIT} /> : <AlmanacDayOld {...props} />; }
function AlmanacDayOld({ onBack, onOpenCodex }) {
  const { tier } = useChart(); const [date, setDate] = React.useState(() => isoDay(new Date()));
  const m = useModel('day', date); if (!m) return <main className="al"><Back label="Almanac · Day" onBack={onBack} /></main>;
  const t = atNoon(date); const seeker = isSeeker(tier); const adv = tier === 'advisor';
  return (
    <main className="al"><Sprite />
      <Back label="Almanac · Day" onBack={onBack} />
      <Hero el={m.energy.el} sign={m.energy.sign} m={m} eyebrow={`${WDL[t.getDay()]} ${fmt(date)} · ${/^[AEIOU]/.test(m.energy.el) ? 'an' : 'a'} ${m.energy.el} day`} head={m.head} />
      {DP2 ? <DayFlow m={m} date={date} setDate={setDate} tier={tier} onOpenCodex={onOpenCodex} /> : null}
      {DP2 ? null : <Leaves id="almanac-day" title="Today">
      <EnergyCard m={m} who="today" strip />
      <LandingCard m={m} who="today" />
      {seeker ? <>
        <div className="al-card"><div className="al-l"><span>{DP2 ? 'Your day in eight measures' : 'Your domains'}</span><span className="r">{DP2 ? 'longer bar, more weight' : 'ring = weight'}</span></div><Domains rows={m.domains} hor="day" /></div>
        <div className="al-card"><div className="al-l"><span>Your chart today</span></div><ChartToday c={m.chartToday} what="today" /></div>
        <div className="al-card"><div className="al-l"><span>This week</span></div><Ribbon items={m.week} now={date} onPick={setDate} note="Bars: lift or weight. Signs: each day's lead. Tap a day to open it." /></div>
      </> : <Lock tier="Seeker" what="Your eight domains, what the day favours in each, your chart today and the week open with Seeker." />}
      {adv ? <div className="al-card"><div className="al-l"><span>Days to plan around</span><span className="r">the next five weeks</span></div>
        <div className="al-list">{m.ahead.map((a) => <button type="button" key={a.date} className="al-li" onClick={() => setDate(a.date)}><span className="d">{fmt(a.date)}</span>{DP2 ? <Dot el={a.el} size={22} /> : <span style={{ color: `var(--${a.el})` }}><Use id={`el-${a.el.toLowerCase()}`} /></span>}<span>{a.head.text}</span></button>)}</div></div>
        : seeker ? <Lock tier="Advisor" what="The days to plan around in the next five weeks open with Advisor." /> : null}
      </Leaves>}
    </main>
  );
}

// ── the Month ───────────────────────────────────────────────────────
// PR1 (owner 2026-12-03, dev only): the Month page as a catalogue of two tiles, each opening a paper page
// (AlmanacMonthB1.jsx), in the shape of the Day page. It takes the Almanac's own pieces as a kit.
const MONTH_KIT = { Use, Sprite, T, Dot, Meter, Lock, Back, useModel, Hero, Advice, Behind, Workings, fmt, isSeeker, DOMI, CUE };
export function AlmanacMonth(props) { return DP2 ? <AlmanacMonthB1 {...props} kit={MONTH_KIT} /> : <AlmanacMonthOld {...props} />; }
function AlmanacMonthOld({ onBack, onOpenCodex }) {
  const { tier } = useChart(); const m = useModel('month', isoDay(new Date()));
  if (!m) return <main className="al"><Back label="Almanac · Month" onBack={onBack} /></main>;
  const p = m.period;
  return (
    <main className="al"><Sprite />
      <Back label="Almanac · Month" onBack={onBack} />
      <Hero el={m.energy.el} sign={m.energy.sign} m={m} eyebrow={`${fmt(p.start)} to ${fmt(p.end)} · an ${m.energy.el} month`.replace(/an ([^AEIOU])/, 'a $1')} head={m.head} />
      {DP2 ? <MonthFlow m={m} tier={tier} onOpenCodex={onOpenCodex} /> : null}
      {DP2 ? null : <Leaves id="almanac-month" title="This month">
      <EnergyCard m={m} who="the month" strip />
      {isSeeker(tier) ? <>
        <LandingCard m={m} who="this month" />
        {m.season ? <div className="al-card"><div className="al-l"><span>What your birth season asks for</span></div>
          <div className="al-slots">{m.season.map((s) => <span key={s.stem} className={`al-slot${DP2 ? ` wash s-${s.state}` : ''}`} style={{ color: `var(--${s.el})`, borderStyle: DP2 ? undefined : s.state === 'none' ? 'dashed' : 'solid', background: s.state === 'met' ? `var(--w${s.el})` : s.state === 'trace' ? `linear-gradient(to top, var(--w${s.el}) 25%, transparent 25%)` : undefined }}><Use id={`el-${s.el.toLowerCase()}`} /></span>)}
            <span className="al-t" style={{ fontSize: 13 }}>{m.season.map((s) => s.el).join(' and ')}. {m.season.some((s) => s.state === 'met') ? 'This month brings it.' : m.season.some((s) => s.state === 'trace') ? 'This month holds a trace.' : 'This month brings none.'}</span></div></div> : null}
        <div className="al-card"><div className="al-l"><span>{DP2 ? 'Your month in eight measures' : 'Your domains'}</span>{DP2 ? <span className="r">longer bar, more weight</span> : null}</div><Domains rows={m.domains} hor="month" /></div>
        <div className="al-card"><div className="al-l"><span>Your chart this month</span></div><ChartToday c={m.chartToday} what="the month" /></div>
        {/* Beta 1 (owner 2026-12-02): "a calendar view of the month reading is not necessary, we only need an
            overview of the month like the Today's reading". The day by day card stays on elementum.life until release. */}
        {DP2 ? null : <div className="al-card"><div className="al-l"><span>The month, day by day</span><span className="r">{m.marked.length} loud days</span></div><Ribbon items={m.days} now={m.today} bare note="Bars coloured by each day's energy. Signs mark the loud days." />
          <div className="al-list">{m.marked.map((a) => <div key={a.date} className="al-li"><span className="d">{fmt(a.date)}</span><Sign kind={a.sign} size={16} /><span>{a.head.text}</span></div>)}</div></div>}
      </> : <Lock tier="Seeker" what={DP2 ? 'Where the month lands, your domains and the season open with Seeker.' : 'Where the month lands, your domains, the season and every day of the month open with Seeker.'} />}
      </Leaves>}
    </main>
  );
}

// ── the Year ────────────────────────────────────────────────────────
// ── the Year, Beta 1 (dev only): the year reading for three tiers ─────
// The words and the data are the year-reading session's (yearResolve.js, REA_20, handoff 02_FOR_THE_DESIGN_DIRECTOR.md).
// The owner's rulings that bind this layout: one topic, one titled paragraph, never two joined · the classical mark
// shown small and never explained · the 卦象 shown and never described · Free reads the portrait and one teaser,
// Seeker the full year and one teaser, Advisor the two signs · the month ribbon and decade stay with Advisor ·
// no label gives the reader an animal (the animal is the year's). The eight bars and the keywords are MET.
const HEX_LINES = (() => { const out = {}; for (let n = 0; n < 64; n++) { const l = [0, 1, 2, 3, 4, 5].map((i) => (n >> i) & 1); try { out[hexOf(l).number] = l; } catch { /* not a figure */ } } return out; })();
function Hexagram({ lines, mark = null }) {
  if (!lines) return null;
  // drawn top line first; the array runs bottom to top
  return <span className="yr-hex" aria-hidden="true">{[5, 4, 3, 2, 1, 0].map((i) => <i key={i} className={`${lines[i] ? 'yang' : 'yin'}${mark === i + 1 ? ' me' : ''}`}><b /><b /></i>)}</span>;
}
function YearSwitch({ items, which, onPick, onLocked }) {
  return (
    <div className="yr-switch" role="tablist" aria-label="Which year">
      {items.map((it) => (
        <button type="button" role="tab" key={it.which} aria-selected={it.which === which} disabled={it.wait} className={`${it.which === which ? 'on' : ''}${it.locked ? ' locked' : ''}`} onClick={() => (it.locked ? onLocked(it) : onPick(it.which))}>
          <small>{it.which === 'before' ? 'The year before' : it.which === 'after' ? 'The year after' : 'This year'}</small>
          <b>{it.label}</b>
          {it.locked ? <em><Use id="ico-lock" />{it.locked}</em> : it.wait ? <em>from 1 July</em> : null}
        </button>
      ))}
    </div>
  );
}
function AlmanacYearB1({ onBack, onOpenCodex }) {
  const { tier, chart, birthData } = useChart(); const { openUpgrade } = useUpgrade();
  const today = isoDay(new Date());
  const [which, setWhich] = React.useState('now');
  const plan = React.useMemo(() => yearPlan(today, tier), [today, tier]);
  const item = plan.find((x) => x.which === which) || plan.find((x) => x.which === 'now');
  const bd = birthData?.year ? `${birthData.year}-${String(birthData.month).padStart(2, '0')}-${String(birthData.day).padStart(2, '0')}` : null;
  const y = React.useMemo(() => { if (!chart) return null; try { return resolveYear(chart, { date: item.date, birthDate: bd, hourUnknown: !!birthData?.hourUnknown, lived: item.lived }); } catch (err) { console.warn('[year]', err); return null; } }, [chart, item.date, item.lived, bd, birthData]);
  const m = useModel('year', item.date);
  // the three years of the switch, named by the year's own element and animal (never the reader's)
  const tabs = React.useMemo(() => { const yr = Number(periodOf('year', today).start.slice(0, 4)); return [['before', `${yr - 1}-07-01`], ['now', today], ['after', `${yr + 1}-07-01`]].map(([w, d]) => { const p = periodOf('year', d); const inPlan = plan.some((x) => x.which === w); return { which: w, label: `${STEM_ELEM[p.stem]} ${YEAR_ANIMAL[p.branch]}`, locked: inPlan ? null : tier === 'free' ? 'Seeker' : null, wait: !inPlan && tier !== 'free' }; }); }, [today, plan, tier]);
  if (!y || !m) return <AlmanacYearOld onBack={onBack} />;
  const depth = item.depth; const full = depth === 'seeker' || depth === 'advisor'; const adv = depth === 'advisor';
  const S = y.sign; const sec = (x) => <div className="al-card yr-sec" key={x.key || x.id}><h3>{x.title}{x.mark ? <span className="yr-mark">{x.mark}</span> : null}</h3><p className="al-t">{x.text}</p></div>;
  return (
    <main className="al"><Sprite />
      <Back label="Almanac · Year" onBack={onBack} />
      <YearSwitch items={tabs} which={item.which} onPick={setWhich} onLocked={(it) => openUpgrade?.(it.locked)} />
      <div className="al-hero dp-open yr-hero">
        <YearArt el={S.element} animal={S.animal} />
        <div className="al-herorow"><Dot el={S.element} size={56} /><div style={{ minWidth: 0 }}>
          <div className="e">{fmt(S.start)} {S.start.slice(0, 4)} to {fmt(S.end)} {S.end.slice(0, 4)}</div>
          <h1>{y.name}</h1><Words m={m} /></div></div>
        <p className="yr-lunar">{y.lunar}</p>
      </div>
      <Leaves id={`almanac-year-${item.which}`} title={y.name}>
        <div className="al-card yr-sec yr-first">
          {y.mantra ? <p className="yr-mantra"><small>{y.mantraTitle || (item.lived ? 'The line of that year' : 'A line to keep this year')}</small>{y.mantra}</p> : null}
          <Meter lift={m.lift} />
          {y.free[0] ? <><h3>{y.free[0].title}</h3><p className="al-t">{y.free[0].text}</p></> : null}
        </div>
        <div className="al-card"><div className="al-l"><span>{item.lived ? 'Where that year landed in your life' : 'Where the year lands in your life'}</span></div><TopAreas rows={m.domains} hor="year" bare /></div>
        {y.free.slice(1).map(sec)}
        {y.closing ? <div className="al-card yr-close"><p>{y.closing}</p></div> : null}
        {!full && y.teaseSeeker && tier === 'free' ? <div className="al-card al-lock yr-tease"><h3>The rest of your year</h3><p className="al-t">{y.teaseSeeker}</p><button type="button" onClick={() => openUpgrade?.('Seeker')}>Open with Seeker</button></div> : null}
        {!full && tier !== 'free' ? <Lock tier="Advisor" what={`The whole of ${String(y.name).replace(/^The /, 'the ')}, with its turning points and its two signs, opens with Advisor.`} /> : null}
        {full ? y.seeker.map(sec) : null}
        {full && y.turns?.items?.length ? <div className="al-card yr-sec"><h3>{y.turns.title}</h3>
          <div className="yr-turns">{y.turns.items.map((t) => <div key={t.start} className="yr-turn"><span className="d">{fmt(t.start)}<i>to {fmt(t.end)}</i></span><p className="al-t">{t.text}</p></div>)}</div></div> : null}
        {full && !adv && y.teaseAdvisor ? <div className="al-card al-lock yr-tease"><h3>The year’s two signs</h3><p className="al-t">{y.teaseAdvisor}</p><button type="button" onClick={() => openUpgrade?.('Advisor')}>Open with Advisor</button></div> : null}
        {adv && y.world ? <div className="al-card yr-sec yr-sign"><div className="yr-signrow"><Hexagram lines={y.world.lines || HEX_LINES[y.world.number]} /><div><small>{y.world.parts[0]?.title || 'The world’s sign'}</small><b>{y.world.name}<span>{y.world.zh}</span></b></div></div>{y.world.parts[0] ? <p className="al-t">{y.world.parts[0].text}</p> : null}</div> : null}
        {adv && y.world ? y.world.parts.slice(1).map(sec) : null}
        {y.own && !y.own.none ? <div className="al-card yr-sec yr-sign"><div className="yr-signrow"><Hexagram lines={y.own.lines} mark={y.own.line} /><div><small>{y.own.title}</small><b>{y.own.name}<span>{y.own.zh}</span></b></div></div>
          {adv ? <><p className="al-t">{y.own.text}</p><h3>{y.own.lineTitle}</h3><p className="al-t">{y.own.lineText}</p></> : <button type="button" className="yr-signlock" onClick={() => openUpgrade?.('Advisor')}><Use id="ico-lock" />Read your sign with Advisor</button>}</div> : null}
        {adv && y.own?.none ? <div className="al-card yr-sec"><h3>{y.own.title}</h3><p className="al-t">{y.own.text}</p></div> : null}
        {adv && item.which === 'now' ? <div className="al-card"><div className="al-l"><span>The year, month by month</span><span className="r">● brings what your season asks</span></div><Ribbon items={m.months} note="Bars: lift or weight. Signs: each month's lead." /></div> : null}
        {adv && item.which === 'now' && m.decade ? <div className="al-card"><div className="al-l"><span>Your decade · year {m.decade.yearOf} of 10</span></div>
          <BeadCount k={m.decade.yearOf} n={10} />
          <div className="al-list">{m.ahead.map((a) => <div key={a.when} className="al-li"><span className="d">{a.when.length > 4 ? fmt(a.when) : a.when}</span>{a.el ? <Dot el={a.el} size={22} /> : <Use id="dom-love" />}<span>{a.text}</span></div>)}</div></div> : null}
        {onOpenCodex ? <div className="al-card al-behind"><div className="al-l"><span>Behind this reading</span></div>
          <button type="button" className="al-door" onClick={() => onOpenCodex('luckcycles')}><span className="al-doorseal" aria-hidden="true">典</span><span className="al-doortxt"><b>The terms, in the Codex</b><small>Decades and years</small></span><span className="al-doorgo" aria-hidden="true"><Use id="ico-arrow-r" /></span></button></div> : null}
      </Leaves>
    </main>
  );
}
// YC (owner 2026-12-03, dev only): the Year page as a catalogue of three tiles (AlmanacYearB2.jsx). It takes the Almanac's
// pieces as a kit, so the two files do not import each other. A year whose words are not written falls back to the page before.
const YEAR_KIT = { Use, Sprite, Dot, Back, Leaves, Words, Meter, YearArt, Hexagram, YearSwitch, Lock, Ribbon, useModel, Fallback: AlmanacYearB1, YEAR_ANIMAL, HEX_LINES, fmt, DOMI, CUE };
export function AlmanacYear(props) { return DP2 ? <AlmanacYearB2 {...props} kit={YEAR_KIT} /> : <AlmanacYearOld {...props} />; }
function AlmanacYearOld({ onBack }) {
  const { tier } = useChart(); const m = useModel('year', isoDay(new Date()));
  if (!m) return <main className="al"><Back label="Almanac · Year" onBack={onBack} /></main>;
  const p = m.period;
  return (
    <main className="al"><Sprite />
      <Back label="Almanac · Year" onBack={onBack} />
      {/* Beta 1 (owner ENG2 A, 2026-12-02): the year is named by its element and its zodiac animal, and its painting shows both */}
      <Hero el={m.energy.el} sign={m.energy.sign} m={m} eyebrow={`${DP2 && YEAR_ANIMAL[m.branch || p.branch] ? `The ${m.energy.el} ${YEAR_ANIMAL[m.branch || p.branch]} year · ` : ''}${fmt(p.start)} ${p.start.slice(0, 4)} to ${fmt(p.end)} ${p.end.slice(0, 4)}`} head={m.head} art={DP2 ? <YearArt el={m.energy.el} animal={YEAR_ANIMAL[m.branch || p.branch]} /> : null} />
      {DP2 ? null : <SectionArt kind="year" name={m.energy.el} shape="band" />}
      <Leaves id="almanac-year" title="This year">
      {tier === 'advisor' ? <>
        <EnergyCard m={m} who="the year" />
        <LandingCard m={m} who="this year" />
        <div className="al-card"><div className="al-l"><span>{DP2 ? 'Your year in eight measures' : 'Your domains'}</span>{DP2 ? <span className="r">longer bar, more weight</span> : null}</div><Domains rows={m.domains} hor="year" /></div>
        <div className="al-card"><div className="al-l"><span>The year, month by month</span><span className="r">● brings what your season asks</span></div><Ribbon items={m.months} note="Bars: lift or weight. Signs: each month's lead." /></div>
        {m.decade ? <div className="al-card"><div className="al-l"><span>Your decade · year {m.decade.yearOf} of 10</span></div>
          <div className="al-prog">{[...Array(10)].map((_, i) => <i key={i} style={{ background: i < m.decade.yearOf ? `color-mix(in srgb, var(--${m.decade.el}) ${i === m.decade.yearOf - 1 ? 100 : 55}%, transparent)` : undefined }} />)}</div>
          <div className="al-list">{m.ahead.map((a) => <div key={a.when} className="al-li"><span className="d">{a.when.length > 4 ? fmt(a.when) : a.when}</span>{a.el ? <span style={{ color: `var(--${a.el})` }}><Use id={`el-${a.el.toLowerCase()}`} /></span> : <Use id="dom-love" />}<span>{a.text}</span></div>)}</div></div> : null}
      </> : <Lock tier="Advisor" what="The year's energy, where it lands, your domains and its twelve months open with Advisor." />}
      </Leaves>
    </main>
  );
}

// ── the hub ─────────────────────────────────────────────────────────
// P4 A: when the app opens, refresh the reminders for the next five weeks (off until ALMANAC_PUSH)
function usePushSchedule() {
  const { chart, birthData } = useChart();
  React.useEffect(() => {
    if (!ALMANAC_PUSH || !chart || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const bd = birthData?.year ? `${birthData.year}-${String(birthData.month).padStart(2, '0')}-${String(birthData.day).padStart(2, '0')}` : null;
    try { syncPushSchedule(almanacPushCodes(chart, { hourUnknown: !!birthData?.hourUnknown, birthDate: bd })); } catch { /* reminders fall back to the daily line */ }
  }, [chart, birthData]);
}

// PR1 and AH1 (owner 2026-12-03, dev only): the hub as four tiles with one picture collection (AlmanacHubB1.jsx)
const HUB_KIT = { Use, Sprite, Dot, Words, useModel, usePushSchedule, fmt, WDL, YEAR_ANIMAL };
export function AlmanacHub(props) { return DP2 ? <AlmanacHubB1 {...props} kit={HUB_KIT} /> : <AlmanacHubOld {...props} />; }
function AlmanacHubOld({ onOpen }) {
  usePushSchedule();
  const { tier } = useChart();
  const m = useModel('hub', isoDay(new Date()));
  const dayM = useModel('day', isoDay(new Date()));   // V5: the week strip on the hub (Seeker, as on the Day page)
  if (!m) return null;
  const h = m.hub; const t = new Date(); const next = m.ahead[0];
  const tile = (x, eyebrow, route) => (
    <button type="button" className={`al-card al-tile${V5_LIVE ? ' v5-tileart' : ''}`} onClick={() => onOpen?.(route)}>
      {V5_LIVE ? <span className="v5-tart" style={{ backgroundImage: `url('${elementArt(x.el, route === 'app-year' ? null : undefined)}')` }} /> : null}
      <div className="al-row" style={{ gap: 8 }}><Dot el={x.el} size={34} sign={undefined} /><div style={{ minWidth: 0 }}><div className="al-l"><span>{eyebrow}</span></div><h2>{x.head.text}</h2></div></div>
      <div className="al-meterl"><span>{x.lift.value >= 0.2 ? '↑ lifts' : x.lift.value <= -0.2 ? '↓ weighs' : '· even'}</span><Loud n={x.loud} /></div>
    </button>
  );
  return (
    <main className="al"><Sprite />
      <header className="al-header"><span>Your Almanac</span><h1>Across time</h1></header>
      {(() => {
        const hero = (
          <button type="button" className="al-hero" style={{ appearance: 'none', font: 'inherit', textAlign: 'left', cursor: 'pointer', color: 'inherit' }} onClick={() => onOpen?.('app-day')}>
            <Dot el={m.energy.el} size={64} sign={m.energy.sign} />
            <div style={{ minWidth: 0 }}><div className="e">Today · {WDL[t.getDay()].slice(0, 3)} {fmt(isoDay(t))}</div><h1>{m.head.text}</h1>
              <div className="m"><span style={{ color: m.lift.value >= 0 ? 'var(--grow)' : 'var(--rel)' }}>{m.lift.word}</span><Loud n={m.loud} /><Sign kind={m.lead.kind} size={13} /></div></div>
          </button>
        );
        // V5 (R7): today as one large painted card, on the day's element plate
        return V5_LIVE ? <div className="v5-daycard"><span className="v5-dart" style={{ backgroundImage: `url('${elementArt(m.energy.el)}')` }} />{hero}</div> : hero;
      })()}
      {V5_LIVE ? <ContinueCard onOpen={onOpen} Use={Use} /> : null}
      {V5_LIVE && isSeeker(tier) && dayM?.week ? <div className="al-card"><div className="al-l"><span>This week</span></div><Ribbon items={dayM.week} now={isoDay(t)} onPick={() => onOpen?.('app-day')} note="Bars: lift or weight. Tap a day to open today." /></div> : null}
      {next ? <div className="al-card" style={{ padding: '8px 12px' }}><div className="al-row" style={{ gap: 8, fontSize: 13.5 }}><Sign kind={next.sign} size={15} /><span><b>Next loud day</b> · {fmt(next.date)} · {next.head.text}</span></div></div> : null}
      <div className="al-tiles">{tile(h.month, 'This month', 'app-month')}{tile(h.year, 'This year', 'app-year')}</div>
      {h.decade ? <button type="button" className="al-card al-tile" onClick={() => onOpen?.('app-decade')}>
        <div className="al-l"><span>Life chapter · year {h.decade.yearOf} of 10</span><span className="r">{h.decade.startYear} to {h.decade.endYear}</span></div>
        {DP2 ? <BeadCount k={h.decade.yearOf} n={10} /> : <div className="al-prog">{[...Array(10)].map((_, i) => <i key={i} style={{ background: i < h.decade.yearOf ? `var(--${h.decade.el})` : undefined }} />)}</div>}
      </button> : null}
    </main>
  );
}
