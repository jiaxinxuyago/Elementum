// ===================================================================
// ELEMENTUM · the data variable map · loader and validator
// ===================================================================
// Reads the four source files of the map and proves they agree with each other:
//   Reading/Database/datamap/axes.json, variables.json, pages.json, obsolete.json
// The source is hand-kept JSON. Everything else (REA_03's generated blocks, the
// workbook, the dev bar's slim copy, the axis cards and by-variable files) is
// written from it by tools/build-data-var-map.mjs. Nobody hand-edits those.
//
//   import { loadMap } from './datamap/load.mjs'
//   const map = loadMap()              throws MapError when a rule fails
//   const map = loadMap({ dir })       reads a scratch copy of the source
//   const map = loadMap({ strict: false })   returns map.fails and does not throw
//
// The rules are those of the Phase 2 validator (work/2/validate.py of the
// 2026-12-04 handoff) that need the four files only. Left out, because each reads
// the builders' decisions file, remap.json, the census, the signals file or the disk:
// the to_write gap rule (its skip list), the remap aliases, the a and b keys of the
// station, two variables on one source, lives_in on disk, the signal test against
// signals_fix.json, all_shown of the decisions, the page order of the census, the
// trace of the raw fields, and NEW_AXIS against the folders and REA_01.
// NEW_AXIS means "new as of the map of 2026-12-04". No rule here tests the flag against the station's
// folders or against REA_01: the axis cards and REA_01's dated section now name every new axis, so such
// a test would fail on the map's own outputs. The flag is taken off by hand when the home of an axis is created.
//
// What the map gives back:
//   map.hash                     one hash of the four source files
//   map.sourceHashes             { 'axes.json': hash, ... }
//   map.axes, map.axisAliases    axes.json
//   map.variables, map.keys, map.fixedFamilies   variables.json
//   map.pages, map.foldedPages   pages.json
//   map.obsolete                 obsolete.json
//   map.AX, map.VAR, map.PAGE    lookups by id
//   map.varsByAxis               axis id to the variables keyed by it
//   map.fieldsByVar              variable id to [{ page, field, binding }]
//   map.fieldsByAxis             axis id to the count of bindings on it
//   map.totals                   the totals every output prints
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const REPO_ROOT = path.resolve(__dirname, '../../..')
export const SOURCE_DIR = path.join(REPO_ROOT, 'Reading/Database/datamap')
export const SOURCE_FILES = ['axes.json', 'variables.json', 'pages.json', 'obsolete.json']

export const AXIS_KINDS = ['primitive', 'compound', 'computed', 'calendar', 'pair', 'form', 'alternate']
export const TYPES = ['text.reading', 'text.vocab', 'text.template', 'text.teaser', 'icon', 'image', 'metric', 'derived']
export const TEXT_TYPES = ['text.reading', 'text.vocab', 'text.template', 'text.teaser']
export const VAR_STATUS = ['live', 'partial', 'planned', 'dormant']
export const AXIS_STATUS = ['live', 'planned', 'obsolete']
export const NEW_AXIS_TIERS = ['to_write', 'to_home', 'part_only']
export const CARRIED_FLAGS = ['NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED']

// ---- a word the app still shows from code (B26) --------------------------------------------------------------
// A variable B26 moved from code to the station (its id starts with `code.`, or its record names the batch that made
// the station its source in `switched_from_code`, as B26 S4 did for the five (B) variables whose map source was code;
// its source is the station) keeps, under source.also, the code places the app still reads its words from. Until its screen reads the content file (its R, E or
// J batch takes those places out of source.also), its words are locked: read-only in the md twin, and held to the
// words as they were moved (`lock_base` on the record: station file and key -> a hash of the word). The lock and its
// base come off together: a record with a lock base and no code place fails the map.
const CODE_FILE = /^([\w./-]+\.(?:jsx|mjs|js))(?=[:\s,]|$)/
// the lines of a file under Elementum_App/src, or null when it is not there (read once)
const SRC_LINES = new Map()
const srcLines = (file) => {
  if (!SRC_LINES.has(file)) { let t = null; try { t = fs.readFileSync(path.join(REPO_ROOT, 'Elementum_App/src', file), 'utf8').split('\n') } catch { t = null } SRC_LINES.set(file, t) }
  return SRC_LINES.get(file)
}
export function shownFromCode(v) {
  if (!v || typeof v.id !== 'string' || !(v.id.startsWith('code.') || (typeof v.switched_from_code === 'string' && v.switched_from_code)) || !v.source || v.source.kind !== 'station' || !Array.isArray(v.source.also)) return []
  const files = []
  for (const x of v.source.also) { const m = CODE_FILE.exec(String(x).trim()); if (m && !files.includes(`Elementum_App/src/${m[1]}`)) files.push(`Elementum_App/src/${m[1]}`) }
  return files
}
export const FLAGS = [...CARRIED_FLAGS, 'NO_DOOR', 'NOT_IN_STATION']
export const FIELD_FLAGS = ['NEW_AXIS', 'SPECIAL_FAMILY', 'NOT_IN_STATION', 'COUNT_UNPROVEN']
export const OBSOLETE_STATUS = ['written_no_page', 'old_design_only', 'parked_by_ruling', 'retired_ore', 'held_empty', 'axis_obsolete', 'icon_unused', 'image_unused']
export const OBSOLETE_WHAT = ['variable', 'field', 'axis', 'icon', 'image', 'page']
export const PAGE_KINDS = ['catalogue', 'art', 'reading', 'flow', 'utility']
export const AREAS = ['firstrun', 'revelation', 'reading', 'guidance', 'codex', 'almanac', 'compat', 'profile', 'upgrade', 'app']
export const TIERS = ['free', 'seeker', 'advisor']
// The calendar classes a year reading is keyed by alone. Their need is one sign a year, counted apart from the chart classes.
export const YEAR_AXES = ['JIAZI', 'WORLD_YEAR']
const SIGNAL_KEYS = ['route', 'screen', 'reader', 'selector', 'text', 'test', 'how']
const SIGNAL_TEST_KEYS = ['hash', 'screen', 'reader', 'visible', 'absent', 'text', 'no_text', 'guide', 'no_guide', 'tab', 'no_tab']
const RANK = { free: 0, seeker: 1, advisor: 2 }

export class MapError extends Error {
  constructor(fails) {
    const n = Object.values(fails).reduce((s, l) => s + l.length, 0)
    const lines = [`The data variable map failed ${n} check${n === 1 ? '' : 's'} in ${Object.keys(fails).length} kind${Object.keys(fails).length === 1 ? '' : 's'}:`]
    for (const [kind, list] of Object.entries(fails)) {
      lines.push(`  ${kind}: ${list.length}`)
      for (const m of list.slice(0, 12)) lines.push(`    ${m}`)
      if (list.length > 12) lines.push(`    and ${list.length - 12} more`)
    }
    super(lines.join('\n'))
    this.name = 'MapError'
    this.fails = fails
  }
}

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex')

// The one display form of an axis and a count: `AXIS × n`, `(n to write)`, `, each year sign`, or `no axis`.
// Give it a variable, or a binding of a field with the map (the binding has no to_write of its own).
export function shownAs(x, map) {
  const axisId = x.axis
  if (axisId === 'NONE') return 'no axis'
  const v = x.var && map ? map.VAR[x.var] : x
  const ax = map ? map.AX[axisId] : null
  const display = ax ? ax.display : axisId
  const tw = v && v.to_write ? ` (${v.to_write} to write)` : ''
  const per = (x.per || (v && v.per)) ? ', each year sign' : ''
  return `${display} × ${x.count}${tw}${per}`
}

// `[UI Field] - [Var] - [AXIS] × [Count]` for one binding of a field.
export function displayRow(fieldName, binding, map) {
  return `${fieldName} - ${binding.var} - ${shownAs(binding, map)}`
}

export function loadMap(opts = {}) {
  const dir = opts.dir ? path.resolve(opts.dir) : SOURCE_DIR
  const strict = opts.strict !== false
  const fails = {}
  const fail = (kind, msg) => { (fails[kind] ||= []).push(msg) }

  // ---- read
  const raw = {}
  const sourceHashes = {}
  const h = crypto.createHash('sha256')
  for (const f of SOURCE_FILES) {
    const p = path.join(dir, f)
    if (!fs.existsSync(p)) throw new MapError({ 'a source file is missing': [p] })
    const buf = fs.readFileSync(p)
    sourceHashes[f] = sha(buf)
    h.update(f).update('\0').update(buf).update('\0')
    try { raw[f] = JSON.parse(buf.toString('utf8')) } catch (e) { throw new MapError({ 'a source file is not JSON': [`${f}: ${e.message}`] }) }
  }
  const hash = h.digest('hex')
  const axes = raw['axes.json'].axes || []
  const axisAliases = raw['axes.json'].aliases || {}
  const variables = raw['variables.json'].variables || []
  const keys = raw['variables.json'].keys || []
  const fixedFamilies = raw['variables.json'].fixed || { icons: [], images: [] }
  const pages = raw['pages.json'].pages || []
  const foldedPages = raw['pages.json'].folded_pages || []
  const obsolete = raw['obsolete.json'].obsolete || []

  const BAD = /(?<![\w.·])(fate|destiny|lucky|fortune|verdict)(?![\w])/i
  const prose = (where, s) => {
    if (typeof s !== 'string') return
    if (s.includes('—') || s.includes('–')) fail('prose', `${where}: a dash`)
    if (s.includes(';')) fail('prose', `${where}: a semicolon`)
    const m = BAD.exec(s)
    if (m) fail('prose', `${where}: a banned word (${m[0]})`)
  }

  // ---- axes
  const AX = {}
  for (const a of axes) {
    if (AX[a.id]) fail('id used twice', `axis ${a.id}`)
    AX[a.id] = a
  }
  for (const a of axes) {
    if (!AXIS_KINDS.includes(a.kind)) fail('axis kind', a.id)
    if (!AXIS_STATUS.includes(a.status)) fail('axis status', a.id)
    if (!Number.isInteger(a.count)) fail('axis count', a.id)
    if (typeof a.display !== 'string' || !a.display) fail('axis with no display id', a.id)
    for (const p of a.of || []) if (!AX[p]) fail('compound part not in axes.json', `${a.id} of ${p}`)
    if (!(a.basis || '').trim()) fail((a.flags || []).includes('NEW_AXIS') ? 'NEW_AXIS with no basis' : 'axis with no basis', a.id)
    if (!a.count_source) fail('axis with no count_source', a.id)
    if (a.members && a.kind !== 'form' && a.id !== 'NONE' && a.members.length !== a.count) fail('members differ from count', `${a.id}: ${a.members.length} members, count ${a.count}`)
    if (!a.members && !a.members_rule) fail('axis with no members and no members_rule', a.id)
    for (const f of a.flags || []) {
      if (!FLAGS.includes(f)) fail('unknown flag', `axis ${a.id} ${f}`)
      if (!(a.flag_note || {})[f]) fail('flag with no note', `axis ${a.id} ${f}`)
    }
    for (const k of ['name', 'basis', 'unreachable', 'note']) prose(`axis ${a.id} ${k}`, a[k])
    for (const [f, n] of Object.entries(a.flag_note || {})) prose(`axis ${a.id} flag_note ${f}`, n)
    // A compound's count is the product of its parts less the cells cut. Under the product, the axis says what is cut.
    if ((a.of || []).length >= 2 && a.of.every((p) => AX[p])) {
      const prod = a.of.reduce((s, p) => s * AX[p].count, 1)
      const cut = /(\d+) cut/.exec(a.unreachable || '')
      if (a.count > prod) fail('compound count above the product of its parts', `${a.id}: ${a.count} against ${prod}`)
      else if (a.count < prod && !(a.unreachable || '').trim()) fail('compound count under the product with no cells cut named', `${a.id}: ${a.count} against ${prod}`)
      else if (a.count < prod && cut && prod - Number(cut[1]) !== a.count) fail('compound count is not the product less the cells cut', `${a.id}: ${prod} less ${cut[1]} is not ${a.count}`)
      else if (a.count === prod && cut && Number(cut[1]) !== 0 && a.kind === 'compound') fail('compound count is the full product and cells are named as cut', `${a.id}`)
    }
    // A member written <measure>=<its name>_<band> (the three *_MEASURE_BAND axes) carries the name of its first
    // part inside it. The measure must be a member of that part, the name must be the part's member_names for it,
    // and the band must be a member of the second part. Each cell that breaks the rule is named.
    if ((a.of || []).length === 2 && a.of.every((p) => AX[p]) && Array.isArray(a.members) && a.members.some((m) => String(m).includes('='))) {
      const [first, second] = a.of.map((p) => AX[p])
      const firstMembers = (first.members || []).map(String)
      const bands = (second.members || []).map(String)
      for (const m of a.members.map(String)) {
        const mm = /^([^=]+)=(.+)_([^_]+)$/.exec(m)
        if (!mm) { fail('a member of measure=name_band is not spelled so', `${a.id}: ${m}`); continue }
        const [, key, name, band] = mm
        if (!firstMembers.includes(key)) fail('the measure of a measure=name_band member is not a member of its part', `${a.id}: ${m}, ${key} is not a member of ${first.id}`)
        else if (!first.member_names || first.member_names[key] !== name) fail('the name inside a measure=name_band member is not the name of its measure', `${a.id}: ${m}, ${first.id} names ${key} ${JSON.stringify((first.member_names || {})[key] ?? null)}`)
        if (!bands.includes(band)) fail('the band of a measure=name_band member is not a member of its part', `${a.id}: ${m}, ${band} is not a member of ${second.id}`)
      }
    }
    if (a.alias_of) fail('an alias row is in the list of axes (ruling 60)', a.id)
    for (const al of a.alias_sets || []) if ((axisAliases[al.id] || {}).axis !== a.id) fail('alias does not resolve', `alias set ${al.id} of ${a.id}`)
  }
  for (const [k, t] of Object.entries(axisAliases)) {
    if (AX[k]) fail('alias does not resolve', `axis alias ${k} is still an axis`)
    if (!AX[t.axis] || (t.per && !AX[t.per])) fail('alias does not resolve', `axis alias ${k}`)
  }

  // ---- variables
  const VAR = {}
  for (const v of variables) {
    if (VAR[v.id]) fail('id used twice', `variable ${v.id}`)
    VAR[v.id] = v
  }
  const varsByAxis = {}
  const alias = {}
  for (const v of variables) {
    const i = v.id
    if (!TYPES.includes(v.type)) fail('variable type', i)
    if (v.status === 'obsolete') fail('a variable has the status obsolete', i)
    if (!VAR_STATUS.includes(v.status)) fail('variable status', `${i}: ${v.status}`)
    const ax = AX[v.axis]
    if (!ax) { fail('axis not in axes.json', `variable ${i}: ${v.axis}`); continue }
    if (ax.status === 'obsolete') fail('variable on an obsolete axis', i)
    if (ax.kind === 'form' || ax.kind === 'alternate') fail('variable keyed by a form or an alternate', i)
    if (axisAliases[v.axis]) fail('an id that left the catalogue is still used', i)
    if (v.count !== ax.count) fail('count differs from axis count', `variable ${i}: ${v.count} against ${v.axis} ${ax.count}`)
    if (v.form_axis && !AX[v.form_axis]) fail('axis not in axes.json', `variable ${i}: form axis ${v.form_axis}`)
    if (![v.forms, v.alternates, v.units, v.written].every(Number.isInteger)) { fail('units arithmetic', `${i}: forms, alternates, units and written are whole numbers`); continue }
    const prod = v.count * v.forms * v.alternates
    if (v.type === 'derived') {
      if (v.units !== 0 || v.written !== 0) fail('units arithmetic', `${i}: a derived fact has 0 units`)
    } else if (v.units !== prod && !(v.units_reason || '').trim()) fail('units arithmetic', `${i}: ${v.units} is not ${v.count} × ${v.forms} × ${v.alternates} and it has no units_reason`)
    else if (v.units === prod && 'units_reason' in v) fail('units arithmetic', `${i}: units_reason on units that equal the product`)
    // (a variable that names members beside the axis holds their lines above the product of the axis members)
    if (v.units > prod && v.forms === 1 && v.type !== 'derived' && !v.flags.includes('COUNT_UNPROVEN') && !('members_beside_axis' in v)) fail('units arithmetic', `${i}: ${v.units} is above ${v.count} × ${v.forms} × ${v.alternates} with forms 1`)
    if (v.alternates > 1 && v.forms > 1 && !v.form_axis) fail('units arithmetic', `${i}: forms with no form axis`)
    const tw = v.to_write
    if (tw != null && (!Number.isInteger(tw) || !(tw > 0 && tw < v.count) || !v.to_write_note)) fail('to_write', `${i}: ${tw} against a count of ${v.count}, or no note that names the members left out`)
    const want = shownAs(v, { AX, VAR })
    if (v.shown_as !== want) fail('shown_as', `${i}: ${v.shown_as} against ${want}`)
    if (['computed', 'calendar', 'pair'].includes(ax.kind) && !v.flags.includes('SPECIAL_FAMILY')) fail('a variable on a computed, calendar or pair axis does not carry SPECIAL_FAMILY', i)
    if (v.per) {
      const pa = AX[v.per]
      if (!pa || pa.kind !== 'calendar') fail('per is not a calendar axis', `${i}: ${v.per}`)
      else {
        const pw = v.per_written
        if (v.per_count !== pa.count) fail('per_count differs from the calendar axis', i)
        if (v.axis === v.per) fail('per repeats the axis', i)
        if (!Number.isInteger(pw) || pw < 1 || (v.per_signs_written || []).length !== pw) fail('per_written', i)
        else if (v.written > v.units * pw) fail('units arithmetic', `${i}: written above units × per_written`)
        else if (v.units * pw > v.written + (v.written_unreachable || 0)) fail('units arithmetic', `${i}: a sign written is not whole`)
        // the next sign due (the owner's ruling on the year signs): one of the signs of the calendar axis, and not one already written
        if ('per_next_sign' in v) {
          const sign = v.per_next_sign
          if (typeof sign !== 'string' || !(pa.members || []).map(String).includes(sign)) fail('per_next_sign is not a sign of the calendar axis', `${i}: ${JSON.stringify(sign)} is not one of the ${pa.count} members of ${v.per}`)
          else if ((v.per_signs_written || []).includes(sign)) fail('per_next_sign is a sign already written', `${i}: ${sign} is in per_signs_written. Name the sign that is due after it, or take the field out`)
        }
        // the lines of the sign due next written so far (B30): a whole number, at most the units of a sign
        if ('per_next_sign_written' in v && (!('per_next_sign' in v) || !Number.isInteger(v.per_next_sign_written) || v.per_next_sign_written < 0 || v.per_next_sign_written > v.units)) fail('per_next_sign_written', `${i}: a whole number from 0 to units, on a variable that names per_next_sign`)
        ;(varsByAxis[v.per] ||= []).push(v)
      }
    } else {
      if ('member_due_next_written' in v && (!('member_due_next' in v) || !Number.isInteger(v.member_due_next_written) || v.member_due_next_written < 0 || v.member_due_next_written > v.units / v.count)) fail('member_due_next_written', `${i}: a whole number from 0 to the units of one member, on a variable that names member_due_next`)
      for (const k of ['per_count', 'per_written', 'per_signs_written', 'per_due_next', 'per_next_sign', 'per_next_sign_written']) if (k in v) fail('a per key on a variable with no per', `${i}: ${k}`)
      // The member due next of a variable keyed by a year (owner Q36, 7 December 2026: the next sign only). Its cells
      // are to write. The cells of every other member not written are not due yet.
      if ('member_due_next' in v) {
        const m = v.member_due_next
        if (!YEAR_AXES.includes(v.axis)) fail('member_due_next on a variable not keyed by a year', `${i}: ${v.axis}`)
        else if (typeof m !== 'string' || !(ax.members || []).map(String).includes(m)) fail('member_due_next is not a member of the axis', `${i}: ${JSON.stringify(m)}`)
        else if (v.units % v.count !== 0 || v.units / v.count > v.units - v.written) fail('member_due_next', `${i}: the units of one member are not whole, or more than the units missing`)
      }
      if (v.type === 'metric' || v.type === 'derived') {
        if (v.written !== 0) fail('units arithmetic', `${i}: a metric or a derived fact is never written`)
      } else {
        if (v.written > v.units) fail('units arithmetic', `${i}: written above units`)
        if ((v.status === 'live' || v.status === 'dormant') && v.written !== v.units) fail('units arithmetic', `${i}: ${v.status} and written ${v.written} of ${v.units}`)
        if (v.status === 'partial' && !(v.written >= 0 && v.written < v.units)) fail('units arithmetic', `${i}: partial with nothing missing`)
        // A planned variable may count written lines (B32): each of its empty cells has a station key, and the owner
        // writes a line there from the md twin (tools/sync-md-to-station.mjs counts it). Planned says that a ruling asks
        // for the variable and no screen draws it yet. Its status changes by hand, never by a count.
        if (v.status === 'planned' && !(v.written >= 0)) fail('units arithmetic', `${i}: planned with a written count below 0`)
      }
    }
    // The written lines no reader reaches, named one by one (written_unreachable_cells): as many as written_unreachable.
    if ('written_unreachable_cells' in v) {
      const l = v.written_unreachable_cells
      if (!Array.isArray(l) || l.length !== (v.written_unreachable || 0) || l.some((x) => typeof x !== 'string') || new Set(l).size !== l.length) fail('written_unreachable_cells', `${i}: a list of ${v.written_unreachable || 0} distinct slot names`)
    }
    ;(varsByAxis[v.axis] ||= []).push(v)
    if (!v.source || !v.source.kind) fail('no source', i)
    // Engine keys (B26 S8, checked since the round 4 check): the code places where a word of the variable is only a key
    // of the engine (a table keyed by it, a test on it) and is never printed from there. They are no copies of a display
    // word (owner Q35), so they sit apart from source.also and hold no lock. A list of `<file under src>:<line> <name>
    // (<why>)` on a record whose source is the station: the file is there, the name is on that line, and no place is
    // under both engine_keys and source.also.
    if ('engine_keys' in v) {
      const ek = v.engine_keys
      const shape = 'a list of "<file under Elementum_App/src>:<line> <name> (<why>)" on a record whose source is the station'
      if (!Array.isArray(ek) || !ek.length || !v.source || v.source.kind !== 'station') fail('engine_keys', `${i}: ${shape}`)
      else {
        const also = new Set((Array.isArray(v.source.also) ? v.source.also : []).map((x) => String(x).trim().split(/\s/)[0]))
        const seen = new Set()
        for (const x of ek) {
          const m = typeof x === 'string' ? /^([\w./-]+\.(?:jsx|mjs|js)):(\d+) (\S+) \((.*\S.*)\)$/.exec(x) : null
          if (!m) { fail('engine_keys', `${i}: ${JSON.stringify(x).slice(0, 80)} is not ${shape}`); continue }
          const place = `${m[1]}:${m[2]}`
          if (seen.has(place)) fail('engine_keys', `${i}: ${place} is listed twice`)
          seen.add(place)
          if (also.has(place)) fail('engine_keys', `${i}: ${place} is under engine_keys and under source.also`)
          const lines = srcLines(m[1])
          if (!lines) { fail('engine_keys', `${i}: no file Elementum_App/src/${m[1]}`); continue }
          const line = lines[Number(m[2]) - 1]
          const named = line !== undefined && (/^[A-Za-z_$][\w$]*$/.test(m[3]) ? new RegExp(`(^|[^\\w$])${m[3].replace(/\$/g, '\\$')}([^\\w$]|$)`).test(line) : line.includes(m[3]))
          if (!named) fail('engine_keys', `${i}: ${place} does not hold ${m[3]}`)
        }
      }
    }
    // Members beside the axis (B26 S7): lines of the variable a reader reaches that no member of its axis keys. An
    // object of word -> why, on a record whose source is the station. No word may read as a member of the axis.
    if ('members_beside_axis' in v) {
      const mb = v.members_beside_axis
      const taken = new Set([...(ax.members || []).map(String), ...Object.values(ax.aliases || {}).flat().map(String)].map((x) => x.toLowerCase()))
      if (!mb || typeof mb !== 'object' || Array.isArray(mb) || !Object.keys(mb).length || !v.source || v.source.kind !== 'station' || Object.entries(mb).some(([w, why]) => !/^[a-z][a-z0-9_]*$/.test(w) || taken.has(w) || typeof why !== 'string' || !why.trim())) fail('members_beside_axis', `${i}: an object of a word (lower case, not a member of ${v.axis}) to why, on a record whose source is the station`)
    }
    if ('switched_from_code' in v && (typeof v.switched_from_code !== 'string' || !v.switched_from_code || !v.source || v.source.kind !== 'station')) fail('switched_from_code', `${i}: the batch that made the station the source (a string), on a record whose source is the station`)
    if ('lock_base' in v) {
      const lb = v.lock_base
      if (!shownFromCode(v).length) fail('a lock base with no lock', `${i}: source.also names no code file the app reads, so the lock is off: take lock_base out of the record`)
      else if (!lb || typeof lb !== 'object' || Array.isArray(lb) || Object.values(lb).some((h) => typeof h !== 'string' || !/^[0-9a-f]{12}$/.test(h))) fail('lock_base', `${i}: an object of station file and key to a hash of 12 hex`)
    }
    if (v.type === 'metric' && !('outcomes' in v)) fail('metric with no outcomes', i)
    for (const f of v.flags) {
      if (!FLAGS.includes(f)) fail('unknown flag', `variable ${i} ${f}`)
      if (!(v.flag_note || {})[f]) fail('flag with no note', `variable ${i} ${f}`)
    }
    for (const f of CARRIED_FLAGS) if (ax.flags.includes(f) && !v.flags.includes(f)) fail('axis flag not carried', `variable ${i}: ${v.axis} has ${f}`)
    if (v.status === 'dormant') {
      if ((v.pages || []).length) fail('a dormant variable has a page', i)
      if (!v.waits_behind) fail('a dormant variable does not say what it waits behind', i)
    }
    if ((v.status === 'live' || v.status === 'partial') && !(v.pages || []).length && !v.surface) fail('a live or partial variable has no page and no surface', i)
    if (v.status === 'planned' && !(v.pages || []).length && !/no page/i.test(v.notes || '')) fail('a planned variable with no page and no note', i)
    for (const al of v.aliases || []) {
      if (VAR[al]) fail('alias does not resolve', `${al} (alias of ${i}) is also a variable`)
      if (alias[al] && alias[al] !== i) fail('alias does not resolve', `${al} names two variables: ${alias[al]} and ${i}`)
      alias[al] = i
    }
    for (const k of ['name', 'notes', 'waits_behind']) prose(`variable ${i} ${k}`, v[k])
    for (const [f, n] of Object.entries(v.flag_note || {})) prose(`variable ${i} flag_note ${f}`, n)
  }
  // Ruling 29: the tier of a new axis, worked out again from its variables.
  for (const a of axes) {
    const t = a.new_axis_tier
    // A class the owner named in REA_01 (Q8, Q26) is not new: it names the document and carries no tier.
    if ('named_in' in a && (a.named_in !== 'REA_01' || a.flags.includes('NEW_AXIS') || a.status !== 'live')) fail('named_in is REA_01, on a live axis that is not new', a.id)
    if (!a.flags.includes('NEW_AXIS')) { if (t) fail('a tier on an axis that is not new', a.id); continue }
    const vs = varsByAxis[a.id] || []
    const want = vs.some((v) => v.status === 'planned' || (v.status === 'partial' && v.ruling)) ? 'to_write' : vs.length ? 'to_home' : 'part_only'
    if (t !== want) fail('tier differs from what the variables give', `${a.id}: ${t}, the variables give ${want}`)
  }
  const ids = new Set(Object.keys(VAR))
  for (const k of keys) {
    if (ids.has(k.id)) fail('id used twice', `key ${k.id}`)
    ids.add(k.id)
  }

  // ---- obsolete
  const OBS = {}
  for (const o of obsolete) {
    if (OBS[o.id]) fail('id used twice', `obsolete ${o.id}`)
    OBS[o.id] = o
    if (VAR[o.id]) fail('id in variables and in the obsolete list', o.id)
    if (!OBSOLETE_STATUS.includes(o.status)) fail('obsolete status', o.id)
    if (!OBSOLETE_WHAT.includes(o.what)) fail('obsolete what', o.id)
    if (!o.lives_in || !o.why) fail('obsolete with no lives_in or why', o.id)
    if (o.status === 'held_empty' && (o.units || (o.flags || []).includes('NO_DOOR'))) fail('held_empty on a row that holds text', o.id)
    if (o.status === 'written_no_page' && o.units === 0 && /holds no text/.test(o.why || '')) fail('written_no_page on a row that holds no text (ruling 58)', o.id)
  }

  // ---- pages
  const PAGE = {}
  const fieldsByVar = {}
  const fieldsByAxis = {}
  const sigSeen = {}
  const GEN = /\(\d+px\)|~\d+\/\d+|^(div|span|p|h\d|svg|button|section)[.#[]/
  for (const p of pages) {
    if (PAGE[p.id]) fail('id used twice', `page ${p.id}`)
    PAGE[p.id] = p
    const fx = p.fixed || {}
    if (!p.fields.length && !['labels', 'icons', 'images', 'marks'].some((k) => (fx[k] || []).length)) fail('a page with no fields and no fixed items', p.id)
    if (!AREAS.includes(p.area)) fail('page area', `${p.id}: ${p.area}`)
    if (!PAGE_KINDS.includes(p.kind)) fail('page kind', p.id)
    const sg = p.signal
    if (!sg || typeof sg !== 'object' || Object.keys(sg).sort().join() !== [...SIGNAL_KEYS].sort().join() || !sg.how) fail('signal form', p.id)
    else if (!sg.test || typeof sg.test !== 'object' || !Object.keys(sg.test).length || !Object.keys(sg.test).every((k) => SIGNAL_TEST_KEYS.includes(k))) fail('signal form', `${p.id}: test is empty or holds an unknown key`)
    else {
      const key = JSON.stringify(Object.keys(sg.test).sort().map((k) => [k, sg.test[k]]))
      ;(sigSeen[key] ||= []).push(p.id)
    }
    if (!p.tiers.length || p.tiers.some((t) => !(t in RANK))) { fail('page tiers', p.id); continue }
    const low = [...p.tiers].sort((a, b) => RANK[a] - RANK[b])[0]
    if (p.fields.length && !p.fields.some((f) => RANK[f.from] <= RANK[low] || f.locked_for.includes(low))) fail('a page with no field at its lowest tier', `${p.id}: ${low}`)
    prose(`page ${p.id} name`, p.name)
    prose(`page ${p.id} note`, p.note)
    const names = {}
    for (const f of p.fields) names[f.field] = (names[f.field] || 0) + 1
    for (const [n, c] of Object.entries(names)) if (c > 1) fail('a field name used twice on a page', `${p.id}: ${n}`)
    for (const f of p.fields) {
      const w = `${p.id} · ${f.field}`
      if (GEN.test(f.field)) fail('a generated field name left in', w)
      if (!f.vars.length) { fail('a field with no variable', w); continue }
      if (!TYPES.includes(f.type)) fail('field type', w)
      if (!(f.from in RANK)) fail('field tier', w)
      else if (!p.tiers.includes(f.from)) fail('field tier', `${w}: from ${f.from} is not a tier of the page`)
      for (const t of f.locked_for) {
        if (!p.tiers.includes(t)) fail('field tier', `${w}: locked_for names ${t}, which the page does not list (ruling 54)`)
        // A lock sits under the tier that sees the field. The same tier in both is allowed on purpose (ruling 54), and then the field's note says why.
        else if (RANK[t] >= RANK[f.from] && !(t === f.from && (f.note || '').trim())) fail('field tier', `${w}: locked_for ${t} is not under from ${f.from}`)
      }
      if (f.type !== f.vars[0].type) fail('field type', `${w}: ${f.type} is not the type of its first binding`)
      if (typeof f.singleton !== 'boolean' || ('all_shown' in f && f.all_shown !== true)) fail('singleton or all_shown is not a boolean', w)
      const need = new Set()
      for (const e of f.vars) {
        const v = VAR[e.var]
        if (!v) { fail('a field whose var is not in variables.json', `${w}: ${e.var}`); continue }
        if (!AX[e.axis]) { fail('axis not in axes.json', `field ${w}: ${e.axis}`); continue }
        if (e.type !== v.type && !(TEXT_TYPES.includes(v.type) && TEXT_TYPES.includes(e.type))) fail('binding type', `${w}: ${e.var} is ${v.type} and the binding says ${e.type}`)
        if (e.axis !== v.axis || e.count !== v.count || (e.per || null) !== (v.per || null)) fail('a field binding differs from its variable', `${w}: ${e.var} ${e.axis} × ${e.count} against ${v.axis} × ${v.count}`)
        else if (e.count !== AX[e.axis].count) fail('count differs from axis count', `field ${w}: ${e.var}`)
        for (const x of v.flags) if (x !== 'AXIS_CHANGED' && !(e.flags || []).includes(x)) fail('binding flags', `${w}: ${e.var} does not carry ${x}`)
        // NOT_IN_STATION says the words live in code and have no station file. A binding never carries it once the
        // source of its variable is the station, whatever the field's flag_note says (round 4 check, should fix 4):
        // the page bindings and the records cannot drift apart again.
        if ((e.flags || []).includes('NOT_IN_STATION') && v.source && v.source.kind === 'station') fail('binding flags', `${w}: ${e.var} carries NOT_IN_STATION, and the source of ${e.var} is the station. Take the flag off the binding (and off the field when no other binding carries it)`)
        for (const x of e.flags || []) {
          if (!FIELD_FLAGS.includes(x)) fail('binding flags', `${w}: ${e.var} carries ${x}, which a field never does`)
          // A binding carries the flags of its variable and no other, unless the field's flag_note names the extra one and says why.
          else if (!v.flags.includes(x) && !(f.flag_note || {})[x]) fail('binding flags', `${w}: ${e.var} carries ${x}, which its variable does not, and the field's flag_note does not name it`)
        }
        if (!(v.pages || []).includes(p.id)) fail('a variable does not list a page that draws it', `${e.var}: ${p.id}`)
        for (const x of e.flags || []) need.add(x)
        prose(`field ${w} when`, e.when)
        ;(fieldsByVar[e.var] ||= []).push({ page: p.id, field: f.field, binding: e })
        fieldsByAxis[e.axis] = (fieldsByAxis[e.axis] || 0) + 1
      }
      if (f.flags.length !== need.size || f.flags.some((x) => !need.has(x))) fail('field flags are not the union of its bindings', w)
      for (const x of f.flags) if (!FLAGS.includes(x) || !(f.flag_note || {})[x]) fail('flag with no note', `field ${w} ${x}`)
      prose(`field ${w} name`, f.field)
      prose(`field ${w} note`, f.note)
    }
  }
  for (const v of variables) {
    for (const q of v.pages || []) {
      if (!PAGE[q] || !(fieldsByVar[v.id] || []).some((r) => r.page === q)) fail('a variable lists a page that does not draw it', `${v.id}: ${q}`)
    }
  }
  for (const list of Object.values(sigSeen)) if (list.length > 1) fail('two pages share one signal test', list.join(', '))
  for (const f of foldedPages) if (!PAGE[f.into]) fail('a folded page points at no page', `${f.id} into ${f.into}`)

  if (strict && Object.keys(fails).length) throw new MapError(fails)

  const map = { dir, hash, sourceHashes, axes, axisAliases, variables, keys, fixedFamilies, pages, foldedPages, obsolete, AX, VAR, PAGE, OBS, varsByAxis, fieldsByVar, fieldsByAxis, fails }
  map.totals = totalsOf(map)
  return map
}

const countBy = (list, fn) => {
  const out = {}
  for (const x of list) { const k = fn(x); out[k] = (out[k] || 0) + 1 }
  return out
}

// The totals every output prints. Units of chart classes are what must exist once.
// A line written again for each year sign, and a variable keyed by the calendar alone, is the need of one year, counted apart.
// Dormant variables are written and cannot show: nobody writes for them.
// The units of the year sign due next: for a variable written again for each year sign that names the sign
// (per_next_sign), the need of one sign, which is its units. Nothing for any other variable.
export const dueOfSign = (v) => (v.per && v.per_next_sign ? v.units : 0)
// The units of the sign due next that are still to write: the sign, less the lines of it written so far
// (per_next_sign_written, counted by tools/sync-md-to-station.mjs when the owner writes one in an md twin, B30).
export const dueLeftOf = (v) => Math.max(0, dueOfSign(v) - (v.per_next_sign_written || 0))
// A variable keyed by a year (JIAZI, WORLD_YEAR) that names its member due next (member_due_next, owner Q36): the
// cells of that member are to write, the units of one member. The other units missing are not due yet.
// A line of the member due next written already (member_due_next_written, counted by tools/sync-md-to-station.mjs, B30)
// is in written and comes off the cells of that member, not off the members not due.
export const notDueOf = (v) => (!v.per && v.member_due_next && v.type !== 'metric' && v.type !== 'derived' ? Math.max(0, v.units - v.written - (v.units / v.count - (v.member_due_next_written || 0))) : 0)
// What the map counts as to write for a variable: the sign due next for a line written again for each year sign,
// else the units missing less those not due yet. Nothing for a metric or a derived fact.
export const toWriteOf = (v) => (v.type === 'metric' || v.type === 'derived' ? 0 : v.per ? dueLeftOf(v) : Math.max(0, v.units - v.written) - notDueOf(v))
// The signs due next, said one sign at a time: "戊申 (92 units on 6 variables) and the lived form of 丙午 (92 units on
// 6 variables)". A sign whose variables are all lived forms is said as a lived form.
export function signsDueWords(vars) {
  const due = vars.filter((v) => dueOfSign(v) > 0)
  const signs = [...new Set(due.map((v) => v.per_next_sign))]
  const nf = (n) => Number(n).toLocaleString('en-US')
  const one = (sign) => {
    const of = due.filter((v) => v.per_next_sign === sign)
    const units = of.reduce((n, v) => n + dueLeftOf(v), 0)
    const lived = of.every((v) => v.id.includes('lived.'))
    return `${lived ? 'the lived form of ' : ''}${sign} (${nf(units)} units on ${nf(of.length)} variable${of.length === 1 ? '' : 's'})`
  }
  const parts = signs.map(one)
  return parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`
}

export function totalsOf(map) {
  const { axes, variables, pages, obsolete, keys } = map
  const fields = pages.flatMap((p) => p.fields)
  const byType = TYPES.map((t) => {
    const vs = variables.filter((v) => v.type === t)
    const written = t !== 'metric' && t !== 'derived'
    const chart = vs.filter((v) => !v.per && !YEAR_AXES.includes(v.axis) && v.status !== 'dormant')
    const dormant = vs.filter((v) => v.status === 'dormant')
    const per = vs.filter((v) => v.per)
    const cal = vs.filter((v) => !v.per && YEAR_AXES.includes(v.axis))
    const sum = (l, fn) => l.reduce((s, v) => s + fn(v), 0)
    return {
      type: t,
      variables: vs.length,
      live: vs.filter((v) => v.status === 'live').length,
      partial: vs.filter((v) => v.status === 'partial').length,
      planned: vs.filter((v) => v.status === 'planned').length,
      dormant: dormant.length,
      units: sum(chart, (v) => v.units),
      written: sum(chart, (v) => v.written),
      missing: written ? sum(chart, (v) => v.units - v.written) : 0,
      // units_to_exist = written + missing. A metric or a derived fact is never written: its cells are never_written.
      units_to_exist: written ? sum(chart, (v) => v.units) : 0,
      never_written: written ? 0 : sum(chart, (v) => v.units),
      dormant_units: sum(dormant, (v) => v.units),
      year_need: sum(per, (v) => v.units) + (written ? sum(cal, (v) => v.forms * v.alternates) : 0),
      year_written: sum([...per, ...cal], (v) => v.written),
      sign_due: sum(per, dueLeftOf),
    }
  })
  const all = { type: 'all' }
  for (const k of Object.keys(byType[0])) if (k !== 'type') all[k] = byType.reduce((s, r) => s + r[k], 0)
  const flagCount = (rows) => {
    const out = {}
    for (const r of rows) for (const f of r.flags || []) out[f] = (out[f] || 0) + 1
    return out
  }
  return {
    flags: flagTotalsOf(map),
    axes: axes.length,
    axes_by_kind: countBy(axes, (a) => a.kind),
    axes_by_status: countBy(axes, (a) => a.status),
    new_axes: axes.filter((a) => a.flags.includes('NEW_AXIS')).length,
    new_axes_by_tier: countBy(axes.filter((a) => a.new_axis_tier), (a) => a.new_axis_tier),
    variables: variables.length,
    keys: keys.length,
    variables_by_type: countBy(variables, (v) => v.type),
    variables_by_status: countBy(variables, (v) => v.status),
    units_by_type: [...byType, all],
    per_variables: variables.filter((v) => v.per).length,
    pages: pages.length,
    pages_by_area: countBy(pages, (p) => p.area),
    pages_by_kind: countBy(pages, (p) => p.kind),
    pages_from_code: pages.filter((p) => p.from_code).length,
    fields: fields.length,
    bindings: fields.reduce((s, f) => s + f.vars.length, 0),
    fields_by_type: countBy(fields, (f) => f.type),
    singleton_fields: fields.filter((f) => f.singleton).length,
    all_shown_fields: fields.filter((f) => f.all_shown).length,
    flags_on_axes: flagCount(axes),
    flags_on_variables: flagCount(variables),
    flags_on_fields: flagCount(fields),
    obsolete: obsolete.length,
    obsolete_by_status: countBy(obsolete, (o) => o.status),
    no_door: obsolete.filter((o) => (o.flags || []).includes('NO_DOOR')).length,
  }
}

// The flag totals, in one unit each. Every output prints these numbers and no other count of a flag
// (the document, the workbook and the dev bar's slim copy under totals.flags).
//   A FIELD is counted once, however many of its bindings carry the flag.
//   Axes and variables are counted as axes and variables. NO_DOOR sits on rows of the obsolete list.
// `bindings` is given beside `fields` because the workbook lists one row a binding: its head says how many fields those rows are.
// `words` is the line to print: "67 axes, 173 variables, 218 fields".
export const FLAG_UNIT_RULE = 'A field is counted once, however many of its bindings carry the flag. Axes and variables are counted as axes and variables.'
export function flagTotalsOf(map) {
  const { axes, variables, pages, obsolete } = map
  const fields = pages.flatMap((p) => p.fields)
  const num = (n) => Number(n).toLocaleString('en-US')
  const word = (n, one, many) => `${num(n)} ${n === 1 ? one : many}`
  const out = { unit: FLAG_UNIT_RULE }
  for (const f of FLAGS) {
    if (f === 'NO_DOOR') {
      const rows = obsolete.filter((o) => (o.flags || []).includes(f)).length
      out[f] = { rows, words: word(rows, 'obsolete row', 'obsolete rows') }
      continue
    }
    const row = {}
    const parts = []
    if (f !== 'NOT_IN_STATION') {
      row.axes = axes.filter((a) => (a.flags || []).includes(f)).length
      parts.push(word(row.axes, 'axis', 'axes'))
    }
    row.variables = variables.filter((v) => (v.flags || []).includes(f)).length
    parts.push(word(row.variables, 'variable', 'variables'))
    // A field never carries AXIS_CHANGED: the flag is about the older documents, not about a page.
    if (FIELD_FLAGS.includes(f)) {
      row.fields = fields.filter((x) => (x.flags || []).includes(f)).length
      row.bindings = fields.reduce((n, x) => n + x.vars.filter((e) => (e.flags || []).includes(f)).length, 0)
      parts.push(word(row.fields, 'field', 'fields'))
    }
    if (f === 'NEW_AXIS') row.tiers = Object.fromEntries(NEW_AXIS_TIERS.map((t) => [t, axes.filter((a) => a.new_axis_tier === t).length]))
    row.words = parts.join(', ')
    out[f] = row
  }
  return out
}

// Run alone: node tools/datamap/load.mjs   prints the totals, exit 1 when a rule fails.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const dirArg = process.argv.indexOf('--source')
    const map = loadMap(dirArg > 0 ? { dir: process.argv[dirArg + 1] } : {})
    const t = map.totals
    const line = (o) => Object.entries(o).map(([k, n]) => `${k} ${n}`).join(', ')
    console.log(`source ${path.relative(REPO_ROOT, map.dir)} · hash ${map.hash.slice(0, 12)}`)
    console.log(`axes ${t.axes} (${line(t.axes_by_kind)}). New ${t.new_axes}: ${line(t.new_axes_by_tier)}`)
    console.log(`variables ${t.variables} and ${t.keys} keys (${line(t.variables_by_status)})`)
    console.log(`pages ${t.pages}, fields ${t.fields}, bindings ${t.bindings}`)
    console.log(`obsolete ${t.obsolete} (${line(t.obsolete_by_status)})`)
    console.log('PASS: the map holds its rules')
  } catch (e) {
    if (e instanceof MapError) { console.error(e.message); process.exit(1) }
    throw e
  }
}
