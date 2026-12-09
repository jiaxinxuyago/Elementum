// ===================================================================
// ELEMENTUM · the data variable map · the placeholder templates
// ===================================================================
// The owner, 2026-12-04: every database folder and every template must exist, "at least as placeholder
// files so that the engine and reading code has a place to pull data from". This module makes them.
//
// One file for each variable of the map, in the folder of its axis:
//   Reading/Database/templates/by_axis/json/<folder of the axis>/<variable>.template.json
// The file name is the id of the variable with ` · ` written as `.` (the same name as its by-variable
// record). A template holds a header (what it is, the date, the variable, the axis, the forms and
// alternates, the numbers of the map, what a writer and a tool do with it) and one slot for every
// member of the axis, every form and every alternate. It never holds a copy of reading words.
//
// A slot is in one of five states:
//   pointer      the line is written and lives elsewhere today. `at` names the file and the key (a station
//                file, a file of code, the icon set or a picture file). Generated, and checked exactly.
//   computed     the engine works the value out, or it is a fact of the chart. Nothing is ever written.
//   empty        nothing is written yet. `value` is "". A writer puts the line there.
//   unreachable  no line is due: the cell cannot occur, or no reader reaches it. Kept so the sums reconcile.
//   not_due      a cell of a variable keyed by a year whose member is not the one due next (member_due_next in
//                the map, owner Q36). Nothing is to write for it yet. `value` is "" and a writer's value is kept.
// A pointer to a line that is written and that no reader reaches carries `out_of_reach`: a line written for a cell
// that is not a member of the axis, or a cell the map names under written_unreachable_cells.
// A variable can hold lines a reader does reach that no member of its axis keys (the rank words of a season need, which
// are the same for every state). The record names each such member and why under `members_beside_axis` (word: why).
// A line whose key starts with that word is a pointer on that member, in reach, and the rest of its key is its form
// (B26 S7).
//
// Who owns what. The map owns the structure and a writer owns the values. The tool makes a missing
// template, adds a missing slot and writes the pointers again. It never changes or removes a value a
// writer has put in a slot: a value whose slot is gone, or has become a pointer, is kept at the end of
// the file under `values_with_no_slot`. `--check` fails on a missing template, a missing slot, a slot
// the map does not hold, a template that is not JSON, and a pointer to code, the engine, an icon or a picture
// that was changed by hand. A filled slot is counted and never fails.
//
// The station moves every day, and its sessions know nothing of these files. So `--check` never fails because
// a station key was added, removed or renamed: it compares a file with what the map asks of it for the station
// keys the file itself points at (the frozen build below). A file that is in order and points at other keys
// than the station holds today is behind: a warning, printed by --check and by the recount, exit 0. A plain
// run of the tool brings it in step.
//
// The folder of an axis, one rule (folderOfAxis): the station folder it names (`station_folder`), else
// the folder that holds its data (`held_in`), else, for a class the owner named in REA_01 (`named_in`), the
// folder of its card under 00_NAMED, else the folder of its card under 00_NEW_AXES. A form, the
// alternate and NONE are not classes and have no folder. The facts keyed by no axis have their templates
// in 00_NO_AXIS, which is not an axis folder.
//
// Which tools must skip these files: every tool that reads `*.json` in a station folder. The rule is
// one line, `isTemplateFile(name)`. The twin tool, the recount, the station views, the voice audit and
// the Domains tools all use the same test (a name that ends in .template.json).
//
//   import { buildTemplates } from './datamap/templates.mjs'
//   buildTemplates(map, { root })   { files: [{ path, content, ... }], byVariable, byAxis, totals, strays }
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { readStation, claimsOf, linesOfVariable } from './recount.mjs'
import { dueOfSign, notDueOf, toWriteOf } from './load.mjs'

// A fault of a record that the templates cannot be built past (cells_with_no_line, members_beside_axis): one plain
// sentence, which every tool prints as it is, never under a trace (the round 4 re-check, CLEANUP).
export class TemplateError extends Error {}
export const TEMPLATE_SUFFIX = '.template.json'
export const isTemplateFile = (name) => String(name).endsWith(TEMPLATE_SUFFIX)
export const AXIS_JSON = 'Reading/Database/templates/by_axis/json'
export const NEW_AXES_DIR = '00_NEW_AXES'
export const TIER_DIR = { to_write: '1_TO_WRITE', to_home: '2_TO_HOME', part_only: '3_PART_ONLY' }
export const NO_AXIS_DIR = '00_NO_AXIS'
// The cards and templates of the classes named in REA_01 that have no station folder of its own (owner Q8, Q26).
// Its name starts with 00_, so no tool takes it for a station folder.
export const NAMED_DIR = '00_NAMED'
// The day the placeholders were made. A fixed date, so the same source gives the same file on every run.
export const TEMPLATES_MADE = '2026-12-04'

export const slug = (id) => id.replace(/ · /g, '.').replace(/[^A-Za-z0-9._-]/g, '_')
export const templateName = (v) => `${slug(v.id)}${TEMPLATE_SUFFIX}`

// The folder of an axis under by_axis/json, or null for an axis that is not a class (a form, the alternate, NONE)
// and for an obsolete axis.
export function folderOfAxis(a) {
  if (!a || a.status === 'obsolete' || a.kind === 'form' || a.kind === 'alternate' || a.id === 'NONE') return null
  if (a.station_folder) return a.station_folder
  if (a.held_in) return a.held_in
  if (a.named_in) return `${NAMED_DIR}/${a.id}`
  if ((a.flags || []).includes('NEW_AXIS') && TIER_DIR[a.new_axis_tier]) return `${NEW_AXES_DIR}/${TIER_DIR[a.new_axis_tier]}/${a.id}`
  return null
}
export const isClassAxis = (a) => a.status !== 'obsolete' && a.kind !== 'form' && a.kind !== 'alternate' && a.id !== 'NONE'
export const folderOfVariable = (v, map) => (v.axis === 'NONE' ? NO_AXIS_DIR : folderOfAxis(map.AX[v.axis]))

// ---- the other spellings of a member
const ELEMENT_SIGN = { 木: 'wood', 火: 'fire', 土: 'earth', 金: 'metal', 水: 'water' }
const BRANCH_PINYIN = { zi: '子', chou: '丑', yin: '寅', mao: '卯', chen: '辰', si: '巳', wu: '午', wei: '未', shen: '申', you: '酉', xu: '戌', hai: '亥' }
const SIGN = /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/
const norm = (s) => String(s).toLowerCase().replace(/[.|×\s]+/g, '_')
// The words of a key, cut two ways: at every dot (year_stem stays one word), and at every dot and underscore
// (木_比肩 becomes two words, so each can be read in its other spelling).
const cutDots = (tokens) => tokens.flatMap((t) => String(t).split(/[.|×\s]+/)).filter(Boolean)
const cutAll = (tokens) => tokens.flatMap((t) => String(t).split(/[._|×\s]+/)).filter(Boolean)

// The sign of a stem or a god, by the name of its station file (jia -> 甲, bijian -> 比肩). Read from the station's `key`.
function hanziOf(root) {
  const out = {}
  for (const folder of ['STEM', 'GOD']) {
    const dir = path.join(root, AXIS_JSON, folder)
    if (!fs.existsSync(dir)) continue
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !isTemplateFile(x))) {
      try { const key = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).key; if (typeof key === 'string') out[f.slice(0, -5)] = key } catch { /* a station file that cannot be read names no sign */ }
    }
  }
  return out
}
function aliasMap(axis, map, hanzi, seen = new Set(), out = new Map()) {
  if (!axis || seen.has(axis.id)) return out
  seen.add(axis.id)
  const add = (alias, member) => { const k = norm(alias); if (!out.has(k)) out.set(k, new Set()); out.get(k).add(norm(member)) }
  for (const [member, list] of Object.entries(axis.aliases || {})) for (const a of list) add(a, member)
  if (axis.id === 'STEM' || axis.id === 'GOD') for (const [name, sign] of Object.entries(hanzi)) if ((axis.members || []).includes(sign)) add(name, sign)
  if (axis.id === 'BRANCH') for (const [name, sign] of Object.entries(BRANCH_PINYIN)) add(name, sign)
  if (axis.id === 'ELEMENT') for (const [sign, name] of Object.entries(ELEMENT_SIGN)) { add(sign, name); add(name, sign) }
  // An axis that lists members of another axis takes the other spellings that axis holds for them
  // (DIRECTION is POLE without keep, and POLE says grow is also spelled catalyst).
  for (const b of map.axes) if (b !== axis && b.aliases) for (const [member, list] of Object.entries(b.aliases)) if ((axis.members || []).map(String).includes(member)) for (const a of list) add(a, member)
  for (const p of axis.of || []) aliasMap(map.AX[p], map, hanzi, seen, out)
  return out
}

// A function that finds the member of an axis a list of key words names: (tokens) -> { member, used: [index] } | null.
// The member is the longest run of words (each as written, or as another spelling of the same member) that reads
// as a member when joined. Two members of the same length is no answer.
function sorterOf(axis, map, hanzi) {
  const list = (axis.members || []).map(String)
  if (!list.length) return null
  if (list.length === 1) return (words) => ({ member: list[0], used: 0, rest: cutDots(words) })
  const byNorm = new Map(list.map((m) => [norm(m), m]))
  // A part `-` at the end of a member of a compound means "none", and a key spells nothing for it
  // (正官|formed|none|- is read from zhengguan_ge · status.formed.none). Taken only where no member already reads so.
  for (const m of list) { const k = norm(m).replace(/(_-)+$/, ''); if (k !== norm(m) && !byNorm.has(k)) byNorm.set(k, m) }
  // A compound member whose last part has no line of its own falls back to the line that stops before that part, as
  // the resolver does (depthResolve.js: the note of the path, else the note of the status). The sorter gives such a
  // key the members it heads, and the slots take the one among them that has no line of its own (B29).
  const headMap = new Map()
  if (list.some((m) => m.includes('|'))) for (const m of list) { const p = norm(m).split('_'); if (p.length > 1) { const k = p.slice(0, -1).join('_'); if (!byNorm.has(k)) headMap.set(k, [...(headMap.get(k) || []), m]) } }
  const prefixes = new Set()
  let deepest = 1
  for (const n of byNorm.keys()) { const p = n.split('_'); deepest = Math.max(deepest, p.length); for (let i = 1; i <= p.length; i++) prefixes.add(p.slice(0, i).join('_')) }
  const alias = aliasMap(axis, map, hanzi)
  const numeric = list.every((m) => /^\d+$/.test(m))
  const find = (tokens) => {
    const T = tokens.map((t) => norm(t))
    let hit = null
    let clash = false
    let headHit = null
    const walk = (i, used, joined) => {
      if (joined && byNorm.has(joined)) {
        const m = byNorm.get(joined)
        if (!hit || used.length > hit.used.length) { hit = { member: m, used: [...used] }; clash = false } else if (used.length === hit.used.length && hit.member !== m) clash = true
      } else if (joined && headMap.has(joined) && used.length === T.length && (!headHit || used.length > headHit.used.length)) headHit = { member: null, heads: headMap.get(joined), used: [...used] }
      if (used.length >= deepest + 2) return
      for (let j = i; j < T.length; j++) {
        for (const form of new Set([T[j], ...(alias.get(T[j]) || [])])) {
          const next = joined ? `${joined}_${form}` : form
          if (prefixes.has(next)) walk(j + 1, [...used, j], next)
        }
      }
    }
    walk(0, [], '')
    if (hit && !clash) return hit
    if (headHit) return headHit
    if (numeric) { const j = T.findIndex((t) => byNorm.has(t)); if (j >= 0) return { member: byNorm.get(T[j]), used: [j] } }
    return null
  }
  // (words) -> { member, rest: the words that are not the member }. The cut that names the longer member wins.
  return (words) => {
    let best = null
    for (const toks of [cutDots(words), cutAll(words)]) {
      const hit = find(toks)
      if (hit && (!best || hit.used.length > best.used || (best.heads && hit.member))) best = { member: hit.member, heads: hit.heads, used: hit.used.length, rest: toks.filter((_, i) => !hit.used.includes(i)) }
    }
    return best
  }
}

// ---- the names of the forms and the alternates of a variable
function formNames(v, map) {
  if (v.forms <= 1) return ['']
  const fa = v.form_axis ? map.AX[v.form_axis] : null
  if (fa && Array.isArray(fa.members) && fa.members.length === v.forms) return fa.members.map(String)
  const word = v.form_axis === 'PART' ? 'part' : 'form'
  return Array.from({ length: v.forms }, (_, i) => `${word} ${i + 1}`)
}
function alternateNames(v, map) {
  if (v.alternates <= 1) return ['']
  const alt = map.AX.ALTERNATE
  const names = alt && Array.isArray(alt.members) ? alt.members.map(String) : []
  return Array.from({ length: v.alternates }, (_, i) => names[i] || `alternate ${i + 1}`)
}
const cellName = (...parts) => parts.filter((x) => x !== '' && x != null).join(' · ')

// ---- where the content of a variable lives today, as a pointer
function placeOf(v) {
  const s = v.source || {}
  if (s.kind === 'code' || s.kind === 'engine') return { kind: s.kind, file: `Elementum_App/src/${s.path}`, key: s.key }
  if (s.kind === 'icon') return /\//.test(s.path || '') ? { kind: 'icon', file: `Elementum_App/src/${s.path}`, key: s.key } : { kind: 'icon', where: s.path, key: s.key }
  if (s.kind === 'asset') return { kind: 'picture', file: `Elementum_App/public${s.path}`, key: s.key }
  if (s.kind === 'station') return /^\(not in the station\)/.test(s.path || '') ? { kind: 'station', where: 'not in the station yet', key: s.key } : { kind: 'station', file: `${AXIS_JSON}/${s.path}`, key: s.key }
  return { kind: s.kind || 'unknown', where: s.path, key: s.key }
}
// The picture of a year sign: yearsign_<element>_<animal>.png. The element is the element of the stem of the sign
// and the animal is the animal of its branch, both read from the lists of the map.
function yearSignFile(v, member, map) {
  if (!/\{el\}_\{animal\}/.test(v.source.path || '') || v.axis !== 'JIAZI') return null
  const stems = map.AX.STEM.members
  const branches = map.AX.BRANCH.members
  const el = map.AX.ELEMENT.members[Math.floor(stems.indexOf(member[0]) / 2)]
  const animal = map.AX.ANIMAL.members[branches.indexOf(member[1])]
  if (!el || !animal) return null
  return `Elementum_App/public${v.source.path.replace('{el}', el).replace('{animal}', String(animal).toLowerCase())}`
}

// ---- the picture files of a family
// The map names a picture family by a pattern (dom_{domain}.png). A slot must name the real file. The file of a
// member is found on disk: the files of the family are those of the folder that begin and end as the pattern does,
// and the file of a slot is the one file whose name is made only of words that stand for the member (its own
// spelling, its other spellings, the element of a stem, a word of its name in the map) and of its form (d1, d2, d3).
// Gives { files: Map(slot id -> repo path), family: [repo paths], whole: true | false }. `whole` says that every
// slot found one file of its own. If not, no slot of the family names a file: each says what picks the picture,
// and the header lists the files of the family once.
function pictureFiles(v, axis, cells, ctx) {
  const { map, root, hanzi } = ctx
  const rel = `Elementum_App/public${v.source.path}`
  const dir = path.posix.dirname(rel)
  const base = path.posix.basename(rel)
  const head = base.slice(0, base.indexOf('{') < 0 ? base.length : base.indexOf('{'))
  const tail = base.slice(base.lastIndexOf('}') + 1)
  const abs = path.join(root, dir)
  const all = fs.existsSync(abs) ? fs.readdirSync(abs, { withFileTypes: true }).filter((d) => d.isFile() && d.name.startsWith(head) && d.name.endsWith(tail)).map((d) => d.name).sort() : []
  const shape = new RegExp('^' + base.replace(/[.+*?^$()[\]\\]/g, '\\$&').replace(/\{[^}]*\}/g, '[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*') + '$')
  // the words that stand for a member
  const other = new Map() // a member, as written -> its other spellings
  const add = (m, x) => { const k = norm(m); if (!other.has(k)) other.set(k, new Set()); other.get(k).add(norm(x)) }
  for (const [alias, members] of aliasMap(axis, map, hanzi)) for (const m of members) add(m, alias)
  const stems = (map.AX.STEM.members || []).map(String)
  const wordsOf = (member) => {
    const out = new Set()
    const parts = String(member).split(/[_.×\s]+/).filter(Boolean)
    for (const p of [String(member), ...parts]) {
      out.add(norm(p))
      for (const x of other.get(norm(p)) || []) out.add(x)
      const at = stems.indexOf(p)
      if (at >= 0) { const el = map.AX.ELEMENT.members[Math.floor(at / 2)]; if (el) out.add(norm(el)) }
    }
    for (const w of String((axis.member_names || {})[member] || '').toLowerCase().split(/[^a-z0-9]+/)) if (w) out.add(w)
    return out
  }
  const files = new Map()
  const taken = new Map()
  let whole = cells.length > 0
  for (const c of cells) {
    const words = wordsOf(c.member)
    if (c.forms > 1) { words.add(String(c.form + 1)); words.add(`d${c.form + 1}`) }
    const fit = all.filter((name) => {
      const parts = name.slice(head.length, name.length - tail.length).split(/[-_]+/).filter(Boolean).map((x) => x.toLowerCase())
      if (!parts.length || !parts.every((x) => words.has(x))) return false
      return c.forms <= 1 || parts.includes(`d${c.form + 1}`) || parts.includes(String(c.form + 1))
    })
    if (fit.length !== 1 || taken.has(fit[0])) { whole = false; continue }
    taken.set(fit[0], c.id)
    files.set(c.id, `${dir}/${fit[0]}`)
  }
  return { files, whole, family: all.filter((name) => shape.test(name) || taken.has(name)).map((name) => `${dir}/${name}`) }
}

// ---- the slots of one variable
// Gives { slots, mode, note }. A slot: { slot, member, state, at | value | cells, why }.
// `frozen` is a template read from disk. With it, the slots are built for the station keys that file points at
// (and, for a picture family, the pictures it points at), not for the keys the station holds today. That gives
// the structure the map asks of the file as it stands, whatever other sessions have done to the station since.
function slotsOf(v, axis, ctx, frozen = null) {
  const { map, st, claims, sorters, root } = ctx
  const members = Array.isArray(axis.members) ? axis.members.map(String) : []
  const forms = formNames(v, map)
  const alts = alternateNames(v, map)
  const per = Boolean(v.per)
  const open = v.status === 'planned' || v.status === 'partial' // a cell with no line is due: a writer fills it
  const noLineState = open ? 'empty' : 'unreachable'
  const noLineWhy = v.to_write ? `Not written for this member. ${v.to_write_note || ''}`.trim() : (v.units_reason || 'The map counts no unit for this cell.')
  const ids = new Set()
  const uid = (id) => { let x = id; let n = 2; while (ids.has(x)) x = `${id} (${n++})`; ids.add(x); return x }
  const stationFile = (rel) => `${AXIS_JSON}/${rel}`
  const slots = []

  // -- a variable with no axis: one value, never written
  if (v.axis === 'NONE') {
    slots.push({ slot: uid('value'), member: null, state: 'computed', at: placeOf(v) })
    return { slots, mode: 'no axis', missing: 0 }
  }

  // -- a variable whose content is not station text
  if (v.source.kind !== 'station') {
    const computed = v.type === 'metric' || v.type === 'derived'
    const at = placeOf(v)
    const cells = []
    for (const m of members) forms.forEach((f, fi) => { for (const a of alts) cells.push({ id: uid(cellName(m, f, a)), member: m, form: fi, forms: forms.length }) })
    // The cells that hold no line by design, named on the variable in the map (cells_with_no_line). Each must be a cell.
    const noLine = new Set(v.cells_with_no_line || [])
    for (const c of noLine) if (!cells.some((x) => x.id === c)) throw new TemplateError(`${v.id}: cells_with_no_line names "${c}", which is not a cell of this variable. Its cells read like "${cells[0] ? cells[0].id : ''}".`)
    const whole = (m) => cells.filter((x) => x.member === m).every((x) => noLine.has(x.id)) // the member has no line at all
    const noLineWords = (m) => `No line by design: ${at.file || at.where}, ${at.key} holds no line for this cell.${whole(m) && v.to_write_note ? ` ${v.to_write_note}` : ''}`
    // The pictures of a family, each named by its real file on disk.
    const onDisk = v.type === 'image' && !computed ? pictureFiles(v, axis, cells, ctx) : null
    const old = new Map((frozen && Array.isArray(frozen.slots) ? frozen.slots : []).filter((x) => x && typeof x.slot === 'string').map((x) => [x.slot, x]))
    // from a file on disk, a picture slot keeps the file it names, when it has the shape the tool writes
    const frozenPicture = (c) => {
      const x = old.get(c.id)
      if (!x || !x.at || x.at.kind !== 'picture' || typeof x.at.file !== 'string' || !x.at.file.startsWith('Elementum_App/public/') || /[{}]/.test(x.at.file)) return null
      return Object.keys(x.at).sort().join() === 'file,key,kind' && x.at.key === at.key ? x.at.file : null
    }
    const yearSigns = v.status === 'partial' || v.status === 'planned'
    const listed = onDisk && !yearSigns && (frozen ? Array.isArray(frozen.picture_files) : !onDisk.whole)
    for (const c of cells) {
      const m = c.member
      if (computed) { slots.push({ slot: c.id, member: m, state: 'computed', at: { ...at, entry: m } }); continue }
      if (noLine.has(c.id)) { slots.push({ slot: c.id, member: m, state: 'unreachable', cells: 1, why: noLineWords(m) }); continue }
      if (yearSigns) {
        // A picture family that is partly painted: the slot points at the file when it is on disk, and is empty when it is not.
        const file = yearSignFile(v, m, map)
        const painted = frozen ? (old.get(c.id) || {}).state === 'pointer' : fs.existsSync(path.join(root, file || ''))
        if (file && painted) slots.push({ slot: c.id, member: m, state: 'pointer', at: { kind: at.kind, file, key: at.key } })
        else slots.push({ slot: c.id, member: m, state: 'empty', value: '', ...(file ? { file_to_make: file } : {}) })
        continue
      }
      if (onDisk && !listed) { slots.push({ slot: c.id, member: m, state: 'pointer', at: { kind: 'picture', file: (frozen && frozenPicture(c)) || onDisk.files.get(c.id), key: at.key } }); continue }
      // a family whose file names the member does not give: the slot says what picks the picture, and the header lists the files
      if (onDisk) { slots.push({ slot: c.id, member: m, state: 'pointer', at: { kind: 'picture', picked_by: `${at.key}, for ${m}`, one_of: at.file } }); continue }
      slots.push({ slot: c.id, member: m, state: 'pointer', at: { ...at, entry: m } })
    }
    const family = listed ? (frozen && Array.isArray(frozen.picture_files) && frozen.picture_files.every((x) => typeof x === 'string') ? frozen.picture_files : onDisk.family) : null
    return { slots, mode: 'by member', missing: 0, ...(family ? { picture_files: family } : {}) }
  }

  // -- station text: every line the station holds, on the member it is written for
  const sorter = (sorters[axis.id] ||= sorterOf(axis, map, ctx.hanzi))
  const placed = []
  const signs = new Set()
  let unsorted = 0
  // from a file on disk: the station pointers it holds, each on the member the file gives it
  // A station pointer is taken from the file only in the shape the tool writes: kind, file and key and nothing
  // more, the file a station file, the key a key of its candidates. Anything else is not a pointer of the tool.
  const pointerShape = (x) => x && x.state === 'pointer' && typeof x.slot === 'string' && x.at && typeof x.at === 'object' && Object.keys(x.at).join() === 'kind,file,key'
    && x.at.kind === 'station' && typeof x.at.file === 'string' && x.at.file.startsWith(`${AXIS_JSON}/`) && x.at.file.endsWith('.json') && !isTemplateFile(x.at.file)
    && typeof x.at.key === 'string' && /^candidates(\.[A-Za-z_$][\w$]*|\[\d+\]|\["(?:[^"\\]|\\.)*"\])+$/.test(x.at.key)
  for (const x of frozen ? (frozen.slots || []) : []) {
    if (!pointerShape(x)) continue
    if (x.year_sign) signs.add(x.year_sign)
    placed.push({ id: x.slot, at: x.at, sign: x.year_sign || null, member: x.member ?? null, residue: x.form || '' })
  }
  // An item of a list that gives itself no name is spelled in the form by its number from 1, after the word of
  // its list (gifts[0].phrase is the form 1.phrase, reading.mech[2] is mech.3), so the form is short and the same
  // on every member (B29).
  const withItems = (words, items = []) => {
    const out = [...words]; let at = 0
    for (const { after, n } of items) {
      const i = after == null ? -1 : out.indexOf(after, at)
      if (i >= 0) { out.splice(i + 1, 0, String(n)); at = i + 2 } else { out.splice(at, 0, String(n)); at += 1 }
    }
    return out
  }
  // A member the record names beside the axis (members_beside_axis: word -> why, B26 S7): a line whose key starts with
  // the word is a line of that member, which a reader reaches, and what is left of the key is its form.
  const beside = v.members_beside_axis && typeof v.members_beside_axis === 'object' ? v.members_beside_axis : {}
  const isBeside = (m) => typeof m === 'string' && Object.hasOwn(beside, m)
  for (const l of frozen ? [] : linesOfVariable(v, claims, st)) {
    const toks = cutDots(l.tokens)
    const sign = per ? toks.find((t) => SIGN.test(t)) || null : null
    if (sign) signs.add(sign)
    const rest = per ? toks.filter((t) => !SIGN.test(t)) : toks
    if (isBeside(rest[0])) { placed.push({ l, sign, member: rest[0], heads: null, words: withItems(rest, l.items).join('.'), residue: withItems(rest.slice(1), l.items).join('.') }); continue }
    const hit = sorter && members.length ? sorter(rest) : null
    if (!hit || !hit.member) unsorted++
    placed.push({ l, sign, member: hit ? hit.member : null, heads: hit ? hit.heads : null, words: withItems(rest, l.items).join('.'), residue: withItems(hit ? hit.rest : rest, l.items).join('.') })
  }
  // A word the record names beside the axis must be used: a station line sits on it (round 4 check, should fix 5).
  // A beside word with no line is a slip of the record, or a station key renamed away from it, and nothing else names it.
  if (!frozen) for (const w of Object.keys(beside)) if (!placed.some((p) => p.member === w)) throw new TemplateError(`${v.id}: members_beside_axis names "${w}", and no line of the station sits on it (no key under ${(v.source && v.source.key) || 'its key'} starts with ${w}). Take the word out of the record, or give the line its key.`)
  // a key that heads several members: the one member among them with no line of its own reads it
  for (const p of placed) {
    if (p.member || !p.heads) continue
    const free = p.heads.filter((m) => !placed.some((q) => q.member === m && q.sign === p.sign))
    if (free.length === 1) { p.member = free[0]; unsorted-- }
  }
  // A line written for a cell that is not a member of the axis is a line no reader reaches. The map counts those
  // lines (written_unreachable). Up to that count they are listed as such. More than that, and the keys do not
  // name the members: every line is then listed by its station key.
  const sorted = frozen ? frozen.slots_listed !== 'by station key' : Boolean(sorter) && members.length > 0 && unsorted <= (v.written_unreachable || 0)
  // a line of a TEMPLATED file or of a station file beside a card in a 00_ folder (one file a class) is named by its key
  const slotId = (l) => l.unit || (l.file.startsWith('TEMPLATED/') || l.file.startsWith('00_') ? l.key.replace(/^candidates\./, '') : `${l.file.replace(/^[A-Z_]+\//, '').replace(/\.json$/, '')} · ${l.key.replace(/^candidates\./, '')}`)
  const pointer = (p, off) => ({ slot: p.l ? uid(slotId(p.l)) : (ids.add(p.id), p.id), member: p.member, ...(p.sign ? { year_sign: p.sign } : {}), ...(p.residue ? { form: p.residue } : {}), state: 'pointer', ...(off ? { out_of_reach: typeof off === 'string' ? off : 'Written for a cell that is not a member of the axis. No reader reaches it.' } : {}), at: p.l ? { kind: 'station', file: stationFile(p.l.file), key: p.l.key } : p.at })
  // the written lines the map names as reached by no reader (written_unreachable_cells)
  const namedOut = new Set(v.written_unreachable_cells || [])
  const outWhy = 'Written, and no reader reaches it: the map names this cell under written_unreachable_cells. Its words stay where they are.'
  const outOf = (p) => (namedOut.has(p.l ? slotId(p.l) : p.id) ? outWhy : false)
  // The year sign due next (per_next_sign in the map): its cells are empty slots, the same cells a written sign
  // has. A line of that sign that is in the station already is a pointer, and it is not yet a line the map counts
  // as written, so it is left out of every count of the written signs below.
  const dueSign = per && v.per_next_sign ? v.per_next_sign : null
  const ofDue = (p) => Boolean(dueSign) && p.sign === dueSign
  const counted = placed.filter((p) => !ofDue(p))
  const writtenSigns = [...signs].filter((x) => x !== dueSign).sort()
  // the written sign whose cells the due sign repeats: the last one the map names that the station holds
  const modelSign = dueSign ? ([...(v.per_signs_written || [])].reverse().find((x) => writtenSigns.includes(x)) || writtenSigns[writtenSigns.length - 1] || null) : null
  const dueWhy = dueSign ? `The year sign due next, ${dueSign}. Nothing is written for it yet.` : ''
  const dueSlot = (id, member, form) => ({ slot: uid(id), member, year_sign: dueSign, ...(form ? { form } : {}), state: 'empty', value: '', why: dueWhy })
  const signCount = per ? Math.max(1, writtenSigns.length || (v.per_signs_written || []).length) : 1
  const perMember = forms.length * alts.length * signCount
  // The lines the map counts as written (and written out of reach) that the station does not hold: a line was
  // deleted or renamed in the station, or the map is ahead of it. The template says so: in its first sentence,
  // and on the cells with no line. Where every cell with no line is such a line, each is an empty slot that says
  // why. Where some cells are cut as well, the map cannot tell which is which, and each row says how many.
  const missing = open ? 0 : Math.max(0, v.written + (v.written_unreachable || 0) - counted.length)
  // A record that names members beside the axis has no product of cells to hold its count to (the loader lets its units
  // pass the product), so its count is held to the station: the map may not count a line the station does not hold.
  if (!frozen && Object.keys(beside).length && missing > 0) throw new TemplateError(`${v.id}: the map counts ${v.written + (v.written_unreachable || 0)} written lines (written ${v.written}, out of reach ${v.written_unreachable || 0}) and the station holds ${counted.length}. A record with members_beside_axis is held to the station's count: set units and written to what the station holds, or write the ${missing} missing ${missing === 1 ? 'line' : 'lines'}.`)
  const missingWhy = 'The map counts this line as written, and the station does not hold it. The line was deleted or renamed in the station, or the map is ahead of the station.'
  const amongWhy = (w) => `${missing} ${missing === 1 ? 'line' : 'lines'} the map counts as written ${missing === 1 ? 'is' : 'are'} not in the station, among the cells with no line of this variable. The map does not name which. ${w}`

  if (!sorted) {
    // The lines do not sort onto the members: they are listed by their station key, and the cells with no line are counted.
    for (const p of placed) slots.push(pointer({ ...p, member: null }))
    const cells = members.length * perMember
    const dueLeft = dueSign ? Math.max(0, dueOfSign(v) - placed.filter(ofDue).length) : 0
    for (let i = 1; i <= dueLeft; i++) slots.push(dueSlot(`${dueSign} · open ${i}`, null, ''))
    const placedCount = counted.length
    if (open) {
      const due = Math.max(0, (per ? v.units * signCount : v.units) - placedCount)
      for (let i = 1; i <= due; i++) slots.push({ slot: uid(`open ${i}`), member: null, state: 'empty', value: '' })
    } else if (missing && cells - placedCount <= missing) {
      for (let i = 1; i <= missing; i++) slots.push({ slot: uid(`missing line ${i}`), member: null, state: 'empty', value: '', why: missingWhy })
    } else if (cells > placedCount) slots.push({ slot: uid('cells with no line'), member: null, state: 'unreachable', cells: cells - placedCount, why: missing ? amongWhy(noLineWhy) : noLineWhy })
    return { slots, mode: 'by station key', missing, due_sign: dueSign, due_slots: dueLeft, note: `The lines of this variable do not sort onto the ${members.length} members of ${axis.display || axis.id} by their keys, so each is listed by its station key.` }
  }

  // The cells of a member, named by the words of the keys that are not the member (the form, the alternate), when
  // the station spells exactly as many as the map counts for one member.
  // (both lists are put in one fixed order, so the names do not turn on the order of the lines in a station file)
  const spelled = [...new Set(placed.filter((p) => p.member && !isBeside(p.member)).map((p) => p.residue))].sort()
  const namedCells = placed.length && spelled.length === forms.length * alts.length ? spelled : null
  const planned = !placed.length ? forms.flatMap((f) => alts.map((a) => cellName(f, a))) : null
  // The cells of a member keep the names they had while nothing was written (B32), once lines are written one at a
  // time: `drive=Drive_low · b`, `body.core_over · part 2`. It holds where every line of the variable is keyed as its
  // cell is named: the form as the map names it (a part with no name by its number, as an item of a list is spelled,
  // B29), then the alternate. So a row marked to write in a station file and its slot here keep the same name.
  const keyOfCell = (f, a) => [/^(?:part|form) \d+$/.test(f) ? f.replace(/^\D+/, '') : f, a].filter((x) => x !== '').join('.')
  const cellsByKey = open && !per && placed.length ? new Map(forms.flatMap((f) => alts.map((a) => [keyOfCell(f, a), cellName(f, a)]))) : null
  const keptNames = cellsByKey && cellsByKey.size === forms.length * alts.length && spelled.every((r) => cellsByKey.has(r)) ? cellsByKey : null
  const signList = per ? writtenSigns : [null]
  const cellsWithNoLine = members.reduce((n, m) => n + Math.max(0, perMember - counted.filter((p) => p.member === m).length), 0)
  const allMissing = missing > 0 && cellsWithNoLine <= missing // every cell with no line is a line the map counts
  for (const m of members) {
    const all = placed.filter((p) => p.member === m)
    const mine = all.filter((p) => !ofDue(p))
    for (const p of all) slots.push(pointer(p, outOf(p)))
    // the cells of the sign due: one empty slot for each cell the model sign has on this member, named as its line
    // is named with the sign changed, less the lines of the due sign that are in the station already
    if (dueSign && modelSign) {
      for (const p of mine.filter((x) => x.sign === modelSign)) {
        if (all.some((x) => ofDue(x) && x.residue === p.residue)) continue
        const like = p.l ? slotId(p.l) : p.id
        const id = typeof like === 'string' && like.split(modelSign).length === 2 ? like.replace(modelSign, dueSign) : cellName(m, dueSign, p.residue)
        slots.push(dueSlot(id, m, p.residue))
      }
    }
    const short = perMember - mine.length
    if (short <= 0) continue
    if (!open && !allMissing) { slots.push({ slot: uid(cellName(m, 'no line')), member: m, state: 'unreachable', cells: short, why: missing ? amongWhy(noLineWhy) : noLineWhy }); continue }
    let names
    if (planned) names = planned.map((n) => cellName(m, n))
    else if (keptNames) names = [...keptNames].filter(([r]) => !mine.some((p) => p.residue === r)).map(([, n]) => cellName(m, n))
    else if (namedCells) names = signList.flatMap((sg) => namedCells.filter((r) => !mine.some((p) => p.residue === r && p.sign === sg)).map((r) => cellName(m, sg, r)))
    if (!names || names.length !== short) names = Array.from({ length: short }, (_, i) => cellName(m, open ? `open ${i + 1}` : `missing line ${i + 1}`))
    // a variable keyed by a year: only the member due next is to write (owner Q36), every other member waits
    const notDue = v.member_due_next && !per && open && m !== String(v.member_due_next)
    const notDueWhy = `Not due yet: the member due next is ${v.member_due_next} (owner Q36, the next sign only).`
    for (const n of names) slots.push(notDue ? { slot: uid(n), member: m, state: 'not_due', value: '', why: notDueWhy } : { slot: uid(n), member: m, state: 'empty', value: '', ...(open ? {} : { why: missingWhy }) })
  }
  // A line written for a cell the axis does not list still gets a member: the words of its key, less a form the
  // lines of the listed members end in (mind.even.a reads member mind.even, form a). It stays out of reach (B29).
  const endings = [...new Set(placed.filter((x) => x.member && x.residue && !isBeside(x.member)).map((x) => x.residue))].sort((a, b) => b.length - a.length)
  const listed = new Set(members)
  for (const p of placed.filter((x) => !x.member || !listed.has(x.member))) {
    // a member the record names beside the axis: in reach, but for a cell the map names under written_unreachable_cells
    if (isBeside(p.member)) { slots.push(pointer(p, outOf(p))); continue }
    if (!frozen && !p.member && p.words) {
      const end = endings.find((r) => p.words.endsWith(`.${r}`))
      p.member = end ? p.words.slice(0, -end.length - 1) : p.words
      p.residue = end || ''
    }
    // the reason, named on each slot: the cell the axis does not list, spelled as the station key spells it
    slots.push(pointer(p, p.member ? `Written for ${p.member}, a cell that ${axis.display || axis.id} does not list, so no reader reaches it. The member is spelled as the station key spells it, where the words live.` : true))
  }
  return { slots, mode: 'by member', missing, due_sign: dueSign, due_slots: slots.filter((x) => x.state === 'empty' && x.year_sign === dueSign && dueSign).length }
}

// ---- one template, as an object
const STATE_WORDS = {
  pointer: 'The line is written and lives elsewhere today. "at" names the file and the key. This file holds no copy of the words.',
  computed: 'The engine works the value out, or it is a fact of the chart. Nothing is written for it.',
  empty: 'Nothing is written yet. A writer puts the line in "value".',
  unreachable: 'No line is due here: the cell cannot occur, or no reader reaches it. "cells" says how many cells one row stands for.',
  not_due: 'Not due yet: the cell of a member that is not the one due next (owner Q36). Nothing is to write for it now. A value a writer puts in "value" is kept.',
}
const weight = (s) => (Number.isInteger(s.cells) ? s.cells : 1)
function countsOf(slots) {
  const out = { slots: 0, pointer: 0, computed: 0, to_write: 0, unreachable: 0, not_due: 0 }
  for (const s of slots) { const w = weight(s); out.slots += w; if (s.state === 'empty') out.to_write += w; else out[s.state] += w }
  if (!out.not_due) delete out.not_due // the header names the count only where a cell is not due yet
  return out
}
function livesWords(v) {
  const s = v.source || {}
  if (s.kind === 'station') return /^\(not in the station\)/.test(s.path || '') ? `Not in the station yet (${s.key}).` : `The station file ${AXIS_JSON}/${s.path}, key ${s.key}.`
  if (s.kind === 'code') return `Code: Elementum_App/src/${s.path}, ${s.key}.`
  if (s.kind === 'engine') return `The engine: Elementum_App/src/${s.path}, ${s.key}.`
  if (s.kind === 'icon') return `The icon set: ${/\//.test(s.path || '') ? `Elementum_App/src/${s.path}` : s.path}, ${s.key}.`
  if (s.kind === 'asset') return `Picture files: Elementum_App/public${s.path} (${s.key}).`
  return `${s.kind}: ${s.path}`
}
function templateOf(v, axis, folder, ctx, frozen = null) {
  const { map } = ctx
  const made = slotsOf(v, axis, ctx, frozen)
  const counts = countsOf(made.slots)
  const text = v.type.startsWith('text.')
  const cells = v.count * v.forms * v.alternates
  const n = (x) => Number(x).toLocaleString('en-US')
  const home = 'It gives the variable one file in the folder of its axis'
  // The first sentence says whether anything here waits for a writer. A template with nothing to write says so.
  const what = v.type === 'metric' || v.type === 'derived'
    ? `A placeholder for the variable ${v.id}, with nothing to write: the engine or the app works the value out. ${home}, and each slot says where the value comes from.`
    : v.type === 'icon'
    ? `A placeholder for the variable ${v.id}, with nothing to write: every icon is drawn. ${home}, and each slot says where the icon comes from.`
    : v.type === 'image' && !counts.to_write
    ? `A placeholder for the variable ${v.id}, with nothing to write: every picture is painted. ${home}, and each slot says where the picture comes from.`
    : v.type === 'image'
    ? `A placeholder for the variable ${v.id}: ${n(counts.to_write)} of its ${n(counts.slots)} slots wait for a picture. ${home}. A slot points at the picture file when it is painted, or it is empty.`
    : made.missing
    ? `A placeholder for the variable ${v.id}: ${n(made.missing)} ${made.missing === 1 ? 'line' : 'lines'} the map counts as written ${made.missing === 1 ? 'is' : 'are'} not in the station. ${home}, with a slot for every member, form and alternate. A slot points at the place where its line lives today. A slot with no line says so. It holds no reading words.`
    : made.due_sign && counts.to_write === made.due_slots && counts.to_write
    ? `A placeholder for the variable ${v.id}: the lines of the year signs written so far are written, and the ${n(made.due_slots)} ${made.due_slots === 1 ? 'slot' : 'slots'} of the year sign due next, ${made.due_sign}, ${made.due_slots === 1 ? 'is' : 'are'} empty and ${made.due_slots === 1 ? 'waits' : 'wait'} for a writer. ${home}, with a slot for every member, form and alternate of each sign. A slot points at the place where its line lives today, or it is empty. It holds no reading words.`
    : !counts.to_write
    ? `A placeholder for the variable ${v.id}, with nothing to write: ${v.per ? 'the lines of every year sign due so far are written' : 'every line is written'}. ${home}, with a slot for every member, form and alternate. Each slot points at the place where its line lives today. It holds no reading words.`
    : !counts.pointer
    ? `A placeholder for the variable ${v.id}: nothing is written yet, and all ${n(counts.to_write)} slots are empty and wait for a writer. ${home}, with a slot for every member, form and alternate. It holds no reading words.`
    : `A placeholder for the variable ${v.id}: ${n(counts.to_write)} of its ${n(counts.slots)} slots are empty and wait for a writer. ${home}, with a slot for every member, form and alternate. A slot points at the place where its line lives today, or it is empty. It holds no reading words.`
  const t = {
    $template: v.id,
    placeholder: true,
    what_this_is: what,
    made: TEMPLATES_MADE,
    generated_note: 'GENERATED from the data variable map (Reading/Database/datamap). The one thing a person edits here is the "value" of a slot whose state is empty. Everything else is written again by node tools/build-data-var-map.mjs. If anything else is typed into this file, the tool leaves the whole file as it is and says where the words are, so that none are lost.',
    seal: '',
    seal_parts: '',
    seal_note: 'The mark of the tool. seal is a hash of everything in this file but the value of each slot. seal_parts is a short hash of each line of the header and of each slot. They let the tool see that nothing but a value was changed by hand, and name the place of a change even when the map no longer holds the variable. Never edit them.',
    how_to_use: {
      writer: made.missing ? `${n(made.missing)} ${made.missing === 1 ? 'line' : 'lines'} the map counts as written ${made.missing === 1 ? 'is' : 'are'} not in the station. Nothing is to be written here: put the ${made.missing === 1 ? 'line' : 'lines'} back in the station file (${livesWords(v)}), or correct the map if the ${made.missing === 1 ? 'line was' : 'lines were'} retired. Then run the tool.` : counts.to_write && v.type === 'image' ? `A slot whose state is empty waits for a picture (${counts.to_write} here). Paint the file the slot names under "file_to_make". The slot becomes a pointer on the next run of the tool after the file is on disk.` : counts.to_write ? `Write a line into "value" of a slot whose state is empty (${counts.to_write} here). Change nothing else. The tool keeps every value on its next run and the index counts it.` : text ? 'No slot of this template is empty. To change a line that exists, edit the file its pointer names.' : 'Nothing to write.',
      tool: 'node tools/build-data-var-map.mjs makes a missing template, adds a missing slot and writes the pointers again. It never changes or removes a value, and it never writes over words typed anywhere else in the file: it leaves that file as it is and names the place. With --check it writes nothing and fails on a missing template, a missing slot, a slot the map does not hold and anything typed outside a value.',
      reader: text
        ? 'The reading code does not read this file yet. It reads each line from the place its pointer names. The owner ruled that where the code reads from changes after the release. This file is the place made ready for that day.'
        : 'No code reads this file. The value comes from the place each slot names.',
    },
    variable: { id: v.id, name: v.name, type: v.type, status: v.status },
    axis: { id: axis.id, display: axis.display || axis.id, name: axis.name || '', count: axis.count, folder: `${AXIS_JSON}/${folder}/` },
    ...(v.members_beside_axis ? { members_beside_axis: v.members_beside_axis } : {}),
    forms: { count: v.forms, axis: v.form_axis || null, names: formNames(v, map).filter(Boolean) },
    alternates: { count: v.alternates, names: alternateNames(v, map).filter(Boolean) },
    ...(v.per ? { each_year_sign: { axis: v.per, signs_written: v.per_signs_written || [], ...(made.due_sign ? { sign_due_next: made.due_sign, slots_of_the_sign_due: made.due_slots, to_write_for_the_sign_due: dueOfSign(v) } : {}), due_next: v.per_due_next || '', note: made.due_sign ? `The lines are written again for each year sign. The slots here are the lines of the signs written so far (${(v.per_signs_written || []).join(', ') || 'none'}), each a pointer, and the cells of the sign due next (${made.due_sign}), each an empty slot. The due sign has the same cells as ${(v.per_signs_written || []).slice(-1)[0] || 'a written sign'}. When its lines are in the station, the map names them as written and names the sign after it.${v.to_write ? ` Not every cell of a sign is reached. ${v.to_write_note || ''} The map does not name the cells ${made.due_sign} reaches, so every cell has a slot.` : ''}` : 'The lines are written again for each year sign. The slots here are the lines of the signs written so far. The map names no sign as due next, so a new sign adds its slots when its lines are in the station.' } } : {}),
    numbers_of_the_map: {
      cells: cells,
      units: v.units,
      written: v.written,
      to_write: toWriteOf(v),
      ...(notDueOf(v) ? { not_due_yet: notDueOf(v) } : {}),
      written_and_out_of_reach: v.written_unreachable || 0,
      note: [
        'cells is members by forms by alternates. units is what must exist. written and to_write are the count of the map, taken on 2026-12-04.',
        v.units_reason ? `Why units are not the plain product: ${v.units_reason}` : '',
        v.to_write ? `Written for ${v.to_write} of ${v.count} members. ${v.to_write_note || ''}` : '',
        v.written_unreachable ? `${v.written_unreachable} of the lines pointed at are written and no reader reaches them. ${(v.written_unreachable_cells || []).length ? 'The map names them (written_unreachable_cells), and each of their slots says out_of_reach.' : 'The map counts them and does not name them.'}` : '',
        notDueOf(v) ? `to_write is the need of the member due next, ${v.member_due_next}. The other ${n(notDueOf(v))} units missing are not due yet (owner Q36).` : '',
        v.per ? `units is the need of one year sign, and written is the count over every sign written.${dueOfSign(v) ? ` to_write is the need of the sign due next, ${v.per_next_sign}.` : ''}` : '',
        made.missing ? `${n(made.missing)} of the lines the map counts as written ${made.missing === 1 ? 'is' : 'are'} not in the station today.` : '',
        v.members_beside_axis ? `${made.slots.filter((x) => x.state === 'pointer' && Object.hasOwn(v.members_beside_axis, x.member)).length} of the lines sit on ${Object.keys(v.members_beside_axis).length === 1 ? 'a member' : 'members'} beside the axis (${Object.keys(v.members_beside_axis).join(', ')}): no member of ${axis.display || axis.id} keys them. The map names each and why (members_beside_axis).` : '',
        (v.cells_with_no_line || []).length ? `${v.cells_with_no_line.length} ${v.cells_with_no_line.length === 1 ? 'cell holds' : 'cells hold'} no line by design. The map names ${v.cells_with_no_line.length === 1 ? 'it' : 'them'}.` : '',
      ].filter(Boolean).join(' '),
    },
    content_lives_today: {
      words: livesWords(v),
      source: v.source,
    },
    ...(made.picture_files ? { picture_files_note: 'The name of a picture of this family is not given by the member alone. Each slot says what picks the picture. These are the files of the family on disk.', picture_files: made.picture_files } : {}),
    slot_states: Object.fromEntries(Object.keys(STATE_WORDS).filter((k) => made.slots.some((s) => s.state === k)).map((k) => [k, STATE_WORDS[k]])),
    slot_count: counts,
    slots_listed: made.mode,
    ...(made.note ? { slot_note: made.note } : {}),
    slots: made.slots,
  }
  reseal(t)
  return { template: t, counts, mode: made.mode, missing: made.missing || 0 }
}

// ---- the seal: what tells the tool's own text from a hand change
// Everything is compared by meaning: the JSON read from the file, with the keys of every object in sorted order.
// Key order, spacing and \u escapes never count as a change.
function sortKeys(x) {
  if (Array.isArray(x)) return x.map(sortKeys)
  if (x && typeof x === 'object') return Object.fromEntries(Object.keys(x).sort().map((k) => [k, sortKeys(x[k])]))
  return x
}
export const canonical = (x) => JSON.stringify(sortKeys(x)) ?? 'undefined'
const isPlain = (x) => x && typeof x === 'object' && !Array.isArray(x)
// A hash of the whole file less the value of each slot, the seal and seal_parts. The list values_with_no_slot is
// in it, so a hand change to that list is seen too.
export function sealOf(doc) {
  const { seal: _s, seal_parts: _p, ...rest } = doc
  const bare = { ...rest, slots: (Array.isArray(doc.slots) ? doc.slots : []).map((x) => { if (!isPlain(x)) return x; const { value: _v, ...y } = x; return y }) }
  return `sha256:${crypto.createHash('sha256').update(canonical(bare)).digest('hex')}`
}
// The parts of a template a person could change, each with its place: every line of the header (a leaf of it) and
// every slot less its value. values_with_no_slot is the writer's list and is not a part of the tool.
function partsOf(doc) {
  const out = []
  const walk = (x, place) => {
    if (isPlain(x) && Object.keys(x).length) { for (const [k, y] of Object.entries(x)) walk(y, place ? `${place}.${k}` : k); return }
    if (Array.isArray(x) && x.length) { x.forEach((y, i) => walk(y, `${place}[${i}]`)); return }
    out.push({ place, value: x, text: `${place}=${canonical(x)}` })
  }
  const { slots, values_with_no_slot: _l, seal: _s, seal_parts: _p, ...head } = doc
  walk(head, '')
  ;(Array.isArray(slots) ? slots : []).forEach((x, i) => {
    if (!isPlain(x)) { out.push({ place: `slots, row ${i + 1}`, value: x, text: `row=${canonical(x)}` }); return }
    const { value: _v, ...y } = x
    out.push({ place: typeof x.slot === 'string' ? `slot "${x.slot}"` : `slots, row ${i + 1}`, value: y, text: `slot=${canonical(y)}` })
  })
  return out
}
// The seal of rounds 1 to 3 (a hash of the text in the layout of the tool, less the values and the list of values with
// no slot). A file that carries a true seal of that kind is the tool's own text as it was written then: it is taken
// as sealed, and the next run writes it with the seal of today. It is not a way around the seal: the hash must be true.
function sealOfRound3(doc) {
  const { values_with_no_slot: _loose, seal_parts: _p, ...rest } = doc
  const bare = { ...rest, seal: '', slots: (Array.isArray(doc.slots) ? doc.slots : []).map((x) => { if (!isPlain(x)) return x; const { value: _v, ...y } = x; return y }) }
  return `sha256:${crypto.createHash('sha256').update(templateText(bare)).digest('hex')}`
}
const shortHash = (text) => crypto.createHash('sha256').update(text).digest('hex').slice(0, 8)
const partsSeal = (doc) => partsOf(doc).map((x) => shortHash(x.text)).join('')
function reseal(t) { t.seal = sealOf(t); t.seal_parts = partsSeal(t) }
// The keys written twice in one object of a JSON text (the text is valid JSON). Reading the text keeps only the
// last of them, so the words of the first would be lost: [{ place, key, words }], with the words of the first copy.
function twiceKeys(text) {
  const out = []
  let i = 0
  const ws = () => { while (i < text.length && ' \t\n\r'.includes(text[i])) i++ }
  const str = () => { const s0 = i; i++; while (i < text.length && text[i] !== '"') { if (text[i] === '\\') i++; i++ } i++; return JSON.parse(text.slice(s0, i)) }
  const value = (place) => {
    ws()
    const c = text[i]
    const s0 = i
    if (c === '{') {
      i++; ws()
      if (text[i] === '}') { i++; return [s0, i] }
      const keys = new Map()
      for (;;) {
        ws(); const k = str(); ws(); i++
        const at = place ? `${place}.${k}` : k
        const span = value(at)
        if (keys.has(k)) { const [a, b] = keys.get(k); let w; try { w = JSON.parse(text.slice(a, b)) } catch { w = text.slice(a, b) } out.push({ place: at, key: k, words: w }) } else keys.set(k, span)
        ws()
        if (text[i] === ',') { i++; continue }
        i++; return [s0, i]
      }
    }
    if (c === '[') {
      i++; ws()
      if (text[i] === ']') { i++; return [s0, i] }
      let n = 0
      for (;;) { value(`${place}[${n++}]`); ws(); if (text[i] === ',') { i++; continue } i++; return [s0, i] }
    }
    if (c === '"') { str(); ws(); return [s0, i] }
    while (i < text.length && !',}] \t\n\r'.includes(text[i])) i++
    return [s0, i]
  }
  value('')
  return out
}
const firstWords = (x) => { const t = typeof x === 'string' ? x : JSON.stringify(x) ?? ''; return t.length > 90 ? `${t.slice(0, 90)}...` : t }
// What a part of the file on disk holds that the tool would not write: [{ place, words }]. `mine` is from disk,
// `want` is what the tool gives. A key the tool gives and the file lacks is no finding: nothing is lost by adding it.
function foreignIn(mine, want, place, out) {
  if (mine === undefined) return out
  if (mine && typeof mine === 'object' && !Array.isArray(mine) && want && typeof want === 'object' && !Array.isArray(want)) {
    for (const [k, x] of Object.entries(mine)) foreignIn(x, want[k], place ? `${place}.${k}` : k, out)
    return out
  }
  if (mine === '' || mine === null) return out
  if (canonical(mine) !== canonical(want)) out.push({ place, words: firstWords(mine) })
  return out
}
// Header texts the tool wrote in an earlier round. A file of that round still carries them: they are the tool's own
// words, never named as words a person typed.
const FORMER_TEXT = {
  seal_note: ['The mark of the tool: a hash of everything in this file but the values. It lets the tool see that nothing but a value was changed by hand. Never edit it.'],
}
const WHAT_TO_DO = 'What to do: move the words into "value" of a slot whose state is empty, or into the station file the pointer names, or, if you no longer need them, remove them yourself. Then run node tools/build-data-var-map.mjs.'
// Read a template on disk and say whether the tool may write over it.
//   { missing: true }                       no file
//   { broken: true, hold: [...] }           not JSON
//   { doc, values, loose, hold: [...] }     hold lists what a person typed where the tool does not keep it
//   sealed: true                            the seal is true: the file holds nothing typed by hand but values
// `want(doc)` gives the template object the tool would write for this file as it stands (the frozen build).
// `stationHolds(file, key)` says whether the station holds a line there today.
function readDisk(file, opts = {}) {
  if (!file || !fs.existsSync(file)) return { missing: true }
  // a byte-order mark at the start is not content: an editor may add it
  const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  let doc
  try { doc = JSON.parse(raw) } catch (e) {
    return { broken: true, values: new Map(), loose: [], rows: [], hold: [{ place: 'the whole file', words: firstWords(String(e.message)), what: 'It is not valid JSON, so nothing in it can be read, and the tool cannot tell whether a writer typed a line into it. Mend the JSON: look for a missing quote or comma on the line that was edited.' }] }
  }
  const hold = []
  const isObject = (x) => x && typeof x === 'object' && !Array.isArray(x)
  if (!isObject(doc) || !Array.isArray(doc.slots)) return { doc: isObject(doc) ? doc : {}, values: new Map(), loose: [], rows: [], hold: [{ place: 'the whole file', words: firstWords(raw.trim()), what: 'It is JSON and not a template the tool wrote.' }] }
  // 1. every key once in each place. Key order, spacing and escapes are not looked at: the file is read by meaning.
  //    A key written twice is read as its last copy, so the words of the first would be lost: the file is held.
  const slotName = (place) => { const m = /^slots\[(\d+)\]\.?(.*)$/.exec(place); return m && isObject(doc.slots[Number(m[1])]) && typeof doc.slots[Number(m[1])].slot === 'string' ? `slot "${doc.slots[Number(m[1])].slot}"${m[2] ? `, ${m[2]}` : ''}` : place }
  for (const x of twiceKeys(raw)) hold.push({ place: slotName(x.place), words: firstWords(x.words), what: `The key "${x.key}" is written twice here. Reading the file keeps only the last copy, so the words of the first would be lost. Put the words you want to keep into one copy. Then the other copy holds no words you need: remove it yourself.` })
  // 2. the values, and the list of values with no slot
  const values = new Map()
  const seen = new Set()
  doc.slots.forEach((x, at) => {
    if (!isObject(x) || typeof x.slot !== 'string') { hold.push({ place: `slots, row ${at + 1}`, words: firstWords(x) }); return }
    if (seen.has(x.slot)) { hold.push({ place: `slot "${x.slot}", a second copy of the slot (row ${at + 1})`, words: firstWords(x), what: 'The slot is written twice. Move the words of one copy into "value" of the other. Then the extra copy holds no words you need: remove it yourself.' }); return }
    seen.add(x.slot)
    if (isValue(x.value)) values.set(x.slot, x.value)
  })
  // values_with_no_slot is the writer's list: every row is kept as it is on disk, with every field in it.
  // The tool only adds rows to it. A list that is not a list cannot be kept that way, so the file is held.
  const listRaw = doc.values_with_no_slot === undefined ? [] : doc.values_with_no_slot
  const rows = Array.isArray(listRaw) ? listRaw : []
  if (!Array.isArray(listRaw)) hold.push({ place: 'values_with_no_slot', words: firstWords(listRaw), what: 'It must be a list, one row a value. Put the words into a row of a list: [ {"slot": "...", "value": "your words"} ].' })
  const base = { doc, values, loose: rows, rows, hold }
  // 3. the seal: true means the file is the tool's own text and values, whatever the map and the station are today.
  //    A file with no seal, or a seal that is not true, is read by meaning below: what the tool would write is taken
  //    as the tool's own, and anything else is held.
  if (!hold.length && typeof doc.seal === 'string' && (doc.seal === sealOf(doc) || (doc.seal_parts === undefined && doc.seal === sealOfRound3(doc)))) return { ...base, sealed: true }
  // 4. the seal is not true: something was changed by hand. Find what the tool would not write.
  if (opts.want) {
    // A station pointer that carries more than the tool writes (words typed into it) is read as the pointer it was,
    // so that the one thing named is what was typed, and not every count that would move without the pointer.
    const asWritten = (x) => (isObject(x) && isObject(x.at) && x.at.kind === 'station' && typeof x.at.file === 'string' && typeof x.at.key === 'string'
      ? { ...x, at: { kind: x.at.kind, file: x.at.file, key: x.at.key } } : x)
    const want = opts.want({ ...doc, slots: doc.slots.map(asWritten) })
    // The tool would write one of two texts: what the map asks for the station keys this file points at (want),
    // or what the map and the station of today give (today). A thing on disk is the person's own only when it is
    // in neither. So a line deleted by hand, which the tool writes again, never holds a file: with it gone the
    // counts of the first text move, and the header on disk is still the header of the second.
    const today = opts.today ? opts.today() : null
    const inBoth = (a, b) => (b ? a.filter((x) => b.some((y) => y.place === x.place)) : a)
    const { slots: _s, values_with_no_slot: _l, seal: _seal, seal_parts: _sp, ...head } = doc
    const { slots: wantSlots, values_with_no_slot: _wl, seal: _wseal, seal_parts: _wsp, ...wantHead } = want
    const { slots: todaySlots, values_with_no_slot: _tl, seal: _tseal, seal_parts: _tsp, ...todayHead } = today || { slots: [] }
    for (const [k, texts] of Object.entries(FORMER_TEXT)) if (texts.includes(head[k])) delete head[k]
    hold.push(...inBoth(foreignIn(head, wantHead, '', []), today ? foreignIn(head, todayHead, '', []) : null))
    const W = new Map(wantSlots.map((x) => [x.slot, x]))
    const T = new Map(todaySlots.map((x) => [x.slot, x]))
    const firstOf = new Set()
    for (const x of doc.slots) {
      if (!isObject(x) || typeof x.slot !== 'string' || firstOf.has(x.slot)) continue
      firstOf.add(x.slot)
      const { value: _v, ...mine } = x
      const w = W.get(x.slot) || T.get(x.slot)
      if (!w) {
        // a slot the map does not hold: its value is kept by the tool (moved to values_with_no_slot). Anything more in it is not.
        const plain = Object.keys(mine).every((k) => ['slot', 'member', 'state'].includes(k)) && mine.state === 'empty'
        if (!plain) hold.push({ place: `slot "${x.slot}", which the map does not hold`, words: firstWords(mine) })
        continue
      }
      const { value: _wv, ...theirs } = w
      const other = W.has(x.slot) && T.has(x.slot) ? (({ value: _tv, ...rest }) => rest)(T.get(x.slot)) : null
      const found = inBoth(foreignIn(mine, theirs, '', []), other ? foreignIn(mine, other, '', []) : null)
      for (const f of found) hold.push({ place: `slot "${x.slot}", ${f.place}`, words: f.words })
      // a station pointer of a file changed by hand must be a line the station holds today
      if (!found.length && mine.state === 'pointer' && mine.at && mine.at.kind === 'station' && opts.stationHolds && !opts.stationHolds(mine.at.file, mine.at.key)) hold.push({ place: `slot "${x.slot}", at`, words: firstWords(mine.at), what: 'The file was changed by hand, and this pointer names a key the station does not hold.' })
    }
  }
  return { ...base, sealed: false }
}


// ---- a writer's values, kept
const isValue = (x) => !(x === '' || x === null || x === undefined)
// Put the values back. A value whose slot is no longer empty, or no longer there, goes to values_with_no_slot.
// The rows on disk are kept as they are, every field and every row, in their order. A new row is added unless a row
// equal to it in every field is there already, so a second run adds nothing. No row is ever taken out.
function withValues(t, kept) {
  const rows = (kept && Array.isArray(kept.rows) ? kept.rows : []).map((x) => JSON.parse(JSON.stringify(x)))
  let filled = 0
  let filledNotDue = 0 // a typed word in a slot that is not due yet: kept in its slot, counted as not due, never as to write
  const fresh = []
  if (kept && kept.values) {
    const seen = new Set()
    for (const s of t.slots) {
      if (!kept.values.has(s.slot)) continue
      seen.add(s.slot)
      if (s.state === 'empty') { s.value = kept.values.get(s.slot); filled++ } else if (s.state === 'not_due') { s.value = kept.values.get(s.slot); filledNotDue++ } else fresh.push({ slot: s.slot, value: kept.values.get(s.slot), why: `The slot is now ${s.state === 'pointer' ? 'a pointer: its line is written elsewhere' : s.state}. The value a writer put here is kept.` })
    }
    for (const [slot, value] of kept.values) if (!seen.has(slot)) fresh.push({ slot, value, why: 'The map no longer holds this slot. The value a writer put here is kept.' })
  }
  const parked = []
  for (const x of fresh) {
    if (rows.some((y) => canonical(y) === canonical(x))) continue
    rows.push(x)
    parked.push({ slot: x.slot, words: firstWords(x.value), why: x.why })
  }
  if (rows.length) t.values_with_no_slot = rows
  else delete t.values_with_no_slot
  reseal(t)
  return { filled, filled_not_due: filledNotDue, loose: rows.length, parked }
}

// The file as text: the header in the two-space layout, and one line a slot, so a writer finds a slot and a diff shows one line.
export function templateText(t) {
  const { slots, values_with_no_slot: loose, ...head } = t
  const lines = JSON.stringify(head, null, 2).split('\n')
  lines.pop() // the closing brace
  lines[lines.length - 1] += ','
  lines.push('  "slots": [')
  slots.forEach((s, i) => lines.push(`    ${JSON.stringify(s)}${i < slots.length - 1 ? ',' : ''}`))
  lines.push(loose && loose.length ? '  ],' : '  ]')
  if (loose && loose.length) {
    lines.push('  "values_with_no_slot": [')
    loose.forEach((s, i) => lines.push(`    ${JSON.stringify(s)}${i < loose.length - 1 ? ',' : ''}`))
    lines.push('  ]')
  }
  lines.push('}')
  return lines.join('\n') + '\n'
}

// Why a template on disk is not the template the map gives, in words: a missing slot, a slot the map does not hold,
// a pointer that differs, a header that differs.
export function explainTemplate(diskText, wantText) {
  let disk
  let want
  try { disk = JSON.parse(String(diskText).replace(/^\uFEFF/, '')); want = JSON.parse(wantText) } catch { return 'it is not JSON' }
  const D = new Map((Array.isArray(disk.slots) ? disk.slots : []).map((s) => [s && s.slot, s]))
  const W = new Map(want.slots.map((s) => [s.slot, s]))
  const missing = [...W.keys()].filter((k) => !D.has(k))
  const unknown = [...D.keys()].filter((k) => !W.has(k))
  const why = []
  if (missing.length) why.push(`${missing.length} missing ${missing.length === 1 ? 'slot' : 'slots'} (${missing.slice(0, 3).join(', ')}${missing.length > 3 ? ' and more' : ''})`)
  if (unknown.length) why.push(`${unknown.length} ${unknown.length === 1 ? 'slot' : 'slots'} the map does not hold (${unknown.slice(0, 3).join(', ')}${unknown.length > 3 ? ' and more' : ''})`)
  const changed = [...W.keys()].filter((k) => D.has(k) && canonical({ ...D.get(k), value: undefined }) !== canonical({ ...W.get(k), value: undefined }))
  if (changed.length) why.push(`${changed.length} ${changed.length === 1 ? 'slot differs' : 'slots differ'} from what the map gives (${changed.slice(0, 3).join(', ')}${changed.length > 3 ? ' and more' : ''})`)
  const { slots: _a, values_with_no_slot: _b, ...dh } = disk
  const { slots: _c, values_with_no_slot: _d, ...wh } = want
  const keys = [...new Set([...Object.keys(dh), ...Object.keys(wh)])].filter((k) => canonical(dh[k]) !== canonical(wh[k]))
  const sealOnly = keys.length && keys.every((k) => k === 'seal' || k === 'seal_parts')
  if (sealOnly) why.push('the seal is missing or does not match the file: values_with_no_slot or the seal was changed by hand. The run keeps every row and every value as they are and writes the seal again')
  else if (keys.length) why.push(`the header differs (${keys.slice(0, 4).join(', ')})`)
  // a value that sits in a slot which cannot hold one: the run keeps it, moves it to the end of the file and says so
  const there = new Set((Array.isArray(disk.values_with_no_slot) ? disk.values_with_no_slot : []).map((x) => canonical(x)))
  const moving = (Array.isArray(want.values_with_no_slot) ? want.values_with_no_slot : []).filter((x) => !there.has(canonical(x))).map((x) => x && x.slot)
  if (moving.length) why.push(`${moving.length} ${moving.length === 1 ? 'value sits' : 'values sit'} in a slot that cannot hold one (${moving.slice(0, 3).join(', ')}${moving.length > 3 ? ' and more' : ''}). The run keeps ${moving.length === 1 ? 'it' : 'each'}, moves it to the end of the file under values_with_no_slot and says so`)
  if (!why.length && keys.length === 0 && canonical(disk) === canonical(want)) why.push('the same content in another layout (key order, spacing or escapes). The run writes it in the layout of the tool and loses nothing')
  if (!why.length) why.push('the layout of the file differs')
  return why.join('. ')
}

// Every template file on disk under by_axis/json, by its file name: name -> [repo-relative paths]
function templatesOnDisk(root) {
  const out = new Map()
  const walk = (rel) => {
    const dir = path.join(root, rel)
    if (!fs.existsSync(dir)) return
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      const child = `${rel}/${d.name}`
      if (d.isDirectory()) walk(child)
      else if (isTemplateFile(d.name)) { if (!out.has(d.name)) out.set(d.name, []); out.get(d.name).push(child) }
    }
  }
  walk(AXIS_JSON)
  return out
}

// ---- every template
// Gives:
//   files       [{ path, content, variable, axis, folder, counts, filled, mode, behind }]   one for each variable
//               With opts.frozen, `content` is what the map asks of the file on disk for the station keys it points
//               at, and `behind` says that the station of today would give other pointers.
//   byVariable  variable id -> the entry above
//   byAxis      axis id -> { folder, members, templates, slots, pointer, computed, to_write, filled, unreachable }
//   totals      the sums over every template
//   strays      [{ path, name, moved_to, holds_values }]  template files on disk that are not where the map places one
//   homeless    live class axes with no folder (the list must be empty)
// An entry of `files` also carries:
//   hold        { file, found: [{ place, words, what }] } when the file on disk holds something a person typed that
//               the tool would not keep (words under another key, a second copy of a slot, words inside a pointer,
//               an extra key, broken JSON). The tool never writes over such a file and never takes it away.
//   parked      the values this run moves out of a slot into values_with_no_slot: [{ slot, words, why }]
//   loose       how many values the file holds with no slot
export function buildTemplates(map, opts = {}) {
  const root = opts.root || path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..')
  const st = readStation(root)
  const ctx = { map, st, claims: claimsOf(map, st), sorters: {}, hanzi: hanziOf(root), root }
  const onDisk = templatesOnDisk(root)
  const files = []
  const byVariable = {}
  const homeless = map.axes.filter((a) => isClassAxis(a) && !folderOfAxis(a)).map((a) => a.id)
  const placedAt = new Set()
  // whether the station holds a line of text at a place today (a station file and a key of its candidates)
  const stationDocs = new Map()
  const stationHolds = (file, key) => {
    if (typeof file !== 'string' || typeof key !== 'string' || !file.startsWith(`${AXIS_JSON}/`)) return false
    if (!stationDocs.has(file)) { let d = null; try { d = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8')) } catch { d = null } stationDocs.set(file, d) }
    let at = stationDocs.get(file)
    const steps = [...key.matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)))
    if (!key.startsWith('candidates')) return false
    at = at && at.candidates
    for (const k of steps) { if (at === null || at === undefined) return false; at = at[k] }
    return typeof at === 'string' && at.trim() !== ''
  }
  for (const v of map.variables) {
    const axis = map.AX[v.axis]
    const folder = folderOfVariable(v, map)
    if (!folder) continue // a variable on an axis with no folder: named in `homeless`, and the writer fails on it
    const rel = `${AXIS_JSON}/${folder}/${templateName(v)}`
    placedAt.add(rel)
    // The file on disk: where the map places it, or a file of the same name that lies elsewhere (the axis moved
    // to another folder since the last run). It gives the writer's values, and says whether anything else in it
    // was typed by hand that the tool would not keep. Such a file is held: never written over, never taken away.
    const here = path.join(root, rel)
    const elsewhere = (onDisk.get(templateName(v)) || []).filter((p) => p !== rel)
    const from = fs.existsSync(here) ? rel : elsewhere.length ? elsewhere[0] : null
    const disk = from ? readDisk(path.join(root, from), { want: (doc) => templateOf(v, axis, folder, ctx, doc).template, today: () => templateOf(v, axis, folder, ctx).template, stationHolds }) : { missing: true }
    // What the map and the station of today give.
    let made = templateOf(v, axis, folder, ctx)
    let merged = withValues(made.template, disk)
    let content = templateText(made.template)
    // With opts.frozen (the check): what the map gives for the station keys the file on disk points at. The file is
    // compared with that, so a key another session added to the station never fails the check. A file that is in
    // order and is not what the station gives today is `behind`: a warning, and the next run of the tool writes it.
    // A file that is held (a person typed something the tool does not keep) is counted as the run would count it:
    // from the map and the station of today. So the index never differs for a reason the run would not cure.
    let behind = false
    const held = Boolean(disk.hold && disk.hold.length)
    if (opts.frozen && from === rel && disk.doc && !disk.broken && !held) {
      const asOnDisk = templateOf(v, axis, folder, ctx, disk.doc)
      const mergedOnDisk = withValues(asOnDisk.template, disk)
      const textOnDisk = templateText(asOnDisk.template)
      behind = textOnDisk !== content
      made = asOnDisk; merged = mergedOnDisk; content = textOnDisk
    }
    const { counts, mode } = made
    const hold = disk.hold && disk.hold.length ? { file: from, found: disk.hold } : null
    const entry = { path: rel, content, variable: v.id, axis: v.axis, folder, counts, filled: merged.filled || 0, filled_not_due: merged.filled_not_due || 0, loose: merged.loose || 0, parked: hold ? [] : merged.parked || [], mode, type: v.type, status: v.status, behind: behind && !hold, hold }
    files.push(entry)
    byVariable[v.id] = entry
  }
  // template files that lie where the map places none
  const strays = []
  const names = new Map(files.map((f) => [path.posix.basename(f.path), f.path]))
  for (const [name, list] of onDisk) for (const p of list) {
    if (placedAt.has(p)) continue
    const kept = readDisk(path.join(root, p))
    strays.push({ path: p, name, moved_to: names.get(name) || null, holds_values: Boolean(kept.values && (kept.values.size || kept.rows.length)), sealed: kept.sealed === true })
  }
  // by axis
  const byAxis = {}
  for (const a of map.axes) {
    if (a.status === 'obsolete') continue
    const mine = files.filter((f) => f.axis === a.id)
    const sum = (k) => mine.reduce((n, f) => n + f.counts[k], 0)
    byAxis[a.id] = {
      folder: a.id === 'NONE' ? NO_AXIS_DIR : folderOfAxis(a),
      is_class: isClassAxis(a),
      members_listed: Array.isArray(a.members) && (a.members.length === a.count || a.kind === 'form' || a.id === 'NONE'),
      variables: (map.varsByAxis[a.id] || []).filter((v) => v.axis === a.id).length,
      templates: mine.length,
      slots: sum('slots'), pointer: sum('pointer'), computed: sum('computed'), to_write: sum('to_write'), unreachable: sum('unreachable'),
      filled: mine.reduce((n, f) => n + f.filled, 0),
    }
  }
  const total = (k) => files.reduce((n, f) => n + f.counts[k], 0)
  const totals = { templates: files.length, slots: total('slots'), pointer: total('pointer'), computed: total('computed'), to_write: total('to_write'), unreachable: total('unreachable'), not_due: files.reduce((n, f) => n + (f.counts.not_due || 0), 0), filled: files.reduce((n, f) => n + f.filled, 0), filled_not_due: files.reduce((n, f) => n + (f.filled_not_due || 0), 0), by_station_key: files.filter((f) => f.mode === 'by station key').length }
  return { files, byVariable, byAxis, totals, strays, homeless }
}

// The templates that are behind the station (in order as files, and written for other station keys than the station
// holds today), and the templates that hold a value with no slot. Both are warnings: { behind: [paths], parked: [paths] }.
export function templateWarnings(map, opts = {}) {
  const files = buildTemplates(map, { ...opts, frozen: true }).files
  return { behind: files.filter((f) => f.behind).map((f) => f.path), parked: files.filter((f) => f.loose && !f.hold).map((f) => f.path) }
}
export const templatesBehind = (map, opts = {}) => templateWarnings(map, opts).behind
// The one cure, said the same way wherever a template is behind.
export const BEHIND_CURE = 'node tools/build-data-var-map.mjs, and when it ends with exit 0, node tools/build-template-twins.mjs, then node tools/build-data-var-map.mjs again.'
export const PARKED_CURE = 'Open the file and look at the end, under values_with_no_slot. Move each value into "value" of the slot it belongs to. The tool never removes a row. A row whose words you no longer need is yours to remove.'
// The lines the tool prints for a file it holds: the file, each place with its first words, and what to do.
export function holdLines(hold) {
  const out = [`    ${hold.file}`]
  for (const f of hold.found.slice(0, 8)) out.push(`      ${f.place}: ${f.words}${f.what ? `  (${f.what})` : ''}`)
  if (hold.found.length > 8) out.push(`      and ${hold.found.length - 8} more ${hold.found.length - 8 === 1 ? 'place' : 'places'}`)
  return out
}
export const HOLD_HEAD = (n) => `${n} placeholder ${n === 1 ? 'template holds' : 'templates hold'} something a person typed where the tool does not keep it. ${n === 1 ? 'The file was' : 'The files were'} left exactly as ${n === 1 ? 'it is' : 'they are'}, so no words are lost:`
export { WHAT_TO_DO }
// A template file that lies where the map places none, read for every place that holds words: each slot value, each
// row of values_with_no_slot, and each part of the tool that was changed by hand (found by seal_parts, so this works
// when the map no longer holds the variable). `placed` is the list of templates the map places now, with their
// content, to find the template that holds the same slots (the variable was renamed, or the file was copied).
//   { found: [{ place, words, what }], values: [[slot, value]], sealed, renamed_to: [{ path, variable }] }
export function readStray(file, placed = []) {
  const disk = readDisk(file)
  if (disk.missing) return { found: [], values: [], sealed: false, renamed_to: [] }
  const found = [...(disk.hold || [])]
  const doc = disk.doc || {}
  if (!disk.broken && !disk.sealed) {
    const marks = typeof doc.seal_parts === 'string' ? doc.seal_parts : ''
    if (marks) {
      const known = new Set(marks.match(/.{8}/g) || [])
      for (const x of partsOf(doc)) if (!known.has(shortHash(x.text)) && !(x.value === '' || x.value === null)) found.push({ place: x.place, words: firstWords(x.value) })
    } else if (!found.length) found.push({ place: 'the whole file', words: firstWords(doc.$template || ''), what: 'It carries no seal_parts, so the tool cannot tell its own lines from words typed by hand. Read it through for words to keep.' })
  }
  const values = []
  if (Array.isArray(doc.slots)) for (const x of doc.slots) if (isPlain(x) && typeof x.slot === 'string' && isValue(x.value)) { values.push([x.slot, x.value]); found.push({ place: `slot "${x.slot}", value`, words: firstWords(x.value) }) }
  ;(disk.rows || []).forEach((x, i) => { values.push([isPlain(x) ? x.slot : null, isPlain(x) ? x.value : x]); found.push({ place: `values_with_no_slot, row ${i + 1}`, words: firstWords(x) }) })
  // the template the map now places with the same slots, on the same axis, for a variable of the same type
  const names = Array.isArray(doc.slots) ? doc.slots.filter(isPlain).map((x) => x.slot).join('\n') : null
  const renamed_to = []
  const same_variable = []
  if (names && isPlain(doc.axis) && isPlain(doc.variable)) {
    for (const o of placed) {
      let t
      try { t = JSON.parse(o.content) } catch { continue }
      if (t.$template === doc.$template) { same_variable.push(o.path); continue }
      if (!isPlain(t.axis) || t.axis.id !== doc.axis.id || !isPlain(t.variable) || t.variable.type !== doc.variable.type) continue
      if (t.slots.map((x) => x.slot).join('\n') === names) renamed_to.push({ path: o.path, variable: t.$template })
    }
  }
  return { found, values, sealed: disk.sealed === true, renamed_to, same_variable, variable: typeof doc.$template === 'string' ? doc.$template : null }
}

// Whether a template file is the tool's own text and values and nothing more (its seal is true).
export const isToolsOwn = (file) => readDisk(file).sealed === true
