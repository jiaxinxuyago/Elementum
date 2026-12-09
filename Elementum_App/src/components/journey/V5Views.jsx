// ===================================================================
// ELEMENTUM · V5 "The Combination" (owner rulings 2026-10-21, DES_15:
// R1–R11 A; built straight into elementum.life, owner: "in one shot")
// ===================================================================
// Layout only: every word on these surfaces comes from the existing models
// and pages; nothing here authors reading content.
//
//   LeafReader   any long page read as cards (R2): tap the right two-thirds
//                to go on, the left third to go back; "Read it all as one
//                page" shows the page as it was. Units are picked by CSS
//                selector from the page's own DOM, so the pages themselves
//                (owned by the content sessions) are untouched.
//   AlbumHub     Your reading (R1, R4, R8, R10): identity strip, the wheel,
//                a read line, and teaser tiles sized by weight.
//   Balance      the opening of "How am I running?" (R11).
//   EnergyPager  sideways paging between the five energy pages (R5).
//   AcrossChart  the energy followed across the chart, closing its page.
//   ContinueCard "Continue reading" on Today (R3, R7).
// Read state lives in localStorage (per device), like the wheel view.
// ===================================================================

import { useEffect, useState } from 'react';
import { Dial, TypeChips, TypeLine, plateOf } from './MergedViews.jsx';
import { LifeLine } from './DepthViews.jsx';
import './v5.css';
import { DP2 } from '../../designPass.js';

import { markRead, markSeenReading, V5_SECTIONS } from './v5State.js';
import { LeafReader, ContinueCard, SECTION_ART, minutesOf, useReadMap } from './V5Reader.jsx';
import { InkDot } from './inkDot.jsx';

export { LeafReader, ContinueCard, SECTION_ART, markRead, InkDot };

// ── the album hub ──────────────────────────────────────────────────

// one tappable energy in the Grow and Release row: the ink dot with its function under it; a tap opens its card
function AskDot({ el, g, onEnergy, Use, need = false }) {
  const row = g.rows[el];
  return (
    <button type="button" className={`v5-askdot${need ? ' need' : ''}`} onClick={() => onEnergy(el)} aria-label={`${row.name}, your ${row.fn}: open its card`}>
      <InkDot el={el} size={38} Use={Use} /><small>{row.fn}</small>{need ? <em>Need</em> : null}
    </button>
  );
}

export function AlbumHub({ m, g, depth, positions, hourUnknown, sealSrc, condIcon, wheelTile, onRun, onEnergy, onOpen, onBirthChart, Use, DOM, typeOn = false, onFirstReading, onCircle, onOpenGuidance = null }) {
  const read = useReadMap();
  const [mins, setMins] = useState({});
  useEffect(() => {
    const t = setTimeout(() => {
      const o = {};
      ['run', 'domains', 'chapters', 'stars', 'blueprint'].forEach((s) => {
        const el = document.querySelector(`.jscreen[data-screen="${s}"] .lf-body`) || document.querySelector(`.jscreen[data-screen="${s}"] .padv2`);
        if (el) o[s] = minutesOf(el.textContent.length);
      });
      setMins(o);
    }, 400);
    return () => clearTimeout(t);
  }, [depth]);
  useEffect(() => { markSeenReading(); }, []);
  const first = g.first ? g.rows[g.first] : null;
  const ids = Object.keys(V5_SECTIONS).filter((k) => k !== 'energies' || true);
  const done = ids.filter((k) => read[k]).length;
  const left = ['run', 'domains', 'chapters', 'stars', 'blueprint'].filter((k) => !read[k]).reduce((a, k) => a + (mins[k] || 0), 0);
  const stamp = (k) => (read[k] ? <span className="v5-stamp" aria-label="Read">{m.stem}</span> : <span className="v5-unread" aria-label="Not read yet" />);
  const L = depth?.chapters; const S = depth?.stars; const Bp = depth?.blueprint; const dm = depth?.dm;
  const top = dm ? dm.pages.filter((p) => p.seats.length).slice(0, 2) : [];
  const tie = top.length === 2 && top[0].seats.length === top[1].seats.length;
  const chapName = L ? L.chapters.find((c) => c.key === L.gateNow)?.name.replace(/^The /, '') : '';
  return (
    <div className="v5-hub">
      <div className="v5-id">
        <span className="v5-idseal"><img src={sealSrc} alt="" /></span>
        {DP2 && typeOn && g.type && onFirstReading
          ? <button type="button" className="v5-idnm v5-iddoor" onClick={onFirstReading} aria-label={`${m.archetype}: read your Day Master`}><span className="kick">You are</span><b>{m.archetype}<Use id="ico-chev-r" /></b></button>
          : <div className="v5-idnm"><span className="kick">You are</span><b>{m.archetype}</b></div>}
        <span className="v5-idact">
          {onBirthChart ? <button type="button" className="mg-bchart" onClick={onBirthChart}>Birth chart ›</button> : null}
          {/* THE TYPE (M6 A): the Run chip carries the condition, so the pill steps down */}
          {typeOn && g.type ? null : <button type="button" className="role-pill cond mg-cpill" onClick={onRun}><Use id={condIcon} />{m.condition}</button>}
        </span>
      </div>
      {typeOn && g.type ? (
        <>
          <TypeLine g={g} className="v5-mani" />
          {/* owner 2026-12-01 (dev only): the four chips step down; the Grow and Release row sits under the wheel */}
          {DP2 ? null : <TypeChips m={m} g={g} Use={Use} InkDot={InkDot} stamp={(k) => (k === 'run' ? stamp('run') : k === 'needs' ? stamp('energies') : null)}
            doors={{ archetype: onFirstReading, run: onRun, mode: () => onEnergy(g.type.mode.el), needs: g.type.need ? () => onEnergy(g.type.need.el) : null }} />}
        </>
      ) : <p className="v5-mani">{m.manifesto}</p>}
      {wheelTile}
      {DP2 ? (
        <div className="cardstock v5-asktop">
          <span className="v5-ey">What does my chart ask for?</span>
          {g.balanced ? (
            <div className="v5-rx"><span className="v5-rxg"><span className="v5-rxl keep">{roleWord('keep')}</span><span className="v5-askrow">{m.els.map((r) => <AskDot key={r.el} el={r.el} g={g} onEnergy={onEnergy} Use={Use} />)}</span></span></div>
          ) : (
            <div className="v5-rx">
              <span className="v5-rxg"><span className="v5-rxl fric"><Use id="ar-down" />{roleWord('release')}</span><span className="v5-askrow">{g.ease.map((el) => <AskDot key={el} el={el} g={g} onEnergy={onEnergy} Use={Use} />)}</span></span>
              <span className="v5-rxg"><span className="v5-rxl cat"><Use id="ar-up" />{roleWord('grow')}</span><span className="v5-askrow">{g.seek.map((el) => <AskDot key={el} el={el} g={g} onEnergy={onEnergy} Use={Use} need={g.type?.need?.el === el} />)}</span></span>
            </div>
          )}
        </div>
      ) : null}
      <div className="v5-readline"><span>{done} of {ids.length} read</span><span className="v5-rlprog"><i style={{ width: `${(done / ids.length) * 100}%` }} /></span><span>{left ? `${left} min left` : done >= ids.length ? 'All read' : ''}</span></div>
      <div className="v5-bento">
        {/* THE TYPE (K3 A): the Run and Needs chips open these pages, so their two tiles step down */}
        {typeOn && g.type ? null : (<>
        <button type="button" className="v5-bt" onClick={onRun}>
          {stamp('run')}
          <span className="v5-ey">How am I running?</span>
          <span className="v5-dial"><Dial score={g.score} condition={g.condition} /></span>
          <span className="v5-ft"><span className="v5-ftt">{g.runShort}</span>{mins.run ? <em> · {mins.run} min</em> : null}</span>
        </button>
        {first ? (
          <button type="button" className="v5-bt" onClick={() => onEnergy(first.el)}>
            {stamp('energies')}
            <span className="v5-ey">Start here</span>
            <span className="v5-center"><InkDot el={first.el} size={54} Use={Use} /></span>
            <b className="v5-cl sm">{first.head}</b>
            <span className={`role-pill ${first.pole === 'friction' ? 'fric' : 'cat'}`}><Use id={first.pole === 'friction' ? 'ar-down' : 'ar-up'} />{roleWord(first.pole === 'friction' ? 'release' : 'grow', true)}</span>
          </button>
        ) : (
          <div className="v5-bt"><span className="v5-ey">Start here</span><span className="v5-ft">{g.rx}</span></div>
        )}
        </>)}
        {!g.balanced && !DP2 ? (
          <div className="v5-bt wide v5-asks">
            <span className="v5-ey">What does my chart ask for?</span>
            <div className="v5-rx">
              <span className="v5-rxg"><span className="v5-rxl fric"><Use id="ar-down" />{roleWord('release')}</span>{g.ease.map((el) => <button type="button" key={el} className="v5-rxb" onClick={() => onEnergy(el)} aria-label={`${g.rows[el].name}: open its sheet`}><InkDot el={el} size={30} Use={Use} /></button>)}</span>
              <span className="v5-rxg"><span className="v5-rxl cat"><Use id="ar-up" />{roleWord('grow')}</span>{g.seek.map((el) => (typeOn && g.type?.need?.el === el
                // N3 A (2026-10-27): the Needs chip is the door to the needed energy; its dot here is marked, not a second door
                ? <span key={el} className="v5-rxb need" aria-label={`${g.rows[el].name}: the energy you need`}><InkDot el={el} size={30} Use={Use} /><small>Need</small></span>
                : <button type="button" key={el} className="v5-rxb" onClick={() => onEnergy(el)} aria-label={`${g.rows[el].name}: open its sheet`}><InkDot el={el} size={30} Use={Use} /></button>))}</span>
            </div>
          </div>
        ) : null}
        {typeOn && g.type ? (
          <button type="button" className="v5-bt wide v5-circle" onClick={onCircle} disabled={!onCircle}>
            <span className="v5-ey">Your circle</span>
            <b className="v5-cl sm">{g.type.circle.head}</b>
            <span className="v5-cir">
              {g.type.circle.fuel.length ? <span><small>Fuel</small><span className="cp">{g.type.circle.fuel.map((x) => <img key={x.stem} src={plateOf(x.stem)} alt={x.archetype} />)}</span><em>{g.type.circle.fuel.map((x) => `${x.archetype.replace(/^The /, '')}s`).join(' & ')}</em></span> : null}
              <span><small>Bond</small><span className="cp"><img src={plateOf(g.type.circle.bond.stem)} alt="" /></span><em>{g.type.circle.bond.archetype}</em></span>
              <span><small>Mirror</small><span className="cp"><img src={plateOf(m.stem)} alt="" /></span><em>{m.archetype.replace(/^The /, '')}s</em></span>
            </span>
            <span className="v5-ft">{g.type.circle.cta}<span className="readcirc sm"><Use id="ico-arrow-r" /></span></span>
          </button>
        ) : null}
        {/* Beta 1 (owner GD1 A, 2026-12-01): the four readings live in Guidance. Your reading keeps one door to them */}
        {onOpenGuidance && dm ? (
          <button type="button" className="v5-bt wide art v5-door" onClick={onOpenGuidance}>
            <span className="v5-art" style={{ backgroundImage: `url('${SECTION_ART.domains}')` }} />
            <span className="v5-ey">Your life, read from your chart</span>
            <b className="v5-cl">Domains, Life Chapters, Stars and your Blueprint</b>
            <span className="v5-ft">In Guidance<span className="readcirc sm"><Use id="ico-arrow-r" /></span></span>
          </button>
        ) : (<>
        {dm ? (
          <button type="button" className="v5-bt wide tall art" onClick={() => onOpen('domains')}>
            <span className="v5-art" style={{ backgroundImage: `url('${SECTION_ART.domains}')` }} />{stamp('domains')}
            <span className="v5-ey">Your domains</span>
            <b className="v5-cl">{(tie ? frame('code.DomainsViews.claim', 'pair', { first: `${top[0].domain}`, second: `${top[1].domain}` }) : frame('code.DomainsViews.claim', 'single', { domain: `${top[0]?.domain}` })).replace(/\.$/, '')}</b>
            <span className="v5-doms">{dm.pages.map((p) => <span key={p.domain} className={top.includes(p) ? 'hv' : ''}><Use id={DOM[p.domain] || 'dom-career'} />{p.domain}</span>)}</span>
            <span className="v5-ft">{mins.domains ? `${mins.domains} min` : ''}<span className="readcirc sm"><Use id="ico-arrow-r" /></span></span>
          </button>
        ) : null}
        {L ? (
          <button type="button" className="v5-bt wide tall art" onClick={() => onOpen('chapters')}>
            <span className="v5-art" style={{ backgroundImage: `url('${SECTION_ART.chapters}')` }} />{stamp('chapters')}
            <span className="v5-ey">Your life chapters</span>
            <b className="v5-cl">{nodes(frame('code.JourneyStage.v5Next'), { chapter: chapName })}{L.current ? frame('code.JourneyStage.decade_clause', '-', { an: /^[AEIOU]/.test(L.current.persona) ? 'an' : 'a', persona: L.current.persona }) : ''}</b>
            <span className="v5-life"><LifeLine positions={positions} age={L.age} hourUnknown={hourUnknown} /></span>
            <span className="v5-ft">{mins.chapters ? `${mins.chapters} min` : ''}<span className="readcirc sm"><Use id="ico-arrow-r" /></span></span>
          </button>
        ) : null}
        {S ? (
          <button type="button" className="v5-bt tall art" onClick={() => onOpen('stars')}>
            <span className="v5-art" style={{ backgroundImage: `url('${SECTION_ART.stars}')` }} />{stamp('stars')}
            <span className="v5-ey">Your stars</span>
            <b className="v5-cl sm">{S.claim.text}</b>
            <span className="v5-ft">{mins.stars ? `${mins.stars} min` : ''}<span className="readcirc sm"><Use id="ico-arrow-r" /></span></span>
          </button>
        ) : null}
        {Bp ? (
          <button type="button" className="v5-bt tall art" onClick={() => onOpen('blueprint')}>
            <span className="v5-art" style={{ backgroundImage: `url('${SECTION_ART.blueprint}')` }} />{stamp('blueprint')}
            <span className="v5-ey">Your blueprint</span>
            <b className="v5-cl sm">{Bp.title.replace(/ · .*/, '')}<span className="v5-zh"> · {Bp.zh}</span></b>
            <span className="v5-ft"><span className="role-pill core">Advisor</span><span className="readcirc sm"><Use id="ico-arrow-r" /></span></span>
          </button>
        ) : null}
        </>)}
      </div>
    </div>
  );
}

// ── "How am I running?" opens on the balance (R11) ─────────────────
export function Balance({ m, g, sealSrc, fnNoun, Use }) {
  const adds = m.els.filter((r) => [fnName('body'), fnName('mind')].includes(fnNoun(r)));
  const spends = m.els.filter((r) => !adds.includes(r));
  const over = g.condition === 'Overfueled'; const under = g.condition === 'Underfueled';
  const tone = (side) => (over ? (side === 'adds' ? 'fric' : 'cat') : under ? (side === 'adds' ? 'cat' : 'fric') : 'cond');
  const side = (rows, k, label) => (
    <div className={`v5-bside ${tone(k)}`}>
      <span className="v5-blab">{label}</span>
      <span className="v5-bdots">{rows.map((r) => <InkDot key={r.el} el={r.el} size={Math.round(26 + (r.presence / 100) * 30)} Use={Use} label={`${r.name} ${r.presence}%`} />)}</span>
      <span className="v5-bnames">{rows.map((r) => `${fnNoun(r)} ${r.presence}%`).join(' · ')}</span>
    </div>
  );
  return (
    <div className="v5-balance" aria-label="What adds to you, and what spends you">
      {side(adds, 'adds', 'Adds to you')}
      <div className="v5-bmid"><img src={sealSrc} alt="" /><Dial score={g.score} condition={g.condition} /></div>
      {side(spends, 'spends', 'Spends you')}
    </div>
  );
}

// ── the energy pager (R5) ──────────────────────────────────────────
export function EnergyPager({ order, el, names, onGo, Use }) {
  const i = order.indexOf(el);
  const prev = order[(i + order.length - 1) % order.length];
  const nxt = order[(i + 1) % order.length];
  return (
    <div className="v5-pager">
      <button type="button" onClick={() => onGo(prev)} aria-label={`Previous energy: ${names[prev]}`}><Use id="ico-chev-l" />{names[prev]}</button>
      <span className="v5-pdots" aria-label={`${i + 1} of ${order.length}`}>{order.map((e) => <i key={e} className={e === el ? 'on' : ''} style={e === el ? { background: `var(--${e}Deep)` } : undefined} />)}</span>
      <button type="button" onClick={() => onGo(nxt)} aria-label={`Next energy: ${names[nxt]}`}>{names[nxt]}<Use id="ico-chev-r" /></button>
    </div>
  );
}
export function useSwipe(ref, onLeft, onRight) {
  useEffect(() => {
    const n = ref.current; if (!n) return undefined;
    let x0 = null; let y0 = null;
    const down = (e) => { const t = e.touches ? e.touches[0] : e; x0 = t.clientX; y0 = t.clientY; };
    const up = (e) => {
      if (x0 === null) return; const t = e.changedTouches ? e.changedTouches[0] : e;
      const dx = t.clientX - x0; const dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) { if (dx < 0) onLeft(); else onRight(); }
    };
    n.addEventListener('touchstart', down, { passive: true }); n.addEventListener('touchend', up);
    return () => { n.removeEventListener('touchstart', down); n.removeEventListener('touchend', up); };
  }, [ref, onLeft, onRight]);
}

// ── the energy, followed across the chart ──────────────────────────
export function AcrossChart({ name, L, today, Use, onChapters, onToday }) {
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s);
  const dec = L?.strip ? L.strip.filter((s) => cap(s.el) === name) : [];
  const t = today || {};
  const hits = [['day', frame('code.V5Views.AcrossChart', 'period_day'), t.day], ['month', frame('code.V5Views.AcrossChart', 'period_month'), t.month], ['year', frame('code.V5Views.AcrossChart', 'period_year'), t.year]].filter(([, , e]) => e && cap(e) === name);
  if (!dec.length && !hits.length) return null;
  return (
    <div className="cardstock el-tease v5-across">
      <span className="laylab">{nodes(frame('code.V5Views.AcrossChart', 'head'), { NAME: name.toUpperCase() })}</span>
      {dec.length ? (
        <button type="button" className="v5-arow" onClick={onChapters}>
          <span className="v5-alab">{frame('code.V5Views.AcrossChart', 'comes')}</span>
          {/* LCV2 (owner 2026-12-03): "the user won't be able to understand these represent age". Under the switch the row says AGE,
              and the line under it says "from age". The live wording is unchanged. */}
          <span className={`v5-aval${DP2 ? ' aged' : ''}`}>{DP2 ? <em className="v5-aage">{frame('code.V5Views.AcrossChart', 'age')}</em> : null}{L.strip.map((s) => <span key={s.startAge} className={cap(s.el) === name ? 'on' : ''}><InkDot el={s.el.toLowerCase()} size={cap(s.el) === name ? 26 : 18} Use={Use} /><small>{s.startAge}</small></span>)}</span>
          <span className="v5-anote">{DP2
            ? (dec.length === 1 ? frame('code.V5Views.AcrossChart', 'decade_one_aged', { age: dec[0].startAge, element: name }) : frame('code.V5Views.AcrossChart', 'decade_many_aged', { ages: dec.map((d) => d.startAge).join(', ').replace(/, ([^,]*)$/, ' and $1'), element: name }))
            : (dec.length === 1 ? frame('code.V5Views.AcrossChart', 'decade_one', { age: dec[0].startAge, element: name }) : frame('code.V5Views.AcrossChart', 'decade_many', { ages: dec.map((d) => d.startAge).join(', ').replace(/, ([^,]*)$/, ' and $1'), element: name }))}</span>
        </button>
      ) : null}
      {hits.length ? (
        <button type="button" className="v5-arow" onClick={onToday}>
          <span className="v5-alab">{frame('code.V5Views.AcrossChart', 'returns')}</span>
          <span className="v5-anote">{loose(nodes(frame('code.V5Views.AcrossChart', hits.length > 1 ? 'returns_many' : 'returns_one'), { periods: hits.map(([, l]) => l).join(', ').replace(/, ([^,]*)$/, ' and $1'), element: name }))}</span>
        </button>
      ) : null}
    </div>
  );
}

import { fnName, roleWord, nodes, frame, loose } from './journeyWords.js';
