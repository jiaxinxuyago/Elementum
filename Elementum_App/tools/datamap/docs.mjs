// ===================================================================
// ELEMENTUM · the data variable map · the document writer
// ===================================================================
// Fills the generated blocks of two documents from the source of the map:
//   Reading/Documents/REA_03_Reading_Generation_Schema.md   seven blocks
//       headline (five lines of numbers right under the title), flags, totals, axes, variables, pageindex, obsolete
//   Reading/Documents/REA_03A_Data_Variable_Map_Pages.md     written whole: every page and field
//       (the pages are a companion file so that each document stays under the size github.com
//       renders. PAGE_COMPANIONS says which areas go into which file: to split again, add a row)
//   Reading/Documents/REA_01_Archetype_System.md            two blocks
//       rea01_named (the table of the classes the owner named on 2026-12-05, under the taxonomy)
//       rea01 (inside its dated section at the end)
// A block sits between two marks:
//   <!-- GENERATED:datamap:<name> START -->   and   <!-- GENERATED:datamap:<name> END -->
// Everything outside the marks is hand-written and is left as it stands.
// Never hand-edit between the marks: run node tools/build-data-var-map.mjs.
//
// Every row of a page is printed in the one display form:
//   [UI Field] - [Var] - [AXIS] × [Count]
// with (n to write) where a variable is read for fewer members than its axis
// holds, ", each year sign" where a line is written again for every year, and
// "no axis" with no count for a derived number or date.
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import { REPO_ROOT, TYPES, AREAS, OBSOLETE_STATUS, NEW_AXIS_TIERS, YEAR_AXES, FLAGS, FLAG_UNIT_RULE, shownAs, displayRow, dueLeftOf, dueOfSign, signsDueWords } from './load.mjs'
import { sourceLine, samplesOf, MEMBERS_LIMIT } from './devModule.mjs'
import { folderOfAxis, AXIS_JSON } from './templates.mjs'

export const REA_03 = 'Reading/Documents/REA_03_Reading_Generation_Schema.md'
export const REA_01 = 'Reading/Documents/REA_01_Archetype_System.md'
export const BLOCKS_REA_03 = ['headline', 'flags', 'totals', 'axes', 'variables', 'pageindex', 'obsolete']
// The companions that hold the pages, each a whole generated document. One today. If a companion grows past the
// size limit of the tool, split it by area: give each row its own file, title and list of areas.
export const PAGE_COMPANIONS = [
  { path: 'Reading/Documents/REA_03A_Data_Variable_Map_Pages.md', id: 'REA_03A', title: 'Data Variable Map Pages', areas: AREAS },
]

// ---- small helpers
const num = (x) => Number(x).toLocaleString('en-US')
const s = (n, one, many) => `${num(n)} ${n === 1 ? one : (many || one + 's')}`
const esc = (x) => String(x ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').replace(/\*/g, '\\*').replace(/</g, '\\<').replace(/(^|[^\w\\])__/g, '$1\\_\\_').trim()
const code = (x) => '`' + String(x).replace(/\|/g, '\\|') + '`'
const table = (head, rows) => {
  if (!rows.length) return ['None.']
  return [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map((c) => (c === '' || c == null ? ' ' : c)).join(' | ')} |`)]
}
const firstAndMore = (list, k, word = 'more') => (list.length <= k ? list.join(', ') : `${list.slice(0, k).join(', ')} and ${list.length - k} ${word}`)
const uniq = (list) => [...new Set(list)]
const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1)
const TIER_NAME = { free: 'Free', seeker: 'Seeker', advisor: 'Advisor' }
const TYPE_NAME = {
  'text.reading': 'Reading text', 'text.vocab': 'Vocabulary', 'text.template': 'Sentence patterns', 'text.teaser': 'Teaser text',
  icon: 'Icons', image: 'Pictures', metric: 'Metrics', derived: 'Derived facts',
}
const TYPE_WHAT = {
  'text.reading': 'Written text of a reading page.',
  'text.vocab': 'A short written label that changes with an axis: a name, a keyword, a term.',
  'text.template': 'A sentence written once, whose slots fill from other variables.',
  'text.teaser': 'Written text on a tile, a sheet or a catalogue that draws the reader in.',
  icon: 'A line or brush icon picked by an axis.',
  image: 'A painting or painted sign picked by an axis.',
  metric: 'A value the engine works out at reading time and draws as a mark. The rule stays in code. Nothing is written for it.',
  derived: 'A fact worked out from the chart and never written: a date, a name of a pillar, a percent.',
}
const AREA_NAME = {
  firstrun: 'First run', revelation: 'The revelation', reading: 'Reading', guidance: 'Guidance', codex: 'Codex',
  almanac: 'Almanac', compat: 'Compatibility', profile: 'Profile', upgrade: 'Upgrade', app: 'App shell',
}
const KIND_NAME = { primitive: 'Primitive', compound: 'Compound', computed: 'Computed', calendar: 'Calendar', pair: 'Pair', form: 'Form', alternate: 'Alternate' }
const KIND_WHAT = {
  primitive: 'A plain class of the chart or of the app. Its members are a list the code holds.',
  compound: 'Two or more classes multiplied. The count is the product, less the cells the engine cannot reach.',
  computed: 'An outcome the engine works out. Content keyed by it is keyed by a result, not by a standing class of the chart.',
  calendar: 'A sign or a span of a date, not of the chart.',
  pair: 'A class of two charts at once.',
  form: 'The lines one variant holds for different moments or parts. A form is not an archetype and no variable is keyed by one.',
  alternate: 'Interchangeable versions of the same line. Not an archetype.',
}
const TIER_WORD = { to_write: 'to write', to_home: 'to home', part_only: 'part only' }
const OBS_WHAT = {
  written_no_page: 'Written, and no page of the new design opens it. The content is kept. Each row is a question for the owner: build a door or let it rest.',
  old_design_only: 'Drawn only where the design switch is off. To be deleted when the new design is released.',
  parked_by_ruling: 'Parked by an owner ruling. The code stays and nothing opens it.',
  retired_ore: 'Retired content, kept in the station under `__ore` for reference.',
  held_empty: 'A field that is held and holds no text.',
  axis_obsolete: 'An axis the older documents or the contract file name, which no content is keyed by today.',
  icon_unused: 'An icon no page of the new design draws.',
  image_unused: 'A picture no page of the new design draws.',
}

const axisCell = (a) => code(`${a.display} × ${a.count}`)
const flagsOfAxis = (a) => a.flags.map((f) => (f === 'NEW_AXIS' ? `NEW_AXIS (${TIER_WORD[a.new_axis_tier]})` : f)).join(', ')
// The rule of thirty: a class of up to thirty members prints its list. A larger one prints its rule and four samples
// (the first three and the last). The full list of a larger class stays in the source and in the workbook.
const membersLine = (a) => {
  if (a.members && a.members.length && a.members.length <= MEMBERS_LIMIT) return a.members.join(', ')
  const four = samplesOf(a)
  // An axis with an empty list and no rule (NONE) ranges over no class: it has no members to count.
  const rule = a.members_rule || (a.members && a.members.length ? `${a.members.length} members` : a.members ? 'No members: it ranges over no class.' : '')
  const sample = four.length ? ` For example: ${four.slice(0, -1).join(', ')} to ${four[four.length - 1]}.` : ''
  return `${rule}${rule && !/\.$/.test(rule) && sample ? '.' : ''}${sample}`
}
const unitsMissing = (v) => v.units - v.written
// A variable keyed by the calendar alone (a year sign, a world year) needs one sign or one entry a year, not the whole class.
// The sentence on the year sign due next: which sign, how many units, on how many variables. Empty when no variable names one.
function dueWords(map, list) {
  const due = (list || map.variables).filter((v) => dueOfSign(v) > 0)
  if (!due.length) return ''
  const units = due.reduce((n, v) => n + dueLeftOf(v), 0)
  const signs = uniq(due.map((v) => v.per_next_sign))
  return ` The ${signs.length === 1 ? 'sign' : 'signs'} due next: ${signsDueWords(due)}. In all ${num(units)} units on ${s(due.length, 'variable')}, each with an empty slot in the placeholder template of its variable.`
}
const calendarOnly = (v) => !v.per && YEAR_AXES.includes(v.axis)
const aYear = (v) => v.forms * v.alternates
// What waits on a variable that is not whole, in words that cannot be read as the whole class missing.
export const waitsLine = (v) => {
  if (v.status === 'planned') return `${num(unitsMissing(v))} of ${num(v.units)} to write`
  if (calendarOnly(v)) { const years = Math.round(v.written / aYear(v)); return `${num(v.written)} written (${s(years, 'year')}). ${num(aYear(v))} due each year` }
  return `${num(v.written)} of ${num(v.units)} written`
}
const isWhole = (v) => v.status === 'live' || v.status === 'dormant'
// The units still to write on chart classes: every planned variable, and what is missing of a partial variable
// that is keyed by a chart class (not by the calendar alone, where one sign or one entry is due a year).
function unitsToWrite(map) {
  const planned = map.variables.filter((v) => v.status === 'planned')
  const chartPartial = map.variables.filter((v) => v.status === 'partial' && !v.per && !calendarOnly(v))
  const plannedUnits = planned.reduce((n, v) => n + unitsMissing(v), 0)
  const chartPartialUnits = chartPartial.reduce((n, v) => n + unitsMissing(v), 0)
  return { planned, plannedUnits, chartPartial, chartPartialUnits, toWrite: plannedUnits + chartPartialUnits }
}
const pagesOf = (map, v) => uniq((map.fieldsByVar[v.id] || []).map((r) => r.page))
const fieldsOf = (map, v) => (map.fieldsByVar[v.id] || []).map((r) => `${r.page} · ${r.field}`)

// ===================================================================
// Block 0 · headline: five lines of numbers, right under the title of REA_03
// ===================================================================
function headlineBlock(map) {
  const { totals: t } = map
  const w = unitsToWrite(map)
  const byType = TYPES.map((k) => `${TYPE_NAME[k].toLowerCase()} ${num(t.variables_by_type[k] || 0)}`).join(', ')
  const all = t.units_by_type.find((r) => r.type === 'all')
  const tiers = t.new_axes_by_tier
  const F = t.flags
  return [
    `- **Axes:** ${num(t.axes)}, of which ${num(t.axes_by_status.live || 0)} live${t.axes_by_status.planned ? `, ${num(t.axes_by_status.planned)} planned` : ''} and ${num(t.axes_by_status.obsolete || 0)} obsolete. Each has its count, basis and proof in [M3](#m3).`,
    `- **Variables:** ${num(t.variables)} on ${s(t.pages, 'page')} and ${s(t.fields, 'field')}. By type: ${byType}.`,
    `- **Units to write:** ${num(w.toWrite)} on chart classes, on ${s(w.planned.length, 'planned variable')}${w.chartPartial.length ? ` and ${s(w.chartPartial.length, 'partial variable')}` : ''}. ${num(all.written)} are written. A year adds the lines of one year sign: ${num(all.year_need)} units.${dueWords(map)}`,
    `- **New axes:** ${num(t.new_axes)} in ${tierWords(tiers).length === 3 ? 'three tiers' : `${numWord(tierWords(tiers).length)} ${tierWords(tiers).length === 1 ? 'tier' : 'tiers'}`}. ${cap(andList(tierWords(tiers)))}.${namedWords(map)}`,
    `- **Flags:** [M1 · Flags for the owner](#m1) gathers every flagged item, work to plan first. Special families: ${F.SPECIAL_FAMILY.words}. Text not in the station: ${F.NOT_IN_STATION.words}. ${cap(F.NO_DOOR.words)} have no door.`,
  ]
}

// The classes the owner named in REA_01 on 2026-12-05 (Q8, Q26): no longer new. One sentence, or none.
function namedWords(map) {
  const n = map.axes.filter((a) => a.named_in === 'REA_01').length
  if (!n) return ''
  return `${map.axes.some((a) => a.flags.includes('NEW_AXIS') && a.new_axis_tier === 'to_home') ? '' : ' Every written axis now has a name and a home in REA_01.'} ${num(n)} classes that were new on 2026-12-04 are named there since 2026-12-05, in the table under the taxonomy.`
}
// The tiers of the new axes in words, each with its count, leaving out a tier that holds none.
const TIER_CLAUSE = { to_write: 'have content still to write', to_home: 'are written and need only a name and a home', part_only: 'are parts or sets of outcomes' }
function tierWords(tiers) {
  return NEW_AXIS_TIERS.filter((k) => tiers[k]).map((k) => `${num(tiers[k])} ${TIER_CLAUSE[k]}`)
}
const andList = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`)

// ===================================================================
// Block 1 · flags
// ===================================================================
function flagsBlock(map) {
  const { axes, variables, pages, obsolete, AX, varsByAxis, totals: t } = map
  const out = []
  const fields = pages.flatMap((p) => p.fields.map((f) => ({ page: p, f })))
  const newAxes = axes.filter((a) => a.flags.includes('NEW_AXIS'))
  const byTier = (tier) => newAxes.filter((a) => a.new_axis_tier === tier)
  const special = fields.filter(({ f }) => f.flags.includes('SPECIAL_FAMILY'))
  const planned = variables.filter((v) => v.status === 'planned')
  const partial = variables.filter((v) => v.status === 'partial')
  const { plannedUnits, chartPartial, chartPartialUnits, toWrite } = unitsToWrite(map)

  out.push(`The map holds ${s(t.axes, 'axis', 'axes')}, ${s(t.variables, 'variable')}, ${s(t.pages, 'page')} and ${s(t.fields, 'field')}. ${num(newAxes.length)} axes are new: ${andList(tierWords({ to_write: byTier('to_write').length, to_home: byTier('to_home').length, part_only: byTier('part_only').length }))}.${namedWords(map)} ${s(special.length, 'field')} home to a special family (${s(t.flags.SPECIAL_FAMILY.axes, 'axis', 'axes')}, ${s(t.flags.SPECIAL_FAMILY.variables, 'variable')}). The totals of every flag, each in its unit, are in M2 under "Flags, counted".`)
  out.push('')
  out.push('Read in this order. Part 1 is the work to plan. Parts 2 and 3 need a name and a home and no writing. Part 4 lists the fields whose home is not a plain archetype family. Part 5 holds the other flags. Part 6 points at the judgement calls and at the defects met on the way.')
  out.push('')
  out.push('| Flag | Sits on | What it means |')
  out.push('|---|---|---|')
  out.push('| `NEW_AXIS` | axis, variable, field | New as of the map of 2026-12-04: on that day the axis family had no folder of its own in the station and no name in the taxonomy of REA_01. It must be created. The flag comes off when the class gets a station folder, or when the owner names it in REA_01 (it then carries \`named_in\`). Three tiers: to write, to home, part only. |')
  out.push('| `SPECIAL_FAMILY` | axis, variable, field | The home is not a plain archetype family: a class of the calendar, of two charts at once, of a computed outcome, or a set that grows. |')
  out.push('| `COUNT_UNPROVEN` | axis, variable, field | A count that could not be proven from the code. |')
  out.push('| `AXIS_CHANGED` | axis, variable | The older map gives this axis another count or name than the code does. |')
  out.push('| `NOT_IN_STATION` | variable, field | Text a reader sees that lives in code and has no station file. A variable B26 moved into the station carries it no more: its source.also and its lock say the app still reads the code. A page field carries it only while its variable has no station source: the map fails on a binding that carries it once the source of its variable is the station. |')
  out.push('| `NO_DOOR` | obsolete row | Written content that no page of the new design opens. |')
  out.push('')
  out.push('When an axis stops being new. `NEW_AXIS` is set by hand in `axes.json` and no tool takes it off. The axis cards the tool writes into the station and the list at the end of REA_01 name every new axis, and neither is its home. An axis stops being new when the owner rules its home (a folder of its own with content in the station, or a row in the taxonomy of REA_01), the home is created, and the flag and `new_axis_tier` are taken off the axis in `axes.json` by hand, with the flag on its variables and fields. Then run the tool.')
  out.push('')

  // ---- part 1
  out.push('### 1. New axes with content still to write')
  out.push('')
  out.push('A ruling asks for content keyed by each of these classes and it is not all written. This is the list to plan from. Units missing are counted on the variables that wait. A line written again for each year sign is counted as the need of one sign.')
  out.push('')
  out.push('**What waits to be written, one row a variable.**')
  out.push('')
  const waitRow = (v) => {
    const fl = fieldsOf(map, v)
    return [code(v.id), esc(v.name), code(shownAs(v, map)), waitsLine(v), esc(v.ruling || ''), fl.length ? esc(firstAndMore(uniq(fl.map((x) => x.split(' · ')[0])), 2)) : 'no page yet']
  }
  out.push(...table(['Variable', 'Name', 'Axis × count', 'Units', 'Ruling', 'Pages'], [...planned, ...partial].map(waitRow)))
  out.push('')
  const partialCal = partial.length > 0 && partial.every(calendarOnly)
  out.push(`Units to write on chart classes: ${num(toWrite)}, ${chartPartial.length ? `${num(plannedUnits)} on planned variables and ${num(chartPartialUnits)} missing on ${s(chartPartial.length, 'partial variable')} of a chart class` : 'all on planned variables'}.${partialCal ? ` The ${s(partial.length, 'partial variable')} ${partial.length === 1 ? 'is' : 'are'} keyed by the calendar alone and ${partial.length === 1 ? 'needs' : 'need'} one sign or one entry a year, not the whole class.` : partial.length ? ` ${s(partial.length, 'variable')} ${partial.length === 1 ? 'is' : 'are'} partial: the table gives what is written of each.` : ''}`)
  out.push('')
  for (const a of byTier('to_write')) {
    const vs = varsByAxis[a.id] || []
    out.push(`#### ${axisCell(a)}${a.flags.includes('SPECIAL_FAMILY') ? '  (also a special family)' : ''}`)
    out.push('')
    out.push(`- Name: ${esc(a.name)}. Kind: ${a.kind}.`)
    out.push(`- Members: ${esc(membersLine(a))}`)
    out.push(`- Basis: ${esc(a.basis)}`)
    if (a.flag_note.SPECIAL_FAMILY) out.push(`- Why special: ${esc(a.flag_note.SPECIAL_FAMILY)}`)
    const whole = vs.filter(isWhole)
    out.push(`- Complete today (nothing waits to be written or drawn): ${num(whole.length)} of its ${s(vs.length, 'variable')}${whole.length ? ': ' + firstAndMore(whole.map((v) => code(v.id)), 8) : ''}.`)
    for (const v of vs.filter((x) => !isWhole(x))) {
      const fl = fieldsOf(map, v)
      const what = v.status === 'planned' ? `${num(unitsMissing(v))} of ${num(v.units)} units missing.` : `${waitsLine(v)}.`
      const where = fl.length ? `Fields: ${esc(fl.join(' / '))}` : `No field yet: ${esc(v.notes || 'no slot is built')}`
      out.push(`- Missing: ${code(v.id)} (${v.status}${v.ruling ? ', ' + esc(v.ruling) : ''}), ${code(shownAs(v, map))}: ${what} ${where}`)
    }
    const per = vs.filter((v) => v.per === a.id)
    if (per.length) {
      const live = per.filter((v) => !v.id.includes('lived.'))
      const lived = per.filter((v) => v.id.includes('lived.'))
      const sum = (l) => l.reduce((n, v) => n + v.units, 0)
      const signs = (l) => uniq(l.flatMap((v) => v.per_signs_written || [])).join(', ') || 'none'
      out.push(`- Written again each year sign: ${s(per.length, 'variable')}, ${num(sum(live))} units for a sign in progress and ${num(sum(lived))} for its lived form. Signs written today: ${signs(live)} for a year in progress or ahead, ${signs(lived)} in the lived form. Due next: ${esc(uniq(per.map((v) => v.per_due_next).filter(Boolean)).join(' '))}${dueWords(map, per)}`)
    }
    out.push('')
  }

  // ---- part 2
  out.push('### 2. New axes that are written and need only a name and a home')
  out.push('')
  if (!byTier('to_home').length && map.axes.some((a) => a.named_in === 'REA_01')) {
    out.push(`Every written axis now has a name and a home in REA_01. On 2026-12-05 the owner named the ${num(map.axes.filter((a) => a.named_in === 'REA_01').length)} classes that stood here, in the table "The axes of the map, named on 2026-12-05" under the taxonomy, and their content stays where it lives (owner answers Q8 and Q26, recorded in \`ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md\`). Each has its card in a folder of its own under \`templates/by_axis/json/\`, named by the class, or in the README of the station folder that holds it.`)
  } else out.push(`Each class below has variables keyed by it and nothing waits to be written. The content lives inside a \`TEMPLATED\` file, inside the folder of a coarser class, or in code, or it is a mark the engine works out. (S) marks a special family.${map.variables.some((v) => dueOfSign(v) > 0) ? ' A line written again for each year sign is counted apart: the lines of the year sign due next are not counted here. They are in the totals, under Written again each year sign.' : ''}`)
  out.push('')
  const held = newAxes.filter((a) => a.station_folder && a.new_axis_tier === 'to_home')
  if (held.length) {
    out.push(`${held.length === 1 ? 'One compound is new by ruling 55: its content is written and drawn, and it sits today inside the folder of a coarser class, so it has no home of its own.' : `${cap(numWord(held.length))} compounds are new by ruling 55: their content is written and drawn, and it sits today inside the folder of a coarser class, so none has a home of its own.`} ${held.map((a) => `${axisCell(a)} is held in the folder \`${a.station_folder}\`${a.new_axis_tier === 'to_write' ? ' (it is in part 1, since a planned line is keyed by it)' : ''}`).join('. ')}.`)
    out.push('')
  }
  const homeRows = byTier('to_home').map((a) => {
    const vs = varsByAxis[a.id] || []
    const homes = uniq(vs.map((v) => `${v.source.kind} ${v.source.kind === 'icon' && !v.source.path ? '' : (v.source.path || '')}`.trim()))
    const pg = uniq(vs.flatMap((v) => pagesOf(map, v)))
    return [code(a.display) + (a.flags.includes('SPECIAL_FAMILY') ? ' (S)' : ''), num(a.count), a.kind, num(vs.length), a.station_folder ? code(a.station_folder) : 'none', esc(firstAndMore(homes, 2)), pg.length ? `${num(pg.length)}: ${esc(firstAndMore(pg, 2))}` : 'no page']
  })
  if (homeRows.length) {
    out.push(...table(['Axis', 'Count', 'Kind', 'Variables', 'Folder that holds it today', 'Where the content lives', 'Pages'], homeRows))
    out.push('')
  }

  // ---- part 3
  out.push('### 3. Parts and sets')
  out.push('')
  out.push('No variable is keyed by these alone. Each is a part of a compound or a set of outcomes a metric shows. They need a name in the axis catalogue and nothing else.')
  out.push('')
  for (const a of byTier('part_only')) {
    const parts = (a.used_by && a.used_by.part_of) || []
    out.push(`- ${axisCell(a)}${a.flags.includes('SPECIAL_FAMILY') ? ' (S)' : ''}: ${esc(a.name)}. ${parts.length ? `Part of ${parts.map((p) => (AX[p] ? AX[p].display : p)).join(', ')}.` : 'A set of outcomes.'}`)
  }
  out.push('')

  // ---- part 4
  out.push('### 4. Fields that home to a special family')
  out.push('')
  out.push(`${s(special.length, 'field')} draw a variable whose home is not a plain archetype family: a class of the calendar, of two charts at once, or an outcome the engine works out. The table groups them by family with the reason. A field that draws variables of two families is counted under each, so the Fields column sums to more than ${num(special.length)}. Part 7 lists every one of them, page by page.`)
  out.push('')
  const famFields = {}
  for (const { page, f } of fields) {
    for (const e of f.vars) {
      if (!(e.flags || []).includes('SPECIAL_FAMILY')) continue
      // The home of a binding is its axis. Where the axis is a plain class and the line is written again each year sign, the home is the year sign.
      const id = [e.axis, e.per].find((x) => x && AX[x] && AX[x].flags.includes('SPECIAL_FAMILY'))
      if (id) (famFields[id] ||= []).push({ page: page.id, field: f.field })
    }
  }
  const famList = axes.filter((a) => famFields[a.id])
  const distinctFields = (id) => uniq(famFields[id].map((r) => `${r.page} · ${r.field}`))
  const famGroups = [
    ['Keyed by the calendar', (a) => a.kind === 'calendar'],
    ['Keyed by two charts at once', (a) => a.kind === 'pair'],
    ['Keyed by an outcome the engine works out', (a) => a.kind === 'computed'],
    ['A plain or compound class with a special part', (a) => !['calendar', 'pair', 'computed'].includes(a.kind)],
  ]
  const famRows = []
  for (const [title, test] of famGroups) {
    const list = famList.filter(test)
    if (!list.length) continue
    famRows.push([`**${title}**`, '', '', '', '', ''])
    for (const a of list) famRows.push([code(a.display), num(a.count), a.kind, num(distinctFields(a.id).length), num(uniq(famFields[a.id].map((r) => r.page)).length), esc(a.flag_note.SPECIAL_FAMILY)])
  }
  out.push(...table(['Family', 'Count', 'Kind', 'Fields', 'Pages', 'Why it is special'], famRows))
  out.push('')

  // ---- part 5
  out.push('### 5. The other flags')
  out.push('')
  out.push('#### AXIS_CHANGED')
  out.push('')
  out.push('An axis whose count or name in the older map (REA_01, the REA_03 of before 2026-12-04, the contract file) differs from what the code does. The flag sits on the axis and on its variables. Fields do not carry it.')
  out.push('')
  for (const a of axes.filter((x) => x.flags.includes('AXIS_CHANGED'))) out.push(`- ${axisCell(a)} (${a.status}): ${esc(a.flag_note.AXIS_CHANGED)} Variables: ${num((varsByAxis[a.id] || []).length)}.`)
  out.push('')
  out.push('#### NO_DOOR')
  out.push('')
  const noDoor = obsolete.filter((o) => (o.flags || []).includes('NO_DOOR'))
  const ndBy = {}
  for (const o of noDoor) ndBy[o.status] = (ndBy[o.status] || 0) + 1
  out.push(`${s(noDoor.length, 'row')} of the obsolete list are written content that no page of the new design opens. By status: ${OBSOLETE_STATUS.filter((k) => ndBy[k]).map((k) => `${k} ${ndBy[k]}`).join(', ')}. No variable of the map carries this flag. The rows are in the obsolete block of this document and in \`Reading/Database/datamap/obsolete.json\`.`)
  out.push('')
  const big = [...noDoor].filter((o) => o.units).sort((a, b) => b.units - a.units).slice(0, 12)
  out.push(`The largest, by units: ${big.map((o) => `${code(o.id)} ${num(o.units)}`).join(', ')}.`)
  out.push('')
  out.push('#### NOT_IN_STATION')
  out.push('')
  const nis = variables.filter((v) => v.flags.includes('NOT_IN_STATION'))
  out.push(`${s(nis.length, 'variable')} are text a reader sees (or the Mentor is sent) that lives in code and has no station file, or whose station twin no code reads. They fill ${s(t.flags.NOT_IN_STATION.fields, 'field')}. ${num(nis.reduce((n, v) => n + v.units, 0))} units. The rule since 2026-11-29 is that every line a reader sees comes from the station. The map records where each lives and moves nothing. A variable B26 moved into the station (its id starts with code., or its record names the batch in switched_from_code) carries the flag no more, as its words are in the station: while the app still reads the code, its source.also names the code files and the md twin holds its words locked (lock_base). A page field follows its variable: the map fails on a binding that carries the flag once the source of its variable is the station.`)
  out.push('')
  out.push(...table(['Variable', 'Axis × count', 'Units', 'Status', 'Code home', 'Pages'], nis.map((v) => [code(v.id), code(shownAs(v, map)), num(v.units), v.status, esc(v.source.path || '') + ((v.source.also || []).length ? ` (and ${v.source.also.length} more)` : ''), num(pagesOf(map, v).length)])))
  out.push('')
  out.push('#### COUNT_UNPROVEN')
  out.push('')
  const cuA = axes.filter((a) => a.flags.includes('COUNT_UNPROVEN'))
  const cuV = variables.filter((v) => v.flags.includes('COUNT_UNPROVEN'))
  out.push(cuA.length ? `${s(cuA.length, 'axis', 'axes')} carry it: ${cuA.map((a) => `${axisCell(a)} (${esc(a.flag_note.COUNT_UNPROVEN)})`).join('. ')}.` : 'No axis carries it: every count of an axis is proven from the code or by a run of the engine.')
  out.push(cuV.length ? `${s(cuV.length, 'variable')} ${cuV.length === 1 ? 'carries' : 'carry'} it for ${cuV.length === 1 ? 'its' : 'their'} units, drawn by ${s(t.flags.COUNT_UNPROVEN.fields, 'field')}:` : 'No variable carries it.')
  out.push('')
  for (const v of cuV) out.push(`- ${code(v.id)}: ${esc(v.flag_note.COUNT_UNPROVEN)}`)
  out.push('')
  out.push('#### Written for fewer members than the axis holds (to write)')
  out.push('')
  const tw = variables.filter((v) => v.to_write)
  out.push(`${s(tw.length, 'variable')} are read for fewer members than their axis holds, and nothing else is keyed by the rest (ruling 57). The count stays the count of the axis, and every display adds the number to write. This is not a flag and not a gap: the units of each are right.`)
  out.push('')
  out.push(...table(['Variable', 'Shown as', 'Units', 'Members left out'], tw.map((v) => [code(v.id), code(shownAs(v, map)), num(v.units), esc(v.to_write_note)])))
  out.push('')

  // ---- part 6
  out.push('### 6. Judgement calls and what was found on the way')
  out.push('')
  out.push('Both lists are hand-written and sit beside the source.')
  out.push('')
  out.push('- [`Reading/Database/datamap/JUDGEMENT_CALLS.md`](../Database/datamap/JUDGEMENT_CALLS.md): every choice between two reasonable homes, with the choice not taken and the reason.')
  out.push('- [`Reading/Database/datamap/FOUND_ON_THE_WAY.md`](../Database/datamap/FOUND_ON_THE_WAY.md): the defects, duplicate copies and dead links met while the app was mapped. None is fixed by the map.')
  out.push('')

  // ---- part 7
  out.push('### 7. Every field of a special family, page by page')
  out.push('')
  out.push('One entry a family: the pages, and on each page the fields that draw it.')
  out.push('')
  for (const a of famList) {
    const byPage = {}
    for (const r of famFields[a.id]) (byPage[r.page] ||= new Set()).add(r.field)
    out.push(`- ${axisCell(a)}, ${s(distinctFields(a.id).length, 'field')} on ${s(Object.keys(byPage).length, 'page')}. ${Object.entries(byPage).map(([p, fs_]) => `${code(p)}: ${esc([...fs_].join(' / '))}`).join('. ')}.`)
  }
  return out
}

function numWord(n) {
  return ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] || String(n)
}

// ===================================================================
// Block 2 · totals
// ===================================================================
function totalsBlock(map) {
  const { variables, pages, AX, totals: t } = map
  const out = []
  const line = (o, order) => (order || Object.keys(o)).filter((k) => o[k]).map((k) => `${k} ${num(o[k])}`).join(', ')
  out.push('| What | Count | Split |')
  out.push('|---|---|---|')
  out.push(`| Axes | ${num(t.axes)} | By kind: ${line(t.axes_by_kind)}. By status: ${line(t.axes_by_status)}. New: ${num(t.new_axes)} (${NEW_AXIS_TIERS.filter((k) => t.new_axes_by_tier[k]).map((k) => `${TIER_WORD[k]} ${num(t.new_axes_by_tier[k] || 0)}`).join(', ')}) |`)
  out.push(`| Variables | ${num(t.variables)} | By status: ${line(t.variables_by_status, ['live', 'partial', 'planned', 'dormant'])}. And ${s(t.keys, 'key')} that steer a lookup and hold no content |`)
  out.push(`| Pages | ${num(t.pages)} | By area: ${line(t.pages_by_area, AREAS)}. By kind: ${line(t.pages_by_kind)}. Read from code and not walked: ${num(t.pages_from_code)} |`)
  out.push(`| Fields | ${num(t.fields)} | ${num(t.bindings)} bindings to variables. By type: ${line(t.fields_by_type, TYPES)}. Singleton ${num(t.singleton_fields)}, shown whole ${num(t.all_shown_fields)} |`)
  out.push(`| Obsolete rows | ${num(t.obsolete)} | ${line(t.obsolete_by_status, OBSOLETE_STATUS)} |`)
  out.push('')
  out.push('#### Variables by type and status, and their units')
  out.push('')
  out.push('Units of chart classes are what must exist once: Units = Written + Missing on every row. A metric and a derived fact are never written: the cells of a metric are in the column Never written and in no other. A line written again for each year sign, and a variable keyed by the calendar alone, is counted apart as the need of one year. Of the sign due next is the part of that need that waits today: the units of the year sign the map names as due next, each with an empty slot in a placeholder template. Dormant variables are written and cannot show: nobody writes for them.')
  out.push('')
  out.push(...table(['Type', 'Variables', 'Live', 'Partial', 'Planned', 'Dormant', 'Units', 'Written', 'Missing', 'Never written', 'Dormant units', 'Need of one year', 'Written over the years', 'Of the sign due next'],
    t.units_by_type.map((r) => [r.type === 'all' ? '**all**' : code(r.type), ...['variables', 'live', 'partial', 'planned', 'dormant', 'units_to_exist', 'written', 'missing', 'never_written', 'dormant_units', 'year_need', 'year_written', 'sign_due'].map((k) => num(r[k]))])))
  out.push('')
  const planned = variables.filter((v) => v.status === 'planned')
  const partial = variables.filter((v) => v.status === 'partial')
  out.push(`**Planned and not written:** ${s(planned.length, 'variable')}, ${num(planned.reduce((n, v) => n + unitsMissing(v), 0))} units. ${planned.map((v) => `${esc(v.ruling || 'no ruling named')}: ${code(v.id)} ${num(v.units)}`).join('. ')}.`)
  out.push('')
  const w = unitsToWrite(map)
  if (partial.length) out.push(`**Partial:** ${s(partial.length, 'variable')}${partial.every(calendarOnly) ? ', all keyed by the calendar alone, so one sign or one entry is due a year' : w.chartPartial.length ? `, ${num(w.chartPartial.length)} of them on a chart class with ${s(w.chartPartialUnits, 'unit')} missing` : ''}. ${partial.map((v) => `${code(v.id)}: ${waitsLine(v)}`).join('. ')}.`)
  out.push('')
  const per = variables.filter((v) => v.per)
  if (per.length) {
    const live = per.filter((v) => !v.id.includes('lived.'))
    const lived = per.filter((v) => v.id.includes('lived.'))
    const sum = (l) => l.reduce((n, v) => n + v.units, 0)
    out.push('#### Written again each year sign')
    out.push('')
    out.push(`${s(per.length, 'variable')} are keyed by a chart class and written again for every year sign (${uniq(per.map((v) => v.per)).map((p) => axisCell(AX[p])).join(', ')}). A sign in progress needs ${num(sum(live))} of their units and its lived form ${num(sum(lived))}. ${esc(uniq(per.map((v) => v.per_due_next).filter(Boolean)).join(' '))}${dueWords(map, per)}`)
    out.push('')
    out.push(...table(['Variable', 'Name', 'Shown as', 'Units a sign', 'Signs written', 'Written', 'Sign due next', 'To write for it'], per.map((v) => [code(v.id), esc(v.name), code(shownAs(v, map)), num(v.units), (v.per_signs_written || []).join(', '), num(v.written), v.per_next_sign || '', v.per_next_sign ? num(dueLeftOf(v)) : ''])))
    out.push('')
  }
  const cal = variables.filter((v) => !v.per && YEAR_AXES.includes(v.axis))
  if (cal.length) {
    out.push(`**Keyed by the calendar alone** (one sign or one entry is due a year): ${cal.map((v) => `${code(v.id)} ${code(shownAs(v, map))}`).join(', ')}.`)
    out.push('')
  }
  out.push('#### Flags, counted')
  out.push('')
  out.push(`One unit for each number, and the same numbers in this document, in the workbook and in the dev bar. ${FLAG_UNIT_RULE} \`NO_DOOR\` sits on rows of the obsolete list and on no variable. The sheet Flags of the workbook lists one row a binding, so it holds more rows than there are fields. Under \`NEW_AXIS\` a line written again each year sign is listed under its class and again under the year sign, so that flag also has rows that list a binding a second time or a binding without the flag: each says so, and the first rows say how many bindings that carry the flag and how many fields the rows are.`)
  out.push('')
  out.push(...table(['Flag', 'Total', 'Bindings of those fields'], FLAGS.map((f) => {
    const x = t.flags[f]
    const words = f === 'NEW_AXIS' ? `${x.words} (axes: ${NEW_AXIS_TIERS.filter((k) => x.tiers[k]).map((k) => `${num(x.tiers[k])} ${TIER_WORD[k]}`).join(', ')})` : x.words
    return [code(f), words, x.bindings == null ? '' : num(x.bindings)]
  })))
  out.push('')
  out.push('#### Pages and fields by area')
  out.push('')
  out.push(...table(['Area', 'Pages', 'Fields', 'Bindings'], AREAS.filter((a) => t.pages_by_area[a]).map((a) => {
    const ps = pages.filter((p) => p.area === a)
    return [AREA_NAME[a], num(ps.length), num(ps.reduce((n, p) => n + p.fields.length, 0)), num(ps.reduce((n, p) => n + p.fields.reduce((m, f) => m + f.vars.length, 0), 0))]
  })))
  return out
}

// ===================================================================
// Block 3 · axes
// ===================================================================
function axesBlock(map) {
  const { axes, axisAliases, AX, varsByAxis, fieldsByAxis } = map
  const out = []
  const live = axes.filter((a) => a.status !== 'obsolete')
  const dead = axes.filter((a) => a.status === 'obsolete')
  out.push(`${s(axes.length, 'axis', 'axes')}: ${num(live.length)} live and ${num(dead.length)} obsolete. An axis family is a class of archetypes: the smallest set of chart facts a field's content differs by. Its count is the number of variants that must exist. A compound is shown with \`·\` between its parts, and its id joins them with \`_\`.`)
  out.push('')
  out.push('Three tables follow: the catalogue by kind, then the basis and the proof of every count, then the members.')
  out.push('')
  out.push('#### The catalogue')
  out.push('')
  const made = (a) => (a.of || []).map((p) => (AX[p] ? AX[p].display : p)).join(' × ')
  for (const kind of Object.keys(KIND_NAME)) {
    const list = live.filter((a) => a.kind === kind)
    if (!list.length) continue
    out.push(`**${KIND_NAME[kind]} (${num(list.length)}).** ${KIND_WHAT[kind]}`)
    out.push('')
    const withOf = list.some((a) => (a.of || []).length)
    const head = ['Axis', 'Name', 'Count', ...(withOf ? ['Made of'] : []), 'Station folder', 'Variables', 'Bindings', 'Flags']
    out.push(...table(head, list.map((a) => [code(a.display), esc(a.name), num(a.count), ...(withOf ? [esc(made(a))] : []), a.station_folder ? code(a.station_folder) : '', num((varsByAxis[a.id] || []).length), num(fieldsByAxis[a.id] || 0), flagsOfAxis(a)])))
    out.push('')
  }
  out.push(`**Obsolete (${num(dead.length)}).** Named by the older documents or the contract file. No content of the new design is keyed by them. Each is also a row of the obsolete block.`)
  out.push('')
  out.push(...table(['Axis', 'Name', 'Count', 'Made of', 'Station folder', 'Flags'], dead.map((a) => [code(a.display), esc(a.name), num(a.count), esc(made(a)), a.station_folder ? code(a.station_folder) : '', flagsOfAxis(a)])))
  out.push('')
  const al = Object.entries(axisAliases)
  if (al.length) {
    out.push('**Ids that are not axes.** An older id resolves to the axis beside it. None is a class of its own.')
    out.push('')
    out.push(...table(['Older id', 'Is the axis', 'Written again each'], al.map(([k, v]) => [code(k), AX[v.axis] ? axisCell(AX[v.axis]) : code(v.axis), v.per ? code(v.per) : ''])))
    out.push('')
  }
  out.push('#### Basis and proof')
  out.push('')
  out.push('The basis is the BaZi reason the class exists and why its count is what it is. The proof is the code constant or the engine run the count is taken from. Paths are under `Elementum_App/`.')
  out.push('')
  out.push(...table(['Axis', 'Basis', 'Proof of the count'], axes.map((a) => [axisCell(a), esc(a.basis) + (a.unreachable ? ` Cells cut: ${esc(a.unreachable)}.` : ''), esc(a.count_source)])))
  out.push('')
  out.push('#### Members')
  out.push('')
  out.push('In taxonomy order. A class of up to thirty members is listed whole. A larger class is given by its rule and four samples where the source holds them, and its full list is in `axes.json` and in the sheet Axis members of the workbook. Names and other keys the code uses follow where they differ from the ids.')
  out.push('')
  const memberCell = (a) => {
    let x = esc(membersLine(a))
    if (a.member_names) x += `<br>Names: ${esc(Object.entries(a.member_names).map(([k, v]) => `${k} = ${v}`).join(', '))}`
    if (a.aliases) x += `<br>Also keyed as: ${esc(Object.entries(a.aliases).map(([k, v]) => `${k} = ${v.join(' = ')}`).join('. '))}`
    for (const set of a.alias_sets || []) x += `<br>Alias set ${code(set.id)}: ${esc((set.members || []).join(', '))}`
    return x
  }
  out.push(...table(['Axis', 'Members'], axes.map((a) => [axisCell(a), memberCell(a)])))
  return out
}

// ===================================================================
// Block 4 · variables
// ===================================================================
function variablesBlock(map) {
  const { variables, keys, fixedFamilies, axes, AX } = map
  const out = []
  const order = Object.fromEntries(axes.map((a, i) => [a.id, i]))
  const sorted = (list) => [...list].sort((a, b) => order[a.axis] - order[b.axis])
  const shown = variables.filter((v) => v.status !== 'dormant')
  const dormant = variables.filter((v) => v.status === 'dormant')
  out.push(`${s(variables.length, 'variable')}: one table a type, sorted by axis in the order of the catalogue. Dormant variables have a table of their own at the end, and ${s(keys.length, 'key')} that hold no content follow them.`)
  out.push('')
  out.push('How to read a row. **Axis × count** is the number of archetypes that each need their own content. **Units** is written of needed: the count times the forms a variant holds (a tense, a part, a tier) times its alternates (a and b versions of a line). A source that starts with `station` is under `Reading/Database/templates/by_axis/json/`, one that starts with `code` or `engine` is under `Elementum_App/src/`, and an `asset` is under `Elementum_App/public/`.')
  out.push('')
  const unitsCell = (v) => {
    const shape = []
    if (v.forms > 1) shape.push(`${v.forms} forms${v.form_axis && v.form_axis !== 'PART' ? ' by ' + AX[v.form_axis].display : ''}`)
    if (v.alternates > 1) shape.push(`${v.alternates} alternates`)
    const tail = shape.length ? ` (${shape.join(', ')})` : ''
    if (v.per) return `${num(v.units)} a sign${tail}. ${num(v.written)} written over ${s(v.per_written, 'sign')}`
    return `${num(v.written)} of ${num(v.units)}${tail}`
  }
  const srcCell = (v) => esc(sourceLine({ ...v.source, also: null })) + ((v.source.also || []).length ? ` (and ${s(v.source.also.length, 'more home')}, listed below)` : '') + (v.source.twin ? ` Station twin: ${esc(typeof v.source.twin === 'string' ? v.source.twin : sourceLine(v.source.twin))}` : '')
  const flagCell = (v) => v.flags.join(', ') + (v.surface ? `${v.flags.length ? ', ' : ''}surface: ${v.surface}` : '')
  for (const t of TYPES) {
    const list = sorted(shown.filter((v) => v.type === t))
    if (!list.length) continue
    out.push(`#### ${TYPE_NAME[t]} · ${code(t)} · ${s(list.length, 'variable')}`)
    out.push('')
    out.push(TYPE_WHAT[t])
    out.push('')
    if (t === 'metric') {
      const outcomes = (v) => {
        const o = v.outcomes
        const one = (x) => (x.axis
          ? `${AX[x.axis] ? AX[x.axis].display : x.axis} × ${x.count}${x.of ? ` (${x.of})` : ''}`
          : `${x.range || x.of || ''}${x.count ? ` (${x.count} values)` : ''}`)
        return esc(Array.isArray(o) ? o.map(one).join('. ') : o ? one(o) : '')
      }
      out.push(...table(['Variable', 'Name', 'Axis × count', 'What the mark can show', 'Status', 'Source', 'Flags'], list.map((v) => [code(v.id), esc(v.name), code(shownAs(v, map)), outcomes(v), v.status, srcCell(v), flagCell(v)])))
    } else if (t === 'derived') {
      out.push(...table(['Variable', 'Name', 'Axis × count', 'Status', 'Source', 'Flags'], list.map((v) => [code(v.id), esc(v.name), code(shownAs(v, map)), v.status, srcCell(v), flagCell(v)])))
    } else {
      out.push(...table(['Variable', 'Name', 'Axis × count', 'Units', 'Status', 'Source', 'Flags'], list.map((v) => [code(v.id), esc(v.name), code(shownAs(v, map)), unitsCell(v), v.status, srcCell(v), flagCell(v)])))
    }
    out.push('')
  }
  out.push(`#### Dormant · ${s(dormant.length, 'variable')}`)
  out.push('')
  out.push('Written, and unable to show today: the only reader of each is a fallback that cannot fire, because every cell it stands in for is written. A dormant variable is not obsolete, it has no page, and nobody needs to write for it.')
  out.push('')
  out.push(...table(['Variable', 'Type', 'Name', 'Axis × count', 'Units', 'What it waits behind', 'Flags'], sorted(dormant).map((v) => [code(v.id), code(v.type), esc(v.name), code(shownAs(v, map)), unitsCell(v), esc(v.waits_behind), flagCell(v)])))
  out.push('')
  const outside = variables.filter((v) => v.surface || (v.pages || []).every((p) => p === 'guidance.mentor') && (v.pages || []).length)
  if (outside.length) {
    out.push(`#### Met outside a page · ${s(outside.length, 'variable')}`)
    out.push('')
    out.push('A push line is sent as a notification and no page draws it. A Mentor context variable is sent to the model with the reader\'s question and is never drawn: it is bound to the one field "Mentor context" of `guidance.mentor`.')
    out.push('')
    out.push(...table(['Variable', 'Name', 'Axis × count', 'Where a reader meets it'], outside.map((v) => [code(v.id), esc(v.name), code(shownAs(v, map)), v.surface === 'push' ? 'a push notification' : 'the Mentor is sent it'])))
    out.push('')
  }
  const also = variables.filter((v) => (v.source.also || []).length)
  if (also.length) {
    out.push(`#### Words typed in more than one place · ${s(also.length, 'variable')}`)
    out.push('')
    out.push('The map holds one variable for one set of words, whatever the number of copies (ruling 48). The other homes of the same words are listed here. A change made in one home does not reach the others.')
    out.push('')
    out.push(...table(['Variable', 'First home', 'Other homes'], also.map((v) => [code(v.id), esc(sourceLine({ ...v.source, also: null })), esc(v.source.also.join('. '))])))
    out.push('')
  }
  out.push(`#### Keys, not content · ${s(keys.length, 'key')}`)
  out.push('')
  out.push('A station field that only steers a lookup: an id, a tag list, a note the code never prints (ruling 15). Not a variable and not obsolete. Nobody writes content for a key.')
  out.push('')
  out.push(...table(['Key', 'Station path', 'Axis', 'Files', 'What it steers'], keys.map((k) => [code(k.id), esc(k.station_path), code(AX[k.axis] ? AX[k.axis].display : k.axis), num(k.files), esc(k.steers)])))
  out.push('')
  out.push('#### Fixed icons and pictures')
  out.push('')
  out.push('These never change with the chart, so they are not variables. A page counts them under its fixed items.')
  out.push('')
  out.push(...table(['Family', 'Kind', 'Count', 'Where'], [
    ...(fixedFamilies.icons || []).map((f) => [esc(f.name), 'icon', num((f.ids || []).length), code(f.family)]),
    ...(fixedFamilies.images || []).map((f) => [esc(f.family), 'picture', num(f.files || 0), code(f.path)]),
  ]))
  return out
}

// ===================================================================
// Block 5 · pages
// ===================================================================
const companionOf = (area) => PAGE_COMPANIONS.find((c) => c.areas.includes(area))
const anchorOf = (pageId) => pageId.replace(/[^A-Za-z0-9]+/g, '-')
const fileName = (rel) => rel.split('/').pop()

// The index of every page, for REA_03. Each id links to its table in the companion.
function pageIndexBlock(map) {
  const { pages, totals: t } = map
  const out = []
  const files = PAGE_COMPANIONS.map((c) => `[${c.id}](${fileName(c.path)})`).join(', ')
  out.push(`${s(t.pages, 'page')} and ${s(t.fields, 'field')}. The tables of every page, one row a field in the form \`[UI Field] - [Var] - [AXIS] × [Count]\`, are in the generated companion ${files}. They are a file of their own so that each document stays small enough for github.com to render. This index lists every page by area, then in the order of the source. A page id names a page template, not a numbered page: a reading whose page count changes with the chart is one template for each kind of page.`)
  out.push('')
  const seen = new Set()
  for (const p of pages) { const a = anchorOf(p.id); if (seen.has(a)) throw new Error(`two pages share the anchor ${a}`); seen.add(a) }
  out.push(...table(['Area', 'Page', 'Name', 'Kind', 'Tiers', 'Fields', 'Bindings'], pages.map((p) => {
    const c = companionOf(p.area)
    if (!c) throw new Error(`no companion file holds the area ${p.area}`)
    return [AREA_NAME[p.area], `[${code(p.id)}](${fileName(c.path)}#${anchorOf(p.id)})`, esc(p.name), p.kind, p.tiers.map((x) => TIER_NAME[x]).join(', '), num(p.fields.length), num(p.fields.reduce((n, f) => n + f.vars.length, 0))]
  })))
  return out
}

// One companion: a whole document with the tables of the pages of its areas.
function pagesDocument(map, companion) {
  const pages = map.pages.filter((p) => companion.areas.includes(p.area))
  const out = []
  const others = PAGE_COMPANIONS.filter((c) => c !== companion)
  out.push(`# ${companion.id} · ${companion.title}: every page and every field`)
  out.push('')
  out.push(`> **A generated companion of [REA_03](${fileName(REA_03)}), the data variable map.** This file is written whole by \`Elementum_App/tools/build-data-var-map.mjs\` from \`Reading/Database/datamap/pages.json\`. Never edit it: change the source and run the tool. REA_03 holds the law, the flags, the totals, the axis catalogue, the variables, the obsolete list and the index of these pages (M5). The pages are a file of their own so that each document stays small enough for github.com to render.${others.length ? ` The other pages are in ${others.map((c) => `[${c.id}](${fileName(c.path)})`).join(', ')}.` : ''}`)
  out.push('')
  out.push(`<!-- Made from Reading/Database/datamap/ (source hash ${map.hash.slice(0, 12)}). -->`)
  out.push('')
  out.push(`${s(pages.length, 'page')} and ${s(pages.reduce((n, p) => n + p.fields.length, 0), 'field')}, by area, then in the order of the source. A page id names a page template, not a numbered page: a reading whose page count changes with the chart is one template for each kind of page.`)
  out.push('')
  out.push('How to read a table. The first column is the display form `[UI Field] - [Var] - [AXIS] × [Count]`, one row for each variable a field can draw. `(n to write)` means the variable is read for fewer members than its axis holds. `, each year sign` means the line is written again for every year. `no axis` is a derived number or date. A field with more than one row draws them together or picks between them. Where it picks, the last column says when. **From** is the lowest tier that sees the field, and a tier after "locked for" sees a lock in its place. **Marks** holds the flags of the variable, "singleton" for the reader\'s own persistent chart data drawn once, and "all shown" for a set every reader sees whole. A catalogue or an art page lists its singletons first. A field that one tier sees and the same tier meets locked has its reason under the table. The types, the flags and the axes are explained in REA_03.')
  out.push('')
  out.push('## Index of pages')
  out.push('')
  for (const area of companion.areas) {
    const list = pages.filter((p) => p.area === area)
    if (list.length) out.push(`- **${AREA_NAME[area]} (${num(list.length)}).** ${list.map((p) => `[${code(p.id)}](#${anchorOf(p.id)})`).join(', ')}`)
  }
  out.push('')
  const tierCell = (f) => TIER_NAME[f.from] + (f.locked_for.length ? `, locked for ${f.locked_for.map((x) => TIER_NAME[x]).join(' and ')}` : '')
  const fieldTable = (fields, showSingleton) => {
    const anyWhen = fields.some((f) => f.vars.some((e) => e.when))
    const rows = []
    for (const f of fields) {
      for (const e of f.vars) {
        const marks = [...(e.flags || [])]
        if (showSingleton && f.singleton) marks.push('singleton')
        if (f.all_shown) marks.push('all shown')
        rows.push([esc(displayRow(f.field, e, map)), e.type, tierCell(f), marks.join(', '), ...(anyWhen ? [esc(e.when || '')] : [])])
      }
    }
    return table(['Field - Var - Axis × Count', 'Type', 'From', 'Marks', ...(anyWhen ? ['When'] : [])], rows)
  }
  for (const area of companion.areas) {
    const list = pages.filter((p) => p.area === area)
    if (!list.length) continue
    out.push(`## ${AREA_NAME[area]} · ${s(list.length, 'page')}, ${s(list.reduce((n, p) => n + p.fields.length, 0), 'field')}`)
    out.push('')
    for (const p of list) {
      out.push(`<a id="${anchorOf(p.id)}"></a>`)
      out.push('')
      out.push(`### ${code(p.id)} · ${esc(p.name)}`)
      out.push('')
      const fx = p.fixed || {}
      const facts = [cap(p.kind) + ' page', p.tiers.map((x) => TIER_NAME[x]).join(', '), s(p.fields.length, 'field'), `component ${code(p.component)}`]
      if (p.from_code) facts.push('read from the component, not walked')
      if (p.overlay) facts.push('a bar over other pages, never the page on screen')
      out.push(facts.join(' · ') + '.')
      out.push('')
      if (p.note) { out.push(`Note: ${esc(p.note)}`); out.push('') }
      const single = p.fields.filter((f) => f.singleton)
      const rowsOf = (fields) => fields.reduce((n, f) => n + f.vars.length, 0)
      const counted = (fields) => `${s(fields.length, 'field')}${rowsOf(fields) !== fields.length ? `, ${num(rowsOf(fields))} rows` : ''}`
      const listFirst = (p.kind === 'catalogue' || p.kind === 'art') && single.length > 0
      if (!p.fields.length) {
        out.push('No data field: every item on this page is fixed.')
      } else if (listFirst) {
        const rest = p.fields.filter((f) => !f.singleton)
        out.push(`**Singletons: the reader's own persistent data (${counted(single)}).**`)
        out.push('')
        out.push(...fieldTable(single, false))
        if (rest.length) {
          out.push('')
          out.push(`**Every other field (${counted(rest)}).**`)
          out.push('')
          out.push(...fieldTable(rest, false))
        }
      } else {
        if ((p.kind === 'catalogue' || p.kind === 'art') && !/singleton/i.test(p.note || '')) { out.push('No singleton on this page: every field is listed (ruling 36).'); out.push('') }
        out.push(...fieldTable(p.fields, true))
      }
      // A field its own lowest tier also meets locked (ruling 54): the reason is in the field's note, so the note is printed.
      for (const f of p.fields.filter((x) => x.locked_for.includes(x.from))) { out.push(''); out.push(`${TIER_NAME[f.from]} and locked for ${TIER_NAME[f.from]}, the field "${esc(f.field)}": ${esc(f.note || 'no note in the source')}`) }
      out.push('')
      const n = (k) => (fx[k] || []).length
      out.push(`Fixed, the same for every reader: ${s(n('labels'), 'interface label')}, ${s(n('icons'), 'icon')}, ${s(n('images'), 'picture')}, ${s(n('marks'), 'mark')}.`)
      out.push('')
    }
  }
  while (out[out.length - 1] === '') out.pop()
  return out.join('\n') + '\n'
}

// ===================================================================
// Block 6 · obsolete
// ===================================================================
function obsoleteBlock(map) {
  const { obsolete, AX, foldedPages } = map
  const out = []
  out.push(`${s(obsolete.length, 'row')}: what the app holds and the new design does not use. Nothing here is deleted: the content stays where the row says it lives. Grouped by status. Reasons are quoted from the station as written. Nothing in this list is authored further until the owner rules on it.`)
  out.push('')
  out.push(...table(['Status', 'Rows', 'What it means'], OBSOLETE_STATUS.map((k) => [code(k), num(obsolete.filter((o) => o.status === k).length), OBS_WHAT[k]])))
  out.push('')
  const axisOf = (o) => {
    if (!o.axis) return ''
    const d = AX[o.axis] ? AX[o.axis].display : o.axis
    return code(o.count != null ? `${d} × ${o.count}` : d)
  }
  for (const k of OBSOLETE_STATUS) {
    const list = obsolete.filter((o) => o.status === k)
    if (!list.length) continue
    out.push(`#### ${code(k)} · ${s(list.length, 'row')}`)
    out.push('')
    out.push(OBS_WHAT[k])
    out.push('')
    // A group whose rows all give the same reason says it once, above the table.
    const whys = uniq(list.map((o) => o.why))
    const sameWhy = whys.length === 1 && list.length > 3
    const why = (o) => (sameWhy ? '' : esc(o.why)) + (o.retired ? ` Retired ${esc(o.retired)}.` : '') + (o.replaced_by ? ` Replaced by: ${esc(o.replaced_by)}.` : '') + (o.for_the_owner ? ` For the owner: ${esc(o.for_the_owner)}` : '')
    if (sameWhy) { out.push(`Every row: ${esc(whys[0])}`); out.push('') }
    const anyFlags = list.some((o) => (o.flags || []).length)
    // The station files that hold a retired set, by name, so a retired template or cell can be found by its own name.
    const filesOf = (o) => (!o.file_names ? '' : `<br>Files: ${esc(Array.isArray(o.file_names) ? o.file_names.join(', ') : o.file_names)}`)
    out.push(...table(['Id', 'What', 'Axis × count', 'Units', 'Lives in', sameWhy ? 'Retired, and what replaced it' : 'Why, and what replaced it', ...(anyFlags ? ['Flags'] : [])], list.map((o) => [
      code(o.id), o.type ? `${o.what}, ${o.type}` : o.what, axisOf(o), o.units != null ? num(o.units) : '', esc(o.lives_in) + filesOf(o), why(o).trim(),
      ...(anyFlags ? [(o.flags || []).join(', ')] : []),
    ])))
    out.push('')
  }
  if (foldedPages.length) {
    out.push('#### Pages of the census folded into another page')
    out.push('')
    for (const f of foldedPages) out.push(`- ${code(f.id)} is bound once, on ${code(f.into)}. ${esc(f.why)}`)
  }
  while (out[out.length - 1] === '') out.pop()
  return out
}

// ===================================================================
// The block of REA_01's dated section
// ===================================================================
function rea01Block(map) {
  const { axes, varsByAxis, totals: t } = map
  const out = []
  const newAxes = axes.filter((a) => a.flags.includes('NEW_AXIS'))
  const named = axes.filter((a) => a.named_in === 'REA_01')
  const tier = (k) => newAxes.filter((a) => a.new_axis_tier === k)
  out.push(`The map of 2026-12-04 holds ${s(t.axes, 'axis', 'axes')}: ${num(t.axes_by_status.live || 0)} live and ${num(t.axes_by_status.obsolete || 0)} obsolete. ${num(newAxes.length + named.length)} of the live ones had no folder of their own in the station and no name in this document.${named.length ? ` On 2026-12-05 the owner named ${num(named.length)} of them in the table under the taxonomy. ${num(newAxes.length)} are still new.` : ''}`)
  out.push('')
  out.push(`**Axes with content still to write (${num(tier('to_write').length)}).**`)
  out.push('')
  out.push(...table(['Axis', 'Count', 'Name', 'Variables'], tier('to_write').map((a) => [code(a.display), num(a.count), esc(a.name), num((varsByAxis[a.id] || []).length)])))
  out.push('')
  if (tier('to_home').length) {
    out.push(`**Axes that are written and need only a name and a home (${num(tier('to_home').length)}).** ${tier('to_home').map((a) => `${code(a.display)} ${num(a.count)}`).join(', ')}.`)
    out.push('')
  }
  if (named.length) {
    out.push(`**Axes that were written and needed only a name and a home, named on 2026-12-05 (${num(named.length)}).** Each has a row in the table under the taxonomy, "The axes of the map, named on 2026-12-05". Their content stays where it lives.`)
    out.push('')
  }
  out.push(`**Parts and sets of outcomes (${num(tier('part_only').length)}).** ${tier('part_only').map((a) => `${code(a.display)} ${num(a.count)}`).join(', ')}.`)
  out.push('')
  const changed = axes.filter((a) => a.flags.includes('AXIS_CHANGED') && a.status !== 'obsolete')
  out.push(`**Axes this document names that the code now holds differently (${num(changed.length)}).**`)
  out.push('')
  for (const a of changed) out.push(`- ${code(a.display)} × ${num(a.count)}: ${esc(a.flag_note.AXIS_CHANGED)}`)
  out.push('')
  const dead = axes.filter((a) => a.status === 'obsolete')
  out.push(`**Axes the map retires (${num(dead.length)}).** No content of the new design is keyed by them. ${dead.map((a) => `${code(a.display)} ${num(a.count)}`).join(', ')}.`)
  return out
}

// ===================================================================
// The table of REA_01 under the taxonomy: the classes the owner named on 2026-12-05 (Q8, Q26)
// ===================================================================
// One row a class, grouped by kind. Each row says where the content of the class lives today, read from the
// source of each variable keyed by it, and where its card and placeholder templates sit.
export const NAMED_GROUPS = [
  ['primitive', 'Plain classes of the chart'],
  ['compound', 'Compounds of two or three classes'],
  ['computed', 'Outcomes the engine works out'],
  ['calendar', 'Classes of the calendar'],
  ['pair', 'Classes of two charts'],
]
// Where the content of a class lives: each place once, in the order of its variables, five at most.
export function contentHomes(a, vars) {
  const out = []
  if (a.station_folder) out.push(`inside the folder ${code(a.station_folder)}`)
  for (const v of vars) {
    const src = v.source || {}
    const base = String(src.path || '').split('/').pop()
    const place = src.kind === 'station' ? (/^\(not in the station\)/.test(src.path || '') ? 'not in the station yet' : code(src.path))
      : src.kind === 'code' ? `code (${code(base)})`
      : src.kind === 'engine' ? 'the engine (worked out)'
      : src.kind === 'icon' ? 'the icon set'
      : src.kind === 'asset' ? 'picture files'
      : src.kind || 'no source'
    if (!out.includes(place)) out.push(place)
  }
  return out.length > 5 ? `${out.slice(0, 5).join(', ')} and more` : out.join(', ')
}
function rea01NamedBlock(map) {
  const { axes, varsByAxis, AX } = map
  const named = axes.filter((a) => a.named_in === 'REA_01')
  const out = [`${s(named.length, 'class', 'classes')}, in five groups by kind. Each row names the class, its count, what its archetypes are and where its content lives today. The last column is the folder of its card and of one placeholder template for each of its variables, under ${code(`${AXIS_JSON}/`)}. No content moved.`]
  for (const [kind, title] of NAMED_GROUPS) {
    const list = named.filter((a) => a.kind === kind)
    if (!list.length) continue
    out.push('', `**${title} (${num(list.length)}).**`, '')
    out.push(...table(['Axis (archetype class)', 'Count', 'What its archetypes are', 'Where its content lives', 'Card and templates'], list.map((a) => {
      const folder = folderOfAxis(a)
      const parts = (a.of || []).length ? ` (${a.of.map((p) => (AX[p] ? AX[p].display : p)).join(' by ')})` : ''
      return [`**${a.display}**`, `×${num(a.count)}`, `${esc(a.name)}${parts}`, contentHomes(a, varsByAxis[a.id] || []), `[${folder}/](../Database/templates/by_axis/json/${folder}/README.md)`]
    })))
  }
  return out
}

// ===================================================================
// Putting the blocks into the files
// ===================================================================
export function blocks(map) {
  // The block functions write their parts as fourth-level headings. Four blocks sit right under a second-level
  // heading of the document, so their parts are lifted one level. Flags keeps two levels of its own.
  const lift = (lines) => lines.map((l) => (l.startsWith('#### ') ? l.slice(1) : l)).join('\n')
  return {
    headline: headlineBlock(map).join('\n'),
    flags: flagsBlock(map).join('\n'),
    totals: lift(totalsBlock(map)),
    axes: lift(axesBlock(map)),
    variables: lift(variablesBlock(map)),
    pageindex: pageIndexBlock(map).join('\n'),
    obsolete: lift(obsoleteBlock(map)),
    rea01: rea01Block(map).join('\n'),
    rea01_named: rea01NamedBlock(map).join('\n'),
  }
}

const mark = (name, end) => `<!-- GENERATED:datamap:${name} ${end} -->`

// Replaces what sits between the two marks of a block. Throws when a mark is missing or doubled.
export function fill(text, name, body, hash) {
  const a = mark(name, 'START')
  const b = mark(name, 'END')
  const i = text.indexOf(a)
  const j = text.indexOf(b)
  if (i < 0 || j < 0 || j < i) throw new Error(`the marks of the generated block "${name}" are missing or out of order`)
  if (text.indexOf(a, i + 1) >= 0 || text.indexOf(b, j + 1) >= 0) throw new Error(`the marks of the generated block "${name}" are there twice`)
  const note = `<!-- Made by Elementum_App/tools/build-data-var-map.mjs from Reading/Database/datamap/ (source hash ${hash.slice(0, 12)}). Do not edit between the marks. -->`
  return `${text.slice(0, i)}${a}\n${note}\n\n${body}\n\n${text.slice(j)}`
}

// tools/export-reading-templates.mjs parses the table of REA_03 §4b (hand-written, Part B) with the pattern below:
// one row for each ELEMENT·GOD key, four columns, the key bare in the first cell. This writer never makes such a row.
// It refuses to write the document when the rows are not all there, or when a generated block adds one.
const PARSED_ROW = /^\| ([金木水火土]_[一-鿿]{2}) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm
function guardParsedTable(text, map) {
  const want = map.AX.ELEMENT_GOD ? map.AX.ELEMENT_GOD.count : 50
  const keys = [...text.matchAll(PARSED_ROW)].map((m) => m[1])
  const partB = text.indexOf('# Part B')
  const inPartA = [...text.slice(0, partB < 0 ? 0 : partB).matchAll(PARSED_ROW)].length
  if (new Set(keys).size !== want || keys.length !== want || inPartA) {
    throw new Error(`REA_03 §4b must hold ${want} rows of the form "| 金_比肩 | persona | DM element | interaction |" in its hand-written part, and no generated block may hold one. Found ${keys.length} rows, ${new Set(keys).size} different keys, ${inPartA} in Part A. tools/export-reading-templates.mjs parses that table.`)
  }
}

export function outputs(map) {
  const b = blocks(map)
  const out = []
  const docs = [[REA_03, BLOCKS_REA_03], [REA_01, ['rea01_named', 'rea01']]]
  for (const [rel, names] of docs) {
    const file = path.join(REPO_ROOT, rel)
    if (!fs.existsSync(file)) throw new Error(`${rel} is missing`)
    let text = fs.readFileSync(file, 'utf8')
    for (const name of names) text = fill(text, name, b[name], map.hash)
    if (rel === REA_03) guardParsedTable(text, map)
    out.push({ path: rel, content: text })
  }
  for (const c of PAGE_COMPANIONS) out.push({ path: c.path, content: pagesDocument(map, c) })
  return out
}
