// Collects the score tables and the finding tables of audit/*.md.
//   node <here>/collect.mjs   → scores.json (per page, per group, the section means, beside the last audit), findings-raw.json
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const K = ['A1', 'A2', 'A3', 'A4', 'A5', 'B', 'C', 'D'];
const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((x) => x.trim());
const mean = (rows, k) => (rows.length ? Math.round((rows.reduce((a, r) => a + r[k], 0) / rows.length) * 100) / 100 : null);
const groups = {}; const pagesAll = []; const raw = [];
for (const f of fs.readdirSync(HERE + 'audit').filter((x) => x.endsWith('.md')).sort()) {
  const g = f.replace(/\.md$/, ''); const rows = [];
  for (const line of fs.readFileSync(HERE + 'audit/' + f, 'utf8').split('\n')) {
    if (!line.trim().startsWith('|')) continue; const c = cells(line);
    if (/^L\d{3}$/.test(c[0].replace(/\*/g, '')) && c.length >= 9) { const v = c.slice(1, 9).map((x) => parseFloat(x.replace(/\*/g, ''))); if (v.every((x) => !isNaN(x))) { rows.push({ page: c[0].replace(/\*/g, ''), ...Object.fromEntries(K.map((k, i) => [k, v[i]])), verdict: c[9] || '' }); continue; } }
    const sevAt = c.findIndex((x) => /^\**(MAJOR|MINOR|TWEAK)\**$/.test(x));
    if (sevAt === 1 && c.length >= 8) raw.push({ source: g, id: c[0].replace(/\*/g, ''), severity: c[1].replace(/\*/g, ''), criterion: c[2], pages: c[3], key: c[4].replace(/^`|`$/g, '').replace(/^\[|\]$/g, ''), quote: c[5], problem: c[6], fix: c.slice(7).join(' | ') });
  }
  const sev = {}; for (const r of raw.filter((x) => x.source === g)) sev[r.severity] = (sev[r.severity] || 0) + 1;
  groups[g] = { pages: rows.length, mean: Object.fromEntries(K.map((k) => [k, mean(rows, k)])), findings: sev, below4onB: rows.filter((r) => r.B < 4).length };
  if (g !== 'cross') pagesAll.push(...rows.map((r) => ({ group: g, ...r })));
}
const section = { pages: pagesAll.length, mean: Object.fromEntries(K.map((k) => [k, mean(pagesAll, k)])), pagesBelow4onB: pagesAll.filter((r) => r.B < 4).length, pagesBelow4onAnyA: pagesAll.filter((r) => ['A1', 'A2', 'A3', 'A4', 'A5'].some((k) => r[k] < 4)).length };
const last = { audit: 're-audit of 2026-11-14 (section-audit-2026-10-21/life-chapters/reaudit), before the polish adoption, N3 and the humanized batch', pages: 90, meanB: 3.11, note: 'B 3.11 is the figure in 03_RULINGS.md; the other means are recomputed from reaudit/findings.json (which gives B 3.10)', mean: { A1: 3.4, A2: 3.02, A3: 2.88, A4: 3.37, A5: 3.21, B: 3.1, C: 2.26, D: 2.94 }, first: { audit: '2026-10-21', meanB: 3.13, A1: 3.21, C: 2.39 } };
fs.writeFileSync(HERE + 'scores.json', JSON.stringify({ section: { ...section, meanB: section.mean.B, lastMeanB: last.meanB }, last, groups, pages: pagesAll }, null, 1));
fs.writeFileSync(HERE + 'findings-raw.json', JSON.stringify(raw, null, 1));
for (const [g, v] of Object.entries(groups)) console.log(g.padEnd(10), String(v.pages).padStart(3), 'B', v.mean.B, JSON.stringify(v.findings));
console.log('section', JSON.stringify(section));
