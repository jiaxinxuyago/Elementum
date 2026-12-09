// ===================================================================
// ELEMENTUM · the data variable map · the counts against the code
// ===================================================================
// The map says how many variants each axis family holds
// (Reading/Database/datamap/axes.json). This test takes each count again from
// the engine's own lists and fails when one no longer equals the code. So a
// god added to the engine, a seat removed, or a new measure breaks
// `npm run check` until the map is brought in step.
//
//   node tools/qa-data-var-map.mjs            one line an axis it cannot prove, totals, exit 1 on a difference
//   node tools/qa-data-var-map.mjs --all      also one line for every axis it proves
//   node tools/qa-data-var-map.mjs --source <dir>   read a scratch copy of the source
//   node tools/qa-data-var-map.mjs --rows     the recount prints every station variable, not only those that differ
//   node tools/qa-data-var-map.mjs --write    also writes the recount to Reading/Database/datamap/_recount.json
//                                             (a plain run of tools/build-data-var-map.mjs writes it too, and its --check compares it)
//
// After the counts come the members: every list of members that tools/datamap/members.mjs can make again
// from the engine's lists and the content tables is set against the list in axes.json, member for member.
// A difference fails the check, like a count. STRUCTURE_STATE can only be listed by the slow engine run:
// here each of its members is tested for being made of parts the map holds.
//
// Then comes the recount (tools/datamap/recount.mjs): the lines the station holds for every
// variable against `written`, the key families of the station no row of the map claims, the code lines
// cited in the source that are past the end of their file or whose line no longer holds the name cited, a new axis that has station files of its own, and
// the placeholder templates that point at other station keys than the station holds today.
// The recount only warns, so a content session that writes lines keeps `npm run check` green. It changes the
// exit code in one case: a station file that is not JSON, which it names (exit 1). The slow engine runs are a test of their own: tools/qa-data-var-map-engine.mjs.
//
// How a count is proven, the word in the second column:
//   list     an exported list or table of the engine or the content, counted
//   keys     the keys of a content table, read for the part that names the class
//   run      an exported function of the engine, run over all its inputs
//   text     a list that is not exported (or sits in a .jsx file), read from the source file
//   files    the pictures on disk under public/
//   product  a compound whose count is the plain product of its parts, each part proven
// An axis with no proof here is listed with the reason. Most of them are an
// outcome of a function body, counted by the engine runs of the Phase 2 base
// (work/2/base/counts.md of the 2026-12-04 handoff), which this test cannot repeat in a second.
// ===================================================================

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadMap, MapError } from './datamap/load.mjs'
import { recount, report, writeRecount, StationError, readStation } from './datamap/recount.mjs'
import { compare as compareMembers, compareNoLine, ENGINE_ONLY } from './datamap/members.mjs'
import { templateWarnings, BEHIND_CURE, PARKED_CURE } from './datamap/templates.mjs'

import { ELEMENTS, PATTERNS, VARY_CARDINALITY } from '../src/contract/archetypeSchema.js'
import { HS, EB, STEM_YIN, calculateBaziChart } from '../src/engine/calculator.js'
import { GOD_ID, DOMAINS, KIND, RARITY, RULING, STAR_DAY, ELEMENTS as ALMANAC_ELEMENTS, groundRelation } from '../src/engine/almanac/index.js'
import { K2_FUNCTIONS, K2_CELLS } from '../src/content/k2.js'
import { CONDITION, APPROACH } from '../src/components/journey/journeyData.js'
import { LADDER, LADDER_NOTICE_BAND, LADDER_TRY_POLE } from '../src/content/ladder.js'
import { volumeOf } from '../src/engine/energyRoles.js'
import { SLOTS, GATES, POSITION_READINGS } from '../src/content/positions.js'
import { STARS, DAY_PILLAR_STARS, voidOf } from '../src/engine/depth/stars.js'
import { STRUCTURE_NAME } from '../src/engine/depth/chartDepth.js'
import { gateTense } from '../src/components/reading/depthResolve.js'
import { TG_PATTERNS } from '../src/content/tgPatterns.js'
import { STEM_VARIANTS } from '../src/content/stemVariants.js'
import { PAIR_CELLS } from '../src/content/pairs.js'
import { SEASON_TABLE } from '../src/engine/depth/seasonTable.js'
import { decadePole } from '../src/components/reading/domainsResolve.js'
import { NOW_LINE, TYPE_LINE, CODEX_TESTS } from '../src/content/mergedReading.js'
import { traitLevel, bandOf } from '../src/engine/functionMetrics.js'
import { FUNCTION_METRICS } from '../src/content/metrics.js'
import { REACTION_ID } from '../src/engine/almanac/yearReactions.js'
import { READING_ICONS } from '../src/icons/readingIcons.js'
import { dayMetrics } from '../src/engine/dayMetrics.js'
import { compatMetrics } from '../src/engine/compatMetrics.js'
import { YEAR_ANIMAL } from '../src/engine/almanac/yearSign.js'
import { TERM_NAMES } from '../src/engine/almanac/solarTerms.js'
import { COMPAT_PAIR_TEXT, COMPAT_TEASER } from '../src/content/compatContent.js'
import { TIERS } from '../src/infra/pricing.js'
import { CHAPTER_ELEMENT, DOMAIN_ELEMENT } from '../src/content/selfReportContent.js'
import { DRAW_DECKS } from '../src/content/elementalDraw.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
// The unit tables of the station, keyed by station key, read where they are written: TEMPLATED/<file>.json
// candidates.units (B26 G6, 9 December 2026: the generated modules that copied them into src/content are gone, and
// the content file keeps each unit by the map's address, not by its key). A station file that is not JSON leaves the
// tables empty here, and the recount below names the file and fails the check.
let STATION_TEMPLATED = {}
try { STATION_TEMPLATED = readStation().templated } catch (e) { if (!(e instanceof StationError)) throw e }
const unitsOf = (file) => (STATION_TEMPLATED[file] && STATION_TEMPLATED[file].units) || {}
const STAR_UNITS = unitsOf('tpl_stars')
const DEPTH_UNITS = unitsOf('tpl_depth')
const ALMANAC_UNITS = unitsOf('tpl_almanac')
const ENERGY_CHAPTER_UNITS = unitsOf('tpl_chapters')
const YEAR_UNITS = unitsOf('tpl_year')
const DOMAIN_GAPS = ((STATION_TEMPLATED.tpl_domains || {}).templates || {}).domain_gaps || {}
const SRC = path.resolve(__dirname, '../src')
const PUBLIC = path.resolve(__dirname, '../public')
const args = process.argv.slice(2)
const ALL = args.includes('--all')
const ROWS = args.includes('--rows')
const WRITE = args.includes('--write')
const sourceArg = args.indexOf('--source')

// ---- helpers
const keysOf = (o) => Object.keys(o)
const distinct = (list) => new Set(list).size
const sumKeys = (o) => Object.values(o).reduce((n, v) => n + Object.keys(v).length, 0)
const gcd = (a, b) => (b ? gcd(b, a % b) : a)
// The distinct values of one capture group over the keys of a unit table.
const keyParts = (units, re, pick = (m) => m[1]) => { const out = new Set(); for (const k of Object.keys(units)) { const m = re.exec(k); if (m) out.add(pick(m)) } return out.size }
// A list or table that is not exported: its literal is cut from the source file and read as data.
function literal(file, name) {
  const text = fs.readFileSync(path.join(SRC, file), 'utf8')
  const m = new RegExp('(?:^|\\n)\\s*(?:export\\s+)?const\\s+' + name + '\\s*=\\s*').exec(text)
  if (!m) throw new Error(`${file} has no constant ${name}`)
  const i = m.index + m[0].length
  const open = text[i]
  const close = { '[': ']', '{': '}' }[open]
  if (!close) throw new Error(`${file} · ${name} is not a list or a table`)
  let depth = 0
  let j = i
  for (; j < text.length; j++) {
    if (text[j] === open) depth++
    else if (text[j] === close) { depth--; if (!depth) break }
  }
  return new Function('return ' + text.slice(i, j + 1))()
}
const filesLike = (dir, re) => fs.readdirSync(path.join(PUBLIC, dir)).filter((f) => re.test(f)).length
const bars = () => Object.values(FUNCTION_METRICS).flatMap((f) => f.bars)
const REF = () => calculateBaziChart({ year: 1995, month: 4, day: 29, hour: 18, location: 'Beijing', gender: 'male' })
const REF2 = () => calculateBaziChart({ year: 1990, month: 9, day: 17, hour: 5, location: 'Beijing', gender: 'female' })
const rangeSet = (from, to, step, fn) => { const out = new Set(); for (let x = from; x <= to; x += step) out.add(fn(x)); return out.size }

// ---- the proofs: axis id to [kind, where, how to count]
const PROOFS = {
  // primitives
  ELEMENT: ['list', 'engine/almanac/index.js ELEMENTS (the contract file holds the same five)', () => (ELEMENTS.length === ALMANAC_ELEMENTS.length ? ALMANAC_ELEMENTS.length : NaN)],
  POLARITY: ['list', 'engine/calculator.js STEM_YIN, its distinct values', () => distinct(Object.values(STEM_YIN))],
  STEM: ['list', 'engine/calculator.js HS', () => HS.length],
  BRANCH: ['list', 'engine/calculator.js EB', () => EB.length],
  GOD: ['list', 'engine/almanac/index.js GOD_ID', () => keysOf(GOD_ID).length],
  FAMILY: ['list', 'content/k2.js K2_FUNCTIONS', () => K2_FUNCTIONS.length],
  CONDITION: ['list', 'components/journey/journeyData.js CONDITION', () => keysOf(CONDITION).length],
  REMEDY: ['list', 'components/journey/journeyData.js APPROACH, the terms that are not null', () => Object.values(APPROACH).filter(Boolean).length],
  POLE: ['list', 'content/ladder.js LADDER_TRY_POLE, its distinct values', () => distinct(Object.values(LADDER_TRY_POLE))],
  DIRECTION: ['list', 'content/ladder.js LADDER_TRY_POLE without keep (ruling 28)', () => distinct(Object.values(LADDER_TRY_POLE).filter((x) => x !== 'keep'))],
  ROLE: ['text', 'engine/energyRoles.js ROLE_ORDER', () => literal('engine/energyRoles.js', 'ROLE_ORDER').length],
  VOLUME: ['run', 'engine/energyRoles.js volumeOf over 0 to 100 percent', () => rangeSet(0, 100, 0.25, volumeOf)],
  POSITION: ['list', 'content/positions.js SLOTS', () => SLOTS.length],
  GATE: ['list', 'content/positions.js GATES', () => keysOf(GATES).length],
  DOMAIN: ['list', 'engine/almanac/index.js DOMAINS', () => DOMAINS.length],
  STAR: ['list', 'engine/depth/stars.js STARS and DAY_PILLAR_STARS, and the Void of voidOf', () => STARS.length + DAY_PILLAR_STARS.length + (typeof voidOf === 'function' ? 1 : 0)],
  STAR_KIND: ['list', 'engine/depth/stars.js STARS and DAY_PILLAR_STARS, the distinct kind', () => distinct([...STARS, ...DAY_PILLAR_STARS].map((x) => x.kind))],
  STAR_FAMILY: ['text', 'components/journey/inkArt.jsx STAR_FAMILY, its distinct values', () => distinct(Object.values(literal('components/journey/inkArt.jsx', 'STAR_FAMILY')))],
  STRUCTURE: ['list', 'engine/depth/chartDepth.js STRUCTURE_NAME', () => keysOf(STRUCTURE_NAME).length],
  BOND: ['text', 'components/reading/depthResolve.js BOND_KEY, its distinct values', () => distinct(Object.values(literal('components/reading/depthResolve.js', 'BOND_KEY')))],
  TG_PAIRING: ['list', 'content/tgPatterns.js TG_PATTERNS', () => TG_PATTERNS.length],
  LIFE_STAGE: ['text', 'engine/dayMetrics.js STAGES', () => literal('engine/dayMetrics.js', 'STAGES').length],
  TRIGRAM: ['text', 'engine/almanac/heluo.js TRI', () => keysOf(literal('engine/almanac/heluo.js', 'TRI')).length],
  HEXAGRAM: ['text', 'engine/almanac/heluo.js GRID, every cell', () => Object.values(literal('engine/almanac/heluo.js', 'GRID')).reduce((n, row) => n + row.length, 0)],
  FUNCTION_MEASURE: ['list', 'content/metrics.js FUNCTION_METRICS, every bar', () => bars().length],
  DAY_MEASURE: ['run', 'engine/dayMetrics.js dayMetrics on the reference chart, its bars', () => dayMetrics(REF(), { date: new Date(Date.UTC(2026, 11, 4, 4)), birthDate: '1995-04-29' }).bars.length],
  PAIR_MEASURE: ['run', 'engine/compatMetrics.js compatMetrics on two reference charts, its bars', () => compatMetrics(REF(), REF2()).bars.length],
  CODEX_ENTRY: ['text', 'components/dashboard/CodexScreen.jsx ENTRIES', () => literal('components/dashboard/CodexScreen.jsx', 'ENTRIES').length],
  STRENGTH: ['keys', 'TEMPLATED/tpl_year.json units, react.<reaction>.<function>.<strength>', () => keyParts(YEAR_UNITS, /^react\.[^.]+\.[^.]+\.([^.]+)/)],
  STRUCTURE_STATUS: ['keys', 'TEMPLATED/tpl_depth.json units, STRUCTURE <id> · status.<status>', () => keyParts(DEPTH_UNITS, /^STRUCTURE \S+ · status\.([^.]+)/)],
  // computed
  ENERGY_STATE: ['keys', 'TEMPLATED/tpl_almanac.json units, ENERGY <function> · day.<state>', () => keyParts(ALMANAC_UNITS, /^ENERGY \S+ · day\.([^.]+)/)],
  PERIOD_SIDE: ['run', 'components/reading/domainsResolve.js decadePole over every role and condition', () => { const out = new Set(); for (const role of ['core', 'catalyst', 'friction', 'ally', 'missing', undefined]) for (const c of Object.values(CONDITION)) out.add(decadePole('Wood', { Wood: role }, c)); return out.size }],
  DOMAIN_STATE: ['text', 'components/dashboard/almanac/almanacWords.js CUE_STATES', () => literal('components/dashboard/almanac/almanacWords.js', 'CUE_STATES').length],
  LANDING: ['list', 'engine/almanac/index.js KIND by content/positions.js GATES, and none', () => keysOf(KIND).length * keysOf(GATES).length + 1],
  PILLAR_ECHO: ['keys', 'TEMPLATED/tpl_almanac.json units, tpl_almanac · pillar.<echo>', () => keyParts(ALMANAC_UNITS, / · pillar\.([^.]+)/)],
  LEVEL: ['run', 'engine/functionMetrics.js traitLevel over 0 to 100 percent', () => rangeSet(0, 100, 0.5, traitLevel)],
  LEVEL_BAND: ['run', 'engine/functionMetrics.js bandOf over the five levels', () => distinct([1, 2, 3, 4, 5].map(bandOf))],
  THREAD_STAND: ['text', 'components/dashboard/tabs/CompatB1.jsx WHERE, the stands that are named', () => literal('components/dashboard/tabs/CompatB1.jsx', 'WHERE').filter(Boolean).length],
  LIFT: ['text', 'components/dashboard/almanac/almanacResolve.js LIFT_STEP', () => literal('components/dashboard/almanac/almanacResolve.js', 'LIFT_STEP').length],
  GROUND: ['run', 'engine/almanac/index.js groundRelation over every pair of elements', () => distinct(ALMANAC_ELEMENTS.flatMap((a) => ALMANAC_ELEMENTS.map((b) => groundRelation(a, b))))],
  CARRY_STATE: ['text', 'components/journey/journeyData.js CARRY_POLES', () => literal('components/journey/journeyData.js', 'CARRY_POLES').length],
  NEED_STATE: ['list', 'content/mergedReading.js TYPE_LINE.needs', () => keysOf(TYPE_LINE.needs).length],
  BRIDGE: ['list', 'content/ladder.js LADDER.bridge', () => keysOf(LADDER.bridge).length],
  STRENGTH_TEST_OUTCOME: ['list', 'content/mergedReading.js CODEX_TESTS.reason', () => keysOf(CODEX_TESTS.reason).length],
  TEST_RESULT: ['list', 'content/mergedReading.js CODEX_TESTS.season', () => keysOf(CODEX_TESTS.season).length],
  STRUCTURE_RULE: ['keys', 'TEMPLATED/tpl_depth.json units, structure_rule.<rule>', () => keyParts(DEPTH_UNITS, /structure_rule\.([^.]+)/)],
  BREAKER: ['keys', 'TEMPLATED/tpl_depth.json units, STRUCTURE <id> · status.<status>.<breaker>', () => keyParts(DEPTH_UNITS, /^STRUCTURE \S+ · status\.[^.]+\.([^.]+)/)],
  BREAKER_DETAIL: ['keys', 'TEMPLATED/tpl_depth.json units, STRUCTURE <id> · status.<status>.<breaker>.<detail>', () => keyParts(DEPTH_UNITS, /^STRUCTURE \S+ · status\.[^.]+\.[^.]+\.([^.]+)/)],
  SHOWN: ['keys', 'TEMPLATED/tpl_depth.json units, GOD <id> · season_need.<shown>', () => keyParts(DEPTH_UNITS, /^GOD \S+ · season_need\.([^.]+)/)],
  SEEN_KIND: ['keys', 'TEMPLATED/tpl_depth.json units, GOD <id> · seen.<kind>', () => keyParts(DEPTH_UNITS, /^GOD \S+ · seen\.([^.]+)/)],
  // bond.none_hard.nohour (Domains final pass, 2026-12-04) is the no-hour version of bond.none_hard, not a bond with a gate set
  GATE_SET: ['keys', 'TEMPLATED/tpl_depth.json units, bond.<bond>.<gates>', () => keyParts(DEPTH_UNITS, / · bond\.(?!none_hard\.)[^.]+\.([^.]+)/)],
  BOND_GATE_SET: ['keys', 'TEMPLATED/tpl_depth.json units, the distinct bond.<bond>.<gates>', () => keyParts(DEPTH_UNITS, / · bond\.(?!none_hard\.)([^.]+\.[^.]+)/)],
  YEAR_REACTION: ['list', 'engine/almanac/yearReactions.js REACTION_ID, its distinct values', () => distinct(Object.values(REACTION_ID))],
  YEAR_REACTION_FAMILY: ['keys', 'TEMPLATED/tpl_year.json units, the distinct react.<reaction>.<function>', () => keyParts(YEAR_UNITS, /^react\.([^.]+\.[^.]+)/)],
  MEET_KIND: ['keys', 'TEMPLATED/tpl_year.json units, meet.<kind>', () => keyParts(YEAR_UNITS, /^meet\.([^.]+)/)],
  TURN_KIND: ['keys', 'TEMPLATED/tpl_year.json units, turn.<kind>', () => keyParts(YEAR_UNITS, /^turn\.([^.]+)/)],
  TURN_KIND_POLE: ['keys', 'TEMPLATED/tpl_year.json units, the distinct turn.<kind>.<pole>', () => keyParts(YEAR_UNITS, /^turn\.([^.]+\.[^.]+)/)],
  EVENT_KIND: ['list', 'engine/almanac/index.js KIND', () => keysOf(KIND).length],
  LEAD_KIND: ['list', 'engine/almanac/index.js RARITY.day', () => keysOf(RARITY.day).length],
  MARK: ['text', 'engine/almanac/index.js MARK_SCORE', () => keysOf(literal('engine/almanac/index.js', 'MARK_SCORE')).length],
  STAR_DAY: ['list', 'engine/almanac/index.js STAR_DAY', () => keysOf(STAR_DAY).length],
  DAY_SIGN: ['list', 'icons/readingIcons.js READING_ICONS, the ids that start with sign-', () => keysOf(READING_ICONS).filter((k) => k.startsWith('sign-')).length],
  FUNCTION_MEASURE_BAND: ['list', 'content/metrics.js FUNCTION_METRICS: a trait by the bands of bandOf and the two sides, a style thread by its bands (ruling 9)', () => { const bands = distinct([1, 2, 3, 4, 5].map(bandOf)); const sides = distinct(Object.values(LADDER_TRY_POLE).filter((x) => x !== 'keep')); return bars().filter((b) => !b.style).length * bands * sides + bars().filter((b) => b.style).length * bands }],
  // pair
  TIE: ['text', 'engine/compatMetrics.js TIE_KINDS', () => literal('engine/compatMetrics.js', 'TIE_KINDS').length],
  ELEMENT_PAIR_UNORDERED: ['list', 'content/compatContent.js COMPAT_PAIR_TEXT', () => keysOf(COMPAT_PAIR_TEXT).length],
  PAIR_RELATION: ['list', 'content/compatContent.js COMPAT_TEASER', () => keysOf(COMPAT_TEASER).length],
  COMPAT_ART: ['files', 'public/concept-arts/sections/compat_*.png', () => filesLike('concept-arts/sections', /^compat_.+\.png$/)],
  // calendar
  JIAZI: ['list', 'engine/calculator.js HS and EB, their least common multiple', () => (HS.length * EB.length) / gcd(HS.length, EB.length)],
  ANIMAL: ['list', 'engine/almanac/yearSign.js YEAR_ANIMAL', () => keysOf(YEAR_ANIMAL).length],
  WORLD_YEAR: ['text', 'engine/almanac/yearReactions.js WORLD', () => keysOf(literal('engine/almanac/yearReactions.js', 'WORLD')).length],
  SOLAR_TERM: ['list', 'engine/almanac/solarTerms.js TERM_NAMES', () => TERM_NAMES.length],
  PERIOD: ['list', 'engine/almanac/index.js RARITY', () => keysOf(RARITY).length],
  STAR_ARRIVAL_PERIOD: ['keys', 'TEMPLATED/tpl_stars.json units, STAR <id> · arriving.<period>', () => keyParts(STAR_UNITS, /^STAR \S+ · arriving\.([^.]+)/)],
  LUNAR_SIDE: ['keys', 'TEMPLATED/tpl_year.json units, lunar.<side>', () => keyParts(YEAR_UNITS, /^lunar\.([^.]+)/)],
  // forms
  TENSE: ['run', 'components/reading/depthResolve.js gateTense over every gate and age', () => { const out = new Set(); for (const g of keysOf(GATES)) for (let a = 0; a < 100; a++) out.add(gateTense(g, a)); return out.size }],
  HEXAGRAM_LINE: ['keys', 'TEMPLATED/tpl_year.json units, hex.<n>.<line>', () => keyParts(YEAR_UNITS, /^hex\.\d+\.([^.]+)/)],
  WORLD_PART: ['keys', 'TEMPLATED/tpl_year.json units, world.<sign>.<part>', () => keyParts(YEAR_UNITS, /^world\.[^.]+\.([^.]+)/)],
  TIER: ['list', 'infra/pricing.js TIERS', () => TIERS.length],
  // a and b are the two versions of a day line of the Almanac. c is the third version of a ground line of Life Chapters (2026-12-04)
  ALTERNATE: ['keys', 'TEMPLATED/tpl_almanac.json units, ENERGY <function> · day.<state>.<a or b>, and TEMPLATED/tpl_chapters.json units, ground.<relation>.<direction>.<b or c>', () => { const out = new Set(); for (const k of Object.keys(ALMANAC_UNITS)) { const m = /^ENERGY \S+ · day\.[^.]+\.([^.]+)$/.exec(k); if (m) out.add(m[1]) } for (const k of Object.keys(ENERGY_CHAPTER_UNITS)) { const m = / · ground\.[^.]+\.[^.]+(?:\.lived)?\.([a-z])$/.exec(k); if (m) out.add(m[1]) } return out.size }],
  // compounds with a table of their own (a count under the product is proven here, not by the product)
  STEM_BAND: ['list', 'content/stemVariants.js STEM_VARIANTS', () => keysOf(STEM_VARIANTS).length],
  ELEMENT_GOD: ['list', 'content/k2.js K2_CELLS', () => keysOf(K2_CELLS).length],
  ELEMENT_PAIR: ['list', 'content/pairs.js PAIR_CELLS', () => keysOf(PAIR_CELLS).length],
  GOD_POSITION: ['list', 'content/positions.js POSITION_READINGS', () => keysOf(POSITION_READINGS).length],
  ELEMENT_PAIR_OTHER: ['list', 'content/ladder.js LADDER.nature_pair, every cell', () => sumKeys(LADDER.nature_pair)],
  ELEMENT_PAIR_CARRY_STATE: ['list', 'content/pairs.js PAIR_CELLS, every carry state but the two turns (catalyst, friction)', () => Object.values(PAIR_CELLS).reduce((n, c) => n + keysOf(c.carry || {}).filter((k) => k !== 'catalyst' && k !== 'friction').length, 0)],
  STEM_ELEMENT: ['files', 'public/concept-arts/pairs/strip_*.png', () => filesLike('concept-arts/pairs', /^strip_.+\.png$/)],
  ELEMENT_POLARITY: ['files', 'public/concept-arts/energy/hero_*.png', () => filesLike('concept-arts/energy', /^hero_.+\.png$/)],
  STEM_MONTH: ['list', 'engine/depth/seasonTable.js SEASON_TABLE, every cell', () => sumKeys(SEASON_TABLE)],
  GOD_DOMAIN: ['list', 'engine/almanac/index.js RULING, every part of life a god rules', () => Object.values(RULING).reduce((n, l) => n + l.length, 0)],
  GOD_POSITION_DOMAIN: ['list', 'content/positions.js POSITION_READINGS, every domain reading', () => Object.values(POSITION_READINGS).reduce((n, c) => n + keysOf(c.domain_readings || {}).length, 0)],
  TG_PAIRING_DOMAIN: ['list', 'content/tgPatterns.js TG_PATTERNS, every target', () => TG_PATTERNS.reduce((n, p) => n + p.targets.length, 0)],
  STAR_GATE: ['keys', 'TEMPLATED/tpl_stars.json units, the distinct STAR <id> · reading.<gate>', () => keyParts(STAR_UNITS, /^STAR (\S+) · reading\.([^.]+)/, (m) => `${m[1]}.${m[2]}`)],
  DOMAIN_GATE: ['list', 'TEMPLATED/tpl_domains.json domain_gaps, every cell', () => sumKeys(DOMAIN_GAPS)],
  FAMILY_VOLUME: ['list', 'content/ladder.js LADDER.in_you, every cell', () => sumKeys(LADDER.in_you)],
  FAMILY_LEVEL_BAND: ['list', 'content/ladder.js LADDER.notice, every cell', () => sumKeys(LADDER.notice)],
  FAMILY_POLE: ['list', 'content/ladder.js LADDER.try, every cell', () => sumKeys(LADDER.try)],
  FAMILY_BRIDGE: ['list', 'content/ladder.js LADDER.try_bridged, every cell', () => sumKeys(LADDER.try_bridged)],
  CONDITION_FAMILY: ['list', 'content/mergedReading.js NOW_LINE.fn_clause, every cell', () => sumKeys(NOW_LINE.fn_clause)],
  // obsolete axes the contract file and the parked code still name
  CHART_PATTERN: ['list', 'contract/archetypeSchema.js PATTERNS', () => PATTERNS.length],
  SCHEMA_LIFE_DOMAIN: ['list', 'contract/archetypeSchema.js VARY_CARDINALITY.lifeDomain', () => VARY_CARDINALITY.lifeDomain],
  SELF_REPORT_CHAPTER: ['list', 'content/selfReportContent.js CHAPTER_ELEMENT', () => keysOf(CHAPTER_ELEMENT).length],
  SELF_REPORT_DOMAIN: ['list', 'content/selfReportContent.js DOMAIN_ELEMENT', () => keysOf(DOMAIN_ELEMENT).length],
  SELF_REPORT_CHAPTER_ELEMENT: ['list', 'content/selfReportContent.js CHAPTER_ELEMENT, every cell', () => sumKeys(CHAPTER_ELEMENT)],
  SELF_REPORT_DOMAIN_ELEMENT: ['list', 'content/selfReportContent.js DOMAIN_ELEMENT, every cell', () => sumKeys(DOMAIN_ELEMENT)],
  DRAW_DECK: ['list', 'content/elementalDraw.js DRAW_DECKS', () => keysOf(DRAW_DECKS).length],
  SEASON_JOB: ['keys', 'TEMPLATED/tpl_depth.json units, season_job.<job>', () => keyParts(DEPTH_UNITS, / · season_job\.([^.]+)/)],
}

// ---- why an axis has no proof here
const NO_PROOF = {
  FAMILY_ENERGY_STATE: 'the cells the engine can reach, under the product. Proven by the slow test, npm run datamap:engine',
  FAMILY_PERIOD_POLE: 'the cells the engine can reach, under the product. Proven by the slow test, npm run datamap:engine',
  STRUCTURE_STATE: 'the states the engine meets over 337,129 charts. Proven by the slow test, npm run datamap:engine',
  YEAR_REACTION_FAMILY_STRENGTH: 'the cells the engine can reach, under the product. Proven by the slow test, npm run datamap:engine',
  PERIOD_LEAD: 'the leads the engine meets. Proven by the slow test, npm run datamap:engine',
  DOMAIN_MEASURE: 'read from a function body in a .jsx file (JourneyStage.jsx domMeasure)',
  TIME_SPAN: 'the spans liftOf is called for, read from two resolvers',
  PART: 'no count of its own: the number of parts is on each variable',
  TEMPLATED: 'one by definition: text written once for every reader',
  CHART: 'one by definition: one chart a reader (ruling 41)',
  PAIR: 'one by definition: one pair at a time (ruling 46)',
  NONE: 'no class: a free number or date',
  ROLE_STATE: 'obsolete. Read from the keys of two retired templates, no constant',
  PRESENCE: 'obsolete. Empty in the station and read by nothing',
}

// ---- run
let map
try {
  map = loadMap(sourceArg >= 0 ? { dir: args[sourceArg + 1] } : {})
} catch (e) {
  if (e instanceof MapError) { console.error(e.message); process.exit(1) }
  throw e
}

const result = {}
for (const a of map.axes) {
  const p = PROOFS[a.id]
  if (!p) continue
  let got
  try { got = p[2]() } catch (e) { result[a.id] = { kind: p[0], where: p[1], error: e.message }; continue }
  result[a.id] = { kind: p[0], where: p[1], got, ok: got === a.count }
}
// A compound with no table of its own: proven when its count is the plain product of parts that are all proven.
let moved = true
while (moved) {
  moved = false
  for (const a of map.axes) {
    if (result[a.id] || (a.of || []).length < 2) continue
    if (!a.of.every((p) => result[p] && result[p].ok)) continue
    const prod = a.of.reduce((n, p) => n * result[p].got, 1)
    const declared = a.of.reduce((n, p) => n * map.AX[p].count, 1)
    if (declared !== a.count) continue // under the product: it needs a table or an engine run
    result[a.id] = { kind: 'product', where: a.of.map((p) => `${map.AX[p].display} ${result[p].got}`).join(' × '), got: prod, ok: prod === a.count }
    moved = true
  }
}

const proven = []
const wrong = []
const cannot = []
for (const a of map.axes) {
  const r = result[a.id]
  const label = `${a.display} × ${a.count}`
  if (!r) {
    const partsMissing = (a.of || []).filter((p) => !result[p] || !result[p].ok)
    const product = (a.of || []).length >= 2 && a.of.reduce((n, p) => n * map.AX[p].count, 1) === a.count
    const why = NO_PROOF[a.id] || (product && partsMissing.length ? `a product, and ${partsMissing.map((p) => map.AX[p].display).join(', ')} ${partsMissing.length === 1 ? 'is' : 'are'} not proven here` : null)
    // An axis this test has never heard of must not pass in silence: it needs a proof, or a reason why it has none.
    if (!why) wrong.push(`${label}: no proof and no reason named. Add one to PROOFS or to NO_PROOF in tools/qa-data-var-map.mjs`)
    else cannot.push({ a, label, why })
  } else if (r.error) wrong.push(`${label}: the proof could not run (${r.where}): ${r.error}`)
  else if (!r.ok) wrong.push(`${label}: the code gives ${r.got} (${r.kind}: ${r.where})`)
  else proven.push({ a, label, r })
}
for (const id of Object.keys(PROOFS)) if (!map.AX[id]) wrong.push(`${id}: this test holds a proof for an axis the map no longer has`)
for (const id of Object.keys(NO_PROOF)) if (!map.AX[id]) wrong.push(`${id}: this test names an axis the map no longer has`)

const pad = (x, n) => String(x).padEnd(n)
if (ALL) {
  console.log('Proven against the code:')
  for (const p of proven) console.log(`  ✓ ${pad(p.label, 40)} ${pad(p.r.kind, 8)} ${p.r.where}`)
}
console.log(`Not proven here (${cannot.length}), with the reason:`)
for (const c of cannot) console.log(`  · ${pad(c.label, 40)} ${c.why}`)
const byKind = {}
for (const p of proven) byKind[p.r.kind] = (byKind[p.r.kind] || 0) + 1
const split = ['list', 'keys', 'run', 'text', 'files', 'product'].filter((k) => byKind[k]).map((k) => `${k} ${byKind[k]}`).join(', ')
const liveAll = map.axes.filter((a) => a.status !== 'obsolete').length
const liveProven = proven.filter((p) => p.a.status !== 'obsolete').length
if (wrong.length) {
  console.error(`✗ data variable map: ${wrong.length} ${wrong.length === 1 ? 'axis fails' : 'axes fail'} the count test`)
  for (const w of wrong) console.error(`    ${w}`)
  console.error('  Bring Reading/Database/datamap/axes.json in step with the code (and every variable and field keyed by the axis), then run node tools/build-data-var-map.mjs.')
  process.exit(1)
}
console.log(`✓ data variable map: ${proven.length} of ${map.axes.length} axis counts equal the code (${split}). Live axes: ${liveProven} of ${liveAll}. ${cannot.length} cannot be proven by this test.`)

// ---- the members: each list the code can make again, against the list of the map
{
  const rows = await compareMembers(map)
  const bad = rows.filter((r) => r.state !== 'agrees').map((r) => `${r.id}: ${r.state === 'missing' ? `the map holds a rule and no list, and the code gives ${r.list.length} members. Run node tools/datamap/members.mjs --write` : r.state === 'gone' ? 'tools/datamap/members.mjs lists an axis the map no longer has' : r.why || r.differs.slice(0, 4).join(', ')}`)
  for (const [id, e] of Object.entries(ENGINE_ONLY)) {
    const a = map.AX[id]
    if (!a) { bad.push(`${id}: tools/datamap/members.mjs lists an axis the map no longer has`); continue }
    if (!Array.isArray(a.members)) { bad.push(`${id}: the map holds no list. Run node tools/qa-data-var-map-engine.mjs --dump <file>, then node tools/datamap/members.mjs --write --engine <file>`); continue }
    const off = e.partsHold(a.members.map(String), map)
    if (off.length) bad.push(`${id}: ${off.length} ${off.length === 1 ? 'member names' : 'members name'} a part the map does not hold (${off.slice(0, 3).join(', ')})`)
  }
  if (bad.length) {
    console.error(`✗ data variable map: the members of ${bad.length} ${bad.length === 1 ? 'axis are' : 'axes are'} not the members the code gives`)
    for (const b of bad) console.error(`    ${b}`)
    console.error('  Bring the list in Reading/Database/datamap/axes.json in step with the code (node tools/datamap/members.mjs says how), then run node tools/build-data-var-map.mjs.')
    process.exit(1)
  }
  // the cells with no line that the map names on a variable of code text, against the code
  const cells = await compareNoLine(map)
  const badCells = cells.filter((r) => r.state !== 'agrees').map((r) => `${r.id}: ${r.state === 'gone' ? 'tools/datamap/members.mjs names a variable the map no longer has' : r.why}`)
  if (badCells.length) {
    console.error(`✗ data variable map: the cells with no line of ${badCells.length} ${badCells.length === 1 ? 'variable are' : 'variables are'} not the cells the code gives`)
    for (const b of badCells) console.error(`    ${b}`)
    console.error('  Bring cells_with_no_line in Reading/Database/datamap/variables.json in step with the code (node tools/datamap/members.mjs --write), then run node tools/build-data-var-map.mjs.')
    process.exit(1)
  }
  console.log(`✓ data variable map: the cells with no line of ${cells.length} variables of code text equal the code (${cells.reduce((n, r) => n + r.list.length, 0)} cells).`)
  const noList = map.axes.filter((a) => a.status !== 'obsolete' && !Array.isArray(a.members)).map((a) => a.id)
  if (ALL) for (const r of rows) console.log(`  ✓ ${pad(`${r.id} (${r.list.length})`, 40)} ${r.how}`)
  console.log(`✓ data variable map: the members of ${rows.length} axes equal the lists made again from the code, member for member. ${Object.keys(ENGINE_ONLY).join(', ')}: every member is made of parts the map holds, and the slow test (npm run datamap:engine) proves the list.${noList.length ? ` Live axes with a rule and no list: ${noList.join(', ')}.` : ''}`)
}

// ---- the recount: what the station holds against what the map counts. A warning, never a failure.
try {
  const r = recount(map)
  // The placeholder templates that are behind the station. A warning like the others: a session that adds a key
  // to the station keeps the check green. Only the real source is looked at: a scratch copy has no templates of its own.
  let templates = null
  if (sourceArg < 0) { try { templates = { ...templateWarnings(map), cure: BEHIND_CURE, parked_cure: PARKED_CURE } } catch { templates = null } }
  console.log('')
  for (const line of report(r, { all: ROWS, templates })) console.log(line)
  // The record is of the real source only: a run on a scratch copy never overwrites it.
  if (WRITE && sourceArg < 0) console.log(`  wrote ${writeRecount(r)}`)
  else if (WRITE) console.log('  not written: --write records the recount of the real source, not of a scratch copy')
} catch (e) {
  console.log('')
  // A station file that is not JSON: every tool that reads the station stumbles on it, so the check fails and names it.
  if (e instanceof StationError) {
    console.error(`✗ The recount could not run: ${e.message}`)
    process.exit(1)
  }
  console.log(`The recount could not run and the check goes on: ${String((e && e.message) || e)}`)
}
