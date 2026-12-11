// ===================================================================
// ELEMENTUM · DepthViews — the in-depth sections (owner rulings 2026-10-17/18)
// ===================================================================
// The four sections below the dominance wheel on Your Reading, and their
// pages, drawn from the round-6/7 mockups (R1–R5, P1–P6 A): YOUR DOMAINS
// (eight domains, each read By position), YOUR LIFE CHAPTERS (the gates
// with their decades, and the years of the current decade), YOUR STARS,
// then "Going deeper" and YOUR ENERGY BLUEPRINT. The page models come from
// depthResolve.js; a unit not yet written renders its draft line with a
// "draft" tag (owner B3). Shown on the dev site only (B1).
// Tiers (F1–F3): free sees each section's hook, Seeker the readings, the
// chapters, decades and decade stars, Advisor the Blueprint, the years and
// the domain angles By decade and By year.
// ===================================================================

import { useState, useRef } from 'react';
import './depth.css';
import '../shared/paperPage.css';
import './depthPaper.css';
import { EnergyChaptersPage, ChaptersPaper } from './ChaptersViews.jsx';
import { DP2, SectionArt, STAR_FAMILY, sectionArt, useArtSrc } from './inkArt.jsx';
import { GatesFigure, ShareFigure, SeasonFigure, SeekEase } from './BlueprintFigures.jsx';
import { BrushLevel, ThreadEnds } from '../shared/InkMarks.jsx';
import { FitPages } from './paperFit.jsx';

const GATE_NAME = Object.fromEntries(GATE_KEYS.map((g) => [g, gateWord(g, 'chapter_word')]));
const GATE_AGES = Object.fromEntries(GATE_KEYS.map((g) => [g, gateWord(g, 'age_span_dash')]));
// LCV2 (owner 2026-12-03, dev only): on paper a bare number that stands for an age reads as an age
const GATE_AGES_WORDED = Object.fromEntries(GATE_KEYS.map((g) => [g, gateWord(g, 'age_span_worded')]));
const GATE_ORDER = ['year', 'month', 'day', 'hour'];
const NUMW = Array.from({ length: 11 }, (_, i) => unit('code.DepthViews.NUMW', 'one', String(i))); // B26 G6 S3: the number words of a count of seats, from the content file
const isSeeker = (t) => t === 'seeker' || t === 'advisor';

/** A unit's text. A unit the station does not hold has no text, and its place draws nothing (owner Q49). */
export function U({ u, as: Tag = 'p', className = 'elpos-domread dp-text' }) {
  if (!u?.text) return null;
  return <Tag className={className}>{u.text}</Tag>;
}

// ── THE PAPER PAGES (UI-A A, owner 2026-12-03, dev only) ─────────────────
// "For reading pages that have one page goes to the next, we don't want to introduce tiles and boxes here, we
// should try let the text lay on the background and the illustrations blend into the background like texts
// writing on paper. We only introduce boxes for a group of visual information of data when necessary."
// Every reading below has a paper form under the switch (shared/paperPage.css, depthPaper.css): a painting that
// opens the page and melts into the ground, the words on the ground, one quiet box for a group of data marks,
// a lock as a line and one button, a door as a plain row. The card reader turns the `.dpp-page` units.
function PaperArt({ src, className = '' }) {
  const a = useArtSrc(DP2 ? src : null, null);
  if (!src || !a.painted) return null;
  return <img className={`paper-art ${className}`} src={a.src} alt="" />;
}
// while FitPages measures a page the painting has not loaded, so its place is held at the painting's own height
const ArtAt = ({ src, className = '', measuring = false }) => (measuring ? (src ? <i className={`paper-art ${className}`} /> : null) : <PaperArt src={src} className={className} />);
const PU = ({ u }) => <U u={u} className="paper-p" />;
// UX-R1b A (owner 2026-12-03): the lines that explain the system leave the reading. Each reading closes on one
// plain door to the Codex, where the terms are kept.
function CodexDoor({ onCodex, Use }) {
  if (!onCodex) return null;
  return <button type="button" className="dpp-codex" onClick={onCodex}><i aria-hidden="true">典</i><b>{codexDoorLabel()}</b><Use id="ico-chev-r" /></button>;
}
const PMeta = ({ children }) => <span className="dpp-meta">{children}</span>;
function Door({ children, onClick, Use }) {
  return <button type="button" className="dpp-door" onClick={onClick}><span>{children}</span><Use id="ico-chev-r" /></button>;
}

function Lock({ tier = 'Seeker', what, onUpgrade }) {
  if (DP2) return (
    <div className="dpp-lock">
      <p className="paper-p">{what}</p>
      <button type="button" className="el-domsheet-cta dpp-lockbtn" onClick={() => onUpgrade?.(tier === 'Advisor' ? 'Advisor' : 'Seeker')}>Open with {tier}</button>
    </div>
  );
  return (
    <div className="dp-lock">
      <p className="body2 el-domlock" style={{ margin: 0 }}>{what}</p>
      <button type="button" className="el-domsheet-cta" onClick={() => onUpgrade?.(tier === 'Advisor' ? 'Advisor' : 'Seeker')}>Open with {tier}</button>
    </div>
  );
}

/** The four gates as a life line, the reader's age marked; `lit` dims the seats not listed. */
export function LifeLine({ positions, age, lit = null, hourUnknown = false, large = false, worded = false }) {
  const gi = age < 16 ? 0 : age < 35 ? 1 : age < 48 ? 2 : 3;
  const bounds = [[0, 16], [16, 35], [35, 48], [48, 80]][gi];
  const frac = Math.max(0, Math.min(1, (age - bounds[0]) / (bounds[1] - bounds[0])));
  return (
    <div className={`dp-life${large ? ' dp-life-lg' : ''}`}>
      {GATE_ORDER.map((g, i) => (
        <span key={g} className={`dp-gate${i === gi ? ' cur' : i > gi ? ' fut' : ''}`}>
          <span className="dp-gname">{GATE_NAME[g]}</span>
          <span className="dp-gseats">
            {g === 'hour' && hourUnknown ? <span className="dp-gclosed">closed</span>
              : positions.filter((p) => p.gateKey === g).sort((a, b) => (a.kind === 'stem' ? 0 : 1) - (b.kind === 'stem' ? 0 : 1)).map((p) => (
                <span key={p.id} title={p.term} className={`node n-${p.el} dp-mini${lit && !lit.includes(p.id) ? ' dim' : ''}`} />
              ))}
          </span>
          <span className="dp-gage">{(worded ? GATE_AGES_WORDED : GATE_AGES)[g]}</span>
        </span>
      ))}
      <span className="dp-you" style={{ left: `${(gi + frac) * 25}%` }}><span>{worded ? `you · age ${age}` : `you · ${age}`}</span></span>
    </div>
  );
}

// ── the catalogue beats ──────────────────────────────────────────────
export function DepthBeats({ d, positions, hourUnknown, Use, DOM, onOpen }) {
  const { dm, chapters: L, stars: S, blueprint: B } = d;
  const top = dm.pages.filter((p) => p.seats.length).slice(0, 2);
  const tie = top.length === 2 && top[0].seats.length === top[1].seats.length;
  const pips = (p) => p.seats.map((s) => s.el);
  return (
    <>
      <div className="beat dp-beat" data-beat="4">
        <span className="sec-eyebrow">YOUR DOMAINS</span>
        <div className="cardstock manual-tile dp-tile" role="button" tabIndex={0} onClick={() => onOpen('domains')} onKeyDown={(e) => { if (e.key === 'Enter') onOpen('domains'); }}>
          <div className="idg-line dp-line"><Use id={DOM[top[0]?.domain] || 'dom-career'} className="idg-el" />
            <span className="idg-t">{tie ? <>{claimParts('pair', { first: <b>{top[0].domain}</b>, second: <b>{top[1].domain}</b> })}</> : <>{claimParts('single', { domain: <b>{top[0]?.domain}</b> })}</>}</span>
            <Use id="ico-chev-r" className="dp-go" /></div>
          <div className="dp-doms">
            {dm.pages.map((p) => (
              <span key={p.domain} role="button" tabIndex={0} className={`dp-dom${top.includes(p) ? ' heavy' : ''}`}
                onClick={(e) => { e.stopPropagation(); onOpen('domain', p.domain); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); onOpen('domain', p.domain); } }}>
                <span className="dp-domring"><Use id={DOM[p.domain]} /></span>
                <span className="dp-domname">{p.domain}</span>
                <span className="dp-pips">{pips(p).map((e, i) => <i key={i} style={{ background: `var(--${e}Deep)` }} />)}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="beat dp-beat" data-beat="5">
        <span className="sec-eyebrow">YOUR LIFE CHAPTERS</span>
        <div className="cardstock manual-tile dp-tile" role="button" tabIndex={0} onClick={() => onOpen('chapters')} onKeyDown={(e) => { if (e.key === 'Enter') onOpen('chapters'); }}>
          <div className="idg-line dp-line"><Use id="tab-today" className="idg-el" />
            <span className="idg-t">{nodes(frame('code.JourneyStage.v5Next'), { chapter: <b>{L.chapters.find((c) => c.key === L.gateNow)?.name.replace(/^The /, '')}</b> })}{L.current ? <>{nodes(frame('code.JourneyStage.decade_clause'), { an: /^[AEIOU]/.test(L.current.persona) ? 'an' : 'a', persona: <b>{L.current.persona}</b> })}</> : null}</span>
            <Use id="ico-chev-r" className="dp-go" /></div>
          <LifeLine positions={positions} age={L.age} hourUnknown={hourUnknown} />
        </div>
      </div>
      <div className="beat dp-beat" data-beat="6">
        <span className="sec-eyebrow">YOUR STARS</span>
        <div className="cardstock manual-tile dp-tile" role="button" tabIndex={0} onClick={() => onOpen('stars')} onKeyDown={(e) => { if (e.key === 'Enter') onOpen('stars'); }}>
          <div className="idg-line dp-line"><Use id="ico-spark" className="idg-el" /><span className="idg-t">{S.claim.text.replace(/\.$/, '')}</span><Use id="ico-chev-r" className="dp-go" /></div>
          <div className="dp-stars">
            {S.help.map((s) => <span key={s.id} className="dp-star gift">{s.en}</span>)}
            {S.test.map((s) => <span key={s.id} className="dp-star test">{s.en}</span>)}
            {S.arriving.slice(0, 2).map((s) => <span key={s.id + s.decade.startYear} className="dp-star come">{s.en} · {s.decade.startYear}–{s.decade.endYear}</span>)}
          </div>
        </div>
      </div>
      <div className="dp-deeper"><span>Going deeper</span></div>
      <div className="beat dp-beat" data-beat="7">
        <span className="sec-eyebrow">YOUR ENERGY BLUEPRINT</span>
        <div className="cardstock manual-tile dp-tile dp-deep" role="button" tabIndex={0} onClick={() => onOpen('blueprint')} onKeyDown={(e) => { if (e.key === 'Enter') onOpen('blueprint'); }}>
          <div className="idg-line dp-line"><Use id="ico-lock" className="idg-el" /><span className="idg-t">{B.title.replace(/ · .*/, '').replace(/^An? /, (a) => a)}<span className="dp-zh"> · {B.zh}</span> <span className="role-pill core dp-adv">Advisor</span></span><Use id="ico-chev-r" className="dp-go" /></div>
          <p className="dp-parts">Your structure · What it runs on and lacks · Seen and unseen · Pairings and clashes</p>
        </div>
      </div>
    </>
  );
}

// ── Domains ──────────────────────────────────────────────────────────
// Beta 1 (owner IL2, 2026-12-01): the catalogue of eight as a row of painted scrolls. One domain fills the
// screen at a time, its painting is the card, and the eight signs under it are the index. Dev link only.
function DomainScrolls({ dm, Use, DOM, onOpen }) {
  const ref = useRef(null); const [at, setAt] = useState(0);
  const pages = [...dm.pages].sort((x, y) => (y.seats.length - x.seats.length));
  const go = (i) => { const el = ref.current?.children[i]; if (el) ref.current.scrollTo({ left: el.offsetLeft - ref.current.offsetLeft - 18, behavior: 'smooth' }); };
  const onScroll = () => { const r = ref.current; if (!r) return; const w = r.children[0]?.offsetWidth || 1; setAt(Math.max(0, Math.min(pages.length - 1, Math.round(r.scrollLeft / (w + 12))))); };
  return (
    <>
      <div className="dp-scrollhead"><span className="laylab">YOUR DOMAINS</span><span className="serifline el-teasetitle dp-title">Eight parts of your life, and who rules them</span></div>
      <div className="dp-scrolls" ref={ref} onScroll={onScroll}>
        {pages.map((p, i) => (
          <button type="button" key={p.domain} className="dp-scroll" onClick={() => onOpen(p.domain)} aria-label={`${p.domain}: ${p.headline || ''}`}>
            <SectionArt kind="dom" name={p.domain} shape="scroll" />
            <span className="dp-scrolln">{String(i + 1).padStart(2, '0')} of {String(pages.length).padStart(2, '0')}</span>
            <span className="dp-scrollfoot">
              <span className="dp-scrollname"><span className="dp-domring"><Use id={DOM[p.domain]} /></span>{p.domain}<span className="dp-pips">{p.seats.map((s, j) => <i key={j} style={{ background: `var(--${s.el}Deep)` }} />)}</span></span>
              <span className="dp-scrollh">{p.headline || p.count}</span>
              <span className="dp-scrollgo">{nodes(frame('code.DepthViews.domain_frames', 'read'), { domain: p.domain })} <Use id="ico-arrow-r" /></span>
            </span>
          </button>
        ))}
      </div>
      <div className="dp-scrollidx" role="tablist" aria-label="The eight domains">
        {pages.map((p, i) => <button type="button" key={p.domain} role="tab" aria-selected={i === at} className={i === at ? 'on' : ''} onClick={() => go(i)} aria-label={p.domain}><Use id={DOM[p.domain]} /></button>)}
      </div>
      <p className="body2 el-domlock" style={{ textAlign: 'center' }}>Every headline and each domain’s first reading are free.</p>
    </>
  );
}

export function DomainsHubPage({ dm, Use, DOM, onOpen }) {
  const top = dm.pages.filter((p) => p.seats.length).slice(0, 2);
  if (DP2) return <DomainScrolls dm={dm} Use={Use} DOM={DOM} onOpen={onOpen} />;
  return (
    <>
      <div className="cardstock dp-head"><span className="laylab">YOUR DOMAINS</span><span className="serifline el-teasetitle dp-title">Eight parts of your life, and who rules them</span>
        <p className="body2" style={{ margin: 0 }}>One of ten characters sits in each seat of your chart, and each character rules certain parts of your life. Where several seats rule the same domain, that domain carries more weight for you.</p></div>
      <div className="dp-domgrid">
        {dm.pages.map((p) => (
          <button type="button" key={p.domain} className={`cardstock dp-domcard${top.includes(p) ? ' heavy' : ''}`} onClick={() => onOpen(p.domain)}>
            <SectionArt kind="dom" name={p.domain} shape="tile" />
            <span className="dp-dom"><span className="dp-domring"><Use id={DOM[p.domain]} /></span><span className="dp-domname">{p.domain}</span>
              <span className="dp-pips">{p.seats.map((s, i) => <i key={i} style={{ background: `var(--${s.el}Deep)` }} />)}</span></span>
            <span className="dp-domh">{p.headline || p.count}</span>
          </button>
        ))}
      </div>
      <p className="body2 el-domlock" style={{ textAlign: 'center' }}>Every headline and each domain’s first reading are free.</p>
    </>
  );
}

// MET (owner 2026-12-02): a domain in three measures, drawn like the energy pages' bars
const YEAR_CUE = Object.fromEntries(['quiet', 'open', 'tested', 'mixed'].map((d) => [d, cueWord(d)]));
function DomainMeasure({ x, domain }) {
  if (!x) return null;
  return (
    <div className="dp-measure" role="list" aria-label={`${domain} in measures`}>
      <div className="ink-row three" role="listitem" aria-label={levelAria('Weight', x.weight)}><span className="ink-lab dp-mlab">Weight</span><BrushLevel level={x.weight} /><em className="dp-mcue">{x.seats === 0 ? 'no seat' : `${x.seats} ${x.seats === 1 ? 'seat' : 'seats'}`}</em></div>
      {x.year ? <div className="ink-row three" role="listitem" aria-label={unit('code.AlmanacViews.CUE', 'label', 'year', '-', { values: { cue: YEAR_CUE[x.year.dir], n: x.year.lvl } })}><span className="ink-lab dp-mlab">This year</span><BrushLevel level={x.year.lvl} max={3} tone={x.year.dir} /><em className="dp-mcue">{YEAR_CUE[x.year.dir]}</em></div> : null}
      {x.effort ? <div className="ink-row three style" role="listitem" aria-label={`How it comes: nearer ${x.effort < 3 ? 'easily' : x.effort > 3 ? 'with effort' : 'neither'}`}><span className="ink-lab dp-mlab">How it comes</span><ThreadEnds at={x.effort} ends={['Easily', 'With effort']} /><em className="dp-mcue" /></div> : null}
    </div>
  );
}
// A domain on paper: its painting, its headline and the three measures as the one box. Then how the reader is,
// the life line as the seats' own box, and the seats two to a page as titled passages.
function DomainPaper({ v, positions, age, hourUnknown, tier, onUpgrade, onChapters, Use, DOM, measure = null }) {
  const [tab, setTab] = useState(0);
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  const shownBlocks = v.blocks.filter((b) => !(b.kind === 'gap' && b.decInGate && adv));
  const seatBlocks = v.blocks.filter((b) => b.kind === 'seat'); const seatCount = seatBlocks.reduce((n, b) => n + (b.count || 1), 0);
  const seatHead = seatBlocks.length > 0 ? frame('code.DepthViews.seatHead', seatCount === 1 ? 'one' : 'many', { number: seatCount === 1 ? undefined : NUMW[seatCount].toLowerCase(), domain: v.domain }) : frame('code.DepthViews.seatHead', 'none', { domain: v.domain });
  const tail = (
    <>
      {v.notes?.map((t) => <p key={t} className="paper-p dpp-note">{t}</p>)}
      <Door onClick={onChapters} Use={Use}>{nodes(frame('code.DepthViews.domain_frames', 'door'), { domain: v.domain })}</Door>
    </>
  );
  // LS1 (owner 2026-12-03): the reading is laid into pages that fit the screen. Its natural blocks: how the reader
  // is, the life line as the seats' own box, then each seat. No page runs past the screen into the next block.
  const how = v.how || v.pattern ? [{ key: 'how', group: 'pos', node: <>{v.how ? <p className="paper-p">{v.how}</p> : null}{v.pattern ? <p className="paper-p">{v.pattern.text}</p> : null}</> }] : [];
  const life = { key: 'life', group: 'pos', own: true, node: <><span className="paper-ey dpp-ownhead">{seatHead}</span><div className="paper-data dpp-lifebox"><LifeLine positions={positions} age={age} lit={v.lit} hourUnknown={hourUnknown} large worded /></div></> };
  const seats = seeker
    ? shownBlocks.map((b, i) => ({ key: b.kind === 'gap' ? `gap${i}` : `seat${b.seat.id}`, group: 'pos', node: b.kind === 'gap'
      ? <p className="paper-p dpp-gap"><b>{b.label}</b> {b.text}</p>
      : <div className="dpp-seat"><h3 className="paper-h2">{b.name}</h3><PMeta>{b.meta}</PMeta>{b.text ? <p className="paper-p">{b.text}</p> : null}</div> }))
    : shownBlocks.length > 0 ? [{ key: 'seatlist', group: 'pos', node: (
      <>
        <div className="dpp-seatlist">
          {shownBlocks.map((b, i) => (b.kind === 'gap'
            ? <div key={`g${i}`} className="dpp-seatrow"><b>{b.label}</b></div>
            : <div key={b.seat.id} className="dpp-seatrow"><b>{b.name}</b><PMeta>{b.meta}</PMeta></div>))}
        </div>
        <Lock what={frame('code.DepthViews.domain_frames', 'seats_lock', { domain: v.domain })} onUpgrade={onUpgrade} />
      </>
    ) }] : [];
  const years = v.byYear.filter(shown); // the years whose line the station holds: none drawn, and no "no year" line, when every line is missing
  const passages = (list, render, k) => list.map((x) => ({ key: `${k}${x.label}`, group: k, node: <div className="dpp-seat"><h3 className="paper-h2">{x.label}</h3>{render(x)}</div> }));
  const lockPage = (what) => <div className="paper dpp-page"><Lock tier="Advisor" what={what} onUpgrade={onUpgrade} /></div>;
  const none = (t) => <div className="paper dpp-page"><p className="paper-p">{t}</p></div>;
  return (
    <div className="dpp dpp-domain">
      <div className="paper dpp-page dpp-open">
        <PaperArt src={sectionArt('dom', v.domain)} />
        <span className="paper-ey"><Use id={DOM[v.domain]} className="dpp-eyic" />{nodes(frame('code.DepthViews.domain_frames', 'eyebrow'), { domain: v.domain })}</span>
        {v.headline ? <h2 className="paper-h">{v.headline}</h2> : null}
        <p className="paper-p">{v.intro}</p>
        {measure ? <div className="paper-data dpp-measurebox"><DomainMeasure x={measure} domain={v.domain} /></div> : null}
        {/* the three ways to read a domain sit on its opening page, so they take no room from the pages that follow */}
        <div className="dpp-tabs" role="tablist">
          {['By position', 'By decade', 'By year'].map((t, i) => (
            <button type="button" role="tab" aria-selected={tab === i} key={t} className={`dpp-tab${tab === i ? ' on' : ''}`} onClick={() => setTab(i)}>{t}{i > 0 ? <small>Advisor</small> : null}</button>
          ))}
        </div>
      </div>
      {tab === 0 ? <FitPages blocks={[...how, life, ...seats]} tail={tail} pageClass="paper dpp-page dpp-ruled"
        top={(b, cont) => (b.own ? null : <span className="paper-ey">{cont ? seatHead : 'How you are'}</span>)} /> : null}
      {tab === 1 ? (adv ? (v.byDecade.length ? <FitPages blocks={passages(v.byDecade, (x) => <p className="paper-p">{x.text}</p>, 'dec')} pageClass="paper dpp-page dpp-ruled" fallback={3} /> : none(frame('code.DepthViews.domain_frames', 'decade_none', { domain: v.domain }))) : lockPage(frame('code.DepthViews.domain_frames', 'decade_lock', { domain: v.domain }))) : null}
      {tab === 2 ? (adv ? (v.byYear.length ? (years.length ? <FitPages blocks={passages(years, (x) => <PU u={x} />, 'yr')} pageClass="paper dpp-page dpp-ruled" fallback={3} /> : null) : none(frame('code.DepthViews.domain_frames', 'year_none', { domain: v.domain }))) : lockPage(frame('code.DepthViews.domain_frames', 'year_lock', { domain: v.domain }))) : null}
    </div>
  );
}
export function DomainReadingPage(props) { return DP2 ? <DomainPaper {...props} /> : <DomainReadingCards {...props} />; }
function DomainReadingCards({ v, positions, age, hourUnknown, tier, onUpgrade, onChapters, Use, DOM, measure = null }) {
  const [tab, setTab] = useState(0);
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  const seatBlocks = v.blocks.filter((b) => b.kind === 'seat'); const seatCount = seatBlocks.reduce((n, b) => n + (b.count || 1), 0);
  return (
    <>
      <div className="cardstock dp-head"><SectionArt kind="dom" name={v.domain} shape="band" /><span className="laylab"><Use id={DOM[v.domain]} className="dp-labic" />{nodes(frame('code.DepthViews.domain_frames', 'eyebrow_caps'), { DOMAIN: v.domain.toUpperCase() })}</span>
        {v.headline && <span className="serifline el-teasetitle dp-title">{v.headline}</span>}
        <p className="body2" style={{ margin: '0 0 2px' }}>{v.intro}</p>
        <LifeLine positions={positions} age={age} lit={v.lit} hourUnknown={hourUnknown} large />
        <DomainMeasure x={measure} domain={v.domain} /></div>
      <div className="dp-tabs" role="tablist">
        {['By position', 'By decade', 'By year'].map((t, i) => (
          <button type="button" role="tab" aria-selected={tab === i} key={t} className={`dp-tab${tab === i ? ' on' : ''}${i > 0 ? ' adv' : ''}`} onClick={() => setTab(i)}>{t}{i > 0 ? ' · Advisor' : ''}</button>
        ))}
      </div>
      {tab === 0 && (<>
        <div className="dp-step"><span className="dp-stepey">How you are</span>
          {v.how ? <p className="elpos-domread dp-text">{v.how}</p> : null}
          {v.pattern ? <p className="elpos-domread dp-text">{v.pattern.text}</p> : null}</div>
        {seatBlocks.length > 0 && <span className="dp-stepey dp-stephead">{seatHeadParts(seatCount === 1 ? 'one' : 'many', { number: seatCount === 1 ? undefined : NUMW[seatCount].toLowerCase(), domain: v.domain })}</span>}
        {v.blocks.length > 0 && (
          <div className="cardstock dp-seats">
            {v.blocks.filter((b) => !(b.kind === 'gap' && b.decInGate && adv)).map((b, i) => (b.kind === 'gap'
              ? <div key={`g${i}`} className="dp-gaprow"><b>{b.label}</b> {seeker ? b.text : 'Opens with Seeker.'}</div>
              : (
                <div key={b.seat.id} className="dp-seat">
                  <span className="dp-seatname">{b.name}</span><span className="dp-seatmeta">{b.meta}</span>
                  {seeker ? (b.text ? <p className="elpos-domread dp-text">{b.text}</p> : null) : <p className="dp-locked">{nodes(frame('code.DepthViews.domain_frames', 'seat_lock'), { domain: v.domain })}</p>}
                </div>
              )))}
            {!seeker && <Lock what={frame('code.DepthViews.domain_frames', 'seats_lock', { domain: v.domain })} onUpgrade={onUpgrade} />}
          </div>
        )}
        {v.notes?.map((t) => <p key={t} className="body2 el-domlock dp-note">{t}</p>)}
        <button type="button" className="dp-go2" onClick={onChapters}>{withTail(nodes(frame('code.DepthViews.domain_frames', 'door'), { domain: v.domain }), ' ›')}</button>
      </>)}
      {tab === 1 && (adv ? (
        <div className="cardstock dp-seats">
          {v.byDecade.length ? v.byDecade.map((x) => <div key={x.label} className="dp-seat"><span className="dp-seatmeta">{x.label}</span><p className="elpos-domread dp-text">{x.text}</p></div>)
            : <p className="body2" style={{ margin: 0 }}>{nodes(frame('code.DepthViews.domain_frames', 'decade_none'), { domain: v.domain })}</p>}
        </div>
      ) : <div className="cardstock dp-seats"><Lock tier="Advisor" what={frame('code.DepthViews.domain_frames', 'decade_lock', { domain: v.domain })} onUpgrade={onUpgrade} /></div>)}
      {tab === 2 && (adv ? (v.byYear.length && !v.byYear.some(shown) ? null : (
        <div className="cardstock dp-seats">
          {v.byYear.length ? v.byYear.filter(shown).map((x) => <div key={x.label} className="dp-seat"><span className="dp-seatmeta">{x.label}</span><U u={x} /></div>)
            : <p className="body2" style={{ margin: 0 }}>{nodes(frame('code.DepthViews.domain_frames', 'year_none'), { domain: v.domain })}</p>}
        </div>
      )) : <div className="cardstock dp-seats"><Lock tier="Advisor" what={frame('code.DepthViews.domain_frames', 'year_lock', { domain: v.domain })} onUpgrade={onUpgrade} /></div>)}
    </>
  );
}

// ── Life Chapters ────────────────────────────────────────────────────
const BoxedLifeLine = (props) => <div className="paper-data dpp-lifebox"><LifeLine {...props} worded /></div>;
export function ChaptersPage({ L, positions, hourUnknown, tier, onUpgrade, onOpenDomain, onDiscoverHour, onOpenStars, Use, onCodex = null }) {
  // on paper, page by page (UI-A A, LS1): ChaptersPaper lays the same reading into pages that fit the screen
  if (DP2) return (
    <div className="dpp dpp-chapters">
      <ChaptersPaper L={L} positions={positions} hourUnknown={hourUnknown} tier={tier} onUpgrade={onUpgrade} onOpenDomain={onOpenDomain} onDiscoverHour={onDiscoverHour} onOpenStars={onOpenStars}
        Use={Use} U={U} Lock={Lock} LifeLine={BoxedLifeLine} codex={onCodex ? <CodexDoor onCodex={onCodex} Use={Use} /> : null} />
    </div>
  );
  // Life Chapters, energy first (owner 2026-10-21): ChaptersViews.jsx; the round-1 page retired (A4)
  return <EnergyChaptersPage L={L} positions={positions} hourUnknown={hourUnknown} tier={tier} onUpgrade={onUpgrade} onOpenDomain={onOpenDomain} onDiscoverHour={onDiscoverHour} onOpenStars={onOpenStars} Use={Use} U={U} Lock={Lock} LifeLine={LifeLine} />;
}

// ── Stars ────────────────────────────────────────────────────────────
// Owner STAR-L1 A (2026-11-14) hid unwritten star units on elementum.life while the
// batch was written; the batch landed the same day (283 units, 0% drafts), so the
// hiding is off and every unit shows. A unit the station does not hold has no text and is not shown (owner Q49).
const shown = (u) => !!u?.text;
function StarCard({ s, kind, seeker, art = false }) {
  const readings = (s.readings || [s.reading]).filter(shown);
  return (
    <div className={`cardstock dp-starcard ${kind}`}>
      {art ? <SectionArt kind="star" name={STAR_FAMILY[s.id]} shape="band low" /> : null}
      <span className={`dp-star ${kind === 'help' ? 'gift' : kind}`} style={{ alignSelf: 'flex-start' }}>{s.en}</span><span className="dp-zh">a star · {s.zh}</span>
      <span className="dp-seatmeta">{s.where}</span>
      {shown(s.line) && <U u={s.line} className="dp-one" />}
      {seeker ? readings.map((r, i) => <div key={i}>{r.label && <span className="dp-seatmeta">{r.label}</span>}<U u={r} />{shown(r.emptyNote) && <U u={r.emptyNote} />}</div>) : <p className="dp-locked">{frame('code.DepthViews.stars_seeker_lock', 'card')}</p>}
    </div>
  );
}
// The stars on paper: the claim and who is here, then the guests laid into pages that fit the screen (LS1). A
// guest whose family has not been painted yet on the way down opens a page under that family's painting. Then
// the guests the years bring. The reading closes on its locks and the door to the Codex.
function StarPassage({ s, kind, seeker }) {
  const readings = (s.readings || [s.reading]).filter(shown);
  return (
    <div className="dpp-star">
      <div className="dpp-starhead"><span className={`dp-star ${kind === 'help' ? 'gift' : kind}`}>{s.en}</span><span className="dp-zh">a star · {s.zh}</span></div>
      <PMeta>{s.where}</PMeta>
      {shown(s.line) ? <U u={s.line} className="paper-lead dpp-one" /> : null}
      {seeker ? readings.map((r, i) => <div key={i} className="dpp-reading">{r.label ? <PMeta>{r.label}</PMeta> : null}<PU u={r} />{shown(r.emptyNote) ? <PU u={r.emptyNote} /> : null}</div>) : null}
    </div>
  );
}
const STAR_HEAD = { help: 'Guests who help', test: 'Guests who test', come: 'Guests on their way', years: 'Guests your years bring' };
function StarsPaper({ S, tier, onUpgrade, onCodex, Use }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  const yearStars = S.yearStars.filter((s) => adv ? shown(s.reading) : true);
  const years = [...new Set(yearStars.flatMap((s) => s.years))].sort();
  const fams = [];
  const guest = (x, kind) => {
    // a guest opens a page under its family's painting. The first guest of a family always opens a page
    const fam = STAR_FAMILY[x.id] || null; const first = !!fam && !fams.includes(fam); if (first) fams.push(fam);
    const row = kind === 'come' && !seeker;   // one line, no reading: these share a page and are not parted for the locks
    return { key: `${kind}${x.id}${x.decade?.startYear || ''}${tier}`, group: kind, art: fam, breakBefore: first && !row, keep: row, node: row
      ? <div className="dpp-star"><div className="dpp-starhead"><span className="dp-star come">{x.en}</span><span className="dp-zh">a star · {x.zh}</span></div><PMeta>{x.where}</PMeta></div>
      : <StarPassage s={x} kind={kind} seeker={seeker} /> };
  };
  const blocks = [...S.help.map((x) => guest(x, 'help')), ...S.test.map((x) => guest(x, 'test')), ...S.arriving.map((x) => guest(x, 'come')),
    ...(adv ? yearStars.map((x) => ({ key: `yr${x.id}`, group: 'years', node: <div className="dpp-star"><h3 className="paper-h2">{x.when}</h3><PMeta>{x.en} · {x.zh}</PMeta><PU u={x.reading} /></div> })) : [])];
  const locks = (
    <>
      {years.length > 0 && !adv ? <Lock tier="Advisor" what={frame('code.DepthViews.stars_years_lock', '-', { first: years[0], last: years[years.length - 1] })} onUpgrade={onUpgrade} /> : null}
      {!seeker ? <Lock what={frame('code.DepthViews.stars_seeker_lock', 'page')} onUpgrade={onUpgrade} /> : null}
    </>
  );
  const hasLocks = (years.length > 0 && !adv) || !seeker;
  const tail = hasLocks || onCodex ? <>{hasLocks ? locks : null}<CodexDoor onCodex={onCodex} Use={Use} /></> : null;
  return (
    <div className="dpp dpp-stars">
      <div className="paper dpp-page dpp-open">
        <span className="paper-ey"><Use id="ico-spark" className="dpp-eyic" />Your stars</span>
        <h2 className="paper-h">{S.claim.text}</h2>
        <span className="paper-rule" />
        {[['help', S.help], ['test', S.test], ['come', S.arriving]].filter(([, l]) => l.length).map(([k, l]) => (
          <div key={k} className="dpp-who">
            <span className="paper-ey">{STAR_HEAD[k]}</span>
            <div className="dpp-chips">{l.map((x) => <span key={x.id + (x.decade?.startYear || '')} className={`dp-star ${k === 'help' ? 'gift' : k}`}>{x.en}{k === 'come' && x.decade ? ` · ${x.decade.startYear} to ${x.decade.endYear}` : ''}</span>)}</div>
          </div>
        ))}
        {blocks.length === 0 ? tail : null}
      </div>
      {blocks.length > 0 ? <FitPages blocks={blocks} tail={tail} nextCard fallback={1}
        pageClass={(b0) => `paper dpp-page dpp-starpage dpp-ruled ${b0 ? b0.group : ''}`}
        top={(b, cont, art, measuring) => <>{art && b.art ? <ArtAt src={sectionArt('star', b.art)} className="low" measuring={measuring} /> : null}<span className="paper-ey">{STAR_HEAD[b.group]}</span></>} /> : null}
    </div>
  );
}
export function StarsPage({ S, tier, onUpgrade, Use, onCodex = null }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  if (DP2) return <StarsPaper S={S} tier={tier} onUpgrade={onUpgrade} onCodex={onCodex} Use={Use} />;
  const yearStars = S.yearStars.filter((s) => adv ? shown(s.reading) : true);
  const years = [...new Set(yearStars.flatMap((s) => s.years))].sort();
  // one painting per guest family, on the first card of that family down the page.
  // Beta 1 (owner ST1 A, 2026-12-01): on the dev link every guest card opens with its family's painting.
  const lead = new Set(); const fam = new Set();
  [...S.help, ...S.test, ...S.arriving].forEach((x) => { const f = STAR_FAMILY[x.id]; if (f && !fam.has(f)) { fam.add(f); lead.add(x); } });
  return (
    <>
      <div className="cardstock dp-head"><span className="laylab"><Use id="ico-spark" className="dp-labic" />YOUR STARS</span><span className="serifline el-teasetitle dp-title">{S.claim.text}</span>
        <p className="body2" style={{ margin: 0 }}>The stars are an older, lighter layer of your reading. Each one is a guest that colours one part of your life at certain ages, and none of them outweighs the rest of your chart.</p></div>
      {S.help.length > 0 && <><span className="dp-stepey dp-stephead">Guests who help</span>{S.help.map((s) => <StarCard key={s.id} s={s} kind="help" seeker={seeker} art={DP2 || lead.has(s)} />)}</>}
      {S.test.length > 0 && <><span className="dp-stepey dp-stephead">Guests who test</span>{S.test.map((s) => <StarCard key={s.id} s={s} kind="test" seeker={seeker} art={DP2 || lead.has(s)} />)}</>}
      {(S.arriving.length > 0 || years.length > 0) && <span className="dp-stepey dp-stephead">Guests on their way</span>}
      {seeker ? S.arriving.map((s) => <StarCard key={s.id + s.decade.startYear} s={s} kind="come" seeker art={DP2 || lead.has(s)} />) : S.arriving.map((s) => (
        <div key={s.id + s.decade.startYear} className="cardstock dp-starcard come">{DP2 ? <SectionArt kind="star" name={STAR_FAMILY[s.id]} shape="band low" /> : null}<span className="dp-star come" style={{ alignSelf: 'flex-start' }}>{s.en}</span><span className="dp-zh">a star · {s.zh}</span><span className="dp-seatmeta">{s.where}</span><p className="dp-locked">The guests your decades bring open with Seeker.</p></div>
      ))}
      {years.length > 0 && (adv ? (
        <div className="cardstock dp-seats">
          {/* one row per guest, every year it visits in the label (owner ST-6 A, 2026-12-01) */}
          {yearStars.map((s) => (
            <div key={s.id} className="dp-seat"><span className="dp-seatname">{s.when}</span>
              <div><span className="dp-seatmeta">{s.en} · {s.zh}</span><U u={s.reading} /></div></div>
          ))}
        </div>
      ) : <div className="cardstock dp-seats"><Lock tier="Advisor" what={frame('code.DepthViews.stars_years_lock', '-', { first: years[0], last: years[years.length - 1] })} onUpgrade={onUpgrade} /></div>)}
      {!seeker && <Lock what={frame('code.DepthViews.stars_seeker_lock', 'page')} onUpgrade={onUpgrade} />}
    </>
  );
}

// ── Energy Blueprint ─────────────────────────────────────────────────
const Lab = ({ children }) => <b className="el-funclab">{children}</b>;
const Meta = ({ children }) => <span className="dp-seatmeta">{children}</span>;
// The Blueprint on paper: the painting with the title standing on it, then each part as a page whose figure is
// the one box and whose words lie on the ground under it.
const Lead = ({ children }) => <b className="dpp-lab">{children}</b>;
const BP_PARTS = [['Your structure', 'The shape your chart takes and the force that leads it.'], ['What your chart runs on and lacks', 'The energy your chart needs most and the one it holds too much of.'], ['Seen and unseen', 'What shows on the surface of your chart and what works underneath.'], ['Pairings and clashes', 'Where your gates join forces and where they pull against each other.']];
function BlueprintPaper({ B, tier, onUpgrade, onCodex, seek, ease, Use, art, cols, shares }) {
  const adv = tier === 'advisor';
  const open = (
    <div className="paper dpp-page dpp-open dpp-bpopen">
      <div className="dpp-arthead">
        <PaperArt src={art} />
        <div className="dpp-arttitle">
          <span className="paper-ey">{adv ? null : <Use id="ico-lock" className="dpp-eyic" />}Your energy blueprint</span>
          <h2 className="paper-h">{B.title.replace(/ · .*/, '')}</h2>
          {B.zh ? <small className="dpp-zh">{B.zh}</small> : null}
        </div>
      </div>
      {adv ? <PU u={B.structure.reading} /> : null}
      <div className={`dpp-parts${adv ? ' short' : ''}`}>
        {BP_PARTS.map(([t, d], i) => <div key={t} className="dpp-part">{adv ? <i>{i + 1}</i> : <Use id="ico-lock" />}<span><b>{t}</b>{adv ? null : <small>{d}</small>}</span></div>)}
      </div>
      {adv ? null : <><Lock tier="Advisor" what="The four parts of your Blueprint open with Advisor." onUpgrade={onUpgrade} /><CodexDoor onCodex={onCodex} Use={Use} /></>}
    </div>
  );
  if (!adv) return <div className="dpp dpp-blueprint">{open}</div>;
  const { structure: s, runs: r, seen, pairs } = B;
  const fig = !!(cols && B.fig);
  const month = fig ? cols.find((c) => c.key === 'month') : null; const hasSeason = !!r.season || r.needs.length > 0;
  const item = (x) => <div className="dpp-item"><PMeta>{x.label}</PMeta><PU u={x} /></div>;
  const blk = (group, key, node) => ({ key: `${group}${key}`, group, node });
  const led = (lead, node) => <><p className="paper-p"><Lead>{lead}</Lead></p>{node}</>;   // a part's own lead stays with its first passage
  const seasonBlocks = (g) => [
    r.season ? blk(g, 'season', led('Your season · 调候.', <div className="dpp-item"><PMeta>{r.seasonCell.name} · 穷通宝鉴</PMeta><PU u={r.season} />{r.bridge ? <PU u={r.bridge} /> : null}</div>)) : null,
    ...r.needs.map((x) => blk(g, `need${x.key}`, item(x))),
    blk(g, 'se', <SeekEase seek={seek} ease={ease} Use={Use} />),
  ].filter(Boolean);
  // LS1 (owner 2026-12-03): each part opens on its figure, the page's one box, and its passages are laid into as many
  // pages as the screen needs. A part that runs on keeps its name over the page that follows, without the figure.
  const blocks = [
    s.rule.text ? blk('s', 'rule', <div className="dpp-item"><PMeta>why · the revealed-stem rule</PMeta><PU u={s.rule} /></div>) : null,
    s.status.text ? blk('s', 'status', <p className="paper-p"><Lead>{s.statusLabel}</Lead> {s.status.text}</p>) : null,
    s.rescue ? blk('s', 'rescue', item(s.rescue)) : null,
    r.strongest.text ? blk('r', 'strong', <p className="paper-p"><Lead>Strongest.</Lead> {r.strongest.text}</p>) : null,
    ...r.missing.map((x, i) => blk('r', `miss${x.god}`, i === 0 ? led('Missing.', item(x)) : item(x))),
    ...(fig && hasSeason ? [] : seasonBlocks('r')),
    ...(fig && hasSeason ? seasonBlocks('season') : []),
    ...seen.plain.map((x, i) => blk('seen', x.key, i === 0 ? led('In plain view.', item(x)) : item(x))),
    ...seen.inside.map((x, i) => blk('unseen', x.key, i === 0 ? led('Inside.', item(x)) : item(x))),
    seen.close?.text ? blk('unseen', 'close', <PU u={seen.close} />) : null,
    ...pairs.pairs.map((x) => blk('pairs', `p${x.key}`, item(x))),
    ...pairs.bonds.filter(shown).map((x, i) => blk('pairs', `b${x.key}${i}`, item(x))),
    pairs.noneHard ? blk('pairs', 'none', <U u={pairs.noneHard} className="paper-p dpp-note" />) : null,
  ].filter(Boolean);
  const NAME = { s: '1 · Your structure', r: '2 · What your chart runs on and lacks', season: '2 · What your season asks', seen: '3 · Seen', unseen: '3 · Unseen', pairs: '4 · Pairings and clashes' };
  const figure = (g) => (!fig ? null
    : g === 's' ? <GatesFigure cols={cols} mode="structure" pick={B.fig.pick} Use={Use} />
      : g === 'r' ? <ShareFigure shares={shares} top={B.fig.top} Use={Use} />
        : g === 'season' ? <SeasonFigure col={month} asks={B.fig.asks} hourUnknown={cols.some((c) => c.unset)} Use={Use} />
          : g === 'seen' ? <GatesFigure cols={cols} mode="plain" Use={Use} />
            : g === 'unseen' ? <GatesFigure cols={cols} mode="inside" Use={Use} />
              : <GatesFigure cols={cols} mode="ties" bonds={pairs.bonds} Use={Use} />);
  return (
    <div className="dpp dpp-blueprint">
      {open}
      <FitPages blocks={blocks} tail={onCodex ? <CodexDoor onCodex={onCodex} Use={Use} /> : null} fallback={3}
        top={(b, cont) => <><span className="paper-ey">{NAME[b.group]}</span>{cont ? null : figure(b.group)}</>} />
    </div>
  );
}
export function BlueprintPage({ B, tier, onUpgrade, seek, ease, Use, art = null, cols = null, shares = null, onCodex = null }) {
  if (DP2) return <BlueprintPaper B={B} tier={tier} onUpgrade={onUpgrade} onCodex={onCodex} seek={seek} ease={ease} Use={Use} art={art} cols={cols} shares={shares} />;
  const head = (
    <div className="cardstock dp-head dp-deep">{art ? <SectionArt src={art} shape="band wide" /> : null}<span className="laylab">{tier !== 'advisor' && <Use id="ico-lock" className="dp-labic" />}YOUR ENERGY BLUEPRINT</span><span className="serifline el-teasetitle dp-title">{B.title}</span>
      <p className="body2" style={{ margin: 0 }}>The decoding of your chart: why the rest of your reading comes out the way it does.</p></div>
  );
  if (tier !== 'advisor') return (
    <>
      {head}
      {/* PB-A2 A (owner 2026-11-29): the rows stay locked, and each says in plain words what it holds */}
      {[['Your structure', 'The shape your chart takes and the force that leads it.'], ['What your chart runs on and lacks', 'The energy your chart needs most and the one it holds too much of.'], ['Seen and unseen', 'What shows on the surface of your chart and what works underneath.'], ['Pairings and clashes', 'Where your gates join forces and where they pull against each other.']].map(([t, d]) => <div key={t} className="cardstock dp-lockrow"><Use id="ico-lock" className="dp-labic" />{DP2 ? <span className="dp-lockt"><b>{t}</b><small>{d}</small></span> : t}</div>)}
      <Lock tier="Advisor" what="The four parts of your Blueprint open with Advisor." onUpgrade={onUpgrade} />
    </>
  );
  const { structure: s, runs: r, seen, pairs } = B;
  // BP1 A (owner 2026-12-01, dev only): seven cards, each part opening with a figure made of the chart's own signs
  if (cols && B.fig) {
    const month = cols.find((c) => c.key === 'month'); const hasSeason = !!r.season || r.needs.length > 0;
    const se = <SeekEase seek={seek} ease={ease} Use={Use} />;
    return (
      <>
        {head}
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">1 · Your structure</span>
          <GatesFigure cols={cols} mode="structure" pick={B.fig.pick} Use={Use} />
          <U u={s.reading} />
          {s.rule.text ? <><Meta>why · the revealed-stem rule</Meta><U u={s.rule} /></> : null}
          {s.status.text ? <p className="elpos-domread dp-text"><Lab>{s.statusLabel}</Lab> {s.status.text}</p> : null}
          {s.rescue && <><Meta>{s.rescue.label}</Meta><U u={s.rescue} /></>}
        </div>
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">2 · What your chart runs on and lacks</span>
          <ShareFigure shares={shares} top={B.fig.top} Use={Use} />
          {r.strongest.text ? <p className="elpos-domread dp-text"><Lab>Strongest.</Lab> {r.strongest.text}</p> : null}
          {r.missing.length > 0 && <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Missing.</Lab></p>}
          {r.missing.map((x) => <div key={x.god}><Meta>{x.label}</Meta><U u={x} /></div>)}
          {hasSeason ? null : se}
        </div>
        {hasSeason ? (
          <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">2 · What your season asks</span>
            <SeasonFigure col={month} asks={B.fig.asks} hourUnknown={cols.some((c) => c.unset)} Use={Use} />
            {r.season && <><p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Your season · 调候.</Lab></p><Meta>{r.seasonCell.name} · 穷通宝鉴</Meta><U u={r.season} />{r.bridge && <U u={r.bridge} />}</>}
            {r.needs.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
            {se}
          </div>
        ) : null}
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">3 · Seen</span>
          <GatesFigure cols={cols} mode="plain" Use={Use} />
          {seen.plain.length > 0 && <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>In plain view.</Lab></p>}
          {seen.plain.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        </div>
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">3 · Unseen</span>
          <GatesFigure cols={cols} mode="inside" Use={Use} />
          {seen.inside.length > 0 && <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Inside.</Lab></p>}
          {seen.inside.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
          <U u={seen.close} />
        </div>
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">4 · Pairings and clashes</span>
          <GatesFigure cols={cols} mode="ties" bonds={pairs.bonds} Use={Use} />
          {pairs.pairs.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
          {pairs.bonds.filter(shown).map((x, i) => <div key={x.key + i}><Meta>{x.label}</Meta><U u={x} /></div>)}
          {pairs.noneHard && <U u={pairs.noneHard} className="body2 el-domlock dp-note" />}
        </div>
      </>
    );
  }
  return (
    <>
      {head}
      {s.reading.text || s.rule.text || s.status.text || s.rescue ? <div className="cardstock dp-bp"><span className="dp-stepey">1 · Your structure</span>
        <U u={s.reading} />
        {s.rule.text ? <><Meta>why · the revealed-stem rule</Meta><U u={s.rule} /></> : null}
        {s.status.text ? <p className="elpos-domread dp-text"><Lab>{s.statusLabel}</Lab> {s.status.text}</p> : null}
        {s.rescue && <><Meta>{s.rescue.label}</Meta><U u={s.rescue} /></>}
      </div> : null}
      <div className="cardstock dp-bp"><span className="dp-stepey">2 · What your chart runs on and lacks</span>
        {r.strongest.text ? <p className="elpos-domread dp-text"><Lab>Strongest.</Lab> {r.strongest.text}</p> : null}
        {r.missing.length > 0 && <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Missing.</Lab></p>}
        {r.missing.map((x) => <div key={x.god}><Meta>{x.label}</Meta><U u={x} /></div>)}
        {r.season && <><p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Your season · 调候.</Lab></p><Meta>{r.seasonCell.name} · 穷通宝鉴</Meta><U u={r.season} />{r.bridge && <U u={r.bridge} />}</>}
        {r.needs.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        <div className="dp-seekease">
          <span className="role-pill cat"><Use id="ar-up" />Seek</span>{seek.map((e) => <span key={e} className={`node n-${e} dp-mini`} />)}
          <span className="role-pill fric" style={{ marginLeft: 10 }}><Use id="ar-down" />Ease</span>{ease.map((e) => <span key={e} className={`node n-${e} dp-mini`} />)}
        </div>
      </div>
      {seen.plain.length || seen.inside.length || seen.close.text ? <div className="cardstock dp-bp"><span className="dp-stepey">3 · Seen and unseen</span>
        {seen.plain.length > 0 && <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>In plain view.</Lab></p>}
        {seen.plain.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        {seen.inside.length > 0 && <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Inside.</Lab></p>}
        {seen.inside.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        <U u={seen.close} />
      </div> : null}
      {pairs.pairs.length || pairs.bonds.some(shown) || pairs.noneHard ? <div className="cardstock dp-bp"><span className="dp-stepey">4 · Pairings and clashes</span>
        {pairs.pairs.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        {pairs.bonds.filter(shown).map((x, i) => <div key={x.key + i}><Meta>{x.label}</Meta><U u={x} /></div>)}
        {pairs.noneHard && <U u={pairs.noneHard} className="body2 el-domlock dp-note" />}
      </div> : null}
    </>
  );
}
import { GATE_KEYS, gateWord, codexDoorLabel, claimParts, nodes, frame, cueWord, withTail, unit, seatHeadParts, levelAria } from './journeyWords.js';
