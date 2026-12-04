// Work 7 · which of the keys the station gained on 4 December a chart can reach. Read only: imports the app's own modules.
// usage: node reach_new_keys.mjs [out.json]
// Births 1940 to 2010 (the even set of Phase 2: one day a month, the 24 hours, both genders, one in twelve with no hour)
// and 2011 to 2024 (readers under sixteen today). For each chart: Life Chapters, the Blueprint and the Domains pages,
// as the reader of 2026-12-04 meets them. Every unit key a page model carries is tallied.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const HERE = path.dirname(fileURLToPath(import.meta.url))
const A = path.resolve(HERE, '../../../../../Elementum_App') + '/'
const OUT = process.argv[2] || path.join(HERE, 'reach_new_keys.json')
const TODAY = '2026-12-04'
const { calculateBaziChart } = await import(A + 'src/engine/calculator.js')
const { buildEnergyChart } = await import(A + 'src/engine/buildEnergyChart.js')
const jd = await import(A + 'src/components/journey/journeyData.js')
const { STEM_CARD_DATA } = await import(A + 'src/content/index.js')
const { resolvePositions } = await import(A + 'src/components/reading/positionsResolve.js')
const { resolveDomains } = await import(A + 'src/components/reading/domainsResolve.js')
const { resolveBlueprint, resolveChapters } = await import(A + 'src/components/reading/depthResolve.js')
const { DOMAINS_CONTENT } = await import(A + 'src/content/domains.js')
const { ENERGY_CHAPTER_UNITS } = await import(A + 'src/content/depthChaptersEnergy.js')

const drawn = new Map()
const inc = (k) => drawn.set(k, (drawn.get(k) || 0) + 1)
const errs = new Map()
const safe = (name, f) => { try { return f() } catch (e) { const k = `${name}: ${String(e.message).slice(0, 90)}`; errs.set(k, (errs.get(k) || 0) + 1); return null } }
function keysOf(model) {
  const seen = new Set()
  const walk = (v, d) => {
    if (v == null || d > 14 || typeof v !== 'object' || seen.has(v)) return
    seen.add(v)
    if (Array.isArray(v)) { for (const x of v) walk(x, d + 1); return }
    if (typeof v.key === 'string' && 'text' in v && / · /.test(v.key) && !v.draft) inc(v.key)
    if (Array.isArray(v.keys) && 'text' in v && !v.draft) for (const k of v.keys) if (typeof k === 'string') inc(k)
    for (const k of Object.keys(v)) { if (k === 'chart' || k === 'pillars') continue; walk(v[k], d + 1) }
  }
  walk(model, 0)
}
// the closing notes of a part of life are plain strings on the page: each is matched to the station line it repeats
const NOTE = new Map()
for (const [d, t] of Object.entries(DOMAINS_CONTENT.notes?.ahead || {})) NOTE.set(t, `domain_note.ahead.${d}`)
for (const [k, t] of Object.entries(DOMAINS_CONTENT.notes?.love || {})) NOTE.set(t, `domain_note.love.${k}`)
let n = 0
let young = 0
function one(input) {
  const chart = safe('chart', () => calculateBaziChart(input)); if (!chart) return
  n++
  if (input.year >= 2011) young++
  const hu = !!input.hourUnknown
  const ec = buildEnergyChart(chart)
  const m = safe('journey', () => jd.buildJourneyModel({ chart, ec, identity: {}, card: STEM_CARD_DATA[chart.pillars.day.stem] })); if (!m) return
  const pos = resolvePositions(chart, hu)
  const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([k, v]) => [k, v.role])), today: TODAY }
  const ch = safe('chapters', () => resolveChapters(chart, pos, opts)); if (ch) keysOf(ch)
  const bp = safe('blueprint', () => resolveBlueprint(chart, pos, opts)); if (bp) keysOf(bp)
  const dom = safe('domains', () => resolveDomains(chart, pos, DOMAINS_CONTENT, opts))
  if (dom) for (const pg of dom.pages) for (const t of pg.notes || []) if (NOTE.has(t)) inc(NOTE.get(t))
}
for (let y = 1940; y <= 2024; y++) for (let mo = 1; mo <= 12; mo++) for (let h = 0; h < 24; h++) {
  const day = 1 + ((y * 7 + mo * 11 + h * 5) % 28)
  for (const gender of ['male', 'female']) one({ year: y, month: mo, day, hour: h, location: 'Beijing', gender })
  if (h % 12 === (y + mo) % 12) one({ year: y, month: mo, day, hour: 12, hourUnknown: true, location: 'Beijing', gender: (y + mo) % 2 ? 'male' : 'female' })
}
const chapterKeys = Object.keys(ENERGY_CHAPTER_UNITS)
const out = { run: { charts: n, young, today: TODAY, errors: Object.fromEntries(errs) }, chapter_units: chapterKeys.length, chapter_units_not_drawn: chapterKeys.filter((k) => !drawn.has(k)), drawn: Object.fromEntries([...drawn.entries()].sort()) }
fs.writeFileSync(OUT, JSON.stringify(out))
console.log('charts', n, 'young', young, 'keys drawn', drawn.size, 'chapter units', chapterKeys.length, 'not drawn', out.chapter_units_not_drawn.length, 'errors', JSON.stringify(out.run.errors))
