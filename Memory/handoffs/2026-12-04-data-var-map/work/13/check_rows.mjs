// B11 proof: every row of the REA_01 table "The axes of the map, named on 2026-12-05" against the map's source of
// today and against the rows of B11_AXES_HOMES_PROPOSAL.md, row by row. It reads the files itself and does not use
// the generator's code, so a fault in the generator shows here.
//   node check_rows.mjs <repo root> <proposal file>
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.argv[2])
const proposal = fs.readFileSync(process.argv[3], 'utf8')
const J = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'))
const axes = J('Reading/Database/datamap/axes.json').axes
const vars = J('Reading/Database/datamap/variables.json').variables
const AX = Object.fromEntries(axes.map((a) => [a.id, a]))
const byDisplay = Object.fromEntries(axes.map((a) => [a.display, a]))
const rea01 = fs.readFileSync(path.join(root, 'Reading/Documents/REA_01_Archetype_System.md'), 'utf8')
const bad = []
const no = (what) => bad.push(what)

// the block, its groups and rows
const a = rea01.indexOf('<!-- GENERATED:datamap:rea01_named START -->')
const b = rea01.indexOf('<!-- GENERATED:datamap:rea01_named END -->')
if (a < 0 || b < a) throw new Error('no rea01_named block')
const tax = rea01.indexOf('## The taxonomy (NORMATIVE')
const next = rea01.indexOf('\n## ', tax + 5)
if (!(tax < a && b < next)) no('the table is not under the taxonomy section')
const block = rea01.slice(a, b)
const groups = []
for (const line of block.split('\n')) {
  const g = line.match(/^\*\*(.+) \((\d+)\)\.\*\*$/)
  if (g) { groups.push({ title: g[1], said: +g[2], rows: [] }); continue }
  if (/^\| \*\*/.test(line)) groups[groups.length - 1].rows.push(line.slice(2, -2).split(' | '))
}

// the proposal: its sections and rows
const prop = []
for (const sec of proposal.split('\n## ').slice(1)) {
  const h = sec.match(/^(.+) \((\d+)\)\n/)
  if (!h) continue
  const rows = sec.split('\n').filter((l) => /^\| `/.test(l)).map((l) => l.slice(2, -2).split(' | '))
  prop.push({ title: h[1], said: +h[2], rows })
}

// where the content of a class lives, worked out again from the source of each variable
const tick = (x) => '`' + x + '`'
function homes(ax) {
  const out = []
  if (ax.station_folder) out.push(`inside the folder ${tick(ax.station_folder)}`)
  for (const v of vars.filter((v) => v.axis === ax.id)) {
    const s = v.source || {}
    const p = s.kind === 'station' ? tick(s.path) : s.kind === 'code' ? `code (${tick(s.path.split('/').pop())})` : s.kind === 'engine' ? 'the engine (worked out)' : s.kind === 'icon' ? 'the icon set' : s.kind === 'asset' ? 'picture files' : `?${s.kind}`
    if (!out.includes(p)) out.push(p)
  }
  return out.length > 5 ? `${out.slice(0, 5).join(', ')} and more` : out.join(', ')
}

const KIND = ['primitive', 'compound', 'computed', 'calendar', 'pair']
const WANT = [16, 21, 30, 4, 5]
if (groups.length !== 5) no(`${groups.length} groups, not 5`)
let n = 0
const seen = new Set()
groups.forEach((g, i) => {
  const p = prop[i]
  if (g.rows.length !== WANT[i] || g.said !== WANT[i]) no(`group ${g.title}: ${g.rows.length} rows, heading says ${g.said}, want ${WANT[i]}`)
  if (!p || p.title !== g.title || p.rows.length !== g.rows.length) no(`group ${g.title}: the proposal has ${p && p.title} with ${p && p.rows.length} rows`)
  g.rows.forEach((r, j) => {
    n++
    const [axCell, countCell, whatCell, whereCell, cardCell] = r
    const disp = axCell.replace(/^\*\*|\*\*$/g, '')
    const ax = byDisplay[disp]
    if (!ax) return no(`row ${disp}: no such axis`)
    seen.add(ax.id)
    const say = (m) => no(`${disp}: ${m}`)
    // against the source of today
    if (ax.kind !== KIND[i]) say(`kind ${ax.kind} in the group ${KIND[i]}`)
    if (ax.named_in !== 'REA_01') say('axes.json does not mark it named_in REA_01')
    if ((ax.flags || []).includes('NEW_AXIS') || 'new_axis_tier' in ax) say('still carries NEW_AXIS or a tier')
    if (countCell !== `×${ax.count.toLocaleString('en-US')}`) say(`count ${countCell}, axes.json ${ax.count}`)
    const parts = (ax.of || []).length ? ` (${ax.of.map((x) => AX[x].display).join(' by ')})` : ''
    if (whatCell !== ax.name + parts) say(`what "${whatCell}", axes.json "${ax.name + parts}"`)
    if (whereCell !== homes(ax)) say(`where "${whereCell}", the source gives "${homes(ax)}"`)
    const folder = ax.station_folder || `00_NAMED/${ax.id}`
    const link = `[${folder}/](../Database/templates/by_axis/json/${folder}/README.md)`
    if (cardCell !== link) say(`card ${cardCell}, want ${link}`)
    const dir = path.join(root, 'Reading/Database/templates/by_axis/json', folder)
    const card = path.join(dir, 'README.md')
    if (!fs.existsSync(card)) say(`no card at ${folder}/README.md`)
    else if (!fs.readFileSync(card, 'utf8').includes(`AXIS NAMED IN REA_01 · ${ax.display} × ${ax.count.toLocaleString('en-US')}`)) say('the card does not mark it named in REA_01')
    const mine = vars.filter((v) => v.axis === ax.id)
    for (const v of mine) {
      const f = path.join(dir, `${v.id.replace(/ · /g, '.').replace(/[^A-Za-z0-9._-]/g, '_')}.template.json`)
      if (!fs.existsSync(f)) say(`no template for ${v.id} in ${folder}`)
    }
    // against the proposal, row by row
    const q = p && p.rows[j]
    if (!q) return say('no row in the proposal')
    const [pAx, pCount, pWhat, , , pWhere, pRow] = q
    if (pAx !== tick(disp)) say(`proposal row ${j + 1} is ${pAx}`)
    if (+pCount.replace(/,/g, '') !== ax.count) say(`proposal count ${pCount}`)
    if (pWhat !== ax.name) say(`proposal name "${pWhat}"`)
    if (pWhere !== whereCell) say(`proposal where "${pWhere}", REA_01 "${whereCell}"`)
    const pParts = (pRow.match(/ of ([A-Z_·]+(?: by [A-Z_·]+)*)\. [A-Z][a-z]+\.$/) || [])[1]
    if ((pParts ? ` (${pParts})` : '') !== parts) say(`proposal parts "${pParts}", REA_01 "${parts}"`)
  })
})
if (n !== 76 || seen.size !== 76) no(`${n} rows, ${seen.size} different axes`)
const marked = axes.filter((x) => x.named_in === 'REA_01').map((x) => x.id)
for (const id of marked) if (!seen.has(id)) no(`${id} is named_in REA_01 and has no row`)
console.log(`groups ${groups.map((g) => `${g.title} ${g.rows.length}`).join(', ')}`)
console.log(`rows ${n}, axes marked named_in in the source ${marked.length}`)
if (bad.length) { console.log(`FAIL ${bad.length}`); for (const x of bad) console.log('  ' + x); process.exit(1) }
console.log('PASS: every row is true against axes.json and variables.json of today, its card and its templates are on disk, and it matches its row in the proposal (axis, count, what it is, where the content lives, the parts).')
