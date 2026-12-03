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

import { useState, useRef, Fragment } from 'react';
import './depth.css';
import '../shared/paperPage.css';
import './depthPaper.css';
import { EnergyChaptersPage } from './ChaptersViews.jsx';
import { DP2, SectionArt, STAR_FAMILY, sectionArt, useArtSrc } from './inkArt.jsx';
import { GatesFigure, ShareFigure, SeasonFigure, SeekEase } from './BlueprintFigures.jsx';
import { BrushLevel, ThreadEnds } from '../shared/InkMarks.jsx';

const GATE_NAME = { year: 'Early', month: 'Rising', day: 'Home', hour: 'Late' };
const GATE_AGES = { year: 'birth–15', month: '16–34', day: '35–47', hour: '48 on' };
const GATE_ORDER = ['year', 'month', 'day', 'hour'];
const NUMW = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const isSeeker = (t) => t === 'seeker' || t === 'advisor';

/** A unit's text, with the dev tag when it is still a draft (B3). */
export function U({ u, as: Tag = 'p', className = 'elpos-domread dp-text' }) {
  if (!u?.text) return null;
  return <Tag className={className}>{u.text}{u.draft ? <span className="dp-draft">draft</span> : null}</Tag>;
}

// ── THE PAPER PAGES (UI-A A, owner 2026-12-03, dev only) ─────────────────
// "For reading pages that have one page goes to the next, we don't want to introduce tiles and boxes here, we
// should try let the text lay on the background and the illustrations blend into the background like texts
// writing on paper. We only introduce boxes for a group of visual information of data when necessary."
// Every reading below has a paper form under the switch (shared/paperPage.css, depthPaper.css): a painting that
// opens the page and melts into the ground, the words on the ground, one quiet box for a group of data marks,
// a lock as a line and one button, a door as a plain row. The card reader turns the `.dpp-page` units.
const chunk = (a, n) => a.reduce((o, x, i) => { if (i % n) o[o.length - 1].push(x); else o.push([x]); return o; }, []);
function PaperArt({ src, className = '' }) {
  const a = useArtSrc(DP2 ? src : null, null);
  if (!src || !a.painted) return null;
  return <img className={`paper-art ${className}`} src={a.src} alt="" />;
}
const PU = ({ u }) => <U u={u} className="paper-p" />;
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
export function LifeLine({ positions, age, lit = null, hourUnknown = false, large = false }) {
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
          <span className="dp-gage">{GATE_AGES[g]}</span>
        </span>
      ))}
      <span className="dp-you" style={{ left: `${(gi + frac) * 25}%` }}><span>you · {age}</span></span>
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
            <span className="idg-t">{tie ? <><b>{top[0].domain}</b> and <b>{top[1].domain}</b> carry the most weight in your life</> : <><b>{top[0]?.domain}</b> carries the most weight in your life</>}</span>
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
            <span className="idg-t">You are in your <b>{L.chapters.find((c) => c.key === L.gateNow)?.name.replace(/^The /, '')}</b>{L.current ? <> · {/^[AEIOU]/.test(L.current.persona) ? 'an' : 'a'} <b>{L.current.persona}</b> decade</> : null}</span>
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
              <span className="dp-scrollgo">Read {p.domain} <Use id="ico-arrow-r" /></span>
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
const YEAR_CUE = { quiet: 'Quiet', open: 'Open', tested: 'Tested', mixed: 'Mixed' };
function DomainMeasure({ x, domain }) {
  if (!x) return null;
  return (
    <div className="dp-measure" role="list" aria-label={`${domain} in measures`}>
      <div className="ink-row three" role="listitem" aria-label={`Weight: level ${x.weight} of 5`}><span className="ink-lab dp-mlab">Weight</span><BrushLevel level={x.weight} /><em className="dp-mcue">{x.seats === 0 ? 'no seat' : `${x.seats} ${x.seats === 1 ? 'seat' : 'seats'}`}</em></div>
      {x.year ? <div className="ink-row three" role="listitem" aria-label={`This year: ${YEAR_CUE[x.year.dir]}, weight ${x.year.lvl} of 3`}><span className="ink-lab dp-mlab">This year</span><BrushLevel level={x.year.lvl} max={3} tone={x.year.dir} /><em className="dp-mcue">{YEAR_CUE[x.year.dir]}</em></div> : null}
      {x.effort ? <div className="ink-row three style" role="listitem" aria-label={`How it comes: nearer ${x.effort < 3 ? 'easily' : x.effort > 3 ? 'with effort' : 'neither'}`}><span className="ink-lab dp-mlab">How it comes</span><ThreadEnds at={x.effort} ends={['Easily', 'With effort']} /><em className="dp-mcue" /></div> : null}
    </div>
  );
}
// A domain on paper: its painting, its headline and the three measures as the one box. Then how the reader is,
// the life line as the seats' own box, and the seats two to a page as titled passages.
function DomainPaper({ v, positions, age, hourUnknown, tier, onUpgrade, onChapters, Use, DOM, measure = null }) {
  const [tab, setTab] = useState(0);
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  const blocks = v.blocks.filter((b) => !(b.kind === 'gap' && b.decInGate && adv));
  const seatBlocks = v.blocks.filter((b) => b.kind === 'seat'); const seatCount = seatBlocks.reduce((n, b) => n + (b.count || 1), 0);
  const seatHead = `The ${seatCount === 1 ? 'seat that rules' : `${NUMW[seatCount].toLowerCase()} seats that rule`} your ${v.domain}`;
  const groups = chunk(blocks, 2);
  const tail = (
    <>
      {v.notes?.map((t) => <p key={t} className="paper-p dpp-note">{t}</p>)}
      <Door onClick={onChapters} Use={Use}>See your {v.domain} across your Life Chapters</Door>
    </>
  );
  const passages = (list, render) => chunk(list, 3).map((grp, gi) => (
    <div key={gi} className="paper dpp-page">
      {grp.map((x, i) => <Fragment key={x.label}>{i ? <span className="paper-rule" /> : null}<div className="dpp-seat"><h3 className="paper-h2">{x.label}</h3>{render(x)}</div></Fragment>)}
    </div>
  ));
  return (
    <div className="dpp dpp-domain">
      <div className="paper dpp-page dpp-open">
        <PaperArt src={sectionArt('dom', v.domain)} />
        <span className="paper-ey"><Use id={DOM[v.domain]} className="dpp-eyic" />The domains · {v.domain}</span>
        {v.headline ? <h2 className="paper-h">{v.headline}</h2> : null}
        <p className="paper-p">{v.intro}</p>
        {measure ? <div className="paper-data dpp-measurebox"><DomainMeasure x={measure} domain={v.domain} /></div> : null}
      </div>
      <div className="dpp-tabs" role="tablist">
        {['By position', 'By decade', 'By year'].map((t, i) => (
          <button type="button" role="tab" aria-selected={tab === i} key={t} className={`dpp-tab${tab === i ? ' on' : ''}`} onClick={() => setTab(i)}>{t}{i > 0 ? <small>Advisor</small> : null}</button>
        ))}
      </div>
      {tab === 0 && (<>
        <div className="paper dpp-page">
          <span className="paper-ey">How you are</span>
          {v.how ? <p className="paper-p">{v.how}</p> : null}
          {v.pattern ? <p className="paper-p">{v.pattern.text}</p> : null}
          <span className="paper-rule" />
          {seatBlocks.length > 0 ? <span className="paper-ey">{seatHead}</span> : null}
          <div className="paper-data dpp-lifebox"><LifeLine positions={positions} age={age} lit={v.lit} hourUnknown={hourUnknown} large /></div>
          {blocks.length === 0 ? tail : null}
        </div>
        {seeker ? groups.map((grp, gi) => (
          <div key={gi} className="paper dpp-page">
            <span className="paper-ey">{seatBlocks.length > 0 ? seatHead : `Your ${v.domain}`}</span>
            {grp.map((b, i) => (
              <Fragment key={b.kind === 'gap' ? `g${gi}${i}` : b.seat.id}>
                {i ? <span className="paper-rule" /> : null}
                {b.kind === 'gap'
                  ? <p className="paper-p dpp-gap"><b>{b.label}</b> {b.text}</p>
                  : <div className="dpp-seat"><h3 className="paper-h2">{b.name}</h3><PMeta>{b.meta}</PMeta>{b.text ? <p className="paper-p">{b.text}</p> : null}</div>}
              </Fragment>
            ))}
            {gi === groups.length - 1 ? tail : null}
          </div>
        )) : blocks.length > 0 ? (
          <div className="paper dpp-page">
            <span className="paper-ey">{seatBlocks.length > 0 ? seatHead : `Your ${v.domain}`}</span>
            <div className="dpp-seatlist">
              {blocks.map((b, i) => (b.kind === 'gap'
                ? <div key={`g${i}`} className="dpp-seatrow"><b>{b.label}</b></div>
                : <div key={b.seat.id} className="dpp-seatrow"><b>{b.name}</b><PMeta>{b.meta}</PMeta></div>))}
            </div>
            <Lock what={`Your ${v.domain} seats, what they have already done and what they bring next, open with Seeker.`} onUpgrade={onUpgrade} />
            {tail}
          </div>
        ) : null}
      </>)}
      {tab === 1 && (adv
        ? (v.byDecade.length ? passages(v.byDecade, (x) => <p className="paper-p">{x.text}</p>) : <div className="paper dpp-page"><p className="paper-p">No decade in your reading window rules your {v.domain}.</p></div>)
        : <div className="paper dpp-page"><Lock tier="Advisor" what={`Your ${v.domain} decade by decade opens with Advisor.`} onUpgrade={onUpgrade} /></div>)}
      {tab === 2 && (adv
        ? (v.byYear.length ? passages(v.byYear, (x) => <PU u={x} />) : <div className="paper dpp-page"><p className="paper-p">No year left in this decade touches your {v.domain} directly.</p></div>)
        : <div className="paper dpp-page"><Lock tier="Advisor" what={`Your ${v.domain} year by year opens with Advisor.`} onUpgrade={onUpgrade} /></div>)}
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
      <div className="cardstock dp-head"><SectionArt kind="dom" name={v.domain} shape="band" /><span className="laylab"><Use id={DOM[v.domain]} className="dp-labic" />THE DOMAINS · {v.domain.toUpperCase()}</span>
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
        {seatBlocks.length > 0 && <span className="dp-stepey dp-stephead">The {seatCount === 1 ? 'seat that rules' : `${NUMW[seatCount].toLowerCase()} seats that rule`} your {v.domain}</span>}
        {v.blocks.length > 0 && (
          <div className="cardstock dp-seats">
            {v.blocks.filter((b) => !(b.kind === 'gap' && b.decInGate && adv)).map((b, i) => (b.kind === 'gap'
              ? <div key={`g${i}`} className="dp-gaprow"><b>{b.label}</b> {seeker ? b.text : 'Opens with Seeker.'}</div>
              : (
                <div key={b.seat.id} className="dp-seat">
                  <span className="dp-seatname">{b.name}</span><span className="dp-seatmeta">{b.meta}</span>
                  {seeker ? (b.text ? <p className="elpos-domread dp-text">{b.text}</p> : null) : <p className="dp-locked">This seat’s {v.domain} reading opens with Seeker.</p>}
                </div>
              )))}
            {!seeker && <Lock what={`Your ${v.domain} seats, what they have already done and what they bring next, open with Seeker.`} onUpgrade={onUpgrade} />}
          </div>
        )}
        {v.notes?.map((t) => <p key={t} className="body2 el-domlock dp-note">{t}</p>)}
        <button type="button" className="dp-go2" onClick={onChapters}>See your {v.domain} across your Life Chapters ›</button>
      </>)}
      {tab === 1 && (adv ? (
        <div className="cardstock dp-seats">
          {v.byDecade.length ? v.byDecade.map((x) => <div key={x.label} className="dp-seat"><span className="dp-seatmeta">{x.label}</span><p className="elpos-domread dp-text">{x.text}</p></div>)
            : <p className="body2" style={{ margin: 0 }}>No decade in your reading window rules your {v.domain}.</p>}
        </div>
      ) : <div className="cardstock dp-seats"><Lock tier="Advisor" what={`Your ${v.domain} decade by decade opens with Advisor.`} onUpgrade={onUpgrade} /></div>)}
      {tab === 2 && (adv ? (
        <div className="cardstock dp-seats">
          {v.byYear.length ? v.byYear.map((x) => <div key={x.label} className="dp-seat"><span className="dp-seatmeta">{x.label}</span><U u={x} /></div>)
            : <p className="body2" style={{ margin: 0 }}>No year left in this decade touches your {v.domain} directly.</p>}
        </div>
      ) : <div className="cardstock dp-seats"><Lock tier="Advisor" what={`Your ${v.domain} year by year opens with Advisor.`} onUpgrade={onUpgrade} /></div>)}
    </>
  );
}

// ── Life Chapters ────────────────────────────────────────────────────
const BoxedLifeLine = (props) => <div className="paper-data dpp-lifebox"><LifeLine {...props} /></div>;
export function ChaptersPage({ L, positions, hourUnknown, tier, onUpgrade, onOpenDomain, onDiscoverHour, onOpenStars, Use }) {
  // Life Chapters, energy first (owner 2026-10-21): ChaptersViews.jsx; the round-1 page retired (A4)
  const page = <EnergyChaptersPage L={L} positions={positions} hourUnknown={hourUnknown} tier={tier} onUpgrade={onUpgrade} onOpenDomain={onOpenDomain} onDiscoverHour={onDiscoverHour} onOpenStars={onOpenStars} Use={Use} U={U} Lock={Lock} LifeLine={DP2 ? BoxedLifeLine : LifeLine} />;
  // on paper (UI-A A): the cards lose their boxes in depthPaper.css, the paintings melt in, and the life line is the data box
  return DP2 ? <div className="dpp dpp-chapters">{page}</div> : page;
}

// ── Stars ────────────────────────────────────────────────────────────
// Owner STAR-L1 A (2026-11-14) hid unwritten star units on elementum.life while the
// batch was written; the batch landed the same day (283 units, 0% drafts), so the
// hiding is off and every unit shows.
const shown = (u) => !!u;
function StarCard({ s, kind, seeker, art = false }) {
  const readings = (s.readings || [s.reading]).filter(shown);
  return (
    <div className={`cardstock dp-starcard ${kind}`}>
      {art ? <SectionArt kind="star" name={STAR_FAMILY[s.id]} shape="band low" /> : null}
      <span className={`dp-star ${kind === 'help' ? 'gift' : kind}`} style={{ alignSelf: 'flex-start' }}>{s.en}</span><span className="dp-zh">a star · {s.zh}</span>
      <span className="dp-seatmeta">{s.where}</span>
      {shown(s.line) && <U u={s.line} className="dp-one" />}
      {seeker ? readings.map((r, i) => <div key={i}>{r.label && <span className="dp-seatmeta">{r.label}</span>}<U u={r} />{shown(r.emptyNote) && <U u={r.emptyNote} />}</div>) : <p className="dp-locked">Its full reading opens with Seeker.</p>}
    </div>
  );
}
// The stars on paper: the claim and who is here, then one page for each family of guests (at most two guests to
// a page) with the family's painting melting in on its first page, then the guests the years bring.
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
const STAR_HEAD = { help: 'Guests who help', test: 'Guests who test', come: 'Guests on their way' };
function StarsPaper({ S, tier, onUpgrade, Use }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  const yearStars = S.yearStars.filter((s) => adv ? shown(s.reading) : true);
  const years = [...new Set(yearStars.flatMap((s) => s.years))].sort();
  // one page per family inside each kind, two guests at most, the painting on the family's first page only
  const painted = new Set();
  const pagesOf = (list, kind) => {
    const fams = []; const by = {};
    list.forEach((x) => { const f = STAR_FAMILY[x.id] || x.id; if (!by[f]) { by[f] = []; fams.push(f); } by[f].push(x); });
    return fams.flatMap((f) => chunk(by[f], 2).map((items) => { const art = !painted.has(f) && STAR_FAMILY[items[0].id] ? f : null; painted.add(f); return { kind, fam: f, items, art }; }));
  };
  const fold = (list) => list.reduce((o, pg) => { const prev = o[o.length - 1]; if (prev && !pg.art && pg.items.length === 1 && prev.items.length === 1) prev.items = [...prev.items, ...pg.items]; else o.push(pg); return o; }, []);
  const pages = [...fold(pagesOf(S.help, 'help')), ...fold(pagesOf(S.test, 'test')), ...fold(pagesOf(S.arriving, 'come'))];
  const yearPages = adv ? chunk(yearStars, 3) : [];
  const lastIsGuest = yearPages.length === 0;
  const foot = (
    <>
      {years.length > 0 && !adv ? <><span className="paper-rule" /><Lock tier="Advisor" what={`The guests your years bring, from ${years[0]} to ${years[years.length - 1]}, open with Advisor.`} onUpgrade={onUpgrade} /></> : null}
      {!seeker ? <><span className="paper-rule" /><Lock what="Every guest’s reading, and the guests your decades bring, open with Seeker." onUpgrade={onUpgrade} /></> : null}
    </>
  );
  return (
    <div className="dpp dpp-stars">
      <div className="paper dpp-page dpp-open">
        <span className="paper-ey"><Use id="ico-spark" className="dpp-eyic" />Your stars</span>
        <h2 className="paper-h">{S.claim.text}</h2>
        <p className="paper-p">The stars are an older, lighter layer of your reading. Each one is a guest that colours one part of your life at certain ages, and none of them outweighs the rest of your chart.</p>
        <span className="paper-rule" />
        {[['help', S.help], ['test', S.test], ['come', S.arriving]].filter(([, l]) => l.length).map(([k, l]) => (
          <div key={k} className="dpp-who">
            <span className="paper-ey">{STAR_HEAD[k]}</span>
            <div className="dpp-chips">{l.map((x) => <span key={x.id + (x.decade?.startYear || '')} className={`dp-star ${k === 'help' ? 'gift' : k}`}>{x.en}{k === 'come' && x.decade ? ` · ${x.decade.startYear} to ${x.decade.endYear}` : ''}</span>)}</div>
          </div>
        ))}
        {pages.length === 0 && lastIsGuest ? foot : null}
      </div>
      {pages.map((pg, pi) => (
        <div key={pi} className={`paper dpp-page dpp-starpage ${pg.kind}`}>
          {pg.art ? <PaperArt src={sectionArt('star', pg.art)} className="low" /> : null}
          <span className="paper-ey">{STAR_HEAD[pg.kind]}</span>
          {pg.items.map((x, i) => (
            <Fragment key={x.id + (x.decade?.startYear || '')}>
              {i ? <span className="paper-rule" /> : null}
              {pg.kind === 'come' && !seeker
                ? <div className="dpp-star"><div className="dpp-starhead"><span className="dp-star come">{x.en}</span><span className="dp-zh">a star · {x.zh}</span></div><PMeta>{x.where}</PMeta></div>
                : <StarPassage s={x} kind={pg.kind} seeker={seeker} />}
            </Fragment>
          ))}
          {pi === pages.length - 1 && lastIsGuest ? foot : null}
        </div>
      ))}
      {yearPages.map((grp, gi) => (
        <div key={`y${gi}`} className="paper dpp-page dpp-starpage years">
          <span className="paper-ey">Guests your years bring{yearPages.length > 1 ? ` · ${gi + 1} of ${yearPages.length}` : ''}</span>
          {grp.map((x, i) => (
            <Fragment key={x.id}>
              {i ? <span className="paper-rule" /> : null}
              <div className="dpp-star"><h3 className="paper-h2">{x.when}</h3><PMeta>{x.en} · {x.zh}</PMeta><PU u={x.reading} /></div>
            </Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}
export function StarsPage({ S, tier, onUpgrade, Use }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  if (DP2) return <StarsPaper S={S} tier={tier} onUpgrade={onUpgrade} Use={Use} />;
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
      ) : <div className="cardstock dp-seats"><Lock tier="Advisor" what={`The guests your years bring, from ${years[0]} to ${years[years.length - 1]}, open with Advisor.`} onUpgrade={onUpgrade} /></div>)}
      {!seeker && <Lock what="Every guest’s reading, and the guests your decades bring, open with Seeker." onUpgrade={onUpgrade} />}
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
function BlueprintPaper({ B, tier, onUpgrade, seek, ease, Use, art, cols, shares }) {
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
      <p className="paper-p">The decoding of your chart: why the rest of your reading comes out the way it does.</p>
      {adv ? <PU u={B.structure.reading} /> : null}
      <div className={`dpp-parts${adv ? ' short' : ''}`}>
        {BP_PARTS.map(([t, d], i) => <div key={t} className="dpp-part">{adv ? <i>{i + 1}</i> : <Use id="ico-lock" />}<span><b>{t}</b>{adv ? null : <small>{d}</small>}</span></div>)}
      </div>
      {adv ? null : <Lock tier="Advisor" what="The four parts of your Blueprint open with Advisor." onUpgrade={onUpgrade} />}
    </div>
  );
  if (!adv) return <div className="dpp dpp-blueprint">{open}</div>;
  const { structure: s, runs: r, seen, pairs } = B;
  const fig = !!(cols && B.fig);
  const month = fig ? cols.find((c) => c.key === 'month') : null; const hasSeason = !!r.season || r.needs.length > 0;
  const se = <SeekEase seek={seek} ease={ease} Use={Use} />;
  const item = (x, key) => <div key={key} className="dpp-item"><PMeta>{x.label}</PMeta><PU u={x} /></div>;
  const seasonWords = (
    <>
      {r.season ? <><p className="paper-p"><Lead>Your season · 调候.</Lead></p><div className="dpp-item"><PMeta>{r.seasonCell.name} · 穷通宝鉴</PMeta><PU u={r.season} />{r.bridge ? <PU u={r.bridge} /> : null}</div></> : null}
      {r.needs.map((x) => item(x, x.key))}
    </>
  );
  return (
    <div className="dpp dpp-blueprint">
      {open}
      <div className="paper dpp-page"><span className="paper-ey">1 · Your structure</span>
        {fig ? <GatesFigure cols={cols} mode="structure" pick={B.fig.pick} Use={Use} /> : null}
        <div className="dpp-item"><PMeta>why · the revealed-stem rule</PMeta><PU u={s.rule} /></div>
        <p className="paper-p"><Lead>{s.statusLabel}</Lead> {s.status.text}{s.status.draft ? <span className="dp-draft">draft</span> : null}</p>
        {s.rescue ? <div className="dpp-item"><PMeta>{s.rescue.label}</PMeta><PU u={s.rescue} /></div> : null}
      </div>
      <div className="paper dpp-page"><span className="paper-ey">2 · What your chart runs on and lacks</span>
        {fig ? <ShareFigure shares={shares} top={B.fig.top} Use={Use} /> : null}
        <p className="paper-p"><Lead>Strongest.</Lead> {r.strongest.text}{r.strongest.draft ? <span className="dp-draft">draft</span> : null}</p>
        {r.missing.length > 0 ? <p className="paper-p"><Lead>Missing.</Lead></p> : null}
        {r.missing.map((x) => item(x, x.god))}
        {fig && hasSeason ? null : <>{seasonWords}{se}</>}
      </div>
      {fig && hasSeason ? (
        <div className="paper dpp-page"><span className="paper-ey">2 · What your season asks</span>
          <SeasonFigure col={month} asks={B.fig.asks} hourUnknown={cols.some((c) => c.unset)} Use={Use} />
          {seasonWords}
          {se}
        </div>
      ) : null}
      <div className="paper dpp-page"><span className="paper-ey">3 · Seen</span>
        {fig ? <GatesFigure cols={cols} mode="plain" Use={Use} /> : null}
        <p className="paper-p"><Lead>In plain view.</Lead></p>
        {seen.plain.map((x) => item(x, x.key))}
      </div>
      <div className="paper dpp-page"><span className="paper-ey">3 · Unseen</span>
        {fig ? <GatesFigure cols={cols} mode="inside" Use={Use} /> : null}
        <p className="paper-p"><Lead>Inside.</Lead></p>
        {seen.inside.map((x) => item(x, x.key))}
        <PU u={seen.close} />
      </div>
      <div className="paper dpp-page"><span className="paper-ey">4 · Pairings and clashes</span>
        {fig ? <GatesFigure cols={cols} mode="ties" bonds={pairs.bonds} Use={Use} /> : null}
        {pairs.pairs.map((x) => item(x, x.key))}
        {pairs.bonds.map((x, i) => item(x, x.key + i))}
        {pairs.noneHard ? <U u={pairs.noneHard} className="paper-p dpp-note" /> : null}
      </div>
    </div>
  );
}
export function BlueprintPage({ B, tier, onUpgrade, seek, ease, Use, art = null, cols = null, shares = null }) {
  if (DP2) return <BlueprintPaper B={B} tier={tier} onUpgrade={onUpgrade} seek={seek} ease={ease} Use={Use} art={art} cols={cols} shares={shares} />;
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
          <Meta>why · the revealed-stem rule</Meta><U u={s.rule} />
          <p className="elpos-domread dp-text"><Lab>{s.statusLabel}</Lab> {s.status.text}{s.status.draft ? <span className="dp-draft">draft</span> : null}</p>
          {s.rescue && <><Meta>{s.rescue.label}</Meta><U u={s.rescue} /></>}
        </div>
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">2 · What your chart runs on and lacks</span>
          <ShareFigure shares={shares} top={B.fig.top} Use={Use} />
          <p className="elpos-domread dp-text"><Lab>Strongest.</Lab> {r.strongest.text}{r.strongest.draft ? <span className="dp-draft">draft</span> : null}</p>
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
          <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>In plain view.</Lab></p>
          {seen.plain.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        </div>
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">3 · Unseen</span>
          <GatesFigure cols={cols} mode="inside" Use={Use} />
          <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Inside.</Lab></p>
          {seen.inside.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
          <U u={seen.close} />
        </div>
        <div className="cardstock dp-bp dp-bpf"><span className="dp-stepey">4 · Pairings and clashes</span>
          <GatesFigure cols={cols} mode="ties" bonds={pairs.bonds} Use={Use} />
          {pairs.pairs.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
          {pairs.bonds.map((x, i) => <div key={x.key + i}><Meta>{x.label}</Meta><U u={x} /></div>)}
          {pairs.noneHard && <U u={pairs.noneHard} className="body2 el-domlock dp-note" />}
        </div>
      </>
    );
  }
  return (
    <>
      {head}
      <div className="cardstock dp-bp"><span className="dp-stepey">1 · Your structure</span>
        <U u={s.reading} />
        <Meta>why · the revealed-stem rule</Meta><U u={s.rule} />
        <p className="elpos-domread dp-text"><Lab>{s.statusLabel}</Lab> {s.status.text}{s.status.draft ? <span className="dp-draft">draft</span> : null}</p>
        {s.rescue && <><Meta>{s.rescue.label}</Meta><U u={s.rescue} /></>}
      </div>
      <div className="cardstock dp-bp"><span className="dp-stepey">2 · What your chart runs on and lacks</span>
        <p className="elpos-domread dp-text"><Lab>Strongest.</Lab> {r.strongest.text}{r.strongest.draft ? <span className="dp-draft">draft</span> : null}</p>
        {r.missing.length > 0 && <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Missing.</Lab></p>}
        {r.missing.map((x) => <div key={x.god}><Meta>{x.label}</Meta><U u={x} /></div>)}
        {r.season && <><p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Your season · 调候.</Lab></p><Meta>{r.seasonCell.name} · 穷通宝鉴</Meta><U u={r.season} />{r.bridge && <U u={r.bridge} />}</>}
        {r.needs.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        <div className="dp-seekease">
          <span className="role-pill cat"><Use id="ar-up" />Seek</span>{seek.map((e) => <span key={e} className={`node n-${e} dp-mini`} />)}
          <span className="role-pill fric" style={{ marginLeft: 10 }}><Use id="ar-down" />Ease</span>{ease.map((e) => <span key={e} className={`node n-${e} dp-mini`} />)}
        </div>
      </div>
      <div className="cardstock dp-bp"><span className="dp-stepey">3 · Seen and unseen</span>
        <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>In plain view.</Lab></p>
        {seen.plain.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        <p className="elpos-domread dp-text" style={{ marginBottom: 0 }}><Lab>Inside.</Lab></p>
        {seen.inside.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        <U u={seen.close} />
      </div>
      <div className="cardstock dp-bp"><span className="dp-stepey">4 · Pairings and clashes</span>
        {pairs.pairs.map((x) => <div key={x.key}><Meta>{x.label}</Meta><U u={x} /></div>)}
        {pairs.bonds.map((x, i) => <div key={x.key + i}><Meta>{x.label}</Meta><U u={x} /></div>)}
        {pairs.noneHard && <U u={pairs.noneHard} className="body2 el-domlock dp-note" />}
      </div>
    </>
  );
}
