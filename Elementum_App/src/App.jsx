import React, { useState, useEffect, useLayoutEffect, useRef, useTransition, Suspense, lazy } from 'react';
import { viewTurnAsync, picturesReady } from './components/shared/viewTurn.js';
import {
  ChartProvider,
  useChart,
  resolveHourForCalc, resolveHourUnknownForCalc,
  resolveGenderForCalc,
  resolveLongitudeForCalc, resolveUtcOffsetForCalc,
  resolveLocationName,
} from './store/chartContext.jsx';
import { AuthProvider, useAuth } from './store/authContext.jsx';
import { calculateBaziChart, computeCompatibility, compatMetrics } from './engine/index.js';
import { DP2, DRAW_ON } from './designPass.js';
import { GUIDE } from './components/guidance/guideName.js';
const GUIDE_SECTIONS = ['domains', 'chapters', 'stars', 'blueprint'];
import WelcomeScreen from './components/onboarding/WelcomeScreen.jsx';
import {
  Step1_Year,
  Step2_Month,
  Step3_Day,
  Step4_Hour,
  Step4A_HourWindow,
  Step5_Location,
  Step6_Polarity,
  Step6A_EnergyCurrent,
  Step7_Notify,
  Step7A_NotifyTime,
} from './components/onboarding/OnboardingSteps.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
// Eager — cross-cutting providers + the dashboard shell (layout/nav wrapper).
import DashboardShell from './components/dashboard/DashboardShell.jsx';
import { UpgradeModalProvider, UpgradeModalHost, useUpgrade } from './components/dashboard/UpgradeModal.jsx';
import DayMasterChangeNote from './components/DayMasterChangeNote.jsx';
import { PURCHASE_INTENT_KEY } from './components/dashboard/AuthModal.jsx';
import PasswordRecoveryModal from './components/dashboard/PasswordRecoveryModal.jsx';
// Eager — the persistent dashboard chrome: the static D13 tab bar + the
// shared SVG sprite that supplies every D13 glyph (tabs, element marks, …).
import ReadingTabBar from './components/reading/ReadingTabBar.jsx';
import ReadingSprite from './components/reading/ReadingSprite.jsx';

// ── The app core (one chunk, warmed early; PERF-1, owner 2026-12-04) ────────
// The reveal and the nav-bar destinations pull in the reading content, about
// 1.3 MB. They were in the main bundle, so Welcome waited on all of it. Now
// they are one chunk (components/appCore.js) that loads beside the first paint:
// prefetchScreens() asks for it on idle, and Loading waits for it before the
// reveal, so the hand-off to the catalogue and every tab tap still swap with no
// Suspense fallback (the "white blink"). Once loaded, a lazy component renders
// in the same pass as an eager one. Navigation runs in a transition (setScreen),
// so a tap made before the chunk lands keeps the current screen until it does.
// Only a cold open straight onto an app route shows the fallback.
const loadAppCore = () => import('./components/appCore.js');
const core = (name) => lazy(() => loadAppCore().then((m) => ({ default: m[name] })));
const JourneyStage = core('JourneyStage');
const TodayScreen = core('TodayScreen');
const GuidanceScreen = core('GuidanceScreen');
const CompatScreen = core('CompatScreen');
const ProfileScreen = core('ProfileScreen');

// ── Code-split (Group E) ────────────────────────────────────────────────────
// Secondary / heavier screens still load on demand, but are warmed by
// prefetchScreens() on idle so they're cached before the user reaches them.
const CodexScreen = lazy(() => import('./components/dashboard/CodexScreen.jsx'));
const ChartResonanceScreen = lazy(() => import('./components/dashboard/ChartResonanceScreen.jsx'));
const ElementalDrawScreen = lazy(() => import('./components/dashboard/ElementalDrawScreen.jsx'));
const EnergyManualScreen = lazy(() => import('./components/dashboard/EnergyManualScreen.jsx'));
const SelfReportScreen = lazy(() => import('./components/dashboard/SelfReportScreen.jsx'));
const AIConsultantScreen = lazy(() => import('./components/dashboard/AIConsultantScreen.jsx'));
const DayPage = lazy(() => import('./components/dashboard/DayPage.jsx'));
const MonthPage = lazy(() => import('./components/dashboard/MonthPage.jsx'));
const YearPage = lazy(() => import('./components/dashboard/YearPage.jsx'));
// B23 (owner 2026-12-05): a build without the dev tools (elementum.life) holds no dev bar code.
// DEVTOOLS_BUILD is the build-time half of IS_DEV_TOOLS (devtools.js), written here so the bundler drops the import.
const DEVTOOLS_BUILD = import.meta.env.DEV || import.meta.env.VITE_DEVTOOLS === '1';
const DevBar = DEVTOOLS_BUILD ? lazy(() => import('./components/dev/DevBar.jsx')) : null;
import { IS_DEV_TOOLS } from './devtools.js';
import { MERGE_V1 } from './components/journey/mergeFlag.js';
import { DEPTH_LIVE, V5_LIVE } from './liveFlags.js';
import { hasSeenReading } from './components/journey/v5State.js';
const ReadingDayMasterScreen = lazy(() => import('./components/reading/ReadingDayMasterScreen.jsx'));
const ReadingPillarChartScreen = lazy(() => import('./components/reading/ReadingPillarChartScreen.jsx'));
const CompatFriendFlow = lazy(() => import('./components/dashboard/CompatFriendFlow.jsx'));

// Warm every on-demand screen chunk during idle time so navigation never
// shows the Suspense fallback (the "white blink"). These are the SAME import
// paths as the lazy() calls above, so Vite/the browser serve the identical
// cached chunk — by the time the user taps a tab or the reveal hands off to
// the catalogue, the code is already in memory and the swap is instant.
// Runs once; the dev-only DevBar is intentionally
// excluded. First paint is unaffected — this only fires when the main thread
// is idle.
let _prefetchedScreens = false;
let _prefetchingScreens = false;
function prefetchScreens() {
  if (_prefetchedScreens || typeof window === 'undefined') return;
  _prefetchedScreens = true;
  const run = () => {
    // allSettled, so the flag stays up until the last chunk has answered
    _prefetchingScreens = true;
    Promise.allSettled([
      loadAppCore(), // first: the reveal and the tabs wait on it
      import('./components/dashboard/CodexScreen.jsx'),
      import('./components/dashboard/ChartResonanceScreen.jsx'),
      import('./components/dashboard/ElementalDrawScreen.jsx'),
      import('./components/dashboard/EnergyManualScreen.jsx'),
      import('./components/dashboard/SelfReportScreen.jsx'),
      import('./components/dashboard/AIConsultantScreen.jsx'),
      import('./components/dashboard/DayPage.jsx'),
      import('./components/dashboard/MonthPage.jsx'),
      import('./components/dashboard/YearPage.jsx'),
      import('./components/reading/ReadingDayMasterScreen.jsx'),
      import('./components/reading/ReadingPillarChartScreen.jsx'),
      import('./components/dashboard/CompatFriendFlow.jsx'),
    ]).then(() => { _prefetchingScreens = false; });
  };
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2000 });
  else setTimeout(run, 600);
}

// Warm the screen background PNGs so a page's painted ground is already
// decoded the first time the screen mounts — otherwise iOS Safari shows the
// near-white base color for a beat while the PNG fetches (the "white flash").
// These are the finished plate/ground images referenced by the dashboard
// shells (PageBg → /backgrounds/<name>), the D13 surfaces, and onboarding.
// Started promptly (not deep-idle) since they're visual-critical, but after
// first paint so they never delay the welcome screen.
let _prefetchedBg = false;
function prefetchBackgrounds() {
  if (_prefetchedBg || typeof window === 'undefined') return;
  _prefetchedBg = true;
  const urls = [
    // The journey's paintings, files since PERF-1 (they were embedded in journey.css)
    '/concept-arts/journey/plate-rice.jpg',
    '/concept-arts/journey/seal.png',
    '/concept-arts/journey/fire.jpg',
    '/concept-arts/journey/water.jpg',
    '/concept-arts/journey/wood.jpg',
    '/concept-arts/journey/earth.jpg',
    '/concept-arts/journey/metal.jpg',
    '/concept-arts/journey/node-metal.png',
    '/concept-arts/journey/node-earth.png',
    '/concept-arts/journey/node-wood.png',
    '/concept-arts/journey/node-water.png',
    '/concept-arts/journey/node-fire.png',
    // D13 surfaces (catalogue / energy card / reveal grounds)
    '/backgrounds/bg-energymap-01-top-band.png',
    '/backgrounds/bg-energymap-02-corner-quartet.png',
    '/backgrounds/bg-reveal-01-distant-peaks.png',
    '/backgrounds/bg-reveal-02-floating-island.png',
    // Dashboard tab plates (SCREEN_BG)
    '/backgrounds/bg-reading-04-rice-paper.png',
    '/backgrounds/bg-onboarding-04-quiet-paper.png',
    '/backgrounds/bg-energymap-03-center-glow.png',
    '/backgrounds/bg-onboarding-01-corner-stamp.png',
    // Today-hub drill-down plates (PLATE_BG)
    '/backgrounds/bg-energymap-02-corner-quartet.png',
    '/backgrounds/bg-reveal-04-mist-veil.png',
    '/backgrounds/bg-reading-01-side-margins.png',
    // Onboarding shell
    '/backgrounds/bg-onboarding-04-quiet-paper.png',
  ];
  const warm = () => urls.forEach((u) => {
    const img = new Image();
    img.src = u;
    if (img.decode) img.decode().catch(() => {});
  });
  // After the app core: on a slow connection 5 MB of paintings asked for at first paint held the chunks
  // back, so Loading waited and the reveal opened before its own paintings (QA 2026-12-04). The journey's
  // small files lead the list for the same reason. A core that fails to load still warms the pictures.
  loadAppCore().catch(() => {}).then(() => setTimeout(warm, 250));
}

// Lazy-load placeholder — a silk page while a screen's chunk arrives. With
// prefetchScreens() warming chunks on idle, this is rarely seen after the
// first moments; it matches the frame's silk so any residual frame is calm.
//
// It doubles as a stuck-chunk watchdog: on iOS Safari the service worker can
// be killed mid-request and the in-flight dynamic import() stalls WITHOUT
// rejecting — no ErrorBoundary, no vite:preloadError, just this fallback on
// screen forever as an empty page. If we're still mounted after WATCHDOG_MS,
// reload once to re-request the chunk; the sessionStorage stamp caps it at
// one retry per minute so a truly offline device doesn't reload-loop.
// 30 s: since PERF-1 a cold open onto an app route waits on the app core and the reading content (about
// 730 KB gzipped), which takes 12 s at 1.5 Mbps. At 10 s the watchdog reloaded the page just as the download
// finished and threw it away (QA 2026-12-04). A chunk that FAILS still reloads at once (vite:preloadError).
const CHUNK_WATCHDOG_MS = 30000;
function reloadForChunk() {
  try {
    const last = Number(sessionStorage.getItem('el_chunk_reload') || 0);
    if (Date.now() - last < 60000) return false;
    sessionStorage.setItem('el_chunk_reload', String(Date.now()));
  } catch { /* storage unavailable (private mode) — reload unguarded */ }
  window.location.reload();
  return true;
}

// A deploy invalidates the running session's lazy-chunk URLs: the autoUpdate
// service worker swaps the precache under the open page, and the old hashed
// files are gone from the server too. Vite fires vite:preloadError when a
// dynamic import fails, so reload to pick up the fresh build instead of letting
// the ErrorBoundary blame the user's birth data for a stale-deploy crash.
// The reload shares the watchdog's one-per-minute stamp, and a chunk that
// fails during the idle prefetch reloads nothing: the visitor has not asked
// for that screen, and a chunk that keeps failing would reload Welcome forever.
if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', (event) => {
    if (_prefetchingScreens) return;
    if (reloadForChunk()) event.preventDefault();
  });
}

function ScreenFallback() {
  useEffect(() => {
    const t = setTimeout(reloadForChunk, CHUNK_WATCHDOG_MS);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 480, background: SILK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ fontFamily: "'EB Garamond', serif", fontSize: 13, letterSpacing: 2.5, textTransform: 'uppercase', color: INK_LIGHT, animation: 'el-fallback-breathe 1.8s ease-in-out infinite' }}>
        A moment…
      </span>
      <style>{'@keyframes el-fallback-breathe { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.85; } }'}</style>
    </div>
  );
}
import { SILK, INK_LIGHT } from './styles/tokens.jsx';
import { SCREEN_BG, PLATE_BG } from './styles/backgrounds.js';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { track, trackAppOpen, resyncPushHour } from './infra/index.js';

// Dev-only. DevBar + phone-frame sit side-by-side on desktop; on mobile
// viewports the DevBar hides so the phone frame fills the screen.
// IS_DEV = `vite dev` OR a VITE_DEVTOOLS=1 build (the elementum-dev Worker).
const IS_DEV = IS_DEV_TOOLS;

// Phone-frame wrapper — DES_04 §6 specifies 390×844 viewport context.
// On desktop we center a phone-shaped frame; on mobile it fills the viewport.
function PhoneFrame({ children }) {
  return (
    <div
      className="el-frame"
      style={{
        position: 'relative',
        width: 390,
        height: 844,
        maxHeight: 'calc(100vh - 40px)',
        maxWidth: 'calc(100vw - 40px)',
        aspectRatio: '390 / 844',
        background: SILK,
        borderRadius: 40,
        overflow: 'hidden',
        boxShadow: '0 30px 80px rgba(0,0,0,0.45), 0 0 0 6px #0f0d0b',
        flexShrink: 0,
      }}
    >
      {children}
    </div>
  );
}

// Outer shell — dark backdrop, centers phone + dev sidebar.
function Shell({ children }) {
  // Hide DevBar on narrow viewports (phone-sim only) — it's a designer tool.
  // Threshold = phone frame (390 + 40 shadow allowance) + DevBar (260) + gap (24) ~= 714px.
  const [showDev, setShowDev] = React.useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 720 : true
  );
  React.useEffect(() => {
    const onResize = () => setShowDev(window.innerWidth >= 720);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div
      className="el-shell"
      style={{
        minHeight: '100vh',
        background: '#1a1815',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 64,
        padding: 20,
      }}
    >
      {DEVTOOLS_BUILD && IS_DEV && showDev && <Suspense fallback={null}><DevBar /></Suspense>}
      {children}
    </div>
  );
}

// Flow state machine — each named screen is a step.
// Conditionals (4A, 6A, 7A) are handled via per-step `onX` callbacks.
//
// Post-Reveal screens live under the `app/*` namespace and render inside the
// 5-tab dashboard shell (DES_04 §AM.2).
const FLOW = [
  'welcome',
  'step1',
  'step2',
  'step3',
  'step4',
  'step4a',   // conditional — only via approximate-hour link
  'step5',
  'step6',
  'step6a',   // conditional — only via prefer-not-to-specify
  'step7',
  'step7a',   // conditional — only via Change time
  'loading',
  'reveal',
  // Dashboard tabs (DES_04 §10–§14) — entered from Reveal's "Enter Your Readings" CTA.
  'app-today',
  // Today-hub drill-downs (Direction 2 — design record: Design/Library/Library_Components.html S4/S7)
  'app-day',
  'app-month',
  'app-year',
  // 'app-decade' RETIRED 2026-11-14 (Life Chapters A4): the decade tile opens Life Chapters (routeOpen);
  // an old #app-decade link lands on Your reading through ROUTE_ALIAS.
  'app-guidance',
  'app-reading',     // catalogue (DES_04 §11)
  'app-daymaster',   // D13 P4 — Day Master card (wheel-centre seal)
  'app-pillars',     // D13 P5 — 八字 Pillar Chart (from the Day Master)
  'app-codex',       // BaZi Codex (Guidance §12 Card 5)
  'app-draw',        // Elemental Draw (Guidance §12 Card 1)
  'app-manual',      // Energy Manual (Guidance §12 Card 2)
  'app-selfreport',  // Self-Report (Guidance §12 Card 3)
  'app-consultant',  // AI Consultant (Guidance §12 Card 4)
  'app-compat',
  'compat-friends',  // full-frame "their birth" friend onboarding flow (no tab bar)
  'app-profile',
  'chart-resonance', // Chart Resonance — hour-discovery flow (§11/§22)
  // RETIRED 2026-10-22 (owner: "retire the other unused pages"; DEV_05 open
  // decision 1 resolved): the §11 reading-detail stack (read-elemental,
  // read-daymaster, read-tengods, read-forces, read-chapters, read-patterns,
  // read-seasonal, read-locked), the pre-journey Energy Map (app-energymap),
  // the raw chart alias (chart-reveal) and the d13preview harness. Old links
  // land on the live page through ROUTE_ALIAS below.
].filter((name) => DRAW_ON || name !== 'app-draw');

// Old deep links from the retired routes land on the page that replaced them.
const ROUTE_ALIAS = {
  'app-energymap': 'app-reading', 'read-elemental': 'app-reading', 'read-daymaster': 'app-reading',
  'read-tengods': 'app-reading', 'read-forces': 'app-reading', 'read-chapters': 'app-reading',
  'read-patterns': 'app-reading', 'read-seasonal': 'app-reading', 'read-locked': 'app-reading',
  'chart-reveal': 'app-pillars', 'app-decade': 'app-reading',
  ...(DRAW_ON ? {} : { 'app-draw': 'app-guidance' }),
};

// Which dashboard tab is "active" for a given screen — drives the single
// persistent D13 tab bar (rendered once by App, outside the page). Screens
// absent here (welcome/onboarding/reveal + the stacked read-*/chart-* detail
// pages) show NO tab bar — they own the full frame. Drill-downs map back to
// their parent tab so the bar stays lit correctly.
const DASHBOARD_TAB = {
  'app-today': 'today', 'app-day': 'today', 'app-month': 'today', 'app-year': 'today',
  'app-guidance': 'guidance', 'app-codex': 'guidance', 'app-draw': 'guidance', 'app-manual': 'guidance',
  'app-selfreport': 'guidance', 'app-consultant': 'guidance',
  'app-reading': 'reading', 'app-daymaster': 'reading', 'app-pillars': 'reading',
  'app-compat': 'compat',
  'app-profile': 'profile',
};

// Read the initial screen from URL hash so refresh/deep-links land correctly.
function readHash() {
  const h = (typeof window !== 'undefined' ? window.location.hash : '')
    .replace(/^#\/?/, '')
    .toLowerCase();
  const r = ROUTE_ALIAS[h] || h;
  return FLOW.includes(r) ? r : 'welcome';
}

// Stripe's Payment Link success URLs return here as `<origin>/?founding=ok`
// or `<origin>/?selfreport=ok`. Unlocks are SERVER-TRUTH (INF_01 §4.2): the
// Stripe webhook writes the entitlement to the buyer's account; this handler
// only polls until the write lands (it can lag the redirect by a few seconds)
// and then plays the product's arrival moment. Forged URLs unlock nothing.
// (§4.2b note: the primary journey is now new-tab checkout + focus-refresh —
// these ?ok paths remain as the fallback for same-tab/legacy flows.)
function PurchaseRedirect() {
  const { refreshEntitlements, hasFounding } = useChart();
  const { playCeremony } = useUpgrade();

  // §4.2b: a Self-Report buyer returning from Google OAuth lands on Welcome,
  // but their one-tap resume card lives on the Self-Report screen — route them
  // there. Intent is NOT cleared here; the screen's consumer clears it and
  // shows the resume card. (The founding intent needs no routing —
  // UpgradeModalHost is globally mounted and re-opens the paywall itself.)
  const { user } = useAuth();
  useEffect(() => {
    if (!user || typeof window === 'undefined') return;
    try {
      if (sessionStorage.getItem(PURCHASE_INTENT_KEY) === 'selfreport') {
        window.location.hash = '#/app-selfreport';
      }
    } catch { /* storage unavailable — user can navigate manually */ }
  }, [user]);

  // The poll below starts on mount, before the session is restored, so it reads
  // the entitlement through a ref: the first render's refreshEntitlements has no
  // user and returns null on every call.
  const refreshRef = useRef(refreshEntitlements);
  useEffect(() => { refreshRef.current = refreshEntitlements; }, [refreshEntitlements]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const founding = params.get('founding') === 'ok';
    const selfreport = params.get('selfreport') === 'ok';
    if (!founding && !selfreport) return;
    // Strip the params so refresh/back can't replay the arrival.
    params.delete('founding'); params.delete('selfreport');
    const qs = params.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash);
    if (founding && hasFounding) return; // already a known founder — nothing to confirm
    // Poll for the webhook write (~1.5s × 14 ≈ 21s window). Arrival moments play
    // only once the SERVER confirms the entitlement — a forged URL shows nothing.
    let tries = 0;
    const timer = setInterval(async () => {
      tries += 1;
      const ent = await refreshRef.current();
      if (founding && ent?.tier === 'advisor') { clearInterval(timer); playCeremony(); }
      else if (selfreport && ent?.hasSelfReport) {
        clearInterval(timer);
        window.location.hash = '#/app-selfreport'; // land in the new purchase
      } else if (tries >= 14) clearInterval(timer);
    }, 1500);
    return () => clearInterval(timer);
    // Run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

// Returning user, cold open (owner ruling 2026-09-10): a signed-in visitor
// whose chart already lives on this device does not wait on Welcome — the app
// opens straight into Loading, which recomputes the chart and hands off to the
// reading catalogue (app-reading). No onboarding, no Naming ceremony (that
// played the day the chart was first drawn). Fires once, and only when the
// page was opened WITHOUT a hash — a deep link (#/app-profile, a dev jump to
// #/welcome, the QA sweeps) is honoured as-is. A stored purchase intent (the
// Google OAuth return trip mid-checkout) is left to PurchaseRedirect.
// Birth data is on-device only (INF_01 §3), so a fresh device still has to
// redraw the chart through onboarding — the account restores unlocks, not
// the chart.
const COLD_OPEN = typeof window !== 'undefined' && !window.location.hash;
function ReturningUserGate({ screen, onEnter }) {
  const { user, ready } = useAuth();
  const { chart } = useChart();
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current || !COLD_OPEN || !ready || !user || !chart || screen !== 'welcome') return;
    try {
      if (sessionStorage.getItem(PURCHASE_INTENT_KEY)) return;
    } catch { /* storage unavailable — proceed */ }
    fired.current = true;
    onEnter();
  }, [ready, user, chart, screen, onEnter]);
  return null;
}

// A screen that draws the chart has nothing to show without one (a new device,
// cleared storage, a shared link), so a chartless visitor is sent to Welcome.
// The chart lives in ChartProvider, below App, so the guard sits inside it and
// covers every way in: the hash, setScreen, the tab bar.
// Every app route draws from the chart. Without one the tabs rendered a page of empty rows, and the day
// page a line meant for developers (QA 2026-12-04), so the whole app sends a chartless visitor to Welcome.
// The screen each screen was last opened from (CR-1 m). One App per page, so module state is enough.
const NAV = { last: null, cameFrom: {} };
const needsChart = (screen) => screen === 'reveal' || screen === 'compat-friends' || screen === 'chart-resonance' || screen.startsWith('app-');
function ChartRouteGuard({ screen, onMissing }) {
  const { chart } = useChart();
  const missing = !chart && needsChart(screen);
  useLayoutEffect(() => {
    if (missing) onMissing();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missing]);
  return null;
}

export default function App() {
  const [screen, setScreenState] = useState(readHash);
  const [whiteOut, setWhiteOut] = useState(0);
  // The energy a Day Master diagnosis row asked to open (P4 v4, see openEnergy).
  const [energyTarget, setEnergyTarget] = useState(null);
  // THE DEPTH doors (owner B4, dev site only): the section page a door outside
  // the journey asked to open (Life Chapters, the Blueprint, Domains).
  const [sectionTarget, setSectionTarget] = useState(null);
  // Navigations run as a transition: if the target screen is still lazy-loading,
  // React keeps the CURRENT screen on-screen until it's ready instead of
  // dropping to the blank Suspense fallback — so there's no "white blink" even
  // on a cold cache. Eager core screens (above) swap synchronously regardless.
  const [, startTransition] = useTransition();
  const meltDone = useRef(null);
  const [melted, setMelted] = useState(false);   // MO2: this screen arrived inside a view transition

  // Keep URL hash in sync so reloads preserve state (and screens are
  // deep-linkable during development).
  const setScreen = (next) => {
    const asked = typeof next === 'function' ? next(screen) : next;
    // THE MERGE (owner 2026-10-18/20; live 2026-10-21): the Day Master page
    // is part of Your reading now, so its routes land there.
    const name = MERGE_V1 && (asked === 'app-daymaster' || asked === 'read-daymaster') ? 'app-reading' : !DRAW_ON && asked === 'app-draw' ? 'app-guidance' : asked;
    if (name !== 'app-reading') { setEnergyTarget(null); setSectionTarget(null); }
    // Beta 1 (GD1 A): a reading opened in Guidance does not follow the reader to the Your reading tab
    else if (DP2) setSectionTarget((t) => (GUIDE_SECTIONS.includes(t) ? null : t));
    // MO2 (dev only): the old screen melts into the new one inside a view transition, so the paper is never bare
    // between them. The hash is set in the same step, or its own listener would change the screen before the
    // old one is pictured. Where the browser has no view transitions the old path runs as it always did.
    const change = (melt) => {
      startTransition(() => { setMelted(melt); setScreenState(name); });
      if (typeof window !== 'undefined') window.location.hash = `#/${name}`;
    };
    const settle = name !== screen ? viewTurnAsync('route', () => change(true)) : null;
    if (settle) meltDone.current = settle; else change(false);
    track('screen_view', { screen: name });
  };
  useLayoutEffect(() => { if (meltDone.current) { const f = meltDone.current; meltDone.current = null; const w = picturesReady(); if (w) w.then(f); else f(); } }, [screen]);

  // Listen for external hash changes (e.g. preview_eval setting location.hash)
  useEffect(() => {
    const onHashChange = () => startTransition(() => setScreenState(readHash()));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Warm all on-demand screen chunks on idle so tab/nav/reveal transitions
  // are instant (no Suspense "white blink"). Runs once; first paint unaffected.
  useEffect(() => { prefetchScreens(); prefetchBackgrounds(); }, []);

  // Analytics: where this visit came from, then the screen it opened on.
  useEffect(() => { trackAppOpen(); track('screen_view', { screen: readHash() }); }, []);
  // The reminder keeps the reader's chosen hour across a summer time change (CR-1 m, C-L2).
  useEffect(() => { resyncPushHour(); }, []);

  // Dev-only helper: window.__goto('step3') to jump to any screen for testing.
  // Gated to dev builds (IS_DEV) so the navigation/test hook never ships to users.
  useEffect(() => {
    if (IS_DEV && typeof window !== 'undefined') {
      window.__goto = (name) => {
        if (FLOW.includes(name)) setScreen(name);
        else console.warn('Unknown screen:', name, '; valid:', FLOW);
      };
      // Route inventory for automated QA (tools/qa-route-sweep.mjs) — the
      // sweep enumerates screens from the running app, never a copied list.
      window.__screens = [...FLOW];
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Dev-only: the screen on show, for the dev bar's Schema tab (it names the page of the map from it).
  useEffect(() => { if (DEVTOOLS_BUILD && IS_DEV && typeof window !== 'undefined') window.__screen = screen; }, [screen]);

  const goto = (name) => () => setScreen(name);

  // P4 v4 (owner 2026-10-17): a Day Master diagnosis row opens that energy's
  // page. The target is read by JourneyStage when it mounts on app-reading,
  // and cleared by any navigation elsewhere (setScreen).
  const openEnergy = (el) => { setEnergyTarget(el); setScreen('app-reading'); };
  // THE DEPTH (B4, dev only): the Today tab's decade tile → Life Chapters,
  // the Day Master page → the Blueprint, the pillar chart → Life Chapters,
  // the Guidance tab's Energy Manual (retired, E8) → Domains.
  // Beta 1 (owner GD1 A): on the dev link the four readings open inside the Guidance tab
  const openSection = (name) => { setScreen(DP2 && GUIDE_SECTIONS.includes(name) ? 'app-guidance' : 'app-reading'); setSectionTarget(name); };
  // V5: 'section:<name>' (Continue reading on Today) opens a section of Your reading
  const routeOpen = (route) => (V5_LIVE && typeof route === 'string' && route.startsWith('section:') ? openSection(route.slice(8)) : route === 'app-decade' ? openSection('chapters') : DEPTH_LIVE && route === 'app-manual' ? openSection('domains') : setScreen(route));

  // Where Loading hands off once the chart is computed and the dwell ends:
  // 'reveal' (the Naming ceremony — a chart drawn for the first time through
  // onboarding) or 'app-reading' (the catalogue — a returning account whose
  // chart already lives on this device; see ReturningUserGate above). A
  // ref, not state: the choice is made by whoever routes INTO loading and
  // read once on exit. A hash reload of #/loading defaults to the ceremony.
  const loadingNextRef = useRef('reveal');
  const startLoading = (next) => { loadingNextRef.current = next; setScreen('loading'); };
  // V5 (R3 A): the first visit lands on Your reading; later visits open on Today
  const enterReturning = () => startLoading(V5_LIVE && hasSeenReading() ? 'app-today' : 'app-reading');

  // Maps a ReadingTabBar key ('today', 'guidance', 'reading', 'compat',
  // 'profile') to the corresponding FLOW screen ('app-*'). Used as the
  // `onTabChange` callback by every DashboardShell render.
  const routeTab = (tabKey) => setScreen(`app-${tabKey}`);
  // UX-R5 (owner 2026-12-02): a reading page can open the Codex at the entry that explains its terms
  // F1 (batch 3, dev link): a section of Guidance passes its name, so the Codex's Back can reopen it (codexBack below)
  const openCodexAt = (key, section) => {
    try { if (key) sessionStorage.setItem('elm.codex.open', key); } catch { /* storage off */ }
    setScreen('app-codex');
    if (DP2 && screen === 'app-guidance' && GUIDE_SECTIONS.includes(section)) codexSection.current = section;
  };

  // Back handler: previous in the linear sequence, respecting conditionals
  // (so that a user on step5 who came through step4a returns to step4a).
  // CR-1 m (C-L1): the Codex and chart resonance go back to the screen they were opened from, not to one fixed
  // screen. A deep link or a reload has no earlier screen, so it falls back to the old target.
  useEffect(() => {
    if (NAV.last !== screen) { if (NAV.last) NAV.cameFrom[screen] = NAV.last; NAV.last = screen; }
  }, [screen]);
  const backFrom = (name, fallback) => () => {
    const from = NAV.cameFrom[name];
    setScreen(from && from !== name && (from.startsWith('app-') || from === 'compat-friends') ? from : fallback);
  };
  // F1 (batch 3), on main's backFrom: on the dev link the Codex's Back also reopens the section of Guidance it was
  // opened from (Life Chapters, Stars, the Blueprint, the Domains), which backFrom alone returns to as the hub, and
  // from the reveal goes to Your reading (backFrom's fallback is Guidance). The section is held only while the
  // Codex is on screen. Without DP2 the Back is backFrom itself, as on elementum.life.
  const codexSection = useRef(null);
  useEffect(() => { if (screen !== 'app-codex') codexSection.current = null; }, [screen]);
  const codexBack = DP2 ? () => {
    const from = NAV.cameFrom['app-codex'], section = codexSection.current;
    if (from === 'reveal') { setScreen('app-reading'); return; }
    backFrom('app-codex', 'app-guidance')();
    if (section && from === 'app-guidance') setSectionTarget(section);
  } : backFrom('app-codex', 'app-guidance');
  const hourScreenRef = useRef('step4');
  const leaveHour = (from) => { hourScreenRef.current = from; setScreen('step5'); };
  const back = () => {
    setScreen((s) => {
      switch (s) {
        case 'step1':   return 'welcome';
        case 'step2':   return 'step1';
        case 'step3':   return 'step2';
        case 'step4':   return 'step3';
        case 'step4a':  return 'step4';
        case 'step5':   return hourScreenRef.current;
        case 'step6':   return 'step5';
        case 'step6a':  return 'step6';
        case 'step7':   return 'step6';
        case 'step7a':  return 'step7';
        default:        return s;
      }
    });
  };

  let rendered;
  switch (screen) {
    case 'welcome':
      rendered = <WelcomeScreen onContinue={goto('step1')} onEnterApp={enterReturning} />;
      break;
    case 'step1':
      rendered = <Step1_Year onBack={back} onContinue={goto('step2')} />;
      break;
    case 'step2':
      rendered = <Step2_Month onBack={back} onContinue={goto('step3')} />;
      break;
    case 'step3':
      rendered = <Step3_Day onBack={back} onContinue={goto('step4')} />;
      break;
    case 'step4':
      rendered = (
        <Step4_Hour
          onBack={back}
          onContinue={() => leaveHour('step4')}
          onApproximate={goto('step4a')}
          onUnknown={() => leaveHour('step4')}
        />
      );
      break;
    case 'step4a':
      rendered = (
        <Step4A_HourWindow
          onBack={back}
          onContinue={() => leaveHour('step4a')}
          onUnknown={() => leaveHour('step4a')}
        />
      );
      break;
    case 'step5':
      rendered = <Step5_Location onBack={back} onContinue={goto('step6')} />;
      break;
    case 'step6':
      rendered = (
        <Step6_Polarity
          onBack={back}
          onContinue={goto('step7')}
          onPreferNot={goto('step6a')}
        />
      );
      break;
    case 'step6a':
      rendered = <Step6A_EnergyCurrent onBack={back} onContinue={goto('step7')} />;
      break;
    case 'step7':
      rendered = (
        <Step7_Notify
          onBack={back}
          onContinue={() => startLoading('reveal')}
          onChangeTime={goto('step7a')}
        />
      );
      break;
    case 'step7a':
      rendered = <Step7A_NotifyTime onBack={back} onContinue={() => startLoading('reveal')} />;
      break;
    case 'loading':
      // motion pass (2026-12-02): the loading screen ends on full white, and that white now melts off the next page
      // PERF-1: the next page lives in the app core. Loading keeps its ceremony turning until the chunk is in
      // (`ready`), so the reveal never opens on a fallback and the frame is never held on white. A chunk that
      // fails still moves on: the lazy screen then takes the stale-chunk path (ScreenFallback, reloadForChunk).
      rendered = <LoadingScreen ready={loadAppCore()} onComplete={() => { if (DP2) setWhiteOut((n) => n + 1); setScreen(loadingNextRef.current); }} />;
      break;
    case 'reveal':
      // P6 journey: the Naming ceremony ink-dissolves, the seal descends into
      // the wheel (the Dissolve), and the catalogue settles; onDone hands off
      // to app-reading where the same catalogue renders with the tab bar.
      rendered = (
        <JourneyStage
          reveal
          onDone={() => setScreen('app-reading')}
          onOpenDayMaster={goto('app-daymaster')}
          onOpenCodex={goto('app-codex')}
          onBirthChart={goto('app-pillars')}
        />
      );
      break;

    // ────────────────────────────────────────────────────────────────
    // Dashboard tabs (DES_04 §10–§14) — all wrapped in DashboardShell; the
    // persistent icons-only ReadingTabBar is rendered once by App (below),
    // outside the per-screen tree, and routes via routeTab.
    // ────────────────────────────────────────────────────────────────
    case 'app-today':
      rendered = (
        <DashboardShell active="today" onTabChange={routeTab} bg={SCREEN_BG.today}>
          <TodayScreen onOpen={routeOpen} />
        </DashboardShell>
      );
      break;
    // ── Today Hub drill-downs: Day · Month · Year · Decade ─────────
    case 'app-day':
      rendered = (
        <DashboardShell active="today" onTabChange={routeTab} bg={PLATE_BG.day}>
          <DayPage
            onOpenCodex={openCodexAt}
            onBack={goto('app-today')}
            onOpen={routeOpen}
          />
        </DashboardShell>
      );
      break;
    case 'app-month':
      rendered = (
        <DashboardShell active="today" onTabChange={routeTab} bg={PLATE_BG.month}>
          <MonthPage onBack={goto('app-today')} onOpenCodex={openCodexAt} />
        </DashboardShell>
      );
      break;
    case 'app-year':
      rendered = (
        <DashboardShell active="today" onTabChange={routeTab} bg={PLATE_BG.year}>
          <YearPage onBack={goto('app-today')} onOpenCodex={openCodexAt} />
        </DashboardShell>
      );
      break;
    case 'app-guidance':
      if (DP2) { rendered = <JourneyStage key={`guide-${sectionTarget || 'hub'}`} hub="guidance" openSection={sectionTarget} onOpenRoute={setScreen} onOpenDayMaster={goto('app-daymaster')} onOpenCodex={(k, section) => openCodexAt(typeof k === 'string' ? k : null, section)} onDiscoverHour={goto('chart-resonance')} onBirthChart={goto('app-pillars')} onOpenToday={goto('app-today')} onOpenCompat={goto('app-compat')} />; break; }
      rendered = (
        <DashboardShell active="guidance" onTabChange={routeTab}>
          <GuidanceScreen onOpen={routeOpen} />
        </DashboardShell>
      );
      break;
    case 'app-codex':
      rendered = (
        <DashboardShell active="guidance" onTabChange={routeTab} veil>
          <CodexScreen onBack={codexBack} />
        </DashboardShell>
      );
      break;
    case 'app-draw':
      if (!DRAW_ON) { rendered = null; break; }
      rendered = (
        <DashboardShell active="guidance" onTabChange={routeTab} veil>
          <ElementalDrawScreen onBack={goto('app-guidance')} />
        </DashboardShell>
      );
      break;
    case 'app-manual':
      rendered = (
        <DashboardShell active="guidance" onTabChange={routeTab} veil>
          <EnergyManualScreen onBack={goto('app-guidance')} onOpenConsultant={goto('app-consultant')} />
        </DashboardShell>
      );
      break;
    case 'app-selfreport':
      rendered = (
        <DashboardShell active="guidance" onTabChange={routeTab} veil>
          <SelfReportScreen onBack={goto('app-guidance')} />
        </DashboardShell>
      );
      break;
    case 'app-consultant':
      // Chat needs the full frame height — render without the scroll shell's
      // padding, but keep the tab bar via DashboardShell.
      rendered = (
        <DashboardShell active="guidance" onTabChange={routeTab}>
          <AIConsultantScreen onBack={goto('app-guidance')} />
        </DashboardShell>
      );
      break;
    case 'app-reading':
      // P6 journey catalogue (answer-first): hero → wheel + Folio → SEEK/SKIP
      // → towers + seal dock. Endpoints route into the existing reading pages.
      rendered = <JourneyStage key={sectionTarget || 'reading'} onOpenGuidance={goto('app-guidance')} openEl={energyTarget} openSection={sectionTarget} onOpenDayMaster={goto('app-daymaster')} onOpenCodex={goto('app-codex')} onDiscoverHour={goto('chart-resonance')} onBirthChart={goto('app-pillars')} onOpenToday={goto('app-today')} onOpenCompat={goto('app-compat')} />;
      break;
    case 'app-daymaster':
      // THE MERGE: a hash or old link to the Day Master page lands on Your
      // reading.
      if (MERGE_V1) { rendered = <JourneyStage key="reading" onOpenDayMaster={goto('app-daymaster')} onOpenCodex={goto('app-codex')} onDiscoverHour={goto('chart-resonance')} onBirthChart={goto('app-pillars')} onOpenCompat={goto('app-compat')} />; break; }
      // D13 P4 — the Day Master reference card; "Birth Chart" → P5.
      // P4 v4 (owner 2026-10-17): a diagnosis row opens that energy's page in
      // the journey (the same hook the DevBar uses, set by JourneyStage).
      rendered = <ReadingDayMasterScreen onBack={goto('app-reading')} onBirthChart={goto('app-pillars')} onOpenEnergy={openEnergy} onOpenBlueprint={DEPTH_LIVE ? () => openSection('blueprint') : undefined} />;
      break;
    case 'app-pillars':
      // D13 P5 — the 八字 Four-Pillars data page; "Discover it" → hour flow.
      rendered = <ReadingPillarChartScreen onBack={goto(MERGE_V1 ? 'app-reading' : 'app-daymaster')} onDiscoverHour={goto('chart-resonance')} onOpenChapters={DEPTH_LIVE ? () => openSection('chapters') : undefined} onOpenCodex={DP2 ? () => openCodexAt('fourpillars') : undefined} />;
      break;
    case 'app-compat':
      rendered = (
        <DashboardShell active="compat" onTabChange={routeTab} bg={SCREEN_BG.compat}>
          <CompatScreen onStartCompare={goto('compat-friends')} onCompareAgain={goto('compat-friends')} onOpenCodex={openCodexAt} />
        </DashboardShell>
      );
      break;
    case 'compat-friends':
      // Full-frame friend onboarding (no tab bar) — like the user's own
      // onboarding. Computes the reading on finish → returns to app-compat.
      rendered = <CompatFriendFlow onExit={goto('app-compat')} onDone={goto('app-compat')} />;
      break;
    case 'app-profile':
      rendered = (
        <DashboardShell active="profile" onTabChange={routeTab} bg={SCREEN_BG.profile}>
          <ProfileScreen />
        </DashboardShell>
      );
      break;

    case 'chart-resonance':
      // After recovering the hour, land on the D13 Pillar Chart (not the old raw chart).
      rendered = <ChartResonanceScreen onBack={backFrom('chart-resonance', 'app-profile')} onDone={goto('app-pillars')} />;
      break;
    default:
      rendered = <WelcomeScreen onContinue={goto('step1')} onEnterApp={enterReturning} />;
  }

  // Welcome needs a CTA hook; pass onContinue as an onClick on the button.
  // Since the current WelcomeScreen doesn't accept onContinue yet, we wrap
  // its CTA via a sibling click listener on the container. See v2 design —
  // the welcome button routes to Step 1.
  return (
    <AuthProvider>
    <ChartProvider>
      <UpgradeModalProvider>
        {/* Stripe founding-pass success redirect → grant access + ceremony (once). */}
        <PurchaseRedirect />
        {/* Signed-in + chart on-device + cold open → Loading → catalogue. */}
        <ReturningUserGate screen={screen} onEnter={enterReturning} />
        <ChartRouteGuard screen={screen} onMissing={goto('welcome')} />
        {/* Dev/test hooks (window.__seedData/__setTier/__buySelfReport/etc.) —
            gated to dev builds so they never ship as a console backdoor. */}
        {IS_DEV && <DevHelpers />}
        <Shell>
          <PhoneFrame>
            {/* Graceful recovery — a calc/render error never blanks the
                screen; it offers a soft path back to adjust birth data. */}
            {/* The key remounts the wrapper per navigation, restarting the
                fade-through-silk enter animation (global.css .el-screen-enter).
                The tab bar below is a sibling, so it stays static. */}
            <ErrorBoundary resetKey={screen}><Suspense fallback={<ScreenFallback />}>
              <div key={screen} className={melted ? 'el-screen-settle' : 'el-screen-enter'} style={{ position: 'absolute', inset: 0 }}>{rendered}</div>
            </Suspense></ErrorBoundary>
            {whiteOut > 0 && <div key={whiteOut} className="mo-whiteout" aria-hidden="true" onAnimationEnd={() => setWhiteOut(0)} />}
            {/* One global D13 glyph sprite feeds every #tab-/#el-/#ico- <use>
                across the app (the tab bar, wheel, shelf …). */}
            <ReadingSprite />
            {/* The single persistent dashboard nav — rendered here, OUTSIDE the
                swappable page, so it never re-mounts or shifts between tabs.
                Hidden on welcome/onboarding/reveal + stacked detail pages. */}
            {DASHBOARD_TAB[screen] && <ReadingTabBar active={DASHBOARD_TAB[screen]} onTab={routeTab} />}
            {/* Upgrade modal overlays only the phone frame (DES_04 §21) */}
            <UpgradeModalHost />
            {/* ENG6-LIVE A: once, to a reader whose Day Master changed with the birth instant */}
            <DayMasterChangeNote show={!!DASHBOARD_TAB[screen]} />
            {/* Return trip from a password-reset email (authContext recovery). */}
            <PasswordRecoveryModal />
          </PhoneFrame>
        </Shell>
      </UpgradeModalProvider>
    </ChartProvider>
    </AuthProvider>
  );
}

// Dev-only: exposes window.__seedData() / window.__cycleStem() which
// pre-fill the ChartContext with synthetic charts targeting each of the
// 10 day-master stems so dashboard screens can be visually swept across
// all stems without rewalking onboarding.
//
// Stem-date math: the calculator computes `dayStem = HS[daysElapsed%10]`
// (calculator.js:372). So shifting the date by ±N days shifts the stem
// by N positions in HS (甲乙丙丁戊己庚辛壬癸). The DEV_01 reference date
// 1995-04-29 lands on 庚 (index 6); each subsequent day advances by 1.
function DevHelpers() {
  const { chart: devChart, updateBirthData, setChart, setTier, setHasSelfReport, purchaseSelfReport, setCompatResult } = useChart();
  // Dev hook (design captures): window.__seedCompat({ year, month, day, hour }) lays a second chart beside the seeded one.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.__seedCompat = async (b) => {
      const u = devChart?.dayMaster; if (!u) return;
      const { STEM_CARD_DATA } = await import('./content/index.js');
      const oc = calculateBaziChart({ year: b.year, month: b.month, day: b.day, hour: b.hour ?? 12, hourUnknown: false, gender: b.gender || 'female', longitude: 116.4074, location: 'Beijing' }); const o = oc.dayMaster;
      const nm = (d) => STEM_CARD_DATA[d.stem]?.identity?.archetypeName || `${d.element} Day Master`;
      setCompatResult({ ...computeCompatibility({ stem: u.stem, element: u.element, polarity: u.polarity, archetype: nm(u) }, { stem: o.stem, element: o.element, polarity: o.polarity, archetype: nm(o) }), metrics: compatMetrics(devChart, oc, { hourUnknownUser: !!devChart?.meta?.hourUnknown, hourUnknownOther: b.hour == null }), name: b.name || 'Them' });
    };
  }, [devChart, setCompatResult]);
  const { playWelcomeBack, openUpgrade } = useUpgrade();
  // Dev hook: demo the §21 "Welcome to Seeker" returning-user screen.
  useEffect(() => {
    if (typeof window !== 'undefined') window.__welcomeSeeker = () => playWelcomeBack();
  }, [playWelcomeBack]);
  // Dev hook: open the upgrade modal (used to QA the Founding-pass card).
  useEffect(() => {
    if (typeof window !== 'undefined') window.__openUpgrade = (label) => openUpgrade(label || GUIDE.ask);
  }, [openUpgrade]);
  // Dev hooks: flip tier + the one-time Self-Report entitlement for testing.
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.__setTier = (t) => setTier(t);
      window.__setSelfReport = (v = true) => setHasSelfReport(v);
      window.__buySelfReport = () => purchaseSelfReport();
    }
  }, [setTier, setHasSelfReport, purchaseSelfReport]);
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Base preset shared across all 10 stem variants — only the date shifts.
      const base = {
        hour: 18, hourWindow: null, hourUnknown: false,
        location: 'Beijing', gender: 'male', polarity: null,
        notifyOn: true, notifyHour: 8, notifyMinute: 0, notifyMeridiem: 'AM',
      };
      // Day-master stem cycle order, anchored on 庚 = 1995-04-29.
      const STEM_PRESETS = {
        jia:  { ...base, year: 1995, month: 5, day: 3,  __stem: '甲' },
        yi:   { ...base, year: 1995, month: 5, day: 4,  __stem: '乙' },
        bing: { ...base, year: 1995, month: 5, day: 5,  __stem: '丙' },
        ding: { ...base, year: 1995, month: 5, day: 6,  __stem: '丁' },
        wu:   { ...base, year: 1995, month: 5, day: 7,  __stem: '戊' },
        ji:   { ...base, year: 1995, month: 5, day: 8,  __stem: '己' },
        geng: { ...base, year: 1995, month: 4, day: 29, __stem: '庚' }, // canonical
        xin:  { ...base, year: 1995, month: 4, day: 30, __stem: '辛' },
        ren:  { ...base, year: 1995, month: 5, day: 1,  __stem: '壬' },
        gui:  { ...base, year: 1995, month: 5, day: 2,  __stem: '癸' },
      };
      // The golden reference chart (REA_03 Appendix A): 庚 · 1995-04-29 ·
      // 18:00 · Beijing. Unlike the stem presets, it carries the full
      // onboarding-shaped location object (IANA zone included) so the cast
      // line renders its timezone, and it replays the REAL loading→reveal
      // ceremony instead of hot-swapping the chart in place.
      window.__seedExemplar = () => {
        updateBirthData({
          ...base, year: 1995, month: 4, day: 29,
          location: {
            name: 'Beijing', admin1: 'Beijing', country: 'China', countryCode: 'CN',
            latitude: 39.9042, longitude: 116.4074, timezone: 'Asia/Shanghai',
          },
        });
        window.__goto?.('loading');
      };

      // Backwards-compat alias names.
      const ALIASES = { blade: 'geng', rain: 'gui' };
      // Ordered cycle (DEV_01 / REA_01 canonical order: 甲乙丙丁戊己庚辛壬癸).
      const CYCLE_ORDER = ['jia','yi','bing','ding','wu','ji','geng','xin','ren','gui'];

      window.__seedData = (preset = 'geng') => {
        const key = ALIASES[preset] || preset;
        const data = STEM_PRESETS[key];
        if (!data) {
          console.warn(`[seed] Unknown preset "${preset}". Try one of:`, CYCLE_ORDER);
          return;
        }
        // Strip the __stem debug marker before storing.
        const { __stem, ...clean } = data;
        updateBirthData(clean);
        // Recompute chart synchronously so dashboard screens reflect the new
        // day-master immediately (without round-tripping through Loading).
        // Same call shape as LoadingScreen.jsx — keep in sync if that changes.
        try {
          const chart = calculateBaziChart({
            year: clean.year,
            month: clean.month,
            day: clean.day,
            hour: resolveHourForCalc(clean), hourUnknown: resolveHourUnknownForCalc(clean),
            gender: resolveGenderForCalc(clean),
            longitude: resolveLongitudeForCalc(clean), utcOffsetMinutes: resolveUtcOffsetForCalc(clean),
            location: resolveLocationName(clean),
          });
          setChart(chart);
          console.log(`[seed] ${__stem} ${key} → dm=${chart.dayMaster?.stem}`);
        } catch (err) {
          console.error('[seed] calculateBaziChart failed:', err);
        }
      };

      // Any birth (QA and review captures): window.__seedBirth({ year, month, day, hour }).
      window.__seedBirth = (b) => {
        const clean = { ...base, ...b };
        updateBirthData(clean);
        try {
          setChart(calculateBaziChart({ year: clean.year, month: clean.month, day: clean.day, hour: resolveHourForCalc(clean), hourUnknown: resolveHourUnknownForCalc(clean), gender: resolveGenderForCalc(clean), longitude: resolveLongitudeForCalc(clean), utcOffsetMinutes: resolveUtcOffsetForCalc(clean), location: resolveLocationName(clean) }));
        } catch (err) {
          console.error('[seed] calculateBaziChart failed:', err);
        }
      };

      // Track cycle index in a closure so successive calls advance.
      let cycleIdx = CYCLE_ORDER.indexOf('geng');
      window.__cycleStem = (dir = 'next') => {
        if (dir === 'next') cycleIdx = (cycleIdx + 1) % CYCLE_ORDER.length;
        else if (dir === 'prev') cycleIdx = (cycleIdx - 1 + CYCLE_ORDER.length) % CYCLE_ORDER.length;
        else if (typeof dir === 'string' && CYCLE_ORDER.includes(dir)) cycleIdx = CYCLE_ORDER.indexOf(dir);
        window.__seedData(CYCLE_ORDER[cycleIdx]);
        return CYCLE_ORDER[cycleIdx];
      };
      window.__stemCycleOrder = CYCLE_ORDER;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
