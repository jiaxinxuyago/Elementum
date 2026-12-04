// Phase 1B: the code's own sets (axes), content exports and measures. Read-only. Writes tmp/code.json.
import fs from 'node:fs';
const A = '/home/user/elementum/Elementum_App/'; const S = A + 'src/';
const W = '/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/';
const src = (f) => fs.readFileSync(S + f, 'utf8');
// extract a literal assigned to a const (array or object) from source text
const lit = (f, name) => { const t = src(f); const m = t.match(new RegExp(`(?:export )?const ${name}\\s*=\\s*`)); if (!m) return null; let i = m.index + m[0].length; const open = t[i]; const close = open === '[' ? ']' : open === '{' ? '}' : null; if (!close) { const e = t.indexOf(';', i); try { return Function(`return (${t.slice(i, e)})`)(); } catch { return null; } } let d = 0; let j = i; let q = null; for (; j < t.length; j++) { const c = t[j]; if (q) { if (c === '\\') j++; else if (c === q) q = null; continue; } if (c === '"' || c === "'" || c === '`') { q = c; continue; } if (c === '/' && t[j + 1] === '/') { j = t.indexOf('\n', j); continue; } if (c === open) d++; else if (c === close) { d--; if (d === 0) break; } } try { return Function(`return (${t.slice(i, j + 1)})`)(); } catch (e) { return { $error: String(e).slice(0, 80) }; } };
const line = (f, re) => { const ls = src(f).split('\n'); const i = ls.findIndex((l) => re.test(l)); return i < 0 ? null : i + 1; };
const axes = []; const ax = (id, name, members, proofFile, proofConst, note = '') => { const mem = Array.isArray(members) ? members : members && typeof members === 'object' ? Object.keys(members) : []; axes.push({ id, name, count: mem.length, members: mem.length > 70 ? mem.slice(0, 12).concat(`… ${mem.length} in all`) : mem, proof: `src/${proofFile}${proofConst ? ` · ${proofConst}` : ''}`, line: proofConst ? line(proofFile, new RegExp(`(const|function) ${proofConst.split(/[ .(\[]/)[0]}\\b`)) : null, note }); return mem; };
const calc = await import(S + 'engine/calculator.js');
const sch = await import(S + 'contract/archetypeSchema.js');
const alm = await import(S + 'engine/almanac/index.js');
const k2 = await import(S + 'content/k2.js');
const pos = await import(S + 'content/positions.js');
const jd = await import(S + 'components/journey/journeyData.js');
const stars = await import(S + 'engine/depth/stars.js');
const cd = await import(S + 'engine/depth/chartDepth.js');
const pr = await import(S + 'engine/depth/pairings.js');
const yr = await import(S + 'engine/almanac/yearReactions.js');
const ys = await import(S + 'engine/almanac/yearSign.js');
const er = await import(S + 'engine/energyRoles.js');
const met = await import(S + 'content/metrics.js');
const lad = await import(S + 'content/ladder.js');
const mr = await import(S + 'content/mergedReading.js');
const tgp = await import(S + 'content/tgPatterns.js');
const cc = await import(S + 'content/compatContent.js');
const st = await import(S + 'engine/depth/seasonTable.js');
const pricing = await import(S + 'infra/pricing.js');
const surf = await import(S + 'content/reading/index.js');
const terms = await import(S + 'engine/almanac/solarTerms.js');
// primitives
ax('ELEMENT', 'the five elements (五行)', sch.ELEMENTS, 'contract/archetypeSchema.js', 'ELEMENTS', 'also engine/almanac/index.js ELEMENTS and engine/dominanceWheel.js EL_ORDER (lower case, a different order)');
ax('POLARITY', 'yin and yang (陰陽)', [...new Set(Object.values(calc.STEM_YIN))].map((v) => (v ? 'yin' : 'yang')), 'engine/calculator.js', 'STEM_YIN', 'two values, 0 yang and 1 yin. VARY_CARDINALITY.polarity = 2');
const HS = ax('STEM', 'the ten heavenly stems (天干), the Day Master archetypes', calc.HS, 'engine/calculator.js', 'HS', 'STEM_ELEM maps each to one of 5 elements, STEM_YIN to a polarity: 5 x 2 = 10');
const EB = ax('BRANCH', 'the twelve earthly branches (地支)', calc.EB, 'engine/calculator.js', 'EB', 'YEAR_ANIMAL (engine/almanac/yearSign.js) names the 12 animals');
ax('ANIMAL', 'the twelve year animals, one a branch', Object.values(ys.YEAR_ANIMAL), 'engine/almanac/yearSign.js', 'YEAR_ANIMAL');
const jz = []; for (let i = 0; i < 60; i++) jz.push(HS[i % 10] + EB[i % 12]);
axes.push({ id: 'JIAZI', name: 'the sixty stem-branch signs (六十甲子) of a year, month, day or hour', count: 60, members: jz.slice(0, 12).concat('… 60 in all'), proof: 'src/engine/calculator.js · HS x EB stepped together (index % 10, index % 12)', line: line('engine/calculator.js', /% 60|%60/), note: 'no list constant in code. The count is lcm(10, 12) = 60. VARY_CARDINALITY.annualPillar = 60. tpl_year holds 2 of the 60 (' + [...new Set(Object.keys((await import(S + 'content/year.js')).YEAR_UNITS).map((k) => (k.match(/[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]/) || [])[0]).filter(Boolean))].join(', ') + ')' });
const GODS = ax('GOD', 'the ten gods (十神)', alm.GOD_ID, 'engine/almanac/index.js', 'GOD_ID', 'also content/k2.js GOD_FN (10 keys), content/tgNames.js TG_PERSONA (10). calculator.js getTenGod returns one of the 10');
ax('FAMILY', 'the five ten-god families = the five functions = an energy’s relation to the Day Master', Object.entries(jd.FAMILY_FN).map(([k, v]) => `${k}=${v}`), 'components/journey/journeyData.js', 'FAMILY_FN', 'content/k2.js K2_FUNCTIONS: ' + k2.K2_FUNCTIONS.map((f) => f.key).join(', ') + '. content/mergedReading.js RELATION_LABELS: ' + Object.keys(mr.RELATION_LABELS).join(', ') + '. engine/almanac/index.js FN_OF_FAMILY uses the key seal where journeyData uses resource');
ax('CONDITION', 'the band: how the Day Master runs', Object.values(jd.CONDITION), 'components/journey/journeyData.js', 'CONDITION', 'keyed by band: ' + Object.keys(jd.CONDITION).join(', ') + ' (contract BANDS). APPROACH adds 2 remedy terms: ' + Object.values(jd.APPROACH).filter(Boolean).join(', ') + '. The station folder CONDITION holds 5 files = 3 conditions + 2 remedies');
ax('BAND', 'the same three, as code keys', sch.BANDS, 'contract/archetypeSchema.js', 'BANDS');
ax('REMEDY', 'the two remedy terms', Object.values(jd.APPROACH).filter(Boolean), 'components/journey/journeyData.js', 'APPROACH');
ax('POLE', 'what the chart does with an energy', Object.entries(lad.LADDER_TRY_POLE).map(([k, v]) => `${k}=${v}`), 'content/ladder.js', 'LADDER_TRY_POLE', 'role keys catalyst, friction, balanced map to grow, release, keep');
ax('ROLE', 'an energy’s role in the chart', lit('engine/energyRoles.js', 'ROLE_ORDER'), 'engine/energyRoles.js', 'ROLE_ORDER', 'content/reading/surfaceContent.js ROLE_CFG has the same 5 keys: ' + Object.keys(surf.ROLE_CFG).join(', '));
ax('VOLUME', 'the amount band of an energy', ['absent', 'thin', 'present', 'abundant', 'dominant'], 'engine/energyRoles.js', 'volumeOf', '4 thresholds in VOLUME (' + JSON.stringify(er.VOLUME) + ') make 5 bands. content/ladder.js LADDER_NOTICE_BAND has the same 5 keys: ' + Object.keys(lad.LADDER_NOTICE_BAND).join(', '));
ax('LEVEL', 'a measure’s five steps', ['1', '2', '3', '4', '5'], 'engine/functionMetrics.js', 'traitLevel', 'trait_share_steps ' + JSON.stringify(met.FUNCTION_METRIC_SCALE.trait_share_steps) + ' make 5 levels. dayMetrics.js and compatMetrics.js return level 1 to 5');
ax('LEVEL_BAND', 'low, mid, high: the three bands a level folds into', Object.keys(met.FUNCTION_METRIC_SCALE.bands), 'content/metrics.js', 'FUNCTION_METRIC_SCALE', 'engine/functionMetrics.js bandOf');
ax('POSITION', 'the seven seats (宫位): a stem or a branch of a pillar, without the Day stem', pos.SLOTS.map((s) => s.id), 'content/positions.js', 'SLOTS', 'engine/calculator.js POS_WEIGHTS has the same 7: ' + Object.keys(calc.POS_WEIGHTS).join(', '));
ax('GATE', 'the four pillars as gates, also the four Life Chapters', Object.keys(pos.GATES), 'content/positions.js', 'GATES', 'CHAPTERS: ' + Object.values(pos.CHAPTERS).join(' | ') + '. engine/almanac/index.js GATE_KEYS');
ax('DOMAIN', 'the eight parts of life', alm.DOMAINS, 'engine/almanac/index.js', 'DOMAINS', 'content/positions.js DOMAIN_TAXONOMY: ' + pos.DOMAIN_TAXONOMY.join(', '));
ax('LIFT', 'the five lift words of a period', lit('components/dashboard/almanac/almanacResolve.js', 'LIFT_WORD'), 'components/dashboard/almanac/almanacResolve.js', 'LIFT_WORD', 'engine/almanac/index.js liftOf returns step 0 to 4');
ax('TIER', 'the three tiers (gating, not an archetype axis)', pricing.TIERS, 'infra/pricing.js', 'TIERS', 'contract/archetypeSchema.js TIERS says ' + sch.TIERS.join(', '));
// compounds in code
ax('STEM_BAND', 'Day Master by band', Object.keys((await import(S + 'content/stemVariants.js')).STEM_VARIANTS), 'content/stemVariants.js', 'STEM_VARIANTS');
ax('ELEMENT_GOD', 'element by god (the K2 cell)', Object.keys(k2.K2_CELLS), 'content/k2.js', 'K2_CELLS');
ax('ELEMENT_PAIR', 'core element by energy element (ordered)', Object.keys((await import(S + 'content/pairs.js')).PAIR_CELLS), 'content/pairs.js', 'PAIR_CELLS', 'mergedReading.js PAIR_HEAD ' + Object.keys(mr.PAIR_HEAD).length + ', PAIR_HEAD_YIN ' + Object.keys(mr.PAIR_HEAD_YIN).length);
ax('GOD_POSITION', 'god by seat (the station folder POSITION)', Object.keys(pos.POSITION_READINGS), 'content/positions.js', 'POSITION_READINGS', '10 gods x 7 seats = 70');
ax('TG_PATTERN', 'the nine classical ten-god pairings', tgp.TG_PATTERNS.map((p) => `${p.key}=${p.zh}`), 'content/tgPatterns.js', 'TG_PATTERNS', 'engine/depth/pairings.js PAIRING_RULES keys: ' + Object.keys(pr.PAIRING_RULES).length);
ax('PAIRING_RULE', 'the pairing rules the engine tests', Object.keys(pr.PAIRING_RULES), 'engine/depth/pairings.js', 'PAIRING_RULES');
ax('TG_STRUCTURE_PATTERN', 'the five chart patterns of the held 150 grain', sch.PATTERNS, 'contract/archetypeSchema.js', 'PATTERNS', 'engine/calculator.js TG_PATTERN_LABELS keys: ' + Object.keys(calc.TG_PATTERN_LABELS).join(', '));
ax('DM_ELEMENT_PAIR_UNORDERED', 'the fifteen unordered pairs of two Day Master elements (compatibility)', Object.keys(cc.COMPAT_PAIR_TEXT), 'content/compatContent.js', 'COMPAT_PAIR_TEXT', 'engine/compatibility.js SCORES has the same 15 keys');
ax('PAIR_RELATION', 'the five relations of the reader’s element to the other’s', Object.keys(cc.COMPAT_TEASER), 'content/compatContent.js', 'COMPAT_TEASER');
// almanac
ax('EVENT_KIND', 'the six kinds of landing (a period’s branch on one of the reader’s gates)', Object.keys(alm.KIND), 'engine/almanac/index.js', 'KIND', 'BOND_KIND maps 7 classical bonds onto the 6: ' + JSON.stringify(lit('engine/almanac/index.js', 'BOND_KIND')));
ax('DAY_SIGN', 'the eight relation signs of a day (icons sign-*)', Object.keys((await import(S + 'icons/readingIcons.js')).READING_ICONS).filter((k) => k.startsWith('sign-')), 'icons/readingIcons.js', 'READING_ICONS', '6 landing kinds + star + void');
ax('STAR_DAY', 'the stars that can lead a day', Object.keys(alm.STAR_DAY), 'engine/almanac/index.js', 'STAR_DAY');
ax('MARK', 'the calendar markers of a day', Object.keys(lit('engine/almanac/index.js', 'MARK_SCORE')), 'engine/almanac/index.js', 'MARK_SCORE');
ax('ENERGY_STATE', 'what a period’s energy does for this reader', ['grow', 'need', 'heavy', 'even', 'core_over', 'core_under', 'core_even'], 'engine/almanac/index.js', 'energyState', 'read from the function body: need, grow, heavy, even, and three for the core element');
ax('GROUND', 'how a period’s branch stands to its stem', ['feeds', 'drains', 'presses', 'resists', 'matches'], 'engine/almanac/index.js', 'groundRelation');
ax('PERIOD', 'the three periods of the Almanac', ['day', 'month', 'year'], 'components/dashboard/almanac/almanacResolve.js', 'resolveAlmanac', 'the hub is a fourth view over the same three');
ax('SOLAR_TERM', 'the twelve 节 that open a month', terms.TERM_NAMES, 'engine/almanac/solarTerms.js', 'TERM_NAMES');
// stars
const starIds = [...stars.STARS.map((s) => s.id), ...stars.DAY_PILLAR_STARS.map((s) => s.id), 'kongwang'];
ax('STAR', 'the nineteen stars (神煞) the app reads', starIds, 'engine/depth/stars.js', 'STARS', `STARS ${stars.STARS.length} + DAY_PILLAR_STARS ${stars.DAY_PILLAR_STARS.length} + the Void (kongwang, voidOf) 1`);
const sf = lit('components/journey/inkArt.jsx', 'STAR_FAMILY'); ax('STAR_FAMILY', 'the star families a painting stands for', [...new Set(Object.values(sf))], 'components/journey/inkArt.jsx', 'STAR_FAMILY', `${Object.keys(sf).length} stars mapped`);
ax('STAR_KIND', 'help, test, mixed', [...new Set([...stars.STARS, ...stars.DAY_PILLAR_STARS].map((s) => s.kind))], 'engine/depth/stars.js', 'STARS');
// blueprint
ax('STRUCTURE', 'the chart structures (格局)', Object.entries(cd.STRUCTURE_NAME).map(([k, v]) => `${k}=${v[1]}`), 'engine/depth/chartDepth.js', 'STRUCTURE_NAME', '8 god structures + 建禄 + 月刃 + 月劫. Two share the English name Rival structure');
ax('STRUCTURE_STATUS', 'formed, strained, broken', ['formed', 'strained', 'broken'], 'engine/depth/chartDepth.js', 'structureOf');
const seasonCells = Object.entries(st.SEASON_TABLE).flatMap(([s, o]) => Object.keys(o).map((b) => s + b)); ax('STEM_MONTH', 'Day Master by month branch (the 调候 season table)', seasonCells, 'engine/depth/seasonTable.js', 'SEASON_TABLE', '10 stems x 12 month branches');
ax('BOND', 'the natal bonds between gates', ['bind', 'clash', 'frame', 'harm', 'punish', 'selfpunish'], 'components/reading/depthResolve.js', 'resolveBlueprint', 'read from the tpl_depth bond.* keys');
// year
ax('YEAR_REACTION', 'the year’s reactions (a year god meeting a chart god)', Object.values(yr.REACTION_ID), 'engine/almanac/yearReactions.js', 'REACTION_ID');
ax('HEXAGRAM', 'the sixty-four hexagrams of the He Luo year sign', Array.from({ length: 64 }, (_, i) => String(i + 1)), 'engine/almanac/heluo.js', 'GRID', '8 trigrams (TRI) squared. Each has 6 lines: 384 line units');
ax('TRIGRAM', 'the eight trigrams', Object.keys(lit('engine/almanac/heluo.js', 'TRI')), 'engine/almanac/heluo.js', 'TRI');
ax('WORLD_YEAR', 'the calendar years with a world hexagram', Object.keys(lit('engine/almanac/yearReactions.js', 'WORLD') || {}), 'engine/almanac/yearReactions.js', 'WORLD');
ax('LIFE_STAGE', 'the twelve life stages (十二长生) the day measures read', lit('engine/dayMetrics.js', 'STAGES'), 'engine/dayMetrics.js', 'STAGES');
// measures
const fnBars = Object.entries(met.FUNCTION_METRICS).flatMap(([fn, f]) => f.bars.map((b) => `${fn}.${b.key}`)); ax('FUNCTION_MEASURE', 'the function measures, three a function', fnBars, 'content/metrics.js', 'FUNCTION_METRICS', 'station FUNCTION_METRICS/*.json bars');
const { calculateBaziChart } = calc; const c1 = calculateBaziChart({ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' }); const c2 = calculateBaziChart({ year: 1996, month: 12, day: 14, hour: 9, location: 'Beijing', gender: 'female' });
const dmx = (await import(S + 'engine/dayMetrics.js')).dayMetrics(c1, { date: '2026-12-04' }); ax('DAY_MEASURE', 'the day measures', dmx.bars.map((b) => `${b.key}=${b.label}`), 'engine/dayMetrics.js', 'dayMetrics');
const cmx = (await import(S + 'engine/compatMetrics.js')).compatMetrics(c1, c2); ax('PAIR_MEASURE', 'the pair measures', cmx.bars.map((b) => `${b.key}=${b.label}`), 'engine/compatMetrics.js', 'compatMetrics');
ax('DOMAIN_MEASURE', 'the domain measures', ['weight=Weight', 'year=This year', 'how=How it comes'], 'components/journey/JourneyStage.jsx', 'domMeasure', 'read from the function body, not a constant');
ax('THREAD_STAND', 'the five stands of a thread measure', (src('components/dashboard/tabs/CompatB1.jsx').match(/WHERE\s*=\s*\[([^\]]+)\]/) || [, ''])[1].split(',').map((s) => s.trim().replace(/['"]/g, '')).filter(Boolean), 'components/dashboard/tabs/CompatB1.jsx', 'WHERE');
// other content classes
ax('DRAW_DECK', 'the Elemental Draw decks', Object.keys((await import(S + 'content/elementalDraw.js')).DRAW_DECKS), 'content/elementalDraw.js', 'DRAW_DECKS', 'retired where the design switch is on (DRAW_ON)');
const sr = await import(S + 'content/selfReportContent.js'); ax('SELF_REPORT_CHAPTER', 'the Self-Report intake chapters', Object.keys(sr.CHAPTER_ELEMENT), 'content/selfReportContent.js', 'CHAPTER_ELEMENT'); ax('SELF_REPORT_DOMAIN', 'the Self-Report intake domains', Object.keys(sr.DOMAIN_ELEMENT), 'content/selfReportContent.js', 'DOMAIN_ELEMENT');
ax('SCHEMA_LIFE_DOMAIN', 'the contract’s lifeDomain dimension', ['career', 'relationships', 'wealth', 'health'], 'contract/archetypeSchema.js', 'VARY_DIMENSIONS', 'VARY_CARDINALITY.lifeDomain = ' + sch.VARY_CARDINALITY.lifeDomain);
// content exports
const content = {}; const kc = (v) => (Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : null);
const WORD = /[A-Za-z0-9'’%]+/g; const wc = (s) => (s.match(WORD) || []).length;
const cnt = (v, a = { u: 0, l: 0, w: 0 }) => { if (typeof v === 'string') { const n = wc(v); if (n >= 4) { a.u++; a.w += n; } else if (n >= 1) { a.l++; a.w += n; } } else if (Array.isArray(v)) v.forEach((x) => cnt(x, a)); else if (v && typeof v === 'object') Object.values(v).forEach((x) => cnt(x, a)); return a; };
const files = [...fs.readdirSync(S + 'content').filter((f) => f.endsWith('.js')).map((f) => 'content/' + f), ...fs.readdirSync(S + 'content/reading').filter((f) => f.endsWith('.js')).map((f) => 'content/reading/' + f)];
for (const f of files) { if (/index\.js$/.test(f)) continue; const m = await import(S + f); const head = src(f).split('\n').slice(0, 3).join(' ').slice(0, 200); content[f] = { generated: /GENERATED/.test(head), head, exports: Object.fromEntries(Object.entries(m).filter(([, v]) => typeof v !== 'function').map(([k, v]) => { const c = cnt(v); const first = v && typeof v === 'object' ? Object.values(v)[0] : null; return [k, { keys: kc(v), key_sample: v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).slice(0, 6) : null, inner_keys: first && typeof first === 'object' && !Array.isArray(first) ? Object.keys(first).slice(0, 12) : null, units: c.u, labels: c.l, words: c.w }]; })) }; }
// journeyData written tables
const jdx = {}; for (const [k, v] of Object.entries(jd)) if (typeof v !== 'function') { const c = cnt(v); jdx[k] = { keys: kc(v), key_sample: v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).slice(0, 8) : null, units: c.u, labels: c.l, words: c.w }; }
content['components/journey/journeyData.js'] = { generated: false, exports: jdx };
const out = { axes, content, vary: { VARY_DIMENSIONS: sch.VARY_DIMENSIONS, VARY_CARDINALITY: sch.VARY_CARDINALITY, VARY_LIBRARY: Object.fromEntries(Object.entries(sch.VARY_LIBRARY).map(([k, v]) => [k, v.status])), VARY_COMPOUND_EXAMPLES: sch.VARY_COMPOUND_EXAMPLES.map((x) => `${x.tag.join('·')}×${x.cardinality}`), TIERS: sch.TIERS, BANDS: sch.BANDS, PATTERNS: sch.PATTERNS, SCHEMA_VERSION: sch.SCHEMA_VERSION, ARCHETYPE_SCHEMA_groups: Object.fromEntries(Object.entries(sch.ARCHETYPE_SCHEMA).map(([k, v]) => [k, { status: v._meta?.status, varyBy: v._meta?.varyBy, tier: v._meta?.tier, leaves: Object.keys(v).filter((x) => x !== '_meta') }])), UI_SURFACES: Object.keys(sch.UI_SURFACES) }, measures: { fn: met.FUNCTION_METRICS, scale: met.FUNCTION_METRIC_SCALE, day: dmx.bars.map((b) => ({ key: b.key, label: b.label, kind: b.kind, ends: b.ends || null })), pair: cmx.bars.map((b) => ({ key: b.key, label: b.label, kind: b.kind, ends: b.ends || null })), SCORES: lit('engine/compatibility.js', 'SCORES'), RING: [(await import(S + 'engine/compatMetrics.js')).RING_BASE, (await import(S + 'engine/compatMetrics.js')).RING_STEP], KIND: alm.KIND, STAR_DAY: alm.STAR_DAY, RULING: alm.RULING, GATE_DOMAIN: alm.GATE_DOMAIN, VOLUME: er.VOLUME, POS_WEIGHTS: calc.POS_WEIGHTS, wheel: await import(S + 'engine/dominanceWheel.js').then((m) => ({ D_MIN: m.D_MIN, D_MAX: m.D_MAX, RING_ANGLES: m.RING_ANGLES, EL_ORDER: m.EL_ORDER })) }, registry: { STEM_CARD_DATA: Object.fromEntries(Object.entries((await import(S + 'content/archetypeSource.js')).STEM_CARD_DATA).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([kk, vv]) => [kk, vv && typeof vv === 'object' ? Object.keys(vv) : typeof vv]))])), TG_CARD_DATA_keys: Object.keys(Object.values((await import(S + 'content/archetypeSource.js')).TG_CARD_DATA)[0]) } };
fs.writeFileSync(W + 'tmp/code.json', JSON.stringify(out));
for (const a of axes) console.log(String(a.count).padStart(4), a.id.padEnd(26), a.proof, a.line ? `:${a.line}` : '(no line)');
