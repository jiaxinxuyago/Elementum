// B26 G2 proof: stationUnits.js turns every station key the resolvers can name into the words the old generated
// modules held for it (main's depth.js, depthStars.js, depthChaptersEnergy.js, almanac.js, domains.js), and into
// nothing where they held nothing.
//   node proof-keys.mjs <Elementum_App of main> <Elementum_App of the batch>      exit 1 on any difference
import path from 'node:path';
const [MAIN, WT] = process.argv.slice(2).map((p) => path.resolve(p));
const m = (p) => import(path.join(MAIN, 'src', p));
const { DEPTH_UNITS } = await m('content/depth.js'); const { STAR_UNITS } = await m('content/depthStars.js');
const { ENERGY_CHAPTER_UNITS } = await m('content/depthChaptersEnergy.js'); const { ALMANAC_UNITS } = await m('content/almanac.js');
const { DOMAINS_CONTENT: DC } = await m('content/domains.js');
const { stationWords, stationAddresses, withUnwritten } = await import(path.join(WT, 'src/components/reading/stationUnits.js'));
const { readingContent } = await import(path.join(WT, 'src/content/readingContentLoader.js'));

let checks = 0; const bad = [];
const eq = (what, key, got, want) => { checks++; if (got !== want) bad.push(`${what}: ${key}: main ${JSON.stringify(want)?.slice(0, 90)} | loader ${JSON.stringify(got)?.slice(0, 90)}`); };

// 1 · depthResolve.js: UNITS = { ...DEPTH_UNITS, ...STAR_UNITS }
const DEPTH = { ...DEPTH_UNITS, ...STAR_UNITS };
// the 19 units of depth.js no variable of the map claims and no resolver builds (work/19/DESIGN.md section 2): not in the content file
const OBSOLETE = (k) => /^TEMPLATED tpl_depth · (season_job\.|season_need\.none$)/.test(k);
let obsolete = 0;
for (const [k, w] of Object.entries(DEPTH)) { if (OBSOLETE(k)) { obsolete++; eq('depth, obsolete unit', k, stationWords(k), null); } else eq('depth', k, stationWords(k), w); }
// 2 · chaptersResolve.js: CHAPTER_UNITS[k] ?? ALMANAC_UNITS[k], for every key of its own file and every key of the
// Almanac's file of a shape Life Chapters builds (the plain year line and the shared ground line)
const builds = (k) => /^ENERGY \w+ · year\.|^TEMPLATED tpl_almanac · (ground|land\.year)\./.test(k);
for (const [k, w] of Object.entries(ENERGY_CHAPTER_UNITS)) eq('chapters', k, stationWords(k), w);
let borrowed = 0;
for (const [k, w] of Object.entries(ALMANAC_UNITS)) if (builds(k)) { borrowed++; eq('chapters, from the Almanac', k, stationWords(k), ENERGY_CHAPTER_UNITS[k] ?? w); }
// 3 · the domains words (domains.js DOMAINS_CONTENT), by the key the resolvers name each with
const GOD_ID = { 比肩: 'bijian', 劫财: 'jiecai', 食神: 'shishen', 伤官: 'shangguan', 偏财: 'piancai', 正财: 'zhengcai', 七杀: 'qisha', 正官: 'zhengguan', 偏印: 'pianyin', 正印: 'zhengyin' };
let dom = 0;
for (const [id, s] of Object.entries(DC.seats)) for (const [d, u] of Object.entries(s.domains)) for (const [f, w] of Object.entries(u)) { dom++; eq('domains seat', `POSITION ${id} · domain_climb.${d}.${f}`, stationWords(`POSITION ${id} · domain_climb.${d}.${f}`), w); }
for (const [zh, ds] of Object.entries(DC.decades)) for (const [d, poles] of Object.entries(ds)) for (const [pole, ts] of Object.entries(poles)) for (const [t, w] of Object.entries(ts)) { dom++; const k = `GOD ${GOD_ID[zh]} · decade_lines.${d}.${pole}.${t}`; eq('domains decade', k, stationWords(k), w); }
for (const [key, p] of Object.entries(DC.patterns)) { for (const [d, w] of Object.entries(p.readings)) { dom++; const k = `TG_PATTERN ${key} · domain_lines.${d}`; eq('domains pairing', k, stationWords(k), w); } dom++; eq('domains pairing', `TG_PATTERN ${key} · fused_line`, stationWords(`TG_PATTERN ${key} · fused_line`), p.fused_line ?? null); }
for (const [d, gs] of Object.entries(DC.gaps)) for (const [g, w] of Object.entries(gs)) { dom++; const k = `TEMPLATED tpl_domains · domain_gaps.${d}.${g}`; eq('domains gap', k, stationWords(k), w); }
for (const [fam, name] of [['unruled', 'domain_unruled'], ['unruledHeadline', 'domain_unruled_headline'], ['waiting', 'domain_waiting'], ['waitingHeadline', 'domain_waiting_headline']]) for (const [d, w] of Object.entries(DC[fam])) { dom++; const k = `TEMPLATED tpl_domains · ${name}.${d}`; eq('domains ' + fam, k, stationWords(k), w); }
for (const [a, ds] of Object.entries(DC.notes)) for (const [d, w] of Object.entries(ds)) { dom++; const k = `TEMPLATED tpl_domains · domain_note.${a}.${d}`; eq('domains note', k, stationWords(k), w); }

// 4 · the other way: every key the resolvers could name and the old modules do not hold reads as nothing. The keys are
// made from every id and every part the old modules use, crossed family by family.
const all = { ...DEPTH, ...ENERGY_CHAPTER_UNITS };
const ids = (re) => [...new Set(Object.keys(all).map((k) => (re.exec(k) || [])[1]).filter(Boolean))];
const universe = new Set();
const GATES = ['year', 'month', 'day', 'hour']; const TENSES = ['coming', 'now', 'lived']; const DOMS = ['Wealth', 'Health', 'Career', 'Love', 'Family', 'Social', 'Mind', 'Growth'];
for (const s of ids(/^STAR (\w+) ·/)) { universe.add(`STAR ${s} · line`); universe.add(`STAR ${s} · line.arriving`); universe.add(`STAR ${s} · arriving.year`); for (const t of TENSES) { universe.add(`STAR ${s} · arriving.decade.${t}`); for (const g of GATES) universe.add(`STAR ${s} · reading.${g}.${t}`); } }
for (const f of ['help', 'test', 'own']) for (const x of ['', '.lived', '.coming', '.now']) universe.add(`TEMPLATED tpl_stars · star_void.${f}${x}`);
for (const g of Object.values(GOD_ID)) { universe.add(`GOD ${g} · missing`); for (const s of ['shown', 'rooted', 'hidden', 'absent']) universe.add(`GOD ${g} · season_need.${s}`); for (const s of ['plain', 'inside']) universe.add(`GOD ${g} · seen.${s}`); for (const d of DOMS) universe.add(`GOD ${g} · year_domain.${d}`); }
const PINYIN = { 甲: 'jia', 乙: 'yi', 丙: 'bing', 丁: 'ding', 戊: 'wu', 己: 'ji', 庚: 'geng', 辛: 'xin', 壬: 'ren', 癸: 'gui', 子: 'zi', 丑: 'chou', 寅: 'yin', 卯: 'mao', 辰: 'chen', 巳: 'si', 午: 'wu', 未: 'wei', 申: 'shen', 酉: 'you', 戌: 'xu', 亥: 'hai' };
for (const s of '甲乙丙丁戊己庚辛壬癸') for (const b of '子丑寅卯辰巳午未申酉戌亥') universe.add(`SEASON ${PINYIN[s]}.${PINYIN[b]} · reading`);
const structs = ids(/^STRUCTURE (\w+) ·/); const statuses = ['formed', 'strained', 'broken'];
const breakers = [...new Set(Object.keys(DEPTH).map((k) => (/· status\.\w+\.(\w+)/.exec(k) || [])[1]).filter(Boolean))];
const paths = [...new Set(Object.keys(DEPTH).map((k) => (/· status\.\w+\.\w+\.(\w+)/.exec(k) || [])[1]).filter(Boolean))];
for (const s of structs) { universe.add(`STRUCTURE ${s} · reading`); for (const st of statuses) for (const b of breakers) { universe.add(`STRUCTURE ${s} · status.${st}.${b}`); for (const p of paths) universe.add(`STRUCTURE ${s} · status.${st}.${b}.${p}`); } }
const sets = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) sets.push(`${GATES[i]}_${GATES[j]}`);
for (const k of ['bind', 'clash', 'punish', 'harm', 'frame', 'selfpunish', 'repeat']) for (const gs of [...sets, 'year_month_day', 'month_day_hour', 'year_month_hour', 'year_day_hour', 'year_month_day_hour']) for (const x of ['', '.lived', '.coming', '.lived_past', '.now']) universe.add(`TEMPLATED tpl_depth · bond.${k}.${gs}${x}`);
for (const x of ['bond.none_hard', 'bond.none_hard.nohour', 'bridge.season_structure', 'bridge.season_breaker', 'seat.heavy_decade', 'seen.close', 'strongest.one', 'strongest.two', 'strongest.three']) universe.add(`TEMPLATED tpl_depth · ${x}`);
for (const f of ['officer', 'output', 'seal', 'wealth', 'self']) for (const x of ['', '.lived', '.none']) universe.add(`TEMPLATED tpl_depth · rescue.${f}${x}`);
for (const h of ['lu', 'ren', 'none', 'main', 'middle', 'residual', 'own', 'jie', 'passed', 'other']) universe.add(`TEMPLATED tpl_depth · structure_rule.${h}`);
for (const p of ids(/^TG_PATTERN (\w+) ·/).concat(Object.keys(DC.patterns))) universe.add(`TG_PATTERN ${p} · blueprint_line`);
const FNS = ['body', 'mind', 'expression', 'action', 'order']; const DIRS = ['grow', 'release'];
for (const fn of FNS) for (const dir of DIRS) {
  universe.add(`ENERGY ${fn} · chapter_manual.${dir}`);
  for (const g of GATES) for (const t of TENSES) { universe.add(`ENERGY ${fn} · chapter.${g}.${dir}.${t}`); universe.add(`ENERGY ${fn} · chapter.${g}.${dir}.${t}.early`); }
  for (const d of DOMS) { universe.add(`ENERGY ${fn} · chapter_domain.${d}.${dir}`); universe.add(`ENERGY ${fn} · favours.decade.${d}.${dir}`); }
  for (const mo of ['coming', 'now', 'lived', 'early', 'early.now', 'late.coming', 'late.now', 'late.lived', 'teen']) for (const v of ['', '.a', '.b']) universe.add(`ENERGY ${fn} · decade.${dir}.${mo}${v}`);
}
for (const fn of FNS) for (const st of ['core_over', 'core_under', 'core_even', 'even', 'grow', 'heavy', 'need']) for (const x of ['', '.b', '.early', '.b.early']) universe.add(`ENERGY ${fn} · year.${st}${x}`);
for (const r of ['feeds', 'drains', 'presses', 'resists', 'matches']) { universe.add(`TEMPLATED tpl_almanac · ground.${r}`); for (const dir of DIRS) for (const x of ['', '.lived']) for (const v of ['', '.b', '.c']) universe.add(`TEMPLATED tpl_chapters · ground.${r}.${dir}${x}${v}`); for (const x of ['.lived']) universe.add(`TEMPLATED tpl_chapters · ground.${r}${x}`); }
for (const k of ['bind', 'clash', 'punish', 'harm', 'frame', 'repeat']) for (const g of GATES) for (const x of ['', '.late', '.early']) for (const v of ['', '.b']) universe.add(`TEMPLATED tpl_almanac · land.year.${k}.${g}${x}${v}`);
for (const d of DOMS) { for (const g of GATES) universe.add(`TEMPLATED tpl_domains · domain_gaps.${d}.${g}`); for (const f of ['domain_unruled', 'domain_unruled_headline', 'domain_waiting', 'domain_waiting_headline']) universe.add(`TEMPLATED tpl_domains · ${f}.${d}`); universe.add(`TEMPLATED tpl_domains · domain_note.ahead.${d}`); }
for (const x of ['before35', 'from35']) universe.add(`TEMPLATED tpl_domains · domain_note.love.${x}`);
const old = (k) => (OBSOLETE(k) ? null : DEPTH[k] ?? ENERGY_CHAPTER_UNITS[k] ?? (builds(k) ? ALMANAC_UNITS[k] : undefined) ?? domainOld(k) ?? null);
function domainOld(k) {
  let x;
  if ((x = /^TEMPLATED tpl_domains · domain_gaps\.(\w+)\.(\w+)$/.exec(k))) return DC.gaps[x[1]]?.[x[2]];
  if ((x = /^TEMPLATED tpl_domains · domain_note\.(\w+)\.(\w+)$/.exec(k))) return DC.notes[x[1]]?.[x[2]];
  if ((x = /^TEMPLATED tpl_domains · (domain_\w+)\.(\w+)$/.exec(k))) return DC[{ domain_unruled: 'unruled', domain_unruled_headline: 'unruledHeadline', domain_waiting: 'waiting', domain_waiting_headline: 'waitingHeadline' }[x[1]]]?.[x[2]];
  return undefined;
}
// and each of them, and each key the old modules hold, with one more part on its end (.b, .c, .lived, .early, .x)
for (const k of [...universe, ...Object.keys(all), ...Object.keys(ALMANAC_UNITS).filter(builds)]) for (const x of ['b', 'c', 'lived', 'early', 'x']) universe.add(`${k}.${x}`);
let held = 0; let none = 0;
for (const k of universe) { const w = old(k); if (w == null) none++; else held++; eq('every key that can be named', k, stationWords(k), w ?? null); }

// 5 · the seam of the golden check: a key named unwritten reads as nothing inside the call, and as before after it
const probe = 'ENERGY body · decade.grow.now';
eq('withUnwritten, inside', probe, withUnwritten((k) => k === probe, () => stationWords(probe)), null);
eq('withUnwritten, after', probe, stationWords(probe), ENERGY_CHAPTER_UNITS[probe]);
// 6 · every address named is one the content file holds or a second place to look: no key gives an address by a rule that reads another unit's words
const seen = new Map(); let shared = 0;
for (const k of [...Object.keys(DEPTH), ...Object.keys(ENERGY_CHAPTER_UNITS)]) { if (OBSOLETE(k)) continue; const a = stationAddresses(k).find((x) => readingContent.unit(...x) != null); const id = JSON.stringify(a); if (seen.has(id)) { shared++; bad.push(`two keys read one unit: ${k} and ${seen.get(id)} at ${id}`); } seen.set(id, k); }

console.log(`depth and stars keys: ${Object.keys(DEPTH).length} (${obsolete} obsolete, held by no variable, read as nothing). Life Chapters keys: ${Object.keys(ENERGY_CHAPTER_UNITS).length}, and ${borrowed} of the Almanac's it can read. Domains words: ${dom}.`);
console.log(`every key that can be named: ${universe.size} (${held} the old modules hold, ${none} they do not). Keys that share a unit: ${shared}.`);
console.log(`checks: ${checks}. differences: ${bad.length}`);
if (bad.length) { for (const b of bad.slice(0, 50)) console.log('  ' + b); process.exit(1); }
console.log('PASS');
