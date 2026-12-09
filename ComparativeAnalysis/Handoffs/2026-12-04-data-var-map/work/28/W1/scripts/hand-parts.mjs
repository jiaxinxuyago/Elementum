// hand-parts.mjs <revA> <revB> [file...]: the hand kept part of REA_01 and REA_03 (everything outside the
// GENERATED marks) of two revisions, compared. Exit 1 when a hand line differs.
import { execFileSync } from 'node:child_process'
const [a, b, ...files] = process.argv.slice(2)
const list = files.length ? files : ['Reading/Documents/REA_01_Archetype_System.md', 'Reading/Documents/REA_03_Reading_Generation_Schema.md']
const show = (rev, f) => execFileSync('git', ['show', `${rev}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 })
const hand = (t) => { const out = []; let inGen = false; let blocks = 0
  for (const line of t.split('\n')) {
    if (/<!-- GENERATED:[^ ]+ START -->/.test(line)) { inGen = true; blocks++; out.push(line); continue }
    if (/<!-- GENERATED:[^ ]+ END -->/.test(line)) { inGen = false; out.push(line); continue }
    if (!inGen) out.push(line)
  }
  return { out, blocks, open: inGen } }
let bad = 0
for (const f of list) {
  const A = hand(show(a, f)), B = hand(show(b, f))
  let d = 0
  if (A.out.length !== B.out.length) d = Math.abs(A.out.length - B.out.length) || 1
  else for (let i = 0; i < A.out.length; i++) if (A.out[i] !== B.out[i]) { d++; if (d < 6) console.log(`  ${f} hand line ${i + 1}:\n   - ${A.out[i].slice(0, 160)}\n   + ${B.out[i].slice(0, 160)}`) }
  console.log(`${f}: ${A.blocks} generated blocks in ${a}, ${B.blocks} in ${b}, hand lines ${A.out.length} and ${B.out.length}, hand lines that differ: ${d}${A.open || B.open ? ' (a block is not closed)' : ''}`)
  if (d || A.open || B.open) bad = 1
}
process.exit(bad)
