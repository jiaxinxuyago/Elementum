// ===================================================================
// ELEMENTUM · adding someone to your circle, Beta 1  (CMO1 · dev only)
// ===================================================================
// Owner, 2026-12-03: "The compatibility onbaording journey of inputting
// other person's birth data, those pages design are outdated, make sure
// we do another design pass on that with most relevant illustration art
// and design, and make the journey distinguishable from our onboarding
// journey".
//
// THE SECOND SEAT. First run is one person's rite. This journey shows a
// pair from its first page:
//   the pair header   on every step. Your sign on the left, already
//                     there. Theirs on the right as an empty brushed
//                     ring that fills as their birth arrives. Once the
//                     date is in, their Day Master sign stands in the
//                     ring. A name, when given, sits over it.
//   the pages         paper (shared/paperPage.css). One question a page,
//                     set left in ink. The only box is the input itself.
//   the painting      one a page, melted into the paper as a band. The
//                     door's own painting until their element is known,
//                     then their element's approved hero painting.
//   the ending        the reveal, whose header is this same pair header
//                     with the number between the two signs.
// Unlike first run: no pillar strip, no progress bar, no step counter,
// no centred bronze question, no quoted line, no pill buttons. The date
// is one page of three wheels, not three pages of one.
//
// Every input keeps its behaviour: the same wheel (ScrollPicker), the
// same hour paths (exact, a window, not known), the same gender paths,
// the same calculation. The only new field is an optional name, kept in
// the result where 'Them' already stood. No reading words are written
// here, and nothing on these pages explains the system (UX-R1).
// ===================================================================
import { useMemo, useState } from 'react'; import { unit } from '../../content/readingContentLoader.js';
import {
  useChart,
  resolveHourForCalc, resolveHourUnknownForCalc,
  resolveGenderForCalc,
  resolveLongitudeForCalc, resolveUtcOffsetForCalc,
  resolveLocationName,
} from '../../store/chartContext.jsx';
import { calculateBaziChart, computeCompatibility, compatMetrics } from '../../engine/index.js';
import { STEM_CARD_DATA } from '../../content/index.js';
import { ScrollPicker, daysInMonth } from '../onboarding/OnboardingShell.jsx';
import StemSeal from '../shared/StemSeal.jsx';
import PageBg from '../shared/PageBg.jsx';
import { Icon } from '../shared/icons';
import { useInkDefs } from '../shared/InkMarks.jsx';
import { energyHero, useArtSrc } from '../journey/inkArt.jsx';
import { SCREEN_BG } from '../../styles/backgrounds.js';
import '../shared/paperPage.css';
import './compatFriendB1.css';

const DOOR_ART = '/art/compat-hero.png';   // the painting the compatibility door already opens on
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// the six parts of a day, by the ids the hour resolver already knows (store/chartContext.jsx WINDOW_MIDPOINTS)
const WINDOWS = [
  { id: 'late-night', label: 'Late night', range: '11 pm to 3 am' },
  { id: 'early', label: 'Early morning', range: '3 am to 7 am' },
  { id: 'morning', label: 'Morning', range: '7 am to 11 am' },
  { id: 'midday', label: 'Midday', range: '11 am to 3 pm' },
  { id: 'afternoon', label: 'Afternoon', range: '3 pm to 7 pm' },
  { id: 'evening', label: 'Evening', range: '7 pm to 11 pm' },
];
const INITIAL = { name: '', year: null, month: null, day: null, hour: null, hourWindow: null, hourUnknown: false, gender: null, polarity: 'yang' };
const archetypeOf = (stem, element) => STEM_CARD_DATA[stem]?.identity?.archetypeName || `${element} Day Master`;
const two = (v) => `${v < 10 ? '0' : ''}${v}`;
const cleanName = (s) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 14);

// the other chart and the reading of the two, by the same calls the live flow makes
function pairOf(chart, f) {
  const user = chart?.dayMaster;
  if (!user || !(f.year && f.month && f.day)) return null;
  const other = calculateBaziChart({
    year: f.year, month: f.month, day: f.day,
    hour: resolveHourForCalc(f), hourUnknown: resolveHourUnknownForCalc(f),
    gender: resolveGenderForCalc(f),
    longitude: resolveLongitudeForCalc(f), utcOffsetMinutes: resolveUtcOffsetForCalc(f),
    location: resolveLocationName(f),
  });
  const res = computeCompatibility(
    { stem: user.stem, element: user.element, polarity: user.polarity, archetype: archetypeOf(user.stem, user.element) },
    { stem: other.dayMaster.stem, element: other.dayMaster.element, polarity: other.dayMaster.polarity, archetype: archetypeOf(other.dayMaster.stem, other.dayMaster.element) },
  );
  return { other, res };
}

// their seat: a brushed ring that closes as their birth arrives. `frac` 0 to 1.
function SeatRing({ frac }) {
  useInkDefs();
  return (
    <svg className="cfb-ringsvg" viewBox="0 0 72 72" aria-hidden="true">
      <circle cx="36" cy="36" r="32" fill="none" stroke="#2f2a24" strokeWidth="1.2" strokeDasharray="1.5 5.2" strokeLinecap="round" opacity=".34" />
      {frac > 0 ? (
        <g filter="url(#ink-rough2)">
          <circle className="cfb-ringfill" cx="36" cy="36" r="32" fill="none" stroke="#2f2a24" strokeWidth="3.4" strokeLinecap="round" opacity=".86"
            pathLength="100" strokeDasharray={`${Math.max(1, Math.round(frac * 100) - (frac < 1 ? 3 : 0))} 100`} transform="rotate(-90 36 36)" />
        </g>
      ) : null}
    </svg>
  );
}

// the pair header: you, already seated. Them, arriving.
function Seats({ user, other, name, date, hour, frac }) {
  const who = name || 'Them';
  return (
    <div className="cfb-pair" role="img" aria-label={other ? `You, ${user.archetype}. ${who}, ${other.archetype}.` : `You, ${user.archetype}. ${who}, not yet known.`}>
      <div className="cfb-seat">
        <span className="cfb-lab">You</span>
        <span className="cfb-ring"><StemSeal stem={user.stem} size={64} /></span>
        <b>{user.archetype}</b>
        <small>{user.label}</small>
      </div>
      <span className={`cfb-thread${other ? ' on' : ''}`} aria-hidden="true" />
      <div className="cfb-seat them">
        <span className="cfb-lab">{who}</span>
        <span className="cfb-ring">
          <SeatRing frac={frac} />
          {other ? <StemSeal key={other.stem} stem={other.stem} size={54} className="cfb-seal" /> : null}
        </span>
        <b className={other ? '' : 'pale'}>{other ? other.archetype : 'Their sign'}</b>
        <small>{date || (other ? other.label : 'comes with the date')}</small>
        <small className="cfb-hr">{hour || ''}</small>
      </div>
    </div>
  );
}

function Option({ on, onPick, children, sub = null, quiet = false }) {
  return (
    <button type="button" className={`cfb-opt${on ? ' on' : ''}${quiet ? ' quiet' : ''}`} aria-pressed={on} onClick={onPick}>
      <span>{children}</span>{sub ? <small>{sub}</small> : null}
    </button>
  );
}

export default function CompatFriendFlowB1({ onExit, onDone }) {
  const { chart, setCompatResult } = useChart();
  const [phase, setPhase] = useState('name');
  const [friend, setFriend] = useState(INITIAL);
  const [confirming, setConfirming] = useState(false);
  const update = (patch) => setFriend((f) => ({ ...f, ...patch }));
  const vh = typeof window !== 'undefined' ? window.innerHeight : 844;
  const short = vh < 720;
  const rows = vh < 790 ? 3 : 5;   // the wheels show three rows where five would push the foot off a shorter phone

  // the wheels' own places, held here so a step back finds them where they were left
  const years = useMemo(() => { const a = []; const now = new Date().getFullYear(); for (let y = now; y >= 1900; y--) a.push(y); return a; }, []);
  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const [nameDraft, setNameDraft] = useState('');
  const [yIdx, setYIdx] = useState(() => Math.max(0, years.indexOf(1991)));
  const [mIdx, setMIdx] = useState(0);
  const [dIdx, setDIdx] = useState(0);
  // the day wheel holds the real length of the chosen month (CR-1 p), and a day past it moves to the last day
  const days = useMemo(() => Array.from({ length: daysInMonth(years[yIdx], mIdx + 1) }, (_, i) => i + 1), [years, yIdx, mIdx]);
  const dayIdx = Math.min(dIdx, days.length - 1);
  const [hIdx, setHIdx] = useState(9);
  const [win, setWin] = useState('morning');
  const [gender, setGender] = useState('prefer-not');
  const [current, setCurrent] = useState('yang');

  // what is known of them so far, read by the same engine the reveal uses
  const seen = useMemo(() => { try { return pairOf(chart, friend); } catch { return null; } }, [chart, friend]);
  const user = useMemo(() => {
    const u = chart?.dayMaster; if (!u) return null;
    return seen?.res?.user || { stem: u.stem, archetype: archetypeOf(u.stem, u.element), label: `${u.polarity === 'yin' ? 'Yin' : 'Yang'} ${u.element}` };
  }, [chart, seen]);
  const other = seen?.res?.other || null;
  const name = cleanName(friend.name);
  const them = name || 'them';
  const their = name ? `${name}’s` : 'their';

  const dated = !!(friend.year && friend.month && friend.day);
  const houred = friend.hour != null || !!friend.hourWindow || friend.hourUnknown;
  const DONE = { name: 0, date: 1, hour: 2, hourwindow: 2, gender: 3, current: 3 };
  const frac = DONE[phase] / 4;
  // what is known of their birth, under their seat: the date, then the hour once it is settled
  const knownDate = dated ? `${friend.day} ${MONTHS[friend.month - 1]} ${friend.year}` : null;
  const knownHour = !dated || phase === 'date' || !houred ? null
    : friend.hour != null ? `${two(friend.hour)}:00` : friend.hourWindow ? (WINDOWS.find((w) => w.id === friend.hourWindow)?.label || null) : 'Hour not known';

  // one painting a page: the door's own until their element is known, then their element's hero
  const heroPath = other ? energyHero(String(other.element).toLowerCase(), other.stem) : null;
  const hero = useArtSrc(heroPath, null);
  const artSrc = heroPath && hero.painted ? hero.src : DOOR_ART;

  const requestCancel = () => { if (phase === 'name' && !nameDraft.trim()) onExit(); else setConfirming(true); };

  const finish = (patch) => {
    const f = { ...friend, ...patch };
    let out; try { out = pairOf(chart, f); } catch { out = null; }
    if (out) {
      let metrics; try { metrics = compatMetrics(chart, out.other, { hourUnknownUser: !!chart?.meta?.hourUnknown, hourUnknownOther: resolveHourUnknownForCalc(f) }); } catch { metrics = null; }
      setCompatResult({ ...out.res, metrics, name: cleanName(f.name) || 'Them' });
    }
    onDone();
  };

  // each step: what is asked, the input, the quiet ways round it, and what Continue and Back do
  let ey; let q; let help = null; let input; let links = null; let go; let goLabel = 'Continue'; let back;
  switch (phase) {
    case 'date':
      ey = 'Their birth date';
      q = name ? `When was ${name} born?` : 'When were they born?';
      help = 'Their sign takes its seat as soon as the date is in.';
      input = (
        <div className="cfb-wheels three" role="group" aria-label="Day, month and year of birth">
          <div><span className="cfb-col">Day</span><ScrollPicker values={days} selectedIndex={dayIdx} onChange={setDIdx} formatter={two} visibleRows={rows} /></div>
          <div><span className="cfb-col">Month</span><ScrollPicker values={MONTHS.map((_, i) => i)} selectedIndex={mIdx} onChange={setMIdx} formatter={(i) => MONTHS[i]} visibleRows={rows} /></div>
          <div><span className="cfb-col">Year</span><ScrollPicker values={years} selectedIndex={yIdx} onChange={setYIdx} visibleRows={rows} /></div>
        </div>
      );
      go = () => { update({ year: years[yIdx], month: mIdx + 1, day: days[dayIdx] }); setPhase('hour'); };
      back = () => setPhase('name');
      break;
    case 'hour':
      ey = 'Their birth hour';
      q = `Do you know ${their} hour of birth?`;
      input = (
        <div className="cfb-wheels one" role="group" aria-label="Hour of birth">
          <ScrollPicker values={hours} selectedIndex={hIdx} onChange={setHIdx} formatter={(v) => `${two(v)}:00`} visibleRows={rows} />
        </div>
      );
      links = (
        <>
          <button type="button" className="cfb-link" onClick={() => setPhase('hourwindow')}>I only know the general time</button>
          <button type="button" className="cfb-link soft" onClick={() => { update({ hour: null, hourWindow: null, hourUnknown: true }); setPhase('gender'); }}>I have no idea</button>
        </>
      );
      go = () => { update({ hour: hours[hIdx], hourWindow: null, hourUnknown: false }); setPhase('gender'); };
      back = () => setPhase('date');
      break;
    case 'hourwindow':
      ey = 'Their birth hour';
      q = 'Which part of the day?';
      input = (
        <div className="cfb-grid" role="group" aria-label="Part of the day">
          {WINDOWS.map((w) => <Option key={w.id} on={win === w.id} onPick={() => setWin(w.id)} sub={w.range}>{w.label}</Option>)}
        </div>
      );
      links = <button type="button" className="cfb-link soft" onClick={() => { update({ hour: null, hourWindow: null, hourUnknown: true }); setPhase('gender'); }}>I have no idea</button>;
      go = () => { update({ hour: null, hourWindow: win, hourUnknown: false }); setPhase('gender'); };
      back = () => setPhase('hour');
      break;
    case 'gender':
      ey = 'One last thing';
      q = `What is ${their} gender?`;
      help = `It sets which way ${their} life chapters run.`;
      input = (
        <div className="cfb-stack" role="group" aria-label="Gender">
          <Option on={gender === 'male'} onPick={() => setGender('male')}>Male</Option>
          <Option on={gender === 'female'} onPick={() => setGender('female')}>Female</Option>
          <Option on={gender === 'prefer-not'} onPick={() => setGender('prefer-not')} quiet>Prefer not to specify</Option>
        </div>
      );
      goLabel = gender === 'prefer-not' ? 'Continue' : 'See the two of you';
      go = () => { update({ gender }); if (gender === 'prefer-not') setPhase('current'); else finish({ gender }); };
      back = () => setPhase('hour');
      break;
    case 'current':
      ey = 'One last thing';
      q = `Which current moves through ${them}?`;
      help = `Either choice only sets which way ${their} life chapters run.`;
      input = (
        <div className="cfb-grid" role="group" aria-label="Current">
          <Option on={current === 'yang'} onPick={() => setCurrent('yang')} sub="Outward">{unit('code.ProfileScreen.energy_current', 'yang')}</Option>
          <Option on={current === 'yin'} onPick={() => setCurrent('yin')} sub="Receptive">{unit('code.ProfileScreen.energy_current', 'yin')}</Option>
        </div>
      );
      links = <button type="button" className="cfb-link soft" onClick={() => finish({ polarity: 'yang' })}>I am not sure</button>;
      goLabel = 'See the two of you';
      go = () => finish({ polarity: current });
      back = () => setPhase('gender');
      break;
    case 'name':
    default:
      ey = 'Adding to your circle';
      q = 'Who are you adding?';
      help = 'A first name is enough.';
      input = (
        <label className="cfb-field">
          <input type="text" aria-label="Their name" value={nameDraft} maxLength={14} autoComplete="off" autoCapitalize="words" spellCheck={false} enterKeyHint="next"
            placeholder="Their name" onChange={(e) => { setNameDraft(e.target.value); update({ name: e.target.value }); }} />
        </label>
      );
      links = <button type="button" className="cfb-link soft" onClick={() => { setNameDraft(''); update({ name: '' }); setPhase('date'); }}>Go on without a name</button>;
      go = () => { update({ name: cleanName(nameDraft) }); setPhase('date'); };
      back = onExit;
      break;
  }

  if (!user) return null;
  const bg = SCREEN_BG.compat;
  return (
    <div className={`cfb${short ? ' short' : ''}`} data-phase={phase}>
      <PageBg src={bg.src} opacity={bg.opacity} gradient={bg.gradient} size={bg.size} pos={bg.pos} />
      <img key={artSrc} className={`paper-art cfb-art${artSrc === DOOR_ART ? ' door' : ''}`} src={artSrc} alt="" />
      <div className="cfb-in">
        <button type="button" className="cfb-back" onClick={requestCancel}><Icon id="ico-chev-l" size={14} color="currentColor" />Your Circle</button>
        <Seats user={user} other={other} name={name} date={knownDate} hour={knownHour} frac={frac} />
        <form className="cfb-body paper" onSubmit={(e) => { e.preventDefault(); go(); }}>
          <span className="paper-ey">{ey}</span>
          <h1 className="paper-h">{q}</h1>
          {help ? <p className="paper-p">{help}</p> : null}
          <div className="cfb-input">{input}</div>
          {links ? <div className="cfb-links">{links}</div> : null}
        </form>
        <div className="cfb-foot">
          <button type="button" className="cfb-prev" aria-label="Back" onClick={back}><Icon id="ico-chev-l" size={15} color="currentColor" /></button>
          <button type="button" className="cfb-next" onClick={go}><span>{goLabel}</span><i aria-hidden="true"><Icon id="ico-arrow-r" size={15} color="currentColor" /></i></button>
        </div>
      </div>

      {confirming ? (
        <div className="cfb-scrim" onClick={() => setConfirming(false)}>
          <div className="cfb-ask" role="dialog" aria-label="Leave the joining?" onClick={(e) => e.stopPropagation()}>
            <b>Leave the joining?</b>
            <p>Their details will not be saved.</p>
            <div>
              <button type="button" onClick={() => setConfirming(false)}>Stay</button>
              <button type="button" className="dark" onClick={onExit}>Leave</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
