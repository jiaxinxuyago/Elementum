// merge-lists.mjs : the lists of variables.json that decide a lock (source.also, engine_keys, lock_base), record by
// record, the stack against the base and the three batch heads. A place is named by its file and name with the line
// number taken out, since batches moved lines. Expected in the stack: every place of the base that no batch took out,
// and every place a batch added. Prints each record where the stack holds something else.
import { execSync } from 'node:child_process';
const S = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad';
const read = (dir, rev) => { const j = JSON.parse(execSync(`git -C ${dir} show ${rev}:Reading/Database/datamap/variables.json`, { maxBuffer: 1 << 28 }).toString()); return new Map((j.variables || j).map((r) => [r.id, r])); };
const base = read(`${S}/wtG1`, '29903c08'); const baseNew = read(`${S}/chkW1/w1`, 'c5ebc96f');
const sides = { G1: read(`${S}/wtG1`, 'HEAD'), G2: read(`${S}/wtG2`, 'HEAD'), G3: read(`${S}/wtG3`, 'HEAD') }; const stack = read(`${S}/chkW1/w1`, 'HEAD');
const norm = (s) => String(s).replace(/:\d+(?=\s|$)/, '').replace(/\s*\(.*$/s, '').trim();
const lists = (r) => ({ also: (r?.source?.also || []).map(norm), engine_keys: (r?.engine_keys || []).map(norm), lock_base: Object.keys(r?.lock_base || {}) });
let recs = 0, odd = 0, baseDiff = 0; const mergerLocks = new Set(['code.almanacResolve.LIFT_WORD', 'code.k2.K2_FUNCTIONS', 'code.archetypeSchema.ELEMENTS', 'code.chaptersResolve.LAND_VERB']);
for (const id of new Set([...base.keys(), ...stack.keys()])) {
  recs++; const b = lists(base.get(id)); const bn = lists(baseNew.get(id)); const st = lists(stack.get(id));
  if (JSON.stringify(b) !== JSON.stringify(bn)) baseDiff++;
  for (const k of ['also', 'engine_keys', 'lock_base']) {
    const want = new Set(bn[k]);
    for (const [, side] of Object.entries(sides)) { const s = lists(side.get(id))[k]; for (const x of b[k]) if (!s.includes(x)) want.delete(x); for (const x of s) if (!b[k].includes(x)) want.add(x); }
    if (k === 'lock_base' && mergerLocks.has(id)) want.clear();
    const got = new Set(st[k]); const miss = [...want].filter((x) => !got.has(x)); const extra = [...got].filter((x) => !want.has(x));
    if (miss.length || extra.length) { odd++; console.log(`${id} · ${k}: not in the stack ${JSON.stringify(miss)}, only in the stack ${JSON.stringify(extra)}`); }
  }
}
console.log(`${recs} records, ${baseDiff} whose lists differ between the batches' base 29903c08 and the stack's base c5ebc96f, ${odd} lists not as the three sides give`);
// and the rule of the lock: a record holds lock_base exactly when a place is left in source.also
let rule = 0; for (const [id, r] of stack) { const a = (r.source?.also || []).length > 0; const l = !!r.lock_base && Object.keys(r.lock_base).length > 0; if (l && !a) { rule++; console.log(`lock with no code place: ${id}`); } }
console.log(`records with a lock base and no code place left: ${rule}. Records with a lock base: ${[...stack.values()].filter((r) => r.lock_base).length}`);
