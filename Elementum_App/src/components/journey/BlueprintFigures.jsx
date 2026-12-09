// ===================================================================
// ELEMENTUM · Blueprint figures  (Beta 1 design pass · BP1 A · dev only)
// ===================================================================
// One figure opens each part of the Energy Blueprint, so a paid page
// shows the chart it is decoding instead of five cards of text. Every
// figure is built from signs the app already has: the five ink dot
// element signs, the stem seals, and the reader's own characters at
// their four gates. No painting and no new iconography.
//
//   GatesFigure  the four gates, stems over branches
//     mode "structure"  the month branch (the strongest seat) marked
//     mode "plain"      the stems lit, the branches dimmed
//     mode "inside"     the branches lit, the stems dimmed
//     mode "ties"       the branches only, with a line for each bond
//   ShareFigure  the five signs sized by their share of the chart
//   SeasonFigure the birth month and the stems its season asks for
//   SeekEase     the Grow and Release marks as ink dot signs (F14, owner Q16: drawn only where the design pass is on. The older Blueprint page keeps Seek and Ease)
// ===================================================================
import StemSeal from '../shared/StemSeal.jsx';

const DOT = (el) => `/concept-arts/dots/dotf-${el}.png`;
const ORDER = ['wood', 'fire', 'earth', 'metal', 'water'];
const NAME = Object.fromEntries(ORDER.map((k) => [k, elName(k)]));
const CAP = Object.fromEntries(['year', 'month', 'day', 'hour'].map((g) => [g, unit('code.BlueprintFigures.CAP', g)]));
const GATE_X = { year: 50, month: 150, day: 250, hour: 350 };   // column centres in a 400-wide figure
const TIE_WORD = Object.fromEntries(['bind', 'frame', 'clash', 'punish', 'harm', 'selfpunish'].map((k) => [k, unit('code.BlueprintFigures.TIE_WORD', k)]));
const TIE_ZH = Object.fromEntries(['bind', 'frame', 'clash', 'punish', 'harm', 'selfpunish'].map((k) => [k, unit('code.BlueprintFigures.TIE_ZH', k)]));
const SOFT = new Set(['bind', 'frame']);
const ARC_H = 56;

function Dot({ el, size = 26, Use }) {
  return <span className="v5-dot bpf-dot" style={{ width: size, height: size, backgroundImage: `url('${DOT(el)}')` }}><Use id={`el-${el}`} /></span>;
}

// consecutive gate pairs of every bond on one side of the row, with the label on the first
function arcsOf(bonds, soft) {
  const out = [];
  for (const b of bonds) {
    if (SOFT.has(b.kind) !== soft) continue;
    const gs = (b.gates || []).filter((g) => GATE_X[g]);
    for (let i = 0; i + 1 < gs.length; i++) {
      const x1 = GATE_X[gs[i]]; const x2 = GATE_X[gs[i + 1]]; const span = Math.round(Math.abs(x2 - x1) / 100);
      out.push({ x1, x2, h: 6 + 14 * span, kind: b.kind, label: i === 0 });
    }
  }
  return out;
}

// DV6 A (owner 2026-12-02): a join is one unbroken line with its character over it. A clash, a punishment or a harm
// is the same line broken once, with its character standing in the break. Nothing dashed.
const qAt = (p0, p1, p2, t) => [(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
const qPart = (p0, p1, p2, t0, t1) => { const a = qAt(p0, p1, p2, t0); const b = qAt(p0, p1, p2, t1); const d = [2 * (1 - t0) * (p1[0] - p0[0]) + 2 * t0 * (p2[0] - p1[0]), 2 * (1 - t0) * (p1[1] - p0[1]) + 2 * t0 * (p2[1] - p1[1])]; const c = [a[0] + (d[0] * (t1 - t0)) / 2, a[1] + (d[1] * (t1 - t0)) / 2]; return `M ${a[0].toFixed(1)} ${a[1].toFixed(1)} Q ${c[0].toFixed(1)} ${c[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
function Arcs({ arcs, up }) {
  if (!arcs.length) return null;
  return (
    <div className={`bpf-arcs ${up ? 'up' : 'down'}`} aria-hidden="true">
      <svg viewBox={`0 0 400 ${ARC_H}`} preserveAspectRatio="none">
        {arcs.map((a, i) => {
          const base = up ? ARC_H : 0; const peak = up ? ARC_H - 2 * a.h : 2 * a.h;
          const p0 = [a.x1, base]; const p1 = [(a.x1 + a.x2) / 2, peak]; const p2 = [a.x2, base];
          if (SOFT.has(a.kind) || !a.label) return <path key={i} d={`M ${p0[0]} ${p0[1]} Q ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`} className="soft" vectorEffect="non-scaling-stroke" />;
          const g = Math.min(0.22, 15 / Math.abs(a.x2 - a.x1));   // the break, wide enough for one character
          return <g key={i}><path d={qPart(p0, p1, p2, 0, 0.5 - g)} className="hard" vectorEffect="non-scaling-stroke" /><path d={qPart(p0, p1, p2, 0.5 + g, 1)} className="hard" vectorEffect="non-scaling-stroke" /></g>;
        })}
      </svg>
      {arcs.filter((a) => a.label).map((a, i) => (
        <span key={i} className={`bpf-tie ${SOFT.has(a.kind) ? 'soft' : 'hard'}`} style={{ left: `${(a.x1 + a.x2) / 8}%`, [up ? 'bottom' : 'top']: SOFT.has(a.kind) ? a.h + 1 : a.h - 8 }} title={TIE_WORD[a.kind]}>
          <b>{TIE_ZH[a.kind]}</b>
        </span>
      ))}
    </div>
  );
}

export function GatesFigure({ cols, mode, bonds = [], pick = null, Use }) {
  if (!cols || !cols.length) return null;
  const ties = mode === 'ties';
  const month = cols.find((c) => c.key === 'month');
  const cell = (c, kind) => {
    const glyph = kind === 'stem' ? c.stem : c.branch; const el = kind === 'stem' ? c.stemEl : c.branchEl;
    if (c.unset || !glyph || !el) return <span key={c.key} className="bpf-cell unset"><span className="bpf-pair"><span className="bpf-glyph">?</span></span>{ties ? <small>{CAP[c.key]}</small> : null}</span>;
    const mark = mode === 'structure' && kind === 'branch' && c.key === 'month';
    const you = kind === 'stem' && c.self;
    // the stems the structure's hidden stem shows on (the same count the rule line states)
    const shows = mode === 'structure' && kind === 'stem' && !c.self && pick && c.stem === pick;
    return (
      <span key={c.key} className={`bpf-cell${mark ? ' mark' : ''}${you ? ' you' : ''}${shows ? ' shows' : ''}`}>
        <span className="bpf-pair"><Dot el={el} Use={Use} /><span className="bpf-glyph">{glyph}</span></span>
        {ties ? <small>{CAP[c.key]}</small> : mark ? <em>strongest seat</em> : you ? <em>you</em> : shows ? <em>shows here</em> : null}
      </span>
    );
  };
  const label = mode === 'structure' ? 'Your four gates, with your strongest seat marked at the Month branch'
    : mode === 'plain' ? 'Your four gates, with the stems that show lit'
      : mode === 'inside' ? 'Your four gates, with the branches that stay inside lit'
        : 'Your four branches, with a line for every tie between two gates';
  return (
    <div className={`bpf bpf-gates m-${mode}`} role="img" aria-label={label}>
      {ties ? null : <div className="bpf-row bpf-caps">{cols.map((c) => <span key={c.key}>{CAP[c.key]}</span>)}</div>}
      {ties ? <Arcs arcs={arcsOf(bonds, true)} up /> : (
        <>
          <span className="bpf-rowlab s">{unit('code.BlueprintFigures.row_label', 'one', 'stems')}</span>
          <div className="bpf-row bpf-stems">{cols.map((c) => cell(c, 'stem'))}</div>
          <span className="bpf-rowlab b">{unit('code.BlueprintFigures.row_label', 'one', 'branches')}</span>
        </>
      )}
      <div className="bpf-row bpf-branches">{cols.map((c) => cell(c, 'branch'))}</div>
      {ties ? <Arcs arcs={arcsOf(bonds, false)} up={false} /> : null}
      {mode === 'structure' && month && !month.unset && month.hidden.length > 0 ? (
        <div className="bpf-hid">
          <span className="bpf-hidlab">Hidden in your strongest seat</span>
          {month.hidden.map((h, i) => <span key={i} className={`bpf-pair sm${pick && h.stem !== pick ? ' off' : ''}`}><Dot el={h.el} size={18} Use={Use} /><span className="bpf-glyph">{h.stem}</span></span>)}
        </div>
      ) : null}
    </div>
  );
}

export function ShareFigure({ shares, top = [], Use }) {
  if (!shares) return null;
  const max = Math.max(1, ...ORDER.map((el) => shares[el] || 0));
  return (
    <div className="bpf bpf-share" role="img" aria-label={ORDER.map((el) => `${NAME[el]} ${shares[el] || 0} percent`).join(', ')}>
      {ORDER.map((el) => {
        const p = shares[el] || 0;
        return (
          <span key={el} className={top.includes(el) ? 'on' : 'off'}>
            <Dot el={el} size={Math.round(22 + 38 * (p / max))} Use={Use} /><small>{p}%</small><span>{NAME[el]}</span>
          </span>
        );
      })}
    </div>
  );
}

const STATE_WORD = Object.fromEntries(['shown', 'rooted', 'hidden'].map((k) => [k, unit('code.depthResolve.need_label', k, 'figure')]));
export function SeasonFigure({ col, asks = [], hourUnknown = false, Use }) {
  if (!col || !col.branch || !asks.length) return null;
  const primary = asks.filter((a) => a.rank === 'primary').map((a) => a.stem);
  const rank = (a) => (a.rank === 'primary' ? (['first', 'second', 'third'].map((r) => unit('code.depthResolve.need_label', 'rank', r))[primary.indexOf(a.stem)] || unit('code.depthResolve.need_label', 'rank', 'need')) : unit('code.depthResolve.need_label', 'rank', 'support'));
  return (
    <div className="bpf bpf-season" role="img" aria-label={`Your birth month ${col.branch} and the stems its season asks for: ${asks.map((a) => a.stem).join(' ')}`}>
      <span className="bpf-born"><span className="bpf-pair lg"><Dot el={col.branchEl} size={34} Use={Use} /><span className="bpf-glyph">{col.branch}</span></span><small>your birth month asks for</small></span>
      <span className="bpf-asks">
        {asks.map((a) => (
          <span key={a.stem} className={`bpf-ask${a.state === 'absent' ? ' off' : ''}`}>
            <StemSeal stem={a.stem} size={50} />
            <small>{rank(a)}</small>
            <em>{STATE_WORD[a.state] || unit('code.depthResolve.need_label', 'absent', hourUnknown ? 'known_gates' : 'chart')}</em>
          </span>
        ))}
      </span>
    </div>
  );
}

export function SeekEase({ seek = [], ease = [], Use }) {
  if (!seek.length && !ease.length) return null;
  return (
    <div className="bpf-se">
      {seek.length ? <span className="bpf-seside"><span className="role-pill cat"><Use id="ar-up" />{roleWord('grow')}</span>{seek.map((e) => <Dot key={e} el={e} size={26} Use={Use} />)}</span> : null}
      {ease.length ? <span className="bpf-seside"><span className="role-pill fric"><Use id="ar-down" />{roleWord('release')}</span>{ease.map((e) => <Dot key={e} el={e} size={26} Use={Use} />)}</span> : null}
    </div>
  );
}
import { elName, roleWord, unit } from './journeyWords.js';
