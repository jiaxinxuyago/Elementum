// The Stars third re-score (2026-12-04, after the final corrective pass landed): a copy of ../rescore2/build.mjs, unchanged below.
// The Stars second re-score (2026-12-04, after the corrective batch landed): a copy of ../rescore/build.mjs, unchanged below.
// The Stars re-score (2026-12-03, after the rewrite batch landed): a copy of ../build.mjs, which builds from the folder it sits in.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface stars --out <here>     → pages.json, pages/*.md (the landed text)
//   node <here>/build.mjs                                                             → groups/group-S*.md, groups/catalogue.md
// The first audit's pages, groups and audit files in ../ are not touched.
// The Stars section of the Beta 1 content audit (2026-11-30): pages → groups for the sealed auditors.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface stars --out <here>     → pages.json, pages/*.md
//   node <here>/build.mjs                                                             → groups/group-S*.md, groups/catalogue.md
// Four groups of about 30 pages (SA–SD; SD also holds the eight readers under sixteen and the unreached page T999),
// and a catalogue of every distinct unit with the pages that carry it, for the cross-reader.
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const pages = JSON.parse(fs.readFileSync(HERE + 'pages.json', 'utf8'));
const md = (p) => `## ${p.id} · ${p.title}\n\n` + p.sections.map((x) => `**${x.head}**${x.sub ? ' ' + x.sub : ''}${x.key ? ` [${x.key}]` : ''}\n${x.text}\n`).join('\n') + (p.check ? `\n_Compound check: ${p.check.summary}_\n` : '');
const groups = { SA: pages.slice(0, 30), SB: pages.slice(30, 60), SC: pages.slice(60, 90), SD: pages.slice(90) };
fs.mkdirSync(HERE + 'groups', { recursive: true });
for (const [g, list] of Object.entries(groups)) { const f = HERE + `groups/group-${g}.md`; fs.writeFileSync(f, `# Group ${g} · Stars pages · ${list.length} pages (${list[0].id} to ${list[list.length - 1].id})\n\n` + list.map(md).join('\n')); console.log(g, list.length, 'pages', Math.round(fs.statSync(f).size / 1024), 'KB'); }
const cat = {};
for (const p of pages) for (const x of p.sections) { if (!x.key || !x.text) continue; (cat[x.key] ||= { text: x.text, pages: [] }).pages.push(p.id); }
const NAME = {}; for (const p of pages) for (const x of p.sections) { const m = x.head.match(/· (the [A-Z][a-z]+ [A-Z][a-z]+) \(a star · (.+?)\)/); const id = (x.key.match(/^STAR (\w+)/) || [])[1]; if (m && id) NAME[id] = `${m[1]} ${m[2]}`; }
const star = (k) => (k.match(/^STAR (\w+)/) || [, 'page'])[1];
const ORDER = ['line', 'line.arriving', 'reading.year.now', 'reading.year.lived', 'reading.month.coming', 'reading.month.now', 'reading.month.lived', 'reading.day.coming', 'reading.day.now', 'reading.day.lived', 'reading.hour.coming', 'reading.hour.now', 'reading.hour.lived', 'arriving.decade.now', 'arriving.decade.coming', 'arriving.year'];
const rank = (k) => { const i = ORDER.indexOf(k.split(' · ')[1]); return i < 0 ? 99 : i; };
const by = {}; for (const [k, v] of Object.entries(cat)) (by[star(k)] ||= []).push([k, v]);
fs.writeFileSync(HERE + 'groups/catalogue.md', `# Catalogue · ${Object.keys(cat).length} distinct units across ${pages.length} pages, by star, in gate and tense order\n\n` +
  Object.entries(by).sort().map(([s, list]) => `## ${NAME[s] || s} (${s}) · ${list.length} units\n\n` + list.sort((a, b) => rank(a[0]) - rank(b[0])).map(([k, v]) => `- [${k}] (${v.pages.length} pages: ${v.pages.slice(0, 5).join(', ')}${v.pages.length > 5 ? ', …' : ''})\n  ${v.text}`).join('\n')).join('\n\n') + '\n');
console.log('catalogue', Object.keys(cat).length, 'units', Math.round(fs.statSync(HERE + 'groups/catalogue.md').size / 1024), 'KB');
