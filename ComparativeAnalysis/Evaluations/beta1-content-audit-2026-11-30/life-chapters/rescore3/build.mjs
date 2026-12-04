// The Life Chapters final pass (2026-12-04, after it landed): a copy of ../rescore2/build.mjs, unchanged but for this line.
// The Life Chapters second re-score (2026-12-04, after the corrective batch landed): a copy of ../rescore/build.mjs, which
// is a copy of ../build.mjs and builds from the folder it sits in (only ROOT is one level deeper).
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface chapters --out <here>     → pages.json, pages/ (the landed text)
//   node <here>/build.mjs                                                               → groups/, mechanical.json
// The first audit's and the first re-score's pages, groups and audit files are not touched.
// Life Chapters · Beta 1 content audit (2026-11-30): the groups for the sealed auditors.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface chapters --out <here>     → pages/, pages.json (111 pages + L999)
//   node <here>/build.mjs                                                               → groups/group-G1..G4.md, groups/catalogue.md, mechanical.json
// Pages are dealt round-robin so every group holds the whole spread (ages 10 to 80, the ten Day Masters, the three
// conditions, hour unknown). Each page gets one line of audit data the reader does not see (Day Master, gender, the four
// gates as element over element), read from the calculator, so an auditor can check the 生克 relation of every energy.
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const ROOT = path.resolve(HERE, '../../../../..') + '/';
const { calculateBaziChart } = await import(ROOT + 'Elementum_App/src/engine/calculator.js');
const { STEM_ELEM, HIDDEN_STEMS } = await import(ROOT + 'Elementum_App/src/engine/index.js');
const EN = { 木: 'Wood', 火: 'Fire', 土: 'Earth', 金: 'Metal', 水: 'Water', Wood: 'Wood', Fire: 'Fire', Earth: 'Earth', Metal: 'Metal', Water: 'Water' };
const YANG = new Set(['甲', '丙', '戊', '庚', '壬']);
const mainHidden = (b) => (HIDDEN_STEMS[b] || []).slice().sort((x, y) => y.w - x.w)[0]?.s;
const el = (s) => EN[STEM_ELEM[s]] || STEM_ELEM[s];

// the birth list of pages.mjs chaptersSurface, to recover each page's gender (the title does not carry it)
const YEARS = [...Array.from({ length: 18 }, (_, k) => 1991 + k), ...Array.from({ length: 33 }, (_, k) => 1958 + k), 2011, 2012, 2013, 2014, 2015, 2016, 1946, 1949, 1952, 1955];
const GENDER = {}; let i = 0;
for (const y of YEARS) for (const [mo, hr] of [[2, 3], [5, 9], [8, 15], [11, 21]]) { i++; GENDER[`${y}-${mo}-${1 + ((y * 7 + mo) % 27)} ${hr}`] = i % 2 ? 'male' : 'female'; }

const all = JSON.parse(fs.readFileSync(HERE + 'pages.json', 'utf8'));
const pages = all.filter((p) => p.id !== 'L999'); const unreached = all.find((p) => p.id === 'L999');
const meta = {};
for (const p of pages) {
  const m = p.title.match(/· (\w+) · age (\d+)( · no birth hour)? · born (\d+)-(\d+)-(\d+) (\d+):00/);
  const g = GENDER[`${m[4]}-${m[5]}-${m[6]} ${m[7]}`]; if (!g) throw new Error('no gender for ' + p.title);
  const chart = calculateBaziChart({ year: +m[4], month: +m[5], day: +m[6], hour: +m[7], location: 'Beijing', gender: g });
  const P = chart.pillars; const dm = P.day.stem; const hu = !!m[3];
  const gate = (k) => `${k[0].toUpperCase() + k.slice(1)} Gate ${el(P[k].stem)} over ${el(mainHidden(P[k].branch))}`;
  meta[p.id] = { dm, dmEl: el(dm), yang: YANG.has(dm), gender: g, condition: m[1], age: +m[2], hourUnknown: hu,
    line: `AUDIT DATA (not shown to the reader): Day Master ${YANG.has(dm) ? 'Yang' : 'Yin'} ${el(dm)} · ${g} · ${['year', 'month', 'day'].map(gate).join(' · ')}${hu ? ' · Hour Gate unknown (closed)' : ' · ' + gate('hour')}. The Home Chapter reads the energy under the Day Gate.` };
}
const md = (p) => `## ${p.id} · ${p.title}\n\n${meta[p.id] ? meta[p.id].line + '\n\n' : ''}` + p.sections.map((x) => `**${x.head}**${x.sub ? ' ' + x.sub : ''}${x.key ? ` [${x.key}]` : ''}\n${x.text}\n`).join('\n');
const G = ['G1', 'G2', 'G3', 'G4']; const groups = Object.fromEntries(G.map((g) => [g, []]));
pages.forEach((p, k) => groups[G[k % 4]].push(p));
fs.mkdirSync(HERE + 'groups', { recursive: true }); fs.mkdirSync(HERE + 'audit', { recursive: true });
for (const g of G) fs.writeFileSync(HERE + `groups/group-${g}.md`, `# Group ${g} · Life Chapters pages · ${groups[g].length} pages\n\n` + groups[g].map(md).join('\n'));
fs.writeFileSync(HERE + 'groups/group-unreached.md', `# Units no sampled chart reaches · ${unreached.sections.length} units, read raw ({el}, {g}, {e} are element names filled per chart)\n\n` + md(unreached));

// the catalogue for the cross-reader: every distinct unit once, by family, with the pages that carry it, and the page index
const cat = {};
for (const p of pages) for (const x of p.sections) { if (!x.key) continue; (cat[x.key] ||= { texts: new Set(), pages: [] }); cat[x.key].texts.add(x.text); cat[x.key].pages.push(p.id); }
const fam = (k) => { const m = k.match(/^ENERGY (\w+) · ([a-z_]+)/); if (m) return `ENERGY ${m[1]} · ${m[2]}`; const t = k.match(/^TEMPLATED (\w+) · ([a-z_]+)\.?([a-z_]+)?/); return t ? `SHARED ${t[1]} · ${t[2]}${t[2] === 'land' ? '.' + t[3] : ''}` : k; };
const byFam = {}; for (const [k, v] of Object.entries(cat)) (byFam[fam(k)] ||= []).push([k, v]);
const idx = pages.map((p, k) => `| ${p.id} | ${G[k % 4]} | ${meta[p.id].yang ? 'Yang' : 'Yin'} ${meta[p.id].dmEl} | ${meta[p.id].condition} | ${meta[p.id].age} | ${meta[p.id].gender} | ${meta[p.id].hourUnknown ? 'unknown' : 'known'} |`).join('\n');
fs.writeFileSync(HERE + 'groups/catalogue.md', `# Catalogue · ${Object.keys(cat).length} distinct units across ${pages.length} pages (element names as filled on the first page that carries the unit)\n\n## Page index\n\n| page | group file | Day Master | condition | age | gender | hour |\n|---|---|---|---|---|---|---|\n${idx}\n\n` +
  Object.entries(byFam).sort().map(([f, list]) => `## ${f} · ${list.length}\n\n` + list.sort().map(([k, v]) => { const u = [...new Set(v.pages)]; return `- [${k}] (${u.length} pages: ${u.slice(0, 6).join(', ')}${u.length > 6 ? ', …' : ''})\n  ${[...v.texts][0]}`; }).join('\n')).join('\n\n') + '\n');

// mechanical counts for the lead (not shown to the auditors): the same unit twice on one page, by kind
const rep = { pages: pages.length, pagesWithRepeat: 0, byKind: {}, list: [] };
for (const p of pages) { const seen = {}; for (const x of p.sections) if (x.key && !x.nonProse) seen[x.key] = (seen[x.key] || 0) + 1;
  const d = Object.entries(seen).filter(([, n]) => n > 1); if (!d.length) continue; rep.pagesWithRepeat++;
  for (const [k, n] of d) { const kind = (k.match(/· ([a-z_]+(?:\.year)?)/) || [])[1]; (rep.byKind[kind] ||= { pages: new Set(), keys: new Set() }); rep.byKind[kind].pages.add(p.id); rep.byKind[kind].keys.add(k); rep.list.push({ page: p.id, key: k, times: n }); } }
for (const k of Object.keys(rep.byKind)) rep.byKind[k] = { pages: rep.byKind[k].pages.size, keys: [...rep.byKind[k].keys].sort() };
fs.writeFileSync(HERE + 'mechanical.json', JSON.stringify({ spread: { dayMasters: count(Object.values(meta).map((m) => `${m.yang ? 'Yang' : 'Yin'} ${m.dmEl}`)), condition: count(Object.values(meta).map((m) => m.condition)), gender: count(Object.values(meta).map((m) => m.gender)), hourUnknown: Object.values(meta).filter((m) => m.hourUnknown).length, ages: { min: Math.min(...Object.values(meta).map((m) => m.age)), max: Math.max(...Object.values(meta).map((m) => m.age)), under16: Object.values(meta).filter((m) => m.age < 16).length, over68: Object.values(meta).filter((m) => m.age > 68).length } }, repeats: rep, meta }, null, 1));
function count(a) { const o = {}; for (const x of a) o[x] = (o[x] || 0) + 1; return o; }
for (const g of G) console.log(g, groups[g].length, 'pages', Math.round(fs.statSync(HERE + `groups/group-${g}.md`).size / 1024), 'KB');
console.log('catalogue', Object.keys(cat).length, 'units', Math.round(fs.statSync(HERE + 'groups/catalogue.md').size / 1024), 'KB · unreached', unreached.sections.length);
console.log('pages with a unit repeated word for word:', rep.pagesWithRepeat, 'of', pages.length, JSON.stringify(Object.fromEntries(Object.entries(rep.byKind).map(([k, v]) => [k, v.pages]))));
