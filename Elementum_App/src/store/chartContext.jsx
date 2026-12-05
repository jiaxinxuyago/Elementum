// ===================================================================
// ELEMENTUM · ChartContext
// Holds birthData (collected through onboarding), the computed chart
// (set after LoadingScreen triggers calculateBaziChart), and the
// optional-path flags (approximateHour, hourUnknown, preferNotToSay,
// customNotifyTime). Provider wraps the whole app in App.jsx.
// ===================================================================

import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { calculateBaziChart, ENGINE_VERSION, setLegacyCurrentFlow, setLegacyChapterTurn, setLegacyBirthInstant, setLegacyTermTable } from '../engine/index.js';
import { ENG1, ENG5, ENG6, ENG7, ENG8 } from '../designPass.js';
import { utcOffsetMinutesAt } from '../lib/birthZone.js';
import { supabase } from '../infra/supabase.js';
import { effectiveTier } from '../infra/entitlement.js';
import { useAuth } from './authContext.jsx';

const ChartContext = createContext(null);

const INITIAL_BIRTH_DATA = {
  year: null,
  month: null,       // 1–12
  day: null,         // 1–31
  hour: null,        // 0–23 (exact) OR null if unknown
  hourWindow: null,  // one of: 'late-night' | 'early' | 'morning' | 'midday' | 'afternoon' | 'evening'
  hourUnknown: false,
  // Location. If the user picked a geocoded suggestion in Step 5, `location`
  // is an object { name, longitude, latitude, country, admin1, … }. If the
  // user typed freeform text without selecting a suggestion, `location` is
  // a plain string. Either way the calc layer resolves a longitude out of it
  // via resolveLongitudeForCalc().
  location: '',
  gender: null,      // 'male' | 'female' | 'prefer-not'
  polarity: null,    // 'yang' | 'yin' (set explicitly by Step 6A when gender='prefer-not')
  notifyOn: true,
  notifyHour: 8,     // 12-hour clock, default 8
  notifyMinute: 0,
  notifyMeridiem: 'AM',
  customNotifyTime: false,
};

// Pricing tiers/labels/prices are commercial config → src/infra/pricing.js.
// This store manages only the active `tier` STATE (set via setTier).

// Self-Report — a one-time purchase (DES_04 §19), tracked SEPARATELY from the
// subscription tier. SERVER-TRUTH like tier (webhook writes has_self_report);
// the localStorage key below is only the IS_DEV demo flip's persistence.
const SELF_REPORT_KEY = 'elementum_hasselfreport_v1';

// Tier entitlement — SERVER-TRUTH (INF_01 §4.2). For signed-in users the tier
// comes from the Supabase `entitlements` row, written only by the Stripe
// webhook (service-role). The old localStorage honor-system grant is retired —
// the client can no longer grant itself a paid tier. A small per-user cache
// avoids flashing locked state on boot before the fetch lands.
const TIER_CACHE_KEY = 'elementum_tiercache_v1';
function readTierCache(userId) {
  try {
    const c = JSON.parse(localStorage.getItem(TIER_CACHE_KEY) || 'null');
    return c && c.userId === userId ? c : null;
  } catch { return null; }
}
function writeTierCache(userId, tier, hasFounding, hasSelfReport) {
  try { localStorage.setItem(TIER_CACHE_KEY, JSON.stringify({ userId, tier, hasFounding, hasSelfReport })); } catch { /* ignore */ }
}

// Session persistence (B-4) — birthData + the computed chart survive a refresh
// or deep-link, so the dashboard renders the user's REAL reading instead of the
// null-chart default fallback. Versioned keys; a parse failure falls back cleanly.
const BIRTH_KEY = 'elementum_birthdata_v1';
const CHART_KEY = 'elementum_chart_v1';
// ENG6-LIVE A (owner 2026-12-05): "a one-time note to readers whose Day Master changed". When the birth instant
// reading first recomputes a stored chart and the day stem moves, the two stems are kept here until the reader
// closes the note (components/DayMasterChangeNote.jsx).
const DM_CHANGE_KEY = 'elementum_dmchange_v1';
function readJSON(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; } }

// A persisted chart is only trusted if it was computed by the CURRENT engine.
// Stored as { engineVersion, chart }; a bare/legacy chart (no engineVersion) or
// a version mismatch is treated as stale → discarded and recomputed from
// birthData below, so engine fixes (e.g. 合而不化) reach returning users instead
// of being masked by a stale localStorage chart. See engine ENGINE_VERSION.
function isCompleteBirthData(b) {
  return !!(b && b.year != null && b.month != null && b.day != null);
}
function computeChart(b) {
  try {
    return calculateBaziChart({
      year: b.year,
      month: b.month,
      day: b.day,
      hour: resolveHourForCalc(b),
      hourUnknown: resolveHourUnknownForCalc(b),
      gender: resolveGenderForCalc(b),
      longitude: resolveLongitudeForCalc(b), utcOffsetMinutes: resolveUtcOffsetForCalc(b),
      location: resolveLocationName(b),
    });
  } catch (err) {
    console.error('[chart] recompute from birthData failed:', err);
    return null;
  }
}
// ENG1 (owner 2026-12-02): the chart's current flow follows the solar-term calendar on the dev link's new
// version; elementum.life and the dev bar's "before" view keep the older reckoning until ENG1_LIVE. Set once,
// before any chart is computed. The cache remembers which reckoning made it, so the dev bar's switch (and the
// release) recompute the chart the same day.
setLegacyCurrentFlow(!ENG1);
// ENG5 (owner 2026-12-03): the current chapter turns at the birthday on the dev link's new version. Where it is
// off the cache key is unchanged, so elementum.life keeps its cached chart.
setLegacyChapterTurn(!ENG5);
// ENG6 with ENG3 and ENG4 (owner 2026-12-04): the birth instant is read once, in the birthplace's zone, on the
// dev link's new version. Where it is off the cache key is unchanged, so elementum.life keeps its cached chart.
setLegacyBirthInstant(!ENG6);
// ENG8 (owner 2026-12-05): the 节 table from the fuller solar theory, on the dev link's new version. Where it is
// off the cache key is unchanged, so elementum.life keeps its cached chart.
setLegacyTermTable(!ENG8);
const FLOW_MODE = `${ENG1 ? 'terms' : 'older'}${ENG5 ? '+birthday' : ''}${ENG6 ? '+instant' : ''}${ENG7 ? '+window3' : ''}${ENG8 ? '+terms2' : ''}`;

// Returns the chart to seed state with: the cached chart if its engine version
// matches AND it was computed today; otherwise a fresh recompute from birthData
// (or null if no birth data). The date check matters because the calculator
// bakes "today" into the chart (currentFlowDay/Month/Year, luckPillars
// isCurrent/isPast, currentAge) — a cached chart served on a later day shows
// yesterday's daily guidance next to today's date.
function loadInitialChart() {
  const stored = readJSON(CHART_KEY);
  if (
    stored && stored.engineVersion === ENGINE_VERSION && stored.chart &&
    stored.computedOn === new Date().toDateString() && (stored.flow || 'older') === FLOW_MODE
  ) {
    return stored.chart;
  }
  const birth = readJSON(BIRTH_KEY) || INITIAL_BIRTH_DATA;
  if (isCompleteBirthData(birth)) {
    const fresh = computeChart(birth);
    // the stored chart was read before the birth instant, this one after it, and the Day Master differs
    const from = stored?.chart?.dayMaster?.stem, to = fresh?.dayMaster?.stem;
    if (ENG6 && from && to && from !== to && !(stored.flow || '').includes('+instant')) {
      try { localStorage.setItem(DM_CHANGE_KEY, JSON.stringify({ from, to })); } catch { /* storage unavailable: no note */ }
    }
    return fresh;
  }
  // Stale-dated cache with no recomputable birth data (shouldn't happen —
  // birthData persists alongside the chart): better than serving a wrong today.
  return stored?.chart ?? null;
}

export function ChartProvider({ children }) {
  const { user } = useAuth();
  const [birthData, setBirthData] = useState(() => readJSON(BIRTH_KEY) || INITIAL_BIRTH_DATA);
  const [chart, setChart] = useState(loadInitialChart);
  // after the chart, so a change found by loadInitialChart is already stored
  const [dayMasterChange, setDayMasterChange] = useState(() => readJSON(DM_CHANGE_KEY));
  const dismissDayMasterChange = useCallback(() => {
    setDayMasterChange(null);
    try { localStorage.removeItem(DM_CHANGE_KEY); } catch { /* storage unavailable */ }
  }, []);
  // Boot from the per-user cache (last server-confirmed tier); the entitlement
  // fetch below refreshes it as soon as the session is known.
  const [tier, setTier] = useState(() => readTierCache(user?.id)?.tier || 'free');
  const [hasSelfReport, setHasSelfReportState] = useState(() => !!readTierCache(user?.id)?.hasSelfReport);
  const [hasFounding, setHasFoundingState] = useState(() => !!readTierCache(user?.id)?.hasFounding);
  // Compatibility result — set by the friend flow, read by CompatScreen.
  // Session-only (not persisted): a relationship reading is a transient
  // comparison, not part of the user's own saved chart.
  const [compatResult, setCompatResult] = useState(null);

  // One-time Self-Report purchase (demo: flips the local entitlement + persists).
  const purchaseSelfReport = useCallback(() => {
    try { localStorage.setItem(SELF_REPORT_KEY, '1'); } catch { /* storage unavailable (private mode) — ignore */ }
    setHasSelfReportState(true);
  }, []);
  // Direct setter (used by dev tooling / reset).
  const setHasSelfReport = useCallback((v) => {
    try { localStorage.setItem(SELF_REPORT_KEY, v ? '1' : '0'); } catch { /* storage unavailable (private mode) — ignore */ }
    setHasSelfReportState(!!v);
  }, []);
  // Fetch the server entitlement (RLS: the user reads only their own row) and
  // sync state + cache. Returns the flags so callers can poll — the Stripe
  // redirect can land a few seconds before the webhook write.
  const refreshEntitlements = useCallback(async () => {
    if (!supabase || !user) return null;
    const { data, error } = await supabase
      .from('entitlements')
      // '*' so the read works before and after migration 0005 (the term and
      // subscription columns); effectiveTier() folds them into one tier.
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();
    if (error || !data) return null;
    const t = effectiveTier(data);
    setTier(t);
    setHasFoundingState(!!data.has_founding);
    setHasSelfReportState(!!data.has_self_report);
    writeTierCache(user.id, t, !!data.has_founding, !!data.has_self_report);
    return { tier: t, hasFounding: !!data.has_founding, hasSelfReport: !!data.has_self_report };
  }, [user]);

  // Entitlement follows the session: fetch on sign-in / account switch; a
  // signed-out visitor is free tier (the account owns the unlock, not the
  // device). Async so state updates happen in the callback, not the effect body.
  useEffect(() => {
    let active = true;
    (async () => {
      await Promise.resolve(); // yield — no synchronous setState in the effect
      if (!active) return;
      if (!user) {
        setTier('free');
        setHasFoundingState(false);
        setHasSelfReportState(false);
        try { localStorage.removeItem(TIER_CACHE_KEY); } catch { /* ignore */ }
        return;
      }
      const cached = readTierCache(user.id);
      if (cached) {
        setTier(cached.tier);
        setHasFoundingState(!!cached.hasFounding);
        setHasSelfReportState(!!cached.hasSelfReport);
      }
      refreshEntitlements();
    })();
    return () => { active = false; };
  }, [user, refreshEntitlements]);

  // Entitlements re-sync whenever the app regains focus (INF_01 §4.2b):
  // the buyer pays in a separate checkout tab, switches back, and the app
  // unlocks without any redirect — also keeps a second device fresh after a
  // purchase elsewhere. Throttled: at most one row-read per 10s of refocus.
  useEffect(() => {
    if (!user || typeof window === 'undefined') return;
    let last = 0;
    const onWake = () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      const now = Date.now();
      if (now - last < 10_000) return;
      last = now;
      refreshEntitlements();
    };
    window.addEventListener('focus', onWake);
    document.addEventListener('visibilitychange', onWake);
    return () => {
      window.removeEventListener('focus', onWake);
      document.removeEventListener('visibilitychange', onWake);
    };
  }, [user, refreshEntitlements]);

  // Day rollover: the calculator bakes "today" into the chart, so a PWA left
  // open past midnight (no reload → loadInitialChart never re-runs) would keep
  // serving yesterday's flow day. Recompute on the same wake triggers as the
  // entitlement refresh whenever the calendar date has changed.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let computedDay = new Date().toDateString();
    const onWake = () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
      const today = new Date().toDateString();
      if (today === computedDay) return;
      computedDay = today;
      if (chart && isCompleteBirthData(birthData)) setChart(computeChart(birthData));
    };
    window.addEventListener('focus', onWake);
    document.addEventListener('visibilitychange', onWake);
    return () => {
      window.removeEventListener('focus', onWake);
      document.removeEventListener('visibilitychange', onWake);
    };
  }, [chart, birthData]);

  // Merge partial updates, e.g. updateBirthData({ year: 1991 })
  const updateBirthData = useCallback((patch) => {
    setBirthData((prev) => ({ ...prev, ...patch }));
  }, []);

  // Persist birthData + chart so a refresh / deep-link restores the session (B-4).
  useEffect(() => {
    try { localStorage.setItem(BIRTH_KEY, JSON.stringify(birthData)); } catch { /* storage unavailable (private mode) — ignore */ }
  }, [birthData]);
  useEffect(() => {
    try {
      if (chart) localStorage.setItem(CHART_KEY, JSON.stringify({ engineVersion: ENGINE_VERSION, computedOn: new Date().toDateString(), flow: FLOW_MODE, chart }));
      else localStorage.removeItem(CHART_KEY);
    } catch { /* storage unavailable (private mode) — ignore */ }
  }, [chart]);

  const resetFlow = useCallback(() => {
    setBirthData(INITIAL_BIRTH_DATA);
    setChart(null);
    setDayMasterChange(null);
    try { localStorage.removeItem(BIRTH_KEY); localStorage.removeItem(CHART_KEY); localStorage.removeItem(DM_CHANGE_KEY); } catch { /* storage unavailable (private mode) — ignore */ }
  }, []);

  const value = useMemo(
    () => ({
      birthData, updateBirthData, setBirthData,
      dayMasterChange, dismissDayMasterChange,
      chart, setChart,
      tier, setTier,
      hasSelfReport, purchaseSelfReport, setHasSelfReport,
      hasFounding, refreshEntitlements,
      compatResult, setCompatResult,
      resetFlow,
    }),
    [dayMasterChange, dismissDayMasterChange, birthData, chart, tier, hasSelfReport, hasFounding, refreshEntitlements, compatResult, purchaseSelfReport, setHasSelfReport, updateBirthData, resetFlow]
  );

  return <ChartContext.Provider value={value}>{children}</ChartContext.Provider>;
}

export function useChart() {
  const ctx = useContext(ChartContext);
  if (!ctx) {
    throw new Error('useChart must be used inside <ChartProvider>');
  }
  return ctx;
}

// Derive the gender value to send into calculateBaziChart().
// - 'male'   → calculator's "male" + Yang polarity flow
// - 'female' → calculator's "female" + Yin polarity flow
// - 'prefer-not' → driven by the explicit polarity chosen on Step 6A:
//     'yang' → treat as male, 'yin' → treat as female.
//     Defaults to male (Yang) if no choice was made.
export function resolveGenderForCalc(birthData) {
  if (birthData.gender === 'male') return 'male';
  if (birthData.gender === 'female') return 'female';
  if (birthData.gender === 'prefer-not') {
    return birthData.polarity === 'yin' ? 'female' : 'male';
  }
  return 'male';
}

// Resolve the hour to pass into calculateBaziChart():
// - Exact hour (0–23): returned as-is
// - Approximate window: use the midpoint of the selected 4-hour window
// - Unknown: 12 (midday) for the display pillar only; pass
//   resolveHourUnknownForCalc() too, so the calculator scores three pillars
//   (DES_04 §22). Callers read birthData.hourUnknown to suppress hour display.
const WINDOW_MIDPOINTS = {
  'late-night': 1,   // 11pm–3am window centered at 1am
  'early':      5,   // 3am–7am centered at 5am
  'morning':    9,   // 7am–11am centered at 9am
  'midday':     13,  // 11am–3pm centered at 1pm
  'afternoon':  17,  // 3pm–7pm centered at 5pm
  'evening':    21,  // 7pm–11pm centered at 9pm
};
export function resolveHourForCalc(birthData) {
  if (birthData.hour != null) return birthData.hour;
  if (birthData.hourWindow) return WINDOW_MIDPOINTS[birthData.hourWindow] ?? 12;
  return 12;
}
// True when no exact hour was given: the calculator then scores three pillars
// and leaves the hour out (E3, owner 2026-10-22). With ENG7 (owner A, 2026-12-04)
// a window counts as no exact hour too: its midpoint sits on a 时辰 boundary, so
// scoring it let the birthplace pick the pillar. Before ENG7 a window is scored
// from its midpoint. The Almanac reads the same answer (isHourUnknown below).
export function resolveHourUnknownForCalc(birthData) {
  return birthData.hour == null && (ENG7 || !birthData.hourWindow);
}
// For pages that read hour landings from the chart: whether the hour pillar was scored.
export const isHourUnknown = (birthData) => !!birthData && (!!birthData.hourUnknown || (ENG7 && birthData.hour == null && !!birthData.hourWindow));

// ── LOCATION → longitude resolution ───────────────────────────────────────
// DES_04 §7 Step 5 + §22: if the user picked a geocoded suggestion we get an
// exact longitude. If they typed something freeform we try a small
// well-known-city lookup; anything unrecognised falls back silently to
// Beijing longitude (120°E, the traditional BaZi standard).
const BEIJING_LONGITUDE = 120; // 120° E — the canonical fallback

const WELL_KNOWN_CITIES = {
  beijing:    116.4,
  shanghai:   121.5,
  guangzhou:  113.3,
  chengdu:    104.1,
  hongkong:   114.2,
  newyork:    -74.0,
  'new york': -74.0,
  losangeles: -118.2,
  london:       0.0,
  tokyo:      139.7,
  paris:        2.3,
  sydney:     151.2,
  berlin:      13.4,
  toronto:    -79.4,
  singapore:  103.8,
};

// ── LOCATION → the birth clock's offset from UTC (ENG4, owner 2026-12-03) ────
// The calculator reads the birth clock in the birthplace's own zone. A geocoded place carries its time zone
// (services/geocoding.js), and the offset is read for the birth date itself, so summer time and a country's
// older offsets are counted. Returns minutes east of UTC, or undefined when the zone is not known: the
// calculator then reads the clock as UTC+8, as it always did. The offset is worked out here and passed in,
// so the engine stays free of the device's clock and zone data (DEV_03 C4).
const WELL_KNOWN_ZONES = {
  beijing: 'Asia/Shanghai', shanghai: 'Asia/Shanghai', guangzhou: 'Asia/Shanghai', chengdu: 'Asia/Shanghai',
  hongkong: 'Asia/Hong_Kong', newyork: 'America/New_York', 'new york': 'America/New_York',
  losangeles: 'America/Los_Angeles', london: 'Europe/London', tokyo: 'Asia/Tokyo', paris: 'Europe/Paris',
  sydney: 'Australia/Sydney', berlin: 'Europe/Berlin', toronto: 'America/Toronto', singapore: 'Asia/Singapore',
};
export function resolveUtcOffsetForCalc(birthData) {
  const loc = birthData?.location;
  if (!loc) return undefined;
  let zone = typeof loc === 'object' ? loc.timezone : null;
  if (!zone) {
    const str = (typeof loc === 'string' ? loc : loc.name || '').toLowerCase();
    zone = Object.entries(WELL_KNOWN_ZONES).find(([key]) => str.includes(key))?.[1];
  }
  return utcOffsetMinutesAt(zone, birthData.year, birthData.month, birthData.day, resolveHourForCalc(birthData));
}

/**
 * Returns a numeric longitude (negative west of Greenwich) for the calculator,
 * or `BEIJING_LONGITUDE` if the location can't be resolved.
 * Accepts either an object `{ longitude: number }` or a freeform string.
 */
export function resolveLongitudeForCalc(birthData) {
  const loc = birthData?.location;
  if (!loc) return BEIJING_LONGITUDE;

  // 1. Geocoded suggestion with a numeric longitude.
  if (typeof loc === 'object' && typeof loc.longitude === 'number') {
    return loc.longitude;
  }

  // 2. Freeform string: try the well-known city fallback.
  const str = (typeof loc === 'string' ? loc : loc.name || '').toLowerCase();
  for (const [key, lon] of Object.entries(WELL_KNOWN_CITIES)) {
    if (str.includes(key)) return lon;
  }

  return BEIJING_LONGITUDE;
}

/**
 * Convenience: returns the display string for the user's location, whether
 * stored as a geocoded object or freeform text.
 */
export function resolveLocationName(birthData) {
  const loc = birthData?.location;
  if (!loc) return '';
  if (typeof loc === 'string') return loc;
  return loc.name || '';
}
