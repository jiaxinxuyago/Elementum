import fs from 'fs'; import path from 'path';
const W = process.argv[2]; const J = W + '/Reading/Database/templates/by_axis/json';
const rows = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const tpls = []; const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.template.json')) tpls.push(JSON.parse(fs.readFileSync(p, 'utf8'))); } }; walk(J);
const empty = new Set(); const byVar = {};
for (const t of tpls) for (const s of t.slots || []) if (s.state === 'empty') { empty.add((t.variable.id ?? t.variable) + '|' + s.slot); byVar[t.variable.id] = (byVar[t.variable.id] || 0) + 1; }
const rowSet = new Set(rows.filter(r => r.state === 'empty').map(r => r.variable + '|' + r.slot));
const rowsNotTpl = [...rowSet].filter(k => !empty.has(k)); const tplNotRows = [...empty].filter(k => !rowSet.has(k));
console.log('template empty slots', empty.size, 'rows empty', rowSet.size, 'rows not in templates', rowsNotTpl.length, rowsNotTpl.slice(0,5), 'template empty not in rows', tplNotRows.length);
const g = {}; for (const k of tplNotRows) { const v = k.split('|')[0]; g[v] = (g[v] || 0) + 1; } console.log(g);
