// ===================================================================
// ELEMENTUM · compatibility, Beta 1  (PR1 · UI-A · dev only)
// ===================================================================
// Owner, 2026-12-03 (UI-A, ruled A): "For a hub/catalogue page, we use
// tiles and thumbnails to section out each reading or function taps ...
// Reading content should not be stacked together box by box ... For
// reading pages ... let the text lay on the background and the
// illustrations blend into the background like texts writing on paper.
// We only introduce boxes for a group of visual information of data
// when necessary." Then: "redesign the ... compatibility from cards and
// boxes to this new tile and paper design direction".
//
//   the door        a hub: the person already joined as a tile (their
//                   sign, their name, the number) and one tile to add
//                   someone
//   the reveal      a catalogue: the two signs and the number in its
//                   brush ring, then two tiles
//   tile 1          how you two fit: the pair's painting as a thumbnail,
//                   the headline, the tie between the two Day Masters
//                   drawn as the bleed and the cut. It opens the written
//                   reading on paper
//   tile 2          the seven measures in one ink panel. It opens each
//                   measure in words
//
// The tie between two Day Masters is the relation mark itself (EP3 A:
// the giver's colour runs into the one it feeds, the shaper takes a
// clean crescent out of the one it shapes), built here with two stem
// signs on the shared classes of journey/relationMark.css, so the
// owner's loops (MO1) play on compatibility too. A match is the two
// signs side by side, each breathing.
// UX-R1 holds: nothing on these pages explains the system. What a
// measure was read from sits behind the Advisor door only.
//
// LS1, LS2 (owner 2026-12-03): "avoid scroll down to new sections ...
// apply a different approach such as page by page reading journey ...
// treat each reading section with the same significance so the user
// cannot omit them". Both readings are read page by page through the
// card reader (journey/V5Reader.jsx). One section is one page, and no
// passage is cut by a page.
//   how you two fit       the opening (painting, name, headline, the
//                         tie) · the reading, or for Free the teaser
//                         and its one button
//   how you two measure   the seven marks in the one box · the five
//                         levels, three and two to a page, each with
//                         its stroke · the two threads on a page of
//                         their own · behind these measures (the
//                         Advisor door and the Codex row)
// No reading words are written here.
// ===================================================================
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../shared/icons';
import StemSeal, { stemSealSrc } from '../../shared/StemSeal.jsx';
import { BrushLevel, ThreadEnds, ThreadBead, BrushRing } from '../../shared/InkMarks.jsx';
import { compatArt, useArtSrc } from '../../journey/inkArt.jsx';
import { LeafReader } from '../../journey/V5Reader.jsx';
import { CmIcon } from './compatMeasureIcons.jsx';
import { useCircle, seatOf, CircleSeats } from './CompatCircle.jsx';
import '../../journey/relationMark.css';
import { viewTurn } from '../../shared/viewTurn.js'; import { unit as dev } from '../../../content/readingContentDev.js';   // B26 G4: this page is the design pass's only, so its words come through the door of the dev part, read inside functions only

const tileKey = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
// MMR-3 A (owner 2026-12-03): the ring's number is computed from the five measures (engine/compatMetrics.js ringNumber),
// so the number and the measures never disagree. A result with no measures keeps the older table's number.
const ringOf = (r) => r?.metrics?.number ?? r?.score;
// the card reader draws its two arrows through a sprite `Use`. Here they come from the shared icon set
const Use = ({ id }) => <Icon id={id} size={15} color="currentColor" />;
// where the two stand on a measure
// CM3 (owner 2026-12-03, ruled): "Chemistry, Comfort, Trust, Growth, Lasting, plus who gives and who leads". Five
// levels and two threads between the two people, all from engine/compatMetrics.js `bars`. The same seven drive the
// reveal's tile and the reading.
const WHERE = ['', 'You, clearly', 'You, a little', 'Even', 'Them, a little', 'Them, clearly'];   // the stand of each level of a thread: the member of THREAD_STAND (a key, Q35), its words read from the content file
const stand = (b) => (b.kind === 'style' ? dev('code.CompatB1.WHERE', WHERE[b.level] || 'Even') : dev('code.MetricBars.stand_words', String(b.level), 'trait'));
// a thread said in plain words, for the headline: "You give more." "They lead."
const FORM = { gives: 'give', leads: 'lead' };   // the two threads the headline can say (keys of the frames you_give, they_give, you_lead, they_lead)
const head = (form, values) => dev('code.CompatB1.measuresHead', 'one', form, '-', values ? { values } : undefined); const say = (b) => head(`${b.level < 3 ? 'you' : 'they'}_${FORM[b.key]}`);
// the headline of the measures, from the data and in plain words. The two threads when they lean ("You give more.
// They lead."), one thread and the highest level when only one leans, and the highest and lowest level when neither does.
function measuresHead(bars) {
  const levels = bars.filter((b) => b.kind !== 'style');
  const lean = bars.filter((b) => b.kind === 'style' && FORM[b.key] && b.level !== 3);
  if (!levels.length) return lean.length ? lean.map(say).join(' ') : head('even_between');
  const top = levels.reduce((x, b) => (b.level > x.level ? b : x), levels[0]);
  const low = levels.reduce((x, b) => (b.level < x.level ? b : x), levels[0]);
  if (lean.length >= 2) return lean.slice(0, 2).map(say).join(' ');
  if (lean.length === 1) return `${say(lean[0])} ${head('highest', { label: top.label })}`;
  return top.level === low.level ? head('even') : head('top_low', { top: top.label, low: low.label });
}
// a fact reads on the page only when it speaks of the two lives and not of the system (UX-R1). The rest is Advisor's.
const SYSTEM = /branch|stem|element|polarit|seats?\b|peach|sign\b/i;
const plainFact = (b) => (b.facts || []).find((f) => !SYSTEM.test(f)) || null;

// ── the tie between the two Day Masters: the bleed and the cut ──
// The one who acts stands on the left. Feeding runs its colour across. Shaping takes a crescent.
const TIE = {
  'you-generate': { left: 'user', verb: 'feeds' },   // the keys of the tie (Q35). Its sign and its words are read from the content file by the relation
  'they-generate': { left: 'other', verb: 'feeds' },
  'you-control': { left: 'user', verb: 'shapes' },
  'they-control': { left: 'other', verb: 'shapes' },
  same: { left: 'user', verb: 'matches' },
};
export function PairMark({ r, size = 'md', labels = true }) {
  const rel = TIE[r.relation] ? r.relation : 'same'; const t = TIE[rel]; const said = dev('code.CompatB1.TIE', rel, 'said'); const zh = dev('code.CompatB1.TIE', rel, 'sign');
  // the numbers are the relation mark's own (RelationMark in journey/EnergyJourney.jsx), so the two read as one mark
  const k = size === 'sm' ? 30 : size === 'lg' ? 64 : 46;
  const a = t.left === 'user' ? r.user : r.other; const b = t.left === 'user' ? r.other : r.user;
  const ov = Math.round(k * 0.3); const gap = Math.round(k * 0.34);
  const cut = `radial-gradient(circle ${k / 2 + 2}px at ${ov - k / 2}px 50%, transparent 97%, #000 100%)`;
  const who = (p) => (p === r.user ? 'you' : 'them');
  const sign = (p) => <span className="rm-sign you" style={{ width: k, height: k }}><img src={stemSealSrc(p.stem)} alt="" style={{ width: k + 8, height: k + 8 }} /></span>;
  const whoRow = (w) => (labels ? <span className="cmp-pm-who" style={{ width: w }}><small className={who(a) === 'you' ? 'you' : ''}>{who(a)}</small><small className={who(b) === 'you' ? 'you' : ''}>{who(b)}</small></span> : null);
  // a match: the two signs side by side, each breathing
  if (t.verb === 'matches') {
    const near = Math.round(k * 0.08);
    return (
      <span className={`rm rmB rm-${size} same`} role="img" aria-label={said} style={{ '--rm-k': `${k}px` }}>
        <span className="rmB-pair" style={{ height: k }}>
          <span className="rm-breath">{sign(a)}</span>
          <span className="rm-breath" style={{ marginLeft: near }}>{sign(b)}</span>
        </span>
        {whoRow(2 * k + near)}
        <span className="rm-cap"><b aria-hidden="true">{zh}</b><em>{said}</em></span>
      </span>
    );
  }
  const feeds = t.verb === 'feeds';
  return (
    <span className={`rm rmB rm-${size} ${feeds ? 'feeds' : 'shapes'} by-${String(a.element).toLowerCase()}`} role="img" aria-label={said} style={{ '--rm-k': `${k}px` }}>
      <span className="rmB-pair" style={{ height: k }}>
        {feeds ? <i className="rmB-bleed" style={{ left: k * 0.3, width: k * 1.55 + gap, height: k * 0.7 }} /> : null}
        <span className="rmB-a">{sign(a)}</span>
        <span className="rmB-b" style={feeds ? { marginLeft: gap } : { marginLeft: -ov }}>
          <span className="rmB-bi" style={feeds ? undefined : { WebkitMaskImage: cut, maskImage: cut }}>{sign(b)}</span>
          {feeds ? null : <i className="rmB-fx" aria-hidden="true" />}
        </span>
      </span>
      {whoRow(feeds ? 2 * k + gap : 2 * k - ov)}
      <span className="rm-cap"><b aria-hidden="true">{zh}</b><em>{said}</em></span>
    </span>
  );
}

// ── the seven measures as one ink panel: a stroke for how much, a bead on a thread between You and Them ──
// The two threads are set off from the five levels by a hairline, and their two ends are named once, over the first.
function PairBars({ bars }) {
  const firstThread = bars.findIndex((b) => b.kind === 'style');
  return (
    <div className="cmp-bars ink-rows" role="list" aria-label="How the two of you measure">
      {bars.map((b, i) => (b.kind === 'style' ? (
        <div key={b.key} className={`ink-row style${i === firstThread ? ' first' : ''}`} role="listitem" aria-label={`${b.label}: ${stand(b)}`}>
          <span className="ink-lab"><CmIcon k={b.key} />{b.label}</span>
          <span className="cmp-thread">
            {i === firstThread ? <span className="ink-ends cmp-endsrow" aria-hidden="true"><span>{b.ends[0]}</span><span>{b.ends[1]}</span></span> : null}
            <ThreadBead at={b.level} />
          </span>
        </div>
      ) : (
        <div key={b.key} className="ink-row" role="listitem" aria-label={dev('code.MetricBars.stand_words', 'frame', 'aria.level', '-', { values: { label: b.label, n: b.level } })}>
          <span className="ink-lab"><CmIcon k={b.key} />{b.label}</span><BrushLevel level={b.level} />
        </div>
      )))}
    </div>
  );
}

function Back({ label, onBack }) {
  return <button type="button" className="cmp-back" onClick={onBack}><Icon id="ico-chev-l" size={14} color="currentColor" />{label}</button>;
}
// a lock is a line and one button, never a box
function Lock({ what, cta, onUnlock }) {
  return (
    <div className="cmp-lock">
      <p className="paper-p">{what}</p>
      <button type="button" className="cmp-lockgo" onClick={onUnlock}><Icon id="ico-lock" size={13} color="currentColor" />{cta}</button>
    </div>
  );
}
const Go = () => <span className="cmp-go" aria-hidden="true"><Icon id="ico-arrow-r" size={14} color="currentColor" /></span>; const cta = () => { const w = String(dev('tpl_type · circle', 'one', 'cta') ?? '').split(' '); return [w.slice(0, 2).join(' '), w.slice(2).join(' ')]; };   // the door's headline, broken after its second word as before

export default function CompatB1({ result, tier, onAdd, onUnlock, onUpgradeAdvisor, onOpenCodex }) {
  const r = result;
  const circle = useCircle();   // CMD1: the reader's own three matches, the door's hook
  const [view, setView] = useState(r ? 'reveal' : 'door');   // 'door' the hub · 'reveal' the catalogue · 'fit' the reading · 'meas' the measures
  const [why, setWhy] = useState(false);
  const ref = useRef(null);
  const art = useArtSrc(r ? compatArt(r.user.element, r.other.element) : null, null);
  // a new page opens at its top
  useEffect(() => { let p = ref.current; while (p) { if (p.scrollTop) p.scrollTop = 0; p = p.parentElement; } }, [view]);
  // a turned page opens at its top too. The card reader resets the journey's scroller, which is not the one this page sits in
  useEffect(() => {
    const body = ref.current?.querySelector('.lf-body'); if (!body) return undefined;
    const toTop = () => { let p = ref.current; while (p) { if (p.scrollTop) p.scrollTop = 0; p = p.parentElement; } };
    const mo = new MutationObserver(toTop);
    mo.observe(body, { attributes: true, attributeFilter: ['data-lf-off'], subtree: true });
    return () => mo.disconnect();
  }, [view]);
  const open = (v) => { const f = () => { setWhy(false); setView(v); }; if (!viewTurn('open', f)) f(); };   // MO2: the reveal and its readings melt into each other
  const seeker = tier !== 'free'; const adv = tier === 'advisor';

  // ── the door: a hub of tiles ──
  if (!r || view === 'door') {
    return (
      <main className={`cmp cmp-door${r ? ' has' : ''}`} ref={ref}>
        <div className="cmp-hero" aria-hidden="true" />
        <div className="cmp-doorhead">
          <span className="cmp-ey line">Your Circle</span>
          <h1>{cta()[0]}<br />{cta()[1]}</h1>
        </div>
        {r ? (
          <div role="button" tabIndex={0} className="cmp-tile cmp-person" onClick={() => open('reveal')} onKeyDown={tileKey(() => open('reveal'))} aria-label={`${r.name}, ${r.other.archetype}. ${ringOf(r)} percent. Open the reading of the two of you`}>
            <StemSeal stem={r.other.stem} size={62} style={{ flex: 'none', margin: '-2px 0 -2px -4px' }} />
            <span className="cmp-ptxt"><span className="cmp-ey">{r.name} · {r.other.label}{seatOf(circle, r.other.stem) ? ` · your ${seatOf(circle, r.other.stem)}` : ''}</span><b>{r.other.archetype}</b><small>{r.archetype}</small></span>
            <BrushRing size={50}><span className="cmp-num sm"><b>{ringOf(r)}</b><small>%</small></span></BrushRing>
            <Go />
          </div>
        ) : (
          <p className={`cmp-lede${circle ? ' seats' : ''}`}>In the old rite of hé hūn, two birth charts are laid side by side to see where their energies nourish, where they clash, and what the bond asks of each of you.</p>
        )}
        <div role="button" tabIndex={0} className={`cmp-tile cmp-add${r ? ' slim' : circle ? ' seats' : ''}`} onClick={onAdd} onKeyDown={tileKey(onAdd)} aria-label={r ? 'Add someone else' : circle ? `${circle.head}. Add someone and see which seat they take` : 'Begin the joining'}>
          <span className="cmp-trow"><span className="cmp-ey">{r ? 'Add someone else' : circle ? 'Who your chart looks for' : 'Add someone'}</span><Go /></span>
          <b className="cmp-thead">{r ? 'Begin another joining' : circle ? circle.head : 'Begin the joining'}</b>
          {/* CMD1 (owner 2026-12-03): the three step circles are gone. The reader's own three matches are the hook. */}
          {r ? null : circle ? (
            <>
              <CircleSeats circle={circle} />
              <span className="cmp-hook">Is one of them already in your life? Add someone and see which seat they take.</span>
            </>
          ) : (
            <span className="cmp-rite">
              <span><span className="g">我</span><small>Your eight characters</small></span>
              <span><span className="g">彼</span><small>Their birth, offered</small></span>
              <span><span className="g">缘</span><small>The reading of two</small></span>
            </span>
          )}
          <span className="cmp-tfoot">{!r && circle ? 'Two minutes · your chart stays private' : 'A two-minute rite · your chart stays private'}</span>
        </div>
      </main>
    );
  }

  const bars = r.metrics?.bars || [];
  const levels = bars.filter((b) => b.kind !== 'style');
  const threads = bars.filter((b) => b.kind === 'style');
  const head = bars.length ? measuresHead(bars) : '';
  const meets = `${r.user.element} meets ${r.other.element}`;
  const noHour = r.metrics && r.metrics.hourUsed === false;

  // ── reading 1: how you two fit, page by page (paper: the painting melts in, the words lie on the ground) ──
  if (view === 'fit') {
    const sents = String(r.reading || '').match(/[^.!?]+[.!?]+/g) || [];
    return (
      <main className="cmp cmp-page cmp-read" ref={ref}>
        <Back label={`${r.archetype} · How you fit`} onBack={() => open('reveal')} />
        <LeafReader id="compat-fit" title={r.archetype} track={false} units=".cmp-leaf" minChars={200} Use={Use}
          next={bars.length ? { label: 'The measures', title: 'How you two measure', onGo: () => open('meas') } : null}>
          {/* page 1, the opening: the pair's painting, the name of the bond, its headline and the tie */}
          <section className="cmp-leaf paper">
            {art.painted ? <img className="paper-art" src={art.src} alt="" /> : null}
            <span className="paper-ey">You and {String(r.name).toLowerCase()} · {meets}</span>
            <h1 className="paper-h">{r.archetype}</h1>
            {r.headline ? <p className="paper-lead">{r.headline}</p> : null}
            <PairMark r={r} size="lg" />
          </section>
          {/* page 2: the written reading. Free reads the teaser and its one button here */}
          <section className="cmp-leaf paper cmp-leaf-read">
            <span className="paper-ey">The reading</span>
            {seeker ? (
              <>
                {sents.length ? <p className="paper-lead">{sents[0].trim()}</p> : null}
                {sents.length > 1 ? <p className="paper-p">{sents.slice(1).join(' ').trim()}</p> : null}
              </>
            ) : (
              <>
                <p className="paper-lead">{r.teaser}</p>
                <Lock what="The full reading of the two of you opens with Seeker." cta="Read the bond with Seeker" onUnlock={onUnlock} />
              </>
            )}
            {art.painted ? <img className="paper-art cmp-footart" src={art.src} alt="" /> : null}
          </section>
        </LeafReader>
      </main>
    );
  }

  // ── reading 2: the measures, page by page (the seven marks in the one box, the five levels, the two threads, the doors) ──
  if (view === 'meas') {
    // the five levels three and two to a page, then the two threads on a page of their own
    const levelPages = []; for (let k = 0; k < levels.length; k += 3) levelPages.push(levels.slice(k, k + 3));
    return (
      <main className="cmp cmp-page cmp-read" ref={ref}>
        <Back label={`${r.archetype} · The measures`} onBack={() => open('reveal')} />
        <LeafReader id="compat-meas" title="How you two measure" track={false} units=".cmp-leaf" minChars={200} Use={Use}>
          {/* page 1, the opening: the seven marks together, the one box */}
          <section className="cmp-leaf paper">
            <span className="paper-ey">You and {String(r.name).toLowerCase()} · {meets}</span>
            <h1 className="paper-h">How you two measure</h1>
            {head ? <p className="paper-lead">{head}</p> : null}
            <div className="paper-data"><PairBars bars={bars} /></div>
            {noHour ? <p className="cmp-note">Read without the Hour, since one birth hour is not known.</p> : null}
          </section>
          {/* the five levels, three and two to a page: its name, where the two stand, its stroke, and the one plain line it has */}
          {levelPages.map((g, n) => (
            <section key={g[0].key} className="cmp-leaf paper">
              <span className="paper-ey">Each measure{levelPages.length > 1 ? ` · ${n + 1} of ${levelPages.length}` : ''}</span>
              <div className="cmp-measures">
                {g.map((b) => (
                  <div key={b.key} className="cmp-m" role="group" aria-label={`${b.label}: ${stand(b)}`}>
                    <div className="cmp-mhead"><h2 className="paper-h2"><CmIcon k={b.key} size={20} />{b.label}</h2><small>{stand(b)}</small></div>
                    <div className="cmp-mmark" aria-hidden="true"><BrushLevel level={b.level} /></div>
                    {plainFact(b) ? <p className="paper-p">{plainFact(b)}.</p> : null}
                  </div>
                ))}
              </div>
            </section>
          ))}
          {/* the two threads on a page of their own: the question, where the two stand in words, the thread drawn large.
              No sentence is written for a thread yet, so none is shown */}
          {threads.length ? (
            <section className="cmp-leaf paper">
              <span className="paper-ey">Between the two of you</span>
              <div className="cmp-measures">
                {threads.map((b) => (
                  <div key={b.key} className="cmp-m thread" role="group" aria-label={`${b.label}: ${stand(b)}`}>
                    <div className="cmp-mhead"><h2 className="paper-h2"><CmIcon k={b.key} size={20} />{b.label}</h2><small>{stand(b)}</small></div>
                    <div className="cmp-mmark thread" aria-hidden="true"><ThreadEnds at={b.level} ends={b.ends} /></div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
          {/* the closing page: what the measures were read from (Advisor), and the terms (the Codex) */}
          <section className="cmp-leaf paper">
            <div className="cmp-behind">
              <span className="paper-ey">Behind these measures</span>
              <button type="button" className="cmp-row door" aria-expanded={adv ? why : undefined} onClick={() => (adv ? setWhy((v) => !v) : onUpgradeAdvisor())}>
                <span className="cmp-seal" aria-hidden="true">解</span>
                <span className="cmp-rowtxt"><b>How each measure was read from your two charts</b><small>The seats and the signs behind the seven measures{adv ? '' : '. With Advisor'}</small></span>
                <span className={`cmp-rowgo${adv && why ? ' open' : ''}`} aria-hidden="true"><Icon id={adv ? 'ico-chev-r' : 'ico-lock'} size={14} color="currentColor" /></span>
              </button>
              {onOpenCodex ? (
                <button type="button" className="cmp-row door" onClick={() => onOpenCodex('clashescombos')}>
                  <span className="cmp-seal" aria-hidden="true">典</span>
                  <span className="cmp-rowtxt"><b>{dev('code.AlmanacViews.CODEX_NOTE', 'door', 'label')}</b><small>{dev('code.AlmanacViews.CODEX_NOTE', 'Clashes & Combinations')}</small></span>
                  <span className="cmp-rowgo" aria-hidden="true"><Icon id="ico-arrow-r" size={14} color="currentColor" /></span>
                </button>
              ) : null}
            </div>
            {!(adv && why) && art.painted ? <img className="paper-art cmp-footart" src={art.src} alt="" /> : null}
            {adv && why ? (
              <div className="cmp-why">
                <span className="paper-ey">Read from {r.user.stem} and {r.other.stem}</span>
                {bars.map((b) => (
                  <div key={b.key} className="cmp-whyrow"><b><CmIcon k={b.key} size={15} />{b.label}</b><ul>{(b.facts || []).map((f) => <li key={f}>{f}</li>)}</ul></div>
                ))}
              </div>
            ) : null}
          </section>
        </LeafReader>
      </main>
    );
  }

  // ── the reveal: a catalogue. The two signs and the number, then two tiles ──
  const who = (label, p) => (
    <div className="cmp-who"><span className="cmp-lab">{label}</span><StemSeal stem={p.stem} size={64} /><b>{p.archetype}</b><small>{p.label}</small></div>
  );
  return (
    <main className="cmp cmp-cat" ref={ref}>
      <Back label="Your Circle" onBack={() => open('door')} />
      <div className="cmp-pair">{who('You', r.user)}<BrushRing size={58}><span className="cmp-num"><b>{ringOf(r)}</b><small>%</small></span></BrushRing>{who(r.name, r.other)}</div>
      <div className="cmp-bond"><span>{meets}</span><h1>{r.archetype}</h1></div>
      <div role="button" tabIndex={0} className={`cmp-tile cmp-tile-fit${art.painted ? ' painted' : ''}`} onClick={() => open('fit')} onKeyDown={tileKey(() => open('fit'))} aria-label={`How you two fit: ${r.headline || r.archetype}. Read the bond`}>
        {art.painted ? <span className="cmp-thumb" style={{ backgroundImage: `url('${art.src}')` }} aria-hidden="true" /> : null}
        <span className="cmp-tbody">
          <span className="cmp-trow"><span className="cmp-ey">How you two fit</span><Go /></span>
          <b className="cmp-thead">{r.headline || r.archetype}</b>
          <PairMark r={r} size="sm" labels={false} />
        </span>
      </div>
      {bars.length ? (
        <div role="button" tabIndex={0} className="cmp-tile cmp-tile-meas" onClick={() => open('meas')} onKeyDown={tileKey(() => open('meas'))} aria-label="How you two measure. Read each measure">
          <span className="cmp-trow"><span className="cmp-ey">How you two measure</span><Go /></span>
          <b className="cmp-thead sm">{head}</b>
          <PairBars bars={bars} />
        </div>
      ) : null}
    </main>
  );
}
