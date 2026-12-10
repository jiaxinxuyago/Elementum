// Round 3, the director's ruling on Q7 (option A): the lived form due first is 丙午, as the map's own sentence says.
// per_next_sign of the six lived variables becomes 丙午. The six others keep 戊申.
// Can run twice: the second run changes nothing.   node <this file> <worktree root>
import fs from 'node:fs'
import path from 'node:path'
const root = process.argv[2]
const file = path.join(root, 'Reading/Database/datamap/variables.json')
const raw = fs.readFileSync(file, 'utf8')
const doc = JSON.parse(raw)
if (JSON.stringify(doc, null, 2) + '\n' !== raw) throw new Error('variables.json does not round trip')
const LIVED = ['animal', 'closing', 'feel', 'makeup', 'mantra', 'seasons'].map((x) => `tpl_year · lived.${x}`)
const NEXT = '丙午'
let changed = 0
for (const id of LIVED) {
  const v = doc.variables.find((x) => x.id === id)
  if (!v) throw new Error(`${id}: not in variables.json`)
  if (!('per_next_sign' in v)) throw new Error(`${id}: has no per_next_sign (run source_edits_round3b.mjs first)`)
  if ((v.per_signs_written || []).includes(NEXT)) throw new Error(`${id}: ${NEXT} is already written for this variable`)
  if (v.per_next_sign !== NEXT) { v.per_next_sign = NEXT; changed++ }
}
const out = JSON.stringify(doc, null, 2) + '\n'
if (out !== raw) fs.writeFileSync(file, out)
console.log(`per_next_sign: "${NEXT}" on ${LIVED.length} lived variables, ${changed} changed`)
