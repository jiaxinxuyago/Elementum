// ===================================================================
// ELEMENTUM · the Almanac hub, Beta 1  (PR1, AH1 · dev only)
// ===================================================================
// Owner, 2026-12-03 (UI-A, ruled A): "For a hub/catalogue page, we use
// tiles and thumbnails to section out each reading or function taps, so
// that the user know when to tap in. Reading content should not be
// stacked together box by box with elongated content. We want to
// minimize scroll here."
//
// The hub is four tiles and nothing else to read: the day (the large
// one), the month, the year and the decade. Each carries its painting
// from the one collection (periodArt.js), its element sign, its headline,
// its three keywords and the round arrow. The week and the next loud day
// left the hub: both live inside the day's own reading page.
// The Almanac's own pieces arrive as a kit from AlmanacViews.jsx.
// No reading words are written here.
// ===================================================================
import { isoDay } from '../../../engine/almanac/index.js';
import { ContinueCard } from '../../journey/V5Reader.jsx';
import { BeadCount } from '../../shared/InkMarks.jsx';
import { sectionArt, useArtSrc } from '../../journey/inkArt.jsx';
import { periodArt, periodFocus, YEARSIGN_FOCUS } from './periodArt.js';
import './almanacHubB1.css';
import { elWord } from './almanacWords.js';

const an = (el) => (/^[AEIOU]/.test(el) ? 'an' : 'a');
const tileKey = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };

export default function AlmanacHubB1({ onOpen, kit }) {
  const { Use, Sprite, Dot, Words, useModel, usePushSchedule, fmt, WDL, YEAR_ANIMAL_KEY } = kit;
  usePushSchedule();
  const today = isoDay(new Date());
  const m = useModel('hub', today);
  const mo = useModel('month', today);
  const yr = useModel('year', today);
  // the year's own painted animal where one exists, the element's season until then (the Year page's rule)
  const animal = yr?.branch ? YEAR_ANIMAL_KEY[yr.branch] : null;
  const yearArt = useArtSrc(yr && animal ? sectionArt('yearsign', `${String(yr.energy.el).toLowerCase()}_${String(animal).toLowerCase()}`) : null, yr ? periodArt('year', yr.energy.el) : null);
  if (!m) return null;
  const h = m.hub; const t = new Date();
  const go = (route) => () => onOpen?.(route);
  const head = (u) => (u.text ? <b className="ahb-head">{u.text}</b> : null); // a headline the station does not hold draws nothing (owner Q49)
  const arrow = <span className="ahb-go" aria-hidden="true"><Use id="ico-arrow-r" /></span>;
  const row = (route, period, x, model, eyebrow, art, focus) => (
    <div role="button" tabIndex={0} className={`ahb-tile ahb-row ahb-${period}`} onClick={go(route)} onKeyDown={tileKey(go(route))} aria-label={x.head.text ? `${eyebrow}. ${x.head.text}` : eyebrow}>
      <span className="ahb-thumb" style={{ backgroundImage: `url('${art}')`, backgroundPosition: focus }} aria-hidden="true"><Dot el={x.el} size={28} /></span>
      <span className="ahb-body">
        <span className="ahb-top"><span className="ahb-ey">{eyebrow}</span>{arrow}</span>
        {head(x.head)}
        {model ? <Words m={model} /> : null}
      </span>
    </div>
  );
  return (
    <main className="al ahb"><Sprite />
      <header className="al-header"><span>Your Almanac</span><h1>Across time</h1></header>
      <div role="button" tabIndex={0} className="ahb-tile ahb-day" onClick={go('app-day')} onKeyDown={tileKey(go('app-day'))} aria-label={m.head.text ? `Today. ${m.head.text}` : 'Today'}>
        <span className="ahb-band" style={{ backgroundImage: `url('${periodArt('day', m.energy.el)}')`, backgroundPosition: periodFocus('day', m.energy.el) }} aria-hidden="true" />
        <span className="ahb-body">
          <span className="ahb-top"><Dot el={m.energy.el} size={30} /><span className="ahb-ey">Today · {WDL[t.getDay()].slice(0, 3)} {fmt(today)} · {an(elWord(m.energy.el))} {elWord(m.energy.el)} day</span>{arrow}</span>
          {head(m.head)}
          <Words m={m} />
        </span>
      </div>
      {row('app-month', 'month', h.month, mo, `This month · ${fmt(h.month.period.start)} to ${fmt(h.month.period.end)}`, periodArt('month', h.month.el), periodFocus('month', h.month.el))}
      {row('app-year', 'year', h.year, yr, `This year · ${an(elWord(h.year.el))} ${elWord(h.year.el)} year`, yearArt.src, yearArt.painted ? YEARSIGN_FOCUS : periodFocus('year', h.year.el))}
      {h.decade ? (
        <div role="button" tabIndex={0} className="ahb-tile ahb-decade" onClick={go('app-decade')} onKeyDown={tileKey(go('app-decade'))} aria-label={`Your life chapter, year ${h.decade.yearOf} of 10, ${h.decade.startYear} to ${h.decade.endYear}`}>
          <span className="ahb-top"><Dot el={h.decade.el} size={24} /><span className="ahb-ey">Life chapter · {h.decade.startYear} to {h.decade.endYear}</span>{arrow}</span>
          <span className="ahb-drow"><b className="ahb-head sm">Year {h.decade.yearOf} of 10</b><BeadCount k={h.decade.yearOf} n={10} /></span>
        </div>
      ) : null}
      <ContinueCard onOpen={onOpen} Use={Use} />
    </main>
  );
}
