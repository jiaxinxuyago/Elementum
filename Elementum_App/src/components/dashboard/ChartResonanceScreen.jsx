// ===================================================================
// ELEMENTUM · ChartResonanceScreen  (DES_04 §11/§22 — hour discovery)
// ===================================================================
// A short portrait-matching exercise that narrows the likely 时辰 from
// 12 → a top candidate by tag-resonance, then applies it to the chart
// (recompute to 4 pillars) with a confidence indicator:
//   High → exact hour, no mark · Moderate/Approximate → hour stem ~
//   + "Based on chart resonance" note in Profile.
// Entry: Profile "Discover your birth hour →" (unknown-hour charts).
// ===================================================================

import { useState } from 'react'; import { unit } from '../../content/readingContentLoader.js'; import { fillParts } from '../shared/fillParts.js';
import {
  useChart, resolveLongitudeForCalc, resolveUtcOffsetForCalc, resolveLocationName, resolveGenderForCalc,
} from '../../store/chartContext.jsx';
import { calculateBaziChart } from '../../engine/index.js';
import { Icon } from '../shared/icons';
import { ink, inkSoft, inkLight, bronzeDark, silk, paperHair, cardstockBg } from '../../styles/tokens';
import { DP2 } from '../../designPass.js';   // F7 (owner Q9, 2026-12-04: "Sign and clock, no animal"): on the design pass no animal names the reader's hour, and the clock title draws lining figures (the face's own 1 reads as a letter). elementum.life keeps the animal
const H = (br, form) => unit('code.ChartResonanceScreen.HOURS', br, form);   // 12 时辰: the branch (a key, Q35) · its sign, animal and clock window, read from the content file (B26 G4) · representative hour · tags
const HOURS = [
  { br: '子', sign: H('子', 'sign'), animal: H('子', 'animal'), win: H('子', 'window'), h: 0, tags: ['night', 'still', 'inward'] },
  { br: '丑', sign: H('丑', 'sign'), animal: H('丑', 'animal'), win: H('丑', 'window'), h: 2, tags: ['night', 'patient', 'enduring'] },
  { br: '寅', sign: H('寅', 'sign'), animal: H('寅', 'animal'), win: H('寅', 'window'), h: 4, tags: ['predawn', 'bold', 'pioneering'] },
  { br: '卯', sign: H('卯', 'sign'), animal: H('卯', 'animal'), win: H('卯', 'window'), h: 6, tags: ['dawn', 'gentle', 'fresh'] },
  { br: '辰', sign: H('辰', 'sign'), animal: H('辰', 'animal'), win: H('辰', 'window'), h: 8, tags: ['morning', 'ambitious', 'expansive'] },
  { br: '巳', sign: H('巳', 'sign'), animal: H('巳', 'animal'), win: H('巳', 'window'), h: 10, tags: ['morning', 'perceptive', 'strategic'] },
  { br: '午', sign: H('午', 'sign'), animal: H('午', 'animal'), win: H('午', 'window'), h: 12, tags: ['midday', 'radiant', 'outward'] },
  { br: '未', sign: H('未', 'sign'), animal: H('未', 'animal'), win: H('未', 'window'), h: 14, tags: ['afternoon', 'warm', 'accommodating'] },
  { br: '申', sign: H('申', 'sign'), animal: H('申', 'animal'), win: H('申', 'window'), h: 16, tags: ['afternoon', 'clever', 'inventive'] },
  { br: '酉', sign: H('酉', 'sign'), animal: H('酉', 'animal'), win: H('酉', 'window'), h: 18, tags: ['dusk', 'precise', 'exacting'] },
  { br: '戌', sign: H('戌', 'sign'), animal: H('戌', 'animal'), win: H('戌', 'window'), h: 20, tags: ['evening', 'loyal', 'guarded'] },
  { br: '亥', sign: H('亥', 'sign'), animal: H('亥', 'animal'), win: H('亥', 'window'), h: 22, tags: ['evening', 'generous', 'easeful'] },
];

const R = (n, form) => unit('code.ChartResonanceScreen.ROUNDS', 'one', `${n}.${form}`);   // 3 rounds of resonance prompts, the words read from the content file (B26 G4). Each option carries tags that score HOURS
const ROUNDS = [
  { q: R(1, 'question'), opts: [
    { t: R(1, 'answers.1'), tags: ['night', 'predawn', 'still'] },
    { t: R(1, 'answers.2'), tags: ['dawn', 'morning', 'fresh'] },
    { t: R(1, 'answers.3'), tags: ['midday', 'radiant', 'outward'] },
    { t: R(1, 'answers.4'), tags: ['dusk', 'evening', 'still'] },
  ] },
  { q: R(2, 'question'), opts: [
    { t: R(2, 'answers.1'), tags: ['perceptive', 'strategic', 'guarded'] },
    { t: R(2, 'answers.2'), tags: ['bold', 'pioneering', 'ambitious', 'radiant'] },
    { t: R(2, 'answers.3'), tags: ['gentle', 'warm', 'accommodating', 'easeful'] },
    { t: R(2, 'answers.4'), tags: ['clever', 'inventive', 'precise', 'exacting'] },
  ] },
  { q: R(3, 'question'), opts: [
    { t: R(3, 'answers.1'), tags: ['patient', 'enduring', 'loyal'] },
    { t: R(3, 'answers.2'), tags: ['pioneering', 'ambitious', 'expansive'] },
    { t: R(3, 'answers.3'), tags: ['warm', 'generous', 'easeful'] },
    { t: R(3, 'answers.4'), tags: ['precise', 'exacting', 'strategic', 'perceptive'] },
  ] },
];
const intro = (form) => unit('code.ChartResonanceScreen.intro', 'one', form); const said = (form) => unit('code.ChartResonanceScreen.result_templates', 'one', form);
function resolve(picks) {
  const chosen = picks.flatMap((i, r) => ROUNDS[r].opts[i]?.tags || []);
  const scored = HOURS.map((hr) => ({ hr, score: hr.tags.filter((t) => chosen.includes(t)).length }));
  scored.sort((a, b) => b.score - a.score);
  const margin = scored[0].score - (scored[1]?.score ?? 0);
  const confidence = margin >= 2 ? 'high' : margin === 1 ? 'moderate' : 'approximate';
  return { top: scored[0].hr, runners: scored.slice(0, 3).map((s) => s.hr), confidence };
}

export default function ChartResonanceScreen({ onBack, onDone }) {
  const { birthData, updateBirthData, setChart } = useChart();
  const [phase, setPhase] = useState('intro'); // intro | rounds | result
  const [round, setRound] = useState(0);
  const [picks, setPicks] = useState([]);
  const [result, setResult] = useState(null);

  const pick = (i) => {
    const next = [...picks, i];
    setPicks(next);
    if (round + 1 < ROUNDS.length) { setRound(round + 1); }
    else { setResult(resolve(next)); setPhase('result'); }
  };

  const apply = () => {
    const top = result.top;
    const clean = { ...birthData, hour: top.h, hourUnknown: false, hourWindow: null, hourResonance: result.confidence };
    updateBirthData({ hour: top.h, hourUnknown: false, hourWindow: null, hourResonance: result.confidence });
    try {
      const chart = calculateBaziChart({
        year: clean.year, month: clean.month, day: clean.day, hour: top.h,
        gender: resolveGenderForCalc(clean), longitude: resolveLongitudeForCalc(clean), utcOffsetMinutes: resolveUtcOffsetForCalc(clean), location: resolveLocationName(clean),
      });
      setChart(chart);
    } catch { /* ErrorBoundary covers */ }
    onDone?.();
  };

  // ── intro ──
  if (phase === 'intro') {
    return (
      <Shell onBack={onBack}>
        <Eyebrow>{intro('eyebrow')}</Eyebrow>
        <Title>{intro('title')}</Title>
        <p style={pStyle}>
          {intro('body')}
          {/* one text node, as JSX made it of the four typed lines it held here before (B26 G4):
              the paragraph is TEMPLATED/tpl_hour_finder.json intro.body, read from the content file
          */}
        </p>
        <button type="button" onClick={() => setPhase('rounds')} style={cta}>{intro('begin')}</button>
      </Shell>
    );
  }

  // ── rounds ──
  if (phase === 'rounds') {
    const r = ROUNDS[round];
    return (
      <Shell k={`r${round}`} onBack={() => round === 0 ? setPhase('intro') : (setRound(round - 1), setPicks(picks.slice(0, -1)))}>
        <div style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 11, color: inkLight, letterSpacing: 1, marginBottom: 14 }}>
          {fillParts(intro('count'), { n: round + 1, N: ROUNDS.length })}
        </div>
        <Title>{r.q}</Title>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {r.opts.map((o, i) => (
            <button key={i} type="button" onClick={() => pick(i)} style={{
              appearance: 'none', cursor: 'pointer', textAlign: 'left', width: '100%',
              background: cardstockBg, border: `1px solid ${paperHair}`, borderRadius: 14, padding: '16px 18px',
              fontFamily: "'EB Garamond', Georgia, serif", fontSize: 15.5, lineHeight: 1.4, color: ink,
            }}>{o.t}</button>
          ))}
        </div>
      </Shell>
    );
  }

  // ── result ──
  const top = result.top;
  const confNote = unit(
    'code.ChartResonanceScreen.confNote',
    'one',
    result.confidence,   // high, moderate or approximate
  );

  return (
    <Shell k="result" onBack={onBack}>
      <Eyebrow>{said('eyebrow')}</Eyebrow>
      <div style={{ textAlign: 'center', margin: '8px 0 16px' }}>
        <div style={{ fontFamily: "'Noto Serif SC', serif", fontSize: 56, color: bronzeDark, lineHeight: 1 }}>{top.sign}</div>
        <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 26, color: ink, marginTop: 6, ...(DP2 ? { fontVariantNumeric: 'lining-nums' } : null) }}>
          {DP2 ? top.win : <>{fillParts(said('hour_title'), { animal: top.animal })}</>}
        </div>
        {DP2 ? null : <div style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 13, color: inkLight, marginTop: 2 }}>{top.win}</div>}
      </div>
      <section style={{ background: cardstockBg, border: `1px solid ${paperHair}`, borderRadius: 16, padding: '16px 18px', marginBottom: 12 }}>
        <p style={{ ...pStyle, margin: 0 }}>{confNote}</p>
      </section>
      {/* runner-up candidates */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 18 }}>
        {result.runners.slice(1).map((h) => (
          <span key={h.br} style={{
            fontFamily: "'EB Garamond', Georgia, serif", fontSize: 11.5, color: inkLight,
            border: `1px solid ${paperHair}`, borderRadius: 999, padding: '4px 10px',
          }}>{fillParts(said('runner'), { branch: h.sign, hour: DP2 ? h.win : h.animal })}</span>
        ))}
      </div>
      <button type="button" onClick={apply} style={cta}>
        {fillParts(said('add'), { mark: result.confidence !== 'high' ? '(~)' : '' })}
      </button>
    </Shell>
  );
}

// ── layout pieces ──
function Shell({ onBack, children, k = 'intro' }) {
  return (
    <div style={{ minHeight: '100%', background: silk, padding: '54px 18px 28px', display: 'flex', flexDirection: 'column' }}>
      <button type="button" onClick={onBack} style={{
        appearance: 'none', background: 'transparent', border: 'none', color: inkLight, cursor: 'pointer',
        padding: 0, marginBottom: 18, display: 'inline-flex', alignItems: 'center', gap: 6,
        fontFamily: "'EB Garamond', Georgia, serif", fontSize: 13,
      }}><Icon id="ico-chev-l" size={15} color={inkLight} /> Back</button>
      {/* each step settles in (motion pass 2026-12-02) */}
      <div key={k} className="mo-in" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>{children}</div>
    </div>
  );
}
const Eyebrow = ({ children }) => <div style={{ fontFamily: "'EB Garamond', Georgia, serif", fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase', color: bronzeDark, fontWeight: 500, marginBottom: 6, textAlign: 'center' }}>{children}</div>;
const Title = ({ children }) => <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 28, fontWeight: 400, lineHeight: 1.2, color: ink, margin: 0, textAlign: 'center' }}>{children}</h1>;
const pStyle = { fontFamily: "'EB Garamond', Georgia, serif", fontSize: 15, lineHeight: 1.7, color: inkSoft, margin: '16px 0 22px', textAlign: 'center' };
const cta = { appearance: 'none', cursor: 'pointer', border: 'none', borderRadius: 12, background: bronzeDark, color: silk, padding: '14px 24px', width: '100%', marginTop: 'auto', fontFamily: "'EB Garamond', Georgia, serif", fontSize: 15, fontWeight: 500, letterSpacing: 0.4 };
