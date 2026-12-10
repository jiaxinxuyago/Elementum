// proof1-content-units.mjs <stack rev> <name=rev>...
// Proof 1 of the merge: the content file (and the early slice) of the stack against the content file of each batch's
// head, unit by unit. A unit is one address (variable > sign > member > form > alternate) and its words.
// Every unit of a batch's file must be in the stack's file with the same words. Units the stack holds and a batch does
// not are counted and listed by variable (they come from another batch or from main). Out of reach marks are compared too.
// Exit 1 when a unit of a batch is missing from the stack or holds other words.
import { execFileSync } from 'node:child_process'
const [stackRev, ...batches] = process.argv.slice(2)
const FILES = ['Elementum_App/src/content/reading-content.json', 'Elementum_App/src/content/reading-content.eager.json']
const show = (rev, f) => JSON.parse(execFileSync('git', ['show', `${rev}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 }))
// The content file is kept in parts since 9 December 2026 (reading-content.json names them under `parts`): a rev that
// has parts is read whole, the file and its parts joined, so a unit kept in the dev only part is held like any other.
const read = (rev, f) => {
  const doc = show(rev, f)
  for (const p of Object.values(doc.parts || {})) {
    const part = show(rev, f.replace(/[^/]+$/, p.file))
    for (const [id, signs] of Object.entries(part.variables)) for (const [g, members] of Object.entries(signs)) for (const [m, forms] of Object.entries(members)) for (const [fm, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) {
      const cell = ((((doc.variables[id] ||= {})[g] ||= {})[m] ||= {})[fm] ||= {})
      if (a in cell) throw new Error(`${rev}: the unit ${id} > ${g} > ${m} > ${fm} > ${a} sits in two parts`)
      cell[a] = w
    }
    for (const [id, l] of Object.entries(part.out_of_reach || {})) (doc.out_of_reach[id] ||= []).push(...l)
  }
  return doc
}
function* unitsOf(variables) {
  for (const [id, signs] of Object.entries(variables || {})) for (const [g, members] of Object.entries(signs || {})) for (const [m, forms] of Object.entries(members || {})) for (const [f, alts] of Object.entries(forms || {})) for (const [a, w] of Object.entries(alts || {})) yield [JSON.stringify([id, g, m, f, a]), w]
}
const offOf = (o) => new Set(Object.entries(o || {}).flatMap(([id, l]) => (l || []).map((a) => JSON.stringify([id, ...a]))))
let bad = 0
for (const f of FILES) {
  const stack = read(stackRev, f)
  const S = new Map(unitsOf(stack.variables))
  console.log(`\n${f}\n  stack ${stackRev}: ${S.size} units of ${Object.keys(stack.variables).length} variables, counts ${JSON.stringify(stack.counts)}, ${stack.digest}`)
  const union = new Map()
  for (const b of batches) {
    const [name, rev] = b.split('=')
    const doc = read(rev, f)
    const B = new Map(unitsOf(doc.variables))
    let same = 0; const missing = [], differ = []
    for (const [k, w] of B) { union.set(k, w); if (!S.has(k)) missing.push(k); else if (S.get(k) !== w || typeof S.get(k) !== typeof w) differ.push(k); else same++ }
    const extra = new Map(); for (const k of S.keys()) if (!B.has(k)) { const id = JSON.parse(k)[0]; extra.set(id, (extra.get(id) || 0) + 1) }
    const so = offOf(stack.out_of_reach), bo = offOf(doc.out_of_reach)
    const offMissing = [...bo].filter((k) => !so.has(k)), offExtra = [...so].filter((k) => !bo.has(k))
    console.log(`  ${name} ${rev}: ${B.size} units of ${Object.keys(doc.variables).length} variables, ${doc.digest}`)
    console.log(`    in the stack with the same words: ${same} of ${B.size}. Missing from the stack: ${missing.length}. Other words in the stack: ${differ.length}.`)
    console.log(`    units the stack holds and ${name} does not: ${[...extra.values()].reduce((a, n) => a + n, 0)}${extra.size ? ` (${[...extra].map(([id, n]) => `${id}: ${n}`).join(', ')})` : ''}`)
    console.log(`    out of reach marks: ${bo.size} in ${name}, ${so.size} in the stack, ${offMissing.length} of ${name}'s not in the stack, ${offExtra.length} only in the stack`)
    console.log(`    the whole file byte for byte the same as the stack's: ${JSON.stringify(doc) === JSON.stringify(stack) ? 'yes' : 'no'}`)
    for (const k of missing.slice(0, 40)) console.log(`    MISSING ${k}: ${JSON.stringify(String(B.get(k)).slice(0, 80))}`)
    for (const k of differ.slice(0, 40)) console.log(`    DIFFERS ${k}:\n      ${name}: ${JSON.stringify(B.get(k))}\n      stack: ${JSON.stringify(S.get(k))}`)
    for (const k of offMissing.slice(0, 20)) console.log(`    OUT OF REACH MARK MISSING ${k}`)
    if (missing.length || differ.length || offMissing.length) bad = 1
  }
  // the union of the batches against the stack, both ways
  const notInUnion = [...S.keys()].filter((k) => !union.has(k))
  const changed = [...S].filter(([k, w]) => union.has(k) && union.get(k) !== w)
  console.log(`  the union of the batches' files: ${union.size} units. Units of the stack not in it: ${notInUnion.length}. Units with other words than the union: ${changed.length}.`)
  for (const k of notInUnion.slice(0, 20)) console.log(`    ONLY IN THE STACK ${k}: ${JSON.stringify(String(S.get(k)).slice(0, 80))}`)
}
console.log(bad ? '\nRESULT: a unit of a batch is missing or differs in the stack' : '\nRESULT: every unit of each batch is in the stack with the same words')
process.exit(bad)
