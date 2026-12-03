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
import '../../shared/paperPage.css';
import './almanacDayB1.css';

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
        <div key={b.key} className="ink-row style" role="listitem" aria-label={`${b.ends[0]} or ${b.ends[1]}: step ${b.level} of 5`}>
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

  // ── reading page 1: how the day sits with you (a paper page: words on the ground, one box for the strokes) ──
  if (view === 'sits') {
    const sents = String(L.body?.text || '').match(/[^.!?]+[.!?]+/g) || []; const tag = L.body?.draft ? <span className="al-draft">draft</span> : null;
    return (
      <main className="al adb adb-page" ref={ref}><Sprite />
        <Back label="Day · How it sits with you" onBack={() => open('cat')} />
        <div className="paper">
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
          <hr className="paper-rule" />
          {seeker ? <>
            <span className="paper-ey">Where {when} lands in your life</span>
            <div className="paper-data"><TopAreas rows={m.domains} hor="day" /></div>
            <hr className="paper-rule" />
            <span className="paper-ey">This week</span>
            <Ribbon items={m.week} now={date} onPick={pick} note="Tap a day to open it." />
          </> : <Lock tier="Seeker" what="The two parts of your life today touches most, and your week, open with Seeker." />}
          {adv ? <>
            <hr className="paper-rule" />
            <span className="paper-ey">Days to plan around · the next five weeks</span>
            <div className="al-list">{m.ahead.map((a) => <button type="button" key={a.date} className="al-li" onClick={() => pick(a.date)}><span className="d">{fmt(a.date)}</span><Dot el={a.el} size={22} /><span>{a.head.text}</span></button>)}</div>
          </> : seeker ? <><hr className="paper-rule" /><Lock tier="Advisor" what="The days to plan around in the next five weeks open with Advisor." /></> : null}
          <hr className="paper-rule" />
          <Behind hor="day" tier={tier} open={work} onToggle={() => setWork((v) => !v)} onOpenCodex={onOpenCodex} codexKey={codexKey} />
          {adv && work ? <Workings m={m} who="today" what="today" /> : null}
        </div>
      </main>
    );
  }

  // ── reading page 2: your condition (a paper page: the five marks in one panel, then each measure in words) ──
  if (view === 'cond') {
    const row = (d) => m.domains.find((r) => r.domain === d);
    const text = (b) => {
      if (b.key === 'drive') { const s = pastFirst(m.line?.text); return s ? <p className="paper-p">{s}{m.line.draft ? <span className="al-draft">draft</span> : null}</p> : null; }
      const r = BORROW[b.key] ? row(BORROW[b.key]) : null; if (!r) return null;
      if (!seeker) return (r.line || (r.fav && !r.fav.draft)) ? <p className="adb-with"><Use id="ico-lock" />A line for this measure, with Seeker</p> : null;
      return r.line?.text ? <p className="paper-p">{r.line.text}</p> : r.fav && !r.fav.draft ? <p className="paper-p adb-pair"><b>{r.fav.lean}</b> over {r.fav.over}</p> : null;
    };
    return (
      <main className="al adb adb-page" ref={ref}><Sprite /><DmSprite />
        <Back label="Day · Your condition" onBack={() => open('cat')} />
        <div className="paper">
          <span className="paper-ey">{eyebrow}</span>
          <h1 className="paper-h">Your condition {when}</h1>
          <div className="paper-data"><DayBars bars={bars} Use={Use} /></div>
          <div className="adb-measures">
            {bars.map((b) => (
              <div key={b.key} className="adb-m" role="group" aria-label={`${b.kind === 'style' ? b.ends.join(' or ') : b.label}: ${stand(b)}`}>
                <div className="adb-mhead"><h2 className="paper-h2"><Use id={DM_ICON[b.key]} />{b.kind === 'style' ? b.ends.join(' or ') : b.label}</h2><small>{stand(b)}</small></div>
                {text(b)}
              </div>
            ))}
          </div>
          {seeker ? null : <><hr className="paper-rule" /><Lock tier="Seeker" what="What each measure asks of you today opens with Seeker." /></>}
          <hr className="paper-rule" />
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
          {adv && why ? (
            <div className="adb-why">
              <span className="paper-ey">What each measure was read from · {dx.stem}{dx.branch}</span>
              {bars.map((b) => (
                <div key={b.key} className="adb-whyrow"><b><Use id={DM_ICON[b.key]} />{b.kind === 'style' ? b.ends.join(' or ') : b.label}</b><ul>{b.facts.map((f) => <li key={f}>{f}</li>)}</ul></div>
              ))}
            </div>
          ) : null}
        </div>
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
