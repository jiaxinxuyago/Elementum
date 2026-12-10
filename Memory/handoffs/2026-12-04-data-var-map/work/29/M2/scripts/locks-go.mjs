// locks-go.mjs [--write] (W1's script, the note of wave 2): after G4 and G5 are in one stack, a record whose source.also names no code file any more
// still holds its lock_base (each batch left it for the other's file). The map tool refuses such a record ("a lock base
// with no lock: take lock_base out of the record"). This takes lock_base out of exactly those records and adds one
// sentence to their notes. It finds them by the map's own rule (shownFromCode of tools/datamap/load.mjs). No word of
// the station is read or written.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const ROOT = process.cwd()
const { shownFromCode } = await import(pathToFileURL(path.join(ROOT, 'Elementum_App/tools/datamap/load.mjs')).href)
const FILE = path.join(ROOT, 'Reading/Database/datamap/variables.json')
const text = fs.readFileSync(FILE, 'utf8'); const j = JSON.parse(text)
if (JSON.stringify(j, null, 2) + '\n' !== text) throw new Error('variables.json is not in the layout this script writes back')
const NOTE = ' B26 M2 (9 December 2026, the merge of wave 2): with G4 and G5 in one stack no code place is left in source.also (G4 switched CompatB1.jsx, G5 DepthViews.jsx), so the lock base went with the last place and the words are editable in the md twin.'
let n = 0, words = 0
for (const v of j.variables) {
  if (!('lock_base' in v) || shownFromCode(v).length) continue
  n++; words += Object.keys(v.lock_base).length
  console.log(`  ${v.id}: lock_base out (${Object.keys(v.lock_base).length} words: ${Object.keys(v.lock_base).join(', ')}). source.also ${JSON.stringify(v.source.also || [])}`)
  delete v.lock_base
  v.notes = (v.notes || '') + NOTE
}
console.log(`${n} records, ${words} words`)
if (process.argv.includes('--write') && n) { fs.writeFileSync(FILE, JSON.stringify(j, null, 2) + '\n'); console.log('written') }
