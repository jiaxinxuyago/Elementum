// ===================================================================
// ELEMENTUM · the data variable map · the station's views
// ===================================================================
// Brings the map (Reading/Database/datamap/) into the database folders. It writes:
//   by_axis/json/00_AXES.md                          the index of every axis: what exists, what is new
//   by_axis/json/<FOLDER>/README.md                the axis card of each of the 13 station folders
//   by_axis/json/00_NEW_AXES/<TIER>/<AXIS>/README.md the card of each new axis that has no folder yet
//   by_axis/json/00_NAMED/<AXIS>/README.md          the card of each class named in REA_01 that has no station folder
//   by_axis/md/...                                 the same cards and index, for the review view
//   by_variable/00_INDEX.md                          every variable, by type, with its file
//   by_variable/{json,md}/<id>                     a record file for each variable the twin tool has no pivot for
//   by_variable/{json,md}/<key>                    the twin tool's 91 pivots, with a map block added
//   by_axis/{json,md}/<FOLDER>/00_ORE_FILES.md       the station files that hold each retired set of a folder
//   by_axis/json/<folder of the axis>/<variable>.template.json   the placeholder template of each variable,
//                                                  made by tools/datamap/templates.mjs (no md copy: the index
//                                                  00_AXES.md is the view a person reads)
//   by_axis/{json,md}/00_NO_AXIS/README.md         the card of the folder that holds the templates of the facts keyed by no axis
//
//   import { outputs } from './datamap/stationViews.mjs'
//   outputs(map)            gives [{ path, content }], paths relative to the repo root
//   writeStationViews()     loads the map and writes them (the last step of build-template-twins.mjs)
//
// What it reads: the map it is given, the station JSON (to list the text of a templated family
// row by row), and the pivot files the twin tool has just written (to add the map block).
// It holds no date and no machine path, so the same map and the same station give the same files.
// An output that reads the station carries `station: true`: a record that repeats the text of a
// TEMPLATED file, a pivot with its block, and 00_ORE_FILES.md. The map tool writes those and does not check them,
// so a station edit with no twin run never turns `npm run check` red. Every other output (the
// cards, 00_AXES.md, 00_INDEX.md, the records of metrics, icons, pictures, code text and planned
// variables) is made from the four source files alone and is checked.
// It never writes a station JSON file under by_axis/json/<FOLDER>/. The one JSON it writes there is a placeholder
// template, whose name ends in .template.json, and a reader of the station skips that name.
// A template is compared by --check, but never against the station of today: it is compared with what the map
// asks of it for the station keys it points at. A change of words in the station never changes a template. A
// station key added, removed or renamed leaves a template behind, which is a warning and never a failure, and
// the next run of the map tool or of the twin tool writes it again.
// A pivot file keeps every key and every line the twin tool wrote. The block is added, nothing is taken out.
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dueLeftOf, dueOfSign, notDueOf, signsDueWords } from './load.mjs'
import { isRecorded, readWritten, recordWritten, handChange, heldLines, keepCopy, HELD_HEAD, HELD_WHAT_TO_DO } from './written.mjs'
import { buildTemplates, explainTemplate, folderOfAxis, HOLD_HEAD, holdLines, isTemplateFile, readStray, NAMED_DIR, NEW_AXES_DIR, NO_AXIS_DIR, PARKED_CURE, slug, TEMPLATE_SUFFIX, TIER_DIR, WHAT_TO_DO } from './templates.mjs'

export { NEW_AXES_DIR, TIER_DIR, slug }

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '../../..')
const SOURCE = 'Reading/Database/datamap'
const TPL = 'Reading/Database/templates'
const AXIS_JSON = `${TPL}/by_axis/json`
const AXIS_MD = `${TPL}/by_axis/md`
const VAR_DIR = `${TPL}/by_variable`

// Where a new axis keeps its card until it has a station folder of its own: NEW_AXES_DIR and TIER_DIR,
// held in templates.mjs with the one rule that gives the folder of an axis.
const TIER_MARK = { to_write: 'NEW AXIS, CONTENT TO WRITE', to_home: 'NEW AXIS, WRITTEN, NEEDS A HOME', part_only: 'NEW AXIS, A PART OR A SET' }
const TIER_STATE = { to_write: 'NEW, to write', to_home: 'NEW, to home', part_only: 'NEW, part or set' }

const BANNER = '> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.'
const COUNT_NOTE = 'Written and missing are the map\'s own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.'
const RECORD_NOTE = 'GENERATED from the data variable map (Reading/Database/datamap). Do not hand-edit. Change the map, then run node tools/build-template-twins.mjs.'
const BLOCK_START = '<!-- GENERATED:datamap:variable START -->'
const BLOCK_END = '<!-- GENERATED:datamap:variable END -->'
// The map block also goes into the JSON of a pivot, as the key `map`, set before `axes`. No code and no
// tool of Elementum_App reads by_variable/json (checked 2026-12-04: the only reader in the repo is a past
// inventory script, and it reads the key `axes`). Set this to false to keep the block in the markdown only.
const PIVOT_JSON_BLOCK = true

// The words the folder STEM_BAND_PATTERN carried before its card (the plan keeps them).
const STEM_BAND_PATTERN_EARLIER = [
  '# STEM_BAND_PATTERN ×150 — HELD (owner 2026-07-30)',
  '',
  'This axis is parked until its data ruling. Existing data at this grain: 15 hand-authored `yourNature.desc` variants (庚 only) in `Elementum_App/src/content/stemVariants.js` — they enter as candidates when the axis is ruled.',
]

// What the old map named: every variable that a table of REA_03 names, in the copy archived on
// 2026-12-04 (Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md). Derived by
// script from the backticked names in its table rows, sections 3 to 9 and 11. Nine ids are there
// under an older name: condition_term (CONDITION.term), approach_verb (REMEDY.term), stem_painting
// (image.stem_medallion), glossary_body (code.journeyData.words_sheet), elementIntro.punch
// (the STEM_CARD_DATA intro), pillars (derived.birth_chart), the stem-literacy line (derived.dm_name),
// and the name metadata of the TG_PATTERN row (name_zh, name_en). Every other variable is new since
// the Beta 1 design. The old map is frozen, so these lists do not change.
const OLD_MAP_KEYS = new Set(['CONDITION.defline', 'CONDITION.fold_verdict', 'CONDITION.appr_tail', 'CONDITION.term', 'REMEDY.term', 'ELEMENT_GOD.adj_chips', 'ELEMENT_GOD.fn_reading', 'ELEMENT_PAIR.mechanism', 'ELEMENT_PAIR.function', 'ELEMENT_PAIR.cta_verdict', 'ELEMENT_PAIR.carry', 'ELEMENT_PAIR.carry_yin', 'GOD.persona_name', 'GOD.adj_catalyst', 'GOD.adj_friction', 'POSITION.term', 'POSITION.term_zh', 'POSITION.domains', 'STEM.archetype_name', 'STEM.manifesto', 'STEM.inscription', 'STEM.stem_keywords', 'STEM.dm_claims', 'STEM.dm_mechanism', 'STEM.gifts', 'STEM.shadows', 'STEM.yourNature_desc', 'STEM.dm_overview', 'STEM_BAND.yourNature_desc', 'TG_PATTERN.fused_line', 'TG_PATTERN.name_zh', 'TG_PATTERN.name_en', 'image.stem_seal', 'image.stem_medallion', 'code.facesContent.PERSONA_READING', 'code.archetypeSource.STEM_CARD_DATA.elementIntro', 'code.journeyData.words_sheet', 'derived.birth_chart', 'derived.dm_name'])
// The templated files the old map names (section 5). A variable held in one of them is not new.
const OLD_MAP_TEMPLATED = new Set(['tpl_carry_lead', 'tpl_carry_row', 'tpl_cast_line', 'tpl_core_energy_line', 'tpl_core_own_element', 'tpl_core_seal_explainer', 'tpl_cycle_line', 'tpl_dm_prescription', 'tpl_dx_line', 'tpl_element_verdict', 'tpl_hour_chip', 'tpl_pattern_conclusion', 'tpl_pill_title', 'tpl_pool_bridge', 'tpl_pool_note', 'tpl_presence_frames', 'tpl_relation_row', 'tpl_rx_ribbon', 'tpl_share_coreline', 'tpl_verdict_line'])

const TYPE_GROUPS = [
  { name: 'Text', types: ['text.teaser', 'text.reading', 'text.vocab', 'text.template'] },
  { name: 'Metrics', types: ['metric'] },
  { name: 'Icons', types: ['icon'] },
  { name: 'Pictures', types: ['image'] },
  { name: 'Derived facts', types: ['derived'] },
]
const TYPE_ORDER = ['text.teaser', 'text.reading', 'text.vocab', 'text.template', 'metric', 'icon', 'image', 'derived']
const TYPE_NAME = { 'text.teaser': 'Teaser text', 'text.reading': 'Reading text', 'text.vocab': 'Vocabulary', 'text.template': 'Sentence patterns', metric: 'Metrics', icon: 'Icons', image: 'Pictures', derived: 'Derived facts' }
const SIGN = /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/
// The twelve branches as the station keys spell them (the station has no branch files to read them from).
const BRANCH_PINYIN = { zi: '子', chou: '丑', yin: '寅', mao: '卯', chen: '辰', si: '巳', wu: '午', wei: '未', shen: '申', you: '酉', xu: '戌', hai: '亥' }

// ---- small helpers -------------------------------------------------
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ')
const tick = (s) => `\`${String(s).replace(/`/g, "'")}\``
const num = (n) => Number(n).toLocaleString('en-US')
const plural = (n, one, many) => `${num(n)} ${n === 1 ? one : many}`
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map((c) => (c === '' || c === null || c === undefined ? ' ' : c)).join(' | ')} |`)]
const fileText = (lines) => lines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')

// The file name of a variable's record is slug(id): the id with its separators made plain (templates.mjs).
// The part of the axis index that counts what writers have filled. It changes when a writer fills a slot, so
// --check does not compare it: a filled slot is counted and never fails.
const FILLED_START = '<!-- GENERATED:datamap:filled START -->'
const FILLED_END = '<!-- GENERATED:datamap:filled END -->'
export const withoutFilled = (text) => { const a = text.indexOf(FILLED_START); const b = text.indexOf(FILLED_END); return a >= 0 && b > a ? text.slice(0, a) + text.slice(b) : text }

// ---- the source, when the loader of Phase 3 is not there -----------
export function readSource(root = REPO_ROOT) {
  const read = (f) => JSON.parse(fs.readFileSync(path.join(root, SOURCE, f), 'utf8'))
  const a = read('axes.json')
  const v = read('variables.json')
  return { axes: a.axes || [], axisAliases: a.aliases || {}, variables: v.variables || [], keys: v.keys || [], pages: read('pages.json').pages || [], obsolete: read('obsolete.json').obsolete || [] }
}

function contextOf(map) {
  const c = { axes: map.axes, variables: map.variables, keys: map.keys || [], pages: map.pages, obsolete: map.obsolete, AX: {}, VAR: {}, varsByAxis: {}, perByAxis: {}, fieldsByVar: {}, obsByAxis: {}, partOf: {} }
  for (const a of c.axes) c.AX[a.id] = a
  for (const v of c.variables) {
    c.VAR[v.id] = v
    ;(c.varsByAxis[v.axis] ||= []).push(v)
    if (v.per) (c.perByAxis[v.per] ||= []).push(v)
  }
  for (const p of c.pages) for (const f of p.fields) for (const b of f.vars) (c.fieldsByVar[b.var] ||= []).push({ page: p, field: f, binding: b })
  for (const o of c.obsolete) if (o.axis) (c.obsByAxis[o.axis] ||= []).push(o)
  // The station keys the twin tool pivots, told from the map alone: key -> [{ folder, kind, status }].
  // Every registry key of the station is a live variable, an obsolete row or a key of the map.
  const pin = (h, kind, status) => { if (h) (c.pivot[h.key] ||= []).push({ folder: h.folder, kind, status }) }
  c.pivot = {}
  for (const v of c.variables) for (const h of registryHomes(v)) pin(h, 'variable', v.status)
  for (const o of c.obsolete) pin(stationKeyOf(o.lives_in), 'obsolete', o.status)
  for (const k of c.keys) pin(stationKeyOf(k.station_path), 'key', k.status)
  return c
}

// ---- the station, read only by the outputs that carry `station: true` ----
function stationOf(root) {
  const dir = path.join(root, AXIS_JSON)
  const tpl = {}
  const folders = {}
  let hanzi = null
  const st = {
    // the candidates of a TEMPLATED file, or null when the file is not there
    templated(file) {
      if (!(file in tpl)) {
        const fp = path.join(dir, 'TEMPLATED', `${file}.json`)
        tpl[file] = fs.existsSync(fp) ? (JSON.parse(fs.readFileSync(fp, 'utf8')).candidates || {}) : null
      }
      return tpl[file]
    },
    // every JSON file of a station folder, by name
    files(folder) {
      if (!(folder in folders)) {
        const d = path.join(dir, folder)
        folders[folder] = fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.json') && !isTemplateFile(f)).sort().map((name) => ({ name, json: JSON.parse(fs.readFileSync(path.join(d, name), 'utf8')) })) : []
      }
      return folders[folder]
    },
    // the file name of a stem or a god -> its sign (jia -> 甲, bijian -> 比肩)
    get hanzi() {
      if (!hanzi) {
        hanzi = {}
        for (const folder of ['STEM', 'GOD']) for (const f of st.files(folder)) if (typeof f.json.key === 'string') hanzi[f.name.slice(0, -5)] = f.json.key
      }
      return hanzi
    },
  }
  return st
}

// A registry key of the station that a variable is, or that is its unread twin: [{ folder, key }].
function registryHomes(v) {
  const out = []
  for (const s of [v.source, v.source && v.source.twin]) {
    if (!s || s.kind !== 'station') continue
    const f = /^([A-Z_]+)\//.exec(s.path || '')
    const k = /^candidates\.([A-Za-z0-9_]+)$/.exec(s.key || '')
    if (f && k && f[1] !== 'TEMPLATED') out.push({ folder: f[1], key: k[1] })
  }
  return out
}
const stationKeyOf = (text) => {
  const m = /^([A-Z_]+)\/[^ ]+ · candidates\.([A-Za-z0-9_]+)/.exec(text || '')
  return m && m[1] !== 'TEMPLATED' ? { folder: m[1], key: m[2] } : null
}
// The pivot file a variable sits in, or null when the twin tool writes none for it. Told from the
// map alone: a variable whose source, or unread twin, is a registry key of a station folder.
function pivotOf(v) {
  const h = registryHomes(v)[0]
  return h ? h.key : null
}
const templatedFile = (v) => {
  const m = v.source && v.source.kind === 'station' ? /^TEMPLATED\/([A-Za-z0-9_]+)\.json$/.exec(v.source.path || '') : null
  return m ? m[1] : null
}

// ---- the text of a templated family, row by row --------------------
function flatRows(value, prefix = []) {
  if (value === null || value === undefined) return []
  if (typeof value !== 'object') return [{ path: prefix, text: String(value) }]
  const entries = Array.isArray(value) ? value.map((x, i) => [String(i + 1), x]) : Object.entries(value)
  return entries.flatMap(([k, x]) => flatRows(x, [...prefix, k]))
}

// Which unit keys of a templated file belong to which variable. A key goes to the variable whose
// name is the longest leading part of it. What is left of a split family goes to the one child
// that no key names (tpl_almanac · TEMPLATED · head.lead).
function unitFamilies(file, vars, units) {
  const out = {}
  const names = vars.map((v) => {
    const name = v.id.slice(file.length + 3)
    const j = name.indexOf(' · ')
    return { v, kind: j >= 0 ? name.slice(0, j) : null, segs: (j >= 0 ? name.slice(j + 3) : name).split('.') }
  })
  for (const n of names) out[n.v.id] = []
  const left = []
  for (const [key, text] of Object.entries(units)) {
    const i = key.indexOf(' · ')
    const head = i >= 0 ? key.slice(0, i).split(' ') : []
    const kind = i >= 0 ? head[0] : null
    const segs = (i >= 0 ? key.slice(i + 3) : key).split('.')
    const idSegs = i >= 0 && kind !== 'TEMPLATED' && kind !== 'PUSH' && head.length > 1 ? head.slice(1).join(' ').split('.') : []
    let best = null
    for (const n of names) {
      if (n.kind !== kind || n.segs.length > segs.length || !n.segs.every((s, x) => s === segs[x])) continue
      if (!best || n.segs.length > best.segs.length) best = n
    }
    if (best) out[best.v.id].push({ key, path: [...idSegs, ...segs.slice(best.segs.length)], text: String(text) })
    else left.push({ key, kind, segs, idSegs, text: String(text) })
  }
  const named = new Set(Object.keys(out).filter((id) => out[id].length))
  for (const r of left) {
    const family = `${file} · ${r.kind ? `${r.kind} · ` : ''}${r.segs[0]}`
    const heirs = vars.filter((v) => v.split_of === family && !named.has(v.id))
    if (heirs.length === 1) out[heirs[0].id].push({ key: r.key, path: [...r.idSegs, ...r.segs.slice(1)], text: r.text })
  }
  return out
}

function stationRowsOf(v, c, st) {
  const file = templatedFile(v)
  if (!file || v.status === 'planned') return null
  const cand = st.templated(file)
  if (!cand) return null
  if (cand.units && typeof cand.units === 'object') {
    const fam = (st.families ||= {})[file] ||= unitFamilies(file, c.variables.filter((x) => templatedFile(x) === file), cand.units)
    return { file, rows: fam[v.id] || [] }
  }
  const name = v.id.slice(file.length + 3)
  return { file, rows: flatRows(cand[name]).map((r) => ({ key: [name, ...r.path].join('.'), path: r.path, text: r.text })) }
}

// The members of an axis as a list: the list the map holds, or, where the map holds a rule, the
// plain product of its parts or the run 1 to n, taken only when it gives the count and the samples.
function memberList(axis, c) {
  if (Array.isArray(axis.members)) return { list: axis.members.map(String), by: 'list' }
  const sample = (axis.members_sample || []).map(String)
  if (!sample.length) return null
  const parts = (axis.of || []).map((p) => c.AX[p])
  let list = null
  if (parts.length > 1 && parts.every((p) => p && Array.isArray(p.members))) list = parts.reduce((acc, p) => acc.flatMap((x) => p.members.map((m) => (x ? `${x}_${m}` : String(m)))), [''])
  else if (!parts.length && sample.every((x) => /^\d+$/.test(x))) list = Array.from({ length: axis.count }, (_, i) => String(i + 1))
  if (!list || list.length !== axis.count || !sample.every((x) => list.includes(x))) return null
  return { list, by: parts.length ? 'the product of its parts' : 'the run 1 to n' }
}

// The other spellings of a member, for an axis and every part it is made of: a lower-case alias -> the members it can stand for.
function aliasesOf(axis, c, st, seen = new Set(), out = {}) {
  if (!axis || seen.has(axis.id)) return out
  seen.add(axis.id)
  const add = (alias, member) => { (out[String(alias).toLowerCase()] ||= new Set()).add(String(member).toLowerCase()) }
  for (const [member, list] of Object.entries(axis.aliases || {})) for (const a of list) add(a, member)
  if (axis.id === 'STEM' || axis.id === 'GOD') for (const [name, sign] of Object.entries(st.hanzi)) if ((axis.members || []).includes(sign)) add(name, sign)
  if (axis.id === 'BRANCH') for (const [name, sign] of Object.entries(BRANCH_PINYIN)) add(name, sign)
  for (const p of axis.of || []) aliasesOf(c.AX[p], c, st, seen, out)
  return out
}

// Hang each station row on the member of the axis it is written for. Gives null when the rows do
// not sort cleanly onto the members: the file then lists the rows by their station key.
function membersWithRows(v, axis, rows, c, st) {
  const all = memberList(axis, c)
  if (!all || !rows.length) return null
  const alias = aliasesOf(axis, c, st)
  const byName = new Map(all.list.map((m) => [m.toLowerCase(), m]))
  const got = new Map(all.list.map((m) => [m, []]))
  for (const r of rows) {
    const segs = v.per ? r.path.filter((s) => !SIGN.test(s)) : r.path
    const sign = v.per ? (r.path.find((s) => SIGN.test(s)) || null) : null
    let hit = null
    let hitLen = 0
    let clash = false
    const walk = (i, used, parts) => {
      if (parts.length) {
        const m = byName.get(parts.join('_'))
        if (m && used.length >= hitLen) {
          if (used.length > hitLen) { hit = { member: m, used: [...used] }; hitLen = used.length; clash = false } else if (hit.member !== m) clash = true
        }
      }
      if (parts.length >= 4) return
      for (let j = i; j < segs.length; j++) {
        const low = segs[j].toLowerCase()
        for (const form of new Set([low, ...(alias[low] || [])])) walk(j + 1, [...used, j], [...parts, form])
      }
    }
    if (all.list.length === 1) hit = { member: all.list[0], used: [] }
    else if (all.by === 'the run 1 to n') hit = byName.has(segs[0]) ? { member: segs[0], used: [0] } : null
    else walk(0, [], [])
    if (!hit || clash) return null
    const form = segs.filter((_, j) => !hit.used.includes(j)).join('.')
    got.get(hit.member).push({ key: r.key, ...(sign ? { sign } : {}), ...(form ? { form } : {}), text: r.text })
  }
  const empty = all.list.filter((m) => !got.get(m).length).length
  const leftOut = v.to_write ? axis.count - v.to_write : 0
  // A variable the map calls whole must show every member written. If it does not, the rows did not sort: list them by key.
  if (!v.per && v.status !== 'partial' && empty > leftOut) return null
  return all.list.map((m) => {
    const lines = got.get(m)
    return { member: m, state: lines.length ? 'written' : v.status === 'partial' ? 'missing: to be written' : (v.to_write ? 'not written for (see to_write in the record)' : 'not written'), lines }
  })
}

// One row a member for a variable that holds no station text: what stands for each member today.
function memberStates(v, axis, c) {
  const all = memberList(axis, c)
  if (!all) return null
  let state
  if (v.type === 'metric') state = 'computed by the engine, never written'
  else if (v.type === 'derived') state = 'worked out from the chart, never written'
  // a planned variable with lines written so far (B32) has no one state for every member: the record says the count
  else if (v.status === 'planned' && v.written > 0) return null
  else if (v.status === 'planned') state = 'missing: to be written'
  else if (v.written >= v.units && !v.to_write) state = v.type === 'icon' ? 'drawn' : v.type === 'image' ? 'painted' : 'written'
  else return null
  return all.list.map((m) => ({ member: m, state, lines: [] }))
}

// ---- what a variable looks like in every file ----------------------
const shown = (v) => v.shown_as || (v.axis === 'NONE' ? 'no axis' : `${v.axis} × ${v.count}`)
const isNew = (v) => {
  const file = /^(tpl_[a-z_]+) · /.exec(v.id)
  if (file) return !OLD_MAP_TEMPLATED.has(file[1]) || v.status === 'planned'
  return !OLD_MAP_KEYS.has(v.id)
}
function missingOf(v) {
  if (v.type === 'metric' || v.type === 'derived') return null
  if (v.per) return null
  return Math.max(0, (v.units || 0) - (v.written || 0))
}
const writtenCell = (v) => (v.type === 'metric' ? 'computed' : v.type === 'derived' ? 'worked out' : v.per ? `${num(v.written)} over ${plural(v.per_written, 'year sign', 'year signs')}` : num(v.written))
// A variable keyed by the calendar alone (a year sign, a world year) is due one sign or one entry a year.
// Its missing cell says so, and never prints the whole class less what is written, which reads as a backlog.
const YEAR_AXES = ['JIAZI', 'WORLD_YEAR'] // the same two as YEAR_AXES in load.mjs
const missingCell = (v) => {
  const m = missingOf(v)
  if (v.per) return `one sign a year (${v.per_written} of ${v.per_count} written${v.per_next_sign ? `. ${v.per_next_sign} is due next: ${num(dueLeftOf(v))} to write` : ''})`
  if (m !== null && m > 0 && YEAR_AXES.includes(v.axis)) {
    const aYear = v.forms * v.alternates
    return `${num(aYear)} due each year (${plural(Math.round(v.written / aYear), 'year', 'years')} written)`
  }
  return m === null ? ' ' : num(m)
}
function livesToday(v, folder) {
  const s = v.source || {}
  const key = String(s.key || '').replace(/^candidates\./, '')
  let text
  if (s.kind === 'station') {
    if (/^\(not in the station\)/.test(s.path || '')) text = `not in the station yet (${key})`
    else if (folder && (s.path || '').startsWith(`${folder}/`)) text = `this folder: ${tick(s.path)}, key ${tick(key)}`
    else text = `station: ${tick(s.path)}, key ${tick(key)}`
  } else if (s.kind === 'code') text = `code: ${tick(`src/${s.path}`)}, ${key}`
  else if (s.kind === 'engine') text = `engine: ${tick(`src/${s.path}`)}, ${tick(key)}`
  else if (s.kind === 'icon') text = `icons: ${/\//.test(s.path || '') ? tick(`src/${s.path}`) : s.path}, ${key}`
  else if (s.kind === 'asset') text = `picture files: ${tick(`public${s.path}`)}`
  else text = `${s.kind}: ${s.path}`
  if (s.twin) text += `. Station twin no code reads: ${tick(s.twin.path)}, key ${tick(String(s.twin.key || '').replace(/^candidates\./, ''))}`
  if (s.also && s.also.length) text += `. Also in: ${s.also.join('. ')}`
  return text
}
const homeKind = (v) => {
  const s = v.source || {}
  if (s.kind === 'station') return /^\(not in the station\)/.test(s.path || '') ? 'not in the station yet' : tick(s.path)
  return { code: 'code', engine: 'the engine (computed)', icon: 'the icon set', asset: 'picture files' }[s.kind] || s.kind
}

// The plain record of a variable, for a JSON file.
const RECORD_KEYS = ['id', 'type', 'name', 'axis', 'count', 'shown_as', 'to_write', 'to_write_note', 'per', 'per_count', 'per_written', 'per_signs_written', 'per_due_next', 'per_next_sign', 'forms', 'form_axis', 'alternates', 'units', 'units_reason', 'written', 'written_note', 'written_unreachable', 'status', 'waits_behind', 'surface', 'ruling', 'outcomes', 'picked_by', 'fallback', 'files_on_disk', 'source', 'flags', 'flag_note', 'notes', 'pages']
function recordOf(v) {
  const out = {}
  for (const k of RECORD_KEYS) {
    if (!(k in v)) continue
    out[k] = v[k]
    if (k === 'written') { const m = missingOf(v); if (m !== null) out.missing = m }
  }
  out.new_since_beta1 = isNew(v)
  return out
}
function fieldsOf(v, c) {
  return (c.fieldsByVar[v.id] || []).map(({ page, field, binding }) => ({
    page: page.id,
    field: field.field,
    shown: `${field.field} - ${v.id} - ${shown(v)}`,
    type: binding.type,
    from: field.from,
    ...(field.locked_for && field.locked_for.length ? { locked_for: field.locked_for } : {}),
    ...(field.singleton ? { singleton: true } : {}),
    ...(field.all_shown ? { all_shown: true } : {}),
    ...(binding.when ? { when: binding.when } : {}),
    flags: binding.flags || [],
  }))
}
function recordTable(v, c) {
  const rows = [
    ['Variable', tick(v.id)],
    ['Name', esc(v.name)],
    ['Type', v.type],
    ['Axis and count', esc(shown(v))],
  ]
  const ax = c.AX[v.axis]
  if (ax && v.axis !== 'NONE') rows.push(['Axis', `${tick(ax.id)}: ${esc(ax.name)} (${ax.kind})`])
  if (v.to_write) rows.push(['To write', `${num(v.to_write)} of ${num(v.count)} members. ${esc(v.to_write_note || '')}`])
  if (v.per) rows.push(['Each year sign', `Written again for each sign of ${tick(v.per)} × ${v.per_count}. Signs written: ${(v.per_signs_written || []).join(', ') || 'none'} (${v.per_written}). ${esc(v.per_due_next || '')}${v.per_next_sign ? ` The next sign due is ${v.per_next_sign}: ${num(dueLeftOf(v))} to write, each with an empty slot in the placeholder template.` : ''}`])
  rows.push(['Forms', `${v.forms}${v.form_axis ? ` (${tick(v.form_axis)})` : ''}`])
  rows.push(['Alternates', String(v.alternates)])
  rows.push(['Units', `${num(v.units)}${v.per ? ' for one year sign' : ''}${v.units_reason ? `. ${esc(v.units_reason)}` : ''}`])
  rows.push(['Written', `${writtenCell(v)}${v.written_note ? `. ${esc(v.written_note)}` : ''}`])
  const m = missingOf(v)
  if (m !== null) rows.push(['Missing', num(m)])
  rows.push(['Status', `${v.status}${v.waits_behind ? `. Waits behind ${esc(v.waits_behind)}` : ''}`])
  if (v.ruling) rows.push(['Ruling', esc(v.ruling)])
  if (v.surface) rows.push(['Surface', `${esc(v.surface)} (met outside a page)`])
  if (v.outcomes) rows.push(['Outcomes', [].concat(v.outcomes).map((o) => `${o.axis ? `${tick(o.axis)} × ${o.count}` : esc(o.range || '')}${o.of ? ` (${esc(o.of)})` : ''}${o.note ? ` (${esc(o.note)})` : ''}`).join(', ')])
  if (v.picked_by) rows.push(['Picked by', esc(v.picked_by)])
  if (v.fallback) rows.push(['Fallback', esc(v.fallback)])
  rows.push(['Lives today', esc(livesToday(v, null))])
  rows.push(['New since the Beta 1 design', isNew(v) ? 'yes: the old map did not hold it' : 'no: the old map named it'])
  rows.push(['Flags', v.flags && v.flags.length ? v.flags.map((f) => `${tick(f)}: ${esc((v.flag_note || {})[f] || '')}`).join('<br>') : 'none'])
  if (v.notes) rows.push(['Notes', esc(v.notes)])
  return table([' ', ' '], rows)
}
function fieldLines(v, c) {
  const list = fieldsOf(v, c)
  if (!list.length) return [v.surface ? `No page draws it. It is met on the surface ${tick(v.surface)}.` : v.status === 'dormant' ? 'No field draws it today: it is dormant.' : 'No field draws it yet.']
  const out = ['Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.', '']
  for (const f of list) {
    const marks = [`from ${f.from}`, f.singleton ? 'singleton' : null, f.all_shown ? 'all shown' : null, ...(f.flags || [])].filter(Boolean).join(', ')
    out.push(`- ${tick(f.page)}: ${esc(f.shown)} (${f.type}, ${marks})${f.when ? `. When: ${esc(f.when)}` : ''}`)
  }
  return out
}

// ---- a by-variable record file (a variable the twin tool has no pivot for) ----
function recordFile(v, c, st) {
  const axis = c.AX[v.axis] || { id: v.axis, name: '', kind: '', count: v.count }
  const station = stationRowsOf(v, c, st)
  const members = station ? membersWithRows(v, axis, station.rows, c, st) : (v.axis === 'NONE' ? null : memberStates(v, axis, c))
  const names = axis.member_names || {}
  const json = { $variable: v.id, generated_note: RECORD_NOTE, map: recordOf(v), fields: fieldsOf(v, c) }
  const all = memberList(axis, c)
  json.axis = { id: axis.id, display: axis.display, name: axis.name, kind: axis.kind, count: axis.count, ...(Array.isArray(axis.members) ? { members: axis.members } : { members_rule: axis.members_rule, members_sample: axis.members_sample, ...(all ? { members_listed_by: all.by } : {}) }) }
  if (members) json.members = members.map((m) => ({ member: m.member, ...(names[m.member] ? { name: names[m.member] } : {}), state: m.state, ...(m.lines.length ? { lines: m.lines } : {}) }))
  if (station && !members) json.station_rows = station.rows.map((r) => ({ key: r.key, text: r.text }))

  const L = [`# ${tick(v.id)}  ·  by-variable record`, '', BANNER, '', COUNT_NOTE, '', '## In the data variable map', '', ...recordTable(v, c), '', '## Fields that draw it', '', ...fieldLines(v, c), '']
  if (v.axis !== 'NONE') {
    L.push(`## Members of ${axis.display || axis.id} × ${axis.count}`, '')
    if (members) {
      const withText = members.some((m) => m.lines.length)
      const how = all && all.by !== 'list' ? ` The map holds the rule of this class (${esc(axis.members_rule || '')}). The members are listed here by ${all.by}.` : ''
      if (station) L.push(`One row a member.${how} The text is read from the station file ${tick(`TEMPLATED/${station.file}.json`)}, which stays the place to edit it.`, '')
      else L.push(`One row a member.${how}`, '')
      if (withText) {
        const signs = members.some((m) => m.lines.some((l) => l.sign))
        const head = ['Member', 'State', ...(signs ? ['Year sign'] : []), 'Form', 'Station key', 'Text']
        const rows = []
        for (const m of members) {
          const label = `${tick(m.member)}${names[m.member] ? ` ${esc(names[m.member])}` : ''}`
          if (!m.lines.length) rows.push([label, m.state, ...(signs ? [' '] : []), ' ', ' ', ' '])
          for (const l of m.lines) rows.push([label, m.state, ...(signs ? [l.sign || ' '] : []), l.form ? tick(l.form) : ' ', tick(l.key), esc(l.text)])
        }
        L.push(...table(head, rows), '')
      } else {
        const named = members.some((m) => names[m.member])
        L.push(...table(['Member', ...(named ? ['Name'] : []), 'State'], members.map((m) => [tick(m.member), ...(named ? [esc(names[m.member] || '')] : []), m.state])), '')
      }
    } else {
      if (Array.isArray(axis.members)) L.push(`Members: ${axis.members.map((m) => tick(m)).join(', ')}.`, '')
      else L.push(`The map holds the rule of this class and no list: ${esc(axis.members_rule || '')}.${axis.members_sample && axis.members_sample.length ? ` Samples: ${axis.members_sample.map((m) => tick(m)).join(', ')}.` : ''}`, '')
      if (station) {
        L.push(`### Station rows (${num(station.rows.length)})`, '', `The rows of this family in ${tick(`TEMPLATED/${station.file}.json`)}, by station key. This page is a read-only view: the rows are edited in the md twin of that file, [${tick(`TEMPLATED/${station.file}.md`)}](../../by_axis/md/TEMPLATED/${encodeURI(station.file)}.md), and synced with ${tick('node tools/sync-md-to-station.mjs')} (owner Q37).`, '')
        if (station.rows.length) L.push(...table(['Station key', 'Text'], station.rows.map((r) => [tick(r.key), esc(r.text)])), '')
      } else if (v.status === 'planned' && v.written > 0) L.push(`Written so far: ${num(v.written)} of ${num(v.units)} units, in the station file ("Lives today" above). They stay out of the content file until the variable is live. The other ${num(v.units - v.written)} are to be written, each in its row marked to write of the md twin.`, '')
      else if (v.status === 'planned') L.push(`Nothing is written yet. All ${num(v.units)} units are to be written.`, '')
      else if (v.type === 'metric') L.push('The engine computes it for each member. Nothing is written.', '')
      else if (v.type === 'derived') L.push('It is worked out from the chart. Nothing is written.', '')
      else L.push(`Written: ${writtenCell(v)} of ${num(v.units)} units. The content is not station text, so it is not listed here. See "Lives today" above.`, '')
    }
  } else L.push('## Members', '', 'No axis: a free number, date or fact. Nothing is written for it.', '')
  return { json: JSON.stringify(json, null, 2) + '\n', md: fileText(L), station: Boolean(templatedFile(v) && v.status !== 'planned') }
}

// ---- the map block of a pivot file the twin tool writes ------------
function pivotRecords(key, folders, c) {
  const out = []
  for (const folder of folders) {
    const id = `${folder}.${key}`
    const vars = c.variables.filter((v) => registryHomes(v).some((h) => h.folder === folder && h.key === key))
    for (const v of vars) out.push({ station_key: id, kind: 'variable', record: recordOf(v), fields: fieldsOf(v, c), v })
    for (const o of c.obsolete) { const k = stationKeyOf(o.lives_in); if (k && k.folder === folder && k.key === key) out.push({ station_key: id, kind: 'obsolete', record: { id: o.id, status: o.status, type: o.type, axis: o.axis, count: o.count, units: o.units, why: o.why, replaced_by: o.replaced_by, flags: o.flags } }) }
    for (const k of c.keys) { const h = stationKeyOf(k.station_path); if (h && h.folder === folder && h.key === key) out.push({ station_key: id, kind: 'key', record: { id: k.id, status: k.status, axis: k.axis, steers: k.steers } }) }
    if (!out.some((r) => r.station_key === id)) out.push({ station_key: id, kind: 'none', record: { note: 'The map holds no record for this station key.' } })
  }
  return out
}
function pivotBlock(key, folders, c) {
  const recs = pivotRecords(key, folders, c)
  const L = [BLOCK_START, '## In the data variable map', '', 'Added by `tools/datamap/stationViews.mjs` from `Reading/Database/datamap/`. The tables below this block are the twin tool\'s and are not changed.', '', COUNT_NOTE, '']
  const live = recs.filter((r) => r.kind === 'variable')
  if (live.length) {
    L.push(...table(['Station key', 'Variable', 'Type', 'Axis and count', 'Forms', 'Alternates', 'Units', 'Written', 'Missing', 'Status', 'Flags'],
      live.map((r) => [tick(r.station_key), tick(r.v.id), r.v.type, esc(shown(r.v)), r.v.forms, r.v.alternates, num(r.v.units), writtenCell(r.v), missingCell(r.v), r.v.status, (r.v.flags || []).join(', ') || 'none'])), '')
    for (const r of live) {
      L.push(`Fields that draw ${tick(r.v.id)}, each as \`[UI Field] - [Var] - [AXIS] × [Count]\`:`, '')
      if (r.fields.length) for (const f of r.fields) L.push(`- ${tick(f.page)}: ${esc(f.shown)} (${f.type}, from ${f.from})${f.when ? `. When: ${esc(f.when)}` : ''}`)
      else L.push(`- none today${r.v.status === 'dormant' ? `: dormant, it waits behind ${esc(r.v.waits_behind || 'another variable')}` : ''}`)
      if (r.v.notes) L.push('', `Note: ${esc(r.v.notes)}`)
      L.push('')
    }
  }
  const rest = recs.filter((r) => r.kind !== 'variable')
  if (rest.length) {
    L.push(...table(['Station key', 'In the map as', 'Why'], rest.map((r) => [tick(r.station_key),
      r.kind === 'obsolete' ? `obsolete: ${r.record.status}${(r.record.flags || []).length ? ` (${r.record.flags.join(', ')})` : ''}. Row ${tick(r.record.id)} of \`datamap/obsolete.json\`` : r.kind === 'key' ? 'a key, not content: nobody writes for it' : 'no record',
      esc(r.kind === 'obsolete' ? `${r.record.why || ''}${r.record.replaced_by ? ` Replaced by ${r.record.replaced_by}.` : ''}` : r.kind === 'key' ? `It steers a lookup: ${r.record.steers || ''}` : r.record.note)])), '')
  }
  L.push(BLOCK_END)
  const json = { note: RECORD_NOTE, records: recs.map((r) => ({ station_key: r.station_key, kind: r.kind, ...r.record, ...(r.fields ? { fields: r.fields } : {}) })) }
  return { md: L.join('\n').replace(/\n{3,}/g, '\n\n'), json }
}
// Put the block into a pivot the twin tool wrote. What the twin tool wrote stays as it is.
function withBlockMd(text, block) {
  const a = text.indexOf(BLOCK_START)
  let clean = text
  if (a >= 0) {
    const b = text.indexOf(BLOCK_END, a)
    if (b >= 0) clean = text.slice(0, a) + text.slice(b + BLOCK_END.length).replace(/^\n\n/, '')
  }
  const at = clean.indexOf('\n## ')
  return at >= 0 ? `${clean.slice(0, at + 1)}${block}\n\n${clean.slice(at + 1)}` : `${clean.replace(/\n*$/, '\n\n')}${block}\n`
}
function withBlockJson(text, block) {
  const old = JSON.parse(text)
  const out = {}
  let placed = !block
  for (const [k, val] of Object.entries(old)) {
    if (k === 'map') continue
    if (k === 'axes' && !placed) { out.map = block; placed = true }
    out[k] = val
  }
  if (!placed) out.map = block
  return JSON.stringify(out, null, 2) + '\n'
}

// ---- the axis cards ------------------------------------------------
const up = (depth) => '../'.repeat(depth)
// the place a variable has in a station folder: its source there, or its unread station twin
const homeIn = (v, folder) => [v.source, v.source && v.source.twin].find((x) => x && x.kind === 'station' && (x.path || '').startsWith(`${folder}/`)) || null
const homesIn = (v, folder) => Boolean(homeIn(v, folder))
const isWritten = (v) => v.type !== 'metric' && v.type !== 'derived'
// The station folder an axis sits in: its own (station_folder), or the folder whose files hold its data (held_in).
const stationHome = (a) => a.station_folder || a.held_in || null
const cardHome = (a) => (stationHome(a) ? stationHome(a) : a.named_in ? `${NAMED_DIR}/${a.id}` : `${NEW_AXES_DIR}/${TIER_DIR[a.new_axis_tier]}/${a.id}`)
const hasCard = (a) => Boolean(stationHome(a)) || Boolean(a.named_in) || ((a.flags || []).includes('NEW_AXIS') && Boolean(TIER_DIR[a.new_axis_tier]))
// A class the owner named in REA_01 on 2026-12-05 (Q8, Q26): its row is in the table under the taxonomy there.
const isNamed = (a) => a.named_in === 'REA_01'
// Every axis whose card is in the README of a station folder: the axis the folder is the home of, then the others.
const axesIn = (folder, c) => c.axes.filter((a) => stationHome(a) === folder)
// The axis a station folder is the home of. The other axes that name the folder are finer classes held inside it.
const mainAxisOf = (folder, c) => {
  const mine = c.axes.filter((a) => a.station_folder === folder)
  return mine.find((a) => a.id === folder) || mine.find((a) => !(a.flags || []).includes('NEW_AXIS')) || mine[0]
}
const stateOf = (a, c) => {
  if (a.status === 'obsolete') return 'OBSOLETE'
  const inside = stationHome(a) && mainAxisOf(stationHome(a), c) !== a ? `, held in ${stationHome(a)}` : ''
  if ((a.flags || []).includes('NEW_AXIS')) return `${TIER_STATE[a.new_axis_tier] || 'NEW'}${inside}`
  if (isNamed(a)) return `NAMED in REA_01${inside}`
  if (stationHome(a)) return `EXISTS${inside}`
  return 'named, no folder'
}
const markOf = (a) => {
  if (a.status === 'obsolete') return 'OBSOLETE AXIS'
  if ((a.flags || []).includes('NEW_AXIS')) return TIER_MARK[a.new_axis_tier] || 'NEW AXIS'
  if (isNamed(a)) return 'AXIS NAMED IN REA_01'
  return 'AXIS'
}
function varLink(v, c, st, depth) {
  const piv = pivotOf(v)
  return `[${tick(v.id)}](${up(depth)}by_variable/md/${piv || slug(v.id)}.md)`
}
function pagesCell(v) {
  const p = v.pages || []
  if (!p.length) return v.surface ? `no page (surface: ${v.surface})` : 'no page'
  return p.length > 6 ? `${p.slice(0, 6).join(', ')} and ${p.length - 6} more` : p.join(', ')
}
function variableTables(vars, c, st, depth, folder, h) {
  const L = []
  for (const g of TYPE_GROUPS) {
    const list = vars.filter((v) => g.types.includes(v.type))
    if (!list.length) continue
    L.push(`${h} ${g.name} (${list.length})`, '')
    L.push(...table(['Variable', 'Name', 'Type', 'Axis and count', 'Forms', 'Alternates', 'Units', 'Written', 'Missing', 'Status', 'Lives today', 'Pages that draw it'],
      list.map((v) => [varLink(v, c, st, depth), esc(v.name), v.type, esc(shown(v)), v.forms, v.alternates, num(v.units), writtenCell(v), missingCell(v), v.status, esc(livesToday(v, folder)), esc(pagesCell(v))])), '')
  }
  return L
}
// One axis, as a card or as a part of a folder's card. level 1 is a file's own title.
function axisSection(a, c, st, depth, folder, level) {
  const H = '#'.repeat(level)
  const h2 = '#'.repeat(level + 1)
  const h3 = '#'.repeat(level + 2)
  const vars = c.varsByAxis[a.id] || []
  const isNewAxis = (a.flags || []).includes('NEW_AXIS')
  // how many of its variables sit in the folder's files, and whether anything of it is written at all
  const here = folder ? vars.filter((v) => homesIn(v, folder)).length : 0
  const where = !vars.length ? 'No variable is keyed by it alone.' : here === vars.length ? `Its ${vars.length === 1 ? 'one variable sits' : `${vars.length} variables all sit`} in the files of this folder.` : here === 0 ? `None of its ${plural(vars.length, 'variable', 'variables')} sits in the files of this folder: the tables below say where each lives.` : `${here} of its ${vars.length} variables sit in the files of this folder. The tables below say where the others live.`
  const L = [`${H} ${markOf(a)} · ${a.display} × ${a.count}: ${a.name}`, '']
  if (level === 1) L.push(BANNER, '', COUNT_NOTE, '')
  if (a.status === 'obsolete') L.push('**Obsolete.** No page of the new design reads this class and nobody writes for it. It is kept for reference.', '')
  else if (isNewAxis && a.station_folder) L.push(`**New axis, held inside the folder ${tick(a.station_folder)}.** The class had no name of its own. ${where} It gets no second folder: one class keeps one home.`, '')
  else if (isNewAxis && a.new_axis_tier === 'to_write') L.push('**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".', '')
  else if (isNewAxis && a.new_axis_tier === 'to_home' && !vars.some(isWritten)) L.push('**New axis, with nothing to write.** Every variable of this class is a mark the engine works out or a fact derived from the chart. Nothing is written for it and no station file will come. It needs a name in the catalogue. This folder holds this card and one placeholder template for each of its variables, which says where the value comes from.', '')
  else if (isNewAxis && a.new_axis_tier === 'to_home') L.push('**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.', '')
  else if (isNewAxis) L.push('**New axis, a part or a set.** No variable is keyed by it alone. It is a part of a compound or a set of outcomes a mark shows. It needs a name in the catalogue and nothing else. This folder holds only this card.', '')
  else if (isNamed(a) && a.station_folder) L.push(`**Named in REA_01, held inside the folder ${tick(a.station_folder)}.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it is. ${where} It gets no second folder: one class keeps one home.`, '')
  else if (isNamed(a)) L.push(`**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: ${vars.some(isWritten) ? 'in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives' : 'every variable of this class is a mark the engine works out or a fact derived from the chart'}. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which ${vars.some(isWritten) ? 'points at the place each line lives today' : 'says where the value comes from'}.`, '')
  else if (a.held_in && !a.station_folder) L.push(`**Existing class, held inside the folder ${tick(a.held_in)}.** The class has no folder of its own, because its data sits in the files of this folder. ${where}`, '')
  else if (level === 1) L.push(`**Existing axis.** This folder is the station home of the class. ${where} ${here ? 'The station files are the place to edit.' : 'What the files of this folder do hold (retired fields, keys, variables of other classes) is listed at the foot of this card.'} This card is the map of what the folder holds.`, '')

  const rows = [
    ['Axis', `${tick(a.id)}, shown as ${a.display}`],
    ['Name', esc(a.name)],
    ['Kind', a.kind],
    ['Count', num(a.count)],
  ]
  if (a.of && a.of.length) rows.push(['Made of', a.of.map((p) => `${tick(p)}${c.AX[p] ? ` × ${c.AX[p].count}` : ''}`).join(', ')])
  if (a.unreachable) rows.push(['Cells cut', esc(a.unreachable)])
  if (Array.isArray(a.members)) rows.push(['Members', a.members.map((m) => `${tick(m)}${a.member_names && a.member_names[m] ? ` ${esc(a.member_names[m])}` : ''}`).join(', ')])
  else rows.push(['Members', `${esc(a.members_rule || '')}${a.members_sample && a.members_sample.length ? `. Samples: ${a.members_sample.map((m) => tick(m)).join(', ')}` : ''}`])
  if (a.aliases) rows.push(['Other keys for a member', Object.entries(a.aliases).map(([m, l]) => `${tick(m)} = ${l.join(', ')}`).join('. ')])
  for (const s of a.alias_sets || []) rows.push(['Alias set', `${tick(s.id)}: ${esc(s.name)} (${(s.members || []).join(', ')}). ${esc(s.note || '')}`])
  rows.push(['Basis', esc(a.basis)])
  rows.push(['Proof of the count', esc(a.count_source)])
  rows.push(['Station folder', a.station_folder ? tick(`by_axis/json/${a.station_folder}/`) : a.held_in ? `none of its own. Its data sits in the files of ${tick(`by_axis/json/${a.held_in}/`)}` : isNamed(a) ? 'none of its own. The content stays where it lives today' : 'none yet'])
  if (isNamed(a)) rows.push(['Named in', '`Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05)'])
  if (a.status !== 'obsolete') rows.push(['Folder of its templates', folderOfAxis(a) ? tick(`by_axis/json/${folderOfAxis(a)}/`) : a.id === 'NONE' ? `${tick(`by_axis/json/${NO_AXIS_DIR}/`)}, which is not an axis folder` : 'none: not a class of archetypes'])
  rows.push(['Status', a.status])
  if (isNewAxis) rows.push(['New axis tier', `${a.new_axis_tier}: ${TIER_STATE[a.new_axis_tier]}`])
  rows.push(['Flags', a.flags && a.flags.length ? a.flags.map((f) => `${tick(f)}: ${esc((a.flag_note || {})[f] || '')}`).join('<br>') : 'none'])
  const part = (a.used_by && a.used_by.part_of) || []
  if (part.length) rows.push(['Part of', part.map((p) => tick(p)).join(', ')])
  if (a.note) rows.push(['Note', esc(a.note)])
  L.push(...table([' ', ' '], rows), '')

  const waiting = vars.filter((v) => v.status === 'planned' || v.status === 'partial')
  if (waiting.length) {
    L.push(`${h2} Still to write (${waiting.length})`, '')
    L.push(...table(['Variable', 'Status', 'Units', 'Written', 'Missing', 'Ruling', 'What it is'], waiting.map((v) => [varLink(v, c, st, depth), v.status, num(v.units), writtenCell(v), missingCell(v), esc(v.ruling || ''), esc(v.name)])), '')
  }

  L.push(`${h2} Variables homed here (${vars.length})`, '')
  if (vars.length) L.push(...variableTables(vars, c, st, depth, folder, h3))
  else L.push(part.length ? `No variable is keyed by this class alone. It is a part of ${part.map((p) => tick(p)).join(', ')}.` : 'No variable is keyed by this class.', '')

  const per = c.perByAxis[a.id] || []
  if (per.length) {
    L.push(`${h2} Written again for each member of this class (${per.length})`, '')
    L.push('These variables are keyed by a chart class and are written once more for each year sign. Their units are the need of one sign.', '')
    L.push(...table(['Variable', 'Name', 'Axis and count', 'Units a sign', 'Written', 'Signs written', 'Status'], per.map((v) => [varLink(v, c, st, depth), esc(v.name), esc(shown(v)), num(v.units), num(v.written), (v.per_signs_written || []).join(', '), v.status])), '')
  }

  const fresh = vars.filter(isNew)
  L.push(`${h2} New since the Beta 1 design (${fresh.length})`, '')
  if (fresh.length) {
    L.push('No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.', '')
    for (const v of fresh) L.push(`- ${varLink(v, c, st, depth)} (${v.type}, ${v.status}): ${esc(v.name)}`)
    L.push('')
  } else L.push(vars.length ? 'None. The old map named every variable of this class.' : 'None.', '')

  const obs = c.obsByAxis[a.id] || []
  L.push(`${h2} Obsolete here (${obs.length})`, '')
  if (obs.length) {
    L.push('Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.', '')
    L.push(...table(['Id', 'What', 'Status', 'Units', 'Lives in', 'Why', 'Replaced by'], obs.map((o) => [tick(o.id), o.what, o.status, o.units === null || o.units === undefined ? ' ' : num(o.units), esc(o.lives_in), esc(o.why), esc(o.replaced_by || '')])), '')
  } else L.push('None.', '')
  return L
}
// The placeholder templates that sit in a folder: one row a template, with its slots by state.
function templateTable(folder, c, depth) {
  const T = c.templates
  if (!T) return []
  const list = T.files.filter((f) => f.folder === folder)
  if (!list.length) return []
  const L = [`## Placeholder templates in this folder (${list.length})`, '',
    'One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.', '',
    ...table(['Template', 'Variable', 'Axis', 'Slots', 'Pointed at', 'Worked out', 'To write', 'Unreachable'], list.map((f) => [`[${tick(path.posix.basename(f.path))}](${path.posix.basename(f.path)})`, varLink(c.VAR[f.variable], c, null, depth), tick(f.axis), num(f.counts.slots), num(f.counts.pointer), num(f.counts.computed), num(f.counts.to_write), num(f.counts.unreachable)])), '']
  return L
}
function noAxisCard(c) {
  const L = ['# No axis: the facts keyed by no class', '', BANNER, '',
    'This folder is not an axis folder. It holds the placeholder template of each variable the map keys by no axis: a free number, a date or a fact of the chart or of the account. None is text and nothing is written for any of them. Each template says where the value comes from.', '',
    ...templateTable(NO_AXIS_DIR, c, 3)]
  return fileText(L)
}
function folderCard(folder, c, st) {
  const mine = axesIn(folder, c)
  const main = mainAxisOf(folder, c)
  const held = mine.filter((a) => a !== main)
  const L = axisSection(main, c, st, 3, folder, 1)
  if (held.length) {
    L.push(`## Classes held inside this folder (${held.length})`, '')
    L.push(`The files of this folder also hold the content of ${held.length === 1 ? 'one other class' : `${held.length} other classes`}. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.`, '')
    L.push(...table(['Axis', 'Name', 'Count', 'State', 'Variables'], held.map((a) => [tick(a.id), esc(a.name), num(a.count), stateOf(a, c), (c.varsByAxis[a.id] || []).length])), '')
    for (const a of held) L.push(...axisSection(a, c, st, 3, folder, 3))
  }
  // Everything else the folder's files hold: variables and retired rows of other classes, keys, retired sets.
  const ids = new Set(mine.map((a) => a.id))
  const guests = c.variables.filter((v) => !ids.has(v.axis) && homesIn(v, folder))
  if (guests.length) {
    L.push(`## Other classes with content in this folder's files (${guests.length})`, '')
    L.push(folder === 'TEMPLATED'
      ? 'The folder `TEMPLATED` also holds the unit families of the Almanac, Life Chapters, Stars, the Blueprint, Domains, the year and the first reading. Each family is keyed by its own axis, and most of those axes are new and have their card under `00_NEW_AXES`. One row a variable, by file.'
      : 'These variables are keyed by another axis of the map and their content sits in this folder\'s files.', '')
    const sorted = [...guests].sort((x, y) => (homeIn(x, folder).path < homeIn(y, folder).path ? -1 : homeIn(x, folder).path > homeIn(y, folder).path ? 1 : 0))
    L.push(...table(['File', 'Variable', 'Type', 'Axis and count', 'Units', 'Written', 'Missing', 'Status'], sorted.map((v) => [`${tick(homeIn(v, folder).path)}${homeIn(v, folder) === v.source ? '' : ' (a station twin no code reads)'}`, varLink(v, c, st, 3), v.type, esc(shown(v)), num(v.units), writtenCell(v), missingCell(v), v.status])), '')
  }
  const oldGuests = c.obsolete.filter((o) => (o.lives_in || '').startsWith(`${folder}/`) && !ids.has(o.axis))
  if (oldGuests.length) {
    L.push(`## Obsolete rows of other classes in this folder's files (${oldGuests.length})`, '')
    L.push('Retired keys and sets that sit in this folder\'s files and are keyed by an axis this card does not head. Nothing is deleted.', '')
    L.push(...table(['Id', 'Axis', 'Status', 'Units', 'Lives in', 'Why', 'Replaced by'], oldGuests.map((o) => [tick(o.id), o.axis ? tick(o.axis) : ' ', o.status, o.units === null || o.units === undefined ? ' ' : num(o.units), esc(o.lives_in), esc(o.why), esc(o.replaced_by || '')])), '')
  }
  const keys = c.keys.filter((k) => (k.station_path || '').startsWith(`${folder}/`))
  if (keys.length) {
    L.push(`## Keys in this folder's files (${keys.length})`, '')
    L.push('A field that only steers a lookup. It is not content and nobody writes for it.', '')
    L.push(...table(['Key', 'Axis', 'Files', 'What it steers'], keys.map((k) => [tick(k.id), tick(k.axis), k.files, esc(k.steers)])), '')
  }
  const sets = c.obsolete.filter((o) => o.status === 'retired_ore' && (o.lives_in || '').startsWith(`${folder}/`))
  if (sets.length) L.push(`## Retired sets (${sets.length})`, '', `A retired row names a set of retired lines (a key under \`__ore\`), not the files that hold it. The files of this folder that hold each of the ${sets.length} sets are listed in [\`00_ORE_FILES.md\`](00_ORE_FILES.md). That list is read from the station.`, '')
  L.push(...templateTable(folder, c, 3))
  if (folder === 'STEM_BAND_PATTERN') L.push('## Earlier note', '', 'The words this folder carried before its card, kept as they were:', '', ...STEM_BAND_PATTERN_EARLIER.map((l) => (l ? `> ${l}` : '>')), '')
  return fileText(L)
}
// The station files of a folder that hold each retired set. Read from the station, so it carries `station: true`.
function oreFiles(folder, c, st) {
  const sets = c.obsolete.filter((o) => o.status === 'retired_ore' && (o.lives_in || '').startsWith(`${folder}/`))
  if (!sets.length) return null
  const parse = (o) => {
    const [spec, rest = ''] = o.lives_in.slice(folder.length + 1).split(' · ')
    return { spec, ore: rest.startsWith('__ore.'), key: rest.replace(/^__ore\./, '') }
  }
  const rows = sets.map((o) => {
    const { spec, ore, key } = parse(o)
    const bare = key.replace(/ \(.*\)$/, '')
    const has = (obj) => Boolean(obj) && typeof obj === 'object' && (key in obj || bare in obj)
    // A row whose id ends in .in_candidates beside a row for the same set without it: the two rows split the set by place.
    const inside = /\.in_candidates$/.test(o.id)
    const split = sets.some((x) => x !== o && parse(x).key === key && /\.in_candidates$/.test(x.id) !== inside)
    const holds = (j) => {
      if (!ore) return has(j)
      const top = has(j.__ore)
      const cand = has((j.candidates || {}).__ore)
      return split ? (inside ? cand : top) : top || cand
    }
    const names = st.files(folder).filter((f) => (spec === '*.json' || f.name === spec) && holds(f.json)).map((f) => f.name)
    return [tick(o.id), tick(ore ? `__ore.${bare}` : bare), o.units === null || o.units === undefined ? ' ' : num(o.units), o.files === undefined ? ' ' : o.files, names.length, names.map((n) => tick(n)).join(', ') || 'none found']
  })
  const L = [`# ${folder}: the station files that hold each retired set`, '', BANNER, '',
    'This list is read from the station, so the map check does not compare it. It is written again on every run of the twin tool.', '',
    `A retired row of \`datamap/obsolete.json\` names a set of retired lines, kept under \`__ore\` in a station file or in its \`candidates\`. It does not name the files. This list does, for the ${plural(sets.length, 'retired set', 'retired sets')} of the folder ${tick(folder)}. Nothing here is deleted or edited.`, '',
    ...table(['Obsolete row', 'Set', 'Units', 'Files in the map', 'Files found', 'The files'], rows), '']
  return fileText(L)
}
function newAxisCard(a, c, st) {
  const depth = cardHome(a).split('/').length + 2 // by_axis/json and the folder of the card
  const L = axisSection(a, c, st, depth, null, 1)
  L.push(...templateTable(cardHome(a), c, depth))
  L.push('## Where this card goes next', '', a.new_axis_tier === 'part_only'
    ? 'A part or a set needs no station files. If a variable comes to be keyed by this class alone, its tier changes in `datamap/axes.json` and the next run moves this card.'
    : !(c.varsByAxis[a.id] || []).some(isWritten)
    ? 'Nothing is written for this class, so no station file will come for it. The card stays here unless a written variable comes to be keyed by the class.'
    : `When this class gets station files of its own, the folder ${tick(`by_axis/json/${a.id}/`)} is made, \`station_folder\` is set on the axis in \`datamap/axes.json\`, and the next run writes this card there.`, '')
  return fileText(L)
}
function newAxesReadme(c) {
  const list = c.axes.filter((a) => hasCard(a) && !stationHome(a) && !isNamed(a))
  const named = c.axes.filter(isNamed)
  const namedHere = named.filter((a) => !stationHome(a))
  const L = ['# New axes: classes the map names that have no station folder yet', '', BANNER, '',
    `The new design draws content keyed by ${num(list.length)} classes that the station never named. Each has a card here, in a folder of its own. The folder holds the card and one placeholder template for each variable keyed by the class. The folders are grouped by what the class still needs, so the folders that hold station files stay easy to see one level up.`, '',
    ...table(['Folder', 'What it holds', 'Axes'], Object.entries(TIER_DIR).filter(([tier]) => list.some((a) => a.new_axis_tier === tier)).map(([tier, dir]) => [tick(`${dir}/`), { to_write: 'New axes with content still to write. The work to plan.', to_home: 'New axes whose content is written and drawn. Each needs a name and a home, and no writing.', part_only: 'Parts of a compound and sets of outcomes. Each needs a name in the catalogue and nothing else.' }[tier], list.filter((a) => a.new_axis_tier === tier).length])), '',
    ...(named.length ? [`The ${num(named.length)} classes the owner named in REA_01 on 2026-12-05 are no longer new. ${num(namedHere.length)} have their cards in [\`${NAMED_DIR}/\`](../${NAMED_DIR}/README.md)${named.length > namedHere.length ? `, ${num(named.length - namedHere.length)} in the README of the station folder that holds them` : ''}.`, ''] : []),
    'No reading tool and no code reads these folders. Each holds a `README.md` and the placeholder templates of its class (`*.template.json`), which hold no reading words. The full list, in taxonomy order, is [`00_AXES.md`](../00_AXES.md).', '']
  return fileText(L)
}
function namedReadme(c) {
  const list = c.axes.filter((a) => isNamed(a) && !stationHome(a))
  const L = ['# Classes named in REA_01 that have no station folder', '', BANNER, '',
    `On 2026-12-05 the owner named ${num(c.axes.filter(isNamed).length)} classes in \`Reading/Documents/REA_01_Archetype_System.md\`, in the table under the taxonomy (owner answers Q8 and Q26, recorded in \`ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md\`). Their content stays where it lives today: inside a \`TEMPLATED\` file, in code, in the icon set or the picture files, or the engine works it out. ${num(list.length)} of them have no station folder of their own, so each has a folder here with its card and one placeholder template for each variable keyed by the class. The others are held inside a station folder and have their card in that folder's \`README.md\`.`, '',
    ...table(['Axis', 'Count', 'Kind', 'Card'], list.map((a) => [`${tick(a.id)} ${esc(a.name)}`, num(a.count), a.kind, `[${a.id}/](${a.id}/README.md)`])), '',
    'This is not a station folder: no reading tool and no code reads it. The templates (`*.template.json`) hold no reading words. The full list, in taxonomy order, is [`00_AXES.md`](../00_AXES.md).', '']
  return fileText(L)
}

// ---- the index of every axis ---------------------------------------
function axisIndex(c) {
  const cardLink = (a) => (hasCard(a) ? `[${cardHome(a)}/](${cardHome(a)}/README.md)` : 'no card')
  const nv = (a) => (c.varsByAxis[a.id] || []).length
  const isNewA = (a) => (a.flags || []).includes('NEW_AXIS')
  const tier = (t) => c.axes.filter((a) => isNewA(a) && a.new_axis_tier === t)
  const live = c.axes.filter((a) => a.status !== 'obsolete')
  const exists = live.filter((a) => stationHome(a) && !isNewA(a) && !isNamed(a))
  const named = live.filter(isNamed)
  const plain = live.filter((a) => !stationHome(a) && !isNewA(a) && !isNamed(a))
  const obsolete = c.axes.filter((a) => a.status === 'obsolete')
  const folders = [...new Set(c.axes.filter((a) => a.station_folder).map((a) => a.station_folder))]
  const homes = (a) => [...new Set((c.varsByAxis[a.id] || []).map(homeKind))].join(', ') || 'no variable of its own'
  const L = ['# The axis catalogue in the station: every class, what exists and what is new', '', BANNER, '', COUNT_NOTE, '',
    `The map holds ${num(c.axes.length)} axes. ${num(live.length)} are live and ${num(obsolete.length)} are obsolete. ${num(c.axes.filter(isNewA).length)} are new: the new design draws content keyed by them and the station never named them.`, '',
    ...table(['State', 'What it means', 'Axes'], [
      ['EXISTS', 'The class has station files: a folder of its own, or a named place inside one. The card is in the `README.md` of that folder.', exists.length],
      ['NAMED in REA_01', 'A class the owner named in REA_01 on 2026-12-05, in the table under the taxonomy. Its content stays where it lives today. Section 2.', named.length],
      ['NEW, to write', 'A new class with content a ruling asks for that is not written. The work to plan. Section 1.', tier('to_write').length],
      ...(tier('to_home').length ? [['NEW, to home', 'A new class whose content is written and drawn. It needs a name and a home, and no writing. Section 2.', tier('to_home').length]] : []),
      ['NEW, part or set', 'A part of a compound or a set of outcomes. It needs a name in the catalogue and nothing else. Section 3.', tier('part_only').length],
      ['named, no folder', 'A form, the alternate or no axis at all. Not a class of archetypes, so it has no folder. Section 7 has a line for each.', plain.length],
      ['OBSOLETE', 'No page of the new design reads it. Kept for reference. Section 5.', obsolete.length],
    ]), '',
    `A new axis with no folder has its card under ${tick(`${NEW_AXES_DIR}/`)}, in one of three folders by what it still needs. A class named in REA_01 with no station folder has its card under ${tick(`${NAMED_DIR}/`)}. A class whose content already sits in the files of a coarser folder has its card inside that folder's \`README.md\`, under "Classes held inside this folder".`, '',
    `## 1. New axes with content still to write (${tier('to_write').length})`, '']
  L.push(...table(['Axis', 'Count', 'Kind', 'Variables', 'What waits', 'Card'], tier('to_write').map((a) => {
    const wait = (c.varsByAxis[a.id] || []).filter((v) => v.status === 'planned' || v.status === 'partial')
    const lines = wait.map((v) => `${tick(v.id)} (${v.status}${v.ruling ? `, ${esc(v.ruling)}` : ''}): ${num(Math.max(0, v.units - v.written))} of ${num(v.units)} units missing`)
    const per = c.perByAxis[a.id] || []
    if (per.length) lines.push(`${per.length} more variables are written again for each member of this class, one a year: see the card`)
    return [`${tick(a.id)} ${esc(a.name)}`, num(a.count), a.kind, nv(a), lines.join('<br>') || 'see the card', cardLink(a)]
  })), '')
  const homed = [...tier('to_home'), ...named]
  L.push(`## 2. Axes that are written and needed only a name and a home (${homed.length})`, '')
  L.push(`${num(named.length)} are named in REA_01 since 2026-12-05, in the table under the taxonomy, and their content stays where it lives today. ${tier('to_home').length ? `${num(tier('to_home').length)} still wait for a name.` : 'Every written axis now has a name and a home in REA_01.'}`, '')
  L.push(...table(['Axis', 'Count', 'Kind', 'State', 'Variables', 'Where the content lives today', 'Card'], homed.map((a) => [`${tick(a.id)} ${esc(a.name)}`, num(a.count), a.kind, stateOf(a, c), nv(a), esc(homes(a)), cardLink(a)])), '')
  L.push(`## 3. New axes that are parts or sets (${tier('part_only').length})`, '')
  L.push(...table(['Axis', 'Count', 'Kind', 'Part of', 'Card'], tier('part_only').map((a) => [`${tick(a.id)} ${esc(a.name)}`, num(a.count), a.kind, ((a.used_by && a.used_by.part_of) || []).map((p) => tick(p)).join(', ') || 'a set of outcomes', cardLink(a)])), '')
  L.push(`## 4. Every axis in taxonomy order (${num(c.axes.length)})`, '')
  L.push(...table(['#', 'Axis', 'Name', 'Count', 'Kind', 'State', 'Variables', 'Other flags', 'Folder and card'], c.axes.map((a, i) => [i + 1, tick(a.id), esc(a.name), num(a.count), a.kind, stateOf(a, c), nv(a), (a.flags || []).filter((f) => f !== 'NEW_AXIS').join(', ') || ' ', cardLink(a)])), '')
  L.push(`## 5. Obsolete axes (${obsolete.length})`, '')
  L.push(...table(['Axis', 'Name', 'Count', 'Why', 'Card'], obsolete.map((a) => [tick(a.id), esc(a.name), num(a.count), esc((a.flag_note || {}).AXIS_CHANGED || a.note || a.basis), cardLink(a)])), '')
  L.push(`## 6. The station folders (${folders.length})`, '')
  L.push('The folders that hold station files, and the axes of the map each one holds.', '')
  L.push(...table(['Folder', 'Its own axis', 'Other classes held inside', 'Card'], folders.map((f) => {
    const mine = axesIn(f, c)
    const main = mainAxisOf(f, c)
    return [tick(`${f}/`), `${tick(main.id)} × ${num(main.count)}${main.status === 'obsolete' ? ' (obsolete)' : ''}`, mine.filter((a) => a !== main).map((a) => `${tick(a.id)} × ${num(a.count)}`).join(', ') || ' ', `[README.md](${f}/README.md)`]
  })), '')
  L.push(...templateSections(c, live))
  return fileText(L)
}

// Sections 7 to 10 of the index: every live axis with its folder, its members, its templates and its slots, every
// template, the sums against the numbers of the map, and what writers have filled so far.
function templateSections(c, live) {
  const T = c.templates
  if (!T) return []
  const L = []
  const classes = live.filter((a) => T.byAxis[a.id].is_class)
  const others = live.filter((a) => !T.byAxis[a.id].is_class)
  const listed = live.filter((a) => T.byAxis[a.id].members_listed)
  const notListed = live.filter((a) => !T.byAxis[a.id].members_listed)
  const folderCell = (a) => {
    const r = T.byAxis[a.id]
    if (a.id === 'NONE') return `none: no axis. Its ${r.templates} templates are in ${tick(`${NO_AXIS_DIR}/`)}, which is not an axis folder`
    if (!r.is_class) return a.kind === 'alternate' ? 'none: an alternate, not a class' : 'none: a form, not a class'
    return r.folder ? tick(`${r.folder}/`) : 'NO FOLDER'
  }
  const membersCell = (a) => {
    const r = T.byAxis[a.id]
    if (a.id === 'NONE') return 'no members: it ranges over no class'
    if (r.members_listed) return `listed (${num(a.members.length)})`
    return `not listed: ${esc(a.members_rule || 'the map holds a rule')}`
  }
  L.push(`## 7. Every live axis: folder, members, templates and slots (${num(live.length)})`, '')
  L.push(`Every live axis that is a class of archetypes has a folder: ${num(classes.filter((a) => T.byAxis[a.id].folder).length)} of ${num(classes.length)}. The other ${num(others.length)} are forms, the alternate and no axis, which are not classes and have a line here and no folder. The members of ${num(listed.length)} of the ${num(live.length)} live axes are listed in \`datamap/axes.json\`${notListed.length ? `. Not listed: ${notListed.map((a) => tick(a.id)).join(', ')}` : ''}.`, '')
  L.push('Every variable has one placeholder template, a JSON file named after the variable, in the folder of its axis. A template holds one slot for every member, form and alternate. The columns count those slots by state.', '')
  L.push(...table(['State of a slot', 'What it means'], [
    ['Pointed at', 'The line is written and lives elsewhere today: a station file, a file of code, the icon set or a picture file. The slot names the file and the key. The template holds no copy of the words.'],
    ['Worked out', 'The engine works the value out, or it is a fact of the chart. Nothing is ever written.'],
    ['To write', 'Nothing is written yet. The slot is empty and a writer fills it. Section 10 counts the ones filled so far.'],
    ['Unreachable', 'No line is due: the cell cannot occur, or no reader reaches it. Counted, so that the sums reconcile.'],
  ]), '')
  L.push(...table(['#', 'Axis', 'Kind', 'Folder', 'Members', 'Variables', 'Templates', 'Slots', 'Pointed at', 'Worked out', 'To write', 'Unreachable'], live.map((a, i) => {
    const r = T.byAxis[a.id]
    return [i + 1, tick(a.id), a.kind, folderCell(a), membersCell(a), r.variables, r.templates, num(r.slots), num(r.pointer), num(r.computed), num(r.to_write), num(r.unreachable)]
  })), '')
  const t = T.totals
  L.push(...table(['Total', 'Axes', 'Templates', 'Slots', 'Pointed at', 'Worked out', 'To write', 'Unreachable'], [['Every live axis', num(live.length), num(t.templates), num(t.slots), num(t.pointer), num(t.computed), num(t.to_write), num(t.unreachable)]]), '')

  // ---- every template
  L.push(`## 8. Every template (${num(T.files.length)})`, '')
  L.push(`One row a variable, in the order of the map. ${num(T.files.length - t.by_station_key)} templates list their slots by member. ${num(t.by_station_key)} list them by station key, because the keys of the station do not spell the members of the axis (the last column says so).`, '')
  L.push(...table(['Variable', 'Type', 'Axis', 'Template', 'Slots', 'Pointed at', 'Worked out', 'To write', 'Unreachable', 'Slots listed'], T.files.map((f) => [tick(f.variable), f.type, tick(f.axis), `[${path.posix.basename(f.path)}](${f.folder}/${path.posix.basename(f.path)})`, num(f.counts.slots), num(f.counts.pointer), num(f.counts.computed), num(f.counts.to_write), num(f.counts.unreachable), f.mode])), '')

  // ---- the sums against the map
  const vars = c.variables
  const written = vars.filter((v) => v.type !== 'metric' && v.type !== 'derived')
  const sum = (l, fn) => l.reduce((n, v) => n + fn(v), 0)
  const mapWritten = sum(written, (v) => v.written)
  const mapOut = sum(written, (v) => v.written_unreachable || 0)
  const mapNotDue = sum(written, notDueOf) // owner Q36: the members of a year-keyed variable that are not due next
  const mapMissing = sum(written.filter((v) => !v.per), (v) => v.units - v.written) - mapNotDue
  const yearKeyed = written.filter((v) => !v.per && YEAR_AXES.includes(v.axis))
  const chartMissing = sum(written.filter((v) => !v.per && !YEAR_AXES.includes(v.axis) && v.status !== 'dormant'), (v) => v.units - v.written)
  const yearMissing = sum(yearKeyed, (v) => v.units - v.written - notDueOf(v))
  const dueVars = vars.filter((v) => dueOfSign(v) > 0)
  const signDue = sum(dueVars, dueLeftOf)
  const mapToWrite = mapMissing + signDue
  const metrics = vars.filter((v) => v.type === 'metric')
  const derived = vars.filter((v) => v.type === 'derived')
  const diffs = T.files.map((f) => {
    const v = c.VAR[f.variable]
    if (v.type === 'metric' || v.type === 'derived') return null
    const wantP = v.written + (v.written_unreachable || 0)
    const wantE = v.per ? dueLeftOf(v) : v.units - v.written - notDueOf(v)
    if (f.counts.pointer === wantP && f.counts.to_write === wantE) return null
    const cells = v.count * v.forms * v.alternates
    const why = f.counts.pointer !== wantP && v.source.kind !== 'station'
      ? (f.counts.pointer < wantP
        ? `The map counts ${num(v.units)} lines, and the template points at ${num(f.counts.pointer)} cells: a cell holds more than one line, or a line sits beside the table. The lines sit in code, so the template has one slot a cell. ${esc(v.units_reason || '')}`
        : `The template points at ${num(f.counts.pointer)} cells and the map counts ${num(v.units)} lines: cells share a line, or a line is not keyed by the member. The lines sit in code, so the map does not name the cells. ${esc(v.units_reason || '')}`)
      : 'The station holds another number of lines than the map counts. The recount of `node tools/qa-data-var-map.mjs` names the variable, and the template says which lines are missing.'
    return [tick(f.variable), num(f.counts.pointer), num(wantP), f.counts.pointer - wantP, num(f.counts.to_write), num(wantE), f.counts.to_write - wantE, why]
  }).filter(Boolean)
  const dP = diffs.reduce((n, r) => n + r[3], 0)
  const dE = diffs.reduce((n, r) => n + r[6], 0)
  const sign = (n) => (n > 0 ? `+${num(n)}` : n < 0 ? `-${num(-n)}` : '0')
  L.push('## 9. The sums of the slots against the numbers of the map', '')
  L.push('The slots are counted from the templates. The numbers of the map are summed from `datamap/variables.json`. Each line says how the two meet.', '')
  L.push(...table(['What', 'The templates', 'The map', 'How they meet'], [
    ['Templates', num(t.templates), `${num(vars.length)} variables`, t.templates === vars.length ? 'One template a variable.' : 'A variable has no template: its axis has no folder.'],
    ['Slots pointed at', num(t.pointer), `${num(mapWritten)} written and ${num(mapOut)} written and out of reach: ${num(mapWritten + mapOut)}`, t.pointer === mapWritten + mapOut ? 'Equal.' : `${sign(t.pointer - mapWritten - mapOut)}, in ${diffs.filter((r) => r[3]).length} variables listed below (${sign(dP)}).`],
    ['Slots to write', num(t.to_write), `${num(mapMissing)} units missing: ${num(chartMissing)} on chart classes (the number REA_03 prints) and ${num(yearMissing)} on the ${yearKeyed.length} variables keyed by a year (${YEAR_AXES.join(', ')}), where one year is due each year${mapNotDue ? ` (the member due next only, owner Q36: ${num(mapNotDue)} more units missing are not due yet)` : ''}${signDue ? `. And ${num(signDue)} units of the year sign due next on the ${dueVars.length} variables written again for each year sign, ${signsDueWords(dueVars)}. ${num(mapToWrite)} in all` : ''}`, t.to_write === mapToWrite ? 'Equal.' : `${sign(t.to_write - mapToWrite)}, in ${diffs.filter((r) => r[6]).length} variables listed below (${sign(dE)}).`],
    ['Slots worked out', num(t.computed), `${num(sum(metrics, (v) => v.units))} units of ${metrics.length} metrics, never written. ${derived.length} derived facts, which have no units`, `${num(sum(metrics, (v) => T.byVariable[v.id] ? T.byVariable[v.id].counts.computed : 0))} slots of metrics, one a unit. ${num(sum(derived, (v) => T.byVariable[v.id] ? T.byVariable[v.id].counts.computed : 0))} slots of derived facts, one a member, or one for a fact with no axis.`],
    ...(t.not_due || mapNotDue ? [['Slots not due yet', num(t.not_due || 0), `${num(mapNotDue)} units missing on members that are not the member due next (member_due_next, owner Q36)`, (t.not_due || 0) === mapNotDue ? 'Equal.' : sign((t.not_due || 0) - mapNotDue)]] : []),
    ['Slots unreachable', num(t.unreachable), 'not a number of the map', 'The cells of members by forms by alternates for which no line is due. They are the cells cut under `units`, less the lines the station writes for them all the same, which are pointed at and marked out of reach. For text held in code they are the cells the map names under `cells_with_no_line`.'],
    ['Every slot', num(t.slots), `${num(sum(vars, (v) => v.count * v.forms * v.alternates))} cells (members by forms by alternates, summed)`, 'More slots than cells: a line written again for each year sign has a slot for each sign written and for the sign due next, a cell that holds several lines has a slot for each, and a fact with no axis has one slot.'],
  ]), '')
  if (diffs.length) {
    L.push(`### The ${diffs.length} variables where the slots are not the numbers of the map`, '')
    L.push(...table(['Variable', 'Pointed at', 'The map: written', 'Difference', 'To write', 'The map: missing', 'Difference', 'Why'], diffs.map((r) => [r[0], r[1], r[2], sign(r[3]), r[4], r[5], sign(r[6]), r[7]])), '')
    L.push(`Sum of the differences: pointed at ${sign(dP)}, to write ${sign(dE)}.`, '')
  } else L.push('No variable differs.', '')

  // ---- what writers have filled: counted on every run, never compared by --check
  const filled = T.files.filter((f) => f.filled || f.loose || f.filled_not_due)
  L.push('## 10. Slots a writer has filled', '')
  L.push('A writer fills the value of an empty slot in a template. This section counts them on every run of the tool. `--check` does not compare it, so a filled slot never fails the check.', '')
  L.push(FILLED_START)
  L.push('', `Filled: ${num(t.filled)} of ${num(t.to_write)} slots to write. Still empty: ${num(t.to_write - t.filled)}.${t.filled_not_due ? ` Words typed in a slot that is not due yet (owner Q36): ${num(t.filled_not_due)}, kept in their slots and counted as not due, not as to write.` : ''}`, '')
  if (filled.length) L.push(...table(['Variable', 'Template', 'Filled', 'To write', 'Typed in a slot not due yet', 'Values kept with no slot'], filled.map((f) => [tick(f.variable), `[${path.posix.basename(f.path)}](${f.folder}/${path.posix.basename(f.path)})`, num(f.filled), num(f.counts.to_write), num(f.filled_not_due || 0), num(f.loose)])), '')
  L.push(FILLED_END, '')
  return L
}

// ---- the index of every variable -----------------------------------
function variableIndex(c) {
  const withPivot = c.variables.filter((v) => pivotOf(v))
  const pivotKeys = Object.keys(c.pivot).sort()
  const liveKeys = new Set(withPivot.map((v) => pivotOf(v)))
  const L = ['# By-variable index: every variable of the data variable map', '', BANNER, '', COUNT_NOTE, '',
    `The map holds ${num(c.variables.length)} variables. ${num(withPivot.length)} sit in a pivot file the twin tool writes from the station (${num(pivotKeys.length)} pivot files, one a station key). Each of those files carries a block "In the data variable map". The other ${num(c.variables.length - withPivot.length)} have a record file written from the map: the map's record, the fields that draw it and one row for each member of its axis.`, '',
    'The columns "Variable" and "Axis and count" give `[Var] - [AXIS] × [Count]`. Each file lists the fields that draw the variable, as `[UI Field] - [Var] - [AXIS] × [Count]`.', '']
  for (const t of TYPE_ORDER) {
    const list = c.variables.filter((v) => v.type === t)
    if (!list.length) continue
    L.push(`## ${TYPE_NAME[t]}: \`${t}\` (${list.length})`, '')
    L.push(...table(['Variable', 'Name', 'Axis and count', 'Units', 'Written', 'Missing', 'Status', 'Flags', 'File', 'Kind of file'], list.map((v) => {
      const piv = pivotOf(v)
      const name = piv || slug(v.id)
      return [tick(v.id), esc(v.name), esc(shown(v)), num(v.units), writtenCell(v), missingCell(v), v.status, (v.flags || []).join(', ') || ' ', `[md](md/${name}.md) · [json](json/${name}.json)`, piv ? 'station pivot with a map block' : templatedFile(v) && v.status !== 'planned' ? 'map record with station text' : 'map record']
    })), '')
  }
  const idle = pivotKeys.filter((k) => !liveKeys.has(k))
  L.push(`## Station pivots with no live variable (${idle.length})`, '', 'The twin tool writes a pivot for every station key. These keys hold no live variable of the map: each is obsolete or a key that steers a lookup. The block in the file says which.', '')
  L.push(...table(['Station key', 'In the map as', 'File'], idle.map((k) => [tick(k), [...new Set(c.pivot[k].map((r) => (r.kind === 'obsolete' ? `obsolete (${r.status})` : 'a key, not content')))].join(', '), `[md](md/${k}.md) · [json](json/${k}.json)`])), '')
  L.push(`## Keys (${c.keys.length}): not content`, '', 'A station field that only steers a lookup. Nobody writes content for it.', '')
  L.push(...table(['Key', 'Axis', 'Files', 'What it steers'], c.keys.map((k) => [tick(k.id), tick(k.axis), k.files, esc(k.steers)])), '')
  L.push('## Obsolete variables', '', `No file is written for an obsolete variable. The ${num(c.obsolete.length)} obsolete rows are in \`Reading/Database/datamap/obsolete.json\` and in the obsolete block of REA_03. Each axis card lists the ones of its class under "Obsolete here".`, '')
  return fileText(L)
}

// ---- every output --------------------------------------------------
// outputs(map) gives every file this writer owns, as [{ path, content, kind, station? }], paths relative to the repo root.
// `station: true` marks a file whose content also reads the station. The rest is made from the map alone.
// opts.root reads the station and the pivots of another checkout (tests).
// opts.check (the map tool with --check): a template is built for the station keys the file on disk points at, and
// the cards and the index count those. So a key another session added to the station never turns the check red.
// A template in order that points at other keys than the station holds today carries `behind: true`.
export function outputs(map, opts = {}) {
  const root = opts.root || REPO_ROOT
  const c = contextOf(map)
  const st = stationOf(root)
  const out = []
  const unread = [] // station outputs left out because a station file could not be read
  // `kind` says what a file is. The tool that writes or checks the files needs path, content and station.
  const both = (rel, content, kind, mark = {}) => { out.push({ path: `${AXIS_JSON}/${rel}`, content, kind, ...mark }, { path: `${AXIS_MD}/${rel}`, content, kind, ...mark }) }
  const fromStation = (what, make) => { try { make() } catch (e) { unread.push(`${what}: ${String(e.message).split('\n')[0]}`) } }

  // The placeholder templates: one for each variable, in the folder of its axis. They are made first, because
  // the cards and the index count their slots. Their pointers are read from the keys of the station.
  let T
  try { T = buildTemplates(map, { root, frozen: opts.check === true }) } catch (e) {
    // a station file that is not JSON, or a record of the map the station does not bear out (a cell named that is no cell,
    // a member beside the axis with no line, a count ahead of the station's): each says what to mend
    const why = String(e.message).split('\n')[0]
    throw new Error(e && e.constructor && e.constructor.name === 'StationError' ? `The placeholder templates could not be made, because a station file could not be read (${why}). Mend the station file, then run the tool again.` : `The placeholder templates could not be made: a record of the map and the station do not agree (${why}) Mend the record or the station, then run the tool again.`)
  }
  if (T.homeless.length) throw new Error(`${T.homeless.length === 1 ? 'A live class has' : `${T.homeless.length} live classes have`} no folder, so the templates of ${T.homeless.length === 1 ? 'its' : 'their'} variables have no place: ${T.homeless.join(', ')}. In datamap/axes.json, set station_folder or held_in on the axis, or flag it NEW_AXIS with a tier.`)
  c.templates = T
  // A template whose file on disk holds something a person typed where the tool does not keep it carries `hold`:
  // whoever writes or checks the outputs leaves that file as it is, prints holdLines(hold) and ends with a failure.
  // `parked` lists the values this run moves out of a slot, to be printed, and `loose` counts the values with no slot.
  for (const f of T.files) out.push({ path: f.path, content: f.content, kind: 'template', behind: f.behind, hold: f.hold, parked: f.parked, loose: f.loose, explain: (disk) => explainTemplate(disk, f.content) })

  // the axis cards and their index. The index counts what writers have filled in one marked part, which --check leaves out.
  both('00_AXES.md', axisIndex(c), 'index', { relaxed: withoutFilled })
  both(`${NO_AXIS_DIR}/README.md`, noAxisCard(c), 'no axis card')
  const folders = [...new Set(c.axes.filter((a) => a.station_folder).map((a) => a.station_folder))]
  for (const f of folders) both(`${f}/README.md`, folderCard(f, c, st), 'folder card')
  const fresh = c.axes.filter((a) => hasCard(a) && !stationHome(a))
  if (fresh.some((a) => !isNamed(a))) both(`${NEW_AXES_DIR}/README.md`, newAxesReadme(c), 'index')
  if (fresh.some(isNamed)) both(`${NAMED_DIR}/README.md`, namedReadme(c), 'index')
  for (const a of fresh) both(`${cardHome(a)}/README.md`, newAxisCard(a, c, st), isNamed(a) ? 'named axis card' : 'new axis card')
  // the files that hold each retired set of a folder: read from the station
  for (const f of folders) fromStation(`${f}/00_ORE_FILES.md`, () => { const text = oreFiles(f, c, st); if (text) both(`${f}/00_ORE_FILES.md`, text, 'ore files', { station: true }) })

  // the by-variable files
  out.push({ path: `${VAR_DIR}/00_INDEX.md`, content: variableIndex(c), kind: 'index' })
  for (const v of c.variables) {
    if (pivotOf(v)) continue
    // A record that repeats the text of a TEMPLATED file reads the station. Every other record is the map alone.
    const mark = templatedFile(v) && v.status !== 'planned' ? { station: true } : {}
    const push = () => {
      const f = recordFile(v, c, st)
      out.push({ path: `${VAR_DIR}/json/${slug(v.id)}.json`, content: f.json, kind: 'record', ...mark }, { path: `${VAR_DIR}/md/${slug(v.id)}.md`, content: f.md, kind: 'record', ...mark })
    }
    if (mark.station) fromStation(`the record of ${v.id}`, push)
    else push()
  }
  // The map block of each pivot the twin tool wrote. A pivot is a file of by_variable/json that holds `axes`.
  // The rest of such a file is station text, so it is marked. A pivot that is not on disk is left to the twin tool.
  const pivDir = path.join(root, VAR_DIR, 'json')
  for (const name of fs.existsSync(pivDir) ? fs.readdirSync(pivDir).filter((f) => f.endsWith('.json')).sort() : []) {
    fromStation(`the pivot ${name}`, () => {
      const text = fs.readFileSync(path.join(pivDir, name), 'utf8')
      const json = JSON.parse(text)
      if (!json.axes || typeof json.axes !== 'object') return
      const key = name.slice(0, -5)
      const block = pivotBlock(key, Object.keys(json.axes), c)
      const md = path.join(root, VAR_DIR, 'md', `${key}.md`)
      out.push({ path: `${VAR_DIR}/json/${name}`, content: withBlockJson(text, PIVOT_JSON_BLOCK ? block.json : null), kind: 'pivot', station: true })
      if (fs.existsSync(md)) out.push({ path: `${VAR_DIR}/md/${key}.md`, content: withBlockMd(fs.readFileSync(md, 'utf8'), block.md), kind: 'pivot', station: true })
    })
  }
  if (unread.length) console.warn(`! ${unread.length} file${unread.length === 1 ? '' : 's'} that repeat station text were left out, because a station file could not be read (${unread[0]}). Mend the station file and run node tools/build-template-twins.mjs.`)
  // A generated file under templates/ that is not what a tool last wrote (written.mjs) is held: never written over,
  // named with the lines that differ (B30, the check's rulings M2 and M3). A placeholder template keeps its own seal.
  const written = readWritten(root)
  for (const o of out) {
    if (o.hold || !isRecorded(o.path)) continue
    // a pivot is made from the page on disk (the twin tool's part, then this block), so only the record can tell a
    // change by hand there: what the tool would write now is no proof
    const h = handChange(o.path, o.kind === 'pivot' ? null : o.content, written, root)
    if (h) { const disk = fs.readFileSync(path.join(root, o.path), 'utf8'); o.hold = { file: o.path, generated: true, change: h, disk, found: h.lines.map((l) => ({ place: `line ${l.line}`, words: l.text })) } }
  }
  return out
}

// The map, from the loader of Phase 3 when it is there, else from the four files as they are.
// It throws when the source is missing, is not JSON or fails the loader's checks.
export async function loadTheMap(root = REPO_ROOT) {
  const file = path.join(__dirname, 'load.mjs')
  if (fs.existsSync(file)) return (await import(pathToFileURL(file).href)).loadMap(root === REPO_ROOT ? {} : { dir: path.join(root, SOURCE) })
  return readSource(root)
}

// A placeholder template that lies where the map places none (its variable is gone or renamed, or its axis moved
// to another folder): [{ path, moved_to, renamed_to, variable, safe, found, cure }]. `safe` says that taking it away
// loses nothing: read by meaning, it holds nothing the tool did not write itself. `found` names each place that holds words, with its first
// words, and `cure` says where the words go. A file that is not safe is never taken away.
export function strayTemplates(list, root = REPO_ROOT) {
  const placed = list.filter((o) => o.kind === 'template')
  if (!placed.length) return [] // the templates were not made in this run: nothing is a stray
  const keep = new Set(placed.map((o) => o.path))
  const byName = new Map(placed.map((o) => [path.posix.basename(o.path), o.path]))
  const out = []
  const sweep = (rel) => {
    const dir = path.join(root, rel)
    if (!fs.existsSync(dir)) return
    for (const d of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const child = `${rel}/${d.name}`
      if (d.isDirectory()) { sweep(child); continue }
      if (!isTemplateFile(d.name) || keep.has(child)) continue
      const r = readStray(path.join(root, child), placed)
      // the file the map places for the same variable: by its name, or by the variable the file names (a copy under another name)
      const moved = byName.get(d.name) || (r.same_variable && r.same_variable[0]) || null
      // Taken away only when, read by meaning, it holds nothing the tool did not write: no value in a slot, no row
      // in values_with_no_slot, no field or key of a person's own. Never because the same words stand in another file.
      const safe = r.found.length === 0
      const target = moved ? [{ path: moved, variable: r.variable }] : r.renamed_to
      const cure = target.length === 1
        ? `${moved ? 'The map places this template' : `The map no longer holds the variable ${r.variable}. A template with the same slots is`} at ${target[0].path}${moved ? '' : ` (the variable ${target[0].variable})`}. Each value named above belongs in "value" of the same slot in that file: move any that is not there yet. Put any other words into a slot whose state is empty there, into the station file where the line belongs, or into an archive file of your choice. Then this file holds no words you need: remove it yourself.`
        : target.length > 1
        ? `The map no longer holds the variable ${r.variable}. These templates hold the same slots: ${target.map((x) => x.path).join(', ')}. Move each value named above into "value" of the same slot in the one that is its new place, and any other words into a slot whose state is empty there, into the station file where the line belongs, or into an archive file of your choice. Then this file holds no words you need: remove it yourself.`
        : `The map no longer holds the variable ${r.variable || 'of this file'}, and no template of the map holds its slots. Move the words named above into the station file where each line belongs, or into an archive file of your choice. Then this file holds no words you need: remove it yourself.`
      out.push({ path: child, moved_to: moved, renamed_to: r.renamed_to, variable: r.variable, safe, found: r.found, cure })
    }
  }
  sweep(AXIS_JSON)
  return out
}

// What the tool says of a template that lies where the map places none and holds words: it is never taken away.
export const STRAY_WORDS = (n) => `${n} placeholder ${n === 1 ? 'template lies' : 'templates lie'} where the map places none and ${n === 1 ? 'holds' : 'hold'} a value a writer wrote or words typed by hand, so ${n === 1 ? 'it was' : 'they were'} left as ${n === 1 ? 'it is' : 'they are'}`
// The lines for one such file: the file, each place with its first words, and what to do with them.
export const strayLines = (x) => [
  `    ${x.path}`,
  ...x.found.slice(0, 8).map((f) => `      ${f.place}: ${f.words}${f.what ? `  (${f.what})` : ''}`),
  ...(x.found.length > 8 ? [`      and ${x.found.length - 8} more ${x.found.length - 8 === 1 ? 'place' : 'places'}`] : []),
  `    What to do: ${x.cure}`,
]

// A card of a new axis that the map no longer places where it lies (its tier changed, or it got a folder), and a
// placeholder template the map no longer places where it lies. Only a README.md under 00_NEW_AXES or 00_NAMED that carries
// the generated banner and is not an output counts as a card.
export function strayCards(list, root = REPO_ROOT) {
  const keep = new Set(list.map((o) => o.path))
  const found = strayTemplates(list, root).map((x) => x.path)
  const sweep = (rel) => {
    const dir = path.join(root, rel)
    if (!fs.existsSync(dir)) return
    for (const name of fs.readdirSync(dir).sort()) {
      const child = `${rel}/${name}`
      if (fs.statSync(path.join(root, child)).isDirectory()) sweep(child)
      else if (name === 'README.md' && !keep.has(child) && fs.readFileSync(path.join(root, child), 'utf8').includes(BANNER)) found.push(child)
    }
  }
  for (const d of [NEW_AXES_DIR, NAMED_DIR]) { sweep(`${AXIS_JSON}/${d}`); sweep(`${AXIS_MD}/${d}`) }
  return found
}
// Take the stray cards and templates away, and the folders they leave empty. A stray template that holds a value
// a writer wrote, which is in no other template, is never taken away: it is named, and --check keeps failing on it
// until a person has moved the value.
export function pruneStrayCards(list, root = REPO_ROOT, { say = true } = {}) {
  const held = strayTemplates(list, root).filter((x) => !x.safe)
  if (held.length && say) { console.warn(`! ${STRAY_WORDS(held.length)}:`); for (const x of held) for (const l of strayLines(x)) console.warn(l) }
  const keepThese = new Set(held.map((x) => x.path))
  // a stray card changed by hand since a tool wrote it, or never written by one, is kept and named (B30, M3)
  const written = readWritten(root)
  const kept = strayCards(list, root).filter((rel) => !keepThese.has(rel) && isRecorded(rel) && handChange(rel, null, written, root))
  if (kept.length) { console.error(`✗ ${kept.length} ${kept.length === 1 ? 'card the map no longer places was' : 'cards the map no longer places were'} changed by hand, so ${kept.length === 1 ? 'it is' : 'they are'} kept where ${kept.length === 1 ? 'it lies' : 'they lie'}: ${kept.join(', ')}. Move what you need from ${kept.length === 1 ? 'it' : 'them'}, then remove ${kept.length === 1 ? 'it' : 'them'} yourself.`); process.exitCode = 1 }
  const gone = strayCards(list, root).filter((rel) => !keepThese.has(rel) && !kept.includes(rel))
  if (gone.length) recordWritten([], gone, root)
  for (const rel of gone) {
    fs.rmSync(path.join(root, rel))
    let dir = path.dirname(path.join(root, rel))
    while ([NEW_AXES_DIR, NAMED_DIR].some((d) => dir.includes(`${path.sep}${d}${path.sep}`)) && !fs.readdirSync(dir).length) { fs.rmdirSync(dir); dir = path.dirname(dir) }
  }
  return gone
}

// The last step of build-template-twins.mjs: write every view of the map under templates/.
// The twin tool has just deleted and rebuilt by_axis/md and by_variable, so the same run puts the map's files back.
// If the map is missing or fails its checks, this step writes nothing and removes nothing, says so in
// one line and sets exit code 1. The station's own views (the twins, the pivots, corpus_review.html) are whole by then.
export async function writeStationViews(opts = {}) {
  const root = opts.root || REPO_ROOT
  let map
  try { map = opts.map || await loadTheMap(root) } catch (e) {
    const why = String((e && e.message) || e).split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 3).join(' ')
    console.error(`✗ The data variable map is not valid, so its views were not written and none was removed (${why}). The station's own views above are complete. Run node tools/build-data-var-map.mjs --check, mend Reading/Database/datamap, then run this tool again.`)
    process.exitCode = 1
    return { files: 0, changed: 0, pruned: [], failed: true }
  }
  let list
  try { list = outputs(map, { root }) } catch (e) {
    console.error(`✗ The views of the data variable map were not written and none was removed. ${String((e && e.message) || e)} The station's own views above are complete.`)
    process.exitCode = 1
    return { files: 0, changed: 0, pruned: [], failed: true }
  }
  let changed = 0
  // --restore (from the twin tool): a generated file changed by hand is kept whole in Reading/Database/md_restored, then written
  if (opts.restore) for (const o of list) if (o.hold && o.hold.generated) { console.log(`  kept a copy of ${o.path.replace('Reading/Database/templates/', '')} at ${keepCopy(o.path, root)}`); delete o.hold }
  const held = list.filter((o) => o.hold)
  for (const o of list) {
    if (o.hold) continue // a person typed something in it that the tool does not keep: the file is left as it is
    const file = path.join(root, o.path)
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === o.content) continue
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, o.content, 'utf8')
    changed++
    for (const x of o.parked || []) console.log(parkedLine(o.path, x))
  }
  recordWritten(list.filter((o) => !o.hold && isRecorded(o.path)).map((o) => [o.path, o.content]), [], root)
  const heldFiles = new Set(list.filter((o) => o.hold).map((o) => o.hold.file))
  const heldStrays = strayTemplates(list, root).filter((x) => !x.safe && !heldFiles.has(x.path))
  const pruned = pruneStrayCards(list, root, { say: false })
  const count = (kind, dir) => list.filter((o) => o.kind === kind && o.path.startsWith(`${dir}/`)).length
  const inFolders = count('folder card', AXIS_JSON)
  const fresh = count('new axis card', AXIS_JSON)
  const namedCards = count('named axis card', AXIS_JSON)
  console.log(`✓ ${inFolders + fresh + namedCards} axis cards (${inFolders} station folders, ${fresh} new axes, ${namedCards} classes named in REA_01) and 00_AXES.md in ${path.join(root, AXIS_JSON)}, copied to by_axis/md`)
  console.log(`✓ ${count('record', `${VAR_DIR}/md`)} variable records (json + md), the map block in ${count('pivot', `${VAR_DIR}/md`)} pivots and 00_INDEX.md in ${path.join(root, VAR_DIR)}`)
  console.log(`✓ ${count('template', AXIS_JSON)} placeholder templates, one for each variable, in the folder of its axis under ${path.join(root, AXIS_JSON)}`)
  if (pruned.length) console.log(`  took away ${pruned.length} card${pruned.length === 1 ? '' : 's'} or template${pruned.length === 1 ? '' : 's'} the map no longer places there: ${pruned.join(', ')}`)
  const loose = list.filter((o) => o.loose && !o.hold)
  if (loose.length) console.log(looseLine(loose.map((o) => o.path)))
  if (held.length) {
    sayHeldViews(held, console.error)
    process.exitCode = 1
  }
  if (heldStrays.length) {
    console.error(`✗ ${STRAY_WORDS(heldStrays.length)}:`)
    for (const x of heldStrays) for (const l of strayLines(x)) console.error(l)
    process.exitCode = 1
  }
  return { files: list.length, changed, pruned, held: held.length + heldStrays.length }
}

// The held files of a run, said by kind: a template a person typed into, a generated file changed by hand (B30).
export function sayHeldViews(held, say, indent = '') {
  const gen = held.filter((o) => o.hold.generated)
  const tpl = held.filter((o) => !o.hold.generated)
  if (tpl.length) {
    say(`${indent}✗ ${HOLD_HEAD(tpl.length)}`)
    for (const o of tpl) for (const line of holdLines(o.hold)) say(line)
    say(`  ${WHAT_TO_DO}`)
  }
  if (gen.length) {
    say(`${indent}✗ ${HELD_HEAD(gen.length)}`)
    for (const o of gen) for (const line of heldLines(o.hold.file, o.hold.change, o.hold.disk)) say(line)
    say(`  ${HELD_WHAT_TO_DO}`)
  }
}

// The line the tool prints when a run moves a value out of its slot, and the warning while a template holds one.
export const parkedLine = (file, x) => `  ! a value left its slot: ${file}, slot "${x.slot}": ${JSON.stringify(x.words)}. ${x.why} It is at the end of the file, under values_with_no_slot.`
export const looseLine = (paths) => `  ! ${paths.length} placeholder ${paths.length === 1 ? 'template holds' : 'templates hold'} a value with no slot (${paths.slice(0, 5).map((p) => p.split('/').pop()).join(', ')}${paths.length > 5 ? ` and ${paths.length - 5} more` : ''}). A warning, not a failure. ${PARKED_CURE}`
export { HOLD_HEAD, holdLines, WHAT_TO_DO }

// Run alone: node tools/datamap/stationViews.mjs   writes the views (the pivots must be on disk).
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await writeStationViews()
