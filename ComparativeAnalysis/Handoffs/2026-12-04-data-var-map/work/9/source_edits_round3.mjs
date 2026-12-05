// Work 9, round 3 (S1): two variables held a line the reader sees in `source.key`, where a key belongs.
// A template repeats `source.key`, so it repeated the line. The key now names the line number alone.
//   node source_edits_round3.mjs <repo root> [--dry]
// The cells with no line (S3) are written by: node tools/datamap/members.mjs --write
import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve(process.argv[2] || '.')
const DRY = process.argv.includes('--dry')
const file = path.join(root, 'Reading/Database/datamap/variables.json')
const doc = JSON.parse(fs.readFileSync(file, 'utf8'))
const EDITS = [
  { id: 'tpl_hour_chip · pattern', was: 'line 116: "Cast without your hour. Close, not exact."', is: 'line 116', src: 'Elementum_App/src/components/reading/ReadingPillarChartCard.jsx', line: 116, holds: 'Cast without your hour. Close, not exact.' },
  { id: 'tpl_relation_row · pattern', was: 'line 125: {Element} is your {Function}.', is: 'line 125', src: 'Elementum_App/src/components/journey/LadderViews.jsx', line: 125, holds: 'is your' },
]
let n = 0
for (const e of EDITS) {
  const v = doc.variables.find((x) => x.id === e.id)
  if (!v) throw new Error(`no variable ${e.id}`)
  const text = fs.readFileSync(path.join(root, e.src), 'utf8').split('\n')[e.line - 1] || ''
  if (!text.includes(e.holds)) throw new Error(`${e.src} line ${e.line} no longer holds the line of ${e.id}. Nothing was written`)
  if (v.source.key === e.is) { console.log(`  = ${e.id}: already "${e.is}"`); continue }
  if (v.source.key !== e.was) throw new Error(`${e.id}: source.key is not what this script expects (${v.source.key}). Nothing was written`)
  v.source.key = e.is
  n++
  console.log(`  ~ ${e.id}: source.key "${e.was}" becomes "${e.is}" (the line is at ${e.src}:${e.line})`)
}
if (DRY || !n) { console.log(DRY ? 'dry run: nothing written' : 'nothing to write'); process.exit(0) }
fs.writeFileSync(file, JSON.stringify(doc, null, 2) + '\n')
console.log('wrote variables.json')
