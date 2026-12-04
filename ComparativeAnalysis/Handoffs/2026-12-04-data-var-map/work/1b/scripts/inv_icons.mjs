// Phase 1B: every icon family. Read-only. Writes icons_existing.json.
import fs from 'node:fs';
const A = '/home/user/elementum/Elementum_App/'; const S = A + 'src/'; const SP = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/';
const W = '/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/';
const rd = (p) => fs.readFileSync(p, 'utf8');
const { READING_ICONS } = await import(S + 'icons/readingIcons.js');
const v1 = await import(S + 'icons/obsolete/readingIconsV1.js');
const symIds = (t) => [...new Set([...t.matchAll(/<symbol[^>]*?\bid=\\?["'`]([^"'`$\\]+)/g)].map((m) => m[1]))];
const jdefs = rd(S + 'components/journey/journeyDefs.js'); const rsp = rd(S + 'components/reading/ReadingSprite.jsx'); const pub = rd(A + 'public/icons.svg');
const listOf = (t, name) => { const m = t.match(new RegExp(`const ${name}\\s*=\\s*(\\[[^\\]]*\\])`)); return m ? Function(`return ${m[1]}`)() : []; };
const inJny = listOf(jdefs, 'READING_IN_JNY'); const inSprite = listOf(rsp, 'READING_IN_SPRITE');
const jnyBase = symIds(jdefs).map((x) => x.replace(/^jny-/, '')); const rspBase = symIds(rsp); const pubIds = symIds(pub);
const v1x = rd(S + 'icons/obsolete/readingIconsV1.jsx'); const v1ids = { JNY_V1: Object.keys(v1.JNY_V1), DM_PATHS_V1: Object.keys(v1.DM_PATHS_V1), CM_PATHS_V1: Object.keys(v1.CM_PATHS_V1), ReadingSpriteV1: symIds(v1x), SIGN_V1: [...(v1x.match(/SIGN_V1\s*=\s*\{([\s\S]*?)\n\};/) || [, ''])[1].matchAll(/^\s*['"]?([a-z-]+)['"]?:/gm)].map((m) => m[1]) };
const lib = fs.readdirSync('/home/user/elementum/Design/Library/obsolete-icons').filter((f) => f.endsWith('.svg')).map((f) => f.replace('.svg', ''));
const canon = JSON.parse(rd(SP + 'icr/canon.json')); const inuse = JSON.parse(rd(SP + 'icr/inuse.json'));
const { createHash } = await import('node:crypto'); const raw = JSON.parse(rd(SP + 'icr/raw.json')); const extras = JSON.parse(rd(SP + 'icr/extras.json')); const INL = {};
for (const r of raw.inline) { const h = 'inline:' + createHash('md5').update(r.inner).digest('hex').slice(0, 6); (INL[h] ||= { files: [] }).files.push(`src/${r.file}${r.line && r.line !== '0' ? ':' + r.line : ''}`); }
for (const [h, v] of Object.entries(extras)) if (INL['inline:' + h]) { INL['inline:' + h].name = v[0]; INL['inline:' + h].fam = v[1]; }
if (INL['inline:cb04f9']) { INL['inline:cb04f9'].name = 'Taichi, whole'; INL['inline:cb04f9'].fam = 'yy'; }
const inlineName = (id) => INL[id]?.name || (INL[id] ? `drawing in ${INL[id].files[0].replace('src/components/', '')}` : null);
// this run's own sighting of sprite ids, when the text walk has finished
const seenNow = {}; for (const f of fs.readdirSync(W + 'tmp').filter((x) => /^tw-.*-on\.json$|^tw-ref\.json$/.test(x))) { const d = JSON.parse(rd(W + 'tmp/' + f)); for (const [lab, v] of Object.entries(d.data)) { if (lab.startsWith('No door')) continue; for (const id of v.use || []) (seenNow[id.replace(/^jny-/, '')] ||= new Set()).add(lab); } }
const FAM = [
  ['el', 'Element marks', 'ELEMENT', 5, 'the element of the energy, the period or the Day Master'],
  ['fn', 'Function marks', 'FAMILY', 5, 'the function (ten-god family) of the energy'],
  ['dom', 'Parts of life', 'DOMAIN', 8, 'the part of life a seat or a period rules'],
  ['dm-measure', 'Day measures', 'DAY_MEASURE', 5, 'the day measure'],
  ['cm', 'Pair measures', 'PAIR_MEASURE', 7, 'the pair measure'],
  ['ic-condition', 'Conditions', 'CONDITION', 3, 'the condition: ic-charged Overfueled, ic-balanced Balanced, ic-receptive Underfueled'],
  ['ic-remedy', 'Remedies (older)', 'REMEDY', 2, 'the remedy: ic-channel, ic-fuel'],
  ['ar', 'Grow and Release arrows', 'POLE', 3, 'grow (ar-up) or release (ar-down). POLE is 3 and 2 are drawn: keep has no arrow'],
  ['sign', 'Day relation signs', 'DAY_SIGN', 8, 'the kind of the day’s lead: six landings, a star day, a Void day'],
  ['dm-stem', 'Day Master line marks (older)', 'STEM', 10, 'the Day Master stem'],
  ['yy', 'Yin and yang marks (older)', 'POLARITY', 2, 'the polarity'],
  ['read', 'Reading section marks (older)', 'none', 5, 'a fixed section of the older Reading tab'],
  ['tab', 'Tab bar', 'none', 5, 'fixed'],
  ['ico', 'Interface icons', 'none', null, 'fixed'],
  ['ic-ui', 'Interface icons in the journey sprite', 'none', null, 'fixed'],
  ['inline-el', 'First run element signs (inline)', 'ELEMENT', 5, 'the element, on the first run wheel'],
  ['inline-yy', 'Taichi marks (inline)', 'POLARITY', 2, 'the polarity of the Day Master: the whole taichi, or the reader’s side marked'],
  ['inline', 'Inline drawings with no id', 'none', null, 'fixed, drawn inside a component'],
];
const famOf = (id) => { if (id.startsWith('inline')) return INL[id]?.fam === 'obsign' ? 'inline-el' : INL[id]?.fam === 'yy' ? 'inline-yy' : 'inline'; const p = id.split('-')[0]; if (p === 'dm') return ['drive', 'mood', 'stamina', 'closeness', 'mind'].includes(id.slice(3)) ? 'dm-measure' : 'dm-stem'; if (p === 'ic') return ['charged', 'balanced', 'receptive'].includes(id.slice(3)) ? 'ic-condition' : ['channel', 'fuel'].includes(id.slice(3)) ? 'ic-remedy' : 'ic-ui'; return p; };
const all = new Set([...Object.keys(READING_ICONS), ...jnyBase, ...inJny, ...rspBase, ...inSprite, ...pubIds, ...canon.map((c) => c.base).filter((b) => !b.startsWith('inline:')), ...Object.keys(inuse.in_use), ...inuse.not_seen]);
const icons = [...all].sort().map((id) => { const c = canon.find((x) => x.base === id); const u = inuse.in_use[id]; return { id, family: famOf(id), name: c?.name || inlineName(id), sources: [READING_ICONS[id] ? 'src/icons/readingIcons.js' : null, jnyBase.includes(id) ? 'src/components/journey/journeyDefs.js BASE_DEFS (jny-)' : null, inJny.includes(id) ? 'journey sprite, taken from the collection (READING_IN_JNY)' : null, (rspBase.includes(id) || inSprite.includes(id)) ? 'src/components/reading/ReadingSprite.jsx' : null, pubIds.includes(id) ? 'public/icons.svg' : null, ...(id.startsWith('inline') ? (INL[id]?.files || ['inline in a component (file not recorded by the census)']) : [])].filter(Boolean), in_use_census_2026_12_03: !!u, screens_census: u ? u.screens : [], seen_this_run: seenNow[id] ? [...seenNow[id]].sort() : [], obsolete_twin: [v1ids.JNY_V1.includes(id) ? 'JNY_V1' : null, v1ids.ReadingSpriteV1.includes(id) ? 'ReadingSpriteV1' : null, id.startsWith('dm-') && v1ids.DM_PATHS_V1.includes(id.slice(3)) ? 'DM_PATHS_V1' : null, id.startsWith('cm-') && v1ids.CM_PATHS_V1.includes(id.slice(3)) ? 'CM_PATHS_V1' : null, id.startsWith('sign-') && v1ids.SIGN_V1.includes(id.slice(5)) ? 'SIGN_V1' : null, lib.includes(id) ? 'Design/Library/obsolete-icons' : null].filter(Boolean) }; });
const families = FAM.map(([key, name, axis, expect, picks]) => { const mem = icons.filter((i) => i.family === key); const used = mem.filter((i) => i.in_use_census_2026_12_03); return { family: key, name, axis, axis_count: expect, picked_by: picks, ids: mem.map((i) => i.id), count: mem.length, in_use: used.length, not_in_use: mem.filter((i) => !i.in_use_census_2026_12_03).map((i) => i.id), in_reading_collection: mem.filter((i) => READING_ICONS[i.id]).length, drawn_of_axis: expect ? `${used.length} drawn of ${expect}` : null, status: used.length === 0 ? 'not drawn by the new design' : used.length === mem.length ? 'in use' : 'partly in use' }; });
const marks = Object.entries(inuse.marks).map(([k, v]) => ({ mark: k, screens: v })); const chips = Object.entries(inuse.chips).map(([k, v]) => ({ chip: k.split('|')[0], cls: k.split('|')[1], screens: v }));
const out = { generated: '2026-12-04', sources: { reading_collection: 'src/icons/readingIcons.js READING_ICONS (' + Object.keys(READING_ICONS).length + ' ids)', journey_sprite: `src/components/journey/journeyDefs.js (${jnyBase.length} base symbols + ${inJny.length} taken from the collection)`, reading_sprite: `src/components/reading/ReadingSprite.jsx (${rspBase.length} own symbols + ${inSprite.length} from the collection)`, public_sprite: `public/icons.svg (${pubIds.length} symbols)`, census: 'scratchpad icr/inuse.json (2026-12-03, 5 runs, design switch on) and icr/canon.json (' + canon.length + ' entries)' },
  totals: { collection_families: [...new Set(icons.filter((i) => READING_ICONS[i.id]).map((i) => i.family))], no_source_named: icons.filter((i) => !i.sources.length).map((i) => i.id), distinct_ids: icons.length, with_an_id: icons.filter((i) => !i.id.startsWith('inline')).length, inline: icons.filter((i) => i.id.startsWith('inline')).length, in_use: icons.filter((i) => i.in_use_census_2026_12_03).length, not_in_use: icons.filter((i) => !i.in_use_census_2026_12_03).length, reading_collection: Object.keys(READING_ICONS).length },
  families, icons, inline_names_in_canon: canon.filter((c) => c.base.startsWith('inline:')).map((c) => c.name), drawn_marks: marks, seal_chips: chips,
  obsolete: { 'src/icons/obsolete/readingIconsV1.js': { JNY_V1: v1ids.JNY_V1, DM_PATHS_V1: v1ids.DM_PATHS_V1, CM_PATHS_V1: v1ids.CM_PATHS_V1 }, 'src/icons/obsolete/readingIconsV1.jsx': { ReadingSpriteV1: v1ids.ReadingSpriteV1, SIGN_V1: v1ids.SIGN_V1 }, 'Design/Library/obsolete-icons': { files: lib.length, ids: lib }, read_by: 'the switch-off screens only: journeyDefs.js, ReadingSprite.jsx, dayMeasureIcons.js, compatMeasureIcons.jsx, AlmanacViews.jsx take V1 where DP2 is false' },
  no_icon: [{ what: 'function measures', count: 15 }, { what: 'domain measures', count: 3 }, { what: 'stars', count: 19 }, { what: 'gods (personas)', count: 10 }, { what: 'the two remedies under the new design', count: 2 }] };
fs.writeFileSync(W + 'icons_existing.json', JSON.stringify(out));
console.log(JSON.stringify(out.totals)); for (const f of families) console.log(String(f.count).padStart(3), String(f.in_use).padStart(3), f.family.padEnd(13), f.axis.padEnd(13), f.status, '|', f.not_in_use.join(' '));
console.log('V1', Object.fromEntries(Object.entries(v1ids).map(([k, v]) => [k, v.length])), 'lib', lib.length, 'inJny', inJny.length, 'inSprite', inSprite.length);
