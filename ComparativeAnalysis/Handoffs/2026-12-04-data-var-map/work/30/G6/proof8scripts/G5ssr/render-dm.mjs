// G6 S3 value proof for JSX (made from G5's render.mjs, its harness and its 27 cases): ReadingDayMasterCard (deep and not, the condition reading open and not), FnMark FnText and fnKeyIn, MetricBars, rendered to markup through a vite SSR server of one tree.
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
const { DOMAINS_CONTENT } = await L('/src/content/domains.js').catch(() => ({ DOMAINS_CONTENT: null })); /* G6: gone on the head, not read by the resolvers */ const DV = await L('/src/components/journey/DomainsViews.jsx');
if (DS.DP2 !== (DESIGN === 'dev')) throw new Error(`DP2 is ${DS.DP2} in a ${DESIGN} run`);
const toolSrc = fs.readFileSync(path.join(APP, 'tools', 'qa-words-same.mjs'), 'utf8');
const base = Function(`return (${/const BASE_BIRTH = (\{[^\n]*\});/.exec(toolSrc)[1]})`)(); const DAY = /const DAY = '([^']+)';/.exec(toolSrc)[1];
const block = toolSrc.slice(toolSrc.indexOf('const CASES = ['), toolSrc.indexOf('].map(([id, birth, day = DAY])'));
let CASES = [];
for (const m of block.matchAll(/\['([^']+)', (\{[^}]*\})(?:, '(\d{4}-\d{2}-\d{2})')?\]/g)) CASES.push({ id: m[1], birth: { ...base, ...Function(`return (${m[2]})`)() }, day: m[3] || DAY });
if (CASES.length !== 27) throw new Error(`read ${CASES.length} cases, not 27`);
if (ONLY) CASES = CASES.filter((c) => ONLY.split(',').includes(c.id));
const EL = ['wood', 'fire', 'earth', 'metal', 'water']; const DOMS = ['Wealth', 'Health', 'Career', 'Love', 'Family', 'Social', 'Mind', 'Growth'];
const noop = () => {}; const h = (x) => crypto.createHash('sha1').update(x).digest('hex').slice(0, 16);
const RDC = (await L('/src/components/reading/ReadingDayMasterCard.jsx')).default; const FM = await L('/src/components/journey/FnMark.jsx');
const MB = (await L('/src/components/journey/MetricBars.jsx')).default; const RR = await L('/src/components/reading/readingResolve.js');
const Use = ({ id, className }) => React.createElement('svg', { className, viewBox: '0 0 24 24' }, React.createElement('use', { href: `#jny-${id}` }));
const out = fs.createWriteStream(OUT); let n = 0, errs = 0;
const put = (key, f) => { let html; try { html = f(); } catch (e) { html = `THREW ${e && e.message}`; errs++; } out.write(JSON.stringify([key, h(html), h(html.replaceAll('<!-- -->', '')), html.length, html.startsWith('THREW') ? 1 : 0, h(html), ...(FULL && FULL.test(key) ? [html] : [])]) + '\n'); n++; };
for (const c of CASES) {
  setDay(c.day); store.clear();
  const chart = CC.__g5compute(c.birth); const card = STEM_CARD_DATA[chart.dayMaster.stem];
  const ec = ENG.buildEnergyChart(chart); const identity = buildIdentity(chart, card, c.birth);
  const m = JD.buildJourneyModel({ chart, ec, identity, card }); const dx = JD.buildDiagnosisModel(m);
  const reading = RR.resolveDayMasterReading(chart.dayMaster.stem, chart, m?.band) || {};
  for (const deep of [false, true]) for (const open of [false, true]) {
    globalThis.__G5_INIT = { 'ReadingDayMasterCard.open': open };
    put(`${c.id}|card deep=${deep} open=${open}`, () => renderToStaticMarkup(React.createElement(RDC, { dayMaster: ec.dayMaster, archetype: identity.archetype, manifesto: identity.manifesto, overview: card?.identity?.overview, nature: reading.nature || card?.yourNature?.desc, dx, deep, onBack: noop, onBirthChart: noop, onShare: noop, onOpenEnergy: noop, onOpenBlueprint: noop })));
  }
  globalThis.__G5_INIT = null;
  for (const el of Object.keys(m.byEl || {})) { const sc = JD.buildElementScreen(m, el); if (sc?.metrics) put(`${c.id}|metrics ${el}`, () => renderToStaticMarkup(React.createElement(MB, { m: sc.metrics }))); }
  for (const el of Object.keys(m.byEl || {})) { const sc = JD.buildElementScreen(m, el); for (const t of [sc?.fnLabel, sc?.fnReading?.lead, `${sc?.fnLabel} and Mind`]) put(`${c.id}|fntext ${el} ${String(t).slice(0, 20)}`, () => `${FM.fnKeyIn(t)}|${renderToStaticMarkup(React.createElement('p', null, React.createElement(FM.FnText, { text: t, size: 'inline', Use })))}`); }
}
for (const t of ['Body', 'Mind and Order', 'Your Action, then Expression.', 'Bodywork', 'none', '', 'Order Order Body']) put(`fntext fixed ${t}`, () => `${FM.fnKeyIn(t)}|${renderToStaticMarkup(React.createElement('p', null, React.createElement(FM.FnText, { text: t, size: 'mark', Use })))}`);
// MetricBars with a planted function label and none
for (const fl of ['Body', undefined, '']) put(`metrics label ${fl}`, () => renderToStaticMarkup(React.createElement(MB, { m: { functionLabel: fl, function: fl === '' ? 'Mind' : undefined, pole: 'catalyst', bars: [{ key: 'a', kind: 'trait', label: 'Steady', level: 3 }, { key: 'b', kind: 'style', label: 'Pace', level: 2, ends: ['slow', 'fast'] }] } })));
await new Promise((r) => out.end(r)); console.error = origErr;
console.log(`${DESIGN}: ${n} renders, ${errs} threw, ${consoleLines.size} distinct console lines`);
for (const [k, v] of consoleLines) console.log(`console (${v}): ${k.slice(0, 200)}`);
await server.close();
