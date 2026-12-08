// ===================================================================
// ELEMENTUM · the data variable map · the one generator
// ===================================================================
// The source of the map is four hand-kept JSON files:
//   Reading/Database/datamap/axes.json, variables.json, pages.json, obsolete.json
// This tool validates them and writes everything that is made from them:
//   datamap/docs.mjs          the generated blocks of REA_03 and of REA_01's dated section
//   datamap/xlsx.mjs          Reading/Database/REA_03_generation_schema.xlsx
//   datamap/devModule.mjs     src/components/dev/dataVarMap.generated.json (the dev bar's slim copy)
//   datamap/stationViews.mjs  the axis cards, the by-variable files and the placeholder templates, one for each
//                             variable in the folder of its axis (datamap/templates.mjs)
//   and Reading/Database/datamap/_generated.json, the record of the run,
//   and Reading/Database/datamap/_recount.json, the record of the recount (datamap/recount.mjs).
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
//   { ..., relaxed }                     relaxed(text) takes out the part of a file that counts what writers have
//                                        filled. --check compares the rest, so a filled slot never fails it.
//   { ..., explain }                     explain(textOnDisk) says in words why a file differs (a template: a missing
//                                        slot, a slot the map does not hold).
//   { ..., hold }                        a placeholder template in which a person typed something outside a value
//                                        (words under another key, a second copy of a slot, words inside a pointer,
//                                        an extra key, broken JSON). The tool never writes over it: it prints the
//                                        file, the place and the first words, writes the other files and exits 1.
//                                        --check fails on it with the same words.
//   { ..., parked, loose }               the values a run moves out of a slot (printed, one line each), and the count
//                                        of values a template holds with no slot (a warning while there is one)
//   { ..., behind: true }                a placeholder template that is in order as a file and points at other
//                                        station keys than the station holds today. --check passes it and prints
//                                        a warning with the cure. A plain run writes it again.
// --check compares every output that comes from the four source files alone: the blocks of REA_03
// and REA_01, the dev bar's copy, the hash of the workbook, the axis cards and the indexes. It also compares
// the placeholder templates, each with what the map asks of it for the station keys the file points at, so a
// station key added, removed or renamed by another session never fails the check.
// --check also compares _recount.json with the recount of today. It fails when the part that comes from the source
// differs (the source hash, each variable with its status and what the map says), and warns with the cure when only
// what the station or the code holds has moved since: a content session that writes lines keeps the check green.
// Neither is looked at with --only or --source.
// Paths are relative to the repo root. Nobody hand-edits a generated file.
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadMap, MapError, REPO_ROOT, SOURCE_FILES } from './datamap/load.mjs'
import { recount, recordText, compareRecord, RECOUNT_PATH } from './datamap/recount.mjs'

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
  try { list = await mod.outputs(map, { check: CHECK }) } catch (e) {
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
    NEW_AXIS: 'NEW_AXIS means new as of the map of 2026-12-04: on that day the axis had no folder of its own in the station and no name in the taxonomy of REA_01. The flag is set by hand in axes.json and no tool takes it off or tests it against the disk. The axis cards the tool writes into the station and the list at the end of REA_01 name every new axis, and neither is its home. An axis stops being new when its home is created, or when the owner names it in REA_01 (it then carries named_in), and the flag and new_axis_tier are taken off in axes.json by hand, with the flag on its variables and fields.',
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
const behind = [] // templates in order as files, written for other station keys than the station holds today
const held = [] // templates in which a person typed something the tool does not keep: never written, never compared
const loose = [] // templates that hold a value with no slot
const parked = [] // the values this run moves out of a slot
let written = 0
let same = 0
let skipped_station = 0
const repaired = []
for (const o of outputs) {
  if (CHECK && o.station) { skipped_station++; continue }
  if (o.hold) { held.push(o); continue }
  if (o.loose) loose.push(o.path)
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
    if (cur === o.content) { same++; if (CHECK && o.behind) behind.push(o.path); continue }
    // A part of a file that counts what writers have filled is not compared by --check: a filled slot never fails.
    if (CHECK && exists && o.relaxed && o.relaxed(cur) === o.relaxed(o.content)) { same++; continue }
    if (CHECK) { differs.push(`${o.path}: ${!exists ? 'missing' : o.explain ? o.explain(cur) : 'differs from what the source gives'}`); continue }
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, o.content)
    written++
    for (const x of o.parked || []) parked.push([o.path, x])
  }
}
// The hash of each file of templates/ as now written, so that a later run tells a change by hand (B30, written.mjs).
if (!CHECK && stationWriter) {
  const { isRecorded, recordWritten } = await import(pathToFileURL(path.join(__dirname, 'datamap', 'written.mjs')).href)
  recordWritten(outputs.filter((o) => !o.build && !o.hold && isRecorded(o.path)).map((o) => [o.path, o.content]), [], REPO_ROOT)
}

// The record of the recount. Of the real source and the whole run only: a scratch copy has no station of its own.
let recountSays = null // --check: { source: [...], world: [...] } when the file on disk is not the recount of today
if (!ONLY && !SOURCE) {
  const r = recount(map)
  const file = abs(RECOUNT_PATH)
  const disk = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
  if (CHECK) {
    const cmp = disk == null ? { same: false, source: ['the file is missing'], world: [] } : compareRecord(disk, r)
    if (cmp.same) same++
    else {
      recountSays = cmp
      if (cmp.source.length) differs.push(`${RECOUNT_PATH}: not the recount of the source of today (${cmp.source.join(', ')})`)
    }
  } else if (disk === recordText(r)) same++
  else { fs.writeFileSync(file, recordText(r)); written++ }
}

// A card of a new axis that the map no longer places where it lies (its tier changed, or it got a home).
// A normal run takes it away. --check fails on it.
let strays = []
let straysHeld = []
if (stationWriter && !ONLY) {
  const { mod, list } = stationWriter
  if (CHECK && typeof mod.strayCards === 'function') {
    strays = mod.strayCards(list, REPO_ROOT)
    // a stray template that holds words is not cured by a run: it waits for a person
    const heldFiles = new Set(held.map((o) => o.hold.file))
    const withWordsAll = (typeof mod.strayTemplates === 'function' ? mod.strayTemplates(list, REPO_ROOT) : []).filter((x) => !x.safe)
    straysHeld = withWordsAll.filter((x) => !heldFiles.has(x.path))
    const withWords = new Set(withWordsAll.map((x) => x.path))
    for (const rel of strays) { if (withWords.has(rel)) continue; else differs.push(`${rel}: a generated ${rel.endsWith('.template.json') ? 'template' : 'card'} the map no longer places here`) }
  } else if (!CHECK && typeof mod.pruneStrayCards === 'function') {
    // a stray template that holds words is left as it is, said with the other held files, and the run ends as a failure
    const heldFiles = new Set(held.map((o) => o.hold.file))
    straysHeld = typeof mod.strayTemplates === 'function' ? mod.strayTemplates(list, REPO_ROOT).filter((x) => !x.safe && !heldFiles.has(x.path)) : []
    strays = mod.pruneStrayCards(list, REPO_ROOT, { say: false })
  }
}

const t = map.totals
const head = `data variable map · ${t.axes} axes, ${t.variables} variables, ${t.pages} pages, ${t.fields} fields, ${t.obsolete} obsolete rows · hash ${map.hash.slice(0, 12)}`
const writers = ran.map((w) => `${w.name} ${w.files}`).join(', ') + (skipped.length ? ` (not there yet: ${skipped.join(', ')})` : '')
const sv = stationWriter ? stationWriter.mod : null
// A template a person typed into, outside a value. Said the same way by a run and by --check, and never with "run the tool".
const sayHeld = () => {
  if (held.length) {
    if (typeof sv.sayHeldViews === 'function') sv.sayHeldViews(held, console.error, '  ')
    else {
      console.error(`  ${sv.HOLD_HEAD(held.length)}`)
      for (const o of held) for (const line of sv.holdLines(o.hold)) console.error(line)
      console.error(`    ${sv.WHAT_TO_DO}`)
    }
  }
  if (straysHeld.length) {
    console.error(`  ${sv.STRAY_WORDS(straysHeld.length)}:`)
    for (const x of straysHeld) for (const l of sv.strayLines(x)) console.error(l)
  }
}
if (CHECK) {
  if (differs.length || held.length || straysHeld.length) {
    console.error(`✗ ${head}`)
    sayHeld()
    if (differs.length) {
      console.error(`  ${differs.length} generated file${differs.length === 1 ? '' : 's'} out of step with the source:`)
      for (const d of differs.slice(0, 40)) console.error(`    ${d}`)
      if (differs.length > 40) console.error(`    and ${differs.length - 40} more`)
      console.error(`  For ${differs.length === 1 ? 'that file' : 'those files'}, run: node tools/build-data-var-map.mjs${held.length || straysHeld.length ? '. The run does not touch the files named above, which wait for a person.' : ''}`)
    }
    if (skipped_station) console.error(`  (${skipped_station} files that repeat station text were not compared)`)
    process.exit(1)
  }
  console.log(`✓ ${head}`)
  console.log(`  ${same} generated file${same === 1 ? ' agrees' : 's agree'} with the source. Writers: ${writers}`)
  if (behind.length) {
    const names = behind.slice(0, 5).map((p) => p.split('/').pop()).join(', ')
    console.log(`  ! ${behind.length} placeholder ${behind.length === 1 ? 'template is' : 'templates are'} behind the station: a station key was added, removed or renamed since ${behind.length === 1 ? 'it was' : 'they were'} written (${names}${behind.length > 5 ? ` and ${behind.length - 5} more` : ''}). A warning, not a failure.`)
    console.log(`    To bring ${behind.length === 1 ? 'it' : 'them'} in step, from Elementum_App: node tools/build-data-var-map.mjs, and when it ends with exit 0, node tools/build-template-twins.mjs, then node tools/build-data-var-map.mjs again.`)
  }
  if (loose.length && sv) console.log(sv.looseLine(loose))
  if (recountSays && recountSays.world.length) {
    console.log(`  ! ${RECOUNT_PATH} is behind what the station and the code hold today (${recountSays.world.join(', ')}). A warning, not a failure.`)
    console.log('    To bring it in step, from Elementum_App: node tools/build-data-var-map.mjs. node tools/qa-data-var-map.mjs prints what moved.')
  }
  if (skipped_station) console.log(`  ${skipped_station} files that repeat station text were not compared (the twin tool writes them again on its next run)`)
} else {
  console.log(`✓ ${head}`)
  console.log(`  wrote ${written}, unchanged ${same}. Writers: ${writers}`)
  for (const r of repaired) console.log(`  written again: ${r}`)
  if (strays.length) console.log(`  took away ${strays.length} card${strays.length === 1 ? '' : 's'} or template${strays.length === 1 ? '' : 's'} that the map no longer places there: ${strays.join(', ')}`)
  const md = outputs.filter((o) => !o.build && o.path.endsWith('.md') && o.writer === 'docs')
  if (md.length) console.log(`  documents: ${md.map((o) => `${o.path.split('/').pop()} ${Math.round(Buffer.byteLength(o.content) / 1024)} KB`).join(', ')} (limit ${MD_LIMIT_KB} KB each)`)
  for (const [file, x] of parked) console.log(sv.parkedLine(file, x))
  if (loose.length && sv) console.log(sv.looseLine(loose))
  // A template a person typed into is left as it is. Every other file was written. The run ends as a failure, so that the words are seen.
  if (held.length || straysHeld.length) {
    console.error(`✗ The other files were written. Not written:`)
    sayHeld()
    process.exit(1)
  }
}
