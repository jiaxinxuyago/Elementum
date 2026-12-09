// locks-left.mjs <file with the src files the stack changed>: the records that still hold a lock on the stack, the
// words each locks, and the code places that hold it (source.also, by the map's own rule shownFromCode). A place in a
// file a batch of wave 1 switched is marked: such a lock may be one that could go.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'
const ROOT = process.cwd()
const { shownFromCode } = await import(pathToFileURL(path.join(ROOT, 'Elementum_App/tools/datamap/load.mjs')).href)
const touched = fs.readFileSync(process.argv[2], 'utf8').split('\n').filter(Boolean).map((f) => f.replace('Elementum_App/src/', ''))
const j = JSON.parse(fs.readFileSync('Reading/Database/datamap/variables.json', 'utf8'))
let n = 0, words = 0, inTouched = 0
for (const v of j.variables) {
  if (!v.lock_base) continue
  n++; words += Object.keys(v.lock_base).length
  const places = (v.source.also || []).filter((p) => /\.(jsx?|mjs)[: ]/.test(p))
  const marks = places.map((p) => { const file = p.split(/[: ]/)[0]; const hit = touched.find((t) => t === file || t.endsWith('/' + file)); return `${hit ? '  [a file wave 1 changed] ' : '  '}${p.slice(0, 110)}` })
  if (marks.some((m) => m.includes('[a file'))) inTouched++
  console.log(`${v.id}: ${Object.keys(v.lock_base).length} words, shown from ${shownFromCode(v).length} code files, ${places.length} places`)
  for (const m of marks) console.log(`  ${m}`)
}
console.log(`\n${n} records hold a lock, ${words} words. Records with a place in a file wave 1 changed: ${inTouched}`)
