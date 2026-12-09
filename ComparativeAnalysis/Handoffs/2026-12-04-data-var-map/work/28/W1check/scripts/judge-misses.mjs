// judge-misses.mjs <main (L0) worktree> <stack worktree> <trace.json> ... : every miss of the traces, judged by script.
// A miss is traced back to the place main's OLD code read: the station key in hand when unit() missed (the key of
// main's generated modules), or for the three tables read with no key, the cell of main's typed table. Verdicts:
//   nothing on main   main's old module or table holds nothing at that place either: an expected probe
//   MAIN HOLDS A WORD main's old code holds words there and the stack finds none: a must fix
//   not judged        no rule here names main's place for it (listed)
// Run under --import register-trace.mjs so a key can be asked again and its addresses read.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [MAIN, WT, ...TRACES] = process.argv.slice(2);
const m = (p) => import(pathToFileURL(path.join(path.resolve(MAIN), 'Elementum_App/src', p)).href);
const w = (p) => import(pathToFileURL(path.join(path.resolve(WT), 'Elementum_App/src', p)).href);
const { DEPTH_UNITS } = await m('content/depth.js'); const { STAR_UNITS } = await m('content/depthStars.js');
const { ENERGY_CHAPTER_UNITS } = await m('content/depthChaptersEnergy.js'); const { ALMANAC_UNITS } = await m('content/almanac.js');
const { YEAR_UNITS } = await m('content/year.js'); const { DOMAINS_CONTENT: DC } = await m('content/domains.js');
const { PAIR_CELLS } = await m('content/pairs.js'); const POS = await m('content/positions.js'); const JD = await m('components/journey/journeyData.js');
const SU = await w('components/reading/stationUnits.js'); const AR = await w('components/dashboard/almanac/almanacResolve.js'); const YR = await w('components/dashboard/almanac/yearResolve.js');
const GOD_ID = { 比肩: 'bijian', 劫财: 'jiecai', 食神: 'shishen', 伤官: 'shangguan', 偏财: 'piancai', 正财: 'zhengcai', 七杀: 'qisha', 正官: 'zhengguan', 偏印: 'pianyin', 正印: 'zhengyin' };
const ID_GOD = Object.fromEntries(Object.entries(GOD_ID).map(([zh, id]) => [id, zh]));
const DEPTH = { ...DEPTH_UNITS, ...STAR_UNITS };
const builds = (k) => /^ENERGY \w+ · year\.|^TEMPLATED tpl_almanac · (ground|land\.year)\./.test(k);
// what main's resolvers read for a station key (depthResolve.js, chaptersResolve.js, domainsResolve.js on main)
function oldStation(k) {
  let x;
  if (k in DEPTH) return DEPTH[k]; if (k in ENERGY_CHAPTER_UNITS) return ENERGY_CHAPTER_UNITS[k]; if (builds(k) && k in ALMANAC_UNITS) return ALMANAC_UNITS[k];
  if ((x = /^POSITION (\w+) · domain_climb\.(\w+)\.(\w+)$/.exec(k))) return DC.seats[x[1]]?.domains?.[x[2]]?.[x[3]];
  if ((x = /^GOD (\w+) · decade_lines\.(\w+)\.(\w+)\.(\w+)$/.exec(k))) return DC.decades[ID_GOD[x[1]]]?.[x[2]]?.[x[3]]?.[x[4]];
  if ((x = /^TG_PATTERN (\w+) · domain_lines\.(\w+)$/.exec(k))) return DC.patterns[x[1]]?.readings?.[x[2]];
  if ((x = /^TG_PATTERN (\w+) · fused_line$/.exec(k))) return DC.patterns[x[1]]?.fused_line;
  if ((x = /^TEMPLATED tpl_domains · domain_gaps\.(\w+)\.(\w+)$/.exec(k))) return DC.gaps[x[1]]?.[x[2]];
  if ((x = /^TEMPLATED tpl_domains · domain_note\.(\w+)\.(\w+)$/.exec(k))) return DC.notes[x[1]]?.[x[2]];
  if ((x = /^TEMPLATED tpl_domains · (domain_\w+)\.(\w+)$/.exec(k))) return DC[{ domain_unruled: 'unruled', domain_unruled_headline: 'unruledHeadline', domain_waiting: 'waiting', domain_waiting_headline: 'waitingHeadline' }[x[1]]]?.[x[2]];
  return undefined;
}
const OLD = { stationWords: oldStation, almanacWords: (k) => ALMANAC_UNITS[k], chapterWords: (k) => ENERGY_CHAPTER_UNITS[k], depthWords: (k) => DEPTH_UNITS[k], yearWords: (k) => YEAR_UNITS[k] };
const HS = '甲乙丙丁戊己庚辛壬癸'; const EB = '子丑寅卯辰巳午未申酉戌亥'; const yearOfPillar = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [HS[i % 10] + EB[i % 12], 1984 + i]));
const signIn = (k) => (k.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [])[0];
// the addresses a key is asked at, read by asking it again under the trace
const ask = { stationWords: (k) => SU.stationWords(k), almanacWords: (k) => AR.almanacWords(k), chapterWords: (k) => AR.chapterWords(k), depthWords: (k) => AR.depthWords(k) };
const asked = (who, key, addr) => {
  const got = []; const keep = globalThis.__TRACE; globalThis.__TRACE = { push: (r) => got.push(r) };
  try { if (who === 'yearWords') { const s = signIn(key); const years = /(^|\.)world(name)?\./.test(key) ? [Number(addr.split(' > ')[2])] : [s ? yearOfPillar[s] : null]; for (const y of years) YR.yearWords(key, Number.isFinite(y) ? y : null); } else ask[who](key); } finally { globalThis.__TRACE = keep; }
  return got.map((r) => r[0]);
};
// the tables the stack reads with no key: main's typed cell for the address
function oldDirect(addr) {
  const [v, , member, form] = addr.split(' > '); let x;
  if (v === 'ELEMENT_PAIR.carry_yin') { x = /^(.+?)[._](catalyst|friction|unrooted|excess|thin|wide|missing|spared)$/.exec(member); return x ? { where: `main pairs.js PAIR_CELLS.${x[1]}.carry_yin.${x[2]}.${form}`, word: PAIR_CELLS[x[1]]?.carry_yin?.[x[2]]?.[form] } : null; }
  if (v === 'ELEMENT_PAIR.mechanism_yin') return { where: `main pairs.js PAIR_CELLS.${member}.mechanism_yin.${form.replace('.', '_')}`, word: PAIR_CELLS[member]?.mechanism_yin?.[form.replace('.', '_')] };
  if (v === 'GOD.adj_catalyst' || v === 'GOD.adj_friction') return { where: `main journeyData.js ${v === 'GOD.adj_catalyst' ? 'ADJ_CATALYST' : 'ADJ_FRICTION'}.${member}[${Number(form) - 1}]`, word: (v === 'GOD.adj_catalyst' ? JD.ADJ_CATALYST : JD.ADJ_FRICTION)[member]?.[Number(form) - 1] };
  if (v === 'POSITION.domains') return { where: `main positions.js POSITION_READINGS.${member}.domains[${Number(form) - 1}]`, word: POS.POSITION_READINGS?.[member]?.domains?.[Number(form) - 1] };
  return null;
}
const rows = new Map();
for (const f of TRACES) { const t = JSON.parse(fs.readFileSync(f, 'utf8')); for (const [k, n] of t.misses) { const [addr, who, key] = k.split('\t'); const id = `${addr}\t${who}\t${key}`; const r = rows.get(id) || { addr, who, key, n: 0, runs: new Set() }; r.n += n; r.runs.add(path.basename(f).replace(/^trace\.|\.json$/g, '')); rows.set(id, r); } }
const tally = {}; const out = []; const byAddr = new Map();
for (const r of rows.values()) {
  let verdict, where, word;
  const keyed = r.who && r.key && OLD[r.who] && asked(r.who, r.key, r.addr).includes(r.addr);
  if (keyed) { word = OLD[r.who](r.key); where = `main, the key ${JSON.stringify(r.key)} of ${{ stationWords: 'depth.js, depthStars.js, depthChaptersEnergy.js, almanac.js or domains.js', almanacWords: 'almanac.js', chapterWords: 'depthChaptersEnergy.js', depthWords: 'depth.js', yearWords: 'year.js' }[r.who]}`; }
  else { const d = oldDirect(r.addr); if (d) ({ where, word } = d); }
  verdict = where === undefined ? 'not judged' : word == null || word === '' ? 'nothing on main' : 'MAIN HOLDS A WORD';
  // a key main holds can be looked for at two addresses (its own cell, then the Almanac's): a miss at the first is a probe when the key is found at the second
  if (verdict === 'MAIN HOLDS A WORD' && keyed && r.who !== 'yearWords') { const now = ask[r.who](r.key); if (now === word) verdict = 'nothing at this address, the key is found at its other address with main\'s words'; }
  const variable = r.addr.split(' > ')[0]; const kk = `${verdict} | ${variable}`; tally[kk] = (tally[kk] || 0) + 1;
  out.push({ ...r, runs: [...r.runs].join(','), verdict, where, word });
  const a = byAddr.get(r.addr) || new Set(); a.add(verdict); byAddr.set(r.addr, a);
}
const count = (v) => out.filter((r) => r.verdict === v).length;
console.log(`${out.length} misses by address and key (${byAddr.size} distinct addresses) in ${TRACES.length} traces`);
for (const v of [...new Set(out.map((r) => r.verdict))]) console.log(`  ${String(count(v)).padStart(6)}  ${v}`);
console.log('\nby verdict and variable:'); for (const [k, n] of Object.entries(tally).sort()) console.log(`  ${String(n).padStart(6)}  ${k}`);
const badOnes = out.filter((r) => r.verdict === 'MAIN HOLDS A WORD' || r.verdict === 'not judged');
if (badOnes.length) { console.log('\nMAIN HOLDS A WORD, or not judged:'); for (const r of badOnes.slice(0, 80)) console.log(`  [${r.verdict}] ${r.addr}  (asked by ${r.who || 'a direct read'}${r.key ? ` for ${r.key}` : ''}; runs ${r.runs})${r.word ? `  main: ${JSON.stringify(r.word).slice(0, 100)}` : ''}`); }
// the sample: the first and the middle miss of every variable met by a run of resolvers (not the stray keys of g3keys alone)
console.log('\nthe sample (two a variable, from runs of pages and tables):');
const seen = {}; const pool = out.filter((r) => r.runs !== 'g3keys').sort((a, b) => (a.addr < b.addr ? -1 : 1)); const per = {}; for (const r of pool) (per[r.addr.split(' > ')[0]] ||= []).push(r);
let i = 0; for (const [v, list] of Object.entries(per)) for (const r of [list[0], list[Math.floor(list.length / 2)]].filter((x, j, a) => a.indexOf(x) === j)) { i++; console.log(`  ${String(i).padStart(2)}. ${r.addr}\n      asked ${r.n} times in ${r.runs}. ${r.where}: ${r.word == null ? 'nothing there' : JSON.stringify(r.word).slice(0, 80)}. Verdict: ${r.verdict}`); }
process.exit(count('MAIN HOLDS A WORD') ? 1 : 0);
