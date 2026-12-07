import fs from 'fs'; import path from 'path';
const J = process.argv[2] + '/Reading/Database/templates/by_axis/json';
const a = JSON.parse(fs.readFileSync('/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/18/audit.json', 'utf8'));
const rows = []; const files = new Set();
const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.json') && !e.name.endsWith('.template.json')) { let j; try { j = JSON.parse(fs.readFileSync(p, 'utf8')); } catch { continue; } if (j.__to_write) { files.add(p); for (const s of j.__to_write.slots) rows.push({ ...s, file: path.relative(J, p) }); } } } };
walk(J);
const byVar = {}; for (const r of rows) { const k = r.variable; byVar[k] ||= { empty: 0, unreach: 0, other: 0, signs: new Set() }; if (r.state === 'empty') byVar[k].empty++; else if (/unreach/.test(r.state)) byVar[k].unreach++; else byVar[k].other++; if (r.year_sign) byVar[k].signs.add(r.year_sign); }
console.log('rows', rows.length, 'files', files.size, 'states', [...new Set(rows.map(r => r.state))]);
const q = Object.fromEntries(a.q32.map(x => [x.id, x]));
let sumAud = 0, sumRows = 0;
for (const x of a.q32) { const b = byVar[x.id] || { empty: 0, unreach: 0, signs: new Set() }; sumAud += x.missing; sumRows += b.empty + b.unreach; console.log(x.id.padEnd(48), 'audit missing', String(x.missing).padStart(4), 'rows', String(b.empty).padStart(4), '+unreach', b.unreach, [...b.signs].join(',')); }
console.log('q32 sums: audit', sumAud, 'rows', sumRows);
for (const [k, b] of Object.entries(byVar)) if (!q[k]) console.log('not in q32:', k, b.empty, b.unreach);
// dup slots
const keys = rows.map(r => r.variable + '|' + (r.year_sign || '') + '|' + r.slot); console.log('duplicate rows', keys.length - new Set(keys).size);
fs.writeFileSync(process.argv[3], JSON.stringify(rows));
