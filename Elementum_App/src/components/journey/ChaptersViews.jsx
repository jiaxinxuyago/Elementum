import { useState } from 'react';
// ===================================================================
// ELEMENTUM · ChaptersViews — Life Chapters, energy first
// ===================================================================
// Owner direction 2026-10-21 and rulings L1–L10, R1–R4 all A (record:
// Memory/handoffs/2026-10-19-life-chapters-content/
// 03_RULINGS.md). Every chapter opens on the energy it carries, drawn in
// Your Almanac's language (L10 A): the element mark with its grow or
// release arrow, the lift meter, the eight-domain board. Then the words:
// the energy, underneath, where it lands, working with it (the chapter the
// reader is in), the decades, and the years (Advisor).
// Tiers (R3 A): free sees the claim, the life line, the strip, each
// chapter's energy, lift and domain board, and the decade labels; Seeker
// the chapter and decade readings; Advisor the years.
// The model is chaptersResolve.js; ChaptersPage (DepthViews.jsx) hands over
// when the model is the energy one, passing its shared U, Lock and LifeLine.
// ===================================================================

import './chapters.css';
import { DP1, DP2, SectionArt } from './inkArt.jsx';
import { FitPages } from './paperFit.jsx';
import { LiftArrows, BeadCount } from '../shared/InkMarks.jsx';
import { InkDot } from './inkDot.jsx';

const DOMI = { Wealth: 'dom-wealth', Health: 'dom-health', Career: 'dom-career', Love: 'dom-love', Family: 'dom-family', Social: 'dom-social', Mind: 'dom-mind', Growth: 'dom-growth' };
const FNI = Object.fromEntries(['body', 'mind', 'expression', 'action', 'order'].map((k) => [fnName(k), `fn-${k}`]));
const LIFT_COL = ['#9e5540', '#c08a6f', '#cdbe9e', '#8fa982', '#587a4d'];
const isSeeker = (t) => t === 'seeker' || t === 'advisor';
const an = (w) => (/^[AEIOU]/.test(w) ? 'an' : 'a');

// INK1 (owner 2026-12-04, dev only): "When an energy is introduced on a page as a dominant character, use the ink dot
// image icon ... For life chapter, year, month and day energies, we need to use the ink dot icon". So a chapter's, a
// decade's and a year's energy is its ink dot, as on the energy pages and in the Almanac, with the lift badge kept.
// No dot is drawn under 20 px. `ink={false}` keeps the line sign where an energy is not the period's own (Seek).
const INK_PX = { xs: 20, s: 22, m: 30, l: 44 };
function El({ el, dir, size = 'm', Use, ink = true }) {
  if (DP2 && ink) return (
    <span className={`lc-ink lc-ink-${size}`} aria-label={elName(el)}>
      <InkDot el={el.toLowerCase()} size={INK_PX[size] || 22} Use={Use} />
      {dir ? <span className={`lc-dir ${dir}`}><Use id={dir === 'grow' ? 'ar-up' : 'ar-down'} /></span> : null}
    </span>
  );
  return (
    <span className={`lc-el lc-${size}`} style={{ '--c': `var(--${el.toLowerCase()}Deep)` }} aria-label={elName(el)}>
      <Use id={`el-${el.toLowerCase()}`} />
      {dir ? <span className={`lc-dir ${dir}`}><Use id={dir === 'grow' ? 'ar-up' : 'ar-down'} /></span> : null}
    </span>
  );
}
// LCV1 (owner 2026-12-03, dev only): "life chapters are still using dash lines for metrics ... arrows for lift and weights".
// On paper the lift is the arrow the reader knows from Grow and Release, one or two, with its words beside it.
const LIFT_DIR = ['down', 'down', 'even', 'up', 'up'];
function Lift({ lift, label = true }) {
  const s = lift.step;
  if (DP2) return (
    <span className={`lc-lift lc-liftv ${LIFT_DIR[s] || 'even'}`}>
      <LiftArrows step={s} size={label ? 16 : 14} label={lift.word} />
      {label ? <span className="lc-liftw">{lift.word}</span> : null}
    </span>
  );
  return (
    <span className="lc-lift">
      <span className="lc-meter" role="img" aria-label={lift.word}>{LIFT_COL.map((c, i) => <i key={i} className={i === s ? 'on' : ''} style={{ background: (s >= 2 ? i >= 2 && i <= s : i >= s && i <= 2) ? c : undefined }} />)}</span>
      {label ? <span className="lc-liftw">{lift.word}</span> : null}
    </span>
  );
}
// LCV1: how much of a chapter each part of life carries. The weight runs 0 to 4 (the energy's own domains 2, the
// ground's 1, the gate's 1), so four beads, none lost. A part that carries something stands in full ink with its beads
// under it. A part that carries nothing is pale and has none. Beads, not the ring that was tried (LCV3 A, owner 2026-12-03).
const BOARD_MAX = 4;
function BoardPaper({ board, picks, onOpenDomain, Use }) {
  return (
    <>
      <div className="lc-board lc-boardv">
        {board.map(({ domain, w }) => (
          <button type="button" key={domain} className={`lc-dom${w ? ' lit' : ' off'}${picks.includes(domain) ? ' pick' : ''}`} aria-label={`${domain}: ${w} of ${BOARD_MAX}`} onClick={() => onOpenDomain(domain)}>
            <span className="lc-ring">
              <Use id={DOMI[domain]} />
            </span>
            <span className="lc-dn">{domain}</span>
            <span className="lc-beads">{w ? <BeadCount k={Math.min(w, BOARD_MAX)} n={BOARD_MAX} /> : null}</span>
          </button>
        ))}
      </div>
      <p className="lc-boardcap">The beads count how much of this chapter lands in each part of your life.</p>
    </>
  );
}
function Board({ board, picks, onOpenDomain, Use }) {
  if (DP2) return <BoardPaper board={board} picks={picks} onOpenDomain={onOpenDomain} Use={Use} />;
  return (
    <div className="lc-board">
      {board.map(({ domain, w }) => (
        <button type="button" key={domain} className={`lc-dom${w ? '' : ' off'}${picks.includes(domain) ? ' pick' : ''}`} onClick={() => onOpenDomain(domain)}>
          <span className="lc-ring"><Use id={DOMI[domain]} /></span>
          <span className="lc-dn">{domain}</span>
          <span className="lc-pips">{[1, 2, 3, 4].map((i) => <i key={i} className={w >= i ? 'on' : ''} />)}</span>
        </button>
      ))}
    </div>
  );
}
const Sec = ({ children }) => <span className="lc-sec">{children}</span>;
// On paper (UI-A A, owner 2026-12-03, dev only) a long chapter breaks into pages the card reader can turn:
// where the chapter lands is a page of its own under the chapter's name, and the years read two to a page.
function LandPage({ name, children }) {
  return DP2 ? <div className="lc-landpg"><span className="lc-pgname">{name}</span>{children}</div> : children;
}
const yearPages = (ys) => ys.reduce((o, y, i) => { if (i % 2) o[o.length - 1].push(y); else o.push([y]); return o; }, []);

function YearCard({ y, U, Use, onOpenStars }) {
  return (
    <div className={`lc-year${y.status === 'now' ? ' now' : ''}`}>
      {y.newDecade ? <span className="lc-newdec">{nodes(frame('code.ChaptersViews.year_head', 'new_decade'), { el: elName(y.newDecade) })}</span> : null}
      <div className="lc-yh"><El el={y.el} dir={y.dir} size="s" Use={Use} /><b>{nodes(frame('code.ChaptersViews.year_head', 'head'), { year: y.year, an: an(elName(y.el)), el: elName(y.el) })}</b><small>{y.status === 'now' ? nodes(frame('code.ChaptersViews.year_head', 'now'), { fn: y.fn }) : ['', y.fn]}</small><Lift lift={y.lift} label={false} /></div>
      <U u={y} />
      {y.land ? <><span className="lc-land">{y.land.label}</span><U u={y.land} /></> : null}
      {y.stars.length ? <div className="lc-stars">{y.stars.map((s) => <button type="button" key={s.id} className="dp-star come" onClick={onOpenStars}>{s.en}</button>)}</div> : null}
    </div>
  );
}

export function EnergyChaptersPage({ L, positions, hourUnknown, tier, onUpgrade, onOpenDomain, onDiscoverHour, onOpenStars, Use, U, Lock, LifeLine }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  const nowYear = L.years[0];
  // THE SHORTER PAGE (owner N5 A, 2026-11-29; Pre-Beta design pass): the current chapter in full, the
  // current and the next decade with their lines, every other decade as a label with its lift meter,
  // and a lived chapter keeps its energy line. Every line stays reachable behind one switch.
  const [fullPick, setFull] = useState(false);
  const full = fullPick || !DP1;   // the dev bar's "before" view: every line, as it was
  const allDec = L.chapters.flatMap((c) => c.decades).sort((x, y) => x.startYear - y.startYear);
  const nowIdx = allDec.findIndex((d) => d.tense === 'now');
  const nextStart = nowIdx >= 0 && allDec[nowIdx + 1] ? allDec[nowIdx + 1].startYear : null;
  return (
    <>
      <div className="cardstock dp-head"><span className="laylab"><Use id="tab-today" className="dp-labic" />YOUR LIFE CHAPTERS</span>
        <span className="serifline el-teasetitle dp-title">{L.claim.text}</span>
        <p className="body2" style={{ margin: '0 0 2px' }}>Your chart has four gates, and each one is a stretch of your life. Each carries an energy, and so does every ten-year decade inside it. Whether your chart grows that energy or releases it sets the tone of those years.</p>
        <LifeLine positions={positions} age={L.age} hourUnknown={hourUnknown} large />
        <div className="lc-strip">{L.strip.map((s) => <span key={s.startAge} className={`lc-dc s${s.step}${s.now ? ' now' : ''}`}><El el={s.el} size="xs" Use={Use} /><b>{s.startAge}</b>{elName(s.el)}</span>)}</div>
        <p className="body2 el-domlock" style={{ margin: '4px 0 0' }}>Each decade is an energy. Green ones lift your chart, rust ones weigh on it.</p></div>
      {L.chapters.map((c) => (
        <div key={c.key} className={`cardstock dp-chap lc-chap${c.status === 'now' ? ' cur' : c.status === 'coming' ? ' fut' : ''}`}>
          <SectionArt kind="chapter" name={chapterWordIn(c.name) ?? ''} shape="band" />
          <div className="dp-chh"><span className="dp-cn">{c.name}</span><span className={`dp-cs${c.status === 'now' ? ' now' : ''}`}>{c.span} · {c.status === 'coming' ? `from ${c.fromYear ?? ''}` : c.status}</span></div>
          {c.closed ? (
            <div className="dp-gaprow">Your Hour Gate is closed. Add your birth hour to read your Late Chapter. <button type="button" className="dp-inline" onClick={onDiscoverHour}>Add your hour ›</button></div>
          ) : (<>
            <div className="lc-ehead">
              <El el={c.energy.el} dir={c.energy.dir} size="l" Use={Use} />
              <div className="lc-eh">
                <span className="lc-en">{elName(c.energy.el)}{c.energy.ground ? <small> over {elName(c.energy.ground.el)}</small> : null}</span>
                <span className="lc-ef"><Use id={FNI[c.energy.fn]} />{c.energy.fn} · {L.fnWord[c.energy.fn]} · you {c.energy.dir} it</span>
              </div>
            </div>
            <Lift lift={c.energy.lift} />
            {seeker ? <>
              {full || c.status !== 'coming' ? <><Sec>The energy</Sec><U u={c.energyU} /></> : null}
              {(full || c.status === 'now') && c.groundU ? <><Sec>Underneath · {elName(c.energy.ground.el)}, {c.energy.ground.fn}</Sec><U u={c.groundU} /></> : null}
            </> : <p className="dp-locked">This chapter’s reading opens with Seeker.</p>}
            {full || c.status === 'now' ? <LandPage name={c.name}>
            <Sec>Where it lands</Sec>
            <Board board={c.board} picks={c.lines.map((x) => x.domain)} onOpenDomain={onOpenDomain} Use={Use} />
            {seeker && c.lines.map((x) => (
              <div key={x.domain} className="lc-line"><span className="lc-ring sm"><Use id={DOMI[x.domain]} /></span><U u={x} /></div>
            ))}
            {seeker && c.manual ? <>
              <Sec>Working with it</Sec><U u={c.manual} />
              {c.manual.seek.length ? <div className="lc-seek"><span className="role-pill cat"><Use id="ar-up" />Seek</span>{c.manual.seek.map((s) => <span key={s.el} className="lc-seekel"><El el={s.el} size="s" Use={Use} ink={false} />{elName(s.el)}, {s.fn}</span>)}{c.manual.brings ? <span className="lc-brings">{c.manual.brings}</span> : null}</div> : null}
            </> : null}
            </LandPage> : null}
          </>)}
          {c.decades.map((d) => (
            <div key={d.startYear} className={`dp-dec lc-dec${d.tense === 'now' ? ' now' : ''}`}>
              <div className="lc-dh"><El el={d.el} dir={d.dir} size="s" Use={Use} /><span className="dp-when">{d.label} · {d.fn}</span><Lift lift={d.lift} label={false} /></div>
              {seeker && (full || d.tense === 'now' || d.startYear === nextStart) ? <U u={d} /> : null}
              {d.tense === 'now' && seeker && d.ground ? <><Sec>Underneath · {d.groundEl}</Sec><U u={d.ground} /></> : null}
              {d.tense === 'now' && seeker && d.favours?.length ? <>
                <Sec>This decade favours</Sec>
                <div className="lc-favs">{d.favours.map((f) => <div key={f.domain} className="lc-fav"><span className="lc-ring sm"><Use id={DOMI[f.domain]} /></span><b>{f.lean}</b><em>over</em><span>{f.over}</span>{f.draft ? <span className="dp-draft">draft</span> : null}</div>)}</div>
              </> : null}
              {d.tense === 'now' && (
                <>
                  <div className="lc-lived">{L.lived.map((y) => <span key={y.year} className={`lc-yc s${y.step}`}><El el={y.el} size="xs" Use={Use} />{y.year}</span>)}</div>
                  {adv ? (DP2 ? yearPages(L.years) : [L.years]).map((grp) => <div key={grp[0]?.year ?? 'y'} className="lc-years">{grp.map((y) => <YearCard key={y.year} y={y} U={U} Use={Use} onOpenStars={onOpenStars} />)}</div>)
                    : nowYear ? <Lock tier="Advisor" what={frame('code.ChaptersViews.years_lock', '-', { year: nowYear.year, an: an(elName(nowYear.el)), el: elName(nowYear.el), last_year: L.years[L.years.length - 1].year })} onUpgrade={onUpgrade} /> : null}
                </>
              )}
            </div>
          ))}
        </div>
      ))}
      {seeker && DP1 ? <button type="button" className="lc-full" onClick={() => setFull((v) => !v)}>{full ? 'Show the short page' : 'Show every chapter in full'}</button> : null}
      {!seeker && <Lock what="Your chapter and decade readings open with Seeker." onUpgrade={onUpgrade} />}
    </>
  );
}

// ── LIFE CHAPTERS ON PAPER, PAGE BY PAGE (UI-A A, LS1 and LS2, owner 2026-12-03, dev only) ──────────────
// "avoid scroll down to new sections ... treat each reading section with the same significance so the user
// cannot omit them". The same reading and the same marks, laid into pages that fit the screen (paperFit.jsx).
// A chapter opens under its painting. Its natural blocks follow in order: the energy, what lies underneath,
// where it lands (the board, then each part of life), working with it, each decade, each year. A chapter that
// runs on keeps its name over the pages that follow. Nothing is reworded.
// UX-R1b A: the line that explained the gates and decades is not shown here. The reading closes on the door to
// the Codex (`codex`, handed over by DepthViews). F14 (owner Q16, 2026-12-04): the pill here reads "Grow". The older page above (EnergyChaptersPage, drawn where the design pass is off) keeps "Seek".
const CHAP_ART = (c) => chapterWordIn(c.name) ?? '';
// LCV2 (owner 2026-12-03, dev only): "the user won't be able to understand these represent age". Every bare number that
// stands for an age gets its word: the chapter's span here, the decades' age line on the opening page.
const AGE_SPAN = Object.fromEntries(GATE_KEYS.map((g) => [g, gateWord(g, 'age_span_head')]));
const spanOf = (c) => AGE_SPAN[c.key] || c.span;
export function ChaptersPaper({ L, positions, hourUnknown, tier, onUpgrade, onOpenDomain, onDiscoverHour, onOpenStars, Use, U, Lock, LifeLine, codex = null }) {
  const seeker = isSeeker(tier); const adv = tier === 'advisor';
  const nowYear = L.years[0];
  const [full, setFull] = useState(false);
  const allDec = L.chapters.flatMap((c) => c.decades).sort((x, y) => x.startYear - y.startYear);
  const nowIdx = allDec.findIndex((d) => d.tense === 'now');
  const nextStart = nowIdx >= 0 && allDec[nowIdx + 1] ? allDec[nowIdx + 1].startYear : null;
  const blocks = L.chapters.flatMap((c) => {
    const g = c.key; const k = (x) => `${g}:${x}:${full ? 'f' : 's'}${tier}`;
    const open = full || c.status === 'now';
    const out = [{ key: k('intro'), group: g, art: true, c, node: (
      <>
        <div className="dp-chh"><span className="dp-cn">{c.name}</span><span className={`dp-cs${c.status === 'now' ? ' now' : ''}`}>{spanOf(c)} · {c.status === 'coming' ? `from ${c.fromYear ?? ''}` : c.status}</span></div>
        {c.closed ? (
          <div className="dp-gaprow">Your Hour Gate is closed. Add your birth hour to read your Late Chapter. <button type="button" className="dp-inline" onClick={onDiscoverHour}>Add your hour ›</button></div>
        ) : (
          <>
            <div className="lc-ehead">
              <El el={c.energy.el} dir={c.energy.dir} size="l" Use={Use} />
              <div className="lc-eh">
                <span className="lc-en">{elName(c.energy.el)}{c.energy.ground ? <small> over {elName(c.energy.ground.el)}</small> : null}</span>
                <span className="lc-ef"><Use id={FNI[c.energy.fn]} />{c.energy.fn} · {L.fnWord[c.energy.fn]} · you {c.energy.dir} it</span>
              </div>
            </div>
            <Lift lift={c.energy.lift} />
            {seeker ? null : <p className="dp-locked">This chapter’s reading opens with Seeker.</p>}
          </>
        )}
      </>
    ) }];
    // the chapter's name and its reading are two blocks: when the chapter needs a second page the break falls between them, not after them
    if (!c.closed && seeker && (full || c.status !== 'coming')) out.push({ key: k('energy'), group: g, c, node: <><Sec>The energy</Sec><U u={c.energyU} /></> });
    if (!c.closed) {
      if (seeker && open && c.groundU) out.push({ key: k('ground'), group: g, c, node: <><Sec>Underneath · {elName(c.energy.ground.el)}, {c.energy.ground.fn}</Sec><U u={c.groundU} /></> });
      if (open) {
        out.push({ key: k('land'), group: g, c, node: <><Sec>Where it lands</Sec><Board board={c.board} picks={c.lines.map((x) => x.domain)} onOpenDomain={onOpenDomain} Use={Use} /></> });
        if (seeker) c.lines.forEach((x) => out.push({ key: k(`line${x.domain}`), group: g, c, node: <div className="lc-line"><span className="lc-ring sm"><Use id={DOMI[x.domain]} /></span><U u={x} /></div> }));
        if (seeker && c.manual) out.push({ key: k('manual'), group: g, c, node: (
          <>
            <Sec>Working with it</Sec><U u={c.manual} />
            {c.manual.seek.length ? <div className="lc-seek"><span className="role-pill cat"><Use id="ar-up" />{roleWord('grow')}</span>{c.manual.seek.map((x) => <span key={x.el} className="lc-seekel"><El el={x.el} size="s" Use={Use} ink={false} />{elName(x.el)}, {x.fn}</span>)}{c.manual.brings ? <span className="lc-brings">{c.manual.brings}</span> : null}</div> : null}
          </>
        ) });
      }
    }
    c.decades.forEach((d) => {
      const now = d.tense === 'now';
      out.push({ key: k(`dec${d.startYear}`), group: g, c, keep: true, node: (
        <div className={`dp-dec lc-dec${now ? ' now' : ''}`}>
          <div className="lc-dh"><El el={d.el} dir={d.dir} size="s" Use={Use} /><span className="dp-when">{d.label} · {d.fn}</span><Lift lift={d.lift} label={false} /></div>
          {seeker && (full || now || d.startYear === nextStart) ? <U u={d} /> : null}
          {now && seeker && d.ground ? <><Sec>Underneath · {d.groundEl}</Sec><U u={d.ground} /></> : null}
        </div>
      ) });
      if (now && seeker && d.favours?.length) out.push({ key: k(`fav${d.startYear}`), group: g, c, node: (
        <>
          <Sec>This decade favours</Sec>
          <div className="lc-favs">{d.favours.map((f) => <div key={f.domain} className="lc-fav"><span className="lc-ring sm"><Use id={DOMI[f.domain]} /></span><b>{f.lean}</b><em>over</em><span>{f.over}</span>{f.draft ? <span className="dp-draft">draft</span> : null}</div>)}</div>
        </>
      ) });
      if (now) {
        out.push({ key: k(`lived${d.startYear}`), group: g, c, node: (
          <>
            <Sec>The years of this decade</Sec>
            <div className="lc-lived">{L.lived.map((y) => <span key={y.year} className={`lc-yc s${y.step}`}><El el={y.el} size="xs" Use={Use} />{y.year}{y.step === 2 ? null : <LiftArrows step={y.step} size={10} />}</span>)}</div>
            {!adv && nowYear ? <Lock tier="Advisor" what={frame('code.ChaptersViews.years_lock', '-', { year: nowYear.year, an: an(elName(nowYear.el)), el: elName(nowYear.el), last_year: L.years[L.years.length - 1].year })} onUpgrade={onUpgrade} /> : null}
          </>
        ) });
        if (adv) L.years.forEach((y) => out.push({ key: k(`yr${y.year}`), group: g, c, node: <div className="lc-years"><YearCard y={y} U={U} Use={Use} onOpenStars={onOpenStars} /></div> }));
      }
    });
    return out;
  });
  const closing = (
    <>
      {!seeker ? <Lock what="Your chapter and decade readings open with Seeker." onUpgrade={onUpgrade} /> : null}
      {codex}
    </>
  );
  return (
    <>
      <div className="paper dpp-page dpp-open lc-open">
        <span className="paper-ey"><Use id="tab-today" className="dpp-eyic" />Your life chapters</span>
        <h2 className="paper-h">{L.claim.text}</h2>
        <LifeLine positions={positions} age={L.age} hourUnknown={hourUnknown} large />
        {/* LCV2: the decades as an age line. The row says AGE, each decade is its sign over its ages, and the one the reader is in is ringed */}
        <div className={`lc-ages${L.strip.length > 7 ? ' many' : ''}`} role="list" aria-label="Your decades, by age">
          <span className="lc-agelab" aria-hidden="true">Age</span>
          {L.strip.map((x, i) => (
            <span key={x.startAge} role="listitem" className={`lc-age${x.now ? ' now' : ''}${i < 2 ? ' l' : i > L.strip.length - 3 ? ' r' : ''}`}>
              <El el={x.el} size="s" Use={Use} />
              {x.step === 2 ? <i aria-hidden="true" /> : <LiftArrows step={x.step} size={11} label={allDec.find((d) => d.startAge === x.startAge)?.lift.word} />}
              <b>{x.startAge} to {x.startAge + 9}</b>
              <small>{elName(x.el)}</small>
              {x.now ? <span className="lc-agenow">now, you are {L.age}</span> : null}
            </span>
          ))}
        </div>
        <p className="paper-p dpp-note">Each decade carries an energy. Arrows up lift your chart, arrows down weigh on it.</p>
        {/* LS1: read page by page, the choice of how much to read comes before the reading, not after it */}
        {seeker ? <button type="button" className="lc-full" onClick={() => setFull((v) => !v)}>{full ? 'Show the short page' : 'Show every chapter in full'}</button> : null}
      </div>
      <FitPages blocks={blocks} tail={closing} nextCard fallback={2}
        pageClass={(b0) => `paper dpp-page lc-pg${b0 && b0.c.status === 'coming' ? ' fut' : ''}`}
        top={(b, cont, art, measuring) => (cont
          ? <span className="paper-ey lc-cont">{b.c.name} · {spanOf(b.c)}</span>
          : art ? (measuring ? <div className="sec-art band" /> : <SectionArt kind="chapter" name={CHAP_ART(b.c)} shape="band" />) : null)} />
    </>
  );
}

import { GATE_KEYS, gateWord, chapterWordIn, elName, fnName, roleWord, nodes, frame } from './journeyWords.js';
