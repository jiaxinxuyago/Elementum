// ===================================================================
// ELEMENTUM · the Almanac month, Beta 1  (PR1 · dev only)
// ===================================================================
// Owner, 2026-12-03 (UI-A, ruled A, and PR1): the month moves from cards
// and boxes to tiles and paper, in the shape of the day page.
//
//   the catalogue   the month's header and exactly two tiles
//   tile 1          how the month sits with you: the weighs to lifts
//                   thread. It opens the month's reading: the words for
//                   the tier, the advice, the days to plan around, and
//                   the two doors behind the reading
//   tile 2          where the month lands: six parts of life as six
//                   strokes, the six the year uses (ruling AD5 stays on
//                   the design director's pick, A: a month is measured by
//                   the parts of a life, not by the day's condition).
//                   It opens each part the month touches, strongest
//                   first, with its stroke and the line it already has
//
// The two reading pages are paper pages (shared/paperPage.css): words on
// the ground, the month's painting melting in, a box only round a group
// of data marks. Nothing explains the system: what was read from the
// chart sits behind the Advisor door.
// The Almanac's own pieces arrive as a kit from AlmanacViews.jsx, and the
// tile and paper styles are the day page's (almanacDayB1.css).
// No reading words are written here.
// ===================================================================
import React from 'react';
import { useChart } from '../../../store/chartContext.jsx';
import { isoDay } from '../../../engine/almanac/index.js';
import { BrushLevel, ThreadEnds } from '../../shared/InkMarks.jsx';
import { periodArt } from './periodArt.js';
import { PagedReading } from './AlmanacDayB1.jsx';
import '../../shared/paperPage.css';
import './almanacDayB1.css';
import './almanacMonthB1.css';
import { viewTurn } from '../../shared/viewTurn.js';

// the six parts of life the year measures (owner YC2). Growth and Social are read on the page when the month has a line for them.
const SIX = ['Career', 'Wealth', 'Love', 'Family', 'Health', 'Mind'];
const lit = (r) => !!r && r.lvl >= 1 && !r.held;
const byWeight = (a, b) => (lit(b) ? b.lvl : 0) - (lit(a) ? a.lvl : 0);
const firstSentence = (t) => (String(t || '').match(/[^.!?]+[.!?]+/) || [''])[0].trim();
const tileKey = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
const listJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');

// six strokes in one panel: the parts the month touches in ink at their weight, the quiet ones as the pale wash
function SixBars({ rows, Use, DOMI, CUE }) {
  return (
    <div className="amb-bars" role="list" aria-label="Six parts of your life this month">
      {rows.map((r) => (
        <div key={r.domain} className={`amb-bar d-${lit(r) ? r.dir : 'quiet'}`} role="listitem" aria-label={`${r.domain}: ${lit(r) ? `${CUE[r.dir]}, weight ${r.lvl} of 3` : 'Quiet'}`}>
          <span className="amb-barlab"><Use id={DOMI[r.domain]} />{r.domain}</span>
          <BrushLevel level={lit(r) ? r.lvl : 0} max={3} tone={lit(r) ? r.dir : 'ink'} ticks={false} />
          <em>{lit(r) ? CUE[r.dir] : 'Quiet'}</em>
        </div>
      ))}
    </div>
  );
}

export default function AlmanacMonthB1({ onBack, onOpenCodex, kit }) {
  const { Use, Sprite, T, Dot, Meter, Lock, Back, useModel, Hero, Advice, Behind, Workings, fmt, isSeeker, DOMI, CUE } = kit;
  const { tier } = useChart();
  const today = isoDay(new Date());
  const m = useModel('month', today);
  const [view, setView] = React.useState('cat');   // 'cat' the catalogue · 'sits' the month's reading · 'lands' the parts of life
  const [work, setWork] = React.useState(false);
  const ref = React.useRef(null);
  // a new page opens at its top
  React.useEffect(() => { let p = ref.current; while (p) { if (p.scrollTop) p.scrollTop = 0; p = p.parentElement; } }, [view]);

  if (!m) return <main className="al"><Back label="Almanac · Month" onBack={onBack} /></main>;
  const p = m.period; const seeker = isSeeker(tier); const adv = tier === 'advisor'; const L = m.landing;
  const eyebrow = `${fmt(p.start)} to ${fmt(p.end)} · ${/^[AEIOU]/.test(m.energy.el) ? 'an' : 'a'} ${m.energy.el} month`;
  const open = (v) => { const f = () => { setWork(false); setView(v); }; if (!viewTurn('open', f)) f(); };   // MO2: melts, as the day does
  const row = Object.fromEntries(m.domains.map((r) => [r.domain, r]));
  const six = SIX.map((d) => row[d]).filter(Boolean).sort((a, b) => byWeight(a, b) || SIX.indexOf(a.domain) - SIX.indexOf(b.domain));
  const has = (r) => !!(r.line?.text || (r.fav && !r.fav.draft));
  // the parts read in words: the six that are touched and written, then Growth and Social where the month has a line for them
  const more = ['Growth', 'Social'].map((d) => row[d]).filter((r) => lit(r) && has(r)).sort(byWeight);
  const parts = [...six.filter((r) => lit(r) && has(r)), ...more];
  const read = new Set(parts.map((r) => r.domain));
  const also = six.filter((r) => lit(r) && !read.has(r.domain)).map((r) => r.domain);
  const quiet = six.filter((r) => !lit(r)).map((r) => r.domain);
  const lead = six.filter(lit).slice(0, 2).map((r) => r.domain);
  const landHead = lead.length ? `${listJoin(lead)} ${lead.length > 1 ? 'carry' : 'carries'} the most weight` : 'A quiet month in every part';
  const art = periodArt('month', m.energy.el);

  // ── reading 1: how the month sits with you, page by page (LS1) ──
  // the reading and its advice · the days to plan around · behind the reading
  if (view === 'sits') {
    const sents = String(L.body?.text || '').match(/[^.!?]+[.!?]+/g) || []; const tag = L.body?.draft ? <span className="al-draft">draft</span> : null;
    const ahead = (m.marked || []).filter((a) => a.date >= today).slice(0, 5);
    const sections = [
      { key: 'read', node: <>
        <img className="paper-art amb-art" src={art} alt="" />
        <span className="paper-ey">{eyebrow}</span>
        <h1 className="paper-h">How this month sits with you</h1>
        <Meter lift={m.lift} />
        {seeker ? <>
          {sents.length ? <p className="paper-lead">{sents[0].trim()}{sents.length === 1 ? tag : null}</p> : null}
          {sents.length > 1 ? <p className="paper-p">{sents.slice(1).join(' ').trim()}{tag}</p> : null}
          {L.echo?.text ? <p className="paper-p">{L.echo.text}{L.echo.draft ? <span className="al-draft">draft</span> : null}</p> : null}
        </> : null}
      </> },
      m.rule?.text ? { key: 'advice', glue: true, node: <Advice m={m} /> } : null,
      seeker ? null : { key: 'lock-seeker', node: <Lock tier="Seeker" what="What this month brings you, and the parts of your life it touches most, open with Seeker." /> },
      seeker && ahead.length ? { key: 'ahead', start: true, node: <>
        <span className="paper-ey">{eyebrow}</span>
        <h2 className="paper-h alp-h">Days to plan around this month</h2>
        <div className="al-list">{ahead.map((a) => <div key={a.date} className="al-li"><span className="d">{fmt(a.date)}</span><Dot el={a.el} size={22} /><span>{a.head.text}</span></div>)}</div>
      </> } : null,
      { key: 'behind', node: <Behind hor="month" tier={tier} open={work} onToggle={() => setWork((v) => !v)} onOpenCodex={onOpenCodex} codexKey={m.bonds.length ? 'clashescombos' : 'fiveelements'} /> },
      // the Advisor's workings open as pages of their own, one box a page (the birth season's line closes the last), and the reader turns to the first
      ...(adv && work ? [1, 2, 3].map((n) => ({ key: `work-${n}`, start: true, node: <div className={`alp-work w${n}`}><span className="paper-ey">Behind this reading</span><Workings m={m} who="the month" what="this month" season /></div> })) : []),
    ];
    return (
      <main className="al adb amb adb-page" ref={ref}><Sprite />
        <Back label="Month · How it sits with you" onBack={() => open('cat')} />
        <PagedReading id={`almanac-month-sits-${p.start}`} title="How this month sits with you" sections={sections} Use={Use} packKey={`${p.start}|${tier}`} goKey={adv && work ? 'work-1' : ''} />
      </main>
    );
  }

  // ── reading 2: where the month lands, page by page (LS1): the six strokes together, then each part it touches ──
  if (view === 'lands') {
    const sections = [
      { key: 'panel', node: <>
        <span className="paper-ey">{eyebrow}</span>
        <h1 className="paper-h">Where this month lands in your life</h1>
        <p className="paper-lead">{landHead}</p>
        <div className="paper-data"><SixBars rows={six} Use={Use} DOMI={DOMI} CUE={CUE} /></div>
      </> },
      ...(seeker ? parts.map((r, i) => ({ key: `part-${r.domain}`, start: i === 0, node: (
        <div className={`amb-part d-${r.dir}`} role="group" aria-label={`${r.domain}: ${CUE[r.dir]}, weight ${r.lvl} of 3`}>
          <div className="amb-parthead"><h2 className="paper-h2"><Use id={DOMI[r.domain]} />{r.domain}</h2><small>{CUE[r.dir]}</small></div>
          <BrushLevel level={r.lvl} max={3} tone={r.dir} ticks={false} />
          {r.line?.text ? <T u={r.line} className="paper-p" /> : <p className="paper-p amb-pair"><b>{r.fav.lean}</b> over {r.fav.over}</p>}
        </div>
      ) })) : [{ key: 'lock-seeker', node: <Lock tier="Seeker" what="What the month asks of each part it touches opens with Seeker." /> }]),
      seeker && (also.length || quiet.length) ? { key: 'rest', glue: true, node: <p className="paper-p amb-rest">{also.length ? `Also touched: ${also.join(', ')}. ` : ''}{quiet.length ? `Quiet: ${quiet.join(', ')}.` : ''}</p> } : null,
    ];
    return (
      <main className="al adb amb adb-page" ref={ref}><Sprite />
        <Back label="Month · Where it lands" onBack={() => open('cat')} />
        <PagedReading id={`almanac-month-lands-${p.start}`} title="Where this month lands in your life" sections={sections} Use={Use} packKey={`${p.start}|${tier}`} />
      </main>
    );
  }

  // ── the catalogue: the month's header and two tiles ──
  const tease = seeker && L.body?.text ? firstSentence(L.body.text) : '';
  return (
    <main className="al adb amb adb-cat" ref={ref}><Sprite />
      <Back label="Almanac · Month" onBack={onBack} />
      <Hero el={m.energy.el} sign={m.energy.sign} m={m} eyebrow={eyebrow} head={m.head} />
      <div role="button" tabIndex={0} className="adb-tile adb-tile-sits" onClick={() => open('sits')} onKeyDown={tileKey(() => open('sits'))} aria-label={`How this month sits with you: ${m.lift.word}. Read the month`}>
        <span className="adb-trow"><span className="adb-ey">How this month sits with you</span><span className="adb-go" aria-hidden="true"><Use id="ico-arrow-r" /></span></span>
        <b className="adb-thead">{m.lift.word}</b>
        <ThreadEnds at={m.lift.step + 1} ends={['Weighs', 'Lifts']} tone="ink" wash />
        {tease ? <span className="adb-tline">{tease}{L.body.draft ? <span className="al-draft">draft</span> : null}</span> : null}
      </div>
      <div role="button" tabIndex={0} className="adb-tile adb-tile-cond amb-tile-lands" onClick={() => open('lands')} onKeyDown={tileKey(() => open('lands'))} aria-label={`Where this month lands in your life. ${landHead}. Read each part`}>
        <span className="adb-trow"><span className="adb-ey">Where this month lands</span><span className="adb-go" aria-hidden="true"><Use id="ico-arrow-r" /></span></span>
        <b className="adb-thead sm">{landHead}</b>
        <SixBars rows={six} Use={Use} DOMI={DOMI} CUE={CUE} />
      </div>
    </main>
  );
}
