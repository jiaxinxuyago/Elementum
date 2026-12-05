// ─────────────────────────────────────────────────────────────────────────────
// INFRA · the parts of Sentry the app uses (CR-1 k, 2026-12-05)
// ─────────────────────────────────────────────────────────────────────────────
// monitoring.js loads this file as its own chunk. Named imports let the build
// leave out the rest of @sentry/browser (session replay, feedback, tracing),
// which the namespace import of the whole package used to carry.
// ─────────────────────────────────────────────────────────────────────────────
export { init, captureException } from '@sentry/browser';
