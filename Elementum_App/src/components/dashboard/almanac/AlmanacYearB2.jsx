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
// other. A year whose words are not written stays in this layout (YearUnwritten, at the foot of this file: F6).
// ===================================================================
import React from 'react';
import { useChart, isHourUnknown } from '../../../store/chartContext.jsx';
import { useUpgrade } from '../UpgradeModal.jsx';
import { isoDay, periodOf } from '../../../engine/almanac/index.js';
import { STEM_ELEM } from '../../../engine/index.js';
import { yearPlan, resolveYear } from './yearResolve.js';
import { SectionArt, sectionArt, stripArt, useArtSrc } from '../../journey/inkArt.jsx';
import { BrushLevel, BeadCount } from '../../shared/InkMarks.jsx';
import { PagedReading } from './AlmanacDayB1.jsx';
import '../../shared/paperPage.css';
import './almanacYearB2.css';
import { viewTurn } from '../../shared/viewTurn.js';
import { unit } from '../../../content/readingContentLoader.js';
import { fillParts, yearNameParts, elWord, fnWord, domainWord, alsoTouched, quietParts, lockWholeYear, codexNote, codexDoorLabel, cueLabel, cueReadTail, theAnimal, yearUnwritten } from './almanacWords.js';

// "{El} is your {Fn}", the relation row: the station's sentence (tpl_relation_row · pattern), read from the content file
// (as pieces: the element, the words between, the function, one text node each as the typed JSX gave)
const relationRow = (el, fn) => fillParts(unit('tpl_relation_row · pattern', 'one'), { El: elWord(el), Fn: fnWord(fn) });

// the six parts of life the owner named (YC2). Growth and Social are read on the page when the year has words for them.
const SIX = ['Career', 'Wealth', 'Love', 'Family', 'Health', 'Mind'];
const lit = (r) => !!r && r.lvl >= 1 && !r.held;
const byWeight = (a, b) => (lit(b) ? b.lvl : 0) - (lit(a) ? a.lvl : 0);
const key = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };

function PartBar({ r, kit }) {
  const on = lit(r);
  return (
    <span className={`yc-partbar d-${on ? r.dir : 'quiet'}`} role="img" aria-label={on ? cueLabel(r, false) : kit.CUE.quiet}>
      <BrushLevel level={on ? r.lvl : 0} max={3} tone={on ? r.dir : 'ink'} ticks={false} /><em>{on ? kit.CUE[r.dir] : kit.CUE.quiet}</em>
    </span>
  );
}
// six strokes in one panel: the parts the year touches in ink at their weight, the quiet ones as the pale wash.
// LS3: with `onPick` the panel is the contents of the measures. A part that has its own page is a row to tap.
function SixBars({ rows, kit, lived, onPick = null, has = null }) {
  const { Use, DOMI, CUE } = kit;
  return (
    <div className={`yc-bars${onPick ? ' pick' : ''}`} role="list" aria-label={lived ? 'Six parts of your life that year' : 'Six parts of your life this year'}>
      {rows.map((r) => {
        const go = !!onPick && !!has && has.has(r.domain); const Row = go ? 'button' : 'div';
        return (
          <Row key={r.domain} {...(go ? { type: 'button', onClick: (e) => onPick(r.domain, e.currentTarget) } : {})} className={`yc-bar d-${lit(r) ? r.dir : 'quiet'}${go ? ' go' : ''}`} role="listitem" aria-label={`${lit(r) ? cueLabel(r) : `${domainWord(r.domain)}: ${CUE.quiet}`}${go ? cueReadTail() : ''}`}>
            <span className="yc-barlab"><Use id={DOMI[r.domain]} />{domainWord(r.domain)}</span>
            <BrushLevel level={lit(r) ? r.lvl : 0} max={3} tone={lit(r) ? r.dir : 'ink'} ticks={false} />
            <em>{lit(r) ? CUE[r.dir] : CUE.quiet}</em>
            {onPick ? <span className="yc-bargo" aria-hidden="true">{go ? <Use id="ico-chev-r" /> : null}</span> : null}
          </Row>
        );
      })}
    </div>
  );
}

export default function AlmanacYearB2({ onBack, onOpenCodex, kit }) {
  const { Use, Sprite, Dot, Back, Words, Meter, YearArt, Hexagram, YearSwitch, Ribbon, useModel, YEAR_ANIMAL, YEAR_ANIMAL_KEY, HEX_LINES, fmt } = kit;
  const { tier, chart, birthData } = useChart(); const { openUpgrade } = useUpgrade();
  const today = isoDay(new Date());
  const [which, setWhich] = React.useState('now');
  const [page, setPage] = React.useState(null);   // null (the catalogue) · 'energy' · 'zodiac' · 'measures'
  const plan = React.useMemo(() => yearPlan(today, tier), [today, tier]);
  const item = plan.find((x) => x.which === which) || plan.find((x) => x.which === 'now');
  const bd = birthData?.year ? `${birthData.year}-${String(birthData.month).padStart(2, '0')}-${String(birthData.day).padStart(2, '0')}` : null;
  const y = React.useMemo(() => { if (!chart) return null; try { return resolveYear(chart, { date: item.date, birthDate: bd, hourUnknown: isHourUnknown(birthData), lived: item.lived }); } catch (err) { console.warn('[year]', err); return false; } }, [chart, item.date, item.lived, bd, birthData]);   // null: the year has no reading. false: reading it failed
  const m = useModel('year', item.date);
  // the three years of the switch, named by the year's own element and animal (never the reader's)
  const tabs = React.useMemo(() => { const yr = Number(periodOf('year', today).start.slice(0, 4)); return [['before', `${yr - 1}-07-01`], ['now', today], ['after', `${yr + 1}-07-01`]].map(([w, d]) => { const p = periodOf('year', d); const inPlan = plan.some((x) => x.which === w); return { which: w, label: `${elWord(STEM_ELEM[p.stem])} ${YEAR_ANIMAL[p.branch]}`, locked: inPlan ? null : tier === 'free' ? 'Seeker' : null, wait: !inPlan && tier !== 'free' }; }); }, [today, plan, tier, YEAR_ANIMAL]);
  // every page opens at its top
  const top = React.useRef(null);
  React.useEffect(() => {
    let el = top.current?.parentElement;
    while (el) { const oy = getComputedStyle(el).overflowY; if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight) { el.scrollTop = 0; break; } el = el.parentElement; }
    if (typeof window !== 'undefined' && window.scrollY) window.scrollTo(0, 0);
  }, [page, which]);
  // the year's painting for the zodiac page: its animal in its element's season when that one is painted, the element's season until then
  const bare = React.useMemo(() => yearBare(item.date, YEAR_ANIMAL), [item.date, YEAR_ANIMAL]); const signOf = y ? y.sign : bare; const art = useArtSrc(sectionArt('yearsign', `${signOf.element}_${YEAR_ANIMAL_KEY[signOf.branch]}`), sectionArt('year', signOf.element));
  if (!y || !m) return y === null ? <YearUnwritten kit={kit} sign={signOf} m={m} art={art} tabs={tabs} which={item.which} onPick={setWhich} onLocked={(it) => openUpgrade?.(it.locked)} onBack={onBack} top={top} /> : <main className="al"><Back label="Almanac · Year" onBack={onBack} /></main>;   // F6: the line that the reading is being written shows only for a year with no reading. A failed model shows the Back row alone, as the other Almanac pages do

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
  // LS1 (owner 2026-12-03): each reading is a list of sections laid on pages (PagedReading). A section is never cut by a page.
  const sec = (key, node, more = {}) => (node ? { key, node, ...more } : null);
  // a lock is a line and one button, never a box
  const lockLine = (to, text, title = null) => (
    <div className="yc-lock">
      {title ? <h2 className="paper-h2">{title}</h2> : null}
      <p className="paper-p">{text}</p>
      <button type="button" className="yc-lockbtn" onClick={() => openUpgrade?.(to)}><Use id="ico-lock" />Open with {to}</button>
    </div>
  );
  const tease = !full && tier === 'free' && y.teaseSeeker ? lockLine('Seeker', y.teaseSeeker, 'The rest of your year')
    : !full && tier !== 'free' ? lockLine('Advisor', lockWholeYear(String(y.name).replace(/^The /, 'the '))) : null;
  // a sign with its name is a group of marks, so it may stand in the one box a paper page allows
  const signBox = (lines, mark, small, name, zh) => <div className="paper-data yr-signrow"><Hexagram lines={lines} mark={mark} /><div><small>{small}</small><b>{name}<span>{zh}</span></b></div></div>;
  const codex = onOpenCodex ? (
    <button type="button" className="yc-codex" onClick={() => onOpenCodex('luckcycles')}>
      <span className="al-doorseal" aria-hidden="true">典</span>
      <span className="yc-codextxt"><b>{codexDoorLabel()}</b><small>{codexNote('luckcycles')}</small></span>
      <Use id="ico-arrow-r" />
    </button>
  ) : null;
  // LS3 (owner 2026-12-03): "Pay attention to the Year Almanac long scroll reading content, apply new design to them
  // with sections or reading guidance mechanisms". Each of the three readings opens on a contents page, is grouped
  // into named parts, gives every section its own page, and says on every page where the reader is.
  const reader = (name, title, next, sections) => (
    <PagedReading id={`almanac-year-${item.which}-${name}`} title={title} sections={sections} next={next} Use={Use} packKey={`${item.which}|${depth}|${tier}`} solo guide />
  );
  const turnPage = (p) => { if (!viewTurn('open', () => setPage(p))) setPage(p); };   // MO2: melts, as the day does
  const go = (p) => () => turnPage(p);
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
          <span className="yc-tfn"><Dot el={S.element} size={28} /><span className="yc-thead">{relationRow(e.el, e.fn)}</span></span>
          <Words m={m} />
          <span className="yc-tmark"><Meter lift={m.lift} />{goMark}</span>
        </span>
      </div>
      <div role="button" tabIndex={0} className="yc-tile yc-tile-zodiac" onClick={go('zodiac')} onKeyDown={key(go('zodiac'))} aria-label={`The zodiac. ${free.animal?.title || theAnimal(S.animal)}`}>
        <span className="yc-thumb"><YearArt el={S.element} animal={YEAR_ANIMAL_KEY[S.branch]} /></span>
        <span className="yc-tbody">
          <span className="yc-ey">The zodiac · the {S.animal}</span>
          <span className="yc-thead lg">{free.animal?.title || theAnimal(S.animal)}</span>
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
  const back = <Back label={`${short} · ${page === 'energy' ? 'The energy' : page === 'zodiac' ? 'The zodiac' : 'The measures'}`} onBack={() => turnPage(null)} />;
  if (page === 'energy') {
    const ownFig = y.own && !y.own.none ? signBox(y.own.lines, y.own.line, y.own.title, y.own.name, y.own.zh) : null;
    const P1 = 'The portrait'; const P2 = 'The reactions'; const P3 = 'The close'; const P4 = lived ? 'The sign of that year' : 'The two signs';
    const mantraTitle = y.mantraTitle || (lived ? 'The line of that year' : 'A line to keep this year');
    const signs = [];
    if (adv) {
      if (y.world) { signs.push(sec('world', <>{signBox(y.world.lines || HEX_LINES[y.world.number], null, y.world.parts[0]?.title || 'The world’s sign', y.world.name, y.world.zh)}{y.world.parts[0] ? <p className="paper-p">{y.world.parts[0].text}</p> : null}</>, { part: P4, label: y.world.name })); y.world.parts.slice(1).forEach((x) => signs.push(sec(x.id || x.title, topic(x), { part: P4, share: 'world' }))); }
      if (ownFig) { signs.push(sec('own', <>{ownFig}<p className="paper-p">{y.own.text}</p></>, { part: P4, label: y.own.name })); signs.push(sec('own-line', <><h2 className="paper-h2 yc-h2">{y.own.lineTitle}</h2><p className="paper-p">{y.own.lineText}</p></>, { part: P4 })); }
      if (y.own?.none) signs.push(sec('own-none', topic(y.own), { part: P4, label: y.own.title }));
    } else if (full) {
      // Seeker: one line for the year's two signs, the reader's own figure and name, one button
      if (y.teaseAdvisor || ownFig) signs.push(sec('two-signs', <>{y.teaseAdvisor ? <><h2 className="paper-h2 yc-h2">The year’s two signs</h2><p className="paper-p">{y.teaseAdvisor}</p></> : null}{ownFig}<button type="button" className="yc-lockbtn" onClick={() => openUpgrade?.('Advisor')}><Use id="ico-lock" />Open with Advisor</button></>, { part: P4, locked: true, label: y.own && !y.own.none ? y.own.name : null }));
    } else if (ownFig) {
      signs.push(sec('own-locked', <>{ownFig}<button type="button" className="yc-lockbtn line" onClick={() => openUpgrade?.('Advisor')}><Use id="ico-lock" />Read your sign with Advisor</button></>, { part: P4, locked: true, label: y.own.name }));
    }
    const sections = [
      // the contents: the year, what its energy is to the reader, and the parts of this reading
      sec('open', ({ toc }) => <>
        <div className="yc-openrow">
          {strip ? <img className="paper-strip" src={strip} alt="" /> : null}
          <span className="paper-ey">{span}</span>
          <h1 className="paper-h">{y.name}</h1>
          <span className="yc-pfn"><Dot el={S.element} size={30} />{relationRow(e.el, e.fn)}</span>
          <Words m={m} />
          <span className="paper-clear" />
        </div>
        {toc}
      </>),
      y.mantra ? sec('mantra', <>
        <h2 className="paper-h2 yc-h2">{mantraTitle}</h2>
        <div className="yc-mantra"><p className="paper-lead">{y.mantra}</p></div>
        <Meter lift={m.lift} />
      </>, { part: P1, label: mantraTitle }) : null,
      free.feel ? sec('feel', topic(free.feel), { part: P1, label: free.feel.title }) : null,
      free.makeup ? sec('makeup', topic(free.makeup), { part: P1, label: free.makeup.title }) : null,
      ...freeRest.map((x) => sec(x.id, topic(x), { part: P1, label: x.title })),
      ...(full ? [...reacts, ...other].map((x) => sec(x.id, topic(x), { part: P2, label: x.title })) : []),
      !full ? sec('lock-reactions', tier === 'free' ? lockLine('Seeker', 'What this year sets off in you opens with Seeker.', 'The reactions') : tease, { part: P2, locked: true }) : null,
      y.closing || codex ? sec('closing', <>{y.closing ? <p className="paper-lead yc-close">{y.closing}</p> : null}{codex}</>, { part: P3 }) : null,
      ...signs,
    ];
    return (
      <main className="al yc" ref={top}><Sprite />
        {back}
        {reader('energy', y.name, { label: 'The zodiac', title: free.animal?.title || theAnimal(S.animal), onGo: () => setPage('zodiac') }, sections)}
      </main>
    );
  }
  if (page === 'zodiac') {
    const Z1 = 'The animal and the seasons'; const Z2 = 'The stars'; const Z3 = 'The meetings'; const Z4 = 'The turning points'; const Z5 = 'Month by month';
    const sections = [
      // the contents: the year's painting, its name, and the parts of this reading
      sec('open', ({ toc }) => <>
        {art.src ? <img className="paper-art yc-art" src={art.src} alt="" /> : null}
        <span className="paper-ey">{span}</span>
        <h1 className="paper-h">{y.name}</h1>
        <p className="paper-p yc-lunar">{y.lunar}</p>
        {toc}
      </>),
      free.animal ? sec('animal', topic(free.animal), { part: Z1, label: free.animal.title }) : null,
      free.seasons ? sec('seasons', topic(free.seasons), { part: Z1, label: free.seasons.title }) : null,
      ...(full ? stars.map((x) => sec(x.id, topic(x), { part: Z2, label: x.title, share: 'star' })) : []),
      ...(full ? meets.map((x) => sec(x.id, topic(x), { part: Z3, label: x.title, share: 'meet' })) : []),
      full && y.turns?.items?.length ? sec('turns', <>
        <h2 className="paper-h2 yc-h2">{y.turns.title}</h2>
        <div className="yr-turns">{y.turns.items.map((t) => <div key={t.start} className="yr-turn"><span className="d">{fmt(t.start)}<i>to {fmt(t.end)}</i></span><p className="paper-p">{t.text}</p></div>)}</div>
      </>, { part: Z4 }) : null,
      adv && item.which === 'now' ? sec('months', <>
        <h2 className="paper-h2 yc-h2">The year, month by month</h2>
        <div className="paper-data"><Ribbon items={m.months} note="Bars: lift or weight. Signs: each month's lead." /></div>
      </>, { part: Z5, label: 'The year, month by month' }) : null,
      adv && item.which === 'now' && m.decade ? sec('decade', <>
        <h2 className="paper-h2 yc-h2">Your decade, year {m.decade.yearOf} of 10</h2>
        <div className="paper-data yc-decade"><BeadCount k={m.decade.yearOf} n={10} />
          <div className="al-list">{m.ahead.map((a) => <div key={a.when} className="al-li"><span className="d">{a.when.length > 4 ? fmt(a.when) : a.when}</span>{a.el ? <Dot el={a.el} size={22} /> : <Use id="dom-love" />}<span>{a.text}</span></div>)}</div></div>
      </>, { part: Z5, label: 'Your decade' }) : null,
      !full ? sec('lock', tier === 'free' ? lockLine('Seeker', lived ? 'The stars of that year and its turning points open with Seeker.' : 'The stars this year sends you and its turning points, with their dates, open with Seeker.', 'The stars and the turning points') : tease, { part: 'The stars and the turning points', locked: true }) : null,
    ];
    return (
      <main className="al yc" ref={top}><Sprite />
        {back}
        {reader('zodiac', y.name, { label: 'The measures', title: landTitle, onGo: () => setPage('measures') }, sections)}
      </main>
    );
  }
  // the six strokes are the contents. Each part the year touches and has words for is a row that opens its own
  // page: its stroke large, its reading, then its landing where the year gives one. The quiet parts close in one line.
  const landOf = (d) => lands.filter((x) => String(x.domain || '').toLowerCase() === String(d).toLowerCase());
  const partDoms = new Set(parts.map((x) => x.id.slice(7).toLowerCase()));
  const strayLands = lands.filter((x) => !partDoms.has(String(x.domain || '').toLowerCase()));
  const nameOf = (d) => { const t = String(d || ''); return t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : 'A landing'; };
  const pageKey = (d) => `part-${String(d).toLowerCase()}`;
  const extra = full ? [...parts.filter((x) => !SIX.includes(x.id.slice(7))).map((x) => x.id.slice(7)), ...strayLands.map((x) => nameOf(x.domain)).filter((d, i, all) => all.indexOf(d) === i && !SIX.some((q) => q.toLowerCase() === d.toLowerCase()))] : [];
  const hasPage = new Set(full ? [...parts.map((x) => x.id.slice(7)), ...strayLands.map((x) => nameOf(x.domain))] : []);
  const alsoLeft = also.filter((d) => !hasPage.has(d));   // touched, with no words of its own this year
  // the pages run in the order the contents lists them: the six strokes from the heaviest down, then the parts beside them
  const order = [...six.map((r) => r.domain), ...extra].map((d) => String(domainWord(d)).toLowerCase());
  const rank = (x) => { const i = order.indexOf(String(x.part || '').toLowerCase()); return i < 0 ? order.length : i; };
  const partPages = (full ? [
    ...parts.flatMap((x) => { const d = x.id.slice(7); return [
      sec(pageKey(d), <>
        {x.r ? <PartBar r={x.r} kit={kit} /> : null}
        <h2 className="paper-h2 yc-h2">{x.title}{x.mark ? <span className="yc-mark">{x.mark}</span> : null}</h2>
        <p className="paper-p">{x.text}</p>
      </>, { part: domainWord(d), label: x.title }),
      ...landOf(d).map((l) => sec(l.id, topic(l), { part: domainWord(d), label: l.title })),
    ]; }),
    // a landing whose part has no reading of its own this year still opens under that part's stroke
    ...strayLands.map((l, i, all) => { const d = nameOf(l.domain); const head = all.findIndex((q) => nameOf(q.domain) === d) === i; return sec(head ? pageKey(d) : l.id, <>{head && row[d] ? <PartBar r={row[d]} kit={kit} /> : null}{topic(l)}</>, { part: domainWord(d), label: l.title }); }),
  ] : []).filter(Boolean).sort((a, b) => rank(a) - rank(b));
  const mSections = [
    sec('open', ({ jump }) => <>
      <span className="paper-ey">{span}</span>
      <h1 className="paper-h">{landTitle}</h1>
      <div className="paper-data yc-sixbox">
        <div className="al-l"><span>Six parts of your life{full ? ' · tap to read' : ''}</span></div>
        <SixBars rows={six} kit={kit} lived={lived} onPick={full ? (d, el) => jump(pageKey(d), el) : null} has={hasPage} />
      </div>
      {extra.length ? <ol className="alp-toc yc-extra">{extra.map((d) => (
        <li key={d}><button type="button" className="alp-tocrow" onClick={(ev) => jump(pageKey(d), ev.currentTarget)}><span className="n" aria-hidden="true"><Use id={kit.DOMI[d] || 'dom-growth'} /></span><span className="t"><b>{domainWord(d)}</b></span><Use id="ico-chev-r" /></button></li>
      ))}</ol> : null}
      {full && (quiet.length || alsoLeft.length) ? <p className="paper-p yc-rest">{quiet.length ? quietParts(quiet) : ''}{alsoLeft.length ? ` ${alsoTouched(alsoLeft)}` : ''}</p> : null}
      {tease}
    </>),
    ...partPages,
  ];
  return (
    <main className="al yc" ref={top}><Sprite />
      {back}
      {reader('measures', landTitle, null, mSections)}
    </main>
  );
}

// F6 (owner Q12, 2026-12-04: "A plain 'being written' page"). A year with no reading opens in this layout, on the year
// the reader picked: what a written year opens on (its painting, its dates, its name, its sign) and one line in place
// of the reading. The older year layouts are not reached from here. It is added at the foot of the file so that no
// line above moves. This file draws only where the design pass is on (AlmanacYear, AlmanacViews.jsx).
// A year's sign with no reading to give it: the element of its stem and the animal of its branch, as the switch names it.
const yearBare = (date, YEAR_ANIMAL) => { const p = periodOf('year', date); return { element: STEM_ELEM[p.stem], animal: YEAR_ANIMAL[p.branch], branch: p.branch, start: p.start, end: p.end }; };
function YearUnwritten({ kit, sign, m, art, tabs, which, onPick, onLocked, onBack, top }) {
  const { Sprite, Dot, Back, YearSwitch, fmt } = kit;
  return (
    <main className="al yc" ref={top}><Sprite />
      <Back label="Almanac · Year" onBack={onBack} />
      <YearSwitch items={tabs} which={which} onPick={onPick} onLocked={onLocked} />
      <section className="alp paper yc-unwritten">
        <div className="alp-sec">
          {art.src ? <img className="paper-art yc-art" src={art.src} alt="" /> : null}
          <span className="paper-ey">{fmt(sign.start)} {sign.start.slice(0, 4)} to {fmt(sign.end)} {sign.end.slice(0, 4)}</span>
          <h1 className="paper-h">{yearNameParts(sign.element, sign.animal)}</h1>
          <span className="yc-pfn"><Dot el={sign.element} size={30} />{m ? relationRow(m.energy.el, m.energy.fn).join('') : null}</span>
          <p className="paper-p">{yearUnwritten(sign.element, sign.animal)}</p>
        </div>
      </section>
    </main>
  );
}
