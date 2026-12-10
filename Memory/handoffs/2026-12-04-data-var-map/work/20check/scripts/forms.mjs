import fs from 'node:fs'; import path from 'node:path';
const [,, A, B] = process.argv;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.template.json') ? [path.join(d, e.name)] : []);
const load = (root) => { const base = path.join(root, 'Reading/Database/templates/by_axis/json'); const m = new Map(); for (const f of walk(base)) { const t = JSON.parse(fs.readFileSync(f, 'utf8')); m.set(t.$template, t); } return m; };
const a = load(A), b = load(B);
const per = {};
for (const [id, t] of b) { const ta = a.get(id); const sa = new Map(ta.slots.map((s) => [s.slot, s]));
  for (const s of t.slots) { const o = sa.get(s.slot); if (o && (o.form ?? '') !== (s.form ?? '')) { (per[id] ||= []).push([o.member, o.form, '=>', s.member, s.form]); } } }
for (const [id, l] of Object.entries(per)) console.log(id, l.length, JSON.stringify(l.slice(0, 2)));
// same form set on every member for list variables
const L = ['STEM.gifts', 'STEM.shadows', 'STEM.stem_keywords', 'STEM.dm_claims', 'GOD.adj_catalyst', 'GOD.adj_friction', 'CONDITION.reading', 'POSITION.domains', 'FUNCTION_METRICS.bars', 'ELEMENT_GOD.adj_chips', 'ELEMENT_GOD.edge', 'ELEMENT_GOD.fn_reading'];
for (const id of L) { const t = b.get(id); const by = {}; for (const s of t.slots) (by[s.member] ||= new Set()).add(s.form ?? '-'); const sets = Object.values(by).map((x) => [...x].sort().join(',')); const uniq = new Set(sets); const maxLen = Math.max(...t.slots.map((s) => (s.form || '').length)); console.log('LIST', id, 'members', sets.length, 'distinct form sets', uniq.size, 'longest form', maxLen, [...Object.values(by)[0]].slice(0, 4)); }
