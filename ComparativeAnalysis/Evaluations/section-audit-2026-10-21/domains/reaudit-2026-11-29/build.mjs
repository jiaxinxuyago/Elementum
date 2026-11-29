// The Domains + Blueprint + seat readings re-audit (owner 2026-11-29: "Do the ten remaining items now", Domains
// open item 4). Same method and grouping as the 2026-10-21 audit, on the content as landed after the humanized batch,
// plus the seat readings (the seat card on the energy page and the Domains seat card), which that audit did not cover.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface domains   --out <here>/domains
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface blueprint --out <here>/blueprint
//   node <here>/build.mjs      → seats/pages.json, groups/group-*.md, groups/catalogue.md
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const ROOT = path.resolve(HERE, '../../../../..') + '/';
const pos = await import(ROOT + 'Elementum_App/src/content/positions.js');
const { TG_PERSONA } = await import(ROOT + 'Elementum_App/src/content/tgNames.js');
const GOD_ID = { 比肩: 'bijian', 劫财: 'jiecai', 食神: 'shishen', 伤官: 'shangguan', 偏财: 'piancai', 正财: 'zhengcai', 七杀: 'qisha', 正官: 'zhengguan', 偏印: 'pianyin', 正印: 'zhengyin' };

// 1 · the seat pages: every field a reader can meet on a seat card, in the app's order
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
  seats.push({ id: `S${String(seats.length + 1).padStart(3, '0')}`, group: ['year', 'month'].includes(s.gate) ? 'SA' : 'SB',
    title: `${pos.positionTerm(TG_PERSONA[hz], s)} · ${pos.CHAPTERS[s.gate]} · ruled domains ${r.domains.join(', ')}`, sections: sec.filter((x) => x.text) });
}
fs.mkdirSync(HERE + 'seats', { recursive: true }); fs.writeFileSync(HERE + 'seats/pages.json', JSON.stringify(seats, null, 1));

// 2 · the groups, as on 2026-10-21 (DA–DE by domain, BA–BC thirds of the Blueprint), plus SA (Year and Month seats), SB (Day and Hour)
const dom = JSON.parse(fs.readFileSync(HERE + 'domains/pages.json', 'utf8')); const bp = JSON.parse(fs.readFileSync(HERE + 'blueprint/pages.json', 'utf8'));
const D = { DA: ['family'], DB: ['wealth', 'love', 'unreached'], DC: ['career', 'health'], DD: ['growth', 'mind'], DE: ['social'] };
const groups = {};
for (const [g, ds] of Object.entries(D)) groups[g] = { title: `Domains pages (${ds.join(', ')})`, pages: dom.filter((p) => ds.includes(p.group)) };
const third = Math.ceil(bp.length / 3);
['BA', 'BB', 'BC'].forEach((g, i) => { groups[g] = { title: 'Blueprint pages', pages: bp.slice(i * third, (i + 1) * third) }; });
groups.SA = { title: 'Seat readings (Year and Month Gates)', pages: seats.filter((p) => p.group === 'SA') };
groups.SB = { title: 'Seat readings (Day and Hour Gates)', pages: seats.filter((p) => p.group === 'SB') };
const md = (p) => `## ${p.id} · ${p.title}\n\n` + p.sections.map((x) => `**${x.head}**${x.sub ? ' ' + x.sub : ''} [${x.key}]\n${x.text}\n`).join('\n');
fs.mkdirSync(HERE + 'groups', { recursive: true });
for (const [g, v] of Object.entries(groups)) fs.writeFileSync(HERE + `groups/group-${g}.md`, `# Group ${g} · ${v.title} · ${v.pages.length} pages\n\n` + v.pages.map(md).join('\n'));

// 3 · the catalogue: every distinct unit once, with the pages that carry it (for the cross-reader)
const cat = {};
for (const [g, v] of Object.entries(groups)) for (const p of v.pages) for (const x of p.sections) { if (!x.key || !x.text) continue; (cat[x.key] ||= { text: x.text, pages: [] }).pages.push(p.id); }
const fam = (k) => k.replace(/^(\w+) (\S+) · ([a-z_]+).*$/, '$1 · $3');
const byFam = {}; for (const [k, v] of Object.entries(cat)) (byFam[fam(k)] ||= []).push([k, v]);
fs.writeFileSync(HERE + 'groups/catalogue.md', `# Catalogue · ${Object.keys(cat).length} distinct units across ${Object.values(groups).reduce((n, v) => n + v.pages.length, 0)} pages\n\n` +
  Object.entries(byFam).sort().map(([f, list]) => `## ${f} · ${list.length}\n\n` + list.sort().map(([k, v]) => `- [${k}] (${v.pages.length} pages: ${v.pages.slice(0, 6).join(', ')}${v.pages.length > 6 ? ', …' : ''})\n  ${v.text}`).join('\n')).join('\n\n') + '\n');
for (const [g, v] of Object.entries(groups)) console.log(g, v.pages.length, 'pages');
console.log('catalogue', Object.keys(cat).length, 'units');
