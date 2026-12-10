// ===================================================================
// ELEMENTUM · the data variable map · the recount
// ===================================================================
// The map says how many lines of each variable are written (`written` in
// Reading/Database/datamap/variables.json). That number is typed by hand, and
// content sessions write into the station every day. This module counts the
// station again and sets the two side by side:
//
//   1. For every variable whose source is the station: the lines the station
//      holds for it, against `written` plus `written_unreachable` (lines the
//      engine cannot reach are written too). For a line written again each year
//      sign, the signs the station holds against `per_signs_written`.
//   2. Every key family of the station that no variable, no key of
//      variables.json · keys and no obsolete row claims: a registry key of an
//      axis folder, a template of a TEMPLATED file, a unit family, a retired set.
//   3. Every note of the source that cites `File.js:NNN` where the file has
//      fewer than NNN lines, or is no longer there. And every citation
//      `File.js:NNN NAME` (a name of code right after the number) whose line no
//      longer holds NAME: the line moved inside its file.
//   4. Every axis flagged NEW_AXIS with a station JSON file in a folder of its own
//      under by_axis/json/ (named by its id, or by its station_folder when no other
//      axis shares that folder). The folder named by its id is its card folder when the
//      axis has no station folder (B33), and a file there is its home by ruling Q34
//      (7 December 2026): said, not warned.
//   5. Every placeholder template that is behind the station: it points at other
//      station keys than the station holds today (tools/datamap/templates.mjs
//      finds them, and tools/qa-data-var-map.mjs hands the list to report()).
//
// Nothing here fails a check: a difference is a warning, so `npm run check`
// stays green when a content session writes lines. One exception: a station file
// that is not JSON stops the recount with a StationError that names the file, and
// tools/qa-data-var-map.mjs then exits 1. tools/qa-data-var-map.mjs prints the
// result. Reading/Database/datamap/_recount.json is the record of it: a plain run
// of tools/build-data-var-map.mjs writes it (so does qa-data-var-map.mjs --write),
// and --check compares it (recordOf and compareRecord below).
//
// How a variable finds its lines (the key grammar of the station):
//   a registry key      source.path `<FOLDER>/*.json` or `<FOLDER>/{a,b}.json`, source.key `candidates.<key>`.
//                       Every line of text under that key, in every file named. A claim on named
//                       files takes those files away from the claim on the whole folder.
//   a template          source.path `TEMPLATED/<file>.json`, source.key `candidates.<name>`. Every line of text.
//   a card file         source.path `<AXIS>/<file>.json` in the card folder of a class with no station folder (a station
//                       file beside the card of its class, owner Q34, B33), source.key `candidates.<name>`. Every line
//                       of text, as a template.
//   a unit family       source.path `TEMPLATED/<file>.json`, source.key `candidates.units[...]`. A unit key reads
//                       `<NS> <value> · <part>.<part>...` (tpl_year has no NS). The variable's id names the
//                       family: `<file> · <NS> · <part>[.<part>]`. A key belongs to the variable whose parts
//                       are the longest prefix of the key's parts. A variable whose id names no key
//                       (`head.lead`) takes what is left of the family its example key names.
// A leaf that is not a line (an id, a tag, a status word) is named in LEAF_RULES.
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import { REPO_ROOT } from './load.mjs'

export const STATION_DIR = 'Reading/Database/templates/by_axis/json'
const AXES_FILE = 'Reading/Database/datamap/axes.json'
export const RECOUNT_PATH = 'Reading/Database/datamap/_recount.json'
const APP = path.join(REPO_ROOT, 'Elementum_App')

// Leaves under a registry key that are not lines to write. `only` keeps the named leaves, `skip` drops them.
const LEAF_RULES = {
  'CONDITION.reading': { skip: ['status'] }, // "ruled": a status word, not a line
  'FUNCTION_METRICS.bars': { skip: ['key', 'god'] }, // the code key and the Chinese god name
  'STEM.gifts': { only: ['phrase', 'desc'] }, // dim, door, face and echo_of are tags
  'STEM.shadows': { only: ['phrase', 'desc'] },
}

const isText = (x) => typeof x === 'string' && x.trim() !== ''
// Every line of text under a value, with the name of the leaf that holds it.
function* leaves(v, name = '') {
  if (isText(v)) yield name
  else if (Array.isArray(v)) for (const x of v) yield* leaves(x, name)
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) yield* leaves(x, k)
}
function countLines(value, rule) {
  let n = 0
  for (const leaf of leaves(value)) {
    if (rule && rule.only && !rule.only.includes(leaf)) continue
    if (rule && rule.skip && rule.skip.includes(leaf)) continue
    n++
  }
  return n
}

// ---- the station, read once
// A station file that cannot be read as JSON. The recount cannot count around it, so the check fails and names it.
export class StationError extends Error {
  constructor(file, cause) {
    super(`${file} is not JSON (${cause}). The recount cannot run until the file is mended.`)
    this.file = file
  }
}
// The station folders: every folder an axis names as its station_folder or held_in in datamap/axes.json (of the
// checkout read, else of this one). Every other folder of by_axis/json whose name does not start with `_` is the card
// folder of one class with no station folder (B33, owner Q43 to Q45: the 00_ holding folders are retired), or
// DERIVED, which holds only placeholder templates.
export function stationFolderNames(root = REPO_ROOT) {
  const file = [path.join(root, AXES_FILE), path.join(REPO_ROOT, AXES_FILE)].find((f) => fs.existsSync(f))
  const axes = JSON.parse(fs.readFileSync(file, 'utf8')).axes
  return new Set(axes.flatMap((a) => [a.station_folder, a.held_in]).filter(Boolean))
}
export function readStation(root = REPO_ROOT) {
  const dir = path.join(root, STATION_DIR)
  // A folder whose name starts with `_` is not a station folder, and neither is a card folder. A file that
  // ends in .template.json is a placeholder of the map (tools/datamap/templates.mjs), not a station file.
  const stationNames = stationFolderNames(root)
  const dirs = fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name).sort()
  const folders = dirs.filter((d) => stationNames.has(d))
  const cardDirs = new Set(dirs.filter((d) => !stationNames.has(d)))
  const registry = {} // folder -> key -> [{ file, value }]
  const templated = {} // file -> { units: { key: text } | null, templates: { name: value } }
  const ore = {} // folder -> set name -> files that hold it
  const filesOf = {}
  for (const folder of folders) {
    const files = fs.readdirSync(path.join(dir, folder)).filter((f) => f.endsWith('.json') && !f.endsWith('.template.json')).sort()
    filesOf[folder] = files.map((f) => f.slice(0, -5))
    for (const f of files) {
      const name = f.slice(0, -5)
      let doc
      try { doc = JSON.parse(fs.readFileSync(path.join(dir, folder, f), 'utf8')) } catch (e) { throw new StationError(`${STATION_DIR}/${folder}/${f}`, String((e && e.message) || e)) }
      const cand = doc.candidates || {}
      for (const set of [doc.__ore, cand.__ore]) {
        if (!set || typeof set !== 'object') continue
        for (const k of Object.keys(set)) ((ore[folder] ||= {})[k] ||= []).push(name)
      }
      if (folder === 'TEMPLATED') {
        const t = (templated[name] = { units: null, templates: {} })
        for (const [k, v] of Object.entries(cand)) {
          if (k === '__ore') continue
          if (k === 'units' && v && typeof v === 'object' && !Array.isArray(v)) t.units = v
          else t.templates[k] = v
        }
      } else {
        for (const [k, v] of Object.entries(cand)) {
          if (k === '__ore') continue
          ;((registry[folder] ||= {})[k] ||= []).push({ file: name, value: v })
        }
      }
    }
  }
  // The station files beside a card in a card folder (owner Q34, 7 December 2026: a class with no station folder of its
  // own keeps its station JSON beside its card). The same files the twin tool mirrors: every *.json of the folder that
  // is not a placeholder template. Read as a template file is read: each key of its candidates is one place (B26 S6).
  // cards: 'LIFT/lifts' -> { templates: { name: value } }
  const cards = {}
  const walk = (rel) => {
    for (const e of fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const child = `${rel}/${e.name}`
      if (e.isDirectory() || !e.name.endsWith('.json') || e.name.endsWith('.template.json')) continue
      let doc
      try { doc = JSON.parse(fs.readFileSync(path.join(dir, child), 'utf8')) } catch (err) { throw new StationError(`${STATION_DIR}/${child}`, String((err && err.message) || err)) }
      const c = (cards[child.slice(0, -5)] = { templates: {} })
      for (const [k, v] of Object.entries(doc.candidates || {})) if (k !== '__ore') c.templates[k] = v
      // its retired sets, by the folder of the card (the sync keeps a replaced word in candidates.__ore)
      for (const set of [doc.__ore, (doc.candidates || {}).__ore]) {
        if (!set || typeof set !== 'object') continue
        for (const k of Object.keys(set)) ((ore[rel] ||= {})[k] ||= []).push(e.name.slice(0, -5))
      }
    }
  }
  for (const d of cardDirs) walk(d)
  return { dir, folders, filesOf, registry, templated, ore, cards, cardDirs }
}

// ---- the grammar of a unit key and of a claim
// `ENERGY action · day.even.a` -> { ns: 'ENERGY', parts: ['day', 'even', 'a'] }. `hex.1.3` (tpl_year) -> { ns: '', parts: [...] }.
export function parseUnitKey(key) {
  const m = /^([A-Z][A-Z_]*)(?: \S+)? · (.*)$/.exec(key)
  return m ? { ns: m[1], parts: m[2].split('.') } : { ns: '', parts: key.split('.') }
}
// The family a unit key falls in when no variable claims it: the first part, two parts under `lived.` or `title.`, three under `lived.title.`.
export function familyOf(key) {
  const { ns, parts } = parseUnitKey(key)
  const n = parts[0] === 'lived' && parts[1] === 'title' ? 3 : parts[0] === 'lived' || parts[0] === 'title' ? 2 : 1
  return { ns, parts: parts.slice(0, n) }
}
const famName = (f) => (f.ns ? `${f.ns} · ` : '') + f.parts.join('.')
const JIAZI = /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/

// Where a row of the map says its content lives. Gives null when it names no place in the station.
//   { shape: 'registry', folder, files: null | [names], key }
//   { shape: 'template', file, key }
//   { shape: 'card', file: 'LIFT/lifts', key }
//   { shape: 'units', file, example: 'the key in the brackets' | null }
//   { shape: 'ore', folder, set }
// `cardDirs` is the set of card folders of the station read (readStation gives it).
export function parsePlace(p, k, cardDirs = new Set()) {
  const pathText = String(p || '')
  const keyText = String(Array.isArray(k) ? k.join(', ') : k || '')
  // a station file beside the card of its class in a card folder (owner Q34): one file, each key of its candidates one place
  const cm = /^([0-9A-Z_]+)\/(\*|\{[^}]+\}|[\w.-]+)\.json$/.exec(pathText)
  if (cm && cardDirs.has(cm[1])) {
    const om = /^__ore\.(.+)$/.exec(keyText)
    if (om) return { shape: 'ore', folder: cm[1], set: om[1] }
    const tm = /^candidates\.([\w$]+)/.exec(keyText)
    return tm && !/^[*{]/.test(cm[2]) ? { shape: 'card', file: `${cm[1]}/${cm[2]}`, key: tm[1] } : null
  }
  const pm = /^([A-Z_]+)\/(\*|\{[^}]+\}|[\w.-]+)\.json$/.exec(pathText)
  if (!pm) return null
  const folder = pm[1]
  const ore = /^__ore\.(.+)$/.exec(keyText)
  if (ore) return { shape: 'ore', folder, set: ore[1] }
  if (folder === 'TEMPLATED' && pm[2] !== '*') {
    const file = pm[2]
    if (/^candidates\.units\b/.test(keyText) || /^candidates\.[A-Z_]+ · /.test(keyText)) {
      const ex = /\["([^"]+)"\]/.exec(keyText)
      return { shape: 'units', file, example: ex ? ex[1].replace(/\{[^}]*\}/g, 'x') : null }
    }
    const tm = /^candidates\.([\w$]+)/.exec(keyText)
    return tm ? { shape: 'template', file, key: tm[1] } : null
  }
  const km = /^candidates\.([\w$]+)/.exec(keyText)
  if (!km) return null
  const files = pm[2] === '*' ? null : pm[2].startsWith('{') ? pm[2].slice(1, -1).split(',').map((x) => x.trim()) : [pm[2]]
  return { shape: 'registry', folder, files, key: km[1] }
}

// The family a row names by its id: `tpl_depth · TEMPLATED · bond.none_hard` -> { ns: 'TEMPLATED', parts: ['bond', 'none_hard'] }.
function idFamily(id, file) {
  if (!id.startsWith(`${file} · `)) return null
  const rest = id.slice(file.length + 3)
  const m = /^([A-Z][A-Z_]*) · (.+)$/.exec(rest)
  return m ? { ns: m[1], parts: m[2].split('.') } : { ns: '', parts: rest.split('.') }
}
const isPrefix = (a, b) => a.length <= b.length && a.every((x, i) => x === b[i])

// Every line of text under a value, with the way to it: [{ steps: ['gifts', 0, 'phrase'], leaf: 'phrase', names: [] }].
// `names` holds the name an item of a list gives itself under `key` (a bar of a measure: independence), which the way
// to the line does not spell.
// `items` names each item of a list on the way that gives itself no name: the word before the list and the item's
// number from 1 ([{ after: 'gifts', n: 1 }]). The data variable map spells such an item as a form (B29).
function* leafPaths(v, steps = [], name = '', names = [], items = []) {
  if (isText(v)) yield { steps, leaf: name, names, items }
  else if (Array.isArray(v)) for (let i = 0; i < v.length; i++) {
    const named = v[i] && typeof v[i] === 'object' && typeof v[i].key === 'string'
    const before = [...steps].reverse().find((x) => typeof x === 'string') ?? null
    yield* leafPaths(v[i], [...steps, i], name, named ? [...names, v[i].key] : names, named ? items : [...items, { after: before, n: i + 1 }])
  }
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) yield* leafPaths(x, [...steps, k], k, names, items)
}
const keptLeaves = (value, rule) => [...leafPaths(value)].filter((l) => !(rule && rule.only && !rule.only.includes(l.leaf)) && !(rule && rule.skip && rule.skip.includes(l.leaf)))
// The way to a line as a key a reader can follow: candidates.gifts[0].phrase
const keyText = (steps) => steps.reduce((out, x) => (typeof x === 'number' ? `${out}[${x}]` : /^[A-Za-z_$][\w$]*$/.test(x) ? `${out}.${x}` : `${out}[${JSON.stringify(x)}]`), 'candidates')

// ---- who claims what in the station: the place of every variable, and the keys each unit family holds
export function claimsOf(map, st) {
  // -- who claims what
  // Registry keys and templates: claimants by place. Unit families: claimants by file, with the family each names.
  const regClaims = {} // `${folder}|${key}` -> [{ who, files, v }]
  const tplClaims = {} // `${file}|${key}` -> [{ who, v }]
  const unitClaims = {} // file -> [{ who, fam, fallback, v, keys: [] }]
  const oreClaims = new Set() // `${folder}|${set}`
  const claim = (who, place, v, id) => {
    if (!place) return false
    if (place.shape === 'registry') (regClaims[`${place.folder}|${place.key}`] ||= []).push({ who, files: place.files, v })
    else if (place.shape === 'template' || place.shape === 'card') (tplClaims[`${place.file}|${place.key}`] ||= []).push({ who, v })
    else if (place.shape === 'ore') oreClaims.add(`${place.folder}|${place.set}`)
    else if (place.shape === 'units') {
      const fam = (id && idFamily(id, place.file)) || (place.example ? familyOf(place.example) : null)
      const fallback = place.example ? familyOf(place.example) : null
      if (fam) (unitClaims[place.file] ||= []).push({ who, fam, fallback, v, keys: [] })
      else return false
    }
    return true
  }
  const stationVars = map.variables.filter((v) => v.source && v.source.kind === 'station')
  const placeOf = new Map()
  for (const v of stationVars) {
    let place = parsePlace(v.source.path, v.source.key, st.cardDirs)
    // A variable of a file of units is found by its id, whatever its source.key says: a planned family
    // ("to be written") is counted from the day its first key is in the station.
    const tf = /^TEMPLATED\/([\w.-]+)\.json$/.exec(String(v.source.path || ''))
    // But a record that names a key the file holds beside `units` is read at that key (B32: the planned families of
    // tpl_almanac have their place beside `units`, which a generator copies whole into an app module).
    const besideUnits = place && place.shape === 'template' && tf && st.templated[tf[1]] && Object.hasOwn(st.templated[tf[1]].templates, place.key)
    if (tf && st.templated[tf[1]] && st.templated[tf[1]].units && idFamily(v.id, tf[1]) && (!place || place.shape !== 'units') && !besideUnits) place = { shape: 'units', file: tf[1], example: null }
    // A planned variable that names a key another variable holds, or no key at all, has no lines of its own yet.
    const notYet = v.status === 'planned' && (!place || (place.shape !== 'units' && /to be written/.test(String(v.source.key))))
    if (notYet) { placeOf.set(v.id, null); continue }
    placeOf.set(v.id, place)
    if (!claim(`variable ${v.id}`, place, v, v.id)) placeOf.set(v.id, null)
  }
  // A variable drawn from code whose station twin no code reads (rulings 21 and 33): the twin is claimed, not counted.
  for (const v of map.variables) if (v.source && v.source.twin && v.source.twin.kind === 'station') claim(`the twin of variable ${v.id}`, parsePlace(v.source.twin.path, v.source.twin.key, st.cardDirs), null, v.id)
  for (const k of map.keys) {
    const [p, key] = String(k.station_path || '').split(' · ')
    claim(`key ${k.id}`, parsePlace(p, key, st.cardDirs), null, k.id)
  }
  for (const o of map.obsolete) {
    const li = String(o.lives_in || '')
    const i = li.indexOf(' · ')
    if (i < 0) continue
    claim(`obsolete row ${o.id}`, parsePlace(li.slice(0, i), li.slice(i + 3), st.cardDirs), null, o.id)
  }

  // -- unit families: give every key of a file to the claimant with the longest prefix
  const unitsLeft = {} // file -> keys no row claims
  for (const [file, t] of Object.entries(st.templated)) {
    if (!t.units) continue
    const list = unitClaims[file] || []
    const left = []
    for (const [key, text] of Object.entries(t.units)) {
      const k = parseUnitKey(key)
      let best = null
      for (const c of list) if (c.fam.ns === k.ns && isPrefix(c.fam.parts, k.parts) && (!best || c.fam.parts.length > best.fam.parts.length)) best = c
      if (best) best.keys.push({ key, text })
      else left.push({ key, text, k })
    }
    // A claimant whose id names no key takes what is left of the family its example key names.
    const still = []
    for (const u of left) {
      const c = list.find((x) => !x.keys.length && x.fallback && x.fallback.ns === u.k.ns && isPrefix(x.fallback.parts, u.k.parts))
      if (c) (c.late ||= []).push(u)
      else still.push(u)
    }
    for (const c of list) if (c.late) { c.keys.push(...c.late.map((u) => ({ ...u, late: true }))); delete c.late }
    unitsLeft[file] = still
  }

  return { stationVars, placeOf, regClaims, tplClaims, unitClaims, oreClaims, unitsLeft }
}

// Every line of text the station holds for one variable, in the order of the station, with the place of each:
//   [{ file: 'STEM/jia.json', key: 'candidates.manifesto', tokens: ['jia'] }]
// `file` is relative to by_axis/json. `key` is the way to the line inside the file. `tokens` are the words that
// name the cell: the file name of a member file, the keys on the way down, or the parts of a unit key after
// the family the variable names. Gives [] for a variable with no place of its own in the station.
// The count of this list is the count the recount sets against `written`.
export function linesOfVariable(v, claims, st) {
  const place = claims.placeOf.get(v.id)
  if (!place) return []
  const rule = LEAF_RULES[v.id]
  const out = []
  const words = (steps) => steps.filter((x) => typeof x === 'string')
  if (place.shape === 'registry') {
    const all = (st.registry[place.folder] || {})[place.key] || []
    const others = (claims.regClaims[`${place.folder}|${place.key}`] || []).filter((c) => c.files)
    const mine = place.files ? all.filter((x) => place.files.includes(x.file)) : all.filter((x) => !others.some((c) => c.files.includes(x.file)))
    for (const x of mine) for (const l of keptLeaves(x.value, rule)) out.push({ file: `${place.folder}/${x.file}.json`, key: keyText([place.key, ...l.steps]), tokens: [x.file, ...l.names, ...words(l.steps)], items: l.items })
  } else if (place.shape === 'template') {
    const t = st.templated[place.file]
    if (t && place.key in t.templates) for (const l of keptLeaves(t.templates[place.key], rule)) out.push({ file: `TEMPLATED/${place.file}.json`, key: keyText([place.key, ...l.steps]), tokens: [...l.names, ...words(l.steps)], items: l.items })
  } else if (place.shape === 'card') {
    const t = (st.cards || {})[place.file]
    if (t && place.key in t.templates) for (const l of keptLeaves(t.templates[place.key], rule)) out.push({ file: `${place.file}.json`, key: keyText([place.key, ...l.steps]), tokens: [...l.names, ...words(l.steps)], items: l.items, card: true })
  } else if (place.shape === 'units') {
    const c = (claims.unitClaims[place.file] || []).find((x) => x.v === v)
    for (const u of c ? c.keys.filter((k) => isText(k.text)) : []) {
      const m = /^([A-Z][A-Z_]*)(?: (\S+))? · (.*)$/.exec(u.key)
      const parts = m ? m[3].split('.') : u.key.split('.')
      // the value after the namespace names a member too (ENERGY action, SEASON xin.zi), but not the file name of a TEMPLATED or PUSH key
      const idParts = m && m[2] && m[1] !== 'TEMPLATED' && m[1] !== 'PUSH' ? m[2].split('.') : []
      const lead = u.late ? c.fallback.parts.length : c.fam.parts.length
      out.push({ file: `TEMPLATED/${place.file}.json`, key: keyText(['units', u.key]), tokens: [...idParts, ...parts.slice(lead)], unit: u.key })
    }
  }
  return out
}

// ---- the recount
export function recount(map, opts = {}) {
  const root = opts.root || REPO_ROOT
  const st = readStation(root)
  const rows = []
  const notes = []
  const { stationVars, placeOf, regClaims, tplClaims, unitClaims, oreClaims, unitsLeft } = claimsOf(map, st)

  // -- 1. the lines of each station variable
  for (const v of stationVars) {
    const place = placeOf.get(v.id)
    const says = { written: v.written, unreachable: v.written_unreachable || 0, units: v.units }
    if (v.per) says.signs = [...(v.per_signs_written || [])].sort()
    // lines of the sign due next written so far (B30, the owner writing in an md twin): counted, and the sign is in progress
    if (v.per && v.per_next_sign_written) says.due = { sign: v.per_next_sign, written: v.per_next_sign_written }
    const row = { id: v.id, status: v.status, shape: place ? place.shape : 'none', says, holds: null, signs: null, state: 'not counted', why: '' }
    rows.push(row)
    if (!place) {
      row.why = v.status === 'planned' ? 'planned, and its source names no key of its own yet' : 'its source names no key of the station this tool can read'
      if (v.status !== 'planned') notes.push(`${v.id}: ${row.why} (${v.source.path} · ${v.source.key})`)
      continue
    }
    let lines = 0
    let signs = null
    if (place.shape === 'registry') {
      const all = (st.registry[place.folder] || {})[place.key]
      if (!all) { row.holds = 0; row.why = `the folder ${place.folder} holds no key ${place.key}` } else {
        const others = (regClaims[`${place.folder}|${place.key}`] || []).filter((c) => c.files)
        const mine = place.files ? all.filter((x) => place.files.includes(x.file)) : all.filter((x) => !others.some((c) => c.files.includes(x.file)))
        for (const x of mine) lines += countLines(x.value, LEAF_RULES[v.id])
      }
    } else if (place.shape === 'template') {
      const t = st.templated[place.file]
      if (!t || !(place.key in t.templates)) { row.why = `${place.file}.json holds no template ${place.key}` } else lines = countLines(t.templates[place.key], LEAF_RULES[v.id])
    } else if (place.shape === 'card') {
      const t = (st.cards || {})[place.file]
      if (!t || !(place.key in t.templates)) { row.holds = 0; row.why = `${place.file}.json holds no key ${place.key}` } else lines = countLines(t.templates[place.key], LEAF_RULES[v.id])
    } else if (place.shape === 'units') {
      const c = (unitClaims[place.file] || []).find((x) => x.v === v)
      const mine = c ? c.keys.filter((u) => isText(u.text)) : []
      lines = mine.length
      if (v.per) signs = [...new Set(mine.flatMap((u) => parseUnitKey(u.key).parts.filter((p) => JIAZI.test(p))))].sort()
    }
    row.holds = lines
    row.signs = signs
    const want = says.written + says.unreachable + (says.due ? says.due.written : 0)
    const signsSaid = says.due ? [...says.signs, says.due.sign].sort() : says.signs
    const signsDiffer = v.per && signs && (signs.length !== signsSaid.length || signs.some((x) => !signsSaid.includes(x)))
    if (lines === want && !signsDiffer) row.state = 'agrees'
    else if (lines > want) { row.state = 'behind'; row.why ||= `the station holds ${lines - want} more ${lines - want === 1 ? 'line' : 'lines'} than the map counts` } else if (lines < want) { row.state = 'ahead'; row.why ||= `the map counts ${want - lines} more ${want - lines === 1 ? 'line' : 'lines'} than the station holds` } else { row.state = 'behind'; row.why = `the signs written differ: the station holds ${signs.join(', ') || 'none'}` }
  }

  // -- 2. key families nobody claims
  const unclaimed = []
  for (const [folder, keys] of Object.entries(st.registry)) {
    for (const [key, list] of Object.entries(keys)) {
      const claims = regClaims[`${folder}|${key}`] || []
      const lines = list.reduce((n, x) => n + countLines(x.value), 0)
      if (!claims.length) { unclaimed.push({ kind: 'registry key', where: `${folder}/*.json`, family: `candidates.${key}`, files: list.length, lines }); continue }
      if (claims.some((c) => !c.files)) continue
      const named = new Set(claims.flatMap((c) => c.files))
      const loose = list.filter((x) => !named.has(x.file))
      if (loose.length) unclaimed.push({ kind: 'registry key', where: `${folder}/{${loose.map((x) => x.file).join(',')}}.json`, family: `candidates.${key}`, files: loose.length, lines: loose.reduce((n, x) => n + countLines(x.value), 0) })
    }
  }
  for (const [file, t] of Object.entries(st.templated)) {
    for (const [name, value] of Object.entries(t.templates)) {
      if (!(tplClaims[`${file}|${name}`] || []).length) unclaimed.push({ kind: 'template', where: `TEMPLATED/${file}.json`, family: `candidates.${name}`, files: 1, lines: countLines(value) })
    }
    const fams = {}
    for (const u of unitsLeft[file] || []) (fams[famName(familyOf(u.key))] ||= []).push(u.key)
    for (const [fam, ks] of Object.entries(fams)) unclaimed.push({ kind: 'unit family', where: `TEMPLATED/${file}.json`, family: `${file} · ${fam}`, files: 1, lines: ks.length, example: ks[0] })
  }
  for (const [file, t] of Object.entries(st.cards || {})) {
    for (const [name, value] of Object.entries(t.templates)) {
      if (!(tplClaims[`${file}|${name}`] || []).length) unclaimed.push({ kind: 'card key', where: `${file}.json`, family: `candidates.${name}`, files: 1, lines: countLines(value) })
    }
  }
  const retired = []
  for (const [folder, sets] of Object.entries(st.ore)) for (const [set, files] of Object.entries(sets)) if (!oreClaims.has(`${folder}|${set}`)) retired.push({ kind: 'retired set', where: `${folder}/*.json`, family: `__ore.${set}`, files: files.length })

  // -- 3. code lines cited in the source
  const cited = citedLines(map)

  // -- 4. a new axis with station files of its own: in a folder named by its id, which is its card folder when the
  // axis has no station folder (B33), or in the folder its station_folder names when no other axis shares it (a home
  // under another name). A folder shared with another axis (GOD_DOMAIN_PERIOD_SIDE held inside GOD) is not its own.
  const homed = []
  const sharedFolder = (a, folder) => map.axes.some((b) => b !== a && (b.id === folder || b.station_folder === folder || b.held_in === folder))
  for (const a of map.axes) {
    if (!(a.flags || []).includes('NEW_AXIS')) continue
    const places = [{ where: a.station_folder || a.held_in ? 'own' : 'card', folder: a.id }]
    if (a.station_folder && a.station_folder !== a.id && !sharedFolder(a, a.station_folder)) places.push({ where: 'station_folder', folder: a.station_folder })
    for (const p of places) {
      const dir = path.join(st.dir, p.folder)
      if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) continue
      const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.endsWith('.template.json'))
      if (files.length) homed.push({ axis: a.id, display: a.display, where: p.where, folder: `${STATION_DIR}/${p.folder}`, files: files.length, tier: a.new_axis_tier || null })
    }
  }

  const differ = rows.filter((r) => r.state === 'behind' || r.state === 'ahead')
  return {
    hash: map.hash,
    station_variables: rows.length,
    counted: rows.filter((r) => r.state !== 'not counted').length,
    agree: rows.filter((r) => r.state === 'agrees').length,
    differ: differ.length,
    rows,
    unclaimed,
    retired_unclaimed: retired,
    cited_lines: cited,
    new_axis_with_station_files: homed,
    notes,
  }
}

// ---- code lines cited in the notes of the source
// `chaptersResolve.js:201` or `components/reading/domainsResolve.js:182 to 189`. A citation is stale when the
// file has fewer lines than the number, or when no file of that name is left.
// A citation followed by a name of code (`journeyData.js:29 EL_HZ holds...`, `depthResolve.js:93 decLabel`) says
// what is on that line. It has moved when no line of the span holds the name. Only a name that cannot be an English
// word is tested (a capital inside it, an underscore, or three capitals or more), and only when one file answers to
// the citation, so a sentence that goes on after the number never warns.
let fileIndex = null
function indexFiles() {
  if (fileIndex) return fileIndex
  fileIndex = { byRel: new Map(), byBase: new Map() }
  const walk = (dir, rel) => {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      if (d.name === 'node_modules' || d.name === 'dist' || d.name.startsWith('.')) continue
      const p = path.join(dir, d.name)
      const r = rel ? `${rel}/${d.name}` : d.name
      if (d.isDirectory()) walk(p, r)
      else if (/\.(jsx?|mjs|css)$/.test(d.name)) {
        fileIndex.byRel.set(r, p)
        ;(fileIndex.byBase.get(d.name) || fileIndex.byBase.set(d.name, []).get(d.name)).push(r)
      }
    }
  }
  for (const top of ['src', 'tools', 'workers', 'functions']) if (fs.existsSync(path.join(APP, top))) walk(path.join(APP, top), top)
  return fileIndex
}
// The lines of a file as an editor numbers them: a newline at the end opens no line of its own.
const textOf = new Map()
const linesTextOf = (abs) => {
  if (!textOf.has(abs)) { const l = fs.readFileSync(abs, 'utf8').split('\n'); if (l.length > 1 && l[l.length - 1] === '') l.pop(); textOf.set(abs, l) }
  return textOf.get(abs)
}
const linesOf = (abs) => linesTextOf(abs).length
const isCodeName = (n) => /[a-z][A-Z]/.test(n) || /^[A-Za-z$]\w*_\w*$/.test(n) || /^[A-Z][A-Z0-9]{2,}$/.test(n)
function resolveCited(cite) {
  const ix = indexFiles()
  const clean = cite.replace(/^(?:Elementum_App\/)/, '')
  const tries = [clean, `src/${clean}`, `src/components/${clean}`, `src/engine/${clean}`, `src/content/${clean}`]
  for (const t of tries) if (ix.byRel.has(t)) return [t]
  // by the end of the path, then by the bare name
  const ends = [...ix.byRel.keys()].filter((r) => r.endsWith(`/${clean}`))
  if (ends.length) return ends
  return ix.byBase.get(clean.split('/').pop()) || []
}
export function citedLines(map) {
  const CITE = /((?:[\w.-]+\/)*[\w.-]+\.(?:jsx|mjs|js|css))`?:(\d+)(?:(?: to |-)(\d+))?(?:`?[ \t]+`?([A-Za-z_$][\w$]*))?/g
  const stale = []
  const missing = []
  const moved = []
  const seen = new Set()
  let total = 0
  const look = (where, text) => {
    if (typeof text !== 'string' || !text.includes(':')) return
    for (const m of text.matchAll(CITE)) {
      const line = Math.max(Number(m[2]), Number(m[3] || 0))
      const tag = `${where}|${m[1]}|${line}`
      if (seen.has(tag)) continue
      seen.add(tag)
      total++
      const found = resolveCited(m[1])
      if (!found.length) { missing.push({ where, cites: `${m[1]}:${m[2]}` }); continue }
      // The same name in two folders: stale only when every one of them is too short.
      const longest = Math.max(...found.map((r) => linesOf(fileIndex.byRel.get(r))))
      if (line > longest) { stale.push({ where, cites: `${m[1]}:${line}`, file: found[0], lines: longest }); continue }
      // The name that follows the number: is it still on the line (or inside the span) cited?
      const name = m[4]
      if (!name || found.length !== 1 || !isCodeName(name)) continue
      const text = linesTextOf(fileIndex.byRel.get(found[0]))
      const from = Number(m[2])
      const holds = (i) => text[i - 1] != null && new RegExp(`(^|[^\\w$])${name.replace(/\$/g, '\\$')}([^\\w$]|$)`).test(text[i - 1])
      let ok = false
      for (let i = from; i <= line && !ok; i++) ok = holds(i)
      if (ok) continue
      const at = text.map((_, i) => i + 1).filter(holds)
      const def = at.find((i) => new RegExp(`\\b(?:const|let|var|function|class)\\s+${name}\\b`).test(text[i - 1]))
      const near = def || at.sort((x, y) => Math.abs(x - from) - Math.abs(y - from))[0] || null
      moved.push({ where, cites: `${m[1]}:${m[3] ? `${m[2]} to ${m[3]}` : m[2]}`, name, file: found[0], now: near })
    }
  }
  const walk = (where, v) => {
    if (typeof v === 'string') look(where, v)
    else if (Array.isArray(v)) v.forEach((x) => walk(where, x))
    else if (v && typeof v === 'object') for (const x of Object.values(v)) walk(where, x)
  }
  for (const a of map.axes) walk(`axis ${a.id}`, a)
  for (const v of map.variables) walk(`variable ${v.id}`, v)
  for (const k of map.keys) walk(`key ${k.id}`, k)
  for (const o of map.obsolete) walk(`obsolete row ${o.id}`, o)
  for (const p of map.pages) {
    walk(`page ${p.id}`, { note: p.note, signal: p.signal, fixed: p.fixed })
    for (const f of p.fields) walk(`field ${p.id} · ${f.field}`, f)
  }
  return { cited: total, stale, missing, moved }
}

// ---- the report, as lines of text
const pad = (x, n) => String(x).padEnd(n)
// `templates` is the list of placeholder templates that are behind the station, with the cure in words
// ({ behind: [paths], cure }), given by tools/qa-data-var-map.mjs from tools/datamap/templates.mjs.
export function report(r, { all = false, templates = null } = {}) {
  const out = []
  const saysOf = (row) => `${row.says.written} written${row.says.unreachable ? ` and ${row.says.unreachable} out of reach` : ''}, ${row.says.units} ${row.says.units === 1 ? 'unit' : 'units'}${row.says.signs ? `, signs ${row.says.signs.join(' ') || 'none'}` : ''}`
  const holdsOf = (row) => (row.holds == null ? 'not counted' : `${row.holds} ${row.holds === 1 ? 'line' : 'lines'}${row.signs ? `, signs ${row.signs.join(' ') || 'none'}` : ''}`)
  const differ = r.rows.filter((x) => x.state === 'behind' || x.state === 'ahead')
  const shown = all ? r.rows : differ
  out.push(`The recount: ${r.agree} of ${r.counted} station variables hold the lines the map counts. ${r.differ} ${r.differ === 1 ? 'differs' : 'differ'}. ${r.station_variables - r.counted} could not be counted (planned, with no key of their own yet).`)
  if (shown.length) {
    const w = Math.min(52, Math.max(8, ...shown.map((x) => x.id.length)))
    out.push(`  ${pad('Variable', w)}  ${pad('The map says', 44)}  The station holds`)
    for (const row of shown) out.push(`  ${pad(row.id, w)}  ${pad(saysOf(row), 44)}  ${holdsOf(row)}${row.state === 'agrees' || row.state === 'not counted' ? '' : `  (${row.state})`}`)
  }
  if (r.unclaimed.length) {
    out.push(`  Key families of the station that no variable, no key and no obsolete row claims: ${r.unclaimed.length}`)
    for (const u of r.unclaimed.slice(0, 40)) out.push(`    ${u.kind}: ${u.where} · ${u.family} (${u.lines} ${u.lines === 1 ? 'line' : 'lines'}${u.example ? `, for example "${u.example}"` : ''})`)
    if (r.unclaimed.length > 40) out.push(`    and ${r.unclaimed.length - 40} more`)
  } else out.push('  Every registry key, template and unit family of the station is claimed by a variable, a key or an obsolete row.')
  if (r.retired_unclaimed.length) {
    out.push(`  Retired sets under __ore that no obsolete row names: ${r.retired_unclaimed.length}`)
    for (const u of r.retired_unclaimed.slice(0, 12)) out.push(`    ${u.where} · ${u.family} (${u.files} ${u.files === 1 ? 'file' : 'files'})`)
    if (r.retired_unclaimed.length > 12) out.push(`    and ${r.retired_unclaimed.length - 12} more`)
  }
  const c = r.cited_lines
  const moved = c.moved || []
  if (c.stale.length || c.missing.length || moved.length) {
    out.push(`  Code lines cited in the source: ${c.cited}. Past the end of the file: ${c.stale.length}. File not found: ${c.missing.length}. The cited line no longer holds the name cited: ${moved.length}.`)
    for (const x of c.stale.slice(0, 12)) out.push(`    ${x.where} cites ${x.cites}, and ${x.file} has ${x.lines} lines`)
    if (c.stale.length > 12) out.push(`    and ${c.stale.length - 12} more past the end of a file`)
    for (const x of c.missing.slice(0, 12)) out.push(`    ${x.where} cites ${x.cites}, and no file of that name is under Elementum_App`)
    if (c.missing.length > 12) out.push(`    and ${c.missing.length - 12} more with no file`)
    for (const x of moved.slice(0, 12)) out.push(`    ${x.where} cites ${x.cites} ${x.name}, and ${x.now ? `${x.name} is now at line ${x.now} of ${x.file}` : `${x.file} no longer holds ${x.name}`}`)
    if (moved.length > 12) out.push(`    and ${moved.length - 12} more whose line no longer holds the name`)
  } else out.push(`  Code lines cited in the source: ${c.cited}. None is past the end of its file, and every line cited with a name of code still holds that name.`)
  const files = (n) => `${n} station ${n === 1 ? 'file' : 'files'}`
  const flagOff = 'take the flag and new_axis_tier off the axis, its variables and its fields in the source'
  for (const h of r.new_axis_with_station_files) {
    // Owner Q34 (7 December 2026): a class with no station folder keeps its station JSON and md beside its card, and
    // the twin tool mirrors them. So a file there is said, never warned.
    if (h.where === 'card') out.push(`  ${h.display} holds ${files(h.files)} beside its card (${h.folder}), its home by ruling Q34. The twin tool mirrors ${h.files === 1 ? 'it' : 'them'}.`)
    else if (h.where === 'station_folder') out.push(`  ${h.display} is flagged NEW_AXIS and the folder its station_folder names, which no other axis shares, holds ${files(h.files)} (${h.folder}). If that folder is its home, ${flagOff}.`)
    else out.push(`  ${h.display} is flagged NEW_AXIS and has a folder of its own with ${files(h.files)} (${h.folder}). If that folder is its home, ${flagOff}.`)
  }
  for (const n of r.notes) out.push(`  Not counted: ${n}`)
  const late = templates ? templates.behind : []
  if (late.length) {
    out.push(`  Placeholder templates behind the station: ${late.length}. A station key was added, removed or renamed since ${late.length === 1 ? 'it was' : 'they were'} written, so ${late.length === 1 ? 'its pointers are' : 'their pointers are'} not the keys the station holds today.`)
    for (const p of late.slice(0, 5)) out.push(`    ${p.replace(/^Reading\/Database\/templates\/by_axis\/json\//, '')}`)
    if (late.length > 5) out.push(`    and ${late.length - 5} more`)
    out.push(`    To bring ${late.length === 1 ? 'it' : 'them'} in step, from Elementum_App: ${templates.cure}`)
  } else if (templates) out.push('  Every placeholder template points at the keys the station holds today.')
  const parked = templates && templates.parked ? templates.parked : []
  if (parked.length) {
    out.push(`  Placeholder templates that hold a value with no slot: ${parked.length}. A line a writer wrote left its slot (the slot was renamed or taken out of the map, or its line is now in the station).`)
    for (const p of parked.slice(0, 5)) out.push(`    ${p.replace(/^Reading\/Database\/templates\/by_axis\/json\//, '')}`)
    if (parked.length > 5) out.push(`    and ${parked.length - 5} more`)
    out.push(`    ${templates.parked_cure}`)
  }
  const warn = r.differ + r.unclaimed.length + r.retired_unclaimed.length + c.stale.length + c.missing.length + moved.length + r.new_axis_with_station_files.filter((h) => h.where !== 'card').length + late.length + parked.length
  out.push(warn ? `  ${warn} ${warn === 1 ? 'warning' : 'warnings'} of the recount. A warning never fails the check. To bring the map in step: Reading/Database/datamap/README.md, "The recount".` : '  No warning of the recount.')
  return out
}

// ---- the record: Reading/Database/datamap/_recount.json
// A plain run of tools/build-data-var-map.mjs writes it, and so does tools/qa-data-var-map.mjs --write.
// tools/build-data-var-map.mjs --check compares it with compareRecord.
export const RECOUNT_NOTE = 'Written by Elementum_App/tools/build-data-var-map.mjs on every plain run (and by tools/qa-data-var-map.mjs --write). Its --check fails when the part of this file that comes from the source (source_hash, and each variable with its status and what the map says) is not the source of today, and warns when only what the station and the code hold has moved since. Never hand-edit.'
export function recordOf(r) {
  return {
    note: RECOUNT_NOTE,
    source_hash: r.hash,
    totals: { station_variables: r.station_variables, counted: r.counted, agree: r.agree, differ: r.differ, unclaimed_families: r.unclaimed.length, retired_sets_unclaimed: r.retired_unclaimed.length, cited_lines: r.cited_lines.cited, cited_lines_stale: r.cited_lines.stale.length, cited_files_missing: r.cited_lines.missing.length, cited_lines_moved: (r.cited_lines.moved || []).length, new_axes_with_station_files: r.new_axis_with_station_files.length },
    variables: r.rows.map((x) => ({ variable: x.id, status: x.status, map_says: x.says, station_holds: x.holds, station_signs: x.signs || undefined, state: x.state, why: x.why || undefined })),
    unclaimed: r.unclaimed,
    retired_unclaimed: r.retired_unclaimed,
    cited_lines: r.cited_lines,
    new_axis_with_station_files: r.new_axis_with_station_files,
    not_counted: r.notes,
  }
}
export const recordText = (r) => JSON.stringify(recordOf(r), null, 2) + '\n'
// Writes the record beside the source.
export function writeRecount(r, root = REPO_ROOT) {
  fs.writeFileSync(path.join(root, RECOUNT_PATH), recordText(r))
  return RECOUNT_PATH
}
// The record on disk against the recount of today. Gives { same: true } or
//   { same: false, source: [what differs that comes from the source], world: [what differs that the station or the code holds] }.
// The source part is the source hash and, for each variable, its id, status and what the map says. The rest
// (what the station holds, the key families nobody claims, the cited lines, a new axis with files) is the world part.
export function compareRecord(diskText, r) {
  const want = recordText(r)
  if (diskText === want) return { same: true }
  let disk
  try { disk = JSON.parse(diskText) } catch { return { same: false, source: ['the file is not JSON'], world: [] } }
  const now = JSON.parse(want)
  const source = []
  const world = []
  if (disk.note !== now.note) source.push('its note')
  if (disk.source_hash !== now.source_hash) source.push(`source_hash ${String(disk.source_hash).slice(0, 12)}, and the source of today is ${now.source_hash.slice(0, 12)}`)
  const side = (list, pick) => new Map((Array.isArray(list) ? list : []).map((x) => [x.variable, JSON.stringify(pick(x))]))
  const srcPick = (x) => [x.status, x.map_says]
  const worldPick = (x) => [x.station_holds, x.station_signs, x.state, x.why]
  const dS = side(disk.variables, srcPick)
  const nS = side(now.variables, srcPick)
  const srcDiffer = [...new Set([...dS.keys(), ...nS.keys()])].filter((id) => dS.get(id) !== nS.get(id))
  if (srcDiffer.length) source.push(`${srcDiffer.length} ${srcDiffer.length === 1 ? 'variable' : 'variables'} with another status or another count of the map (${srcDiffer.slice(0, 3).join(', ')}${srcDiffer.length > 3 ? ' and more' : ''})`)
  const dW = side(disk.variables, worldPick)
  const nW = side(now.variables, worldPick)
  const worldDiffer = [...nW.keys()].filter((id) => dW.has(id) && dW.get(id) !== nW.get(id))
  if (worldDiffer.length) world.push(`what the station holds for ${worldDiffer.length} ${worldDiffer.length === 1 ? 'variable' : 'variables'} (${worldDiffer.slice(0, 3).join(', ')}${worldDiffer.length > 3 ? ' and more' : ''})`)
  for (const k of ['totals', 'unclaimed', 'retired_unclaimed', 'cited_lines', 'new_axis_with_station_files', 'not_counted']) if (JSON.stringify(disk[k]) !== JSON.stringify(now[k]) && !(k === 'totals' && worldDiffer.length)) world.push(k)
  if (!source.length && !world.length) source.push('its layout')
  return { same: false, source, world }
}
