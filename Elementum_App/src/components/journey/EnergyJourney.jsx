// ===================================================================
// ELEMENTUM · the energy reading journey (owner rulings 2026-10-22,
// DES_15 EJ1 C · EJ2–EJ8 A)
// ===================================================================
// The energy page as a ladder the reader ramps up: THE NAME (open) →
// THE RELATION (a box, opens in place) → THE FUNCTION (a card, pushes its
// page) → THE CHARACTER (a box) → WHAT IT MEANS NOW (a box) → THE DOMAINS
// (a card, pushes its page) → across your chart → Next. Every line is the
// corpus's own; the section titles are display only. Three imagery slots
// (P1 the pair painting, P2 the function vignette, P3 the persona seal)
// render the asset when it exists at its path and fall back otherwise, so
// the design keeps its spaces until the art lands (EJ8 A).
// ===================================================================
import { useState } from 'react';
import { FEEDS, TAMES, CYCLE_IMAGE_LINES } from '../../content/cycles.js';
import { ArtTodo, SectionArt } from './inkArt.jsx';
import { ThreadEnds, useInkDefs } from '../shared/InkMarks.jsx';
import { DP2 } from '../../designPass.js';
import { FnMark, FnText, fnKeyIn } from './FnMark.jsx';
import './energy.css';
import '../shared/paperPage.css';
import './relationMark.css';

const EL_NAME = Object.fromEntries(['metal', 'wood', 'fire', 'earth', 'water'].map((k) => [k, elName(k)]));
const HAN = Object.fromEntries(['metal', 'wood', 'fire', 'earth', 'water'].map((k) => [k, elHan(k)]));
export const PAIR_ART = (stemPy, el) => `/concept-arts/pairs/pair_${stemPy}_${el}.png`;   // the GO-2 path (PM_02), per stem (owner 2026-11-05)
export const FN_ART = (fnKey) => (fnKey ? `/concept-arts/sections/fn_${fnKey}.png` : null);   // painted 2026-11-29 (DP-ART1 A)
export const PERSONA_ART = (god) => `/concept-arts/personas/${encodeURIComponent(god)}.png`;

// An imagery slot: the asset when it exists, the fallback (or nothing) until it does.
export function ArtSlot({ src, className = '', alt = '', fallback = null }) {
  const [missing, setMissing] = useState(false);
  // not painted yet: the fallback (or nothing) on the live site, plus a marker naming the file on dev
  if (!src || missing) return fallback ? <>{fallback}<ArtTodo path={src} className="under" /></> : <ArtTodo path={src} className={`hole ${className}`} />;
  return <img className={className} src={src} alt={alt} onError={() => setMissing(true)} />;
}

const poleOf = (r) => (r.isCore ? 'cond' : (r.role === 'friction' || r.coreExcess) ? 'fric' : (r.role === 'catalyst' || r.role === 'ally' || r.coreCatalyst) ? 'cat' : 'cond');
const stateWord = (r, condition) => (r.isCore ? condition : condition === 'Balanced' ? roleWord('keep') : (r.role === 'friction' || r.coreExcess) ? roleWord('release') : roleWord('grow'));
const firstSentence = (t) => ((t || '').match(/[^.!?]+[.!?]+/) || [t || ''])[0].trim();

function StatePill({ r, condition, Use, it = false }) {
  const k = poleOf(r);
  const word = k === 'fric' ? roleWord('release', it) : k === 'cat' ? roleWord('grow', it) : r.isCore ? condition : roleWord('keep');
  const icon = k === 'fric' ? 'ar-down' : k === 'cat' ? 'ar-up' : r.isCore ? (condition === 'Overfueled' ? 'ic-charged' : condition === 'Underfueled' ? 'ic-receptive' : 'ic-balanced') : 'ic-balanced';
  return <span className={`role-pill ${k}`}><Use id={icon} />{word}</span>;
}

// ── rung 1 · THE NAME: the cover continues (the sheet's sign and head) ──
export function NameRung({ s, r, towers, art, artTodo = null, strip = null, Use, InkDot }) {
  const image = s.mech?.image || '';
  // Beta 1 (owner 2026-11-30, the subject rule): the cover shows the reader's Day Master meeting this energy,
  // the stem's scroll strip as a vertical box beside the name. Dev link only until released.
  return (
    <div className={`ej-name${strip ? ' dp-cover' : ''}`} style={!strip && art ? { backgroundImage: `url('${art}')` } : undefined}>
      {strip ? <SectionArt src={strip} shape="strip" className="ej-cstrip" /> : null}
      {strip ? null : <ArtTodo path={artTodo} className="on-band" />}
      <div className="ej-nrow">
        <InkDot el={s.el} size={64} Use={Use} label={`${s.elName}, ${r.presence} percent`} />
        <div className="ej-ntitle">
          <span className="ej-ey">{r.isCore ? 'Your core' : 'Your energies'} · {r.presence}% of you</span>
          <b>{s.elName}<span className="ej-han">{HAN[s.el]}</span></b>
        </div>
      </div>
      <p className="ej-nfn">{relationParts(s.elName, s.fnLabel)} energy.</p>
      <div className="ej-nline">
        <span>{r.head}</span>
        {image ? <span className="ej-cyc">· {image}</span> : null}
      </div>
      <div className="ej-nbar" aria-label={`${s.elName}: ${r.presence}% of your chart`}>
        <span className="ej-track">{towers.map((t) => (
          t.presence > 0
            ? <i key={t.el} style={{ width: `${t.presence}%`, background: t.el === s.el ? `var(--${t.el}Deep)` : `color-mix(in srgb, var(--${t.el}Deep) 22%, var(--silkDeep))` }} />
            : <i key={t.el} style={{ width: '2%', background: t.el === s.el ? `var(--${t.el}Deep)` : 'transparent' }} />
        ))}</span>
        <b>{r.presence}%</b>
      </div>
    </div>
  );
}

// ── the 生/克 equation, on paper (EJ4 A) ──
export function Equation({ s, m, Use, InkDot, mini = false, condition }) {
  const r = m.byEl[s.el];
  if (!s.mech || r.isCore) {
    return (
      <div className={`ej-eq${mini ? ' mini' : ''}`}>
        <span className="ej-eqside"><InkDot el={s.el} size={mini ? 26 : 44} Use={Use} />{s.elName}<small>{r.presence}%</small></span>
        <span className="ej-eqis">=</span>
        <span className="ej-eqlaw core"><span className="ej-eqhan">主</span><span>your core</span></span>
        <span className="ej-eqis">·</span>
        <StatePill r={r} condition={condition} Use={Use} />
      </div>
    );
  }
  const { a, b, verb } = s.mech;
  const feeds = verb === 'feeds';
  return (
    <div className={`ej-eq${mini ? ' mini' : ''}`}>
      <span className="ej-eqside"><InkDot el={a} size={mini ? 26 : 44} Use={Use} />{EL_NAME[a]}<small>{m.byEl[a].presence}%</small></span>
      <span className={`ej-eqlaw ${feeds ? 'feeds' : 'shapes'}`}><span className="ej-eqhan">{feeds ? '生' : '克'}</span><span className="ej-eqln" /><span>{feeds ? 'feeds' : 'shapes'}</span></span>
      <span className="ej-eqside"><InkDot el={b} size={mini ? 26 : 44} Use={Use} />{EL_NAME[b]}<small>{m.byEl[b].presence}%</small></span>
      <span className="ej-eqis">=</span>
      <span className={`role-pill ${poleOf(r)}`}>{stateWord(r, condition)}</span>
    </div>
  );
}

// ── a box: one derived line closed, the reading open in place ──
export function Box({ ey, line, open, onToggle, children, id }) {
  return (
    <div className={`cardstock ej-box${open ? ' open' : ''}`} data-box={id}>
      <button type="button" className="ej-bh" aria-expanded={open} onClick={onToggle}>
        <span className="ej-bhin"><span className="laylab">{ey}</span><span className="ej-bl">{line}</span></span>
        <span className="ej-chev" aria-hidden="true">{open ? '–' : '+'}</span>
      </button>
      {open ? <div className="ej-bb">{children}</div> : null}
    </div>
  );
}

// ── a teaser card: one derived line, an arrow, its page ──
export function TeaserCard({ ey, title, text, children, onOpen, Use, id }) {
  return (
    <button type="button" className="cardstock el-tease goa ej-card" onClick={onOpen} data-card={id}>
      <span className="laylab">{ey}</span>
      <span className="serifline el-teasetitle ej-ct">{title}</span>
      {text ? <span className="el-teasep" style={{ marginTop: 2 }}>{text}</span> : null}
      {children}
      <span className="readcirc sm el-goarrow"><Use id="ico-arrow-r" /></span>
    </button>
  );
}

// ── the domain map: eight glyphs, this energy's lit ──
export function DomainMap({ dm, el, Use, DOM }) {
  const ALL = ['Wealth', 'Family', 'Career', 'Social', 'Health', 'Love', 'Mind', 'Growth'].map(domainName);
  const lit = new Set((dm?.pages || []).filter((p) => p.seats.some((s) => s.el === el)).map((p) => p.domain));
  return (
    <div className="ej-dmap" aria-label={`Domains ${EL_NAME[el]} rules: ${[...lit].join(', ') || 'none seated'}`}>
      {ALL.map((d) => <span key={d} className={lit.has(d) ? 'on' : ''}><Use id={DOM[d] || 'dom-career'} />{d}</span>)}
    </div>
  );
}
export const domainsLine = (dm, el) => {
  const lit = (dm?.pages || []).filter((p) => p.seats.some((s) => s.el === el)).map((p) => p.domain);
  if (!lit.length) return `${EL_NAME[el]} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed.`;
  const list = lit.length === 1 ? `your ${lit[0]}` : `${lit.slice(0, -1).map((d) => `your ${d}`).join(', ')} and your ${lit[lit.length - 1]}`;
  return `${EL_NAME[el]} rules ${list}.`;
};

// ── the remedy diagram: this energy → the law → the energy that spends or feeds it ──
export function Relay({ from, to, Use, InkDot }) {
  const shapes = TAMES[to] === from;          // the remedy energy shapes (克) this one
  const feeds = FEEDS[from] === to;           // this one feeds (生) the remedy energy
  const key = shapes ? `${to}>${from}` : feeds ? `${from}>${to}` : null;
  const image = key ? CYCLE_IMAGE_LINES[key] : '';
  const law = shapes ? '克' : feeds ? '生' : '·';
  const word = shapes ? `${EL_NAME[to]} spends it` : feeds ? `${EL_NAME[from]} feeds it` : '';
  return (
    <div className="ej-relay" aria-label={`${EL_NAME[from]} to ${EL_NAME[to]}${word ? `: ${word}` : ''}`}>
      <span className="ej-eqside"><InkDot el={from} size={40} Use={Use} />{EL_NAME[from]}<small>stores</small></span>
      <span className="ej-eqlaw shapes"><span className="ej-eqhan">{law}</span><span className="ej-eqln" /><span>{word}{image ? ` · ${image}` : ''}</span></span>
      <span className="ej-eqside"><InkDot el={to} size={40} Use={Use} />{EL_NAME[to]}<small>builds</small></span>
    </div>
  );
}

// ── the relation as a mark, not an equation (EP3, owner 2026-12-03, ruled A the same day) ──
// "Now it shows up like a mathematic equation, let's art it up like a symbol or imagery that can better shows the
// relations". THE BLEED AND THE CUT: no line and no arrow. What feeds runs its colour into the one it feeds, the way
// wet ink runs. What shapes takes a clean crescent out of the one it shapes. The reader's own energy is drawn as
// their stem sign, so the mark reads as this energy and you. One short line names it. The seal, the stroke and the
// stack that were drawn beside it are deleted on the owner's ruling.
//
// MO1 (owner 2026-12-03): "Can we apply a little motion design to the 克 and 生 relation formula graphs? Such as 克
// we can do a clash animation and 生 we can do a grow animation. It loops indefinitely ... think creatively for each
// relations and energies". The mark moves in a small loop that never ends (relationMark.css). Feeding grows: the
// colour runs across and the one that is fed swells. Shaping clashes: the shaper draws back and strikes, and the
// one that is shaped is knocked and settles. Each element acts in its own way, named by the class `by-{element}`
// of the one that acts: Wood kindles and roots, Fire settles and forges, Earth bears and dams, Metal beads and
// cuts, Water soaks and quenches. A reader who asks for reduced motion sees the still mark.
export function RelationMark({ a, b, verb, coreEl, sealSrc, size = 'md', Use, InkDot, core = false, el = null }) {
  useInkDefs();
  const k = size === 'sm' ? 30 : size === 'lg' ? 64 : 46;
  if (core) return (
    <span className={`rm rm-${size} core`} role="img" aria-label={frame('code.EnergyJourney.relation_words', 'own', { El: EL_NAME[el] || frame('code.EnergyJourney.relation_words', 'own_none') })}>
      <span className="rm-node you rm-breath"><img src={sealSrc} alt="" style={{ width: k + 8, height: k + 8 }} /></span>
      <span className="rm-own"><b>主</b><em>{markWord('body')}</em></span>
    </span>
  );
  const feeds = verb === 'feeds';
  const said = a === coreEl ? markWord(feeds ? 'expression' : 'action', { El: EL_NAME[b] }) : b === coreEl ? markWord(feeds ? 'mind' : 'order', { El: EL_NAME[a] }) : frame('code.EnergyJourney.relation_words', feeds ? 'feeds' : 'shapes', { El: EL_NAME[a], El2: EL_NAME[b] });
  const sign = (x) => (x === coreEl
    ? <span className="rm-sign you" style={{ width: k, height: k }}><img src={sealSrc} alt="" style={{ width: k + 8, height: k + 8 }} /></span>
    : <span className="rm-sign" style={{ width: k, height: k }}><InkDot el={x} size={k} Use={Use} /></span>);
  const ov = Math.round(k * 0.3); const gap = Math.round(k * 0.34);
  const cut = `radial-gradient(circle ${k / 2 + 2}px at ${ov - k / 2}px 50%, transparent 97%, #000 100%)`;
  return (
    <span className={`rm rmB rm-${size} ${feeds ? 'feeds' : 'shapes'} by-${a}`} role="img" aria-label={said} style={{ '--rm-k': `${k}px` }}>
      <span className="rmB-pair" style={{ height: k }}>
        {feeds ? <i className="rmB-bleed" style={{ left: k * 0.3, width: k * 1.55 + gap, height: k * 0.7, }} /> : null}
        <span className="rmB-a">{sign(a)}</span>
        <span className="rmB-b" style={feeds ? { marginLeft: gap } : { marginLeft: -ov }}>
          <span className="rmB-bi" style={feeds ? undefined : { WebkitMaskImage: cut, maskImage: cut }}>{sign(b)}</span>
          {feeds ? null : <i className="rmB-fx" aria-hidden="true" />}
        </span>
      </span>
      <span className="rm-cap"><b aria-hidden="true">{feeds ? '生' : '克'}</b><em>{said}</em></span>
    </span>
  );
}


// ── the two tiles of an energy page (EP1, owner 2026-12-03, dev only) ──
// "there should be only 2 tiles on one single page": the energy (its painting, an overview, the relation mark)
// and the function (what it is for you, three keywords, the measures). Each opens its own page.
const tileKey = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
export function EnergyTile({ s, r, strip, nature, sealSrc, coreEl, Use, InkDot, onOpen }) {
  return (
    <div role="button" tabIndex={0} className={`cardstock ej-tile ej-tile-energy${strip ? ' painted' : ''}`} onClick={onOpen} onKeyDown={tileKey(onOpen)} aria-label={`${s.elName}. Read its nature and its tie to you`}>
      {strip ? <SectionArt src={strip} shape="strip" className="ej-tstrip" /> : null}
      <span className="ej-tbody">
        <span className="ej-ey">{r.isCore ? 'Your core' : 'Your energies'} · {r.presence}% of you</span>
        <span className="ej-tname"><InkDot el={s.el} size={38} Use={Use} label={`${s.elName}, ${r.presence} percent`} /><b>{s.elName}<span className="ej-han">{HAN[s.el]}</span></b></span>
        {r.head ? <span className="ej-thead">{r.head}</span> : null}
        {nature ? <span className="ej-tover">{nature}</span> : null}
        <span className="ej-tmarkrow">
          {r.isCore || !s.mech ? <RelationMark core el={s.el} sealSrc={sealSrc} Use={Use} InkDot={InkDot} /> : <RelationMark a={s.mech.a} b={s.mech.b} verb={s.mech.verb} coreEl={coreEl} sealSrc={sealSrc} Use={Use} InkDot={InkDot} />}
          <span className="readcirc" aria-hidden="true"><Use id="ico-arrow-r" /></span>
        </span>
      </span>
    </div>
  );
}
// EP5 (owner 2026-12-03): "either the energy or the function tile should show this is the energy to grow or release,
// and there should be a remedy teaser especially on the function tile on how to do with it." The tile closes on one
// line: the Grow it or Release it pill, and the remedy's own first beat from the database ("Seek Wood, the Action
// energy.") or, where no remedy is written for this energy, the one thing to try.
const lastSentence = (t) => { const m = (t || '').match(/[^.!?]+[.!?]+/g); return m ? m[m.length - 1].trim() : (t || ''); };
export function remedyTease(s, tryLine) { return s.fnReading?.remedy?.beat || lastSentence(tryLine) || ''; }
export function FunctionTile({ s, m, MetricBars, Use, onOpen, pill = null, tease = '' }) {
  const r = m.byEl[s.el];
  const rows = s.fnReading?.ledger || [];
  const words = (rows.length ? rows.map((row) => row.word) : (r.adj || [])).slice(0, 3);
  return (
    <div role="button" tabIndex={0} className="cardstock ej-tile ej-tile-fn" onClick={onOpen} onKeyDown={tileKey(onOpen)} aria-label={`${relationText(s.elName, s.fnLabel)}${frame('tpl_relation_row · aria_tail', 'read_meaning')}`}>
      {/* FNI1 (owner 2026-12-03): the function is introduced here, so its emblem stands beside the eyebrow and the heading */}
      <span className="fni-intro ej-fni">
        <FnMark fnKey={s.fnKey} size="emblem" Use={Use} />
        <span className="ej-trow"><span className="ej-ey">The function</span><span className="readcirc" aria-hidden="true"><Use id="ico-arrow-r" /></span></span>
        <b className="ej-tfn">{relationParts(s.elName, s.fnLabel)}.</b>
      </span>
      {words.length ? <span className="ej-twords">{words.map((w) => <i key={w}>{w}</i>)}</span> : null}
      {MetricBars && s.fnReading?.metrics ? <MetricBars m={s.fnReading.metrics} /> : null}
      {tease ? <span className="ej-ttease">{pill}<span><FnText text={tease} size="inline" Use={Use} /></span></span> : null}
    </div>
  );
}

// EP5c (owner 2026-12-03): "Remedy lines and the prescriptive diagnosis should be added from the energy tile to the
// function tile as detailed readings ... apply the remedy from our database readings". The function's page closes on
// what to do. Every line is the corpus's own, placed and not rewritten: the state's turn (the prescriptive diagnosis),
// the remedy written for an energy to release (the energy to seek as a door, then its paragraph), the advice and the
// edge written for an energy to grow (its three parts of life as doors), and the one thing to try this week.
// `part`: 'what' is the turn and the remedy or advice. 'where' is the edge, its doors and the thing to try. Unset is all of it.
export function RemedyDeep({ s, pole, pill, tryLine, onEnergy, onDomain, Use, InkDot, DOM = {}, part = null }) {
  const fr = s.fnReading; if (!fr) return null;
  const rem = fr.remedy; const edge = fr.edge; const turn = s.mech?.turn || '';
  if (!turn && !fr.advise && !tryLine && !edge) return null;
  const title = pole === 'friction' ? 'The remedy' : pole === 'balanced' ? 'How to keep it' : 'How to grow it';
  const what = part !== 'where'; const where = part !== 'what';
  return (
    <div className="ej-remedy">
      <span className="paper-rule" aria-hidden="true" />
      <span className="ej-remhead"><span className="paper-ey">{DP2 ? <FnMark fnKey={s.fnKey} size="inline" Use={Use} /> : null}{part === 'where' ? 'Where it runs in your life' : title}</span>{pill}</span>
      {what && turn ? <p className="paper-lead">{turn}</p> : null}
      {!what ? null : rem ? (
        <>
          <button type="button" className="ej-door" onClick={() => onEnergy(rem.el)} aria-label={`Open the ${rem.name} energy page`}>
            {DP2 && fnKeyIn(rem.beat) ? <span className="fnb"><InkDot el={rem.el} size={34} Use={Use} /><FnMark fnKey={fnKeyIn(rem.beat)} size="badge" Use={Use} /></span> : <InkDot el={rem.el} size={34} Use={Use} />}<b>{rem.beat}</b><Use id="ico-chev-r" className="ej-doorgo" />
          </button>
          <p className="paper-p">{rem.rest}</p>
        </>
      ) : fr.advise ? <p className="paper-p">{fr.advise}</p> : null}
      {!where ? null : edge?.lead ? <p className={part === 'where' ? 'paper-lead' : 'paper-p'}>{edge.lead}</p> : edge?.body ? <p className="paper-p">{edge.body}</p> : null}
      {where && edge?.items?.length ? (
        <div className="ej-doors">{edge.items.map((it) => (
          <button key={it.domain} type="button" className="ej-door sm" onClick={() => onDomain(it.domain)} aria-label={`Open ${it.domain}`}>
            <span className="ej-dooric" aria-hidden="true"><Use id={DOM[it.domain] || DOM[String(it.domain).toLowerCase()] || 'dom-career'} /></span><b>{it.domain}</b><Use id="ico-chev-r" className="ej-doorgo" />
          </button>
        ))}</div>
      ) : null}
      {where && tryLine ? <div className="ej-try"><span className="paper-ey">To try</span><p className="paper-p">{tryLine}</p></div> : null}
    </div>
  );
}

// ── the energy in three words and four measures (RV2, owner 2026-12-02, dev only) ──
// "We used to have 3 keywords describing each energy, and 3-4 metrics of each energy. These are critical
// information that cannot be missed". The words and the bars sat inside the closed Character box. Here they
// open the page, straight under the cover: the keyword chips (a tap opens the word), the three computed bars
// (REA_19), and the direction the chart asks of this energy as a fourth, two-ended bar.
export function EnergyMeasure({ s, m, MetricBars, onKeyword }) {
  const r = m.byEl[s.el];
  const friction = r.role === 'friction' || r.coreExcess;
  const rows = s.fnReading?.ledger || [];
  const chips = rows.length ? rows.map((row) => ({ word: row.word, text: row.text })) : (r.adj || []).map((a) => ({ word: a, text: '' }));
  const cl = s.fnReading?.characterLine;
  const metrics = s.fnReading?.metrics;
  if (!chips.length && !metrics) return null;
  const at = cl ? (cl.dir === 'grow' ? 5 : cl.dir === 'release' ? 1 : 3) : null;
  return (
    <div className="cardstock ej-measure">
      <span className="ej-mey">{s.elName}, your {s.fnLabel}, in words and measures</span>
      {chips.length ? (
        <div className="ej-mwords">{chips.slice(0, 4).map((c) => (
          <button key={c.word} type="button" className={`ej-mword${friction ? ' down' : ''}`} aria-haspopup="dialog" disabled={!c.text} onClick={() => onKeyword(c)}>{c.word}</button>
        ))}</div>
      ) : null}
      {MetricBars && metrics ? <MetricBars m={metrics} /> : null}
      {at ? (
        <div className="ink-rows ej-mdir" role="list" aria-label={`What your chart asks of ${s.elName}`}>
          <div className="ink-row style" role="listitem" aria-label={cl.dir === 'grow' ? 'Grow this energy' : cl.dir === 'release' ? 'Release this energy' : 'Keep this energy as it is'}>
            <span className="ink-lab el-metric-lab">{frame('code.EnergyJourney.chart_asks')}</span><ThreadEnds at={at} ends={[roleWord('release'), roleWord('grow')]} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

// ── the page's ladder (rungs 2 to 6) ──
export function EnergyLadder({ s, m, condition, dm, art, Use, InkDot, DOM, MetricBars, onFunction, onDomains, onKeyword, onEnergy, onDomain, lean = false }) {
  const [open, setOpen] = useState(null);
  const r = m.byEl[s.el];
  const toggle = (k) => setOpen((v) => (v === k ? null : k));
  const friction = r.role === 'friction' || r.coreExcess;
  const rows = s.fnReading?.ledger || [];
  const chips = rows.length ? rows.map((row) => ({ word: row.word, text: row.text })) : (r.adj || []).map((a) => ({ word: a, text: '' }));
  const fnLine = s.faces?.[0]?.fnLine || '';
  const cl = s.fnReading?.characterLine;
  const turn = s.mech?.turn || '';
  const rem = friction ? s.fnReading?.remedy : null;
  const edge = !friction ? s.fnReading?.edge : null;
  const seated = (dm?.pages || []).some((p) => p.seats.some((x) => x.el === s.el));
  return (
    <>
      {/* ② THE RELATION */}
      {s.mech ? (
        <Box id="rel" ey={r.isCore ? 'The relation · 主' : `The relation · ${s.mech.verb === 'feeds' ? '生' : '克'}`} open={open === 'rel'} onToggle={() => toggle('rel')}
          line={<Equation s={s} m={m} Use={Use} InkDot={InkDot} mini condition={condition} />}>
          {!r.isCore ? (
            <ArtSlot src={PAIR_ART(m.stemId, s.el)} className="ej-pairart" alt={`${s.mech.eq}, painted`}
              fallback={art ? <span className="ej-pairart plate" style={{ backgroundImage: `url('${art}')` }} role="img" aria-label={`${s.elName}, painted`} /> : null} />
          ) : null}
          {s.mech.classic ? <p className="el-classic" aria-hidden="true">「{s.mech.classic}」</p> : null}
          <p className="body2 el-mechbase">{s.mech.base}</p>
          {s.diag ? <p className="body2 ej-diag">{s.diag}</p> : null}
        </Box>
      ) : null}

      {/* ③ THE FUNCTION · a card into its page */}
      {s.verdict ? (
        <TeaserCard id="fn" ey="The function" Use={Use} onOpen={onFunction}
          title={<><Use id={`fn-${s.fnKey}`} className={`el-fnicon ${friction ? 'friction' : 'catalyst'}`} />{relationParts(s.elName, s.fnLabel)}.</>}
          text={s.verdict} />
      ) : null}

      {/* ④ THE CHARACTER */}
      {(lean ? (fnLine || cl) : (chips.length || fnLine || s.fnReading?.metrics)) ? (
        <Box id="ch" ey={`The character · ${s.elName} in your chart`} open={open === 'ch'} onToggle={() => toggle('ch')}
          line={<span className="ej-chline">{lean ? (fnLine || cl?.verdict) : chips.length ? chips.map((c) => c.word).join(' · ') : fnLine}</span>}>
          {fnLine ? <p className="serifline ej-fnline">{fnLine}</p> : null}
          {cl ? (
            <div className={`el-charrow dir-${cl.dir}`}>
              <StatePill r={r} condition={condition} Use={Use} />
              <span className="serifline el-charverdict">{cl.verdict}</span>
              <span className="el-chardir" aria-label={cl.dir === 'grow' ? 'Grow this energy' : cl.dir === 'release' ? 'Release this energy' : 'Keep this energy as it is'}>
                <span className="el-chardir-lab">{roleWord('release')}</span><span className="el-chardir-track"><i /></span><span className="el-chardir-lab">{roleWord('grow')}</span>
              </span>
            </div>
          ) : null}
          {!lean && MetricBars && s.fnReading?.metrics ? <MetricBars m={s.fnReading.metrics} /> : null}
          {!lean && chips.length ? (
            <div className="el-kwblock">
              <span className="wd-adj el-fnadj el-kwrow">{chips.map((c) => (
                <button key={c.word} type="button" className={`wd-adjchip el-fnchipbtn${friction ? ' down' : ''}`} aria-haspopup="dialog" disabled={!c.text} onClick={() => onKeyword(c)}>
                  <span className="el-kwword">{c.word}</span><span className="el-kwplus" aria-hidden="true">+</span>
                </button>
              ))}</span>
              <span className="el-kwhint">Tap a keyword to read it.</span>
            </div>
          ) : null}
        </Box>
      ) : null}

      {/* ⑤ WHAT IT MEANS NOW */}
      {(turn || rem || edge || s.fnReading?.advise) ? (
        <Box id="st" ey="What it means now" open={open === 'st'} onToggle={() => toggle('st')}
          line={<span className="ej-stline"><StatePill r={r} condition={condition} Use={Use} it /><span>{firstSentence(turn) || cl?.verdict || ''}</span></span>}>
          {turn ? (
            <div className="el-mechturn" style={{ borderLeft: `3px solid var(--${s.el}Deep)` }}>
              <span className="laylab el-verdlab" style={{ fontWeight: 600, color: `var(--${s.el}Deep)` }}>{s.mech?.turnLab}</span>
              <p className="body2" style={{ margin: 0 }}>{turn}</p>
            </div>
          ) : null}
          {rem && m.byEl[rem.el] ? (
            <button type="button" className={`el-remedybox pv-${rem.el} fric goa`} onClick={() => onEnergy(rem.el)} aria-label={`Open the ${rem.name} page`}>
              <span className="el-remedyhead">
                <span className="el-remedyring lg" aria-hidden="true"><Use id={`el-${rem.el}`} /></span>
                <span className="el-remedytitles f">
                  <span className="el-remedykicker"><Use id="ar-down" />{cl?.verb || 'release'} {s.elName} through</span>
                  <span className="serifline el-remedytitle xl">{rem.name}</span>
                  {rem.fn ? <span className="el-remedyname">the {rem.fn} energy{rem.el === m.core.el ? ', your own' : ''}</span> : null}
                </span>
                <span className="el-remedygo" aria-hidden="true"><Use id="ico-chev-r" /></span>
              </span>
              <Relay from={s.el} to={rem.el} Use={Use} InkDot={InkDot} />
              <span className="body2 el-fnbody el-remedybody">{rem.rest}</span>
            </button>
          ) : edge ? (
            <div className={`el-remedybox pv-${s.el} cat el-edgebox`}>
              <span className="el-remedyhead">
                <span className="el-remedyring lg" aria-hidden="true"><Use id={`el-${s.el}`} /></span>
                <span className="el-remedytitles f">
                  <span className="el-remedykicker up"><Use id="ar-up" />{cl?.verb || 'grow'}</span>
                  <span className="serifline el-remedytitle xl">{s.elName}</span>
                  <span className="el-remedyname">the {s.fnLabel} energy</span>
                </span>
              </span>
              {edge.lead || edge.body ? <span className="body2 el-fnbody el-remedybody">{edge.lead || edge.body}</span> : null}
              {edge.items ? (
                <div className="el-edge-doors" role="group" aria-label="Your domains">
                  {edge.items.map((it) => (
                    <button key={it.domain} type="button" className="el-edge-door" onClick={() => onDomain(it.domain)}>
                      <span className="el-edge-doorring" aria-hidden="true"><Use id={DOM[it.domain] || 'dom-career'} /></span>
                      <span className="el-edge-doorname">{it.domain}</span>
                      <span className="el-edge-doorlock open" aria-hidden="true"><Use id="ico-chev-r" /></span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ) : s.fnReading?.advise ? (
            <p className="body2" style={{ margin: 0 }}>{s.fnReading.advise}</p>
          ) : null}
        </Box>
      ) : null}

      {/* ⑥ THE DOMAINS · a card into its page */}
      {dm ? (
        <TeaserCard id="dom" ey="The domains" Use={Use} onOpen={onDomains} title={domainsLine(dm, s.el)}>
          {seated ? <DomainMap dm={dm} el={s.el} Use={Use} DOM={DOM} /> : null}
        </TeaserCard>
      ) : null}
    </>
  );
}
import { elName, elHan, domainName, roleWord, relationParts, relationText, markWord, frame } from './journeyWords.js';
