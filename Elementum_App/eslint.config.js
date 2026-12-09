import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Module boundaries (DEV_03 A1; CR-1 a): see the block that applies them below.
const BARRELS = {
  group: [
    '**/engine/*.js', '!**/engine/index.js',
    '!**/engine/functionMetrics.js', '!**/engine/dayMetrics.js',
    '**/engine/*/*.js', '!**/engine/almanac/index.js', '!**/engine/depth/index.js',
    '!**/engine/almanac/yearSign.js', '!**/engine/almanac/yearReactions.js', '!**/engine/almanac/heluo.js',
    '**/contract/*.js', '!**/contract/index.js',
    '**/infra/*.js', '!**/infra/index.js', '!**/infra/monitoring.js',
    '**/content/reading/*.js', '!**/content/reading/index.js',
    '**/content/archetypeSource.js', '**/content/resolveVariant.js',
    '**/content/tgNames.js', '**/content/dailyGuidance.js',
    '**/content/archetypeCoverage.js', '**/content/stemVariants.js',
    '**/content/selfReportContent.js',
  ],
  message:
    'Cross-chunk deep import. Import from the chunk barrel instead ' +
    '(engine/index.js, engine/almanac/index.js, engine/depth/index.js, ' +
    'contract/index.js, infra/index.js, content/index.js, content/reading/index.js). ' +
    'The kept deep doors are listed in eslint.config.js.',
}

// The whole reading content, which no screen that loads first may import (B26 L0).
const WHOLE_CONTENT = {
  group: ['**/readingContentLoader', '**/readingContentLoader.js', '**/reading-content.json', '**/readingContentDev', '**/readingContentDev.js', '**/reading-content.dev.json'],
  message:
    'A screen that loads first must not pull the whole reading content into the first paint. ' +
    'Read src/content/readingContentEager.js (the early slice, built by tools/build-reading-content.mjs, list EAGER).',
}
const EAGER_FILES = [
  'src/main.jsx', 'src/App.jsx', 'src/designPass.js', 'src/devtools.js', 'src/liveFlags.js',
  'src/store/**', 'src/infra/**', 'src/lib/**', 'src/styles/**', 'src/icons/**', 'src/services/**',
  'src/engine/{index,calculator,buildEnergyChart,compatMetrics,compatibility,dominanceWheel,energyRoles,stemPinyin,temporal}.js',
  'src/engine/almanac/solarTerms*.js',
  'src/components/onboarding/**', 'src/components/{LoadingScreen,ErrorBoundary,DayMasterChangeNote}.jsx',
  'src/components/dashboard/{AuthModal,DashboardShell,PasswordRecoveryModal,UpgradeModal}.jsx',
  'src/components/reading/{ReadingSprite,ReadingTabBar}.jsx', 'src/components/shared/{StemSeal.jsx,viewTurn.js}',
  'src/components/shared/icons/**', 'src/components/guidance/guideName.js',
  'src/components/journey/{Taichi.jsx,mergeFlag.js,v5State.js}',
  'src/content/{compatContent,readingContentEager,readingContentCore}.js',
]

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: { ...globals.browser, __DP_BUILD__: 'readonly' }, // __DP_BUILD__: vite.config.js define
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // House pattern: token/context/icon modules deliberately export
      // components alongside constants and hooks (tokens.jsx, chartContext,
      // Icon.jsx, …). That trades per-file fast-refresh purity for
      // single-source-of-truth files — an accepted cost. allowConstantExport
      // covers the constant cases; allowExportNames can't enumerate ~60
      // mixed exports, so the rule is a warning (visible, non-blocking)
      // rather than an error. DEV_03_Code_Review_Standards §4-A1's hard 0-errors
      // gate is carried by everything else, above all no-restricted-imports.
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  // Node-side files (vite config, dev/QA tooling, workers) run outside the
  // browser — give them node globals so `process` etc. lint cleanly.
  {
    files: ['vite.config.js', 'tools/**/*.{js,mjs}', 'workers/**/*.js', 'showcase/**/*.mjs', '*.mjs'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  // ───────────────────────────────────────────────────────────────────────────
  // Module boundaries (DEV_03 A1; CR-1 a, 2026-12-05). Code outside a chunk
  // imports it through its barrel: engine/index.js, the two engine sub-barrels
  // engine/almanac/index.js and engine/depth/index.js, contract/index.js,
  // infra/index.js, content/reading/index.js, and content/index.js for the files
  // it re-exports. Patterns, not a file list, so a new file is covered at once.
  // Inside a chunk, imports are relative ('./x.js', '../calculator.js') and carry
  // no chunk segment, so they are not matched. The kept deep doors, each named:
  //   · content/*.js other than the barrel's own files: the reading content
  //     modules (positions, ladder, depth …) are imported one by one so each
  //     rides with the screen that needs it (DEV_03 P3)
  //   · engine/functionMetrics.js, engine/dayMetrics.js: they import content
  //     words (CR-1 b). Through the engine barrel they would load that content
  //     with the shell. Remove these two once CR-1 b lands
  //   · engine/almanac/yearSign.js, yearReactions.js, heluo.js: they import the
  //     almanac barrel, so the barrel cannot re-export them without a cycle
  //   · infra/monitoring.js: main.jsx starts it before anything else
  // ───────────────────────────────────────────────────────────────────────────
  {
    files: ['src/**/*.{js,jsx}'],
    rules: { 'no-restricted-imports': ['error', { patterns: [BARRELS] }] },
  },
  // ───────────────────────────────────────────────────────────────────────────
  // The screens that load first (B26 L0, work/21/PLAN.md section 3). App.jsx
  // imports these statically, with the shell and the engine they need, so they
  // are in the first paint. They never import the whole reading content
  // (readingContentLoader.js or reading-content.json, about 1.5 MB in a chunk of
  // its own that loads with the app core): they read readingContentEager.js.
  // The list is the static import graph of main.jsx today. A file that joins it
  // is caught by `node tools/qa-words-same.mjs sizes <dist>` (the start-up load
  // must name no reading-content chunk) even before it is added here.
  // ───────────────────────────────────────────────────────────────────────────
  {
    files: EAGER_FILES,
    rules: { 'no-restricted-imports': ['error', { patterns: [BARRELS, WHOLE_CONTENT] }] },
  },
])
