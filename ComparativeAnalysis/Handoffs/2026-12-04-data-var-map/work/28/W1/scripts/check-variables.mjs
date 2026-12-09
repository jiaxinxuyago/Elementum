// check-variables.mjs <stack rev or WORK> <base> <l0> <batch rev>...
// The merge of datamap/variables.json (and pages.json) by meaning, checked field by field.
// For every record and every field: what each side changed against the batches' base (29903c08). The stack must hold
//   the one changed value when one side changed it,
//   for a list two or more sides changed: the base list less every entry a side took out, plus every entry a side added,
//   the same value when the sides agree.
// Anything else is named. Exit 1 on any.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const [stackRev, baseRev, ...sides] = process.argv.slice(2)
const FILES = ['Reading/Database/datamap/variables.json', 'Reading/Database/datamap/pages.json']
const read = (rev, f) => JSON.parse(rev === 'WORK' ? fs.readFileSync(f, 'utf8') : execFileSync('git', ['show', `${rev}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 }))
const S = (x) => JSON.stringify(x)
// flatten a record to leaf fields, lists of strings kept whole
const flat = (o, pre = '', out = {}) => {
  if (Array.isArray(o) && o.every((x) => typeof x !== 'object' || x === null)) { out[pre] = o; return out }
  if (o && typeof o === 'object') { const ks = Array.isArray(o) ? o.map((_, i) => i) : Object.keys(o); if (!ks.length) out[pre] = o; for (const k of ks) flat(o[k], pre ? `${pre}.${k}` : String(k), out); return out }
  out[pre] = o; return out
}
let bad = 0, checked = 0, both = 0, one = 0
for (const f of FILES) {
  const docs = Object.fromEntries([stackRev, baseRev, ...sides].map((r) => [r, read(r, f)]))
  const tables = Object.keys(docs[baseRev]).filter((k) => Array.isArray(docs[baseRev][k]) && docs[baseRev][k].every((x) => x && x.id))
  const rest = Object.keys(docs[baseRev]).filter((k) => !tables.includes(k))
  const recs = (rev) => { const m = new Map(); for (const t of tables) for (const r of docs[rev][t] || []) m.set(`${t}/${r.id}`, flat(r)); for (const k of rest) m.set(`#${k}`, flat(docs[rev][k])); return m }
  const R = Object.fromEntries(Object.keys(docs).map((r) => [r, recs(r)]))
  const ids = new Set(Object.values(R).flatMap((m) => [...m.keys()]))
  for (const id of ids) {
    const fields = new Set(Object.values(R).flatMap((m) => Object.keys(m.get(id) || {})))
    for (const k of fields) {
      checked++
      const b = R[baseRev].get(id)?.[k]
      const changed = sides.filter((s) => S(R[s].get(id)?.[k]) !== S(b))
      const have = R[stackRev].get(id)?.[k]
      let want
      if (!changed.length) want = b
      else if (new Set(changed.map((s) => S(R[s].get(id)?.[k]))).size === 1) { want = R[changed[0]].get(id)?.[k]; one++ }
      else if (changed.every((s) => Array.isArray(R[s].get(id)?.[k]) || R[s].get(id)?.[k] === undefined) && Array.isArray(b)) {
        both++
        const out = new Set(), add = []
        for (const s of changed) { const v = R[s].get(id)?.[k] || []; for (const x of b) if (!v.includes(x)) out.add(x); for (const x of v) if (!b.includes(x) && !add.includes(x)) add.push(x) }
        want = [...b.filter((x) => !out.has(x)), ...add]
        console.log(`  list changed by ${changed.join(' and ')}: ${f.split('/').pop()} ${id} ${k}: base ${b.length}, ${changed.map((s) => `${s} ${(R[s].get(id)?.[k] || []).length}`).join(', ')}, wanted ${want.length}, stack ${Array.isArray(have) ? have.length : have}`)
        if (Array.isArray(have) && S([...have].sort()) === S([...want].sort())) want = have
      } else { both++; want = Symbol('clash'); console.log(`  CLASH ${f.split('/').pop()} ${id} ${k}: ${changed.map((s) => `${s}: ${S(R[s].get(id)?.[k])?.slice(0, 200)}`).join('\n      ')}\n      stack: ${S(have)?.slice(0, 200)}`) }
      if (typeof want === 'symbol') { bad++; continue }
      if (S(have) !== S(want)) { bad++; console.log(`  DIFFERS ${f.split('/').pop()} ${id} ${k}:\n      wanted ${S(want)?.slice(0, 300)}\n      stack  ${S(have)?.slice(0, 300)}`) }
    }
  }
}
console.log(`${checked} fields checked, ${one} changed by one side (or by sides that agree), ${both} changed differently by two sides or more, ${bad} not as wanted`)
process.exit(bad ? 1 : 0)
