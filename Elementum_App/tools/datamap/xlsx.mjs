// ===================================================================
// ELEMENTUM · the data variable map · the workbook writer
// ===================================================================
// Writes Reading/Database/REA_03_generation_schema.xlsx from the source of the
// map (Reading/Database/datamap/). The workbook is the sortable twin of REA_03.
// Never hand-edit it: run node tools/build-data-var-map.mjs.
//
// Sheets: Flags, Pages, Variables, Axes, Axis members, By axis, Obsolete, Keys,
// Totals, and the hidden sheet _meta, which carries the hash the tool checks.
// Every list sheet: Arial 10, a frozen header row, filters on, widths set.
// The first column of Pages is the display form [UI Field] - [Var] - [AXIS] × [Count].
//
// A workbook cannot be compared byte for byte, so the hash in _meta is taken
// over the source hash and over every cell this writer would lay down. The tool's
// --check reads it back and fails when it is not the hash of today's source.
// ===================================================================

import crypto from 'node:crypto'
import ExcelJS from 'exceljs'
import { TYPES, AREAS, OBSOLETE_STATUS, NEW_AXIS_TIERS, FLAGS, FLAG_UNIT_RULE, shownAs, displayRow, dueOfSign } from './load.mjs'
import { waitsLine } from './docs.mjs'

export const XLSX_PATH = 'Reading/Database/REA_03_generation_schema.xlsx'
// Raise this when the look of the workbook changes and no cell does, so --check asks for a rebuild.
const LAYOUT = 2

const FONT = { name: 'Arial', size: 10 }
const HEAD_FONT = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFF4EFE6' } }
const HEAD_FILL = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF584A3E' } }
const BAND_FILL = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEDE6DA' } }
const STATUS_COLOUR = { live: 'FF2F6F4F', partial: 'FF8A6D3B', planned: 'FF9B2C2C', dormant: 'FF7A5C99', obsolete: 'FF7A7A7A' }
const FLAG_COLOUR = 'FF9B2C2C'
const TIER_NAME = { free: 'Free', seeker: 'Seeker', advisor: 'Advisor' }
const TIER_WORD = { to_write: '1 to write', to_home: '2 to home', part_only: '3 part only' }
const AREA_NAME = { firstrun: 'First run', revelation: 'The revelation', reading: 'Reading', guidance: 'Guidance', codex: 'Codex', almanac: 'Almanac', compat: 'Compatibility', profile: 'Profile', upgrade: 'Upgrade', app: 'App shell' }
const uniq = (l) => [...new Set(l)]
const yes = (b) => (b ? 'yes' : '')
const cut = (x) => { const t = String(x ?? ''); return t.length > 32000 ? t.slice(0, 32000) + ' (cut)' : t }

// ---- the cells of every sheet, as plain data: { name, cols: [{ h, w, wrap }], rows, statusCol, flagCol, bands }
export function sheets(map) {
  const { axes, variables, keys, fixedFamilies, pages, obsolete, AX, VAR, varsByAxis, fieldsByVar, fieldsByAxis, totals: t } = map
  const display = (id) => (AX[id] ? AX[id].display : id || '')
  const list = []

  // ---------------- Flags
  {
    const rows = []
    const push = (flag, tier, on, shown, axis, count, page, field, variable, why, extra) => rows.push([flag, tier, on, shown, axis, count, page, field, variable, cut(why), extra || ''])
    const waits = (v) => (v.status === 'planned' || v.status === 'partial' ? `${waitsLine(v)}${v.ruling ? ' (' + v.ruling + ')' : ''}` : '')
    const newAxes = axes.filter((a) => a.flags.includes('NEW_AXIS'))
    // Under a new axis come the variables keyed by it, and the variables written again for each of its members (a year
    // sign). So a variable of a new class written each year sign is listed twice, and a variable of an older class written
    // each year sign is listed under the year sign without carrying the flag. Each such row says so, and the total row
    // of the flag counts them (`extra`), so the rows add up to the totals.
    const extra = { variable: { again: 0, unflagged: 0 }, field: { again: 0, unflagged: 0 } }
    const seenVar = new Set()
    const seenBinding = new Set()
    const sayExtra = (on, v, a, flagged, again) => {
      const what = on === 'field' ? 'binding' : 'variable'
      const why = `The line is written again each ${a.display}, and the variable is keyed by ${display(v.axis)}.`
      if (!flagged) { extra[on].unflagged++; return `${why} ${display(v.axis)} is not a new axis, so this ${what} does not carry the flag and is not in the totals.` }
      if (again) { extra[on].again++; return `${why} This ${what} is listed under ${display(v.axis)} too, and the totals count it once.` }
      return ''
    }
    for (const tier of NEW_AXIS_TIERS) {
      for (const a of newAxes.filter((x) => x.new_axis_tier === tier)) {
        const vs = varsByAxis[a.id] || []
        const missing = vs.filter((v) => v.status === 'planned' || v.status === 'partial')
        push('NEW_AXIS', TIER_WORD[tier], 'axis', `${a.display} × ${a.count}`, a.display, a.count, '', '', '', a.flag_note.NEW_AXIS, missing.length ? `${missing.length} of ${vs.length} variables wait for content` : `${vs.length} variables`)
        for (const v of vs) {
          const said = v.axis === a.id ? '' : sayExtra('variable', v, a, v.flags.includes('NEW_AXIS'), seenVar.has(v))
          seenVar.add(v)
          push('NEW_AXIS', TIER_WORD[tier], 'variable', `${v.id} - ${shownAs(v, map)}`, a.display, a.count, '', '', v.id, [said, v.flag_note.NEW_AXIS].filter(Boolean).join(' '), waits(v))
        }
        for (const v of vs) {
          for (const r of fieldsByVar[v.id] || []) {
            const said = v.axis === a.id ? '' : sayExtra('field', v, a, (r.binding.flags || []).includes('NEW_AXIS'), seenBinding.has(r.binding))
            seenBinding.add(r.binding)
            push('NEW_AXIS', TIER_WORD[tier], 'field', displayRow(r.field, r.binding, map), a.display, a.count, r.page, r.field, v.id, said, waits(v))
          }
        }
      }
    }
    for (const flag of ['SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED']) {
      for (const a of axes.filter((x) => x.flags.includes(flag))) push(flag, '', 'axis', `${a.display} × ${a.count}`, a.display, a.count, '', '', '', a.flag_note[flag], a.status === 'obsolete' ? 'obsolete axis' : '')
      for (const v of variables.filter((x) => x.flags.includes(flag))) push(flag, '', 'variable', `${v.id} - ${shownAs(v, map)}`, display(v.axis), v.count, '', '', v.id, v.flag_note[flag], waits(v))
      for (const p of pages) for (const f of p.fields) for (const e of f.vars) if ((e.flags || []).includes(flag)) push(flag, '', 'field', displayRow(f.field, e, map), display(e.axis), e.count, p.id, f.field, e.var, (f.flag_note || {})[flag] || '', '')
    }
    for (const v of variables.filter((x) => x.flags.includes('NOT_IN_STATION'))) push('NOT_IN_STATION', '', 'variable', `${v.id} - ${shownAs(v, map)}`, display(v.axis), v.count, '', '', v.id, v.flag_note.NOT_IN_STATION, `${v.units} units in ${v.source.path || 'code'}`)
    for (const p of pages) for (const f of p.fields) for (const e of f.vars) if ((e.flags || []).includes('NOT_IN_STATION')) push('NOT_IN_STATION', '', 'field', displayRow(f.field, e, map), display(e.axis), e.count, p.id, f.field, e.var, (f.flag_note || {}).NOT_IN_STATION || '', '')
    for (const o of obsolete.filter((x) => (x.flags || []).includes('NO_DOOR'))) push('NO_DOOR', '', 'obsolete row', o.id, display(o.axis), o.count ?? '', '', '', o.id, o.why, `${o.units ?? ''} units, ${o.status}, lives in ${o.lives_in}`)
    // The head of the list: one row a flag with its totals, each in its unit, the same numbers as REA_03 M2 and the dev bar.
    // A field row is one binding, and a line written again each year sign is listed under its class and under the year sign,
    // so a flag has more rows than fields and variables: its total row says how many fields and variables the rows are.
    const rowsOf = (f, on) => rows.filter((r) => r[0] === f && r[2] === on).length
    const fieldRows = Object.fromEntries(FLAGS.map((f) => [f, rowsOf(f, 'field')]))
    const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`
    // How the rows of a flag add up to its totals: the rows that carry the flag, the rows listed a second time, and the
    // rows listed without the flag (only under NEW_AXIS, see `extra` above).
    const restOf = (f, on, total, unit) => {
      const e = f === 'NEW_AXIS' ? extra[on] : { again: 0, unflagged: 0 }
      const parts = []
      if (e.again) parts.push(`${plural(e.again, 'row lists', 'rows list')} a ${unit} a second time`)
      if (e.unflagged) parts.push(`${e.unflagged === 1 ? `1 row is a ${unit}` : `${e.unflagged} rows are ${unit}s`} without the flag`)
      const flagged = rowsOf(f, on) - e.again - e.unflagged
      return { flagged, ok: flagged === total, more: parts.length ? `The other ${e.again + e.unflagged}: ${parts.join(', and ')}, each marked in the column "Why it is flagged". A line written again each year sign is listed under its class and under the year sign.` : '' }
    }
    const head = FLAGS.map((f) => {
      const x = t.flags[f]
      const said = []
      if (x.fields != null) {
        const b = restOf(f, 'field', x.bindings, 'binding')
        const lead = b.more ? `Of the ${fieldRows[f]} field rows below, ${b.flagged} are the ${b.flagged === 1 ? 'binding' : 'bindings'} that carry the flag` : `The ${fieldRows[f]} field rows below are the ${plural(b.flagged, 'binding', 'bindings')} that carry the flag`
        said.push(`${lead}, on ${plural(x.fields, 'field', 'fields')}${b.ok ? '' : ` (the totals count ${x.bindings} bindings)`}.${b.more ? ` ${b.more}` : ''}`)
      }
      if (x.variables != null && rowsOf(f, 'variable') !== x.variables) {
        const v = restOf(f, 'variable', x.variables, 'variable')
        said.push(`Of the ${rowsOf(f, 'variable')} variable rows, ${v.flagged} are the ${v.flagged === 1 ? 'variable' : 'variables'} that carry the flag${v.ok ? '' : ` (the totals count ${x.variables})`}.${v.more ? ` ${v.more}` : ''}`)
      }
      return [f, '', 'total', x.words, '', '', '', '', '', FLAG_UNIT_RULE, said.join(' ')]
    })
    rows.unshift(...head)
    list.push({
      name: 'Flags',
      cols: [{ h: 'Flag', w: 18 }, { h: 'New axis tier', w: 14 }, { h: 'Sits on', w: 12 }, { h: `[UI Field] - [Var] - [AXIS] × [Count]. A field row is one binding: ${FLAGS.filter((f) => t.flags[f].fields != null).map((f) => { const b = restOf(f, 'field', t.flags[f].bindings, 'binding'); return fieldRows[f] === b.flagged ? `${f} ${fieldRows[f]} rows are ${t.flags[f].bindings} bindings on ${t.flags[f].fields} fields` : `${f} ${fieldRows[f]} rows, of which ${b.flagged} are the bindings that carry the flag, on ${t.flags[f].fields} fields (the total row says what the other ${fieldRows[f] - b.flagged} are)` }).join(', ')}`, w: 70, wrap: true }, { h: 'Axis', w: 30 }, { h: 'Count', w: 8 }, { h: 'Page', w: 30 }, { h: 'UI field', w: 36, wrap: true }, { h: 'Variable', w: 38 }, { h: 'Why it is flagged', w: 80, wrap: true }, { h: 'What waits', w: 40, wrap: true }],
      rows,
      flagCol: 1,
    })
  }

  // ---------------- Pages
  {
    const rows = []
    for (const p of pages) {
      for (const f of p.fields) {
        for (const e of f.vars) {
          const v = VAR[e.var]
          rows.push([displayRow(f.field, e, map), AREA_NAME[p.area], p.id, p.name, p.kind, f.field, e.var, v.name, e.type, display(e.axis), e.axis === 'NONE' ? '' : e.count, v.to_write ?? '', yes(e.per), TIER_NAME[f.from], f.locked_for.map((x) => TIER_NAME[x]).join(', '), yes(f.singleton), yes(f.all_shown), (e.flags || []).join(', '), e.when || '', v.type === 'derived' ? '' : v.units, v.type === 'metric' || v.type === 'derived' ? '' : v.written, v.status, cut(f.note), f.sel || ''])
        }
      }
    }
    list.push({
      name: 'Pages',
      cols: [{ h: `[UI Field] - [Var] - [AXIS] × [Count]. One row a binding: ${t.bindings} rows are ${t.fields} fields`, w: 80, wrap: true }, { h: 'Area', w: 14 }, { h: 'Page', w: 30 }, { h: 'Page name', w: 40, wrap: true }, { h: 'Page kind', w: 11 }, { h: 'UI field', w: 36, wrap: true }, { h: 'Variable', w: 38 }, { h: 'Variable name', w: 40, wrap: true }, { h: 'Type', w: 14 }, { h: 'Axis', w: 28 }, { h: 'Count', w: 8 }, { h: 'To write', w: 9 }, { h: 'Each year sign', w: 10 }, { h: 'From tier', w: 10 }, { h: 'Locked for', w: 14 }, { h: 'Singleton', w: 10 }, { h: 'All shown', w: 10 }, { h: 'Flags', w: 30, wrap: true }, { h: 'When (a field that picks between variables)', w: 44, wrap: true }, { h: 'Units', w: 8 }, { h: 'Written', w: 8 }, { h: 'Status', w: 10 }, { h: 'Field note', w: 70, wrap: true }, { h: 'Selector', w: 40 }],
      rows,
      statusCol: 22,
      flagCol: 18,
    })
  }

  // ---------------- Variables
  {
    const outcomes = (v) => {
      const one = (x) => (x.axis ? `${display(x.axis)} × ${x.count}${x.of ? ` (${x.of})` : ''}` : `${x.range || x.of || ''}${x.count ? ` (${x.count} values)` : ''}`)
      return !v.outcomes ? '' : Array.isArray(v.outcomes) ? v.outcomes.map(one).join('. ') : one(v.outcomes)
    }
    const rows = variables.map((v) => {
      const written = v.type !== 'metric' && v.type !== 'derived'
      const pg = uniq((fieldsByVar[v.id] || []).map((r) => r.page))
      return [v.id, v.name, v.type, display(v.axis), v.axis === 'NONE' ? '' : v.count, shownAs(v, map), v.forms, v.form_axis ? display(v.form_axis) : '', v.alternates, v.units, written ? v.written : '', written && !v.per ? v.units - v.written : '', v.to_write ?? '', yes(v.per), (v.per_signs_written || []).join(', '), v.per_next_sign || '', dueOfSign(v) || '', v.status, v.source.kind, v.source.path || '', cut(Array.isArray(v.source.key) ? v.source.key.join(', ') : v.source.key || ''), (v.source.also || []).join('. '), pg.length, pg.join(', '), v.flags.join(', '), outcomes(v), v.waits_behind || '', v.surface || '', v.ruling || '', cut(v.to_write_note || ''), cut(v.notes || '')]
    })
    list.push({
      name: 'Variables',
      cols: [{ h: 'Variable', w: 40 }, { h: 'Name', w: 44, wrap: true }, { h: 'Type', w: 14 }, { h: 'Axis', w: 28 }, { h: 'Count', w: 8 }, { h: '[AXIS] × [Count]', w: 44, wrap: true }, { h: 'Forms', w: 7 }, { h: 'Form axis', w: 14 }, { h: 'Alternates', w: 10 }, { h: 'Units', w: 8 }, { h: 'Written', w: 8 }, { h: 'Missing', w: 8 }, { h: 'To write', w: 9 }, { h: 'Each year sign', w: 10 }, { h: 'Year signs written', w: 14 }, { h: 'Year sign due next', w: 12 }, { h: 'To write for the sign due', w: 12 }, { h: 'Status', w: 10 }, { h: 'Source kind', w: 11 }, { h: 'Source path', w: 44, wrap: true }, { h: 'Source key', w: 44, wrap: true }, { h: 'Other homes of the same words', w: 50, wrap: true }, { h: 'Pages', w: 7 }, { h: 'Page ids', w: 50, wrap: true }, { h: 'Flags', w: 30, wrap: true }, { h: 'What a metric can show', w: 40, wrap: true }, { h: 'Dormant: waits behind', w: 40, wrap: true }, { h: 'Surface', w: 9 }, { h: 'Ruling', w: 10 }, { h: 'Members left out (to write)', w: 44, wrap: true }, { h: 'Notes', w: 80, wrap: true }],
      rows,
      statusCol: 18,
      flagCol: 25,
    })
  }

  // ---------------- Axes
  {
    const rows = axes.map((a) => [a.id, a.display, a.name, a.kind, a.count, (a.of || []).map(display).join(' × '), a.unreachable || '', a.basis, cut(a.count_source), a.station_folder || '', a.status, a.flags.join(', '), a.new_axis_tier ? TIER_WORD[a.new_axis_tier] : '', (varsByAxis[a.id] || []).length, fieldsByAxis[a.id] || 0, cut(Object.entries(a.flag_note || {}).map(([k, n]) => `${k}: ${n}`).join(' ')), a.note || ''])
    list.push({
      name: 'Axes',
      cols: [{ h: 'Axis id', w: 30 }, { h: 'Display', w: 30 }, { h: 'Name', w: 40, wrap: true }, { h: 'Kind', w: 11 }, { h: 'Count', w: 8 }, { h: 'Made of', w: 34, wrap: true }, { h: 'Cells cut', w: 34, wrap: true }, { h: 'Basis', w: 70, wrap: true }, { h: 'Proof of the count', w: 70, wrap: true }, { h: 'Station folder', w: 18 }, { h: 'Status', w: 10 }, { h: 'Flags', w: 28, wrap: true }, { h: 'New axis tier', w: 14 }, { h: 'Variables', w: 9 }, { h: 'Bindings', w: 9 }, { h: 'Why it is flagged', w: 80, wrap: true }, { h: 'Note', w: 60, wrap: true }],
      rows,
      statusCol: 11,
      flagCol: 12,
    })
  }

  // ---------------- Axis members
  {
    const rows = []
    for (const a of axes) {
      if (a.members && a.members.length) {
        a.members.forEach((m, i) => rows.push([a.display, a.count, i + 1, m, (a.member_names || {})[m] || '', ((a.aliases || {})[m] || []).join(', '), 'member']))
      } else {
        rows.push([a.display, a.count, '', a.members_rule || '', '', '', 'rule'])
        ;(a.members_sample || []).forEach((m) => rows.push([a.display, a.count, '', m, '', '', 'sample']))
      }
      for (const set of a.alias_sets || []) (set.members || []).forEach((m, i) => rows.push([a.display, a.count, i + 1, m, set.name || '', '', `alias set ${set.id}`]))
    }
    list.push({ name: 'Axis members', cols: [{ h: 'Axis', w: 30 }, { h: 'Count', w: 8 }, { h: 'No.', w: 6 }, { h: 'Member, or the rule', w: 60, wrap: true }, { h: 'Name', w: 40, wrap: true }, { h: 'Also keyed as', w: 44, wrap: true }, { h: 'Row is', w: 16 }], rows })
  }

  // ---------------- By axis
  {
    const rows = []
    for (const a of axes) {
      const vs = varsByAxis[a.id] || []
      const own = vs.filter((v) => v.axis === a.id)
      const per = vs.filter((v) => v.per === a.id)
      const cell = (type) => own.filter((v) => v.type === type).map((v) => v.id + (v.status === 'live' ? '' : ` (${v.status})`)).join('\n')
      const text = own.filter((v) => v.type !== 'metric' && v.type !== 'derived' && v.status !== 'dormant')
      rows.push([a.display, a.count, a.kind, a.status, a.flags.join(', '), a.new_axis_tier ? TIER_WORD[a.new_axis_tier] : '', own.length, ...TYPES.map(cell), per.map((v) => v.id).join('\n'), text.reduce((n, v) => n + v.units, 0), text.reduce((n, v) => n + v.written, 0), text.filter((v) => !v.per).reduce((n, v) => n + v.units - v.written, 0)])
    }
    list.push({
      name: 'By axis',
      cols: [{ h: 'Axis', w: 30 }, { h: 'Count', w: 8 }, { h: 'Kind', w: 11 }, { h: 'Status', w: 10 }, { h: 'Flags', w: 26, wrap: true }, { h: 'New axis tier', w: 14 }, { h: 'Variables', w: 9 }, ...TYPES.map((x) => ({ h: x, w: 40, wrap: true })), { h: 'Written again each year sign', w: 34, wrap: true }, { h: 'Units to exist', w: 10 }, { h: 'Units written', w: 10 }, { h: 'Units missing', w: 10 }],
      rows,
      statusCol: 4,
      flagCol: 5,
    })
  }

  // ---------------- Obsolete
  {
    const order = Object.fromEntries(OBSOLETE_STATUS.map((k, i) => [k, i]))
    const rows = [...obsolete].sort((a, b) => order[a.status] - order[b.status]).map((o) => [o.id, o.status, o.what, o.type || '', display(o.axis), o.count ?? '', o.units ?? '', o.words ?? '', cut(o.lives_in), cut(Array.isArray(o.file_names) ? o.file_names.join(', ') : o.file_names || ''), o.retired || '', cut(o.why), o.replaced_by || '', (o.flags || []).join(', '), o.for_the_owner || ''])
    list.push({ name: 'Obsolete', cols: [{ h: 'Id', w: 46 }, { h: 'Status', w: 18 }, { h: 'What', w: 10 }, { h: 'Type', w: 14 }, { h: 'Axis', w: 26 }, { h: 'Count', w: 8 }, { h: 'Units', w: 8 }, { h: 'Words', w: 8 }, { h: 'Lives in', w: 56, wrap: true }, { h: 'Station files that hold it', w: 44, wrap: true }, { h: 'Retired', w: 12 }, { h: 'Why', w: 80, wrap: true }, { h: 'Replaced by', w: 40, wrap: true }, { h: 'Flags', w: 12 }, { h: 'For the owner', w: 40, wrap: true }], rows, flagCol: 14 })
  }

  // ---------------- Keys
  {
    const rows = [
      ...keys.map((k) => ['key', k.id, k.station_path, display(k.axis), k.files, k.steers, k.why || '']),
      ...(fixedFamilies.icons || []).map((f) => ['fixed icon family', f.name, f.family, '', (f.ids || []).length, (f.ids || []).join(', '), f.note || '']),
      ...(fixedFamilies.images || []).map((f) => ['fixed picture family', f.family, f.path, '', f.files || 0, '', f.note || '']),
    ]
    list.push({ name: 'Keys', cols: [{ h: 'Row is', w: 20 }, { h: 'Id or family', w: 40 }, { h: 'Where', w: 50, wrap: true }, { h: 'Axis', w: 18 }, { h: 'Files or items', w: 12 }, { h: 'What it steers, or the items', w: 60, wrap: true }, { h: 'Note', w: 60, wrap: true }], rows })
  }

  // ---------------- Totals
  {
    const rows = []
    const add = (group, item, value, note) => rows.push([group, item, value, note || ''])
    add('Source', 'hash of the four source files', map.hash, 'Reading/Database/datamap/')
    add('Axes', 'all', t.axes)
    for (const [k, n] of Object.entries(t.axes_by_kind)) add('Axes by kind', k, n)
    for (const [k, n] of Object.entries(t.axes_by_status)) add('Axes by status', k, n)
    add('New axes', 'all', t.new_axes)
    for (const k of NEW_AXIS_TIERS) add('New axes by tier', TIER_WORD[k], t.new_axes_by_tier[k] || 0)
    add('Variables', 'all', t.variables, `and ${t.keys} keys that hold no content`)
    for (const k of ['live', 'partial', 'planned', 'dormant']) add('Variables by status', k, t.variables_by_status[k] || 0)
    for (const r of t.units_by_type) {
      const g = `Units: ${r.type}`
      add(g, 'variables', r.variables)
      add(g, 'units on chart classes', r.units_to_exist, 'what must exist once: written and missing')
      add(g, 'written', r.written)
      add(g, 'missing', r.missing, 'planned and partial')
      add(g, 'never written', r.never_written, 'the cells of a metric: a mark the engine works out')
      add(g, 'dormant units', r.dormant_units, 'written, cannot show today')
      add(g, 'need of one year', r.year_need, 'written again each year sign, or keyed by the calendar alone')
      add(g, 'written over the years written', r.year_written)
      add(g, 'of the sign due next', r.sign_due, 'the units of the year sign the map names as due next: an empty slot each in the placeholder templates')
    }
    for (const v of variables.filter((x) => x.status === 'planned')) add('Planned and not written', v.id, v.units - v.written, `${v.ruling || ''} · ${shownAs(v, map)}`)
    for (const v of variables.filter((x) => x.status === 'partial')) add('Partial', v.id, v.written, `${waitsLine(v)} · ${shownAs(v, map)}`)
    for (const v of variables.filter((x) => x.per)) add('Written again each year sign', v.id, v.units, `units a sign · written ${v.written} over ${(v.per_signs_written || []).join(', ')}${v.per_next_sign ? ` · due next ${v.per_next_sign}, ${dueOfSign(v)} to write` : ''}`)
    add('Pages', 'all', t.pages, `${t.pages_from_code} read from code and not walked`)
    for (const a of AREAS) if (t.pages_by_area[a]) add('Pages by area', AREA_NAME[a], t.pages_by_area[a], `${pages.filter((p) => p.area === a).reduce((n, p) => n + p.fields.length, 0)} fields`)
    for (const [k, n] of Object.entries(t.pages_by_kind)) add('Pages by kind', k, n)
    add('Fields', 'all', t.fields, `${t.bindings} bindings to variables`)
    for (const k of TYPES) add('Fields by type', k, t.fields_by_type[k] || 0)
    add('Fields', 'singleton', t.singleton_fields)
    add('Fields', 'shown whole to every reader', t.all_shown_fields)
    // One unit for each number, the same as REA_03 M2 and the dev bar (flagTotalsOf in load.mjs).
    for (const f of FLAGS) {
      const x = t.flags[f]
      const g = `Flag ${f}`
      if (x.axes != null) add(g, 'axes', x.axes, x.tiers ? NEW_AXIS_TIERS.map((k) => `${x.tiers[k]} ${TIER_WORD[k].replace(/^\d /, '')}`).join(', ') : '')
      if (x.variables != null) add(g, 'variables', x.variables)
      if (x.fields != null) add(g, 'fields', x.fields, FLAG_UNIT_RULE)
      if (x.bindings != null) add(g, 'bindings of those fields', x.bindings, 'the sheet Flags lists one row a binding, and its first rows say how many of its rows carry the flag and on how many fields. Under NEW_AXIS a line written again each year sign is also listed under the year sign, and each such row says so')
      if (x.rows != null) add(g, 'obsolete rows', x.rows)
    }
    add('Obsolete rows', 'all', t.obsolete)
    for (const k of OBSOLETE_STATUS) add('Obsolete by status', k, t.obsolete_by_status[k] || 0)
    list.push({ name: 'Totals', cols: [{ h: 'Group', w: 34 }, { h: 'Item', w: 44 }, { h: 'Value', w: 14 }, { h: 'Note', w: 70, wrap: true }], rows, bands: true })
  }
  return list
}

export function hashOf(map, data) {
  return crypto.createHash('sha256').update(JSON.stringify({ layout: LAYOUT, source: map.hash, sheets: data })).digest('hex')
}

async function build(map, data, hash) {
  const wb = new ExcelJS.Workbook()
  wb.creator = 'build-data-var-map.mjs (generated from Reading/Database/datamap, the JSON is the source)'
  wb.created = new Date(Date.UTC(2026, 11, 4))
  wb.modified = new Date(Date.UTC(2026, 11, 4))
  for (const sh of data) {
    const ws = wb.addWorksheet(sh.name, { views: [{ state: 'frozen', ySplit: 1 }] })
    const head = ws.addRow(sh.cols.map((c) => c.h))
    head.font = HEAD_FONT
    head.alignment = { vertical: 'top', wrapText: true }
    head.eachCell((c) => { c.fill = HEAD_FILL })
    let lastGroup = null
    let band = false
    for (const r of sh.rows) {
      const row = ws.addRow(r)
      row.font = FONT
      row.alignment = { vertical: 'top' }
      sh.cols.forEach((c, i) => { if (c.wrap) row.getCell(i + 1).alignment = { vertical: 'top', wrapText: true } })
      if (sh.statusCol) {
        const st = String(r[sh.statusCol - 1] || '')
        if (STATUS_COLOUR[st]) row.getCell(sh.statusCol).font = { ...FONT, bold: true, color: { argb: STATUS_COLOUR[st] } }
      }
      if (sh.flagCol && r[sh.flagCol - 1]) row.getCell(sh.flagCol).font = { ...FONT, bold: true, color: { argb: FLAG_COLOUR } }
      if (sh.bands) {
        if (r[0] !== lastGroup) { band = !band; lastGroup = r[0] }
        if (band) row.eachCell({ includeEmpty: true }, (c) => { c.fill = BAND_FILL })
      }
    }
    sh.cols.forEach((c, i) => { ws.getColumn(i + 1).width = c.w })
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: Math.max(1, ws.rowCount), column: sh.cols.length } }
  }
  const meta = wb.addWorksheet('_meta', { state: 'hidden' })
  meta.addRow(['hash', hash])
  meta.addRow(['source hash', map.hash])
  meta.addRow(['made by', 'Elementum_App/tools/build-data-var-map.mjs'])
  meta.addRow(['source', 'Reading/Database/datamap/axes.json, variables.json, pages.json, obsolete.json'])
  meta.addRow(['note', 'Never hand-edit this workbook. Change the source and run the tool.'])
  meta.getColumn(1).width = 16
  meta.getColumn(2).width = 80
  return Buffer.from(await wb.xlsx.writeBuffer())
}

// Reads the hash a workbook carries in its hidden sheet. Gives null when it has none.
export async function readHash(bytes) {
  const wb = new ExcelJS.Workbook()
  await wb.xlsx.load(bytes)
  const meta = wb.getWorksheet('_meta')
  if (!meta) return null
  const v = meta.getCell('B1').value
  return typeof v === 'string' ? v : null
}

// Reads every cell of a workbook back and compares it with what this writer lays down. Gives the list of differences.
// The hash alone would pass a workbook that a person opened, edited and saved with the hidden sheet left alone.
export async function verify(bytes, data) {
  const wb = new ExcelJS.Workbook()
  await wb.xlsx.load(bytes)
  const diffs = []
  for (const sh of data) {
    const ws = wb.getWorksheet(sh.name)
    if (!ws) { diffs.push(`${sh.name}: the sheet is missing`); continue }
    if (ws.rowCount !== sh.rows.length + 1) diffs.push(`${sh.name}: ${ws.rowCount - 1} rows on disk, ${sh.rows.length} from the source`)
    sh.cols.forEach((c, j) => { if ((ws.getRow(1).getCell(j + 1).value ?? '') !== c.h) diffs.push(`${sh.name}!R1C${j + 1}: the header differs`) })
    sh.rows.forEach((r, i) => {
      const row = ws.getRow(i + 2)
      r.forEach((want, j) => { if ((row.getCell(j + 1).value ?? '') !== (want ?? '')) diffs.push(`${sh.name}!R${i + 2}C${j + 1}`) })
    })
  }
  return diffs
}

export function outputs(map) {
  const data = sheets(map)
  const hash = hashOf(map, data)
  return [{ path: XLSX_PATH, hash, build: () => build(map, data, hash), readHash, verify: (bytes) => verify(bytes, data) }]
}
