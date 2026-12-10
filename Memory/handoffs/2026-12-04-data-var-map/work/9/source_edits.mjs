// Work 9, the hand edits of the map's source, as one script that can be read and run again.
//   node source_edits.mjs <repo root>            write
//   node source_edits.mjs <repo root> --dry      print, write nothing
// Part C: seven retired sets of 2026-12-04 get a row in obsolete.json, two obsolete rows stop citing a
//         file that was removed, and the axis ALTERNATE lists a, b and c.
// Part B: the axis POSITION says which folder holds its data (held_in).
// Every number is counted from the station by this script. It changes nothing when a row is already there.
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.argv[2] || '.')
const DRY = process.argv.includes('--dry')
const SRC = path.join(root, 'Reading/Database/datamap')
const STATION = path.join(root, 'Reading/Database/templates/by_axis/json')
const read = (f) => JSON.parse(fs.readFileSync(path.join(SRC, f), 'utf8'))
const said = []
const say = (x) => { said.push(x); console.log(x) }

// ---- Part C 1: the seven retired sets
const obs = read('obsolete.json')
const rows = obs.obsolete
const SETS = [
  { set: 'retired_2026-12-04_beta1_rescore', commit: '1832055', total: 359, why: (n, folder) => `Domains corrective batch of 2026-12-04 (re-score rules 1 to 10): 359 rows were written again in the station, ${n} of them in ${folder}. The set holds each line as it read before the batch (commit 1832055).` },
  { set: 'retired_2026-12-04_beta1_final', commit: 'c961787', total: 429, why: (n, folder) => `Domains final pass of 2026-12-04 (the Hour era and the decade "You" gate rules): 429 rows were written again in the station, ${n} of them in ${folder}. The set holds each line as it read before the pass (commit c961787).` },
]
const AXIS_OF = { GOD: 'GOD', POSITION: 'POSITION', TEMPLATED: 'TEMPLATED', TG_PATTERN: 'TG_PAIRING' }
const words = (s) => (s.match(/[\p{L}\p{N}'’]+/gu) || []).length // the count that gives the words of the rows of 2026-12-03 again (1085, 22075, 1001)
const stationFiles = (folder) => fs.readdirSync(path.join(STATION, folder)).filter((f) => f.endsWith('.json') && !f.endsWith('.template.json')).sort()
const totals = {}
for (const S of SETS) totals[S.set] = 0
const made = []
for (const folder of Object.keys(AXIS_OF)) {
  const all = stationFiles(folder)
  for (const S of SETS) {
    const r = { files: [], units: 0, words: 0, fams: [] }
    let live = null
    for (const f of all) {
      const doc = JSON.parse(fs.readFileSync(path.join(STATION, folder, f), 'utf8'))
      if (doc.__ore && S.set in doc.__ore) throw new Error(`${folder}/${f}: the set ${S.set} sits at the top of the file, which this script does not expect`)
      const set = ((doc.candidates || {}).__ore || {})[S.set]
      if (!set) continue
      r.files.push(f.slice(0, -5))
      live ||= doc.candidates
      const walk = (v, name) => {
        if (typeof v === 'string') { if (v.trim()) { r.units++; r.words += words(v); const fam = name.split('.')[0]; if (!r.fams.includes(fam)) r.fams.push(fam) } } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, name ? `${name}.${k}` : k)
      }
      walk(set, '')
    }
    if (!r.files.length) continue
    totals[S.set] += r.units
    const id = `ore.${folder}.${S.set}.in_candidates`
    if (rows.some((o) => o.id === id)) { say(`  = ${id}: already there`); continue }
    // "the live field X" for each field of the set that the files still hold, as the rows of 2026-12-03 say it. A TEMPLATED set names none.
    const fields = folder === 'TEMPLATED' ? [] : r.fams.filter((k) => live && k in live)
    made.push({ folder, row: {
      id, what: 'variable', type: 'text.reading', axis: AXIS_OF[folder], count: null, units: r.units, words: r.words,
      lives_in: `${folder}/*.json · __ore.${S.set}`,
      file_names: r.files.length === all.length ? `all ${all.length} files of ${folder}` : r.files,
      status: 'retired_ore', retired: '2026-12-04', why: S.why(r.units, folder),
      replaced_by: fields.length ? fields.map((k) => `the live field ${folder}.${k}`).join('. ') : null,
      flags: [], files: r.files.length,
    } })
  }
}
for (const S of SETS) if (totals[S.set] !== S.total) throw new Error(`${S.set}: the station holds ${totals[S.set]} lines and the commit ${S.commit} names ${S.total}. Nothing was written`)
for (const m of made) {
  // after the last retired row of the same folder
  let at = -1
  rows.forEach((o, i) => { if (o.status === 'retired_ore' && (o.lives_in || '').startsWith(`${m.folder}/`)) at = i })
  if (at < 0) throw new Error(`no retired row of ${m.folder} to place the new row after`)
  rows.splice(at + 1, 0, m.row)
  say(`  + ${m.row.id}: ${m.row.units} lines, ${m.row.words} words, ${m.row.files} files`)
}

// ---- Part C 2: two rows that cite a file removed on 2026-12-04 (commit 06f6eaf)
const gone = ['Elementum_App/src/components/share/ShareCardOverlay.jsx', 'Elementum_App/src/components/share/ShareIdentityCard.jsx']
for (const f of gone) if (fs.existsSync(path.join(root, f))) throw new Error(`${f} is on disk again. Nothing was written`)
const pin = rows.find((o) => o.id === 'STEM.pinyin_display')
const PIN_WHY = 'Written, and no page of the new design draws it (ruling 11). Settled from the code: no file reads it. Its one reader, share/ShareIdentityCard.jsx, was removed on 2026-12-04 with ShareCardOverlay.jsx and share.css, which nothing imported (commit 06f6eaf)'
if (pin.why !== PIN_WHY) { pin.why = PIN_WHY; say('  ~ STEM.pinyin_display: the reason no longer cites a line of the removed file') } else say('  = STEM.pinyin_display: already corrected')
const ico = rows.find((o) => o.id === 'icon.inline:b0d306')
const ICO_LIVES = 'src/components/share/ShareCardOverlay.jsx, a file removed on 2026-12-04 (commit 06f6eaf)'
if (ico.lives_in !== ICO_LIVES) {
  ico.lives_in = ICO_LIVES
  ico.why = 'An inline drawing with no id that no page of the new design drew. The file that held it was removed on 2026-12-04 with the other orphan share files, so the drawing is no longer in the code. The row stays as the record.'
  ico.lives_in_exists = false
  say('  ~ icon.inline:b0d306: the row says the file is gone')
} else say('  = icon.inline:b0d306: already corrected')

// ---- Part C 3: the alternates are a, b and c
const axesDoc = read('axes.json')
const alt = axesDoc.axes.find((a) => a.id === 'ALTERNATE')
const chap = JSON.parse(fs.readFileSync(path.join(STATION, 'TEMPLATED/tpl_chapters.json'), 'utf8')).candidates.units
const cLines = Object.keys(chap).filter((k) => /\.c$/.test(k) && k.slice(0, -2) in chap)
const code = fs.readFileSync(path.join(root, 'Elementum_App/src/components/reading/chaptersResolve.js'), 'utf8').split('\n')
const at = code.findIndex((l) => l.includes("n === 2 ? 'b' : n === 3 ? 'c' : null"))
if (!cLines.length || at < 0) throw new Error('the station holds no c line, or the resolver no longer reads one. Nothing was written')
const varsDoc = read('variables.json')
if (alt.count === 2) {
  alt.count = 3
  alt.members = ['a', 'b', 'c']
  alt.name = 'Alternates a, b and c'
  alt.basis = 'Two versions of the same line, so a daily reader does not meet the same sentence twice running. A third version, c, is written where one line is used three times on one page. Not an archetype.'
  alt.count_source = `src/components/reading/chaptersResolve.js · nth:${at + 1}. A line used a second time on a page reads its b version and a third time its c version where one is written. The station holds ${cLines.length} c lines, all in tpl_chapters · TEMPLATED · ground`
  say(`  ~ ALTERNATE: 3 members (a, b, c). ${cLines.length} c lines in the station: ${cLines.join(', ')}`)
  const g = varsDoc.variables.find((v) => v.id === 'tpl_chapters · TEMPLATED · ground')
  const old = ' The axis ALTERNATE lists a and b only.'
  if (g.notes.includes(old)) { g.notes = g.notes.replace(old, ''); say('  ~ tpl_chapters · TEMPLATED · ground: the note no longer says the axis lists a and b only') }
} else say('  = ALTERNATE: already 3')

// ---- Part B: the seven seats have their data in the files of the folder POSITION
const pos = axesDoc.axes.find((a) => a.id === 'POSITION')
if (pos.held_in !== 'POSITION') {
  const out = {}
  for (const [k, v] of Object.entries(pos)) { out[k] = v; if (k === 'station_folder') out.held_in = 'POSITION' }
  for (const k of Object.keys(pos)) delete pos[k]
  Object.assign(pos, out)
  say('  ~ POSITION: held_in POSITION (its seven names sit in the 70 seat files of that folder, under candidates.slot_zh)')
} else say('  = POSITION: held_in already set')

if (DRY) { console.log('dry run: nothing written'); process.exit(0) }
const write = (f, doc) => fs.writeFileSync(path.join(SRC, f), JSON.stringify(doc, null, 2) + '\n')
write('obsolete.json', obs)
write('axes.json', axesDoc)
write('variables.json', varsDoc)
console.log(`wrote obsolete.json, axes.json and variables.json under ${path.relative(process.cwd(), SRC) || SRC}`)
