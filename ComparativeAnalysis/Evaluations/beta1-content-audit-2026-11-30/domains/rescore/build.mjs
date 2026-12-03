// The Domains, Blueprint and seat readings re-score (2026-12-03, after the rewrite batch landed): a copy of ../build.mjs, which
// builds from the folder it sits in, with the same sample rule (the pages that scored lowest on 2026-11-29, then a greedy fill
// for spread). Built here so the first audit's domains/, blueprint/, seats/, groups/ and audit/ in ../ are not touched.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface domains   --out <here>/domains
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface blueprint --out <here>/blueprint
//   node <here>/build.mjs
// Beta 1 content audit, Domains + Energy Blueprint + seat readings (owner AUDIT-1 A, 2026-11-30). A re-score on a
// sample, with the 2026-11-29 re-audit's method (its build.mjs, groups and page ids), on main after the AU batch.
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface domains   --out <here>/domains
//   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface blueprint --out <here>/blueprint
//   node <here>/build.mjs   → seats/pages.json, groups/group-*.md (the full set), groups/sample-{D,B,S}.md (what the
//                             three auditors read), groups/catalogue-{domains,blueprint,seats}.md (the cross-reader), sample.json,
//                             sample-lead.json (why each page was picked: for the lead only, never an auditor)
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/';
const ROOT = path.resolve(HERE, '../../../../..') + '/';
const LAST = ROOT + 'ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/';
const pos = await import(ROOT + 'Elementum_App/src/content/positions.js');
const { TG_PERSONA } = await import(ROOT + 'Elementum_App/src/content/tgNames.js');
const { calculateBaziChart } = await import(ROOT + 'Elementum_App/src/engine/calculator.js');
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

// 3 · the sample (owner AUDIT-1: proportionate). The pages that scored lowest on 2026-11-29 are in, matched by chart
// and domain (the assembler's ids shift when content changes), then a greedy fill for spread. Last scores are read
// here and written only to sample-lead.json.
const last = {};
for (const f of fs.readdirSync(LAST + 'audit').filter((x) => /^group-/.test(x))) for (const line of fs.readFileSync(LAST + 'audit/' + f, 'utf8').split('\n')) {
  const c = line.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim()); if (c.length < 9 || !/^[DBS]\d{3}\b/.test(c[0])) continue;
  const v = c.slice(1, 9).map(Number); if (v.some(Number.isNaN)) continue; last[c[0].slice(0, 4)] = { A1: v[0], B: v[5] };
}
const born = (t) => (t.match(/born (\S+ \S+)/) || [])[1];
const stemOf = (t) => { const m = t.match(/born (\d+)-(\d+)-(\d+) (\d+):00(?: (male|female))?/); return calculateBaziChart({ year: +m[1], month: +m[2], day: +m[3], hour: +m[4], location: 'Beijing', gender: m[5] || 'female' }).pillars.day.stem; };
const lastBy = (file, keyOf) => Object.fromEntries(JSON.parse(fs.readFileSync(LAST + file, 'utf8')).filter((p) => last[p.id]).map((p) => [keyOf(p), { id: p.id, ...last[p.id] }]));
const why = {};
// spread score: a page earns more for each feature the picked set holds least (1 / (1 + times already picked))
const score = (p, out, feats) => { const c = {}; for (const q of out) for (const f of feats(q)) c[f] = (c[f] || 0) + 1; return [...new Set(feats(p))].reduce((s, f) => s + 1 / (1 + (c[f] || 0)), 0); };
const greedy = (pool, picked, n, feats) => { const out = [...picked];
  while (out.length < n) { let best = null, bs = -1; for (const p of pool) { if (out.includes(p)) continue; const s = score(p, out, feats); if (s > bs) { bs = s; best = p; } }
    if (!best) break; out.push(best); why[best.id] ||= { why: 'spread' }; } return out; };
// the n lowest of a pool by last B then last A1, ties broken by spread
const lowest = (pool, lastOf, n, picked, feats) => { const out = [...picked]; const got = [];
  while (got.length < n) { const rest = pool.filter((p) => lastOf(p) && !out.includes(p)); if (!rest.length) break; const m = rest.reduce((x, p) => { const l = lastOf(p); return (l.B < x.B || (l.B === x.B && l.A1 < x.A1)) ? l : x; }, { B: 9, A1: 9 });
    const tier = rest.filter((p) => lastOf(p).B === m.B && lastOf(p).A1 === m.A1); let best = tier[0], bs = -1; for (const p of tier) { const s = score(p, out, feats); if (s > bs) { bs = s; best = p; } }
    out.push(best); got.push(best); why[best.id] = { why: 'lowest last time', last: lastOf(best) }; } return got; };
const band = (a) => a < 25 ? '18-24' : a < 35 ? '25-34' : a < 48 ? '35-47' : a < 60 ? '48-59' : '60+';
// Domains: 30 pages over the eight domains, the two lowest of each first
const dLast = lastBy('domains/pages.json', (p) => p.group + '|' + born(p.title));
const QUOTA = { family: 4, wealth: 4, love: 4, career: 4, social: 4, mind: 4, growth: 3, health: 3 };
const dFeats = (p) => { const t = p.title; return ['dm:' + stemOf(t), 'cond:' + t.split(' · ')[1], 'sex:' + t.split(' ').pop(), 'hour:' + /no birth hour/.test(t), 'age:' + band(+t.match(/age (\d+)/)[1]), 'chart:' + born(t),
  ...p.sections.filter((x) => /^(GAP|HOW YOU ARE ·|BY DECADE)/.test(x.head)).map((x) => 'part:' + x.head.slice(0, 9))]; };
let sD = [];
for (const g of Object.keys(QUOTA)) sD.push(...lowest(dom.filter((p) => p.group === g), (p) => dLast[g + '|' + born(p.title)], 2, sD, dFeats));
for (const [g, q] of Object.entries(QUOTA)) sD = greedy(dom.filter((p) => p.group === g), sD, sD.length + q - sD.filter((p) => p.group === g).length, dFeats);
sD.sort((a, b) => a.id.localeCompare(b.id));
// Blueprint: 30 pages, the twelve lowest first, then spread over Day Master × condition, structure, no hour
const bLast = lastBy('blueprint/pages.json', (p) => born(p.title));
const bReal = bp.filter((p) => p.group !== 'unreached');
const bFeats = (p) => { const m = p.title.match(/· (\S+格) · (\S) (\w+)/); return ['dmc:' + m[2] + m[3], 'dm:' + m[2], 'ge:' + m[1], 'hour:' + /no birth hour/.test(p.title), ...p.sections.map((x) => 'key:' + x.key.replace(/^(\w+) \S+ · /, '$1 · ').split('.').slice(0, 2).join('.'))]; };
const bLow = lowest(bReal, (p) => bLast[born(p.title)], 12, [], bFeats);
const sB = greedy(bReal, bLow, 30, bFeats).sort((a, b) => a.id.localeCompare(b.id));
// Seats: 30 of 70, the ten lowest first, then three per character and every slot at least four times
const sFeats = (p) => ['god:' + p.god, 'slot:' + p.slot, 'gate:' + p.gate];
const sLow = lowest(seats, (p) => last[p.id], 10, [], sFeats);
let sS = [...sLow]; const cnt = (f, v) => sS.filter((p) => p[f] === v).length;
while (sS.length < 30) { let best = null, bs = -1e9; for (const p of seats) { if (sS.includes(p)) continue; const s = (3 - cnt('god', p.god)) * 3 + (4 - cnt('slot', p.slot)) * 2 + (7 - cnt('gate', p.gate)); if (s > bs) { bs = s; best = p; } } sS.push(best); why[best.id] = { why: 'spread' }; }
sS.sort((a, b) => a.id.localeCompare(b.id));
const unD = dom.filter((p) => p.group === 'unreached'), unB = bp.filter((p) => p.group === 'unreached');
const samples = { D: { title: 'Domains pages, a sample over the eight domains', pages: [...sD, ...unD] }, B: { title: 'Blueprint pages, a sample', pages: [...sB, ...unB] }, S: { title: 'Seat readings, a sample over the four gates and ten characters', pages: sS } };
for (const [g, v] of Object.entries(samples)) fs.writeFileSync(HERE + `groups/sample-${g}.md`, `# Sample ${g} · ${v.title} · ${v.pages.length} pages\n\n` + v.pages.map(md).join('\n'));
fs.writeFileSync(HERE + 'sample.json', JSON.stringify(Object.fromEntries(Object.entries(samples).map(([g, v]) => [g, v.pages.map((p) => ({ id: p.id, title: p.title }))])), null, 1));
for (const p of sD) { const l = dLast[p.group + '|' + born(p.title)]; if (l) (why[p.id] ||= {}).last = l; }
for (const p of sB) { const l = bLast[born(p.title)]; if (l) (why[p.id] ||= {}).last = l; }
for (const p of sS) if (last[p.id]) (why[p.id] ||= {}).last = { id: p.id, ...last[p.id] };
for (const k of Object.keys(why)) if (!samples.D.pages.concat(samples.B.pages, samples.S.pages).some((p) => p.id === k)) delete why[k];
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
