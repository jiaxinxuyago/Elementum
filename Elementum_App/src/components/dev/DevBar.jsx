// ===================================================================
// ELEMENTUM · DevBar (development only)
// Dev-mode sidebar that sits OUTSIDE the phone frame on wide screens.
//
// Two views (tab-switched):
//   Chart  — tier switcher, chart + birthData summary, seed presets,
//            jump-to (the CURRENT journey's screens only), reset
//   Schema   the data variable map (Reading/Database/datamap), page by
//            page: each UI field, its variable, its axis family and count.
//            Built in SchemaTab.jsx on schemaPage.js. The older view that
//            read devVariables.js is retired (dev/obsolete/, 2026-12-04).
//
// Only renders when IS_DEV_TOOLS is on (`vite dev`, or the VITE_DEVTOOLS=1
// build that serves the elementum-dev Worker) and only on viewports wide
// enough to have space beside the 390px phone frame. Never in elementum.life.
// ===================================================================

import React, { useEffect, useState } from 'react';
import { useChart } from '../../store/chartContext.jsx';
import { TIERS, TIER_LABELS, TIER_PRICES } from '../../infra/index.js';
import SchemaTab from './SchemaTab.jsx';
import { DESIGN_BEFORE, DESIGN_KEY, DRAW_ON } from '../../designPass.js';

// Tier → pigment. Matches the pricing card gradients in DES_04 §19.
const TIER_ACCENT = {
  free:    '#8D9C7A', // wood — free is natural, ambient
  seeker:  '#B59A6B', // earth — seeker is grounded, established
  advisor: '#B4755E', // fire — advisor is premium, animated
};

// The CURRENT user journey's screens, grouped for scannability (re-mapped
// 2026-10-21 after THE MERGE, THE DEPTH, Your Almanac, V5 and the re-ruled
// Naming). Source of truth: App.jsx FLOW for hash routes; JourneyStage's
// internal screens arrive through window.__journeyGo (dev-only). The old
// aliases (app-energymap, chart-reveal, the read-* stack, d13preview) were
// retired from the app on 2026-10-22; app-daymaster and app-manual survive
// only as flag-backed fallbacks (MERGE_V1, DEPTH_LIVE) and are not listed.
const SCREEN_GROUPS = [
  { label: 'Onboarding', screens: ['welcome', 'step1', 'step2', 'step3', 'step4', 'step4a', 'step5', 'step6', 'step6a', 'step7', 'step7a', 'loading'] },
  { label: 'Tabs', screens: ['app-today', 'app-guidance', 'app-reading', 'app-compat', 'app-profile'] },
  { label: 'Your Almanac', screens: ['app-day', 'app-month', 'app-year'] },
  { label: 'Guidance', screens: ['app-codex', ...(DRAW_ON ? ['app-draw'] : []), 'app-manual', 'app-selfreport', 'app-consultant'] },
  { label: 'Chart + compat', screens: ['app-pillars', 'chart-resonance', 'compat-friends'] },
];

// The revelation sequence and Your reading's internal screens. Each entry is
// a hash route to land on first, then a __journeyGo call once JourneyStage
// has mounted (polled briefly, like openJourneyElement did).
const journeyGo = (route, name, arg, arg2) => () => {
  if ((window.location.hash.replace(/^#\/?/, '') || '') !== route) window.__goto?.(route);
  const want = route === 'reveal' ? 'reveal' : 'reading';   // the door is tagged with the stage it belongs to
  let tries = 0;
  const t = setInterval(() => {
    if (window.__journeyGo?.route === want || tries++ > 30) {
      clearInterval(t);
      if (window.__journeyGo?.route === want) window.__journeyGo(name, arg, arg2);
    }
  }, 100);
};
const REVEAL_GROUP = {
  label: 'Revelation sequence',
  items: [
    // Already on the reveal: bounce through Your reading so the stage remounts
    // and the ceremony plays from the top again.
    { id: 'reveal', label: 'the Naming', title: 'the Naming, from the top', run: () => {
      if ((window.location.hash.replace(/^#\/?/, '') || '') !== 'reveal') { window.__goto?.('reveal'); return; }
      window.__goto?.('app-reading');
      let tries = 0;   // wait for Your reading's stage to mount (a quicker bounce never commits)
      const t = setInterval(() => { if (window.__journeyGo?.route === 'reading' || tries++ > 30) { clearInterval(t); window.__goto?.('reveal'); } }, 50);
    } },
    ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ id: `story-${n}`, label: `card ${n}`, title: `first reading · card ${n}`, run: journeyGo('reveal', 'story', n - 1) })),
    { id: 'app-reading', label: 'dissolve → Your reading', run: () => window.__goto?.('app-reading') },
  ],
};
const READING_GROUP = {
  label: 'Your reading · journey screens',
  items: [
    { id: 'catalogue', label: 'album', run: journeyGo('app-reading', 'catalogue') },
    { id: 'run', label: 'how am I running?', run: journeyGo('app-reading', 'run') },
    { id: 'domains', label: 'domains', run: journeyGo('app-reading', 'domains') },
    { id: 'chapters', label: 'life chapters', run: journeyGo('app-reading', 'chapters') },
    { id: 'stars', label: 'stars', run: journeyGo('app-reading', 'stars') },
    { id: 'blueprint', label: 'blueprint', run: journeyGo('app-reading', 'blueprint') },
  ],
};
const DOMAIN_WORDS = ['Wealth', 'Family', 'Career', 'Social', 'Health', 'Love', 'Mind', 'Growth'];
const ENERGY_ROWS = [
  { key: 'sheet', label: 'sheet', title: 'the energy sheet, on the album' },
  { key: 'element', label: 'page', title: 'the energy page' },
  { key: 'fn', label: 'function', title: 'the function reading' },
  { key: 'mech', label: 'mechanism', title: 'the mechanism reading' },
];
const energyGo = (key, el) => (key === 'sheet' ? journeyGo('app-reading', 'sheet', el)
  : key === 'element' ? journeyGo('app-reading', 'element', el)
  : journeyGo('app-reading', 'elsec', el, key));

// Per-element energy reading pages (the element screen is JourneyStage
// internal state, not a hash route).
const ENERGY_ELS = [
  { el: 'metal', hz: '金' }, { el: 'earth', hz: '土' }, { el: 'wood', hz: '木' },
  { el: 'water', hz: '水' }, { el: 'fire', hz: '火' },
];

// 10 day-master stems in canonical 甲乙丙丁戊己庚辛壬癸 order.
// Each maps to a __seedData preset that produces that day-master.
const STEM_CYCLE = [
  { key: 'jia',  hanzi: '甲', label: 'Oak'   },
  { key: 'yi',   hanzi: '乙', label: 'Vine'  },
  { key: 'bing', hanzi: '丙', label: 'Sun'   },
  { key: 'ding', hanzi: '丁', label: 'Candle' },
  { key: 'wu',   hanzi: '戊', label: 'Mountain' },
  { key: 'ji',   hanzi: '己', label: 'Field' },
  { key: 'geng', hanzi: '庚', label: 'Blade' },
  { key: 'xin',  hanzi: '辛', label: 'Jewel' },
  { key: 'ren',  hanzi: '壬', label: 'Ocean' },
  { key: 'gui',  hanzi: '癸', label: 'Rain'  },
];

const DEVICES = [
  { key: 'off', label: 'Desktop frame', top: null, bottom: null },
  { key: 'iphone15', label: 'iPhone 15 · island', top: 59, bottom: 34 },
  { key: 'iphone8', label: 'iPhone SE · no notch', top: 20, bottom: 0 },
  { key: 'android', label: 'Android · gesture bar', top: 24, bottom: 16 },
];
function DeviceShellToggle() {
  const [dev, setDev] = useState(() => { try { return localStorage.getItem('elm.dev.device') || 'off'; } catch { return 'off'; } });
  useEffect(() => {
    const d = DEVICES.find((x) => x.key === dev) || DEVICES[0];
    const root = document.documentElement;
    if (d.top === null) { root.classList.remove('el-device'); root.style.removeProperty('--sai-top'); root.style.removeProperty('--sai-bottom'); }
    else { root.classList.add('el-device'); root.style.setProperty('--sai-top', `${d.top}px`); root.style.setProperty('--sai-bottom', `${d.bottom}px`); }
    try { localStorage.setItem('elm.dev.device', dev); } catch { /* storage off */ }
  }, [dev]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {DEVICES.map((d) => (
        <button key={d.key} type="button" onClick={() => setDev(d.key)} aria-pressed={dev === d.key}
          style={{ textAlign: 'left', padding: '7px 10px', borderRadius: 6, border: `1px solid ${dev === d.key ? '#8b7355' : '#3a342d'}`, background: dev === d.key ? 'rgba(139,115,85,0.22)' : '#2a2621', color: dev === d.key ? '#e0d6c3' : '#9d968a', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12 }}>
          {d.label}{d.top !== null ? <span style={{ float: 'right', fontSize: 10, color: '#8b8172' }}>{d.top} · {d.bottom}</span> : null}
        </button>
      ))}
    </div>
  );
}

// THE DESIGN PASS, NEW OR BEFORE (owner 2026-11-30): flips every design-pass change off or on and
// reloads, so the same screen can be compared. The switches are read once, in src/designPass.js.
function DesignPassToggle() {
  const pick = (v) => { try { if (v === 'before') localStorage.setItem(DESIGN_KEY, 'before'); else localStorage.removeItem(DESIGN_KEY); } catch { /* storage off */ } window.location.reload(); };
  const opts = [['new', 'New design', 'the design pass, as built'], ['before', 'Before the pass', 'layout and art as on 29 Nov']];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {opts.map(([k, label, note]) => { const on = (k === 'before') === DESIGN_BEFORE; return (
        <button key={k} type="button" onClick={() => pick(k)} aria-pressed={on}
          style={{ textAlign: 'left', padding: '7px 10px', borderRadius: 6, border: `1px solid ${on ? '#8b7355' : '#3a342d'}`, background: on ? 'rgba(139,115,85,0.22)' : '#2a2621', color: on ? '#e0d5c1' : '#b8ad9a', cursor: 'pointer', fontSize: 12 }}>
          {label}<span style={{ float: 'right', fontSize: 10, color: '#8b8172' }}>{note}</span>
        </button>
      ); })}
    </div>
  );
}

export default function DevBar() {
  const { birthData, chart, tier, setTier, resetFlow } = useChart();
  const [hash, setHash] = useState(
    typeof window !== 'undefined' ? window.location.hash : ''
  );
  const [view, setView] = useState('chart');   // 'chart' | 'schema'

  // Track the current screen via hashchange so the "now on" indicator updates.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // [ / ] keyboard shortcuts cycle prev/next day-master stem. Ignored
  // when an input/textarea/contenteditable is focused so we don't hijack
  // typing in onboarding form fields.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ']') { e.preventDefault(); window.__cycleStem?.('next'); }
      else if (e.key === '[') { e.preventDefault(); window.__cycleStem?.('prev'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const currentScreen = (hash.replace(/^#\/?/, '') || 'welcome').toLowerCase();
  // JourneyStage's internal screen (album / run / element / …) for the active marks.
  const [jScreen, setJScreen] = useState(typeof window !== 'undefined' ? window.__journeyScreen : undefined);
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const f = (e) => setJScreen(e.detail);
    window.addEventListener('journey-screen', f);
    return () => window.removeEventListener('journey-screen', f);
  }, []);
  const jActive = (id) => currentScreen === 'app-reading' && jScreen === id;

  const goto = (name) => () => {
    window.__goto?.(name);
  };

  const seed = (preset) => () => {
    window.__seedData?.(preset);
  };

  const regenerate = () => {
    resetFlow();
    window.__goto?.('welcome');
  };

  return (
    <div
      data-devbar="panel"
      style={{
        // The Schema tab reads long rows: it takes up to 390px where the window has the room.
        width: view === 'schema' ? 'clamp(340px, calc(100vw - 494px), 390px)' : 340,
        boxSizing: view === 'schema' ? 'border-box' : undefined,
        flexShrink: 0,
        background: '#22201c',
        color: '#d8d2c2',
        border: '1px solid #3a342d',
        borderRadius: 14,
        padding: 14,
        fontFamily: "'EB Garamond', serif",
        fontSize: 13,
        lineHeight: 1.55,
        // Sit parallel to the phone frame — vertical centering inherited
        // from the Shell's alignItems: 'center'. Cap height so long content
        // scrolls inside the panel instead of pushing layout.
        maxHeight: 'calc(100vh - 40px)',
        overflowY: 'auto',
      }}
    >
      {/* ── Header + view toggle ──────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ color: '#8a8378', fontSize: 10, letterSpacing: 2.2, textTransform: 'uppercase' }}>
          DEV ONLY · not shipped
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <TabBtn active={view === 'chart'}  onClick={() => setView('chart')}>Chart</TabBtn>
          <TabBtn active={view === 'schema'} onClick={() => setView('schema')}>Schema</TabBtn>
        </div>
      </div>

      {view === 'chart' ? (
        <ChartView
          jActive={jActive}
          birthData={birthData}
          chart={chart}
          tier={tier}
          setTier={setTier}
          currentScreen={currentScreen}
          goto={goto}
          seed={seed}
          regenerate={regenerate}
        />
      ) : (
        <SchemaTab />
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// CHART VIEW  (original DevBar content)
// ═══════════════════════════════════════════════════════════════════

function ChartView({ birthData, chart, tier, setTier, currentScreen, goto, seed, regenerate, jActive }) {
  return (
    <>
      <DevSection label="Pricing Tier">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {TIERS.map((t) => {
            const active = tier === t;
            return (
              <button
                key={t}
                onClick={() => setTier(t)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: `1px solid ${active ? TIER_ACCENT[t] : '#3a342d'}`,
                  background: active ? `${TIER_ACCENT[t]}22` : '#2a2621',
                  color: active ? TIER_ACCENT[t] : '#bfb7a8',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                  fontSize: 13,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 160ms ease',
                }}
              >
                <span style={{ fontWeight: 500 }}>{TIER_LABELS[t]}</span>
                <span style={{ fontSize: 11, opacity: 0.75 }}>{TIER_PRICES[t]}</span>
              </button>
            );
          })}
        </div>
      </DevSection>

      <DevSection label="Birth Chart">
        {chart ? (
          <div style={{ fontSize: 12, color: '#c7bfb0' }}>
            <Row k="Archetype" v={chart.dayMaster?.stem ? `${chart.dayMaster.stem} · ${chart.dayMaster.element}` : '—'} />
            <Row k="Band" v={chart.dayMaster?.strength || '—'} />
            <Row k="Pattern" v={chart.tgPattern || '—'} />
            <Row k="Archetype Key" v={chart.archetypeKey || '—'} mono />
            <Row k="Catalyst" v={chart.catalyst || '—'} />
            <Row k="Missing" v={(chart.missingElements || []).join(', ') || 'none'} />
          </div>
        ) : (
          <div style={{ color: '#8a8378', fontSize: 12 }}>
            no chart generated yet
          </div>
        )}
      </DevSection>

      <DevSection label="Birth Data">
        <div style={{ fontSize: 12, color: '#c7bfb0' }}>
          <Row k="Date" v={birthData.year ? `${birthData.year}-${String(birthData.month).padStart(2, '0')}-${String(birthData.day).padStart(2, '0')}` : '—'} />
          <Row k="Hour" v={birthData.hourUnknown ? 'unknown' : birthData.hour != null ? `${String(birthData.hour).padStart(2, '0')}:00` : birthData.hourWindow || '—'} />
          <Row k="Location" v={
            birthData.location && typeof birthData.location === 'object'
              ? `${birthData.location.name} · ${Number(birthData.location.longitude).toFixed(2)}°`
              : birthData.location || '—'
          } />
          <Row k="Gender" v={birthData.gender || '—'} />
          {birthData.polarity && <Row k="Polarity" v={birthData.polarity} />}
        </div>
      </DevSection>

      <DevSection label="Design pass">
        <DesignPassToggle />
      </DevSection>

      <DevSection label="Device shell">
        {/* The installed-app layout inside the desktop frame (2026-10-22, the store
            build prep): the mock status bars hide, the frame pads by an iPhone's
            insets, a dynamic island and a home indicator draw on the frame. */}
        <DeviceShellToggle />
      </DevSection>

      <DevSection label="Exemplar chart">
        {/* The golden reference chart (REA_03 Appendix A) through the real
            loading→reveal ceremony — full location object, so the cast
            line carries its timezone. */}
        <button
          onClick={() => window.__seedExemplar?.()}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 8,
            border: '1px solid #8b7355',
            background: 'rgba(139,115,85,0.18)',
            color: '#e8dec8',
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontSize: 13,
            textAlign: 'left',
            lineHeight: 1.4,
          }}
        >
          庚 The Blade · 1995-04-29 · 18:00 CST
          <div style={{ fontSize: 10, color: '#bfb7a8', letterSpacing: 0.4 }}>
            Beijing · replay loading → reveal
          </div>
        </button>
      </DevSection>

      <DevSection label={`Day-master cycle  ·  ${chart?.dayMaster?.stem || '—'}`}>
        {/* 10-stem grid — clicking seeds that stem in place.
            Keyboard shortcuts: [ ] cycles prev/next stem (see useEffect). */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, marginBottom: 6 }}>
          {STEM_CYCLE.map((s) => {
            const active = chart?.dayMaster?.stem === s.hanzi;
            return (
              <button
                key={s.key}
                onClick={seed(s.key)}
                title={`${s.hanzi} ${s.label}`}
                style={{
                  padding: '6px 2px',
                  borderRadius: 6,
                  border: `1px solid ${active ? '#8b7355' : '#3a342d'}`,
                  background: active ? 'rgba(139,115,85,0.28)' : '#2a2621',
                  color: active ? '#e8dec8' : '#bfb7a8',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 13,
                  lineHeight: 1.2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <span style={{ fontSize: 16 }}>{s.hanzi}</span>
                <span style={{ fontSize: 9, opacity: 0.75, letterSpacing: 0.2 }}>{s.label}</span>
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={() => window.__cycleStem?.('prev')} style={miniBtn}>← prev</button>
          <button onClick={() => window.__cycleStem?.('next')} style={miniBtn}>next →</button>
          <span style={{ flex: 1, alignSelf: 'center', textAlign: 'right', fontSize: 10, color: '#7d766b', letterSpacing: 0.3 }}>
            [&nbsp;] keys
          </span>
        </div>
      </DevSection>

      <DevSection label="Jump to Screen">
        {SCREEN_GROUPS.map((g) => (
          <div key={g.label} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 9, letterSpacing: 1.4, textTransform: 'uppercase', color: '#6c655a', marginBottom: 4 }}>
              {g.label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {g.screens.map((s) => {
                const active = currentScreen === s;
                return (
                  <button
                    key={s}
                    onClick={goto(s)}
                    style={{
                      padding: '4px 8px',
                      borderRadius: 4,
                      border: `1px solid ${active ? '#8b7355' : '#3a342d'}`,
                      background: active ? 'rgba(139,115,85,0.22)' : '#2a2621',
                      color: active ? '#e0d6c3' : '#9d968a',
                      cursor: 'pointer',
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontSize: 10,
                      letterSpacing: 0.2,
                    }}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        {[REVEAL_GROUP, READING_GROUP].map((g) => (
          <div key={g.label} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 9, letterSpacing: 1.4, textTransform: 'uppercase', color: '#6c655a', marginBottom: 4 }}>{g.label}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {g.items.map((it) => {
                const active = it.id === 'reveal' ? currentScreen === 'reveal' : it.id === 'app-reading' ? false : jActive(it.id);
                return (
                  <button key={it.id} onClick={it.run} title={it.title || it.label} style={{ ...elBtn, border: `1px solid ${active ? '#8b7355' : '#3a342d'}`, background: active ? 'rgba(139,115,85,0.22)' : '#2a2621', color: active ? '#e0d6c3' : '#9d968a' }}>
                    {it.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 9, letterSpacing: 1.4, textTransform: 'uppercase', color: '#6c655a', marginBottom: 4 }}>
            Energies · sheet / page / function / mechanism
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'auto repeat(5, 1fr)', gap: 3, alignItems: 'center' }}>
            <span />
            {ENERGY_ELS.map(({ el, hz }) => <span key={el} style={{ fontSize: 10, color: '#9d968a', textAlign: 'center' }}>{hz} {el}</span>)}
            {ENERGY_ROWS.map((row) => (
              <React.Fragment key={row.key}>
                <span style={{ fontSize: 10, color: '#6c655a', paddingRight: 4 }}>{row.label}</span>
                {ENERGY_ELS.map(({ el }) => (
                  <button key={el} onClick={energyGo(row.key, el)} title={`${el} · ${row.title}`} style={{ ...elBtn, padding: '4px 0', textAlign: 'center' }}>·</button>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 9, letterSpacing: 1.4, textTransform: 'uppercase', color: '#6c655a', marginBottom: 4 }}>Domains · a domain page</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {DOMAIN_WORDS.map((w) => (
              <button key={w} onClick={journeyGo('app-reading', 'domain', w)} title={`the ${w} domain page`} style={elBtn}>{w}</button>
            ))}
          </div>
        </div>
      </DevSection>

      <DevSection label="Actions">
        <button
          onClick={regenerate}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: 8,
            border: '1px solid #8b7355',
            background: '#6b5339',
            color: '#f1e9d6',
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: 0.3,
          }}
        >
          ↻ Reset &amp; regenerate
        </button>
      </DevSection>
    </>
  );
}

// ── helpers ───────────────────────────────────────────────────

function DevSection({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          fontSize: 10,
          letterSpacing: 2.4,
          textTransform: 'uppercase',
          color: '#7d766b',
          marginBottom: 6,
          fontWeight: 600,
        }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}

function Row({ k, v, mono = false }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 8,
        padding: '2px 0',
      }}
    >
      <span style={{ color: '#7d766b', flexShrink: 0 }}>{k}</span>
      <span
        style={{
          textAlign: 'right',
          fontFamily: mono ? 'ui-monospace, SFMono-Regular, Menlo, monospace' : 'inherit',
          fontSize: mono ? 11 : 12,
          wordBreak: 'break-all',
        }}
      >
        {v}
      </span>
    </div>
  );
}

function TabBtn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '3px 10px',
        borderRadius: 4,
        border: `1px solid ${active ? '#8b7355' : '#3a342d'}`,
        background: active ? 'rgba(139,115,85,0.22)' : '#2a2621',
        color: active ? '#e0d6c3' : '#9d968a',
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: 11,
        letterSpacing: 0.4,
      }}
    >
      {children}
    </button>
  );
}

const elBtn = {
  padding: '4px 8px',
  borderRadius: 4,
  border: '1px solid #3a342d',
  background: '#2a2621',
  color: '#9d968a',
  cursor: 'pointer',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 10,
  letterSpacing: 0.2,
};

const miniBtn = {
  flex: 1,
  padding: '6px 8px',
  borderRadius: 6,
  border: '1px solid #3a342d',
  background: '#2a2621',
  color: '#c7bfb0',
  cursor: 'pointer',
  fontFamily: "'EB Garamond', serif",
  fontSize: 12,
};
