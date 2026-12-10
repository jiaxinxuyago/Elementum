// G5, the J lists: words of the Reading and Guidance files that the map never counted, written into the station.
//   node jwords.mjs <base worktree (the code as it was, 6416a8e6)> <worktree to write>
// Every word is read from the code of the base worktree by the pattern beside it, never retyped. A fill-in of the code
// (`${row.fn}`) becomes a named slot (`{Fn}`). A word chosen in code between two (`feeds ? 'feeds' : 'shapes'`) is read
// as each of the two. The script refuses a key that already holds other words, and checks the copies it does not write.
import fs from 'node:fs';
import path from 'node:path';
const [BASE, OUT] = process.argv.slice(2).map((p) => path.resolve(p));
const SRC = 'Elementum_App/src/components/';
const src = (f) => fs.readFileSync(path.join(BASE, SRC + f), 'utf8');
const lineOf = (f, piece) => { const i = src(f).split('\n').findIndex((l) => l.includes(piece)); if (i < 0) throw new Error(`not in ${f}: ${piece}`); return i + 1; };
const grab = (f, re) => { const m = re.exec(src(f)); if (!m) throw new Error(`pattern not in ${f}: ${re}`); return m; };
const slots = (s, map) => Object.entries(map).reduce((t, [code, name]) => { if (!t.includes(code)) throw new Error(`no ${code} in ${JSON.stringify(s)}`); return t.split(code).join(`{${name}}`); }, s);
const ST = 'Reading/Database/templates/by_axis/json/';
const U = [];
const add = (file, keys, words, variable, f, piece, fills, note) => U.push({ file, keys, words, variable, place: `${f}:${lineOf(f, piece)}`, fills, note });
const J = 'journey/'; const R = 'reading/';
// 1. the relation mark between two energies neither of which is the core, and the core mark's label (EnergyJourney.jsx)
{ const m = grab(J + 'EnergyJourney.jsx', /: `\$\{EL_NAME\[a\]\} \$\{feeds \? '(feeds)' : '(shapes)'\} \$\{b === coreEl \? 'you' : EL_NAME\[b\]\}`;/);
  for (const [i, form] of [[1, 'feeds'], [2, 'shapes']]) add('TEMPLATED/tpl_journey.json', ['relation_words', form], `{El} ${m[i]} {El2}`, 'code.EnergyJourney.relation_words', J + 'EnergyJourney.jsx', 'const said = a === coreEl', { El: 'the element that acts (not the core)', El2: 'the element it acts on (not the core)' }, 'feeds, shapes: the caption and label of the relation mark between two energies neither of which is the core (RelationMark said, the third case).');
  const o = grab(J + 'EnergyJourney.jsx', /aria-label=\{`\$\{EL_NAME\[el\] \|\| '(This energy)'\}( is your own energy)`\}/);
  add('TEMPLATED/tpl_journey.json', ['relation_words', 'own'], `{El}${o[2]}`, 'code.EnergyJourney.relation_words', J + 'EnergyJourney.jsx', "|| 'This energy'} is your own energy", { El: 'the core element' }, 'own: the label a screen reader reads on the core mark.');
  add('TEMPLATED/tpl_journey.json', ['relation_words', 'own_none'], o[1], 'code.EnergyJourney.relation_words', J + 'EnergyJourney.jsx', "|| 'This energy'} is your own energy", null, 'own_none: what stands for {El} in own when the mark knows no element.'); }
// 2. the tails of the relation row's label (RunSequence.jsx, EnergyJourney.jsx)
add('TEMPLATED/tpl_relation_row.json', ['aria_tail', 'open_page'], grab(J + 'RunSequence.jsx', /aria-label=\{`\$\{row\.name\} is your \$\{row\.fn\}(\. Open its page)`\}/)[1], 'tpl_relation_row · aria_tail', J + 'RunSequence.jsx', '. Open its page`}', null, 'open_page: what the label of an energy row adds after the relation sentence (the row opens the energy page).');
add('TEMPLATED/tpl_relation_row.json', ['aria_tail', 'read_meaning'], grab(J + 'EnergyJourney.jsx', /aria-label=\{`\$\{s\.elName\} is your \$\{s\.fnLabel\}(\. Read what it means in you)`\}/)[1], 'tpl_relation_row · aria_tail', J + 'EnergyJourney.jsx', '. Read what it means in you`}', null, 'read_meaning: what the label of the function tile adds after the relation sentence.');
// 3. the decade after the chapter (V5Views.jsx, the same words in DepthViews.jsx)
{ const m = grab(J + 'V5Views.jsx', /\{L\.current \? `( · )\$\{\/\^\[AEIOU\]\/\.test\(L\.current\.persona\) \? 'an' : 'a'\}( )\$\{L\.current\.persona\}( decade)` : ''\}/);
  const w = `${m[1]}{an}${m[2]}{persona}${m[3]}`;
  const d = grab(J + 'DepthViews.jsx', /\{L\.current \? <>( · )\{\/\^\[AEIOU\]\/\.test\(L\.current\.persona\) \? 'an' : 'a'\}( )<b>\{L\.current\.persona\}<\/b>( decade)<\/> : null\}/);
  if (`${d[1]}{an}${d[2]}{persona}${d[3]}` !== w) throw new Error('the two decade clauses differ: stop and report');
  add('TEMPLATED/tpl_journey.json', ['next_decade'], w, 'code.JourneyStage.decade_clause', J + 'V5Views.jsx', "${L.current.persona} decade`", { an: 'a or an, by the first letter of the decade\'s name (chosen in code)', persona: 'the decade\'s name (its element)' }, 'The decade after the chapter on the album\'s Life Chapters tile (V5Views.jsx) and the older beats (DepthViews.jsx, the name in bold).'); }
// 4. the labels around the AcrossChart lines (V5Views.jsx)
add('TEMPLATED/tpl_journey.json', ['across_chart', 'head'], slots(grab(J + 'V5Views.jsx', /<span className="laylab">(\{name\.toUpperCase\(\)\} ACROSS YOUR CHART)<\/span>/)[1], { '{name.toUpperCase()}': 'NAME' }), 'code.V5Views.AcrossChart', J + 'V5Views.jsx', 'ACROSS YOUR CHART</span>', { NAME: 'the element name in capitals' }, 'head: the heading of the box.');
add('TEMPLATED/tpl_journey.json', ['across_chart', 'comes'], grab(J + 'V5Views.jsx', /<span className="v5-alab">(When it comes)<\/span>/)[1], 'code.V5Views.AcrossChart', J + 'V5Views.jsx', '<span className="v5-alab">When it comes</span>', null, 'comes: the label of the decades row.');
add('TEMPLATED/tpl_journey.json', ['across_chart', 'age'], grab(J + 'V5Views.jsx', /<em className="v5-aage">(Age)<\/em>/)[1], 'code.V5Views.AcrossChart', J + 'V5Views.jsx', '<em className="v5-aage">Age</em>', null, 'age: the word over the start ages of the decades row (the design pass only, LCV2).');
add('TEMPLATED/tpl_journey.json', ['across_chart', 'returns'], grab(J + 'V5Views.jsx', /<span className="v5-alab">(When it returns)<\/span>/)[1], 'code.V5Views.AcrossChart', J + 'V5Views.jsx', '<span className="v5-alab">When it returns</span>', null, 'returns: the label of the row of the periods.');
// 5. the label of the thread of grow and release (EnergyJourney.jsx)
add('TEMPLATED/tpl_journey.json', ['chart_asks'], grab(J + 'EnergyJourney.jsx', /<span className="ink-lab el-metric-lab">(Your chart asks)<\/span><ThreadEnds/)[1], 'code.EnergyJourney.chart_asks', J + 'EnergyJourney.jsx', 'el-metric-lab">Your chart asks</span>', null, 'The label of the thread whose two ends are the role words (Release, Grow) on the energy page.');
// 6. the Seeker locks of the stars (DepthViews.jsx)
{ const re = /<Lock what="(Every guest’s reading, and the guests your decades bring, open with Seeker\.)" onUpgrade=\{onUpgrade\} \/>/g; const all = [...src(J + 'DepthViews.jsx').matchAll(re)].map((m) => m[1]);
  if (all.length !== 2 || all[0] !== all[1]) throw new Error('the two stars Seeker locks are not two equal copies: stop and report');
  add('TEMPLATED/tpl_stars.json', ['seeker_lock', 'page'], all[0], 'code.DepthViews.stars_seeker_lock', J + 'DepthViews.jsx', '<Lock what="Every guest’s reading', null, 'page: the Seeker lock of the stars page (twice in DepthViews.jsx, the paper page and the cards).');
  add('TEMPLATED/tpl_stars.json', ['seeker_lock', 'card'], grab(J + 'DepthViews.jsx', /<p className="dp-locked">(Its full reading opens with Seeker\.)<\/p>/)[1], 'code.DepthViews.stars_seeker_lock', J + 'DepthViews.jsx', '<p className="dp-locked">Its full reading opens with Seeker.</p>', null, 'card: the lock line on a guest\'s card.'); }
// 7. the label of the year's cue on a domain (DepthViews.jsx)
add('00_NAMED/DOMAIN_STATE/domain_states.json', ['cue', 'label', 'year'], slots(grab(J + 'DepthViews.jsx', /aria-label=\{`(This year: \$\{YEAR_CUE\[x\.year\.dir\]\}, weight \$\{x\.year\.lvl\} of 3)`\}/)[1], { '${YEAR_CUE[x.year.dir]}': 'cue', '${x.year.lvl}': 'n' }), 'code.AlmanacViews.CUE', J + 'DepthViews.jsx', 'aria-label={`This year: ', { cue: 'the cue word of the state', n: 'its weight, 1 to 3' }, 'label.year: the label a screen reader reads on the year row of a domain\'s measures.');
// 8. the four life words under the gates (DomainsViews.jsx KEY)
{ const m = grab(J + 'DomainsViews.jsx', /const KEY = \['([^']+)', '([^']+)', '([^']+)', '([^']+)'\];/);
  ['year', 'month', 'day', 'hour'].forEach((g, i) => add('00_NAMED/GATE/gates.json', ['life_key', g], m[i + 1], 'code.DomainsViews.life_key', J + 'DomainsViews.jsx', 'const KEY = [', null, 'The word of the stretch of life of each gate, under the life line of the older domains hub (DomainsViews.jsx KEY, in gate order).')); }
// 9. the sub line of the domains hub (DomainsViews.jsx hubClaim)
{ const a = grab(J + 'DomainsViews.jsx', /parts\.push\(`\$\{NUM\[max\] \|\| max\}( seats rule )\$\{tops\.length > 1 \? '(each of them)' : '(it)'\}(\.)`\)/);
  add('TEMPLATED/tpl_domains.json', ['claim', 'rule_each'], `{number}${a[1]}${a[2]}${a[4]}`, 'code.DomainsViews.claim', J + 'DomainsViews.jsx', 'seats rule ${tops.length', { number: 'the number of seats, a number word (DomainsViews.jsx NUM)' }, 'rule_each, rule_one: how many seats rule the heaviest parts (each of them) or part (it).');
  add('TEMPLATED/tpl_domains.json', ['claim', 'rule_one'], `{number}${a[1]}${a[3]}${a[4]}`, 'code.DomainsViews.claim', J + 'DomainsViews.jsx', 'seats rule ${tops.length', { number: 'the number of seats, a number word (DomainsViews.jsx NUM)' }, null);
  const b = grab(J + 'DomainsViews.jsx', /parts\.push\(`\$\{list\(singles\)\}( )\$\{singles\.length > 1 \? '(hang on one seat apiece)' : '(hangs on one seat)'\}(\.)`\)/);
  add('TEMPLATED/tpl_domains.json', ['claim', 'hang_many'], `{names}${b[1]}${b[2]}${b[4]}`, 'code.DomainsViews.claim', J + 'DomainsViews.jsx', 'hang on one seat apiece', { names: 'the parts of life, joined with commas and "and"' }, 'hang_many, hang_one: the parts one seat rules.');
  add('TEMPLATED/tpl_domains.json', ['claim', 'hang_one'], `{names}${b[1]}${b[3]}${b[4]}`, 'code.DomainsViews.claim', J + 'DomainsViews.jsx', 'hang on one seat apiece', { names: 'the part of life' }, null);
  const c = grab(J + 'DomainsViews.jsx', /parts\.push\(`\$\{list\(empty\)\}( )\$\{empty\.length > 1 \? '(have)' : '(has)'\}( no ruler you can see yet\.)`\)/);
  add('TEMPLATED/tpl_domains.json', ['claim', 'none_many'], `{names}${c[1]}${c[2]}${c[4]}`, 'code.DomainsViews.claim', J + 'DomainsViews.jsx', 'no ruler you can see yet', { names: 'the parts of life, joined with commas and "and"' }, 'none_many, none_one: the parts no seat in sight rules.');
  add('TEMPLATED/tpl_domains.json', ['claim', 'none_one'], `{names}${c[1]}${c[3]}${c[4]}`, 'code.DomainsViews.claim', J + 'DomainsViews.jsx', 'no ruler you can see yet', { names: 'the part of life' }, null); }
// 10. the gates figure (BlueprintFigures.jsx): the gate captions, the verb of a tie, the two row labels
{ const m = grab(J + 'BlueprintFigures.jsx', /const CAP = \{ year: '([^']+)', month: '([^']+)', day: '([^']+)', hour: '([^']+)' \};/);
  ['year', 'month', 'day', 'hour'].forEach((g, i) => add('00_NAMED/GATE/gates.json', ['cap', g], m[i + 1], 'code.BlueprintFigures.CAP', J + 'BlueprintFigures.jsx', 'const CAP = {', null, 'The caption of each gate on the gates figure of the Blueprint (BlueprintFigures.jsx CAP).'));
  const t = grab(J + 'BlueprintFigures.jsx', /const TIE_WORD = \{ bind: '([^']+)', frame: '([^']+)', clash: '([^']+)', punish: '([^']+)', harm: '([^']+)', selfpunish: '([^']+)' \};/);
  ['bind', 'frame', 'clash', 'punish', 'harm', 'selfpunish'].forEach((k, i) => add('00_NAMED/BOND/bonds.json', ['tie_word', k], t[i + 1], 'code.BlueprintFigures.TIE_WORD', J + 'BlueprintFigures.jsx', 'const TIE_WORD = {', null, 'The verb of a tie, the title over its sign on the ties figure (BlueprintFigures.jsx TIE_WORD).'));
  add('TEMPLATED/tpl_depth.json', ['figure_rows', 'stems'], grab(J + 'BlueprintFigures.jsx', /<span className="bpf-rowlab s">([^<]+)<\/span>/)[1], 'code.BlueprintFigures.row_label', J + 'BlueprintFigures.jsx', '<span className="bpf-rowlab s">', null, 'stems, branches: the labels of the two rows of the gates figure.');
  add('TEMPLATED/tpl_depth.json', ['figure_rows', 'branches'], grab(J + 'BlueprintFigures.jsx', /<span className="bpf-rowlab b">([^<]+)<\/span>/)[1], 'code.BlueprintFigures.row_label', J + 'BlueprintFigures.jsx', '<span className="bpf-rowlab b">', null, null); }
// 11. the Blueprint title around the structure's name (depthResolve.js), the landing label (chaptersResolve.js), the line of a balanced chart (journeyData.js)
add('TEMPLATED/tpl_depth.json', ['blueprint_title'], slots(grab(R + 'depthResolve.js', /title: `(\$\{an\(en\)\.replace\(\/\^a\/, 'A'\)\} \$\{en\} · \$\{zh\})`, zh, en,/)[1], { "${an(en).replace(/^a/, 'A')}": 'An', '${en}': 'name', '${zh}': 'zh' }), 'code.depthResolve.blueprint_title', R + 'depthResolve.js', 'title: `${an(en)', { An: 'A or An, by the first letter of the name (chosen in code)', name: 'the name of the structure (code.chartDepth.STRUCTURE_NAME)', zh: 'its Chinese name' }, 'The title of the Blueprint: the structure\'s name with its article and its Chinese name.');
add('TEMPLATED/tpl_chapters.json', ['land_label'], slots(grab(R + 'chaptersResolve.js', /label: `(\$\{LAND_VERB\[kind\]\} your \$\{GATE_NAME\[b\.g\]\})`/)[1], { '${LAND_VERB[kind]}': 'verb', '${GATE_NAME[b.g]}': 'gate' }), 'code.chaptersResolve.land_label', R + 'chaptersResolve.js', 'label: `${LAND_VERB[kind]} your', { verb: 'the landing verb (code.chaptersResolve.LAND_VERB)', gate: 'the gate it lands on (code.positions.GATES name)' }, 'The landing label of a year card.');
{ const all = [...src(J + 'journeyData.js').matchAll(/verdict: '(Keep the mix\.)', dir: 'keep', verb: 'keep' \}/g)].map((m) => m[1]);
  if (all.length !== 2 || all[0] !== all[1]) throw new Error('the two balanced lines are not two equal copies: stop and report');
  add('TEMPLATED/tpl_journey.json', ['keep_line'], all[0], 'code.journeyData.keep_line', J + 'journeyData.js', "verdict: 'Keep the mix.'", null, 'The line of an energy on a Balanced chart (journeyData.js characterLine, twice). CONDITION.fold_verdict of Balanced holds "keep the mix." with a small k inside a longer line: another word.'); }
const docs = new Map(); const rows = new Map();
for (const u of U) {
  const p = path.join(OUT, ST + u.file); if (!docs.has(p)) docs.set(p, JSON.parse(fs.readFileSync(p, 'utf8')));
  let at = docs.get(p).candidates; for (const k of u.keys.slice(0, -1)) { if (typeof at[k] === 'string') throw new Error(`${u.keys.join('.')}: ${k} holds a word`); at = at[k] ||= {}; }
  const last = u.keys[u.keys.length - 1]; if (at[last] != null && at[last] !== u.words) throw new Error(`${u.file} ${u.keys.join('.')} holds other words`);
  at[last] = u.words;
  const rk = `${p}|${u.keys[0]}|${u.variable}`; const r = rows.get(rk) || { p, field: u.keys[0], variable: u.variable, places: new Set(), forms: [], fills: {}, notes: [] };
  r.places.add(u.place.replace(/^/, 'components/')); r.forms.push(u.keys.slice(1).join('.') || '-'); Object.assign(r.fills, u.fills || {}); if (u.note) r.notes.push(u.note); rows.set(rk, r);
}
for (const r of rows.values()) {
  const doc = docs.get(r.p); doc.$provenance ||= [];
  if (doc.$provenance.some((x) => x.field === r.field && x.batch === 'B26 G5' && x.variable === r.variable)) continue;
  doc.$provenance.push({ field: r.field, variable: r.variable, forms: r.forms, adopted_from: `app code, the words as the app held them at commit 6416a8e6 (9 December 2026): ${[...r.places].join(' · ')}`, date: '2026-12-09',
    ruling: 'owner Q31 and Q33 (7 December 2026): every reading word has its station JSON as the one source. B26 batch G5 (work/21/PLAN.md section 10: the words of the J lists). Read from the code by work/29/G5/scripts/jwords.mjs, never retyped.',
    batch: 'B26 G5', ...(Object.keys(r.fills).length ? { fills: r.fills } : {}), note: r.notes.join(' ') });
}
for (const [p, doc] of docs) fs.writeFileSync(p, JSON.stringify(doc, null, 2) + '\n');
for (const u of U) console.log(`${u.file} · ${u.keys.join('.')} = ${JSON.stringify(u.words)}   (components/${u.place})`);
console.log(`${U.length} words written into ${docs.size} station files`);
