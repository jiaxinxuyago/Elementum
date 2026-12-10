// CB · coverage of the fields behind the new energy pages and the six Day Master pages.
// Part 1: the key spaces of the content tables, counted cell by cell.
// Part 2: what a reader actually meets, over a spread of real charts through the app's own builders.
import fs from 'node:fs';
const A = '/home/user/elementum/Elementum_App/';
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js');
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js');
const jd = await import(A + 'src/components/journey/journeyData.js');
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js');
const { K2_CELLS } = await import(A + 'src/content/k2.js'); const { PAIR_CELLS } = await import(A + 'src/content/pairs.js');
const { LADDER, STEM_LADDER, LADDER_NOTICE_BAND, ladderTry } = await import(A + 'src/content/ladder.js');
const MR = await import(A + 'src/content/mergedReading.js'); const { DM_POOLS } = await import(A + 'src/content/dmPools.js');
const { STEM_VARIANTS } = await import(A + 'src/content/stemVariants.js'); const { DM_READING } = await import(A + 'src/content/reading/readingContent.js');
const { FUNCTION_METRICS } = await import(A + 'src/content/metrics.js');
const words = (t) => (typeof t === 'string' && t.trim() ? t.trim().split(/\s+/).length : 0);
const rows = [];
const add = (page, field, source, axes, needed, texts, note = '') => { const w = texts.filter((t) => words(t) > 0); rows.push({ page, field, source, axes, needed, written: w.length, missing: needed - w.length, avgWords: w.length ? +(w.reduce((a, t) => a + words(t), 0) / w.length).toFixed(1) : 0, note }); };
const HZ = ['木', '火', '土', '金', '水']; const EL = ['Wood', 'Fire', 'Earth', 'Metal', 'Water']; const FN = ['Body', 'Mind', 'Expression', 'Action', 'Order'];
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const pairKeys = HZ.flatMap((a) => HZ.map((b) => `${a}_${b}`));
// ── Part 1 · key spaces ──
add('Energy tile', 'pair head (yang Day Masters)', 'tpl / mergedReading.PAIR_HEAD', '5 core elements x 5 energies', 25, pairKeys.map((k) => MR.PAIR_HEAD[k]));
add('Energy tile', 'pair head (yin Day Masters)', 'mergedReading.PAIR_HEAD_YIN', '5 core elements x 5 energies', 25, pairKeys.map((k) => MR.PAIR_HEAD_YIN[k]));
add('Energy tile / page 1', 'nature line, another element', 'tpl_ladder nature_pair', '5 core elements x 4 other elements', 20, EL.flatMap((c) => EL.filter((e) => e !== c).map((e) => LADDER.nature_pair[c]?.[e])));
add('Energy tile / page 1', 'nature line, own element', 'STEM ladder.self_nature', '10 Day Masters', 10, STEMS.map((s) => STEM_LADDER[s]?.self_nature));
add('Energy page 2', 'in you', 'tpl_ladder in_you', '5 functions x 5 amounts', 25, FN.flatMap((f) => ['absent', 'thin', 'present', 'abundant', 'dominant'].map((v) => LADDER.in_you[f]?.[v])));
add('Energy page 2', 'you might notice', 'tpl_ladder notice', '5 functions x 3 bands', 15, FN.flatMap((f) => ['low', 'mid', 'high'].map((v) => LADDER.notice[f]?.[v])));
add('Energy page 3', 'mechanism classic line', 'ELEMENT_PAIR mechanism.classic', '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.mechanism?.classic));
add('Energy page 3', 'mechanism base (yang)', 'ELEMENT_PAIR mechanism.base', '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.mechanism?.base));
add('Energy page 3', 'mechanism base (yin)', 'ELEMENT_PAIR mechanism_yin.base', '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.mechanism_yin?.base), 'a yin Day Master falls back to the yang line where no yin line is written');
for (const pole of ['catalyst', 'friction', 'balanced']) add('Function page 1', `define (${pole})`, `ELEMENT_PAIR function.definition_${pole}`, '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.function?.[`definition_${pole}`]));
const k2keys = Object.keys(K2_CELLS);
for (const pole of ['catalyst', 'friction']) {
  add('Function tile', `three keywords (${pole})`, `ELEMENT_GOD adj.${pole}`, '50 element by god cells x 3 words', 150, k2keys.flatMap((k) => [0, 1, 2].map((i) => K2_CELLS[k]?.adj?.[pole]?.[i])));
  add('Function pages 2 and 3', `keyword passages (${pole})`, `ELEMENT_GOD fnReading.${pole}.ledger angles`, '50 cells x 3 words x 3 angles', 450, k2keys.flatMap((k) => [0, 1, 2].flatMap((i) => ['drive', 'cost_self', 'cost_others'].map((a) => K2_CELLS[k]?.fnReading?.[pole]?.ledger?.[i]?.angles?.[a]))));
  add('Function page 1 (god grain)', `define at god grain (${pole})`, `ELEMENT_GOD fnReading.${pole}.define`, '50 cells', 50, k2keys.map((k) => K2_CELLS[k]?.fnReading?.[pole]?.define), 'the page prints the ELEMENT_PAIR definition, this one is the blend source');
}
add('Function page (measures)', 'the one line that says what a measure measures', 'FUNCTION_METRICS bars.ask', '5 functions x 3 measures', 15, FN.flatMap((f) => (FUNCTION_METRICS[f]?.bars || []).map((b) => b.ask)));
for (const pole of ['catalyst', 'friction', 'balanced']) add('Function remedy page', `advice (${pole})`, `ELEMENT_PAIR function.advise_${pole}`, '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.function?.[`advise_${pole}`]));
add('Function remedy page', 'the turn, energy to grow (yang)', 'ELEMENT_PAIR mechanism.catalyst_turn', '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.mechanism?.catalyst_turn));
add('Function remedy page', 'the turn, energy to release (yang)', 'ELEMENT_PAIR mechanism.friction_turn', '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.mechanism?.friction_turn));
add('Function remedy page', 'the turn, energy to grow (yin)', 'ELEMENT_PAIR mechanism_yin.catalyst_turn', '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.mechanism_yin?.catalyst_turn), 'falls back to the yang line');
add('Function remedy page', 'the turn, energy to release (yin)', 'ELEMENT_PAIR mechanism_yin.friction_turn', '25 element pairs', 25, pairKeys.map((k) => PAIR_CELLS[k]?.mechanism_yin?.friction_turn), 'falls back to the yang line');
const carryKeys = [...new Set(pairKeys.flatMap((k) => Object.keys(PAIR_CELLS[k]?.carry || {})))];
for (const ck of carryKeys) add('Function remedy page', `the turn by amount: carry.${ck}`, `ELEMENT_PAIR carry.${ck}`, '25 element pairs', 25, pairKeys.map((k) => { const c = PAIR_CELLS[k]?.carry?.[ck]; return c ? `${c.clause || ''} ${c.remedy || ''}`.trim() : ''; }));
add('Function remedy page', 'edge lead (where it runs in your life)', 'ELEMENT_GOD edge.lead', '50 element by god cells', 50, k2keys.map((k) => K2_CELLS[k]?.edge?.lead));
add('Function tile and remedy page', 'the thing to try', 'tpl_ladder try', '5 functions x grow, release, keep', 15, FN.flatMap((f) => ['grow', 'release', 'keep'].map((v) => LADDER.try[f]?.[v])));
add('Function tile and remedy page', 'the thing to try, bridged', 'tpl_ladder try_bridged', '5 functions x 2', 10, FN.flatMap((f) => ['low_release', 'high_grow'].map((v) => LADDER.try_bridged[f]?.[v])));
// the Day Master pages
const id = (s) => STEM_CARD_DATA[s]?.identity || {};
add('Day Master page 1', 'three keywords', 'STEM identity.keywords', '10 Day Masters x 3', 30, STEMS.flatMap((s) => [0, 1, 2].map((i) => id(s).keywords?.[i])));
add('Day Master page 1', 'overview', 'STEM identity.overview', '10 Day Masters', 10, STEMS.map((s) => id(s).overview));
add('Day Master page 1', 'inscription', 'STEM identity.inscription', '10 Day Masters', 10, STEMS.map((s) => id(s).inscription));
add('Day Master page 1', 'claims', 'readingContent.DM_READING claims', '10 Day Masters x 2', 20, STEMS.flatMap((s) => [0, 1].map((i) => DM_READING[s]?.claims?.[i])), 'a fallback set exists in code');
add('Day Master page 2', 'the core story (yang)', 'mergedReading.PAIR_STORY own pair', '5 own pairs', 5, HZ.map((h) => MR.PAIR_STORY[`${h}_${h}`]));
add('Day Master page 2', 'the core story (yin)', 'mergedReading.PAIR_STORY_YIN own pair', '5 own pairs', 5, HZ.map((h) => MR.PAIR_STORY_YIN[`${h}_${h}`]));
add('Day Master page 2', 'your nature (stem)', 'STEM yourNature.desc', '10 Day Masters', 10, STEMS.map((s) => STEM_CARD_DATA[s]?.yourNature?.desc));
add('Day Master page 3', 'the paragraph for a Day Master at a band', 'STEM_BAND yourNature.desc', '10 Day Masters x 3 bands', 30, STEMS.flatMap((s) => ['concentrated', 'balanced', 'open'].map((b) => STEM_VARIANTS[`${s}_${b}`]?.yourNature?.desc)));
add('Day Master page 3', 'run headline', 'mergedReading.RUN_LINES headline', '3 conditions', 3, ['Overfueled', 'Underfueled', 'Balanced'].map((c) => MR.RUN_LINES[c]?.headline));
const CR = jd.CONDITION_READING;
for (const c of ['Overfueled', 'Underfueled', 'Balanced']) { const r = CR[c] || {}; const parts = [...(r.mech || []), ...(r.gifts || []), ...(r.costs || []), ...((r.scenes || []).map((x) => x[1])), r.helps, r.grow, r.release]; add('Day Master pages 3 and 4', `what ${c} means: mechanism, gifts, costs, scenes, what helps`, 'CONDITION / journeyData.CONDITION_READING', `one condition, ${parts.length} lines`, parts.length, parts, r.status ? `status ${r.status}` : ''); }
add('Day Master pages 5 and 6', 'the face through each energy, written for the stem', 'dmPools.energy_faces', '10 Day Masters x 5 functions x 2 poles', 100, STEMS.flatMap((s) => ['body', 'mind', 'expression', 'action', 'order'].flatMap((f) => ['catalyst', 'friction'].map((p) => { const c = DM_POOLS[s]?.energy_faces?.[f]?.[p]; return c ? (typeof c === 'string' ? c : `${c.phrase || ''} ${c.desc || ''}`) : ''; }))), 'the page shows a pool face in its place');
const pool = (kind) => STEMS.flatMap((s) => ['body', 'mind', 'expression', 'action', 'order'].map((f) => { const x = (DM_POOLS[s]?.[kind] || []).find((y) => y.door === f); return x ? `${x.phrase} ${x.desc}` : ''; }));
add('Day Master pages 5 and 6', 'pool face, a gift at each door', 'dmPools gifts by door', '10 Day Masters x 5 doors', 50, pool('gifts'));
add('Day Master pages 5 and 6', 'pool face, a shadow at each door', 'dmPools shadows by door', '10 Day Masters x 5 doors', 50, pool('shadows'));
add('Day Master pages 5 and 6', 'the now line', 'tpl_now_line fn_clause', '3 conditions x 4 functions', 12, ['Overfueled', 'Underfueled', 'Balanced'].flatMap((c) => ['mind', 'order', 'action', 'expression'].map((f) => MR.NOW_LINE.fn_clause[c]?.[f])));
// ── Part 2 · what readers meet ──
const N = Number(process.argv[2]) || 1500; let s = 20261203; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const meet = {}; const hit = (k, ok, key) => { const t = (meet[k] ||= { n: 0, empty: 0, keys: {} }); t.n++; if (!ok) { t.empty++; if (key) t.keys[key] = (t.keys[key] || 0) + 1; } };
const reach = { stem: {}, cond: {} }; let n = 0;
const start = Date.UTC(1930, 0, 1); const span = Date.UTC(2024, 11, 31) - start;
for (let i = 0; n < N && i < N * 4; i++) {
  const d = new Date(start + Math.floor(rnd() * span));
  let chart; try { chart = calculateBaziChart({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rnd() * 24), location: 'Beijing', gender: rnd() < 0.5 ? 'male' : 'female' }); } catch { continue; }
  let m, g; try { m = jd.buildJourneyModel({ chart, ec: buildEnergyChart(chart), identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] }); g = jd.buildMergedModel({ ...m, archetype: m.archetype || STEM_CARD_DATA[m.stem]?.identity?.archetypeName }, chart); } catch { continue; }
  n++; reach.stem[m.stem] = (reach.stem[m.stem] || 0) + 1; reach.cond[m.condition] = (reach.cond[m.condition] || 0) + 1;
  for (const r of m.els) {
    const sc = jd.buildElementScreen(m, r.el); const row = g.rows[r.el]; const fr = sc?.fnReading; const tag = `${m.stem} ${r.name} ${row.pole} ${row.volume}`;
    hit('energy tile · pair head', !!row.head); hit('energy tile · nature', !!(r.isCore ? STEM_LADDER[m.stem]?.self_nature : LADDER.nature_pair[m.core.name]?.[r.name]));
    hit('energy page · mechanism base', !!sc?.mech?.base, tag); hit('energy page · classic line', !!sc?.mech?.classic, `${m.core.name}/${r.name}`);
    hit('function tile · three keywords', (fr?.ledger || r.adj || []).length >= 3, tag);
    hit('function page · define', !!fr?.define, tag);
    hit('function page · three keyword passages', (fr?.ledger || []).filter((x) => words(x.text) > 0).length >= 3, tag);
    const tryLine = ladderTry(row.fn, row.pole, row.volume);
    hit('function tile · remedy teaser', !!(fr?.remedy?.beat || tryLine), tag);
    hit('remedy page · the turn', !!sc?.mech?.turn, `${m.condition} ${row.pole} ${row.volume}`);
    hit('remedy page · advice or remedy paragraph', !!(fr?.advise), `${m.condition} ${row.pole} ${row.volume} held=${fr?.held}`);
    if (row.pole === 'catalyst') hit('remedy page · edge and doors (energy to grow)', !!fr?.edge, `${row.volume} held=${fr?.held}`);
    if (row.pole === 'friction') hit('remedy page · the energy to seek (energy to release)', !!fr?.remedy, `${row.volume} held=${fr?.held}`);
    hit('remedy page · the thing to try', !!tryLine, tag);
    hit('remedy page · has anything at all', !!(sc?.mech?.turn || fr?.advise || tryLine || fr?.edge), tag);
  }
  const faces = g.faces || []; for (const r of m.els) { const f = faces.find((x) => x.el === r.el); hit('Day Master pages 5 and 6 · a face for the energy', !!(f && (f.phrase || f.cell)), `${m.stem} ${g.rows[r.el].fn} ${g.rows[r.el].pole}`); hit('Day Master pages 5 and 6 · the face written for this stem (energy_faces)', !!(f && f.cell)); }
  hit('Day Master page 3 · run headline', !!g.runHeadline); hit('Day Master pages 3 and 4 · condition reading', !!g.reading);
}
console.log('charts', n, 'stems', Object.keys(reach.stem).length, JSON.stringify(reach.cond));
for (const [k, t] of Object.entries(meet)) { const top = Object.entries(t.keys).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([x, c]) => `${x} (${c})`).join(' · '); console.log(`${String(t.empty).padStart(6)} of ${String(t.n).padStart(6)} empty  ${(100 * t.empty / t.n).toFixed(1).padStart(5)}%  ${k}${top ? '   e.g. ' + top : ''}`); }
console.log('--- key spaces');
for (const r of rows) console.log(`${String(r.written).padStart(4)}/${String(r.needed).padEnd(4)} miss ${String(r.missing).padStart(4)}  avg ${String(r.avgWords).padStart(5)}w  ${r.page} · ${r.field}  [${r.source}]`);
fs.writeFileSync('/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/cb/rows-energy.json', JSON.stringify({ rows, meet, charts: n }, null, 1));
