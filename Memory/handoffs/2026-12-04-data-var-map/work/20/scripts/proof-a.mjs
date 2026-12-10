// B28 proof: for every class (A) variable of the B25 audit, every unit the loader returns equals,
// character for character, the words the existing generated module holds at the same station place.
//   node proof-a.mjs <worktree>          (run from anywhere; reads the worktree's files)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const W = path.resolve(process.argv[2]);
const APP = path.join(W, 'Elementum_App');
const imp = (p) => import(pathToFileURL(path.join(APP, p)).href);
const { loadMap } = await imp('tools/datamap/load.mjs');
const { buildTemplates } = await imp('tools/datamap/templates.mjs');
const { readingContent } = await imp('src/content/readingContentLoader.js');
const audit = JSON.parse(fs.readFileSync(new URL('../../18/audit.json', import.meta.url), 'utf8'));
// B29: the address is variable, sign (own step), member, form, alternate. No member '-' and no slot-name form.
const A = audit.variables.filter((v) => v.cls === 'A').map((v) => v.id);

// the generated modules of today
const M = {
  almanac: (await imp('src/content/almanac.js')).ALMANAC_UNITS,
  depth: (await imp('src/content/depth.js')).DEPTH_UNITS,
  chapters: (await imp('src/content/depthChaptersEnergy.js')).ENERGY_CHAPTER_UNITS,
  stars: (await imp('src/content/depthStars.js')).STAR_UNITS,
  year: (await imp('src/content/year.js')).YEAR_UNITS,
  domains: (await imp('src/content/domains.js')).DOMAINS_CONTENT,
  dm: (await imp('src/content/dmPools.js')).DM_POOLS,
};
const GOD_ZH = { bijian: '比肩', jiecai: '劫财', shishen: '食神', shangguan: '伤官', piancai: '偏财', zhengcai: '正财', qisha: '七杀', zhengguan: '正官', pianyin: '偏印', zhengyin: '正印' };
const STEMS = { jia: '甲', yi: '乙', bing: '丙', ding: '丁', wu: '戊', ji: '己', geng: '庚', xin: '辛', ren: '壬', gui: '癸' };
const UNITS = { tpl_almanac: 'almanac', tpl_depth: 'depth', tpl_chapters: 'chapters', tpl_stars: 'stars', tpl_year: 'year' };
const TPL_DOMAINS = { domain_gaps: 'gaps', domain_unruled: 'unruled', domain_unruled_headline: 'unruledHeadline', domain_waiting: 'waiting', domain_waiting_headline: 'waitingHeadline', domain_note: 'notes' };
const steps = (key) => [...key.slice('candidates'.length).matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));
const walk = (o, s) => s.reduce((x, k) => (x == null ? x : x[k]), o);
// where a station place lives in the generated modules, and the module it lives in
function generated(file, key) {
  const [folder, name] = file.replace('Reading/Database/templates/by_axis/json/', '').replace(/\.json$/, '').split('/');
  const s = steps(key);
  if (folder === 'TEMPLATED' && UNITS[name] && s[0] === 'units' && s.length === 2) { const mod = UNITS[name]; return { mod, has: s[1] in M[mod], words: M[mod][s[1]] }; }
  if (folder === 'TEMPLATED' && name === 'tpl_domains' && TPL_DOMAINS[s[0]]) return { mod: 'domains', words: walk(M.domains[TPL_DOMAINS[s[0]]], s.slice(1)) };
  if (folder === 'POSITION' && s[0] === 'domain_climb') return { mod: 'domains', words: walk(M.domains.seats[name]?.domains, s.slice(1)) };
  if (folder === 'GOD' && s[0] === 'decade_lines') return { mod: 'domains', words: walk(M.domains.decades[GOD_ZH[name]], s.slice(1)) };
  if (folder === 'TG_PATTERN' && s[0] === 'domain_lines') return { mod: 'domains', words: walk(M.domains.patterns[name]?.readings, s.slice(1)) };
  if (folder === 'TG_PATTERN' && s[0] === 'fused_line') return { mod: 'domains', words: M.domains.patterns[name]?.fused_line };
  if (folder === 'STEM' && ['gifts', 'shadows', 'door_note', 'energy_faces'].includes(s[0])) return { mod: 'dm', words: walk(M.dm[STEMS[name]], s) };
  return null;
}
// the address rule of the tool (DESIGN.md section 2)
const map = loadMap();
const { files } = buildTemplates(map, { root: W });
const byVar = Object.fromEntries(files.map((f) => [f.variable, JSON.parse(f.content)]));
let units = 0, same = 0, slotForms = 0; const bad = []; const per = {}; const usedPlaces = { almanac: new Set(), depth: new Set(), chapters: new Set(), stars: new Set(), year: new Set() };
for (const id of A) {
  const t = byVar[id]; const alts = t.alternates?.names || [];
  const rows = [];
  for (const s of t.slots) {
    if (s.state !== 'pointer' || s.at?.kind !== 'station') continue;
    let form = s.form ?? '-', alt = '-';
    for (const a of alts) { if (form === a) { form = '-'; alt = a; } else if (form.endsWith('.' + a)) { form = form.slice(0, -a.length - 1); alt = a; } }
    rows.push({ s, sign: s.year_sign || '-', member: s.member ?? '-', form, alt });
  }
  const n = new Map(); for (const r of rows) { const k = JSON.stringify([r.sign, r.member, r.form, r.alt]); n.set(k, (n.get(k) || 0) + 1); }
  per[id] = 0;
  for (const r of rows) {
    if (n.get(JSON.stringify([r.sign, r.member, r.form, r.alt])) > 1) bad.push(`${id}: the cell of "${r.s.slot}" is shared`);
    if (r.member === '-') bad.push(`${id}: "${r.s.slot}" has no member`);
    if (r.form === r.s.slot) slotForms++;
    const got = readingContent.unit(id, r.member, r.form, r.alt, { sign: r.sign });
    const g = generated(r.s.at.file, r.s.at.key);
    units++; per[id]++;
    if (g && UNITS[path.basename(r.s.at.file, '.json')]) usedPlaces[g.mod].add(steps(r.s.at.key)[1]);
    if (!g) bad.push(`${id}: no generated place for ${r.s.at.file} ${r.s.at.key}`);
    else if (typeof g.words !== 'string') bad.push(`${id}: the generated module ${g.mod} holds no words at ${r.s.at.key}`);
    else if (got !== g.words) bad.push(`${id} > ${r.member} > ${r.form} > ${r.alt}: loader ${JSON.stringify(got)} vs ${g.mod} ${JSON.stringify(g.words)}`);
    else same++;
  }
}
const withUnits = Object.values(per).filter((x) => x > 0).length;
console.log(`class (A) variables: ${A.length}, with units: ${withUnits}, with none yet: ${A.filter((id) => !per[id]).join(', ')}`);
console.log(`units compared: ${units}, identical: ${same}, different or missing: ${bad.length}`);
for (const b of bad.slice(0, 30)) console.log('  ' + b);
// coverage of the unit modules: their units that no (A) variable points at
for (const [mod, set] of Object.entries(usedPlaces)) {
  const all = Object.keys(M[mod]); const left = all.filter((k) => !set.has(k));
  console.log(`  ${mod}: ${all.length} units in the module, ${set.size} reached through (A) variables, ${left.length} not${left.length ? ` (for example ${left.slice(0, 3).map((k) => JSON.stringify(k)).join(', ')})` : ''}`);
}
// the loader against the file: every leaf of the file comes back through unit()
const data = JSON.parse(fs.readFileSync(path.join(APP, 'src/content/reading-content.json'), 'utf8'));
let leaves = 0, back = 0;
let dash = 0;
for (const [id, gs] of Object.entries(data.variables)) for (const [g, ms] of Object.entries(gs)) for (const [m, fs_] of Object.entries(ms)) for (const [f, as] of Object.entries(fs_)) for (const [a, w] of Object.entries(as)) {
  leaves++; if (readingContent.unit(id, m, f, a, { sign: g }) === w) back++;
  if (m === '-') dash++;
  if (f !== '-' && f.includes(' · ')) slotForms++; // the fallback form is a slot name, and a slot name of a registry key holds ' · '
}
console.log(`every leaf of the file through unit(): ${back} of ${leaves}. Members '-': ${dash}. Forms that are a slot name: ${slotForms}`);
// a list item's form is the same on every member: the forms of the list variables, member by member
for (const id of ['STEM.gifts', 'STEM.stem_keywords', 'GOD.adj_catalyst', 'CONDITION.reading', 'POSITION.domains', 'ELEMENT_GOD.fn_reading', 'FUNCTION_METRICS.bars']) {
  const ms = data.variables[id]['-']; const sets = Object.values(ms).map((x) => Object.keys(x).sort().join(' '));
  console.log(`  ${id}: ${Object.keys(ms).length} members, ${new Set(sets).size} distinct form lists, e.g. ${Object.keys(Object.values(ms)[0]).slice(0, 6).join(' ')}`);
}
// out of reach: every pointer slot the map marks out_of_reach is listed in the file, and nothing else
const offMap = new Set(); const AL = (t) => t.alternates?.names || [];
for (const e of files) { const t = JSON.parse(e.content); for (const s of t.slots) { if (s.state !== 'pointer' || s.at?.kind !== 'station' || !s.out_of_reach || !t.variable.type.startsWith('text.')) continue; let fm = s.form ?? '-', a = '-'; for (const x of AL(t)) { if (fm === x) { fm = '-'; a = x; } else if (fm.endsWith('.' + x)) { fm = fm.slice(0, -x.length - 1); a = x; } } offMap.add(JSON.stringify([e.variable, s.year_sign || '-', s.member, fm, a])); } }
const offFile = new Set(Object.entries(data.out_of_reach || {}).flatMap(([id, l]) => l.map((x) => JSON.stringify([id, ...x]))));
const offSame = offMap.size === offFile.size && [...offMap].every((x) => offFile.has(x));
const stat = 'tpl_depth · STRUCTURE · status';
console.log(`out of reach: ${offMap.size} slots in the map, ${offFile.size} addresses in the file, the same: ${offSame}. members() of ${stat}: ${readingContent.members(stat).length}, with { outOfReach: true }: ${readingContent.members(stat, { outOfReach: true }).length}. unit() of an out-of-reach address: ${readingContent.unit(stat, 'jianlu_ge.formed.none') ? 'words' : 'NULL'}`);
// fill-ins
const { fill } = await imp('src/content/readingContentLoader.js');
const t1 = fill('{El} feeds {the archetype} in {x}', { El: 'Fire', 'the archetype': 'the Blade' });
const t3 = readingContent.unit('tpl_year · feel', 'body.core_over', '-', '-', { sign: '丙午' }); const t4 = readingContent.unit('tpl_year · feel', 'body.core_over');
console.log(`sign step: feel 丙午 body.core_over ${t3 ? 'found' : 'MISSING'}, with no sign ${t4 === null ? 'null' : 'FOUND'}`);
const t2 = fill('{el} and {g}', { el: 'Wood' }, { missing: 'empty' });
console.log(`fill: ${JSON.stringify(t1)} · ${JSON.stringify(t2)}`);
process.exit(!offSame || !readingContent.unit(stat, 'jianlu_ge.formed.none') || bad.length || back !== leaves || dash || slotForms || !t3 || t4 !== null || leaves !== 7610 || t1 !== 'Fire feeds the Blade in {x}' || t2 !== 'Wood and ' ? 1 : 0);
