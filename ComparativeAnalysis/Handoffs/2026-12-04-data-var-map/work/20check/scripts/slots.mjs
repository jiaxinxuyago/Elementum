import fs from 'node:fs'; import path from 'node:path';
const [,, A, B] = process.argv;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.template.json') ? [path.join(d, e.name)] : []);
const load = (root) => { const base = path.join(root, 'Reading/Database/templates/by_axis/json'); const m = new Map(); for (const f of walk(base)) { const t = JSON.parse(fs.readFileSync(f, 'utf8')); m.set(t.$template ?? path.relative(base, f), { rel: path.relative(base, f), t }); } return m; };
const a = load(A), b = load(B);
console.log('templates', a.size, b.size);
let changed = 0, added = 0, removed = 0, slotsA = 0, slotsB = 0;
for (const [k, { t }] of a) {
  const ids = (t.slots || []).map((s) => s.slot); slotsA += ids.length;
  const o = b.get(k); if (!o) { console.log('template gone', k); continue; }
  const idsB = (o.t.slots || []).map((s) => s.slot);
  const sa = new Set(ids), sb = new Set(idsB);
  for (const x of sa) if (!sb.has(x)) { removed++; if (removed < 6) console.log('removed', k, x); }
  for (const x of sb) if (!sa.has(x)) { added++; if (added < 6) console.log('added', k, x); }
  if (ids.length !== idsB.length) console.log('count diff', k, ids.length, idsB.length);
}
for (const k of b.keys()) if (!a.has(k)) console.log('new template', k);
for (const { t } of b.values()) slotsB += (t.slots || []).length;
console.log({ slotsA, slotsB, added, removed });
// members
const axes = JSON.parse(fs.readFileSync(path.join(B, 'Reading/Database/datamap/axes.json'), 'utf8'));
const axList = Array.isArray(axes) ? axes : axes.axes;
const axById = new Map(axList.map((x) => [x.id, x]));
const vars = JSON.parse(fs.readFileSync(path.join(B, 'Reading/Database/datamap/variables.json'), 'utf8'));
const varList = Array.isArray(vars) ? vars : vars.variables;
const vById = new Map(varList.map((v) => [v.id, v]));
const stat = { noMember: 0, notInAxis: 0, formIsSlot: 0, total: 0, byState: {} };
const notIn = new Map(); const noMem = [];
const formIsSlot = [];
for (const [k, { t }] of b) {
  const v = vById.get(k); const ax = v ? axById.get(v.axis) : null;
  const mem = ax ? new Set((ax.members || []).map(String)) : null;
  for (const s of t.slots || []) {
    stat.total++; stat.byState[s.state] = (stat.byState[s.state] || 0) + 1;
    if (s.member == null || s.member === '') { stat.noMember++; noMem.push(`${k} > ${s.slot} [${s.state}]`); }
    else if (mem && mem.size && !mem.has(String(s.member))) { stat.notInAxis++; const key = `${k} (${v.axis}) [${s.state}]`; notIn.set(key, [...(notIn.get(key) || []), s.member]); }
    if (s.form && s.form === s.slot) { stat.formIsSlot++; formIsSlot.push(`${k} > ${s.slot}`); }
  }
}
console.log(stat);
console.log('no member sample', noMem.slice(0, 10));
for (const [k, v] of notIn) console.log('not in axis', k, v.length, [...new Set(v)].slice(0, 8));
console.log('form==slot', formIsSlot.slice(0, 5));
