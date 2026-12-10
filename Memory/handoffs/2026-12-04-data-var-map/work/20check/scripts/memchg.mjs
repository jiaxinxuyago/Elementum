import fs from 'node:fs'; import path from 'node:path';
const [,, A, B] = process.argv;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.template.json') ? [path.join(d, e.name)] : []);
const load = (root) => { const base = path.join(root, 'Reading/Database/templates/by_axis/json'); const m = new Map(); for (const f of walk(base)) { const t = JSON.parse(fs.readFileSync(f, 'utf8')); for (const s of t.slots || []) m.set(t.$template + ' >> ' + s.slot, s); } return m; };
const a = load(A), b = load(B);
let memChanged = 0, nullFilled = 0, stateChanged = 0, atChanged = 0, formChanged = 0, signChanged = 0; const ex = [];
const byVarFill = {};
for (const [k, s] of a) { const o = b.get(k); if (!o) continue;
  if (s.member != null && s.member !== o.member) { memChanged++; ex.push(['MEM', k, s.member, o.member]); }
  if (s.member == null && o.member != null) { nullFilled++; const v = k.split(' >> ')[0]; byVarFill[v] = (byVarFill[v] || 0) + 1; }
  if (s.state !== o.state) { stateChanged++; ex.push(['STATE', k, s.state, o.state]); }
  if (JSON.stringify(s.at) !== JSON.stringify(o.at)) { atChanged++; ex.push(['AT', k]); }
  if ((s.year_sign || '') !== (o.year_sign || '')) signChanged++;
  if ((s.form ?? '') !== (o.form ?? '')) formChanged++;
}
console.log({ memChanged, nullFilled, stateChanged, atChanged, signChanged, formChanged }); console.log(byVarFill);
for (const e of ex.slice(0, 20)) console.log(e);
