// ===================================================================
// ELEMENTUM · the Year page as a catalogue  (Beta 1 design pass · YC · dev only)
// ===================================================================
// Owner, 2026-12-03 (YC1 to YC3): "The Year reading page needs a lot more
// consolidation as well similar to the energy reading page. How the year
// works on you (energy) + The Zodiac + The Metrics (Family, Career,
// Finance, Health, Mind (6 metrics) ) should all be shown as bars but
// focus on the ones that needs explanation when tap in for readings".
//
// The page is three tiles under the year switch. Each opens its own
// reading page with the back row:
//   the energy    the line to keep, how the year feels, what the reader
//                 is made of, the reactions, the closing line, the two signs
//   the zodiac    what the year's animal brings (the YEAR's animal, never
//                 the reader's), the seasons, the stars, the meetings, the
//                 turning points, the months and the decade
//   the measures  six parts of life as six strokes. The reading keeps to
//                 the parts the year has words for, strongest first.
//
// UI-A1 and UI-A2 (owner 2026-12-03): the catalogue keeps its tiles. The three
// reading pages are paper pages (shared/paperPage.css): no box per section,
// the words lie on the ground, the painting melts into it, and the only box
// is the one around a GROUP of data marks (the six strokes, the months, the
// decade, a sign with its name). In the card reader each unit is a paper page.
//
// Every word of the reading is the year-reading session's (yearResolve.js,
// REA_20). This file only places it. The shared pieces of the Almanac come
// in as `kit` from AlmanacViews.jsx, so the two files do not import each
// other. A year whose words are not written falls back to the page before.
// ===================================================================
import React from 'react';
import { useChart } from '../../../store/chartContext.jsx';
import { useUpgrade } from '../UpgradeModal.jsx';
import { isoDay, periodOf } from '../../../engine/almanac/index.js';
import { STEM_ELEM } from '../../../engine/index.js';
import { yearPlan, resolveYear } from './yearResolve.js';
import { SectionArt, sectionArt, stripArt, useArtSrc } from '../../journey/inkArt.jsx';
import { BrushLevel, BeadCount } from '../../shared/InkMarks.jsx';
import { LeafReader } from '../../journey/V5Reader.jsx';
import '../../shared/paperPage.css';
import './almanacYearB2.css';

// the six parts of life the owner named (YC2). Growth and Social are read on the page when the year has words for them.
const SIX = ['Career', 'Wealth', 'Love', 'Family', 'Health', 'Mind'];
const lit = (r) => !!r && r.lvl >= 1 && !r.held;
const byWeight = (a, b) => (lit(b) ? b.lvl : 0) - (lit(a) ? a.lvl : 0);
const key = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };

function PartBar({ r, kit }) {
  const on = lit(r);
  return (
    <span className={`yc-partbar d-${on ? r.dir : 'quiet'}`} role="img" aria-label={on ? `${kit.CUE[r.dir]}, weight ${r.lvl} of 3` : 'Quiet'}>
      <BrushLevel level={on ? r.lvl : 0} max={3} tone={on ? r.dir : 'ink'} ticks={false} /><em>{on ? kit.CUE[r.dir] : 'Quiet'}</em>
    </span>
  );
}
// six strokes in one panel: the parts the year touches in ink at their weight, the quiet ones as the pale wash
function SixBars({ rows, kit, lived }) {
  const { Use, DOMI, CUE } = kit;
  return (
    <div className="yc-bars" role="list" aria-label={lived ? 'Six parts of your life that year' : 'Six parts of your life this year'}>
      {rows.map((r) => (
        <div key={r.domain} className={`yc-bar d-${lit(r) ? r.dir : 'quiet'}`} role="listitem" aria-label={`${r.domain}: ${lit(r) ? `${CUE[r.dir]}, weight ${r.lvl} of 3` : 'Quiet'}`}>
          <span className="yc-barlab"><Use id={DOMI[r.domain]} />{r.domain}</span>
          <BrushLevel level={lit(r) ? r.lvl : 0} max={3} tone={lit(r) ? r.dir : 'ink'} ticks={false} />
          <em>{lit(r) ? CUE[r.dir] : 'Quiet'}</em>
        </div>
      ))}
    </div>
  );
}

export default function AlmanacYearB2({ onBack, onOpenCodex, kit }) {
  const { Use, Sprite, Dot, Back, Words, Meter, YearArt, Hexagram, YearSwitch, Ribbon, useModel, Fallback, YEAR_ANIMAL, HEX_LINES, fmt } = kit;
  const { tier, chart, birthData } = useChart(); const { openUpgrade } = useUpgrade();
  const today = isoDay(new Date());
  const [which, setWhich] = React.useState('now');
  const [page, setPage] = React.useState(null);   // null (the catalogue) · 'energy' · 'zodiac' · 'measures'
  const plan = React.useMemo(() => yearPlan(today, tier), [today, tier]);
  const item = plan.find((x) => x.which === which) || plan.find((x) => x.which === 'now');
  const bd = birthData?.year ? `${birthData.year}-${String(birthData.month).padStart(2, '0')}-${String(birthData.day).padStart(2, '0')}` : null;
  const y = React.useMemo(() => { if (!chart) return null; try { return resolveYear(chart, { date: item.date, birthDate: bd, hourUnknown: !!birthData?.hourUnknown, lived: item.lived }); } catch (err) { console.warn('[year]', err); return null; } }, [chart, item.date, item.lived, bd, birthData]);
  const m = useModel('year', item.date);
  // the three years of the switch, named by the year's own element and animal (never the reader's)
  const tabs = React.useMemo(() => { const yr = Number(periodOf('year', today).start.slice(0, 4)); return [['before', `${yr - 1}-07-01`], ['now', today], ['after', `${yr + 1}-07-01`]].map(([w, d]) => { const p = periodOf('year', d); const inPlan = plan.some((x) => x.which === w); return { which: w, label: `${STEM_ELEM[p.stem]} ${YEAR_ANIMAL[p.branch]}`, locked: inPlan ? null : tier === 'free' ? 'Seeker' : null, wait: !inPlan && tier !== 'free' }; }); }, [today, plan, tier, YEAR_ANIMAL]);
  // every page opens at its top
  const top = React.useRef(null);
  React.useEffect(() => {
    let el = top.current?.parentElement;
    while (el) { const oy = getComputedStyle(el).overflowY; if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight) { el.scrollTop = 0; break; } el = el.parentElement; }
    if (typeof window !== 'undefined' && window.scrollY) window.scrollTo(0, 0);
  }, [page, which]);
  // the year's painting for the zodiac page: its animal in its element's season when that one is painted, the element's season until then
  const art = useArtSrc(y ? sectionArt('yearsign', `${y.sign.element}_${y.sign.animal}`) : null, y ? sectionArt('year', y.sign.element) : null);
  if (!y || !m) return <Fallback onBack={onBack} onOpenCodex={onOpenCodex} />;

  const depth = item.depth; const full = depth === 'seeker' || depth === 'advisor'; const adv = depth === 'advisor';
  const S = y.sign; const e = m.energy; const lived = !!item.lived;
  const span = `${fmt(S.start)} ${S.start.slice(0, 4)} to ${fmt(S.end)} ${S.end.slice(0, 4)}`;
  const short = String(y.name).replace(/^The /, '');
  const strip = chart?.dayMaster?.stem ? stripArt(chart.dayMaster.stem, String(S.element).toLowerCase()) : null;
  // every unit the year returns belongs to exactly one page
  const free = Object.fromEntries(y.free.map((x) => [x.id, x]));
  const freeRest = y.free.filter((x) => !['feel', 'makeup', 'animal', 'seasons'].includes(x.id));   // a portrait unit this page does not know yet reads with the energy
  const pick = (re) => y.seeker.filter((x) => re.test(x.id));
  const reacts = pick(/^react\./); const stars = pick(/^star\./); const meets = pick(/^meet\./);
  const row = Object.fromEntries(m.domains.map((r) => [r.domain, r]));
  const parts = pick(/^domain\./).map((x) => ({ ...x, r: row[x.id.slice(7)] })).sort((a, b) => byWeight(a.r, b.r));
  const lands = pick(/^land\./);
  const other = y.seeker.filter((x) => !/^(react|star|meet|domain|land)\./.test(x.id));   // a Seeker unit of a kind this page does not know yet reads with the energy
  const six = SIX.map((d) => row[d]).filter(Boolean).sort((a, b) => byWeight(a, b) || SIX.indexOf(a.domain) - SIX.indexOf(b.domain));
  const written = new Set(parts.map((x) => x.id.slice(7)));
  const also = six.filter((r) => lit(r) && !written.has(r.domain)).map((r) => r.domain);
  const quiet = six.filter((r) => !lit(r)).map((r) => r.domain);
  // words on the ground: one topic, one title, its classical mark small beside it and never explained
  const topic = (x, extra = null) => (
    <>
      <h2 className="paper-h2 yc-h2">{x.title}{x.mark ? <span className="yc-mark">{x.mark}</span> : null}</h2>
      {extra}
      <p className="paper-p">{x.text}</p>
    </>
  );
  // each unit of the reader is a paper page. A hair of ink parts two of them when the page is read whole. `tail` closes the last one.
  const leaves = (list, tail = null) => list.filter(Boolean).map((c, i, all) => (
    <React.Fragment key={i}>
      {i ? <hr className="paper-rule" /> : null}
      <section className="paper yc-leaf">{c}{i === all.length - 1 ? tail : null}</section>
    </React.Fragment>
  ));
  // a lock is a line and one button, never a box
  const lockLine = (to, text, title = null) => (
    <div className="yc-lock">
      {title ? <h2 className="paper-h2">{title}</h2> : null}
      <p className="paper-p">{text}</p>
      <button type="button" className="yc-lockbtn" onClick={() => openUpgrade?.(to)}><Use id="ico-lock" />Open with {to}</button>
    </div>
  );
  const tease = !full && tier === 'free' && y.teaseSeeker ? lockLine('Seeker', y.teaseSeeker, 'The rest of your year')
    : !full && tier !== 'free' ? lockLine('Advisor', `The whole of ${String(y.name).replace(/^The /, 'the ')}, with its turning points and its two signs, opens with Advisor.`) : null;
  // a sign with its name is a group of marks, so it may stand in the one box a paper page allows
  const signBox = (lines, mark, small, name, zh) => <div className="paper-data yr-signrow"><Hexagram lines={lines} mark={mark} /><div><small>{small}</small><b>{name}<span>{zh}</span></b></div></div>;
  const codex = onOpenCodex ? (
    <button type="button" className="yc-codex" onClick={() => onOpenCodex('luckcycles')}>
      <span className="al-doorseal" aria-hidden="true">典</span>
      <span className="yc-codextxt"><b>The terms, in the Codex</b><small>Decades and years</small></span>
      <Use id="ico-arrow-r" />
    </button>
  ) : null;
  const reader = (name, title, next, children) => (
    <LeafReader id={`almanac-year-${item.which}-${name}`} title={title} track={false} units=".yc-leaf" minChars={200} Use={Use} next={next}>{children}</LeafReader>
  );
  const go = (p) => () => setPage(p);
  const goMark = <span className="yc-go" aria-hidden="true"><Use id="ico-arrow-r" /></span>;
  const landTitle = lived ? 'Where that year landed in your life' : 'Where the year lands in your life';

  // ── the catalogue ──────────────────────────────────────────────────
  if (!page) return (
    <main className="al yc" ref={top}><Sprite />
      <Back label="Almanac · Year" onBack={onBack} />
      <YearSwitch items={tabs} which={item.which} onPick={setWhich} onLocked={(it) => openUpgrade?.(it.locked)} />
      <div role="button" tabIndex={0} className={`yc-tile yc-tile-energy${strip ? ' painted' : ''}`} onClick={go('energy')} onKeyDown={key(go('energy'))} aria-label={`${y.name}. Read how the year works on you`}>
        {strip ? <SectionArt src={strip} shape="strip" className="yc-strip" /> : null}
        <span className="yc-tbody">
          <span className="yc-ey">{lived ? 'That year’s energy' : 'The year’s energy'}</span>
          <b className="yc-tyear">{y.name}</b>
          <span className="yc-tfn"><Dot el={S.element} size={28} /><span className="yc-thead">{e.el} is your {e.fn}</span></span>
          <Words m={m} />
          <span className="yc-tmark"><Meter lift={m.lift} />{goMark}</span>
        </span>
      </div>
      <div role="button" tabIndex={0} className="yc-tile yc-tile-zodiac" onClick={go('zodiac')} onKeyDown={key(go('zodiac'))} aria-label={`The zodiac. ${free.animal?.title || `The ${S.animal}`}`}>
        <span className="yc-thumb"><YearArt el={S.element} animal={S.animal} /></span>
        <span className="yc-tbody">
          <span className="yc-ey">The zodiac · the {S.animal}</span>
          <span className="yc-thead lg">{free.animal?.title || `The ${S.animal}`}</span>
          <span className="yc-tsub">{span}</span>
        </span>
        {goMark}
      </div>
      <div role="button" tabIndex={0} className="yc-tile yc-tile-measures" onClick={go('measures')} onKeyDown={key(go('measures'))} aria-label={`The measures. ${landTitle}`}>
        <span className="yc-trow"><span className="yc-tcol"><span className="yc-ey">The measures</span><span className="yc-thead lg">{landTitle}</span></span>{goMark}</span>
        <SixBars rows={six} kit={kit} lived={lived} />
      </div>
    </main>
  );

  // ── the three reading pages: paper, no boxes ──────────────────────
  const back = <Back label={`${short} · ${page === 'energy' ? 'The energy' : page === 'zodiac' ? 'The zodiac' : 'The measures'}`} onBack={() => setPage(null)} />;
  if (page === 'energy') {
    const reading = [
      <>
        {y.mantra ? <div className="yc-mantra"><span className="paper-ey">{y.mantraTitle || (lived ? 'The line of that year' : 'A line to keep this year')}</span><p className="paper-lead">{y.mantra}</p></div> : null}
        <Meter lift={m.lift} />
        {free.feel ? <div className="yc-flow">{strip ? <img className="paper-strip" src={strip} alt="" /> : null}<h2 className="paper-h2 yc-h2">{free.feel.title}</h2><p className="paper-p">{free.feel.text}</p><span className="paper-clear" /></div> : null}
      </>,
      free.makeup ? topic(free.makeup) : null,
      ...freeRest.map((x) => topic(x)),
      ...(full ? [...reacts, ...other].map((x) => topic(x)) : []),
    ].filter(Boolean);
    // the closing line ends the last page of the reading itself
    if (y.closing) reading[reading.length - 1] = <>{reading[reading.length - 1]}<hr className="paper-rule" /><p className="paper-lead yc-close">{y.closing}</p></>;
    const ownFig = y.own && !y.own.none ? signBox(y.own.lines, y.own.line, y.own.title, y.own.name, y.own.zh) : null;
    const ends = [];
    if (adv) {
      if (y.world) { ends.push(<>{signBox(y.world.lines || HEX_LINES[y.world.number], null, y.world.parts[0]?.title || 'The world’s sign', y.world.name, y.world.zh)}{y.world.parts[0] ? <p className="paper-p">{y.world.parts[0].text}</p> : null}</>); y.world.parts.slice(1).forEach((x) => ends.push(topic(x))); }
      if (ownFig) ends.push(<>{ownFig}<p className="paper-p">{y.own.text}</p><h2 className="paper-h2 yc-h2">{y.own.lineTitle}</h2><p className="paper-p">{y.own.lineText}</p></>);
      if (y.own?.none) ends.push(topic(y.own));
    } else if (full) {
      // Seeker: one line for the year's two signs, the reader's own figure and name, one button
      if (y.teaseAdvisor || ownFig) ends.push(<>{y.teaseAdvisor ? <><h2 className="paper-h2">The year’s two signs</h2><p className="paper-p">{y.teaseAdvisor}</p></> : null}{ownFig}<button type="button" className="yc-lockbtn" onClick={() => openUpgrade?.('Advisor')}><Use id="ico-lock" />Open with Advisor</button></>);
    } else {
      ends.push(<>{tier === 'free' ? lockLine('Seeker', 'What this year sets off in you opens with Seeker.') : tease}{ownFig}{ownFig ? <button type="button" className="yc-lockbtn line" onClick={() => openUpgrade?.('Advisor')}><Use id="ico-lock" />Read your sign with Advisor</button> : null}</>);
    }
    return (
      <main className="al yc" ref={top}><Sprite />
        {back}
        <header className="paper yc-phead">
          <span className="paper-ey">{span}</span>
          <h1 className="paper-h">{y.name}</h1>
          <span className="yc-pfn"><Dot el={S.element} size={30} />{e.el} is your {e.fn}</span>
          <Words m={m} />
        </header>
        {reader('energy', y.name, { label: 'The zodiac', title: free.animal?.title || `The ${S.animal}`, onGo: () => setPage('zodiac') }, leaves([...reading, ...ends], codex))}
      </main>
    );
  }
  if (page === 'zodiac') {
    const list = [free.animal ? topic(free.animal) : null, free.seasons ? topic(free.seasons) : null, ...(full ? [...stars, ...meets].map((x) => topic(x)) : [])];
    if (full && y.turns?.items?.length) list.push(<>
      <h2 className="paper-h2 yc-h2">{y.turns.title}</h2>
      <div className="yr-turns">{y.turns.items.map((t) => <div key={t.start} className="yr-turn"><span className="d">{fmt(t.start)}<i>to {fmt(t.end)}</i></span><p className="paper-p">{t.text}</p></div>)}</div>
    </>);
    if (adv && item.which === 'now') list.push(<>
      <span className="paper-ey">The year, month by month</span>
      <div className="paper-data"><Ribbon items={m.months} note="Bars: lift or weight. Signs: each month's lead." /></div>
      {m.decade ? <><span className="paper-ey">Your decade · year {m.decade.yearOf} of 10</span>
        <div className="paper-data yc-decade"><BeadCount k={m.decade.yearOf} n={10} />
          <div className="al-list">{m.ahead.map((a) => <div key={a.when} className="al-li"><span className="d">{a.when.length > 4 ? fmt(a.when) : a.when}</span>{a.el ? <Dot el={a.el} size={22} /> : <Use id="dom-love" />}<span>{a.text}</span></div>)}</div></div></> : null}
    </>);
    const tail = !full ? <><hr className="paper-rule" />{tier === 'free' ? lockLine('Seeker', lived ? 'The stars of that year and its turning points open with Seeker.' : 'The stars this year sends you and its turning points, with their dates, open with Seeker.') : tease}</> : null;
    return (
      <main className="al yc" ref={top}><Sprite />
        {back}
        <header className="paper yc-phead">
          {art.src ? <img className="paper-art" src={art.src} alt="" /> : null}
          <span className="paper-ey">{span}</span>
          <h1 className="paper-h">{y.name}</h1>
          <p className="paper-p yc-lunar">{y.lunar}</p>
        </header>
        {reader('zodiac', y.name, { label: 'The measures', title: landTitle, onGo: () => setPage('measures') }, leaves(list, tail))}
      </main>
    );
  }
  const rest = full && (also.length || quiet.length) ? <><hr className="paper-rule" /><p className="paper-p yc-rest">{also.length ? `Also touched: ${also.join(', ')}. ` : ''}{quiet.length ? `Quiet: ${quiet.join(', ')}.` : ''}</p></> : null;
  // the six strokes open the page, with the part that carries the most weight read under them
  const blocks = full ? [...parts.map((x) => topic(x, x.r ? <PartBar r={x.r} kit={kit} /> : null)), ...lands.map((x) => <>{x.domain ? <span className="paper-ey">{x.domain}</span> : null}{topic(x)}</>)] : [];
  const mList = [
    <>
      <div className="paper-data yc-sixbox">
        <div className="al-l"><span>Six parts of your life</span></div>
        <SixBars rows={six} kit={kit} lived={lived} />
      </div>
      {tease}
      {blocks.length ? <><hr className="paper-rule" />{blocks[0]}</> : null}
    </>,
    ...blocks.slice(1),
  ];
  return (
    <main className="al yc" ref={top}><Sprite />
      {back}
      <header className="paper yc-phead">
        <span className="paper-ey">{span}</span>
        <h1 className="paper-h">{landTitle}</h1>
      </header>
      {reader('measures', landTitle, null, leaves(mList, rest))}
    </main>
  );
}
