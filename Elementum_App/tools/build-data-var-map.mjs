// ===================================================================
// ELEMENTUM · the data variable map · the one generator
// ===================================================================
// The source of the map is four hand-kept JSON files:
//   Reading/Database/datamap/axes.json, variables.json, pages.json, obsolete.json
// This tool validates them and writes everything that is made from them:
//   datamap/docs.mjs          the generated blocks of REA_03 and of REA_01's dated section
//   datamap/xlsx.mjs          Reading/Database/REA_03_generation_schema.xlsx
//   datamap/devModule.mjs     src/components/dev/dataVarMap.generated.json (the dev bar's slim copy)
//   datamap/stationViews.mjs  the axis cards and the by-variable files (loaded only if the file is there)
//   and Reading/Database/datamap/_generated.json, the record of the run.
//
//   node tools/build-data-var-map.mjs            write every output
//   node tools/build-data-var-map.mjs --check    write nothing, exit 1 if a file on disk differs
//   --only docs,xlsx,dev,station                 run some writers only (not for a release)
//   --source <dir>                               read a scratch copy of the four source files
//   --md-limit <KB>                              another size limit for generated Markdown (to test the size test)
//
// A writer exports outputs(map) and returns a list of
//   { path, content }                    a text file, compared byte for byte
//   { path, build, hash, readHash, verify }   a binary file: build() gives the bytes, hash is what it
//                                        carries inside, readHash(bytes) reads that hash back, and
//                                        verify(bytes) lists the cells that differ from the source
//   { path, content, station: true }     a text file that repeats words read from the station's JSON.
//                                        A normal run writes it. --check skips it, because other
//                                        sessions edit station text and do not always rerun the twin
//                                        tool, and `npm run check` must not turn red for them.
// --check compares every output that comes from the four source files alone: the blocks of REA_03
// and REA_01, the dev bar's copy, the hash of the workbook, the axis cards and the indexes.
// Paths are relative to the repo root. Nobody hand-edits a generated file.
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadMap, MapError, REPO_ROOT, SOURCE_FILES } from './datamap/load.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const CHECK = args.includes('--check')
const argOf = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null }
const ONLY = argOf('--only') ? argOf('--only').split(',') : null
const SOURCE = argOf('--source')
const GENERATED = 'Reading/Database/datamap/_generated.json'

const WRITERS = [
  { name: 'docs', file: 'docs.mjs' },
  { name: 'xlsx', file: 'xlsx.mjs' },
  { name: 'dev', file: 'devModule.mjs' },
  { name: 'station', file: 'stationViews.mjs' },
]

let map
try {
  map = loadMap(SOURCE ? { dir: SOURCE } : {})
} catch (e) {
  if (e instanceof MapError) { console.error(e.message); process.exit(1) }
  throw e
}

const outputs = []
let stationWriter = null
const ran = []
const skipped = []
for (const w of WRITERS) {
  if (ONLY && !ONLY.includes(w.name)) continue
  const file = path.join(__dirname, 'datamap', w.file)
  if (!fs.existsSync(file)) { skipped.push(w.name); continue }
  const mod = await import(pathToFileURL(file).href)
  let list
  try { list = await mod.outputs(map) } catch (e) {
    console.error(`✗ data variable map: the writer ${w.file} could not make its files and nothing was written.`)
    console.error(`  ${String((e && e.message) || e)}`)
    process.exit(1)
  }
  for (const o of list) outputs.push({ ...o, writer: w.name })
  ran.push({ name: w.name, files: list.length })
  if (w.name === 'station') stationWriter = { mod, list }
}

// The record of the run. It holds no date, so the same source gives the same file.
const folderCounts = (list) => {
  const out = {}
  for (const o of list) { const d = path.posix.dirname(o.path).split('/').slice(0, 5).join('/'); out[d] = (out[d] || 0) + 1 }
  return out
}
const record = {
  note: 'Written by Elementum_App/tools/build-data-var-map.mjs. Never hand-edit. The hash is of the four source files of this folder. The workbook carries its own hash in the hidden sheet _meta.',
  notes: {
    NEW_AXIS: 'NEW_AXIS means new as of the map of 2026-12-04: on that day the axis had no folder of its own in the station and no name in the taxonomy of REA_01. The flag is set by hand in axes.json and no tool takes it off or tests it against the disk. The axis cards the tool writes into the station and the list at the end of REA_01 name every new axis, and neither is its home. An axis stops being new when its home is created and the flag and new_axis_tier are taken off in axes.json by hand, with the flag on its variables and fields.',
    markdown_limit: 'No generated Markdown file may pass 450 KB, so that github.com renders it. The tool fails when one does. The pages of the map are in the companion REA_03A for that reason.',
    station_text: 'An output that repeats text read from the station is written by a normal run, skipped by --check and not counted in writers below.',
    quoted_reasons: 'The reasons of the obsolete rows are quoted from the station as written. They are data and are not held to the prose rules.',
  },
  hash: map.hash,
  source: Object.fromEntries(SOURCE_FILES.map((f) => [f, map.sourceHashes[f]])),
  totals: { axes: map.totals.axes, variables: map.totals.variables, keys: map.totals.keys, pages: map.totals.pages, fields: map.totals.fields, bindings: map.totals.bindings, obsolete: map.totals.obsolete },
  binary: Object.fromEntries(outputs.filter((o) => o.build).map((o) => [o.path, o.hash])),
  writers: Object.fromEntries(ran.map((w) => {
    // An output that repeats station text is left out: the number of pivots follows the station's keys,
    // and a key added or removed by another session must never turn the check red.
    const list = outputs.filter((o) => o.writer === w.name && !o.station)
    return [w.name, list.length > 20 ? { files: list.length, folders: folderCounts(list) } : list.map((o) => o.path)]
  })),
}
if (!ONLY) outputs.push({ path: GENERATED, content: JSON.stringify(record, null, 2) + '\n', writer: 'tool' })

// The size test. github.com renders a Markdown file only under 512 KB and shows a larger one as plain text,
// so no generated Markdown file may pass 450 KB. Nothing is written when one does.
const MD_LIMIT_KB = Number(argOf('--md-limit')) || 450 // the flag is for testing the size test
const tooBig = outputs.filter((o) => !o.build && o.path.endsWith('.md') && Buffer.byteLength(o.content) > MD_LIMIT_KB * 1024)
if (tooBig.length) {
  console.error(`✗ data variable map: ${tooBig.length} generated Markdown file${tooBig.length === 1 ? ' is' : 's are'} over ${MD_LIMIT_KB} KB, the size github.com still renders with room to grow`)
  for (const o of tooBig) console.error(`    ${o.path}: ${Math.round(Buffer.byteLength(o.content) / 1024)} KB`)
  console.error('  Split it: the pages go by area into more companions (PAGE_COMPANIONS in tools/datamap/docs.mjs), and a block of REA_03 can move to a companion of its own.')
  process.exit(1)
}

const abs = (p) => path.join(REPO_ROOT, p)
const differs = []
let written = 0
let same = 0
let skipped_station = 0
const repaired = []
for (const o of outputs) {
  if (CHECK && o.station) { skipped_station++; continue }
  const file = abs(o.path)
  const exists = fs.existsSync(file)
  if (o.build) {
    let onDisk = null
    if (exists) { try { onDisk = await o.readHash(fs.readFileSync(file)) } catch { onDisk = null } }
    if (onDisk === o.hash) {
      // The hash agrees. Every cell is read back too, so a workbook edited by hand with its hidden sheet left alone is caught.
      // --check fails on it. A normal run writes the workbook again, whatever its hidden hash says.
      let cells = []
      if (o.verify) { try { cells = await o.verify(fs.readFileSync(file)) } catch { cells = ['the workbook cannot be read'] } }
      if (!cells.length) { same++; continue }
      if (CHECK) {
        differs.push(`${o.path}: ${cells.length} cell${cells.length === 1 ? ' differs' : 's differ'} from the source (${cells.slice(0, 3).join(', ')}${cells.length > 3 ? ' and more' : ''})`)
        continue
      }
      repaired.push(`${o.path}: ${cells.length} cell${cells.length === 1 ? '' : 's'} had been changed by hand (${cells.slice(0, 3).join(', ')}${cells.length > 3 ? ' and more' : ''})`)
    }
    if (CHECK) { differs.push(`${o.path}: ${exists ? 'the hash it carries is not the hash of the source' : 'missing'}`); continue }
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, await o.build())
    written++
  } else {
    const cur = exists ? fs.readFileSync(file, 'utf8') : null
    if (cur === o.content) { same++; continue }
    if (CHECK) { differs.push(`${o.path}: ${exists ? 'differs from what the source gives' : 'missing'}`); continue }
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, o.content)
    written++
  }
}

// A card of a new axis that the map no longer places where it lies (its tier changed, or it got a home).
// A normal run takes it away. --check fails on it.
let strays = []
if (stationWriter && !ONLY) {
  const { mod, list } = stationWriter
  if (CHECK && typeof mod.strayCards === 'function') {
    strays = mod.strayCards(list, REPO_ROOT)
    for (const rel of strays) differs.push(`${rel}: a generated card the map no longer places here`)
  } else if (!CHECK && typeof mod.pruneStrayCards === 'function') strays = mod.pruneStrayCards(list, REPO_ROOT)
}

const t = map.totals
const head = `data variable map · ${t.axes} axes, ${t.variables} variables, ${t.pages} pages, ${t.fields} fields, ${t.obsolete} obsolete rows · hash ${map.hash.slice(0, 12)}`
const writers = ran.map((w) => `${w.name} ${w.files}`).join(', ') + (skipped.length ? ` (not there yet: ${skipped.join(', ')})` : '')
if (CHECK) {
  if (differs.length) {
    console.error(`✗ ${head}`)
    console.error(`  ${differs.length} generated file${differs.length === 1 ? '' : 's'} out of step with the source:`)
    for (const d of differs.slice(0, 40)) console.error(`    ${d}`)
    if (differs.length > 40) console.error(`    and ${differs.length - 40} more`)
    if (skipped_station) console.error(`  (${skipped_station} files that repeat station text were not compared)`)
    console.error('  Run: node tools/build-data-var-map.mjs')
    process.exit(1)
  }
  console.log(`✓ ${head}`)
  console.log(`  ${same} generated file${same === 1 ? ' agrees' : 's agree'} with the source. Writers: ${writers}`)
  if (skipped_station) console.log(`  ${skipped_station} files that repeat station text were not compared (the twin tool writes them again on its next run)`)
} else {
  console.log(`✓ ${head}`)
  console.log(`  wrote ${written}, unchanged ${same}. Writers: ${writers}`)
  for (const r of repaired) console.log(`  written again: ${r}`)
  if (strays.length) console.log(`  took away ${strays.length} card${strays.length === 1 ? '' : 's'} of a new axis that the map no longer places there: ${strays.join(', ')}`)
  const md = outputs.filter((o) => !o.build && o.path.endsWith('.md') && o.writer === 'docs')
  if (md.length) console.log(`  documents: ${md.map((o) => `${o.path.split('/').pop()} ${Math.round(Buffer.byteLength(o.content) / 1024)} KB`).join(', ')} (limit ${MD_LIMIT_KB} KB each)`)
}
