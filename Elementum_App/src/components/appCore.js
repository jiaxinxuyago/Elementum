// ===================================================================
// ELEMENTUM · the app core: the reveal and the nav-bar destinations
// ===================================================================
// One module, so one chunk: the five screens that draw a chart and the
// reading content they read (about 1.3 MB with src/content/). App.jsx
// loads it on demand and warms it while the reader is on Welcome and
// in onboarding, so Welcome paints without it (PERF-1, owner 2026-12-04,
// DEV_03 P3). Add a screen here only if it is a nav-bar destination or
// the reveal. Other screens get their own lazy() in App.jsx.
// ===================================================================
export { default as JourneyStage } from './journey/JourneyStage.jsx';
export { default as TodayScreen } from './dashboard/tabs/TodayScreen.jsx';
export { default as GuidanceScreen } from './dashboard/tabs/GuidanceScreen.jsx';
export { default as CompatScreen } from './dashboard/tabs/CompatScreen.jsx';
export { default as ProfileScreen } from './dashboard/tabs/ProfileScreen.jsx';
