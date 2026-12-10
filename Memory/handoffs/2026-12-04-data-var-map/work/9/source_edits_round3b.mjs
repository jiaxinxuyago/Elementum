// Round 3, the owner's ruling on Q5: the 12 variables written again for each year sign get one field,
// the next sign due (per_next_sign), beside the sentence the map already holds (per_due_next).
// Run once from the worktree root: node <this file> <worktree root>
import fs from 'node:fs'
import path from 'node:path'
const root = process.argv[2]
const file = path.join(root, 'Reading/Database/datamap/variables.json')
const raw = fs.readFileSync(file, 'utf8')
const doc = JSON.parse(raw)
if (JSON.stringify(doc, null, 2) + '\n' !== raw) throw new Error('variables.json does not round trip')
const NEXT = '戊申'
let n = 0
doc.variables = doc.variables.map((v) => {
  if (!v.per) return v
  const out = {}
  for (const [k, x] of Object.entries(v)) { if (k === 'per_next_sign') continue; out[k] = x; if (k === 'per_due_next') out.per_next_sign = NEXT }
  if (!('per_next_sign' in out)) throw new Error(`${v.id}: no per_due_next to sit beside`)
  n++
  return out
})
fs.writeFileSync(file, JSON.stringify(doc, null, 2) + '\n')
console.log(`per_next_sign: "${NEXT}" on ${n} variables`)
