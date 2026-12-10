// G4 value proof for JSX: a static render (react-dom/server) of the screens of J4, through a vite SSR server of one tree.
//   NODE_ENV=production node jsxproof.mjs <Elementum_App> live <out.json>
//   NODE_ENV=development VITE_DEVTOOLS=1 node jsxproof.mjs <Elementum_App> dev <out.json>
//   WITHHELD=1 ...                  the same with the dev only part not joined, as the live build stands
//   node jsxproof.mjs --compare <a.json> <b.json>
// The harness changes, in memory and the same for every tree, only: useChart, useUpgrade and useAuth read a stub when one
// is set, every `const [x, setX] = useState(init)` of the J4 files takes its first value from the case when it names x,
// and ChartResonanceScreen.jsx exports its resolve(). Fixed props and invented births only. The markup is compared whole:
// the separators React writes between two text nodes are part of it, so a line printed as other pieces differs.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const A = process.argv.slice(2);
if (A[0] === '--compare') {
  const a = JSON.parse(fs.readFileSync(A[1], 'utf8')); const b = JSON.parse(fs.readFileSync(A[2], 'utf8'));
  const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])]; let same = 0; const bad = [];
  for (const k of keys) (a[k] === b[k] ? same++ : bad.push(k));
  for (const k of bad.slice(0, 12)) { const x = a[k] || '', y = b[k] || ''; let i = 0; while (i < x.length && x[i] === y[i]) i++; console.log(`DIFFERS ${k}\n   a: …${x.slice(Math.max(0, i - 80), i + 120)}\n   b: …${y.slice(Math.max(0, i - 80), i + 120)}`); }
  const thrown = keys.filter((k) => String(a[k]).startsWith('THREW') || String(b[k]).startsWith('THREW'));
  console.log(`${keys.length} renders, ${same} the same markup byte for byte, ${bad.length} differ. Renders that threw (either side): ${thrown.length}${thrown.length ? ' ' + thrown.slice(0, 5).join(', ') : ''}`);
  process.exit(bad.length ? 1 : 0);
}
const [APPARG, DESIGN, OUTARG] = A; const APP = path.resolve(APPARG); const OUT = path.resolve(OUTARG);
if ((DESIGN === 'live') !== (process.env.NODE_ENV === 'production')) throw new Error('live runs with NODE_ENV=production, dev with development');
process.chdir(APP);
const RealDate = Date; const NOW = RealDate.UTC(2026, 11, 7, 2, 0, 0);
globalThis.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } };
const store = new Map(); const ls = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear() };
globalThis.localStorage = ls; globalThis.sessionStorage = { ...ls, getItem: () => null };
const MINE = /src\/components\/(dashboard\/(tabs\/CompatB1|CodexScreen|tabs\/ProfileScreen|ChartResonanceScreen|CompatFriendSteps|CompatFriendB1)|journey\/MetricBars|reading\/ReadingPillarChartCard|onboarding\/OnboardingSteps)\.jsx$/;
const harness = {
  name: 'g4-harness', enforce: 'pre',
  transform(code, id) {
    // WITHHELD=1: the tree stands as the live build stands it, the dev only part never joined (work/28/W1/scripts/no-dev-part-hook.mjs)
    if (process.env.WITHHELD && id.endsWith('/src/content/readingContentDev.js')) { const out = code.replace(/import DEV from [^\n]*\n/, '').replace(/export const unit = [^\n]*/, 'export const unit = readingContent.unit;'); if (out === code) throw new Error('the dev door was not as expected'); return out; }
    if (id.endsWith('/src/store/chartContext.jsx')) return code.replace('export function useChart() {\n  const ctx = useContext(ChartContext);', 'export function useChart() {\n  const ctx = globalThis.__G4_CTX || useContext(ChartContext);');
    if (id.endsWith('/src/components/dashboard/UpgradeModal.jsx')) return code.replace('export function useUpgrade() {\n  const ctx = useContext(UpgradeContext);', 'export function useUpgrade() {\n  const ctx = globalThis.__G4_UPG || useContext(UpgradeContext);');
    if (id.endsWith('/src/store/authContext.jsx')) return code.replace(/export function useAuth\(\) \{\n  const ctx = useContext\(AuthContext\);/, 'export function useAuth() {\n  const ctx = globalThis.__G4_AUTH || useContext(AuthContext);');
    if (MINE.test(id)) {
      const f = path.basename(id, '.jsx');
      let out = code.replace(/const \[(\w+), (\w+)\] = useState\(/g, (all, a, b) => `const [${a}, ${b}] = __g4us('${f}.${a}', `);
      out = `import { useState as __g4u } from 'react';\nconst __g4us = (k, init) => __g4u(globalThis.__G4_INIT && k in globalThis.__G4_INIT ? globalThis.__G4_INIT[k] : init);\n${out}`;
      if (f === 'ChartResonanceScreen') out += '\nexport { resolve as __resolve };\n';
      return out;
    }
    return null;
  },
};
const { createServer } = await import(path.join(APP, 'node_modules/vite/dist/node/index.js'));
const server = await createServer({ root: APP, configFile: path.join(APP, 'vite.config.js'), server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] }, ssr: { external: true }, define: { __DP_BUILD__: DESIGN === 'dev' ? 'true' : 'false' }, plugins: [harness] });
const req = createRequire(path.join(APP, 'package.json')); const { renderToString } = req('react-dom/server'); const React = req('react'); const h = React.createElement;
// renderToString writes <!-- --> between two text nodes, so the pieces a line is printed as are compared too
const L = (p) => server.ssrLoadModule(p);
const DS = await L('/src/designPass.js'); if (DS.DP2 !== (DESIGN === 'dev')) throw new Error(`DP2 is ${DS.DP2} in a ${DESIGN} run`);
const ENG = await L('/src/engine/index.js'); const CONTENT = await L('/src/content/index.js');
const births = [];
let seed = 909; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
while (births.length < 24) { const b = { year: 1940 + Math.floor(rnd() * 70), month: 1 + Math.floor(rnd() * 12), day: 1 + Math.floor(rnd() * 28), hour: Math.floor(rnd() * 24), gender: rnd() < 0.5 ? 'female' : 'male', hourUnknown: births.length % 5 === 4 }; if (b.year === 1995 && b.month === 4 && b.day === 29) continue; births.push(b); }
const charts = births.map((b) => ENG.calculateBaziChart({ ...b, longitude: 116.4074, location: 'Beijing' }));
const out = {};
const R = (key, el, init = {}, ctx = null) => {
  globalThis.__G4_INIT = init; globalThis.__G4_CTX = ctx; globalThis.__G4_UPG = { openUpgrade() {}, playWelcomeBack() {} };
  globalThis.__G4_AUTH = { user: null, session: null, signOut() {}, loading: false };
  try { out[key] = renderToString(el); } catch (e) { out[key] = `THREW ${e.message}`; }
};
const noop = () => {};
const ctxOf = (c, b, tier = 'free') => ({ chart: c, tier, birthData: { year: b.year, month: b.month, day: b.day, hour: b.hourUnknown ? null : b.hour, hourUnknown: b.hourUnknown, polarity: c?.dayMaster?.polarity, gender: b.gender, location: { name: 'Beijing', longitude: 116.4074, latitude: 39.9 } }, updateBirthData: noop, setChart: noop, setCompatResult: noop, setTier: noop, hasSelfReport: false });
// 1. the hour finder: the opening page, the three rounds, the result of every set of picks
const CR = await L('/src/components/dashboard/ChartResonanceScreen.jsx');
R('crs intro', h(CR.default, { onBack: noop, onDone: noop }), {}, ctxOf(charts[0], births[0]));
for (const r of [0, 1, 2]) R(`crs round ${r}`, h(CR.default, {}), { 'ChartResonanceScreen.phase': 'rounds', 'ChartResonanceScreen.round': r }, ctxOf(charts[0], births[0]));
for (let i = 0; i < 64; i++) { const picks = [i >> 4, (i >> 2) & 3, i & 3]; R(`crs result ${picks.join('')}`, h(CR.default, {}), { 'ChartResonanceScreen.phase': 'result', 'ChartResonanceScreen.result': CR.__resolve(picks) }, ctxOf(charts[0], births[0])); }
// 2. the chart card, with and without the hour
const CARD = (await L('/src/components/reading/ReadingPillarChartCard.jsx')).default;
for (const hu of [false, true]) for (const codex of [false, true]) R(`card hourUnknown=${hu} codex=${codex}`, h(CARD, { pillars: [], energies: [{ el: 'Wood', presence: 40 }, { el: 'Fire', presence: 60 }], positions: [], patterns: null, hourUnknown: hu, onBack: noop, onDiscoverHour: noop, onOpenChapters: noop, ...(codex ? { onOpenCodex: noop } : {}) }));
// 3. the Codex, every entry open, each tier, the invented charts
const CODEX = (await L('/src/components/dashboard/CodexScreen.jsx')).default;
const ALL = new Set(['fourpillars', 'daymaster', 'fiveelements', 'tengods', 'luckcycles', 'clashescombos', 'voidbranch', 'yinyang']);
charts.forEach((c, i) => { for (const tier of ['free', 'seeker']) R(`codex ${i} ${tier}`, h(CODEX, { onBack: noop }), { 'CodexScreen.open': ALL }, ctxOf(c, births[i], tier)); });
R('codex no chart', h(CODEX, { onBack: noop }), { 'CodexScreen.open': ALL }, { chart: null, tier: 'seeker' });
// 4. the profile, the onboarding step of the current, the two friend forms on that step
const PROFILE = (await L('/src/components/dashboard/tabs/ProfileScreen.jsx')).default;
charts.slice(0, 6).forEach((c, i) => R(`profile ${i}`, h(PROFILE, {}), {}, ctxOf(c, births[i], 'seeker')));
const OB = await L('/src/components/onboarding/OnboardingSteps.jsx');
for (const pol of ['yang', 'yin', null]) R(`onboarding current ${pol}`, h(OB.Step6A_EnergyCurrent, { onBack: noop, onContinue: noop }), {}, { ...ctxOf(charts[1], births[1]), birthData: { polarity: pol } });
const CFS = await L('/src/components/dashboard/CompatFriendSteps.jsx');
for (const pol of ['yang', 'yin', null]) R(`friend steps current ${pol}`, h(CFS.FriendCurrent, { friend: { polarity: pol }, update: noop, onBack: noop, onContinue: noop }));
const CFB = (await L('/src/components/dashboard/CompatFriendB1.jsx')).default;
for (const cur of ['yang', 'yin', null]) R(`friend b1 current ${cur}`, h(CFB, { onExit: noop, onDone: noop }), { 'CompatFriendB1.phase': 'current', 'CompatFriendB1.current': cur, 'CompatFriendB1.friend': { name: 'Rowan', polarity: cur } }, ctxOf(charts[2], births[2]));
// 5. the measures of a function: every level, both poles, the deep view
const MB = await L('/src/components/journey/MetricBars.jsx');
for (const pole of ['friction', 'catalyst']) for (let lv = 1; lv <= 5; lv++) {
  const m = { functionLabel: 'Body', function: 'body', pole, bars: [{ key: 'a', label: 'Grit', kind: 'trait', level: lv }, { key: 'b', label: 'Reach', kind: 'trait', level: 6 - lv }, { key: 's', label: 'Pace', kind: 'style', level: lv, ends: ['Slow', 'Quick'] }] };
  R(`metricbars ${pole} ${lv}`, h(MB.default, { m })); R(`measuredeep ${pole} ${lv}`, h(MB.MeasureDeep, { mt: m, fnLabel: lv % 2 ? 'Body' : null }));
}
// 6. the pair page of the design pass: each view, each tier, the Advisor door open
const CB = (await L('/src/components/dashboard/tabs/CompatB1.jsx')).default;
const nm = (d) => CONTENT.STEM_CARD_DATA[d.stem]?.identity?.archetypeName || `${d.element} Day Master`;
for (let i = 0; i < 12; i++) {
  const u = charts[i], o = charts[(i + 5) % charts.length]; const ud = u.dayMaster, od = o.dayMaster;
  const res = { ...ENG.computeCompatibility({ stem: ud.stem, element: ud.element, polarity: ud.polarity, archetype: nm(ud) }, { stem: od.stem, element: od.element, polarity: od.polarity, archetype: nm(od) }), metrics: ENG.compatMetrics(u, o, { hourUnknownUser: births[i].hourUnknown, hourUnknownOther: births[(i + 5) % 24].hourUnknown }), name: 'Rowan' };
  for (const tier of ['free', 'seeker', 'advisor']) for (const view of ['door', 'reveal', 'fit', 'meas']) for (const why of view === 'meas' && tier === 'advisor' ? [false, true] : [false]) {
    R(`compatb1 ${i} ${tier} ${view} why=${why}`, h(CB, { result: res, tier, onAdd: noop, onUnlock: noop, onUpgradeAdvisor: noop, onOpenCodex: noop }), { 'CompatB1.view': view, 'CompatB1.why': why }, ctxOf(u, births[i], tier));
  }
}
R('compatb1 door no result', h(CB, { result: null, tier: 'free', onAdd: noop }), {}, ctxOf(charts[0], births[0]));
fs.writeFileSync(OUT, JSON.stringify(out, null, 0));
const thrown = Object.entries(out).filter(([, v]) => v.startsWith('THREW'));
console.log(`${DESIGN}: ${Object.keys(out).length} renders written to ${OUT}, ${thrown.length} threw${thrown.length ? ': ' + thrown.slice(0, 6).map(([k, v]) => `${k} (${v.slice(6, 90)})`).join('; ') : ''}`);
await server.close(); process.exit(0);
