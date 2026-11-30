// The Day Master section of the Beta 1 content audit (2026-11-30): groups, catalogue and the mechanical law scan.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface daymaster --out <here>     → pages.json, pages/*.md
//   node <here>/build.mjs                                                                  → groups/group-*.md, groups/catalogue.md, groups/raw-energy-lines.md, mechanical.json
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const { checkPage } = await import(path.resolve(HERE, '../../../Prompts/audit/page-check.mjs'));
const pages = JSON.parse(fs.readFileSync(HERE + 'pages.json', 'utf8'));
const G = { GA: ['甲', '乙'], GB: ['丙', '丁'], GC: ['戊', '己'], GD: ['庚', '辛'], GE: ['壬', '癸'] };
const NAME = { GA: 'Wood Day Masters (甲 Oak, 乙 Vine)', GB: 'Fire Day Masters (丙 Sun, 丁 Candle)', GC: 'Earth Day Masters (戊 Mountain, 己 Field)', GD: 'Metal Day Masters (庚 Blade, 辛 Jewel)', GE: 'Water Day Masters (壬 Ocean, 癸 Rain), and the unreached units D999' };
const ORDER = { Underfueled: 0, Balanced: 1, Overfueled: 2 };
// one compound check per screen: the reader meets one screen at a time, so a word repeated across screens is not a finding
const screens = (p) => { const out = []; let cur = null; for (const s of p.sections) { if (/^SCREEN \d/.test(s.head)) { cur = { name: s.head, sections: [] }; out.push(cur); } else if (cur) cur.sections.push(s); } return out; };
const md = (p) => {
  if (p.id.startsWith('D99')) return `## ${p.id} · ${p.title}\n\n` + p.sections.map((x) => `[${x.key}]\n${x.text}\n`).join('\n');
  let t = `## ${p.id} · ${p.title}\n\n`;
  for (const sc of screens(p)) {
    const head = p.sections.find((s) => s.head === sc.name);
    t += `### ${sc.name}\n${head.text}\n\n` + sc.sections.map((x) => `**${x.head}**${x.sub ? ' ' + x.sub : ''}${x.key && !x.nonProse ? ` [${x.key}]` : ''}\n${x.text}\n`).join('\n');
    const c = checkPage({ sections: sc.sections, exempt: p.exempt }); const f = (c.findings || []).slice(0, 8).join('; ');
    t += `\n_Compound check, this screen: ${c.words} words${f ? '; ' + f : '; nothing over the limits'}_\n\n`;
  }
  return t;
};
fs.mkdirSync(HERE + 'groups', { recursive: true }); fs.mkdirSync(HERE + 'audit', { recursive: true });
for (const [g, stems] of Object.entries(G)) {
  const ps = pages.filter((p) => stems.includes(p.stem)).sort((a, b) => stems.indexOf(a.stem) - stems.indexOf(b.stem) || ORDER[a.condition] - ORDER[b.condition] || a.id.localeCompare(b.id));
  if (g === 'GE') ps.push(...pages.filter((p) => p.id === 'D999'));
  fs.writeFileSync(HERE + `groups/group-${g}.md`, `# Group ${g} · ${NAME[g]} · ${ps.length} pages\n\n` + ps.map(md).join('\n'));
  console.log(g, ps.map((p) => p.id).join(' '), (fs.statSync(HERE + `groups/group-${g}.md`).size / 1024).toFixed(0) + ' KB');
}
// the catalogue: every distinct unit once, by family, with the pages that carry it (for the cross-reader)
const cat = {};
for (const p of pages) for (const x of p.sections) { if (!x.key || x.nonProse || !x.text) continue; const k = `${x.key} ¦ ${x.text}`; (cat[k] ||= { key: x.key, text: x.text, head: x.head.replace(/^ENERGY \w+ · /, '').replace(/^REVELATION \d · /, ''), pages: [] }).pages.push(p.id); }
const fam = (u) => { const k = u.key;
  if (/^STEM_BAND/.test(k)) return '02 · How am I running: the 30 band paragraphs (STEM_BAND · yourNature_desc), three per Day Master';
  if (/^STEM \S+ · ladder\.overrides/.test(k) && !k.includes('+')) return '05 · Ladder rows a Day Master overrides';
  if (/^STEM/.test(k)) return '01 · The ten Day Masters: stem lines (ladder, claims, inscription, manifesto, the sign, your nature, the edge)';
  if (/^PAIR \S+ · (head|story)/.test(k)) return '03 · The 50 pair cells: sheet headline and story (Yang stem: head, story; Yin stem: head_yin, story_yin)';
  if (/^TEMPLATED tpl_ladder · (nature_pair|element_heading)/.test(k)) return '04 · Ladder rung 1: each element in nature, seen from each core';
  if (/^TEMPLATED tpl_ladder · (in_you|notice|try|bridge)/.test(k)) return '06 · Ladder rungs 3 to 5: in you, you might notice, try (with the bridged steps)';
  if (/^TEMPLATED tpl_ladder/.test(k)) return '07 · Ladder: the model, the functions, how you run, the type sentences';
  if (/^CONDITION|tpl_codex|tpl_rx|tpl_type|tpl_now/.test(k)) return '08 · The condition reading, the run tests, the type line';
  if (/^code /.test(k)) return '10 · Energy page: the "in your chart" line written in code';
  return '09 · Energy page under the rungs: the relation, the function teaser, what it means now, the remedy, the edge'; };
const byFam = {}; for (const u of Object.values(cat)) (byFam[fam(u)] ||= []).push(u);
const raw = pages.filter((p) => p.id === 'D998');
fs.writeFileSync(HERE + 'groups/catalogue.md', `# Catalogue · ${Object.keys(cat).length} distinct units across ${pages.filter((p) => !p.id.startsWith('D99')).length} pages\n\nEach unit once, with the pages that show it. The engine-filled lines appear once per filled form.\n\n` +
  Object.entries(byFam).sort().map(([f, list]) => `## ${f} · ${list.length}\n\n` + list.sort((a, b) => a.key.localeCompare(b.key)).map((u) => `- [${u.key}] (${u.head}; ${u.pages.length} pages: ${u.pages.slice(0, 5).join(', ')}${u.pages.length > 5 ? ', …' : ''})\n  ${u.text}`).join('\n')).join('\n\n') + '\n\n' +
  pages.filter((p) => p.id === 'D999').map(md).join('\n'));
fs.writeFileSync(HERE + 'groups/raw-energy-lines.md', `# The pair cells' energy-page lines no sampled page shows, read raw\n\n` + raw.map(md).join('\n'));
console.log('catalogue', Object.keys(cat).length, 'units', (fs.statSync(HERE + 'groups/catalogue.md').size / 1024).toFixed(0) + ' KB');

// the mechanical law scan (the lead's own check, not an audit): every distinct unit against the punctuation and word laws and its field's budget
const LAWS = [['em or en dash', /[—–]/], ['semicolon', /;/], ['colon', /:/], ['hedge', /\b(may|might|perhaps|probably|likely|tends? to|sometimes|often)\b/i], ['"you can"', /\byou can\b(?!['’]t)/i],
  ['fate or courtroom word', /\b(fate|fated|destiny|destined|lucky|luck|fortune|verdict)\b/i], ['"tames"', /\btam(e|es|ed|ing)\b/i], ['banned word', /\b(delve|tapestry|testament|pivotal|crucial|intricate|robust|seamless|foster|underscore|showcase|leverage|vibrant|nestled|profound|realm|unlock|elevate|resonate|navigate|landscape|journey|trauma|trigger|boundaries|karma|cosmic|universe)\b/i],
  ['system word in a sentence', /\b(catalyst|friction|day master|pillar|ten gods|bazi)\b/i], ['italic or markup', /(^|\s)[*_][^*_\s][^*_]*[*_](\s|$)|<\/?(i|em)>/], ['digit', /\d/], ['"room"', /\broom\b/i]];
const BUDGET = [[/^STEM \S+ · ladder\./, 0, 28], [/^TEMPLATED tpl_ladder · condition\.\w+\.body/, 0, 40], [/^TEMPLATED tpl_ladder · bridge/, 0, 56], [/^TEMPLATED tpl_ladder · /, 0, 28], [/^STEM_BAND/, 50, 75], [/^STEM \S+ · yourNature_desc/, 30, 55], [/^STEM \S+ · dm_overview/, 55, 85],
  [/^STEM \S+ · dm_claims/, 8, 16], [/^STEM \S+ · dm_mechanism/, 0, 30], [/^STEM \S+ · inscription/, 0, 17], [/^STEM \S+ · manifesto/, 0, 14], [/^PAIR \S+ · head/, 0, 7], [/^PAIR \S+ · story/, 0, 25], [/^TEMPLATED tpl_type · pattern/, 0, 22]];
const wc = (t) => t.trim().split(/\s+/).length; const mech = [];
const all = [...Object.values(cat), ...pages.filter((p) => p.id.startsWith('D99')).flatMap((p) => p.sections.map((x) => ({ key: x.key, text: x.text, head: 'UNIT', pages: [p.id] })))];
for (const u of all) { const hits = LAWS.filter(([, re]) => re.test(u.text)).map(([n, re]) => `${n}: "${u.text.match(re)[0].trim()}"`);
  const b = !u.key.includes(' + ') && BUDGET.find(([re]) => re.test(u.key)); const n = wc(u.text); if (b && (n < b[1] || n > b[2])) hits.push(`budget: ${n} words, band ${b[1] || 'up'} to ${b[2]}`);
  if (/\{\w+\}|\bundefined\b|\bNaN\b|\bnull\b/.test(u.text) && !u.pages[0].startsWith('D99')) hits.push('unfilled slot or bad value');
  if (hits.length) mech.push({ key: u.key, head: u.head, pages: u.pages, text: u.text, hits }); }
fs.writeFileSync(HERE + 'mechanical.json', JSON.stringify(mech, null, 1));
const tally = {}; for (const m of mech) for (const h of m.hits) { const k = h.split(':')[0]; tally[k] = (tally[k] || 0) + 1; }
console.log('mechanical', mech.length, 'units with a hit of', all.length, JSON.stringify(tally));
