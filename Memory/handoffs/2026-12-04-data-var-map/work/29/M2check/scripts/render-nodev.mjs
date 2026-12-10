// G5 value proof for JSX: a static render of the Reading and Guidance screens, through a vite SSR server of one tree.
//   NODE_ENV=production node render.mjs <Elementum_App> live <out.jsonl> [cases]
//   NODE_ENV=development VITE_DEVTOOLS=1 node render.mjs <Elementum_App> dev <out.jsonl> [cases]
// For each of the 27 cases of tools/qa-words-same.mjs (read from its source), each tier, and a list of screen states,
// JourneyStage is rendered to static markup (react-dom/server) with its first state set from outside. The harness
// changes, in memory and the same for every tree, only: useChart and useUpgrade read a stub when one is set, and every
// `const [x, setX] = useState(init)` of the journey files takes its initial value from the state list when it names x.
// A render that throws is recorded with its message. Each line holds the key, the sha1 of the markup, the sha1 of its text
// (the markup with the separators React writes between two text nodes taken out) and its length. FULL=<regex> also
// writes the markup of the keys it matches. The same clock for every case: its day at 10:00 Shanghai.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import crypto from 'node:crypto';
const [APPARG, DESIGN, OUT, ONLY] = process.argv.slice(2); const APP = path.resolve(APPARG); const FULL = process.env.FULL ? new RegExp(process.env.FULL) : null;
if ((DESIGN === 'live') !== (process.env.NODE_ENV === 'production')) throw new Error('live runs with NODE_ENV=production, dev with development');
process.chdir(APP);
const RealDate = Date; let NOW = RealDate.UTC(2026, 11, 7, 2, 0, 0);
globalThis.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(NOW); } static now() { return NOW; } };
const setDay = (iso) => { const [y, m, d] = iso.split('-').map(Number); NOW = RealDate.UTC(y, m - 1, d, 2, 0, 0); };
const store = new Map(); globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear() };
const STATE_FILES = /src\/components\/(journey|reading)\/[^/]+\.jsx$/;
const harness = {
  name: 'g5-harness', enforce: 'pre',
  transform(code, id) {
    if (id.endsWith('/src/store/chartContext.jsx')) return code.replace('export function useChart() {\n  const ctx = useContext(ChartContext);', 'export function useChart() {\n  const ctx = globalThis.__G5_CTX || useContext(ChartContext);') + '\nexport { computeChart as __g5compute };\n';
    if (process.env.NODEV && /\/src\/content\/readingContentDev\.js$/.test(id)) { const out = code.replace(/import DEV from [^\n]*\n/, '').replace(/export const unit = [^\n]*/, 'export const unit = readingContent.unit;'); if (out === code || /joinPart\(readingContent/.test(out)) throw new Error('nodev: the door was not as expected'); globalThis.__NODEV_HIT = (globalThis.__NODEV_HIT || 0) + 1; return out; }
    if (id.endsWith('/src/components/dashboard/UpgradeModal.jsx')) return code.replace('export function useUpgrade() {\n  const ctx = useContext(UpgradeContext);', 'export function useUpgrade() {\n  const ctx = globalThis.__G5_UPG || useContext(UpgradeContext);');
    if (STATE_FILES.test(id)) {
      const f = path.basename(id, '.jsx'); let n = 0;
      const out = code.replace(/const \[(\w+), (\w+)\] = useState\(/g, (all, a, b) => { n++; return `const [${a}, ${b}] = __g5us('${f}.${a}', `; });
      if (!n) return null;
      return `import { useState as __g5u } from 'react';\nconst __g5us = (k, init) => __g5u(globalThis.__G5_INIT && k in globalThis.__G5_INIT ? globalThis.__G5_INIT[k] : init);\n${out}`;
    }
    return null;
  },
};
const { createServer } = await import(path.join(APP, 'node_modules/vite/dist/node/index.js'));
const server = await createServer({ root: APP, configFile: path.join(APP, 'vite.config.js'), server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] }, ssr: { external: true }, define: { __DP_BUILD__: DESIGN === 'dev' ? 'true' : 'false' }, plugins: [harness] });
const req = createRequire(path.join(APP, 'package.json')); const { renderToString: renderToStaticMarkup } = req('react-dom/server'); const React = req('react');
// renderToString, not renderToStaticMarkup: it writes <!-- --> between two text nodes, so a text node split otherwise is seen
const origErr = console.error; const consoleLines = new Map(); console.error = (...a) => { const k = a.map(String).join(' ').slice(0, 300); consoleLines.set(k, (consoleLines.get(k) || 0) + 1); };
console.warn = console.error;
const L = (p) => server.ssrLoadModule(p);
const CC = await L('/src/store/chartContext.jsx');
const JS = (await L('/src/components/journey/JourneyStage.jsx')).default;
const DS = await L('/src/designPass.js');
// the leaves JourneyStage draws only on a switch that is off (DOMAINS_V2): rendered by themselves, with the same inputs
const JD = await L('/src/components/journey/journeyData.js'); const ENG = await L('/src/engine/index.js');
const { buildIdentity } = await L('/src/components/reading/identity.js'); const { STEM_CARD_DATA } = await L('/src/content/index.js');
const { resolvePositions } = await L('/src/components/reading/positionsResolve.js'); const { resolveDomains } = await L('/src/components/reading/domainsResolve.js');
const { DOMAINS_CONTENT } = await L('/src/content/domains.js'); const DV = await L('/src/components/journey/DomainsViews.jsx');
if (DS.DP2 !== (DESIGN === 'dev')) throw new Error(`DP2 is ${DS.DP2} in a ${DESIGN} run`);
const toolSrc = fs.readFileSync(path.join(APP, 'tools', 'qa-words-same.mjs'), 'utf8');
const base = Function(`return (${/const BASE_BIRTH = (\{[^\n]*\});/.exec(toolSrc)[1]})`)(); const DAY = /const DAY = '([^']+)';/.exec(toolSrc)[1];
const block = toolSrc.slice(toolSrc.indexOf('const CASES = ['), toolSrc.indexOf('].map(([id, birth, day = DAY])'));
let CASES = [];
for (const m of block.matchAll(/\['([^']+)', (\{[^}]*\})(?:, '(\d{4}-\d{2}-\d{2})')?\]/g)) CASES.push({ id: m[1], birth: { ...base, ...Function(`return (${m[2]})`)() }, day: m[3] || DAY });
if (CASES.length !== 27) throw new Error(`read ${CASES.length} cases, not 27`);
if (ONLY) CASES = CASES.filter((c) => ONLY.split(',').includes(c.id));
const EL = ['wood', 'fire', 'earth', 'metal', 'water']; const DOMS = ['Wealth', 'Health', 'Career', 'Love', 'Family', 'Social', 'Mind', 'Growth'];
const S = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [`JourneyStage.${k}`, v]));
const states = (tier) => [
  ['album', S({ screen: 'catalogue' })],
  ...EL.map((e) => [`sheet ${e}`, S({ screen: 'catalogue', sheetEl: e })]),
  ['share', S({ screen: 'catalogue', showShare: true })],
  ['manual', S({ screen: 'catalogue', manualOpen: true })],
  ...['cond', 'cat', 'fric'].map((f) => [`foot ${f}`, S({ screen: 'catalogue', manualOpen: true, fnOpen: f })]),
  ...EL.map((e) => [`element ${e}`, S({ screen: 'element', elOpen: e })]),
  ...EL.flatMap((e) => ['mech', 'fn', 'dom'].map((s) => [`elsec ${e} ${s}`, S({ screen: 'elsec', elOpen: e, elSec: s })])),
  ...EL.map((e) => [`keyword ${e}`, S({ screen: 'element', elOpen: e, kwOpen: { word: 'Steady', text: 'A planted word.', pole: 'friction', fnLabel: 'Body', fnKey: 'body', elName: 'Wood' } })]),
  ['run', S({ screen: 'run' })], ['daymaster', S({ screen: 'daymaster' })], ['gcat', S({ screen: 'gcat' })],
  ...['domains', 'chapters', 'stars', 'blueprint'].map((d) => [`section ${d}`, S({ screen: d })]),
  ...DOMS.map((d) => [`domain ${d}`, S({ screen: 'domain', domOpen: d })]),
  ...DOMS.flatMap((d) => [1, 2].map((t) => [`domain ${d} tab ${t}`, { ...S({ screen: 'domain', domOpen: d }), 'DepthViews.tab': t }])),
  ['chapters full', { ...S({ screen: 'catalogue' }), 'ChaptersViews.full': true, 'ChaptersViews.fullPick': true }],
  ...DOMS.map((d) => [`domain ${d} from element`, S({ screen: 'domain', domOpen: d, domFrom: 'element', elOpen: 'fire' })]),
].map(([k, s]) => [k, s, tier]);
const noop = () => {};
// the markup with the separators taken out only inside the seat head of the live domain page (DepthViews.jsx:307), the one
// line G5 prints as other text nodes: two renders with this hash equal differ in nothing else
const seatHeadOnly = (x) => x.replace(/(<span class="dp-stepey dp-stephead">)(.*?)(<\/span>)/g, (a, o, t, c) => o + t.replaceAll('<!-- -->', '') + c);
const h = (x) => crypto.createHash('sha1').update(x).digest('hex').slice(0, 16);
const PROPS = { onOpenRoute: noop, onOpenGuidance: noop, onDone: noop, onOpenDayMaster: noop, onOpenCodex: noop, onDiscoverHour: noop, onBirthChart: noop, onOpenToday: noop, onOpenCompat: noop };
const out = fs.createWriteStream(OUT); let n = 0, errs = 0; const t0 = performance.now();
for (const c of CASES) {
  setDay(c.day); store.clear();
  const chart = CC.__g5compute(c.birth);
  for (const tier of ['free', 'seeker', 'advisor']) {
    globalThis.__G5_CTX = { chart, birthData: c.birth, tier, hasSelfReport: false, hasFounding: false, dayMasterChange: null };
    globalThis.__G5_UPG = { openUpgrade: noop, closeUpgrade: noop };
    for (const [k, init, t, more] of [...states(tier), ['reveal', S({ storyOn: true }), tier, { reveal: true }], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [`reveal story ${i}`, S({ storyOn: true, storyStart: i }), tier, { reveal: true }])]) {
      globalThis.__G5_INIT = init; const key = `${c.id}|${t}|${k}`; let html;
      try { html = renderToStaticMarkup(React.createElement(JS, { ...PROPS, ...(more || {}) })); } catch (e) { html = `THREW ${e && e.message}`; errs++; }
      out.write(JSON.stringify([key, h(html), h(html.replaceAll('<!-- -->', '')), html.length, html.startsWith('THREW') ? 1 : 0, h(seatHeadOnly(html)), ...(FULL && FULL.test(key) ? [html] : [])]) + '\n'); n++;
    }
    globalThis.__G5_INIT = null;
    const ec = ENG.buildEnergyChart(chart); const identity = buildIdentity(chart, STEM_CARD_DATA[chart.dayMaster.stem], c.birth);
    const m = JD.buildJourneyModel({ chart, ec, identity, card: STEM_CARD_DATA[chart.dayMaster.stem] }); const hu = !!(c.birth.hourUnknown || c.birth.hourWindow);
    const positions = resolvePositions(chart, hu); const dm = resolveDomains(chart, positions, DOMAINS_CONTENT, { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])) });
    const Use = ({ id, className }) => React.createElement('svg', { className, viewBox: '0 0 24 24' }, React.createElement('use', { href: `#jny-${id}` }));
    const DOM = new Proxy({}, { get: (t, k) => `dom-${String(k).toLowerCase()}` });
    const leaves = [['DomainsHub', DV.DomainsHub, { dm, positions, onOpen: noop, onDiscoverHour: noop, Use, DOM }],
      ...dm.pages.map((page) => [`DomainPage ${page.domain}`, DV.DomainPage, { page, dm, positions, tier, onUpgrade: noop, onDiscoverHour: noop, Use, DOM }]),
      ...['wood', 'fire', 'earth', 'metal', 'water'].map((el) => [`DomainTiles ${el}`, DV.DomainTiles, { dm, el, elName: el, onOpen: noop, Use, DOM }])];
    for (const [k, C, props] of leaves) {
      const key = `${c.id}|${tier}|leaf ${k}`; let html;
      try { html = renderToStaticMarkup(React.createElement(C, props)); } catch (e) { html = `THREW ${e && e.message}`; errs++; }
      out.write(JSON.stringify([key, h(html), h(html.replaceAll('<!-- -->', '')), html.length, html.startsWith('THREW') ? 1 : 0, h(seatHeadOnly(html)), ...(FULL && FULL.test(key) ? [html] : [])]) + '\n'); n++;
    }
  }
}
await new Promise((r) => out.end(r));
console.error = origErr;
fs.writeFileSync(OUT.replace(/\.jsonl$/, '') + '.console.json', JSON.stringify([...consoleLines].sort((a, b) => b[1] - a[1]), null, 1));
console.log(`nodev door replaced ${globalThis.__NODEV_HIT || 0} times. ${DESIGN}: ${n} renders, ${errs} threw, ${consoleLines.size} distinct console lines, ${((performance.now() - t0) / 1000).toFixed(0)} s`);
await server.close();
