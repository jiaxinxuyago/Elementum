// ===================================================================
// ELEMENTUM · the Almanac day, Beta 1  (AD1 to AD3 · dev only)
// ===================================================================
// Owner, 2026-12-03: "the day page needs some consolidation as well. I
// want to see one catalogue page showing weights/lifts conditions, and
// the metrics page. 2 tiles. We can get a page of text reading of both
// after tapping in to read those (The Pattern Reading Page) ... the
// metrics measuring days should be very different from years."
//
//   the catalogue   the day's header and exactly two tiles
//   tile 1          how the day sits with you: the weighs to lifts thread.
//                   It opens the day's reading: everything the day page
//                   showed before (the reading, the advice, the two parts
//                   of life, the week, the days to plan around, and the
//                   two doors behind the reading)
//   tile 2          your condition: the five day measures (engine draft,
//                   dayMetrics.js). It opens each measure on its own
//
// UI-A1 and UI-A2 (owner 2026-12-03): the catalogue keeps its tiles, so the reader knows where to tap. The two
// reading pages are paper pages (shared/paperPage.css): words on the ground, a hairline between topics, the
// day's painting feathered into the ground, and a box only round a group of data marks.
// UX-R1 holds on every page: nothing explains the system. The facts a
// measure was read from sit behind the Advisor door only.
// The Almanac's own pieces arrive as a kit from AlmanacViews.jsx.
// No reading words are written here. A measure borrows the nearest line
// the day already has, and shows its mark alone where none fits.
// ===================================================================
import React from 'react';
import { useChart } from '../../../store/chartContext.jsx';
import { useUpgrade } from '../UpgradeModal.jsx';
import { isoDay } from '../../../engine/almanac/index.js';
import { dayMetrics } from '../../../engine/dayMetrics.js';
import { BrushLevel, ThreadEnds } from '../../shared/InkMarks.jsx';
import { stripArt, useArtSrc } from '../../journey/inkArt.jsx';
import { DM_ICON, DM_SPRITE } from './dayMeasureIcons.js';
import { LeafReader } from '../../journey/V5Reader.jsx';
import '../../shared/paperPage.css';
import './almanacDayB1.css';

// ── LS1, LS2, LS3 (owner 2026-12-03, dev only): the Almanac's readings, page by page, with guidance ──
// "identity the long scroll reading pages in our app and avoid scroll down to new sections ... apply a different
// approach such as page by page reading journey ... treat each reading section with the same significance so the
// user cannot omit them". And for the year: "apply new design to them with sections or reading guidance mechanisms".
//
// A reading is a list of sections. Each is measured where the reader cannot see it, then they are laid on pages.
//   A section is never cut by a page.
//   `start` makes a section open a new page. `glue` keeps a small closing piece on the page it closes.
//   Plain readings (the day, the month): two short sections share a page while together they stay inside the screen,
//   and a thin last page takes the closing sections of the page before it.
//   `solo` readings (the year): one section, one page, each with the same weight. Two short ones share a page only
//   when they are the same kind (`share`: two stars, two meetings).
// Guidance (`guide`): sections belong to named parts (`part`). The reading opens on a contents page that lists its
//   parts, each a row that jumps to its first page (`node` may be a function and is handed `toc` and `jump`). Every
//   page after it carries one quiet row that says where the reader is, and its parts jump too.
// The room is the screen less what is always there: the Almanac's top pad and back row, the reader's bar and foot,
// the page's foot pad and the tab bar. Pages are laid once for a reading, so opening the Advisor's workings
// lengthens their own page and moves nothing else.
// The door to the next reading (`next`) takes the place of the reader's foot on the last page, as a plain row, so
// the last page has the same room as every other.
const PAGE_CHROME = 305; const SEC_GAP = 29; const GLUE_GAP = 12; const GUIDE_ROOM = 34;
const shortPart = (t) => String(t || '').replace(/^(The|Your) /, '');
export function PagedReading({ id, title, sections, next = null, Use, packKey = '', solo = false, guide = false, goKey = '' }) {
  const list = sections.filter(Boolean);
  const meas = React.useRef(null);
  const [groups, setGroups] = React.useState(null);
  const sig = JSON.stringify([packKey, next ? 1 : 0, solo ? 1 : 0, guide ? 1 : 0, list.map((x) => [x.key, x.start ? 1 : 0, x.glue ? 1 : 0, x.share || ''])]);
  React.useLayoutEffect(() => {
    const root = meas.current; if (!root) return undefined;
    const [, , isSolo, hasGuide, rows] = JSON.parse(sig);
    let dead = false;
    const lay = () => {
      if (dead || !meas.current) return;
      const hs = [...meas.current.children].map((c) => c.getBoundingClientRect().height);
      const room = Math.max(240, window.innerHeight - PAGE_CHROME - (hasGuide ? GUIDE_ROOM : 0));
      // a glued piece travels with the section it closes, the two laid as one block, unless together they would run past the page
      const blocks = [];
      hs.forEach((x, i) => { const [, start, glue, share] = rows[i] || []; const b = blocks[blocks.length - 1]; if (glue && b && b.h + GLUE_GAP + x <= room + 8) { b.ids.push(i); b.h += GLUE_GAP + x; } else blocks.push({ ids: [i], h: x, start: !!start, share }); });
      const out = []; let cur = []; let h = 0;
      blocks.forEach((b) => {
        const fits = h + SEC_GAP + b.h <= room;
        const joins = isSolo ? (!!b.share && cur.every((c) => c.share === b.share)) : true;
        if (cur.length && (b.start || !fits || !joins)) { out.push(cur); cur = []; h = 0; }
        h += (cur.length ? SEC_GAP : 0) + b.h; cur.push(b);
      });
      if (cur.length) out.push(cur);
      const tall = (pg) => pg.reduce((acc, b, k) => acc + b.h + (k ? SEC_GAP : 0), 0);
      // a thin last page takes the closing blocks of the page before it, while both still fit, so no page is a lone door
      if (!isSolo) {
        for (let n = out.length - 1; n > 0; n -= 1) {
          const last = out[n]; const prev = out[n - 1];
          while (prev.length > 1 && !last[0].start && tall(last) < room * 0.45) {
            const c = prev[prev.length - 1];
            if (tall(last) + SEC_GAP + c.h > room || tall(prev) - c.h - SEC_GAP < tall(last)) break;
            last.unshift(prev.pop());
          }
        }
      }
      const pagesOut = out.map((pg) => pg.flatMap((b) => b.ids));
      setGroups((g) => (JSON.stringify(g) === JSON.stringify(pagesOut) ? g : pagesOut));
    };
    lay();
    if (document.fonts?.ready) document.fonts.ready.then(lay);
    root.querySelectorAll('img').forEach((im) => { if (!im.complete) im.addEventListener('load', lay, { once: true }); });
    window.addEventListener('resize', lay);
    return () => { dead = true; window.removeEventListener('resize', lay); };
  }, [sig]);
  const pages = groups && groups.flat().length === list.length ? groups : list.map((_, i) => [i]);
  // (the handlers find the reading from the element that was pressed, so nothing here reads a ref while it renders)
  const toTop = (from) => requestAnimationFrame(() => { let el = from; while (el) { if (el.scrollTop) el.scrollTop = 0; el = el.parentElement; } });
  // a turned page opens at its top (the Almanac scrolls in the app's own frame, which the reader does not know)
  const onTurn = (e) => {
    const t = e.target; if (!t.closest) return;
    const nav = t.closest('.lf-nav, .lf-next');
    const tap = t.closest('.lf-body') && !t.closest('button, a, input, select, textarea, summary, label, [role="button"]');
    if (nav || tap) toTop(e.currentTarget);
  };
  // jump to the page that holds a section. The card reader has no door for this yet, so the event is sent for the day
  // it has one ('lf-goto', the page's index), and until then its own buttons are pressed, out of sight, page by page.
  const jump = (key, from) => {
    const hostEl = from?.closest?.('.alp-host'); const root = hostEl?.querySelector('.lf');
    const to = pages.findIndex((g) => g.some((i) => list[i].key === key));
    if (to < 0 || !root) return;
    const at = () => root.querySelectorAll('.lf-prog i.on').length - 1;
    root.dispatchEvent(new CustomEvent('lf-goto', { detail: to }));
    hostEl.classList.add('alp-jump'); let guard = 0; let wait = 0;
    const done = () => { hostEl.classList.remove('alp-jump'); toTop(hostEl); };
    const step = () => {
      const c = at(); if (c === to || (guard += 1) > 80) return done();
      const btn = root.querySelector(c < to ? 'button[aria-label="Next card"]' : 'button[aria-label="Previous card"]');
      // pages laid a moment ago may not have reached the reader's own buttons yet: wait a few frames before giving up
      if (!btn || btn.disabled) { if ((wait += 1) > 20) return done(); return requestAnimationFrame(step); }
      wait = 0; btn.click(); return requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  // a door that opens pages of its own (the Advisor's workings) names the first of them, and the reader turns to it once it is laid
  const went = React.useRef('');
  React.useEffect(() => {
    if (!goKey) { went.current = ''; return; }
    if (went.current === goKey || !groups || groups.flat().length !== list.length || !list.some((x) => x.key === goKey)) return;
    went.current = goKey; jump(goKey, meas.current);
  });
  // the parts of the reading, in order, with the sections each holds
  const parts = [];
  list.forEach((x) => { if (!x.part) return; let pt = parts.find((q) => q.name === x.part); if (!pt) { pt = { name: x.part, first: x.key, subs: [], locked: true }; parts.push(pt); } if (x.label) pt.subs.push(x.label); if (!x.locked) pt.locked = false; });
  const partOf = (g) => { for (const i of g) { if (list[i].part) return list[i].part; } return null; };
  const toc = parts.length ? (
    <ol className="alp-toc">
      {parts.map((pt, n) => (
        <li key={pt.name}>
          <button type="button" className={`alp-tocrow${pt.locked ? ' locked' : ''}`} onClick={(e) => jump(pt.first, e.currentTarget)}>
            <span className="n" aria-hidden="true">{n + 1}</span>
            <span className="t"><b>{pt.name}</b>{pt.subs.length ? <small>{pt.subs.join(' · ')}</small> : null}</span>
            <Use id={pt.locked ? 'ico-lock' : 'ico-chev-r'} />
          </button>
        </li>
      ))}
    </ol>
  ) : null;
  const api = { toc, jump, parts };
  const draw = (x, live) => (typeof x.node === 'function' ? x.node(live ? api : { ...api, jump: () => {} }) : x.node);
  // where the reader is: the parts in one quiet row, or one line when the row would not fit
  const names = parts.map((pt) => shortPart(pt.name));
  const wide = names.join('').length + names.length * 2 > 40;
  const guideRow = (g, n) => {
    const now = partOf(g); if (!guide || !n || !now || parts.length < 2) return null;
    if (wide) { const k = parts.findIndex((pt) => pt.name === now); return <div className="alp-guide one"><b>{now}</b><span>Part {k + 1} of {parts.length}</span></div>; }
    return <div className="alp-guide">{parts.map((pt) => <button type="button" key={pt.name} className={pt.name === now ? 'on' : ''} onClick={(e) => jump(pt.first, e.currentTarget)}>{shortPart(pt.name)}</button>)}</div>;
  };
  return (
    <div className={`alp-host${next ? ' has-next' : ''}${guide ? ' has-guide' : ''}`} onClickCapture={onTurn}>
      <div className="alp-measure paper" ref={meas} aria-hidden="true" inert>{list.map((x) => <div key={x.key} className="alp-sec">{draw(x, false)}</div>)}</div>
      <LeafReader id={id} title={title} track={false} units=".alp" minChars={0} Use={Use}>
        {pages.map((g, n) => (
          <section key={g.map((i) => list[i].key).join('+')} className="alp paper">
            {guideRow(g, n)}
            {g.map((i, k) => (
              <React.Fragment key={list[i].key}>
                {k && !list[i].glue ? <hr className="paper-rule" /> : null}
                <div className={`alp-sec${k && list[i].glue ? ' glue' : ''}`}>{draw(list[i], true)}</div>
              </React.Fragment>
            ))}
          </section>
        ))}
      </LeafReader>
      {next ? (
        <div className="alp-end">
          <button type="button" className="lf-nav" aria-label="Previous page" onClick={(e) => e.currentTarget.closest('.alp-host')?.querySelector('button[aria-label="Previous card"]')?.click()}><Use id="ico-chev-l" /></button>
          <button type="button" className="alp-nextrow" onClick={next.onGo}>
            <span className="t"><small>Next · {next.label}</small><b>{next.title}</b></span>
            <span className="alp-nextgo" aria-hidden="true"><Use id="ico-arrow-r" /></span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

const firstSentence = (t) => (String(t || '').match(/[^.!?]+[.!?]+/) || [''])[0].trim();
// a line past its opening sentence: the half that speaks of the reader's day
const pastFirst = (t) => { const s = String(t || '').match(/[^.!?]+[.!?]+/g) || []; return s.length > 1 ? s.slice(1).join(' ').trim() : ''; };
const stand = (b) => (b.kind === 'style' ? (b.level < 3 ? `Leans ${b.ends[0]}` : b.level > 3 ? `Leans ${b.ends[1]}` : 'Between the two') : `${b.level} of 5`);
// the part of life whose written pair a measure borrows, where the day has one
const BORROW = { stamina: 'Health', closeness: 'Love', mind: 'Mind' };
const tileKey = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };

// IC1 (owner 2026-12-03): each measure carries its icon, as the domains do (dayMeasureIcons.js)
const DmSprite = () => <span style={{ display: 'none' }} dangerouslySetInnerHTML={{ __html: DM_SPRITE }} />;
// the five measures as one ink panel: a stroke for how much, a bead on a thread for the two-ended one
function DayBars({ bars, Use }) {
  return (
    <div className="adb-bars ink-rows" role="list" aria-label="Your condition in five measures">
      {bars.map((b) => (b.kind === 'style' ? (
        <div key={b.key} className="ink-row style" role="listitem" aria-label={`${b.label}: step ${b.level} of 5`}>
          <span className="adb-mic" aria-hidden="true"><Use id={DM_ICON[b.key]} /></span><ThreadEnds at={b.level} ends={b.ends} />
        </div>
      ) : (
        <div key={b.key} className="ink-row" role="listitem" aria-label={`${b.label}: level ${b.level} of 5`}>
          <span className="ink-lab"><Use id={DM_ICON[b.key]} />{b.label}</span><BrushLevel level={b.level} />
        </div>
      )))}
    </div>
  );
}

export default function AlmanacDayB1({ onBack, onOpenCodex, kit }) {
  const { Use, Sprite, Dot, Sign, Meter, Ribbon, Lock, Back, useModel, Hero, Advice, TopAreas, Behind, Workings, fmt, atNoon, isSeeker, WDL } = kit;
  const { tier, chart, birthData } = useChart();
  const { openUpgrade } = useUpgrade();
  const today = isoDay(new Date());
  const [date, setDate] = React.useState(today);
  const [view, setView] = React.useState('cat');   // 'cat' the catalogue · 'sits' the day's reading · 'cond' the measures
  const [work, setWork] = React.useState(false);
  const [why, setWhy] = React.useState(false);
  const m = useModel('day', date);
  // the day's painting on its reading page: the reader's Day Master meeting the day's energy, feathered into the ground
  const strip = useArtSrc(m && chart?.dayMaster?.stem ? stripArt(chart.dayMaster.stem, m.energy.el.toLowerCase()) : null, null);
  const ref = React.useRef(null);
  const dx = React.useMemo(() => {
    if (!chart) return null;
    const bd = birthData?.year ? `${birthData.year}-${String(birthData.month).padStart(2, '0')}-${String(birthData.day).padStart(2, '0')}` : null;
    try { return dayMetrics(chart, { date, hourUnknown: !!birthData?.hourUnknown, birthDate: bd }); } catch (err) { console.warn('[almanac day]', err); return null; }
  }, [chart, birthData, date]);
  // a new page opens at its top
  React.useEffect(() => { let p = ref.current; while (p) { if (p.scrollTop) p.scrollTop = 0; p = p.parentElement; } }, [view, date]);

  if (!m) return <main className="al"><Back label="Almanac · Day" onBack={onBack} /></main>;
  const t = atNoon(date); const seeker = isSeeker(tier); const adv = tier === 'advisor'; const L = m.landing;
  const isToday = date === today; const when = isToday ? 'today' : 'this day';
  const eyebrow = `${WDL[t.getDay()]} ${fmt(date)} · ${/^[AEIOU]/.test(m.energy.el) ? 'an' : 'a'} ${m.energy.el} day`;
  const open = (v) => { setWork(false); setWhy(false); setView(v); };
  const pick = (d) => { setDate(d); open('cat'); };
  const bars = dx?.bars || [];
  const levels = bars.filter((b) => b.kind !== 'style');
  const top = levels.reduce((a, b) => (b.level > a.level ? b : a), levels[0]);
  const low = levels.reduce((a, b) => (b.level < a.level ? b : a), levels[0]);
  const codexKey = m.isVoid ? 'voidbranch' : m.bonds.length ? 'clashescombos' : 'fiveelements';
  const voidRow = m.isVoid ? <div className="al-row" style={{ gap: 8 }}><Sign kind="void" size={18} /><span className="al-t" style={{ fontSize: 13 }}>A Void day: what starts today arrives late or light.</span></div> : null;

  // ── reading 1: how the day sits with you, page by page (LS1) ──
  // the reading and its advice · where it lands · the week and the days ahead · behind the reading
  if (view === 'sits') {
    const sents = String(L.body?.text || '').match(/[^.!?]+[.!?]+/g) || []; const tag = L.body?.draft ? <span className="al-draft">draft</span> : null;
    const sections = [
      { key: 'read', node: <>
        <span className="paper-ey">{eyebrow}</span>
        <h1 className="paper-h">How {when} sits with you</h1>
        <Meter lift={m.lift} />
        <div className="adb-flow">
          {strip.painted ? <img className="paper-strip" src={strip.src} alt="" /> : null}
          {sents.length ? <p className="paper-lead">{sents[0].trim()}{sents.length === 1 ? tag : null}</p> : null}
          {sents.length > 1 ? <p className="paper-p">{sents.slice(1).join(' ').trim()}{tag}</p> : null}
          {L.echo?.text ? <p className="paper-p">{L.echo.text}{L.echo.draft ? <span className="al-draft">draft</span> : null}</p> : null}
          {voidRow}
          <Advice m={m} />
          <span className="paper-clear" />
        </div>
      </> },
      seeker ? { key: 'lands', start: true, node: <>
        <span className="paper-ey">{eyebrow}</span>
        <h2 className="paper-h alp-h">Where {when} lands in your life</h2>
        <div className="paper-data"><TopAreas rows={m.domains} hor="day" /></div>
      </> } : { key: 'lock-seeker', node: <Lock tier="Seeker" what="The two parts of your life today touches most, and your week, open with Seeker." /> },
      seeker ? { key: 'week', start: true, node: <>
        <span className="paper-ey">{eyebrow}</span>
        <h2 className="paper-h alp-h">Your week</h2>
        <Ribbon items={m.week} now={date} onPick={pick} note="Tap a day to open it." />
      </> } : null,
      adv ? { key: 'ahead', node: <>
        <span className="paper-ey">Days to plan around · the next five weeks</span>
        <div className="al-list">{m.ahead.map((a) => <button type="button" key={a.date} className="al-li" onClick={() => pick(a.date)}><span className="d">{fmt(a.date)}</span><Dot el={a.el} size={22} /><span>{a.head.text}</span></button>)}</div>
      </> } : seeker ? { key: 'lock-advisor', node: <Lock tier="Advisor" what="The days to plan around in the next five weeks open with Advisor." /> } : null,
      { key: 'behind', node: <Behind hor="day" tier={tier} open={work} onToggle={() => setWork((v) => !v)} onOpenCodex={onOpenCodex} codexKey={codexKey} /> },
      // the Advisor's workings open as pages of their own, one box a page, and the reader turns to the first
      ...(adv && work ? [1, 2, 3].map((n) => ({ key: `work-${n}`, start: true, node: <div className={`alp-work w${n}`}><span className="paper-ey">Behind this reading</span><Workings m={m} who="today" what="today" /></div> })) : []),
    ];
    return (
      <main className="al adb adb-page" ref={ref}><Sprite />
        <Back label="Day · How it sits with you" onBack={() => open('cat')} />
        <PagedReading id={`almanac-day-sits-${date}`} title={`How ${when} sits with you`} sections={sections} Use={Use} packKey={`${date}|${tier}`} goKey={adv && work ? 'work-1' : ''} />
      </main>
    );
  }

  // ── reading 2: your condition, page by page (LS1): the five marks together, then each measure with its mark and its words ──
  if (view === 'cond') {
    const row = (d) => m.domains.find((r) => r.domain === d);
    const text = (b) => {
      if (b.key === 'drive') { const s = pastFirst(m.line?.text); return s ? <p className="paper-p">{s}{m.line.draft ? <span className="al-draft">draft</span> : null}</p> : null; }
      const r = BORROW[b.key] ? row(BORROW[b.key]) : null; if (!r) return null;
      if (!seeker) return (r.line || (r.fav && !r.fav.draft)) ? <p className="adb-with"><Use id="ico-lock" />A line for this measure, with Seeker</p> : null;
      return r.line?.text ? <p className="paper-p">{r.line.text}</p> : r.fav && !r.fav.draft ? <p className="paper-p adb-pair"><b>{r.fav.lean}</b> over {r.fav.over}</p> : null;
    };
    const sections = [
      { key: 'panel', node: <>
        <span className="paper-ey">{eyebrow}</span>
        <h1 className="paper-h">Your condition {when}</h1>
        {top && low ? <p className="paper-lead">{top.level === low.level ? 'Even on every measure' : `${top.label} runs highest, ${low.label} lowest`}</p> : null}
        <div className="paper-data"><DayBars bars={bars} Use={Use} /></div>
      </> },
      ...bars.map((b, i) => ({ key: `m-${b.key}`, start: i === 0, node: (
        <div className="adb-m" role="group" aria-label={`${b.label}: ${stand(b)}`}>
          <div className="adb-mhead"><h2 className="paper-h2"><Use id={DM_ICON[b.key]} />{b.label}</h2><small>{stand(b)}</small></div>
          {b.kind === 'style' ? <ThreadEnds at={b.level} ends={b.ends} /> : <BrushLevel level={b.level} />}
          {text(b)}
        </div>
      ) })),
      seeker ? null : { key: 'lock-seeker', node: <Lock tier="Seeker" what="What each measure asks of you today opens with Seeker." /> },
      { key: 'behind', node: <>
        <div className="al-behind">
          <div className="al-l"><span>Behind these measures</span></div>
          <button type="button" className="al-door" aria-expanded={adv ? why : undefined} onClick={() => (adv ? setWhy((v) => !v) : openUpgrade?.('Advisor'))}>
            <span className="al-doorseal" aria-hidden="true">解</span>
            <span className="al-doortxt"><b>How each measure was read from your chart</b><small>The seats, the gods and the stars behind the five measures{adv ? '' : '. With Advisor'}</small></span>
            <span className={`al-doorgo${adv && why ? ' open' : ''}`} aria-hidden="true"><Use id={adv ? 'ico-chev-r' : 'ico-lock'} /></span>
          </button>
          {onOpenCodex ? (
            <button type="button" className="al-door" onClick={() => onOpenCodex('tengods')}>
              <span className="al-doorseal" aria-hidden="true">典</span>
              <span className="al-doortxt"><b>The terms, in the Codex</b><small>The ten gods</small></span>
              <span className="al-doorgo" aria-hidden="true"><Use id="ico-arrow-r" /></span>
            </button>
          ) : null}
        </div>
      </> },
      // what each measure was read from opens as a page of its own (two where five will not fit), and the reader turns to it
      ...(adv && why ? bars.map((b, i) => ({ key: `why-${i}`, start: !i, glue: !!i, node: (
        <div className="adb-why">
          {i ? null : <span className="paper-ey">What each measure was read from · {dx.stem}{dx.branch}</span>}
          <div className="adb-whyrow"><b><Use id={DM_ICON[b.key]} />{b.label}</b><ul>{b.facts.map((f) => <li key={f}>{f}</li>)}</ul></div>
        </div>
      ) })) : []),
    ];
    return (
      <main className="al adb adb-page" ref={ref}><Sprite /><DmSprite />
        <Back label="Day · Your condition" onBack={() => open('cat')} />
        <PagedReading id={`almanac-day-cond-${date}`} title={`Your condition ${when}`} sections={sections} Use={Use} packKey={`${date}|${tier}`} goKey={adv && why ? 'why-0' : ''} />
      </main>
    );
  }

  // ── the catalogue: the day's header and two tiles ──
  const tease = L.body?.text ? firstSentence(L.body.text) : '';
  return (
    <main className="al adb adb-cat" ref={ref}><Sprite /><DmSprite />
      <Back label="Almanac · Day" onBack={onBack} />
      <Hero el={m.energy.el} sign={m.energy.sign} m={m} eyebrow={eyebrow} head={m.head} />
      {isToday ? null : <button type="button" className="adb-today" onClick={() => pick(today)}><Use id="ico-chev-l" />Back to today</button>}
      <div role="button" tabIndex={0} className="adb-tile adb-tile-sits" onClick={() => open('sits')} onKeyDown={tileKey(() => open('sits'))} aria-label={`How ${when} sits with you: ${m.lift.word}. Read the day`}>
        <span className="adb-trow"><span className="adb-ey">How {when} sits with you</span><span className="adb-go" aria-hidden="true"><Use id="ico-arrow-r" /></span></span>
        <b className="adb-thead">{m.lift.word}</b>
        <ThreadEnds at={m.lift.step + 1} ends={['Weighs', 'Lifts']} tone="ink" wash />
        {tease ? <span className="adb-tline">{tease}{L.body.draft ? <span className="al-draft">draft</span> : null}</span> : null}
      </div>
      {bars.length ? (
        <div role="button" tabIndex={0} className="adb-tile adb-tile-cond" onClick={() => open('cond')} onKeyDown={tileKey(() => open('cond'))} aria-label={`Your condition ${when}. Read each measure`}>
          <span className="adb-trow"><span className="adb-ey">Your condition {when}</span><span className="adb-go" aria-hidden="true"><Use id="ico-arrow-r" /></span></span>
          <b className="adb-thead sm">{top.level === low.level ? 'Even on every measure' : `${top.label} runs highest, ${low.label} lowest`}</b>
          <DayBars bars={bars} Use={Use} />
        </div>
      ) : null}
    </main>
  );
}
