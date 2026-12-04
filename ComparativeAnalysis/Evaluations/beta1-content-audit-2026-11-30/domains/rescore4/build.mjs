// The Domains, Blueprint and seat readings third re-score (2026-12-04, after the final pass landed): a copy of
// ../rescore2/build.mjs, which builds from the folder it sits in, with the same sample: the pages of ../rescore2/sample.json
// (itself the first re-score's sample), matched by title. Built here so ../rescore2/ is not touched.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface domains   --out <here>/domains
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface blueprint --out <here>/blueprint
//   node <here>/build.mjs   → seats/pages.json, groups/group-*.md, groups/sample-{D,B,S}.md (what the three auditors read),
//                             groups/catalogue-{domains,blueprint,seats}.md, sample.json, sample-lead.json (the first re-score's id of each page)
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const ROOT = path.resolve(HERE, '../../../../..') + '/';
const pos = await import(ROOT + 'Elementum_App/src/content/positions.js');
const { TG_PERSONA } = await import(ROOT + 'Elementum_App/src/content/tgNames.js');
const GOD_ID = { 比肩: 'bijian', 劫财: 'jiecai', 食神: 'shishen', 伤官: 'shangguan', 偏财: 'piancai', 正财: 'zhengcai', 七杀: 'qisha', 正官: 'zhengguan', 偏印: 'pianyin', 正印: 'zhengyin' };

// 1 · the seat pages: every field a reader can meet on a seat card, in the app's order (as on 2026-11-29)
const seats = [];
for (const [hz, gid] of Object.entries(GOD_ID)) for (const s of pos.SLOTS) {
  const id = `${gid}_${s.id}`; const r = pos.POSITION_READINGS[id]; if (!r) continue;
  const k = (f) => `POSITION ${id} · ${f}`; const sec = [];
  sec.push({ head: 'ON THE CARD (teaser)', sub: '', key: k('teaser'), text: r.teaser || '' });
  sec.push({ head: 'DEFLINE', sub: '', key: k('defline'), text: r.defline });
  sec.push({ head: 'READING', sub: '', key: k('reading'), text: r.reading });
  for (const [d, t] of Object.entries(r.domain_readings || {})) sec.push({ head: `DOMAIN · ${d}`, sub: '', key: k(`domain_readings.${d}`), text: t });
  sec.push({ head: 'WHEN IT RUNS LOW (shown when the chart is Underfueled)', sub: '', key: k('turn_catalyst'), text: r.turn_catalyst });
  sec.push({ head: 'WHEN IT RUNS HIGH (shown when the chart is Overfueled)', sub: '', key: k('turn_friction'), text: r.turn_friction });
  sec.push({ head: 'THE PEOPLE (deeper layers)', sub: '', key: k('relations'), text: r.relations });
  sec.push({ head: 'THE SHADOW (deeper layers)', sub: '', key: k('shadow_line'), text: r.shadow_line });
  sec.push({ head: 'HEALTH (deeper layers)', sub: '', key: k('health_line'), text: r.health_line });
  seats.push({ id: `S${String(seats.length + 1).padStart(3, '0')}`, group: ['year', 'month'].includes(s.gate) ? 'SA' : 'SB', god: gid, slot: s.id, gate: s.gate,
    title: `${pos.positionTerm(TG_PERSONA[hz], s)} · ${pos.CHAPTERS[s.gate]} · ruled domains ${r.domains.join(', ')}`, sections: sec.filter((x) => x.text) });
}
fs.mkdirSync(HERE + 'seats', { recursive: true }); fs.writeFileSync(HERE + 'seats/pages.json', JSON.stringify(seats, null, 1));

// 2 · the full groups, as on 2026-10-21 and 2026-11-29
const dom = JSON.parse(fs.readFileSync(HERE + 'domains/pages.json', 'utf8')); const bp = JSON.parse(fs.readFileSync(HERE + 'blueprint/pages.json', 'utf8'));
const D = { DA: ['family'], DB: ['wealth', 'love', 'unreached'], DC: ['career', 'health'], DD: ['growth', 'mind'], DE: ['social'] };
const groups = {};
for (const [g, ds] of Object.entries(D)) groups[g] = { title: `Domains pages (${ds.join(', ')})`, pages: dom.filter((p) => ds.includes(p.group)) };
const third = Math.ceil(bp.length / 3);
['BA', 'BB', 'BC'].forEach((g, i) => { groups[g] = { title: 'Blueprint pages', pages: bp.slice(i * third, (i + 1) * third) }; });
groups.SA = { title: 'Seat readings (Year and Month Gates)', pages: seats.filter((p) => p.group === 'SA') };
groups.SB = { title: 'Seat readings (Day and Hour Gates)', pages: seats.filter((p) => p.group === 'SB') };
const md = (p) => `## ${p.id} · ${p.title}\n\n` + p.sections.map((x) => `**${x.head}**${x.sub ? ' ' + x.sub : ''} [${x.key}]\n${x.text}\n`).join('\n') + (p.check?.summary ? `\n_Mechanical compound check: ${p.check.summary}_\n` : '');
fs.mkdirSync(HERE + 'groups', { recursive: true });
for (const [g, v] of Object.entries(groups)) fs.writeFileSync(HERE + `groups/group-${g}.md`, `# Group ${g} · ${v.title} · ${v.pages.length} pages\n\n` + v.pages.map(md).join('\n'));

// 3 · the sample: the same pages as the second re-score (../rescore2/sample.json, the first re-score's pages), matched by title (the chart, the domain or
// the seat), so the third re-score reads the same charts. The first re-score picked them by the rule of ../rescore/build.mjs
// (the pages that scored lowest on 2026-11-29, then a greedy fill for spread); that rule reads page sections, which the
// corrective batch and the final pass changed, so it is not rerun here. No score is read here.
const first = JSON.parse(fs.readFileSync(HERE + '../rescore2/sample.json', 'utf8'));
const pools = { D: dom, B: bp, S: seats };
const samples = { D: { title: 'Domains pages, a sample over the eight domains' }, B: { title: 'Blueprint pages, a sample' }, S: { title: 'Seat readings, a sample over the four gates and ten characters' } };
const why = {};
for (const [g, v] of Object.entries(samples)) {
  v.pages = first[g].map((x) => {
    // the "units no sampled chart reaches" page keeps its id; its count in the title moves with the content
    const p = pools[g].find((q) => q.title === x.title) || (/^Units no sampled chart reaches/.test(x.title) ? pools[g].find((q) => q.id === x.id && /^Units no sampled chart reaches/.test(q.title)) : null);
    if (!p) throw new Error(`sample ${g}: no page titled "${x.title}" in the rebuilt set`);
    why[p.id] = { first_rescore_id: x.id }; return p;
  });
}
for (const [g, v] of Object.entries(samples)) fs.writeFileSync(HERE + `groups/sample-${g}.md`, `# Sample ${g} · ${v.title} · ${v.pages.length} pages\n\n` + v.pages.map(md).join('\n'));
fs.writeFileSync(HERE + 'sample.json', JSON.stringify(Object.fromEntries(Object.entries(samples).map(([g, v]) => [g, v.pages.map((p) => ({ id: p.id, title: p.title }))])), null, 1));
fs.writeFileSync(HERE + 'sample-lead.json', JSON.stringify(why, null, 1));

// 4 · the catalogues for the cross-reader: every distinct unit of the full set once, with the pages that carry it
const fam = (k) => k.replace(/^(\w+) (\S+) · ([a-z_]+).*$/, '$1 · $3');
const catalogue = (name, gs) => { const cat = {}; let n = 0;
  for (const g of gs) for (const p of groups[g].pages) { n++; for (const x of p.sections) { if (!x.key || !x.text) continue; (cat[x.key] ||= { text: x.text, pages: [] }).pages.push(p.id); } }
  const byFam = {}; for (const [k, v] of Object.entries(cat)) (byFam[fam(k)] ||= []).push([k, v]);
  fs.writeFileSync(HERE + `groups/${name}.md`, `# Catalogue · ${Object.keys(cat).length} distinct units across ${n} pages\n\n` +
    Object.entries(byFam).sort().map(([f, list]) => `## ${f} · ${list.length}\n\n` + list.sort().map(([k, v]) => `- [${k}] (${v.pages.length} pages: ${v.pages.slice(0, 6).join(', ')}${v.pages.length > 6 ? ', …' : ''})\n  ${v.text}`).join('\n')).join('\n\n') + '\n');
  console.log(name, Object.keys(cat).length, 'units'); };
catalogue('catalogue-domains', ['DA', 'DB', 'DC', 'DD', 'DE']); catalogue('catalogue-blueprint', ['BA', 'BB', 'BC']); catalogue('catalogue-seats', ['SA', 'SB']);
for (const [g, v] of Object.entries(groups)) console.log(g, v.pages.length, 'pages');
for (const [g, v] of Object.entries(samples)) console.log('sample', g, v.pages.length, 'pages', v.pages.map((p) => p.id).join(' '));
