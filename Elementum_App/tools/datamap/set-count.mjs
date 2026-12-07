// ===================================================================
// ELEMENTUM · the data variable map · change the count of an axis in one place
// ===================================================================
// The count of an axis is typed in three files of the source (Reading/Database/datamap):
// on the axis (axes.json), on every variable keyed by it (variables.json: count, shown_as,
// units) and on every binding of a field (pages.json). This helper changes all of them together.
//
//   node tools/datamap/set-count.mjs AXIS N            change the count of AXIS to N and write the source
//   node tools/datamap/set-count.mjs AXIS N --dry      print what would change, write nothing
//   --source <dir>                                     work on a scratch copy of the four source files
//
// What it changes:
//   axes.json        the count of the axis
//   variables.json   on every variable keyed by the axis: count and shown_as. units, where they are the
//                    plain product count × forms × alternates. written, where the variable was whole
//                    (written equal to units), so that the source stays valid: the tool does not know
//                    whether a new member is written, so each such variable is printed, and the recount
//                    (node tools/qa-data-var-map.mjs) says whether the station holds the lines.
//                    per_count on every variable written again for each member of the axis (a year sign).
//   pages.json       the count on every binding of the axis
// What it cannot change, and prints:
//   the members list of the axis (a member is added or taken away by hand, with its name)
//   a compound that has the axis as a part (its count is a product less the cells cut: ruled by hand,
//   then changed with this tool in its turn)
//   a variable whose units are counted and not a product (it has a units_reason): recount it by hand
//   a variable read for fewer members than the axis holds (to_write), when N is not above that number
//   prose: basis, count_source, the cells cut, flag notes and notes that name the old number
//   the obsolete rows that name the axis: they keep the count they were retired with
// Then it checks the result with the loader and prints every rule that still fails. It writes the source either
// way (what it could not change waits for a person), and it exits 1 when the loader still fails on the result,
// so a script that calls it stops there. --dry exits the same way and writes nothing.
// Afterwards run: node tools/build-data-var-map.mjs, and if that is exit 0, node tools/build-template-twins.mjs.
// ===================================================================

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { loadMap, MapError, shownAs, SOURCE_DIR, SOURCE_FILES } from './load.mjs'

const args = process.argv.slice(2)
const flagAt = (name) => args.indexOf(name)
const DRY = args.includes('--dry')
const srcAt = flagAt('--source')
const dir = srcAt >= 0 ? path.resolve(args[srcAt + 1]) : SOURCE_DIR
const plain = args.filter((x, i) => !x.startsWith('--') && !(srcAt >= 0 && i === srcAt + 1))
const [axisId, nText] = plain
const N = Number(nText)
if (!axisId || !Number.isInteger(N) || N < 0) {
  console.error('usage: node tools/datamap/set-count.mjs AXIS N [--dry] [--source <dir>]')
  console.error('  AXIS is the id of an axis in axes.json (UPPER_SNAKE), N a whole number.')
  process.exit(2)
}

const read = (f) => { const raw = fs.readFileSync(path.join(dir, f), 'utf8'); return { raw, data: JSON.parse(raw) } }
const files = Object.fromEntries(SOURCE_FILES.map((f) => [f, read(f)]))
const axes = files['axes.json'].data.axes
const variables = files['variables.json'].data.variables
const pages = files['pages.json'].data.pages
const obsolete = files['obsolete.json'].data.obsolete
const AX = Object.fromEntries(axes.map((a) => [a.id, a]))
const VAR = Object.fromEntries(variables.map((v) => [v.id, v]))
const axis = AX[axisId]
if (!axis) {
  const near = axes.map((a) => a.id).filter((id) => id.includes(axisId.toUpperCase())).slice(0, 8)
  console.error(`✗ ${axisId} is not an axis of ${path.join(dir, 'axes.json')}.${near.length ? ` Did you mean: ${near.join(', ')}?` : ''}`)
  process.exit(2)
}
const old = axis.count
const did = []
const could = []
if (old === N) { console.log(`${axis.display} already has the count ${N}. Nothing to change.`); process.exit(0) }

// ---- the axis
axis.count = N
did.push(`axes.json · ${axisId}: count ${old} to ${N}`)
if (Array.isArray(axis.members) && axis.kind !== 'form' && axis.members.length !== N) could.push(`axes.json · ${axisId}: the members list holds ${axis.members.length} and the count is now ${N}. Add or take away the member by hand (and its name under member_names, if the axis has them).`)
const prose = ['basis', 'count_source', 'unreachable', 'members_rule', 'note'].filter((k) => typeof axis[k] === 'string' && new RegExp(`(^|\\D)${old}(\\D|$)`).test(axis[k]))
if (prose.length) could.push(`axes.json · ${axisId}: ${prose.join(', ')} ${prose.length === 1 ? 'names' : 'name'} the number ${old} in words. Read and correct by hand.`)
if ((axis.of || []).length >= 2) {
  const prod = axis.of.reduce((n, p) => n * AX[p].count, 1)
  if (N > prod) could.push(`axes.json · ${axisId}: ${N} is above the product of its parts (${axis.of.map((p) => `${p} ${AX[p].count}`).join(' × ')} = ${prod}).`)
  else if (N < prod) could.push(`axes.json · ${axisId}: a compound under the product of its parts (${prod}). Its "unreachable" must name the ${prod - N} cells cut ("${prod - N} cut of ${prod}: ...").`)
}
// ---- compounds that have the axis as a part
for (const a of axes) {
  if (!(a.of || []).includes(axisId)) continue
  const before = a.of.reduce((n, p) => n * (p === axisId ? old : AX[p].count), 1)
  const after = a.of.reduce((n, p) => n * AX[p].count, 1)
  const hint = a.count === before ? `It was the plain product ${before}. If it still is: node tools/datamap/set-count.mjs ${a.id} ${after}`
    : a.count > before ? `It holds several members for each member of ${axisId} (${a.count} for ${old}): rule its new count, then change it with this tool.`
      : `It holds ${a.count} of a product that was ${before} and is now ${after}: rule the cells cut, then change it with this tool.`
  could.push(`axes.json · ${a.id} (${a.count}) is a compound with ${axisId} as a part. Not changed. ${hint}`)
}

// ---- the variables keyed by the axis
const isWritten = (v) => v.type !== 'metric' && v.type !== 'derived'
let nVars = 0
const assumed = []
for (const v of variables) {
  if (v.per === axisId && v.per_count !== N) { did.push(`variables.json · ${v.id}: per_count ${v.per_count} to ${N}`); v.per_count = N }
  if (v.axis !== axisId) continue
  nVars++
  const changes = [`count ${v.count} to ${N}`]
  const product = v.count * v.forms * v.alternates
  const wasProduct = v.units === product && !('units_reason' in v)
  const signs = v.per ? v.per_written || 0 : 1
  const wasWhole = isWritten(v) && v.written === v.units * signs
  v.count = N
  if (v.to_write != null && v.to_write >= N) could.push(`variables.json · ${v.id}: it is read for ${v.to_write} members (to_write) and the axis now holds ${N}. Set to_write and its note by hand, or take them off.`)
  const shown = shownAs(v, { AX, VAR })
  if (v.shown_as !== shown) { changes.push(`shown_as "${shown}"`); v.shown_as = shown }
  if (v.type === 'derived') { /* a derived fact has no units */ } else if (wasProduct) {
    const units = N * v.forms * v.alternates
    changes.push(`units ${v.units} to ${units}`)
    v.units = units
    if (wasWhole) { const w = units * signs; changes.push(`written ${v.written} to ${w}`); v.written = w; assumed.push(v.id) } else if (isWritten(v) && !v.per && v.written > units) could.push(`variables.json · ${v.id}: ${v.written} written is above the new units ${units}. Recount and set written by hand.`)
  } else could.push(`variables.json · ${v.id}: its units (${v.units}) are counted, not the product ${product}${v.units_reason ? ` ("${String(v.units_reason).slice(0, 90)}${String(v.units_reason).length > 90 ? '...' : ''}")` : ''}. Recount it and set units, written and units_reason by hand.`)
  did.push(`variables.json · ${v.id}: ${changes.join(', ')}`)
}
// ---- the bindings
let nBind = 0
const bindPages = new Set()
for (const p of pages) for (const f of p.fields) for (const e of f.vars) {
  if (e.axis !== axisId || e.count === N) continue
  e.count = N
  nBind++
  bindPages.add(p.id)
}
if (nBind) did.push(`pages.json: the count on ${nBind} ${nBind === 1 ? 'binding' : 'bindings'} of ${bindPages.size} ${bindPages.size === 1 ? 'page' : 'pages'} (${[...bindPages].slice(0, 4).join(', ')}${bindPages.size > 4 ? ` and ${bindPages.size - 4} more` : ''})`)
const obs = obsolete.filter((o) => o.axis === axisId && o.count === old)
if (obs.length) could.push(`obsolete.json: ${obs.length} ${obs.length === 1 ? 'row names' : 'rows name'} ${axisId} with the count ${old}. Left as they are: a retired row keeps the count it was retired with.`)
if (assumed.length) could.push(`written follows units on ${assumed.length} ${assumed.length === 1 ? 'variable that was' : 'variables that were'} whole (${assumed.slice(0, 6).join(', ')}${assumed.length > 6 ? ` and ${assumed.length - 6} more` : ''}). The tool does not know whether the lines of a new member exist. Run node tools/qa-data-var-map.mjs: its recount names each station variable whose lines differ. For text in code and for pictures, look by hand. Where a member is not written, set written back and the status to partial.`)

// ---- check the result with the loader, in a scratch folder so a dry run can do it too
const out = Object.fromEntries(SOURCE_FILES.map((f) => [f, JSON.stringify(files[f].data, null, 2) + (files[f].raw.endsWith('\n') ? '\n' : '')]))
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'datamap-set-count-'))
let fails = {}
try {
  for (const f of SOURCE_FILES) fs.writeFileSync(path.join(scratch, f), out[f])
  fails = loadMap({ dir: scratch, strict: false }).fails
} catch (e) {
  if (e instanceof MapError) fails = e.fails
  else throw e
} finally { fs.rmSync(scratch, { recursive: true, force: true }) }

console.log(`${axis.display}: count ${old} to ${N}${DRY ? ' (--dry: nothing is written)' : ''}. ${nVars} ${nVars === 1 ? 'variable is' : 'variables are'} keyed by it, ${nBind} ${nBind === 1 ? 'binding' : 'bindings'} changed.`)
console.log(`${DRY ? 'Would change' : 'Changed'} (${did.length}):`)
for (const d of did) console.log(`  ${d}`)
console.log(`Could not change, or left for a person (${could.length}):`)
for (const c of could) console.log(`  ${c}`)
if (!could.length) console.log('  nothing')
const kinds = Object.entries(fails)
if (kinds.length) {
  console.log(`The loader still fails ${kinds.reduce((n, [, l]) => n + l.length, 0)} ${kinds.reduce((n, [, l]) => n + l.length, 0) === 1 ? 'rule' : 'rules'} on the result:`)
  for (const [kind, list] of kinds) { console.log(`  ${kind}: ${list.length}`); for (const m of list.slice(0, 6)) console.log(`    ${m}`); if (list.length > 6) console.log(`    and ${list.length - 6} more`) }
} else console.log('The loader passes the result: the four source files agree with each other.')
if (!DRY) {
  let wrote = 0
  for (const f of SOURCE_FILES) if (out[f] !== files[f].raw) { fs.writeFileSync(path.join(dir, f), out[f]); wrote++ }
  console.log(`Wrote ${wrote} ${wrote === 1 ? 'file' : 'files'} in ${dir}. Next: node tools/build-data-var-map.mjs, and only if it is exit 0, node tools/build-template-twins.mjs, then the map tool once more.`)
}
if (kinds.length) {
  console.error(`✗ Exit 1: the source does not load until the ${kinds.reduce((n, [, l]) => n + l.length, 0) === 1 ? 'rule above is' : 'rules above are'} mended by hand.${DRY ? '' : ' The map tool stops on the same rules until then.'}`)
  process.exit(1)
}
