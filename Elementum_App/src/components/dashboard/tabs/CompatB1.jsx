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
//   tile 2          the six measures in one ink panel. It opens each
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
// No reading words are written here.
// ===================================================================
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../shared/icons';
import StemSeal, { stemSealSrc } from '../../shared/StemSeal.jsx';
import { BrushLevel, ThreadEnds, BrushRing } from '../../shared/InkMarks.jsx';
import { compatArt, useArtSrc } from '../../journey/inkArt.jsx';
import '../../journey/relationMark.css';

const tileKey = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
// where the two stand on a measure
const stand = (b) => (b.kind === 'style' ? (b.level < 3 ? 'You give more' : b.level > 3 ? 'They give more' : 'Even') : `${b.level} of 5`);
// a fact reads on the page only when it speaks of the two lives and not of the system (UX-R1). The rest is Advisor's.
const SYSTEM = /branch|stem|element|polarit|seats?\b|peach|sign\b/i;
const plainFact = (b) => (b.facts || []).find((f) => !SYSTEM.test(f)) || null;

// ── the tie between the two Day Masters: the bleed and the cut ──
// The one who acts stands on the left. Feeding runs its colour across. Shaping takes a crescent.
const TIE = {
  'you-generate': { left: 'user', verb: 'feeds', zh: '生', said: 'You feed them' },
  'they-generate': { left: 'other', verb: 'feeds', zh: '生', said: 'They feed you' },
  'you-control': { left: 'user', verb: 'shapes', zh: '克', said: 'You shape them' },
  'they-control': { left: 'other', verb: 'shapes', zh: '克', said: 'They shape you' },
  same: { left: 'user', verb: 'matches', zh: '比', said: 'You match' },
};
export function PairMark({ r, size = 'md', labels = true }) {
  const t = TIE[r.relation] || TIE.same;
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
      <span className={`rm rmB rm-${size} same`} role="img" aria-label={t.said} style={{ '--rm-k': `${k}px` }}>
        <span className="rmB-pair" style={{ height: k }}>
          <span className="rm-breath">{sign(a)}</span>
          <span className="rm-breath" style={{ marginLeft: near }}>{sign(b)}</span>
        </span>
        {whoRow(2 * k + near)}
        <span className="rm-cap"><b aria-hidden="true">{t.zh}</b><em>{t.said}</em></span>
      </span>
    );
  }
  const feeds = t.verb === 'feeds';
  return (
    <span className={`rm rmB rm-${size} ${feeds ? 'feeds' : 'shapes'} by-${String(a.element).toLowerCase()}`} role="img" aria-label={t.said} style={{ '--rm-k': `${k}px` }}>
      <span className="rmB-pair" style={{ height: k }}>
        {feeds ? <i className="rmB-bleed" style={{ left: k * 0.3, width: k * 1.55 + gap, height: k * 0.7 }} /> : null}
        <span className="rmB-a">{sign(a)}</span>
        <span className="rmB-b" style={feeds ? { marginLeft: gap } : { marginLeft: -ov }}>
          <span className="rmB-bi" style={feeds ? undefined : { WebkitMaskImage: cut, maskImage: cut }}>{sign(b)}</span>
          {feeds ? null : <i className="rmB-fx" aria-hidden="true" />}
        </span>
      </span>
      {whoRow(feeds ? 2 * k + gap : 2 * k - ov)}
      <span className="rm-cap"><b aria-hidden="true">{t.zh}</b><em>{t.said}</em></span>
    </span>
  );
}

// ── the six measures as one ink panel: a stroke for how much, a bead on a thread for who gives ──
function PairBars({ bars }) {
  return (
    <div className="cmp-bars ink-rows" role="list" aria-label="How the two of you measure">
      {bars.map((b) => (b.kind === 'style' ? (
        <div key={b.key} className="ink-row style" role="listitem" aria-label={`${b.label}: ${stand(b)}`}>
          <span className="ink-lab">{b.label}</span><ThreadEnds at={b.level} ends={b.ends} />
        </div>
      ) : (
        <div key={b.key} className="ink-row" role="listitem" aria-label={`${b.label}: level ${b.level} of 5`}>
          <span className="ink-lab">{b.label}</span><BrushLevel level={b.level} />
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
const Go = () => <span className="cmp-go" aria-hidden="true"><Icon id="ico-arrow-r" size={14} color="currentColor" /></span>;

export default function CompatB1({ result, tier, onAdd, onUnlock, onUpgradeAdvisor, onOpenCodex }) {
  const r = result;
  const [view, setView] = useState(r ? 'reveal' : 'door');   // 'door' the hub · 'reveal' the catalogue · 'fit' the reading · 'meas' the measures
  const [why, setWhy] = useState(false);
  const ref = useRef(null);
  const art = useArtSrc(r ? compatArt(r.user.element, r.other.element) : null, null);
  // a new page opens at its top
  useEffect(() => { let p = ref.current; while (p) { if (p.scrollTop) p.scrollTop = 0; p = p.parentElement; } }, [view]);
  const open = (v) => { setWhy(false); setView(v); };
  const seeker = tier !== 'free'; const adv = tier === 'advisor';

  // ── the door: a hub of tiles ──
  if (!r || view === 'door') {
    return (
      <main className={`cmp cmp-door${r ? ' has' : ''}`} ref={ref}>
        <div className="cmp-hero" aria-hidden="true" />
        <div className="cmp-doorhead">
          <span className="cmp-ey line">Your Circle</span>
          <h1>Who completes<br />your chart?</h1>
        </div>
        {r ? (
          <div role="button" tabIndex={0} className="cmp-tile cmp-person" onClick={() => open('reveal')} onKeyDown={tileKey(() => open('reveal'))} aria-label={`${r.name}, ${r.other.archetype}. ${r.score} percent. Open the reading of the two of you`}>
            <StemSeal stem={r.other.stem} size={62} style={{ flex: 'none', margin: '-2px 0 -2px -4px' }} />
            <span className="cmp-ptxt"><span className="cmp-ey">{r.name} · {r.other.label}</span><b>{r.other.archetype}</b><small>{r.archetype}</small></span>
            <BrushRing size={50}><span className="cmp-num sm"><b>{r.score}</b><small>%</small></span></BrushRing>
            <Go />
          </div>
        ) : (
          <p className="cmp-lede">In the old rite of hé hūn, two birth charts are laid side by side to see where their energies nourish, where they clash, and what the bond asks of each of you.</p>
        )}
        <div role="button" tabIndex={0} className={`cmp-tile cmp-add${r ? ' slim' : ''}`} onClick={onAdd} onKeyDown={tileKey(onAdd)} aria-label={r ? 'Add someone else' : 'Begin the joining'}>
          <span className="cmp-trow"><span className="cmp-ey">{r ? 'Add someone else' : 'Add someone'}</span><Go /></span>
          <b className="cmp-thead">{r ? 'Begin another joining' : 'Begin the joining'}</b>
          {r ? null : (
            <span className="cmp-rite">
              <span><span className="g">我</span><small>Your eight characters</small></span>
              <span><span className="g">彼</span><small>Their birth, offered</small></span>
              <span><span className="g">缘</span><small>The reading of two</small></span>
            </span>
          )}
          <span className="cmp-tfoot">A two-minute rite · your chart stays private</span>
        </div>
      </main>
    );
  }

  const bars = r.metrics?.bars || [];
  const levels = bars.filter((b) => b.kind !== 'style');
  const top = levels.reduce((x, b) => (b.level > x.level ? b : x), levels[0]);
  const low = levels.reduce((x, b) => (b.level < x.level ? b : x), levels[0]);
  const meets = `${r.user.element} meets ${r.other.element}`;
  const noHour = r.metrics && r.metrics.hourUsed === false;

  // ── reading page 1: how you two fit (paper: the painting melts in, the words lie on the ground) ──
  if (view === 'fit') {
    const sents = String(r.reading || '').match(/[^.!?]+[.!?]+/g) || [];
    return (
      <main className="cmp cmp-page" ref={ref}>
        <Back label={`${r.archetype} · How you fit`} onBack={() => open('reveal')} />
        <div className="paper">
          {art.painted ? <img className="paper-art" src={art.src} alt="" /> : null}
          <span className="paper-ey">You and {String(r.name).toLowerCase()} · {meets}</span>
          <h1 className="paper-h">{r.archetype}</h1>
          {r.headline ? <p className="paper-lead">{r.headline}</p> : null}
          <PairMark r={r} size="lg" />
          <hr className="paper-rule" />
          {seeker ? (
            <>
              {sents.length ? <p className="paper-lead">{sents[0].trim()}</p> : null}
              {sents.length > 1 ? <p className="paper-p">{sents.slice(1).join(' ').trim()}</p> : null}
            </>
          ) : (
            <>
              <p className="paper-p">{r.teaser}</p>
              <Lock what="The full reading of the two of you opens with Seeker." cta="Read the bond with Seeker" onUnlock={onUnlock} />
            </>
          )}
          {bars.length ? (
            <>
              <hr className="paper-rule" />
              <button type="button" className="cmp-row" onClick={() => open('meas')}>
                <span className="cmp-rowtxt"><small>Next</small><b>How you two measure</b></span><Go />
              </button>
            </>
          ) : null}
        </div>
      </main>
    );
  }

  // ── reading page 2: the measures (paper: the six marks in one panel, then each measure in words) ──
  if (view === 'meas') {
    return (
      <main className="cmp cmp-page" ref={ref}>
        <Back label={`${r.archetype} · The measures`} onBack={() => open('reveal')} />
        <div className="paper">
          <span className="paper-ey">You and {String(r.name).toLowerCase()} · {meets}</span>
          <h1 className="paper-h">How you two measure</h1>
          <div className="paper-data"><PairBars bars={bars} /></div>
          {noHour ? <p className="cmp-note">Read without the Hour, since one birth hour is not known.</p> : null}
          <div className="cmp-measures">
            {bars.map((b) => (
              <div key={b.key} className="cmp-m" role="group" aria-label={`${b.label}: ${stand(b)}`}>
                <div className="cmp-mhead"><h2 className="paper-h2">{b.label}</h2><small>{stand(b)}</small></div>
                {plainFact(b) ? <p className="paper-p">{plainFact(b)}.</p> : null}
              </div>
            ))}
          </div>
          <hr className="paper-rule" />
          <div className="cmp-behind">
            <span className="paper-ey">Behind these measures</span>
            <button type="button" className="cmp-row door" aria-expanded={adv ? why : undefined} onClick={() => (adv ? setWhy((v) => !v) : onUpgradeAdvisor())}>
              <span className="cmp-seal" aria-hidden="true">解</span>
              <span className="cmp-rowtxt"><b>How each measure was read from your two charts</b><small>The seats and the signs behind the six measures{adv ? '' : '. With Advisor'}</small></span>
              <span className={`cmp-rowgo${adv && why ? ' open' : ''}`} aria-hidden="true"><Icon id={adv ? 'ico-chev-r' : 'ico-lock'} size={14} color="currentColor" /></span>
            </button>
            {onOpenCodex ? (
              <button type="button" className="cmp-row door" onClick={() => onOpenCodex('clashescombos')}>
                <span className="cmp-seal" aria-hidden="true">典</span>
                <span className="cmp-rowtxt"><b>The terms, in the Codex</b><small>Clashes and combinations</small></span>
                <span className="cmp-rowgo" aria-hidden="true"><Icon id="ico-arrow-r" size={14} color="currentColor" /></span>
              </button>
            ) : null}
          </div>
          {adv && why ? (
            <div className="cmp-why">
              <span className="paper-ey">What each measure was read from · {r.user.stem} and {r.other.stem}</span>
              {bars.map((b) => (
                <div key={b.key} className="cmp-whyrow"><b>{b.label}</b><ul>{(b.facts || []).map((f) => <li key={f}>{f}</li>)}</ul></div>
              ))}
            </div>
          ) : null}
        </div>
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
      <div className="cmp-pair">{who('You', r.user)}<BrushRing size={58}><span className="cmp-num"><b>{r.score}</b><small>%</small></span></BrushRing>{who(r.name, r.other)}</div>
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
          <b className="cmp-thead sm">{top.level === low.level ? 'Even on every measure' : `${top.label} runs highest, ${low.label} lowest`}</b>
          <PairBars bars={bars} />
        </div>
      ) : null}
    </main>
  );
}
