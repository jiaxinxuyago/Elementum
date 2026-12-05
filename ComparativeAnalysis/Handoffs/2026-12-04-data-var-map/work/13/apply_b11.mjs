// B11: the 76 written axes are named in REA_01 (owner Q8 and Q26). This script takes the flag NEW_AXIS off the
// 76 axes, the variables keyed by them and their field bindings, and marks each axis named_in: "REA_01".
// It finds every target by id and gives the same result when it runs twice.
//   node apply_b11.mjs <repo root>            writes the source
//   node apply_b11.mjs <repo root> --dry      writes nothing, prints what it would change
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.argv[2] || '.')
const dry = process.argv.includes('--dry')
const dir = path.join(root, 'Reading/Database/datamap')
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
const write = (f, j) => { const t = JSON.stringify(j, null, 2) + '\n'; if (!dry && fs.readFileSync(path.join(dir, f), 'utf8') !== t) fs.writeFileSync(path.join(dir, f), t) }

// The 76 axes of B11_AXES_HOMES_PROPOSAL.md, by id, in the five groups of the proposal.
export const GROUPS = {
  primitive: ['POLARITY', 'BRANCH', 'POLE', 'DIRECTION', 'VOLUME', 'GATE', 'DOMAIN', 'STAR', 'STAR_KIND', 'STAR_FAMILY', 'STRUCTURE', 'STRUCTURE_STATUS', 'BOND', 'LIFE_STAGE', 'CHART', 'CODEX_ENTRY'],
  compound: ['ELEMENT_PAIR_OTHER', 'ELEMENT_GOD_DIRECTION', 'ELEMENT_PAIR_CARRY_STATE', 'STEM_ELEMENT', 'ELEMENT_POLARITY', 'STEM_MONTH', 'GOD_DOMAIN', 'GOD_POSITION_DOMAIN', 'TG_PAIRING_DOMAIN', 'STAR_GATE', 'GOD_SHOWN', 'GOD_SEEN_KIND', 'DOMAIN_GATE', 'FAMILY_VOLUME', 'FAMILY_LEVEL_BAND', 'FAMILY_POLE', 'FAMILY_BRIDGE', 'FAMILY_DIRECTION', 'FAMILY_GATE_DIRECTION', 'FAMILY_DOMAIN_DIRECTION', 'CONDITION_FAMILY'],
  computed: ['HEXAGRAM', 'LEVEL', 'THREAD_STAND', 'LIFT', 'FAMILY_PERIOD_POLE', 'GROUND', 'GROUND_DIRECTION', 'NEED_STATE', 'BRIDGE', 'STRENGTH_TEST_OUTCOME', 'TEST_RESULT', 'STRUCTURE_RULE', 'STRUCTURE_STATE', 'SHOWN', 'BOND_GATE_SET', 'YEAR_REACTION', 'YEAR_REACTION_FAMILY', 'YEAR_REACTION_FAMILY_STRENGTH', 'MEET_KIND', 'TURN_KIND_POLE', 'DOMAIN_STATE', 'EVENT_KIND', 'EVENT_KIND_GATE', 'LANDING', 'LEAD_KIND', 'PILLAR_ECHO', 'PERIOD_LEAD', 'MARK', 'STAR_DAY', 'DAY_SIGN'],
  calendar: ['ANIMAL', 'PERIOD', 'TIME_SPAN', 'LUNAR_SIDE'],
  pair: ['TIE', 'ELEMENT_PAIR_UNORDERED', 'PAIR_RELATION', 'COMPAT_ART', 'PAIR'],
}
export const IDS = Object.values(GROUPS).flat()

const drop = (arr, x) => (arr || []).filter((y) => y !== x)
const noNote = (note) => { const n = { ...(note || {}) }; delete n.NEW_AXIS; return n }

function main() {
  if (IDS.length !== 76 || new Set(IDS).size !== 76) throw new Error(`the list holds ${IDS.length} ids, ${new Set(IDS).size} different`)
  const A = read('axes.json'), V = read('variables.json'), P = read('pages.json')
  const AX = Object.fromEntries(A.axes.map((a) => [a.id, a]))
  const said = { axes: 0, variables: 0, bindings: 0, fields_off: 0, fields_note: 0 }

  // the axes: the flag and its note off, the tier replaced in its place by named_in
  A.axes = A.axes.map((a) => {
    if (!IDS.includes(a.id)) return a
    for (const [k, ids] of Object.entries(GROUPS)) if (ids.includes(a.id) && a.kind !== k) throw new Error(`${a.id} is ${a.kind} in axes.json, the proposal has it as ${k}`)
    if (a.flags.includes('NEW_AXIS') && a.new_axis_tier !== 'to_home') throw new Error(`${a.id} is new with tier ${a.new_axis_tier}, not to_home`)
    if (!a.flags.includes('NEW_AXIS') && a.named_in === 'REA_01' && !('new_axis_tier' in a)) return a // done already
    const out = {}
    for (const [k, v] of Object.entries(a)) {
      if (k === 'flags') out.flags = drop(v, 'NEW_AXIS')
      else if (k === 'flag_note') out.flag_note = noNote(v)
      else if (k === 'new_axis_tier') out.named_in = 'REA_01'
      else out[k] = v
    }
    if (!('named_in' in out)) out.named_in = 'REA_01'
    said.axes++
    return out
  })
  if (A.axes.filter((a) => a.named_in === 'REA_01').length !== 76) throw new Error('not 76 axes named in REA_01')

  // the variables keyed by them
  const vids = new Set()
  for (const v of V.variables) {
    if (!IDS.includes(v.axis)) continue
    vids.add(v.id)
    if (!(v.flags || []).includes('NEW_AXIS')) continue
    v.flags = drop(v.flags, 'NEW_AXIS')
    v.flag_note = noNote(v.flag_note)
    said.variables++
  }

  // the bindings of those variables, and the fields: the flag stays on a field only while a binding still carries it
  const seg = /([A-Z][A-Z0-9_]*) × [0-9,]+ \((to_write|to_home|part_only)\)\./g
  for (const p of P.pages) for (const f of p.fields || []) {
    let touched = false
    for (const e of f.vars) {
      if (!vids.has(e.var) || !(e.flags || []).includes('NEW_AXIS')) continue
      e.flags = drop(e.flags, 'NEW_AXIS'); said.bindings++; touched = true
    }
    if (!touched || !(f.flags || []).includes('NEW_AXIS')) continue
    const still = f.vars.filter((e) => (e.flags || []).includes('NEW_AXIS'))
    if (!still.length) {
      f.flags = drop(f.flags, 'NEW_AXIS'); f.flag_note = noNote(f.flag_note); said.fields_off++
    } else {
      const note = f.flag_note.NEW_AXIS
      const kept = [...note.matchAll(seg)].filter((m) => !IDS.includes(m[1])).map((m) => m[0])
      const rest = note.replace(seg, '').trim()
      if (rest) throw new Error(`${p.id} · ${f.field}: the NEW_AXIS note holds more than the axis list: "${rest}"`)
      const want = new Set(still.map((e) => e.axis))
      const have = new Set(kept.map((s) => s.split(' ')[0]))
      if (want.size !== have.size || [...want].some((x) => !have.has(x))) throw new Error(`${p.id} · ${f.field}: the note names ${[...have]} and the bindings ${[...want]}`)
      f.flag_note.NEW_AXIS = kept.join(' ')
      said.fields_note++
    }
  }

  write('axes.json', A); write('variables.json', V); write('pages.json', P)
  console.log(`${dry ? '(dry) ' : ''}axes ${said.axes}, variables ${said.variables}, bindings ${said.bindings}, fields that lose the flag ${said.fields_off}, fields that keep it with a shorter note ${said.fields_note}`)
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) main()
