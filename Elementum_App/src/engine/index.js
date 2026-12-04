// ─────────────────────────────────────────────────────────────────────────────
// ENGINE · public API barrel
// ─────────────────────────────────────────────────────────────────────────────
// BaZi calculation, the computational core. No dependency on contract or UI.
// compatibility.js, dayMetrics.js and functionMetrics.js import ../content/
// (known gap, see PM_02 CR-1). Consumers import this barrel by relative path
// (`../engine/index.js`), never an engine source file.
//
// Verified collision-free, so each module is re-exported wholesale.
// ─────────────────────────────────────────────────────────────────────────────

export * from './calculator.js';       // chart calc, ten-gods, patterns, bands, constants
export * from './buildEnergyChart.js';  // energy-chart assembly for the reading UI
export * from './compatibility.js';     // pair compatibility scoring
export * from './compatMetrics.js';     // the relationship measures (MET draft, dev build only)
export * from './dominanceWheel.js';    // dominance-wheel geometry + rules
export * from './energyRoles.js';       // energy-role classification
export * from './temporal.js';          // day/month/year temporal projections
export * from './stemPinyin.js';        // stem → pinyin romanization (canonical)
