// B11 proof: the flags of every axis, variable, field and binding of the map, before (a git revision) and after
// (the working tree). The only change allowed: NEW_AXIS off the 76 axes, the variables keyed by them, their
// bindings, and the fields whose last NEW_AXIS binding was one of them (a field that keeps the flag for another
// axis keeps it, with the note of the other axes only). No other flag of any record may change.
//   node check_flags.mjs <repo root> <revision>
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { IDS } from './apply_b11.mjs'

const [root, rev] = [path.resolve(process.argv[2]), process.argv[3] || 'origin/main']
const before = (f) => JSON.parse(execFileSync('git', ['-C', root, 'show', `${rev}:Reading/Database/datamap/${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 }))
const after = (f) => JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap', f), 'utf8'))
const bad = []
const T = new Set(IDS)
const same = (x, y) => JSON.stringify(x) === JSON.stringify(y)
const minus = (fl) => (fl || []).filter((f) => f !== 'NEW_AXIS')
const noteMinus = (n) => { const o = { ...(n || {}) }; delete o.NEW_AXIS; return o }

const A0 = before('axes.json').axes, A1 = after('axes.json').axes
const V0 = before('variables.json').variables, V1 = after('variables.json').variables
const P0 = before('pages.json').pages, P1 = after('pages.json').pages
const n = { axes: 0, variables: 0, bindings: 0, fieldsOff: 0, fieldsShorter: 0, otherRecordsSame: 0 }

// axes: the record is the same but the flag, its note and the tier, which named_in replaces in its place
if (A0.length !== A1.length) bad.push('axes count differs')
A0.forEach((a, i) => {
  const b = A1[i]
  if (a.id !== b.id) return bad.push(`axis ${i}: ${a.id} became ${b.id}`)
  if (!T.has(a.id)) { if (!same(a, b)) bad.push(`axis ${a.id} changed and is not one of the 76`); else n.otherRecordsSame++; return }
  const want = {}
  for (const [k, v] of Object.entries(a)) {
    if (k === 'flags') want.flags = minus(v)
    else if (k === 'flag_note') want.flag_note = noteMinus(v)
    else if (k === 'new_axis_tier') { if (v !== 'to_home') bad.push(`${a.id}: tier ${v}`); want.named_in = 'REA_01' }
    else want[k] = v
  }
  if (!a.flags.includes('NEW_AXIS')) bad.push(`${a.id} had no NEW_AXIS before`)
  if (!same(want, b)) bad.push(`axis ${a.id}: more changed than the flag, its note and the tier`)
  else n.axes++
})
const tv = new Set(V0.filter((v) => T.has(v.axis)).map((v) => v.id))
V0.forEach((v, i) => {
  const w = V1[i]
  if (v.id !== w.id) return bad.push(`variable ${i}: ${v.id} became ${w.id}`)
  if (!tv.has(v.id)) { if (!same(v, w)) bad.push(`variable ${v.id} changed and is not keyed by one of the 76`); else n.otherRecordsSame++; return }
  if (!v.flags.includes('NEW_AXIS')) bad.push(`${v.id} had no NEW_AXIS before`)
  if (!same({ ...v, flags: minus(v.flags), flag_note: noteMinus(v.flag_note) }, w)) bad.push(`variable ${v.id}: more changed than the flag and its note`)
  else n.variables++
})
const seg = /([A-Z][A-Z0-9_]*) × [0-9,]+ \((to_write|to_home|part_only)\)\./g
P0.forEach((p, i) => {
  const q = P1[i]
  ;(p.fields || []).forEach((f, j) => {
    const g = q.fields[j]
    // bindings
    const vars = f.vars.map((e) => {
      if (tv.has(e.var) && (e.flags || []).includes('NEW_AXIS')) { n.bindings++; return { ...e, flags: minus(e.flags) } }
      return e
    })
    let want = { ...f, vars }
    const had = (f.flags || []).includes('NEW_AXIS')
    const still = vars.some((e) => (e.flags || []).includes('NEW_AXIS'))
    if (had && !still) { want = { ...want, flags: minus(f.flags), flag_note: noteMinus(f.flag_note) }; n.fieldsOff++ }
    else if (had && still) {
      const kept = [...f.flag_note.NEW_AXIS.matchAll(seg)].filter((m) => !T.has(m[1])).map((m) => m[0]).join(' ')
      if (kept !== f.flag_note.NEW_AXIS) n.fieldsShorter++
      want = { ...want, flag_note: { ...f.flag_note, NEW_AXIS: kept } }
    }
    if (!same(want, g)) bad.push(`field ${p.id} · ${f.field}: more changed than the flag of the 76`)
  })
  if (!same({ ...p, fields: null }, { ...q, fields: null })) bad.push(`page ${p.id}: a change outside its fields`)
})
const fl = (A) => A.filter((a) => (a.flags || []).includes('NEW_AXIS'))
const tiers = (A) => { const t = {}; for (const a of fl(A)) t[a.new_axis_tier] = (t[a.new_axis_tier] || 0) + 1; return JSON.stringify(t) }
const flagCount = (P) => { let f = 0, b = 0; for (const p of P) for (const x of p.fields || []) { if ((x.flags || []).includes('NEW_AXIS')) f++; b += x.vars.filter((e) => (e.flags || []).includes('NEW_AXIS')).length } return [f, b] }
console.log(`new axes ${fl(A0).length} -> ${fl(A1).length}; tiers ${tiers(A0)} -> ${tiers(A1)}`)
console.log(`variables with NEW_AXIS ${V0.filter((v) => v.flags.includes('NEW_AXIS')).length} -> ${V1.filter((v) => v.flags.includes('NEW_AXIS')).length}`)
const [f0, b0] = flagCount(P0), [f1, b1] = flagCount(P1)
console.log(`fields with NEW_AXIS ${f0} -> ${f1}; bindings with NEW_AXIS ${b0} -> ${b1}`)
console.log(`changed: axes ${n.axes}, variables ${n.variables}, bindings ${n.bindings}, fields that lost the flag ${n.fieldsOff}, fields that keep it with a shorter note ${n.fieldsShorter}. Records not in the change, the same in every key: ${n.otherRecordsSame} axes and variables`)
for (const f of ['obsolete.json']) if (!same(before(f), after(f))) bad.push(`${f} changed`)
if (bad.length) { console.log(`FAIL ${bad.length}`); for (const x of bad.slice(0, 30)) console.log('  ' + x); process.exit(1) }
console.log('PASS: only NEW_AXIS on the 76, their variables, bindings and fields changed. No other flag of any record changed.')
