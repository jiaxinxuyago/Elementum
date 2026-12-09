// ===================================================================
// ELEMENTUM · the data variable map · the members of a class, enumerated
// ===================================================================
// An axis of the map lists its members in Reading/Database/datamap/axes.json. For 23 axes the map
// held a count and a rule and no list. This module makes each list again from the engine's own
// lists and the content tables the app reads (the same sources tools/qa-data-var-map.mjs counts),
// with the cells that cannot occur cut. A template has one slot for each member
// (tools/datamap/templates.mjs), so the list must exist and must equal the count.
//
//   import { enumerate, ENUMERATED } from './datamap/members.mjs'
//   enumerate('STAR_GATE', map)      { list: [...], how: 'where the list comes from' }, or null
//   node tools/datamap/members.mjs                 print each list against the map, exit 1 on a difference
//   node tools/datamap/members.mjs --write         write a list the map does not hold yet into axes.json
//   node tools/datamap/members.mjs --write --engine <file>
//        also write the lists only an engine run can make (STRUCTURE_STATE). <file> is the dump of
//        node tools/qa-data-var-map-engine.mjs --dump <file> (the full run, about five minutes).
//   --source <dir>                                 work on a scratch copy of the source
// The same run sets the cells with no line of seven variables of code text (NO_LINE below) against
// `cells_with_no_line` in variables.json, and --write writes them.
//
// How a member is spelled. The parts of a compound are joined in the order of `of`, each part as its
// own axis spells it, with `_` between them (wood_比肩_grow). Where the engine or the station spells the
// cell with a dot, the dot is kept (bijie_bang.self.strong), so that the slow engine test can compare
// the list with what it reaches. The order is the order of the parts in the map.
//
// Who proves a list:
//   tools/qa-data-var-map.mjs (every `npm run check`) compares each list here with axes.json.
//   tools/qa-data-var-map-engine.mjs (before a release) compares the lists of the six axes that are
//   "the cells the engine reaches" with what it reaches, cell for cell: STRUCTURE_STATE,
//   FAMILY_ENERGY_STATE, FAMILY_PERIOD_POLE, YEAR_REACTION_FAMILY_STRENGTH, PERIOD_LEAD and TIME_SPAN
//   (and DOMAIN_MEASURE and its product with the bands, read from the code). STRUCTURE_STATE has no
//   quick enumeration at all: only the dense run of 337,129 charts meets its 87 states.
// A list is never typed by hand and never guessed: an axis this module cannot enumerate to its
// count stays a rule, and the index of the axes says so.
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadMap, MapError, SOURCE_DIR } from './load.mjs'
import { readStation } from './recount.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SRC = path.resolve(__dirname, '../../src')
const PUBLIC = path.resolve(__dirname, '../../public')

// The engine and the content tables, loaded once and only when a list is asked for.
let LIB = null
async function lib() {
  if (LIB) return LIB
  const A = SRC + '/'
  const [k2, pos, ladder, pairs, season, almanac, tg, merged] = await Promise.all([
    import(A + 'content/k2.js'), import(A + 'content/positions.js'), import(A + 'content/ladder.js'), import(A + 'content/pairs.js'),
    import(A + 'engine/depth/seasonTable.js'), import(A + 'engine/almanac/index.js'), import(A + 'content/tgPatterns.js'),
    import(A + 'content/mergedReading.js'),
  ])
  // The unit tables of the station, keyed by station key, read where they are written (TEMPLATED/<file>.json): the
  // generated modules that copied them into src/content are gone (B26 G6, 9 December 2026).
  const st = readStation().templated
  LIB = { K2_CELLS: k2.K2_CELLS, POSITION_READINGS: pos.POSITION_READINGS, LADDER: ladder.LADDER, PAIR_CELLS: pairs.PAIR_CELLS, SEASON_TABLE: season.SEASON_TABLE, RULING: almanac.RULING, GOD_ID: almanac.GOD_ID, TG_PATTERNS: tg.TG_PATTERNS, STAR_UNITS: st.tpl_stars.units, DEPTH_UNITS: st.tpl_depth.units, DOMAIN_GAPS: st.tpl_domains.templates.domain_gaps, NOW_LINE: merged.NOW_LINE, YEAR_UNITS: st.tpl_year.units }
  return LIB
}

const membersOf = (map, id) => { const a = map.AX[id]; if (!a || !Array.isArray(a.members)) throw new Error(`${id} has no list of members to build on`); return a.members.map(String) }
// Every cell of the parts, in the order of the parts.
const product = (lists, join = '_') => lists.reduce((acc, l) => acc.flatMap((x) => l.map((m) => (x === null ? m : `${x}${join}${m}`))), [null])
// Sort a list of cells by the order of the members of each part. `cut(cell)` gives the parts of a cell.
const byOrder = (cells, orders, cut) => {
  const rank = (cell) => cut(cell).map((p, i) => { const at = orders[i] ? orders[i].indexOf(p) : -1; return at < 0 ? 9999 : at })
  return [...cells].sort((a, b) => { const ra = rank(a); const rb = rank(b); for (let i = 0; i < ra.length; i++) if (ra[i] !== rb[i]) return ra[i] - rb[i]; return a < b ? -1 : a > b ? 1 : 0 })
}
const distinct = (list) => [...new Set(list)]
const lc = (x) => String(x).toLowerCase()

// The cells a rule cuts, named once here with the reason the map gives.
const NEVER_EVEN = ['mind', 'order'] // FAMILY_PERIOD_POLE: Mind and Order are never even (axes.json · unreachable)
const REACTION_ONE_STRENGTH = ['yangren_qisha.officer.weak', 'bijie_bang.self.strong'] // 羊刃驾杀 needs a strong Day Master and 比劫帮身 a weak one
const MARK_NEVER_LEADS = ['decade'] // a new decade falls on the birthday, and the birthday mark leads
const STAR_DAY_NEVER_LEADS = ['kongwang', 'wenchang', 'hongluan'] // 空亡 reads the Void line. 文昌 and 红鸾 score under the lead line

// axis id -> [how the list is made, (map, L) => list]
export const ENUMERATED = {
  HEXAGRAM: ['the run 1 to 64 (engine/almanac/heluo.js GRID holds 64 cells)', (map) => Array.from({ length: map.AX.HEXAGRAM.count }, (_, i) => String(i + 1))],
  ELEMENT_GOD: ['content/k2.js K2_CELLS, its keys', (map, L) => Object.keys(L.K2_CELLS)],
  GOD_POSITION: ['content/positions.js POSITION_READINGS, its keys', (map, L) => Object.keys(L.POSITION_READINGS)],
  ELEMENT_PAIR_OTHER: ['content/ladder.js LADDER.nature_pair, every cell', (map, L) => byOrder(Object.entries(L.LADDER.nature_pair).flatMap(([a, row]) => Object.keys(row).map((b) => `${lc(a)}_${lc(b)}`)), [membersOf(map, 'ELEMENT'), membersOf(map, 'ELEMENT')], (c) => c.split('_'))],
  ELEMENT_GOD_DIRECTION: ['the product of ELEMENT, GOD and DIRECTION', (map) => product([membersOf(map, 'ELEMENT'), membersOf(map, 'GOD'), membersOf(map, 'DIRECTION')])],
  ELEMENT_PAIR_CARRY_STATE: ['content/pairs.js PAIR_CELLS, every carry state of every pair but the two turns (catalyst, friction)', (map, L) => {
    const states = membersOf(map, 'CARRY_STATE')
    return Object.entries(L.PAIR_CELLS).flatMap(([pair, cell]) => byOrder(Object.keys(cell.carry || {}).filter((s) => s !== 'catalyst' && s !== 'friction'), [states], (s) => [s]).map((s) => `${pair}_${s}`))
  }],
  STEM_ELEMENT: ['public/concept-arts/pairs/strip_<stem>_<element>.png, every file', (map) => {
    const cells = fs.readdirSync(path.join(PUBLIC, 'concept-arts/pairs')).map((f) => /^strip_([a-z]+)_([a-z]+)\.png$/.exec(f)).filter(Boolean).map((m) => `${m[1]}_${m[2]}`)
    const stems = ['jia', 'yi', 'bing', 'ding', 'wu', 'ji', 'geng', 'xin', 'ren', 'gui'] // the ten stems in their order, as the picture files spell them
    return byOrder(cells, [stems, membersOf(map, 'ELEMENT')], (c) => c.split('_'))
  }],
  STEM_MONTH: ['engine/depth/seasonTable.js SEASON_TABLE, every cell', (map, L) => byOrder(Object.entries(L.SEASON_TABLE).flatMap(([stem, row]) => Object.keys(row).map((b) => `${stem}_${b}`)), [membersOf(map, 'STEM'), membersOf(map, 'BRANCH')], (c) => c.split('_'))],
  GOD_DOMAIN: ['engine/almanac/index.js RULING, every part of life a god rules', (map, L) => byOrder(Object.entries(L.RULING).flatMap(([god, list]) => list.map((d) => `${god}.${d}`)), [membersOf(map, 'GOD'), membersOf(map, 'DOMAIN')], (c) => c.split('.'))],
  GOD_POSITION_DOMAIN: ['content/positions.js POSITION_READINGS, every domain reading of every seat', (map, L) => {
    const domains = membersOf(map, 'DOMAIN')
    return Object.entries(L.POSITION_READINGS).flatMap(([seat, cell]) => byOrder(Object.keys(cell.domain_readings || {}), [domains], (d) => [d]).map((d) => `${seat}_${d}`))
  }],
  TG_PAIRING_DOMAIN: ['content/tgPatterns.js TG_PATTERNS, every target of every pairing', (map, L) => {
    const domains = membersOf(map, 'DOMAIN')
    return L.TG_PATTERNS.flatMap((p) => byOrder(p.targets, [domains], (d) => [d]).map((d) => `${p.key}_${d}`))
  }],
  STAR_GATE: ['TEMPLATED/tpl_stars.json units, the distinct STAR <star> · reading.<gate>', (map, L) => byOrder(distinct(Object.keys(L.STAR_UNITS).map((k) => /^STAR (\S+) · reading\.([^.]+)/.exec(k)).filter(Boolean).map((m) => `${m[1]}_${m[2]}`)), [membersOf(map, 'STAR'), membersOf(map, 'GATE')], (c) => c.split('_'))],
  DOMAIN_GATE: ['TEMPLATED/tpl_domains.json domain_gaps, every cell', (map, L) => byOrder(Object.entries(L.DOMAIN_GAPS).flatMap(([d, row]) => Object.keys(row).map((g) => `${d}_${g}`)), [membersOf(map, 'DOMAIN'), membersOf(map, 'GATE')], (c) => c.split('_'))],
  FAMILY_GATE_DIRECTION: ['the product of FAMILY, GATE and DIRECTION', (map) => product([membersOf(map, 'FAMILY'), membersOf(map, 'GATE'), membersOf(map, 'DIRECTION')])],
  FAMILY_DOMAIN_DIRECTION: ['the product of FAMILY, DOMAIN and DIRECTION', (map) => product([membersOf(map, 'FAMILY'), membersOf(map, 'DOMAIN'), membersOf(map, 'DIRECTION')])],
  CONDITION_FAMILY: ['content/mergedReading.js NOW_LINE.fn_clause, every cell', (map, L) => byOrder(Object.entries(L.NOW_LINE.fn_clause).flatMap(([c, row]) => Object.keys(row).map((f) => `${c}_${f}`)), [membersOf(map, 'CONDITION'), membersOf(map, 'FAMILY')], (c) => c.split('_'))],
  FAMILY_PERIOD_POLE: ['the product of FAMILY and the three signs of a period (grow, release, even), less Mind and Order even. The slow engine test proves the cells', (map) => product([membersOf(map, 'FAMILY'), ['grow', 'release', 'even']], '.').filter((c) => !NEVER_EVEN.some((f) => c === `${f}.even`))],
  BOND_GATE_SET: ['TEMPLATED/tpl_depth.json units, the distinct bond.<bond>.<gates>', (map, L) => byOrder(distinct(Object.keys(L.DEPTH_UNITS).map((k) => / · bond\.(?!none_hard\.)([^.]+)\.([^.]+)/.exec(k)).filter(Boolean).map((m) => `${m[1]}_${m[2]}`)), [membersOf(map, 'BOND'), membersOf(map, 'GATE_SET')], (c) => { const i = c.indexOf('_'); return [c.slice(0, i), c.slice(i + 1)] })],
  YEAR_REACTION_FAMILY: ['TEMPLATED/tpl_year.json units, the distinct react.<reaction>.<function>', (map, L) => byOrder(distinct(Object.keys(L.YEAR_UNITS).map((k) => /^react\.([^.]+\.[^.]+)/.exec(k)).filter(Boolean).map((m) => m[1])), [membersOf(map, 'YEAR_REACTION')], (c) => [c.split('.')[0]])],
  YEAR_REACTION_FAMILY_STRENGTH: ['TEMPLATED/tpl_year.json units, every react.<reaction>.<function>.<strength>, less the two cells of one strength. The slow engine test proves the cells', (map, L) => byOrder(distinct(Object.keys(L.YEAR_UNITS).map((k) => /^react\.([^.]+\.[^.]+\.[^.]+)$/.exec(k)).filter(Boolean).map((m) => m[1])).filter((c) => !REACTION_ONE_STRENGTH.includes(c)), [membersOf(map, 'YEAR_REACTION'), null, membersOf(map, 'STRENGTH')], (c) => c.split('.'))],
  LANDING: ['the 24 cells of EVENT_KIND_GATE, and none', (map) => [...membersOf(map, 'EVENT_KIND_GATE'), 'none']],
  PERIOD_LEAD: ['the leads of a period: a landing on a gate (EVENT_KIND by GATE), a mark that can lead, a star day that can lead, and return, turned, void and quiet. The slow engine test proves the cells', (map) => {
    const out = []
    for (const kind of membersOf(map, 'LEAD_KIND')) {
      if (membersOf(map, 'EVENT_KIND').includes(kind)) for (const g of membersOf(map, 'GATE')) out.push(`${kind}.${g}`)
      else if (kind === 'mark') for (const m of membersOf(map, 'MARK')) { if (!MARK_NEVER_LEADS.includes(m)) out.push(`mark.${m}`) }
      else if (kind === 'star') for (const s of membersOf(map, 'STAR_DAY')) { if (!STAR_DAY_NEVER_LEADS.includes(s)) out.push(`star.${s}`) }
      else out.push(kind)
    }
    return out
  }],
}

// The lists only an engine run can make: the dump of qa-data-var-map-engine.mjs --dump holds the cells.
// order(cell, map) sorts them by the order of the parts.
export const ENGINE_ONLY = {
  STRUCTURE_STATE: {
    how: 'the states the dense engine run meets (tools/qa-data-var-map-engine.mjs, 337,129 charts). Each reads structure|status|breaker|path, as the engine names them',
    order: (cells, map) => byOrder(cells, [membersOf(map, 'STRUCTURE'), membersOf(map, 'STRUCTURE_STATUS'), membersOf(map, 'BREAKER'), ['-', ...membersOf(map, 'BREAKER_DETAIL')]], (c) => c.split('|')),
    // A quick look at a list with no engine run: every part of every cell is a member of its part.
    partsHold: (list, map) => list.filter((c) => { const p = c.split('|'); return p.length !== 4 || !membersOf(map, 'STRUCTURE').includes(p[0]) || !membersOf(map, 'STRUCTURE_STATUS').includes(p[1]) || !membersOf(map, 'BREAKER').includes(p[2]) || !(p[3] === '-' || membersOf(map, 'BREAKER_DETAIL').includes(p[3])) }),
  },
}

// ---- the cells of a variable that hold no line by design
// Seven variables of text held in code are keyed by a class of which some cells have no line: a quiet period has
// no rarity phrase, a measure with no two ends has no second part. The map names those cells on the variable
// (`cells_with_no_line` in variables.json), so that a template marks them as cells with no line and not as
// pointers. Each list is made again here from the code. A cell is spelled as its slot in the template:
// the member, then ` · ` and the form where the variable has forms.
// variable id -> [how the list is made, async (map, src) => cells]
const SRC_TEXT = (file) => fs.readFileSync(path.join(SRC, file), 'utf8')
// A list or table that is not exported: its literal is cut from the source file and read as data.
function literal(file, name) {
  const text = SRC_TEXT(file)
  const m = new RegExp('(?:^|\\n)\\s*(?:export\\s+)?const\\s+' + name + '\\s*=\\s*').exec(text)
  if (!m) throw new Error(`${file} has no constant ${name}`)
  const i = m.index + m[0].length
  const close = { '[': ']', '{': '}' }[text[i]]
  let depth = 0
  let j = i
  for (; j < text.length; j++) { if (text[j] === text[i]) depth++; else if (text[j] === close) { depth--; if (!depth) break } }
  return new Function('return ' + text.slice(i, j + 1))()
}
const REF = async () => {
  const { calculateBaziChart } = await import(SRC + '/engine/calculator.js')
  return [calculateBaziChart({ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' }), calculateBaziChart({ year: 1990, month: 9, day: 17, hour: 5, location: 'Beijing', gender: 'female' })]
}
// the entries of the Codex screen, in order: [{ key, title, noRef }]. noRef: the entry returns no line of its own.
const codexEntries = () => {
  const text = SRC_TEXT('components/dashboard/CodexScreen.jsx')
  const out = []
  const re = /key: '([^']+)', title: '([^']+)'/g
  let m
  while ((m = re.exec(text))) out.push({ key: m[1], title: m[2], at: m.index })
  out.forEach((e, i) => { const body = text.slice(e.at, i + 1 < out.length ? out[i + 1].at : text.length); e.noRef = /ref:\s*\(\)\s*=>\s*null/.test(body) || !/ref:/.test(body) })
  return out
}
export const NO_LINE = {
  'code.almanac.RARITY': ['engine/almanac/index.js RARITY: a lead kind with no phrase for a period', async (map) => {
    const { RARITY } = await import(SRC + '/engine/almanac/index.js')
    return membersOf(map, 'LEAD_KIND').flatMap((k) => membersOf(map, 'PERIOD').filter((p) => !(RARITY[p] || {})[k]).map((p) => `${k} · ${p}`))
  }],
  'code.dayMetrics.labels': ['engine/dayMetrics.js dayMetrics: a measure with no two ends has no second part', async (map) => {
    const { dayMetrics } = await import(SRC + '/engine/dayMetrics.js')
    const [a] = await REF()
    const bars = dayMetrics(a, { date: new Date(Date.UTC(2026, 11, 4, 4)), birthDate: '1995-04-29' }).bars
    return membersOf(map, 'DAY_MEASURE').filter((m) => !(bars.find((b) => b.key === m) || {}).ends).map((m) => `${m} · part 2`)
  }],
  'code.compatMetrics.labels': ['engine/compatMetrics.js compatMetrics: a measure with no two ends has no second part', async (map) => {
    const { compatMetrics } = await import(SRC + '/engine/compatMetrics.js')
    const [a, b] = await REF()
    const bars = compatMetrics(a, b).bars
    return membersOf(map, 'PAIR_MEASURE').filter((m) => !(bars.find((x) => x.key === m) || {}).ends).map((m) => `${m} · part 2`)
  }],
  'code.almanac.BOND_KIND': ['engine/almanac/index.js BOND_KIND, and 伏吟 for a punishment: a kind with one name has no second part', async (map) => {
    const names = {}
    for (const [zh, kind] of Object.entries(literal('engine/almanac/index.js', 'BOND_KIND'))) (names[kind] ||= []).push(zh)
    if (/type: '伏吟'/.test(SRC_TEXT('engine/almanac/index.js'))) (names.punish ||= []).push('伏吟')
    return membersOf(map, 'EVENT_KIND').filter((k) => (names[k] || []).length < 2).map((k) => `${k} · part 2`)
  }],
  'code.AlmanacViews.CODEX_NOTE': ['components/dashboard/almanac/almanacWords.js CODEX_ENTRY (the Codex keys an Almanac door opens, B26 G3): a Codex entry it does not name', async (map) => {
    const notes = literal('components/dashboard/almanac/almanacWords.js', 'CODEX_ENTRY')
    const named = new Set(codexEntries().filter((e) => e.key in notes).map((e) => e.title))
    return membersOf(map, 'CODEX_ENTRY').filter((t) => !named.has(t))
  }],
  'code.CodexScreen.ref': ['components/dashboard/CodexScreen.jsx ENTRIES: an entry whose ref gives no line', async (map) => {
    const none = new Set(codexEntries().filter((e) => e.noRef).map((e) => e.title))
    return membersOf(map, 'CODEX_ENTRY').filter((t) => none.has(t))
  }],
  'code.yearReactions.REACTION_ID': ['engine/almanac/yearReactions.js REACTION_ID: a reaction with no classical name', async (map) => {
    const { REACTION_ID } = await import(SRC + '/engine/almanac/yearReactions.js')
    const named = new Set(Object.entries(REACTION_ID).filter(([name, id]) => name !== id).map(([, id]) => id))
    return membersOf(map, 'YEAR_REACTION').filter((id) => !named.has(id))
  }],
}
// Every list of cells with no line, set against the map: [{ id, how, list, state: 'agrees' | 'missing' | 'differs' | 'gone' | 'error', why }]
export async function compareNoLine(map) {
  const out = []
  for (const [id, [how, make]] of Object.entries(NO_LINE)) {
    const v = map.VAR[id]
    if (!v) { out.push({ id, how, list: [], state: 'gone' }); continue }
    let list
    try { list = await make(map) } catch (e) { out.push({ id, how, list: [], state: 'error', why: String(e.message) }); continue }
    const have = Array.isArray(v.cells_with_no_line) ? v.cells_with_no_line : null
    const same = have && have.length === list.length && have.every((c, i) => c === list[i])
    out.push({ id, how, list, state: same ? 'agrees' : have ? 'differs' : 'missing', why: same ? '' : have ? `the code gives ${list.join(', ') || 'none'} and the map holds ${have.join(', ') || 'none'}` : `the map holds no list and the code gives ${list.length} cells` })
  }
  return out
}

// The list of one axis, or null when this module has no way to make it.
export async function enumerate(id, map) {
  const e = ENUMERATED[id]
  if (!e) return null
  return { how: e[0], list: e[1](map, await lib()).map(String) }
}

// Every list this module can make, set against the map: [{ id, how, list, count, state, differs }]
//   state: 'agrees' (the map holds the same members), 'missing' (the map holds a rule and no list),
//          'differs' (the map's list is not the list made here), 'count' (the list made is not the count)
export async function compare(map) {
  const out = []
  for (const id of Object.keys(ENUMERATED)) {
    const a = map.AX[id]
    if (!a) { out.push({ id, state: 'gone', how: ENUMERATED[id][0], list: [], count: null }); continue }
    let got
    try { got = await enumerate(id, map) } catch (e) { out.push({ id, state: 'error', how: ENUMERATED[id][0], list: [], count: a.count, why: String(e.message) }); continue }
    const row = { id, how: got.how, list: got.list, count: a.count, state: 'agrees', differs: [] }
    if (new Set(got.list).size !== got.list.length) { row.state = 'count'; row.why = 'a member is listed twice' } else if (got.list.length !== a.count) { row.state = 'count'; row.why = `the code gives ${got.list.length} members and the map counts ${a.count}` } else if (!Array.isArray(a.members)) row.state = 'missing'
    else {
      const have = new Set(a.members.map(String))
      const want = new Set(got.list)
      row.differs = [...got.list.filter((m) => !have.has(m)).map((m) => `the code has ${m}`), ...a.members.map(String).filter((m) => !want.has(m)).map((m) => `the map has ${m}`)]
      if (row.differs.length) row.state = 'differs'
    }
    out.push(row)
  }
  return out
}

// ---- run alone
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const argOf = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null }
  const WRITE = args.includes('--write')
  const dir = argOf('--source') ? path.resolve(argOf('--source')) : SOURCE_DIR
  let map
  // A list that is being written may not be in the source yet, so the source is read without its rules failing the run.
  try { map = loadMap({ dir, strict: false }) } catch (e) { if (e instanceof MapError) { console.error(e.message); process.exit(1) } throw e }
  const rows = await compare(map)
  const file = path.join(dir, 'axes.json')
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'))
  const AX = Object.fromEntries(doc.axes.map((a) => [a.id, a]))
  // Put the list on the axis after the rule (or after the count), and keep every other key where it is.
  const setMembers = (a, list) => {
    const out = {}
    let placed = false
    for (const [k, v] of Object.entries(a)) {
      if (k === 'members') continue
      out[k] = v
      if (!placed && (k === 'members_sample' || (k === 'members_rule' && !('members_sample' in a)) || (k === 'count' && !('members_rule' in a)))) { out.members = list; placed = true }
    }
    if (!placed) out.members = list
    for (const k of Object.keys(a)) delete a[k]
    Object.assign(a, out)
  }
  let bad = 0
  let wrote = 0
  const pad = (x, n) => String(x).padEnd(n)
  for (const r of rows) {
    if (r.state === 'missing' && WRITE) { setMembers(AX[r.id], r.list); wrote++; console.log(`  + ${pad(r.id, 32)} ${r.list.length} members written (${r.how})`); continue }
    if (r.state === 'agrees') console.log(`  ✓ ${pad(r.id, 32)} ${r.list.length} members, the map holds the same list`)
    else if (r.state === 'missing') { bad++; console.log(`  · ${pad(r.id, 32)} ${r.list.length} members can be listed and the map holds a rule only. Run with --write`) } else { bad++; console.log(`  ✗ ${pad(r.id, 32)} ${r.why || r.differs.slice(0, 4).join(', ')}`) }
  }
  for (const [id, e] of Object.entries(ENGINE_ONLY)) {
    const a = AX[id]
    if (!a) continue
    const dumpFile = argOf('--engine')
    if (dumpFile) {
      const dump = JSON.parse(fs.readFileSync(path.resolve(dumpFile), 'utf8'))
      const cells = (dump.cells || {})[id] || []
      if (dump.quick) { bad++; console.log(`  ✗ ${pad(id, 32)} the dump is of a --quick run, which meets a sample only. Run the full engine test with --dump`); continue }
      if (cells.length !== a.count) { bad++; console.log(`  ✗ ${pad(id, 32)} the engine run met ${cells.length} cells and the map counts ${a.count}`); continue }
      const list = e.order(cells, map)
      const same = Array.isArray(a.members) && a.members.length === list.length && a.members.every((m, i) => m === list[i])
      if (same) console.log(`  ✓ ${pad(id, 32)} ${list.length} members, the map holds the list of the engine run`)
      else if (WRITE) { setMembers(a, list); wrote++; console.log(`  + ${pad(id, 32)} ${list.length} members written (${e.how})`) } else { bad++; console.log(`  ✗ ${pad(id, 32)} the map's list is not the list of the engine run. Run with --write --engine ${dumpFile}`) }
    } else if (Array.isArray(a.members)) {
      const off = e.partsHold(a.members.map(String), map)
      if (off.length || a.members.length !== a.count) { bad++; console.log(`  ✗ ${pad(id, 32)} ${off.length ? `${off.length} members name a part the map does not hold: ${off.slice(0, 3).join(', ')}` : `${a.members.length} members against a count of ${a.count}`}`) } else console.log(`  ✓ ${pad(id, 32)} ${a.members.length} members, each made of parts the map holds. The slow engine test proves the list itself`)
    } else { bad++; console.log(`  · ${pad(id, 32)} only an engine run can list it. Run node tools/qa-data-var-map-engine.mjs --dump <file>, then this tool with --write --engine <file>`) }
  }
  // the cells with no line, on the seven variables of code text that have some
  const vfile = path.join(dir, 'variables.json')
  const vdoc = JSON.parse(fs.readFileSync(vfile, 'utf8'))
  let wroteCells = 0
  for (const r of await compareNoLine(map)) {
    if (r.state === 'agrees') { console.log(`  ✓ ${pad(r.id, 32)} ${r.list.length} ${r.list.length === 1 ? "cell" : "cells"} with no line, the map holds the same list`); continue }
    if ((r.state === 'missing' || r.state === 'differs') && WRITE) {
      const v = vdoc.variables.find((x) => x.id === r.id)
      const out = {}
      let placed = false
      const after = 'units_reason' in v ? 'units_reason' : 'units'
      for (const [k, val] of Object.entries(v)) { if (k === 'cells_with_no_line') continue; out[k] = val; if (k === after) { out.cells_with_no_line = r.list; placed = true } }
      if (!placed) out.cells_with_no_line = r.list
      for (const k of Object.keys(v)) delete v[k]
      Object.assign(v, out)
      wroteCells++
      console.log(`  + ${pad(r.id, 32)} ${r.list.length} ${r.list.length === 1 ? "cell" : "cells"} with no line written (${r.how})`)
      continue
    }
    bad++
    console.log(`  ✗ ${pad(r.id, 32)} ${r.why || r.state}${r.state === 'error' ? '' : '. Run with --write'}`)
  }
  if (wroteCells) {
    fs.writeFileSync(vfile, JSON.stringify(vdoc, null, 2) + '\n')
    console.log(`wrote the cells with no line of ${wroteCells} ${wroteCells === 1 ? 'variable' : 'variables'} into ${path.relative(process.cwd(), vfile)}.`)
  }
  if (wrote) {
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + '\n')
    console.log(`wrote ${wrote} ${wrote === 1 ? 'list' : 'lists'} into ${path.relative(process.cwd(), file)}. Now run node tools/build-data-var-map.mjs, and if it passes, node tools/build-template-twins.mjs.`)
  }
  if (bad) { console.error(`✗ ${bad} ${bad === 1 ? 'list is' : 'lists are'} not in step with the code`); process.exit(1) }
  console.log(`✓ the members of ${rows.length + Object.keys(ENGINE_ONLY).length} axes are listed and equal the code`)
}
