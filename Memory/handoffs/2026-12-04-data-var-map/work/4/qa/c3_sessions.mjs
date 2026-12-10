// (Re-check: FULL=1 runs the map check with every writer, in a copy made by mkfull.sh.)
// Check 3: simulate the other sessions in a scratch copy. Usage: node c3_sessions.mjs <copy root>
// Step A: edit one unit of a TEMPLATED file and one registry key of a STEM file. No tool run. Is any
//         output NOT marked station:true changed? Does the map tool's --check stay green?
// Step B: run the twin tool in the copy. Did the new words reach the by-variable files?
// Step C: harder station edits (a unit added, a unit removed, a key added, a key removed, a file added,
//         the `key` of a stem changed, _ORDER.json changed). Again: does an unmarked output move?
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
const root = path.resolve(process.argv[2])
if (!root.includes('/scratchpad/qa4/')) throw new Error('scratch copies only')
const tools = path.join(root, 'Elementum_App/tools')
const sv = await import(pathToFileURL(path.join(tools, 'datamap/stationViews.mjs')).href)
const map = await sv.loadTheMap()
const ST = path.join(root, 'Reading/Database/templates/by_axis/json')
const snap = () => { const o = {}; for (const f of sv.outputs(map, { root })) o[f.path] = { content: f.content, station: !!f.station }; return o }
const cmp = (a, b, label) => {
  const all = new Set([...Object.keys(a), ...Object.keys(b)])
  const ch = [...all].filter((p) => !a[p] || !b[p] || a[p].content !== b[p].content)
  const un = ch.filter((p) => !(a[p] || b[p]).station || !(b[p] || a[p]).station)
  console.log(`${label}: ${ch.length} outputs differ, ${un.length} of them NOT marked station:true`)
  for (const p of un.slice(0, 12)) console.log(`   UNMARKED AND CHANGED: ${p}${!a[p] ? ' (new)' : !b[p] ? ' (gone)' : ''}`)
  return { ch, un }
}
const edit = (rel, fn) => { const f = path.join(ST, rel); const t = JSON.parse(fs.readFileSync(f, 'utf8')); fn(t); fs.writeFileSync(f, JSON.stringify(t, null, 2) + '\n') }
const check = () => { const r = spawnSync('node', process.env.FULL ? ['build-data-var-map.mjs', '--check'] : ['build-data-var-map.mjs', '--check', '--only', 'station'], { cwd: tools, encoding: 'utf8' }); return `exit ${r.status}: ${(r.stdout + r.stderr).trim().split('\n').slice(0, 4).join(' / ').slice(0, 400)}` }
const twin = () => { const r = spawnSync('node', ['build-template-twins.mjs'], { cwd: tools, encoding: 'utf8' }); return r.status }
const grepTree = (needle) => execFileSync('grep', ['-rl', '--', needle, path.join(root, 'Reading/Database/templates')], { encoding: 'utf8' }).trim().split('\n').map((p) => path.relative(path.join(root, 'Reading/Database/templates'), p))

console.log('map --check before any edit:', check())
const base = snap()
// ---- A
const UNIT = 'GOD bijian · season_need.rooted'
const W1 = 'QA4-UNIT-MARK the edited unit text of the depth family.'
const W2 = 'QA4-STEM-MARK the edited manifesto.'
edit('TEMPLATED/tpl_depth.json', (t) => { t.candidates.units[UNIT] = W1 })
edit('STEM/jia.json', (t) => { t.candidates.manifesto = W2 })
const a1 = snap()
const rA = cmp(base, a1, 'A. two station edits, no tool run')
console.log('   changed outputs:', rA.ch.join(', '))
console.log('A. map --check (station writer) after the station edits alone:', check())
// ---- B
console.log('B. twin tool exit', twin())
console.log('   files that now hold the unit mark:', grepTree('QA4-UNIT-MARK').join(', '))
console.log('   files that now hold the stem mark:', grepTree('QA4-STEM-MARK').join(', '))
console.log('B. map --check after the twin run:', check())
// ---- C
const b0 = snap()
edit('TEMPLATED/tpl_depth.json', (t) => { t.candidates.units['GOD bijian · season_need.qa4new'] = 'QA4 a unit added.'; delete t.candidates.units['GOD bijian · missing'] })
edit('TEMPLATED/tpl_ladder.json', (t) => { t.candidates.function_plain.Body = 'QA4 body.'; t.candidates.qa4_new_family = { a: 'x' } })
edit('STEM/jia.json', (t) => { t.candidates.qa4_new_key = 'QA4 a registry key added.'; delete t.candidates.gifts; t.key = '乙' })
edit('GOD/bijian.json', (t) => { t.key = 'QA4' })
fs.copyFileSync(path.join(ST, 'POSITION', fs.readdirSync(path.join(ST, 'POSITION')).find((f) => f.endsWith('.json'))), path.join(ST, 'POSITION', 'qa4_extra.json'))
edit('_ORDER.json', (t) => { t.POSITION.push('qa4_extra'); t.STEM.reverse(); t.QA4_FOLDER = ['x'] })
fs.rmSync(path.join(ST, 'TEMPLATED/tpl_type.json'))
// re-check additions: the retired sets (__ore) that _ORE_FILES.md reads
edit('GOD/qisha.json', (t) => { (t.candidates.__ore ||= {}).retired_qa4_set = { x: 'QA4 a retired line.' } })
edit('STEM/yi.json', (t) => { if (t.candidates.__ore) delete t.candidates.__ore[Object.keys(t.candidates.__ore)[0]]; if (t.__ore) delete t.__ore[Object.keys(t.__ore)[0]] })
const c1 = snap()
cmp(b0, c1, 'C. harder station edits, no tool run')
console.log('C. map --check after the harder edits alone:', check())
console.log('C. twin tool exit', twin())
const c2 = snap()
cmp(b0, c2, 'C. after the twin run, against before the edits')
console.log('C. map --check after the twin run:', check())
// Does every by-variable file on disk equal what outputs() gives now (nothing left stale after a twin run)?
let stale = 0
for (const [p, o] of Object.entries(c2)) if (!fs.existsSync(path.join(root, p)) || fs.readFileSync(path.join(root, p), 'utf8') !== o.content) stale++
console.log('files on disk that differ from outputs() after the twin run:', stale)
