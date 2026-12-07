// ===================================================================
// ELEMENTUM · the data variable map · the cells only the engine can prove (slow)
// ===================================================================
// tools/qa-data-var-map.mjs proves 118 axis counts from the engine's own lists in a second.
// It cannot prove a count that is "the cells the engine can reach": that takes a run over many
// charts. This test repeats the engine runs of Phase 2 of the map (the handoff of 2026-12-04,
// work/2/base/scripts/count_engine.mjs and count_calendar.mjs) and compares what the engine
// reaches with Reading/Database/datamap/axes.json, cell by cell: every cell the engine reaches must be a
// member the axis lists, and every member it lists must be reached. It exits 1 on a difference, and names
// each cell that differs. An axis this test proves must list its members: one with no list fails.
//
//   node tools/qa-data-var-map-engine.mjs            the full runs, about five minutes on four cores (longer on a busy machine)
//   node tools/qa-data-var-map-engine.mjs --quick    one chart in eleven, for a first look. A sample cannot
//                                                    prove a list: it fails only when the engine reaches
//                                                    a cell the map does not list
//   --source <dir>     read a scratch copy of the source
//   --jobs <n>         the number of processes (default: the cores of the machine, four at most)
//   --dump <file>      also write every cell each run reached, as JSON: { AXIS: [cells, sorted] }. The member
//                      list of STRUCTURE_STATE in axes.json is these cells. The other lists are made from the
//                      engine's tables and the content (tools/datamap/members.mjs says how each list is made)
//   npm run datamap:engine    the same as the first line
//
// It is NOT part of `npm run check`. Run it before a release, and after any change under src/engine
// (or to a resolver under src/components that the runs call).
//
// What is proven, and by which run:
//   STRUCTURE_STATE                 dense run: every day of 1940 to 2010 at the twelve double-hours and once
//                                   with no hour (337,129 charts). The states structureOf returns, with the
//                                   path that formed each. The rarest state is met in 3 charts, so nothing
//                                   smaller than the whole run proves the list.
//   FAMILY_ENERGY_STATE             calendar run: one birth for each month and hour of 1940 to 2010 (20,448
//   FAMILY_PERIOD_POLE              charts), each read against the sixty years 2024 to 2083, 36 months and
//   PERIOD_LEAD                     the 400 days from 2026-01-15, and against the twelve years 2024 to 2035
//   YEAR_REACTION_FAMILY_STRENGTH   for the year's reactions.
//   TIME_SPAN                       the spans a lift is worked out for, read from the page models of
//                                   Life Chapters and the Almanac on every 500th chart of the calendar run.
//   DOMAIN_MEASURE                  the measures domMeasure returns (JourneyStage.jsx), read as text: the
//                                   function sits in a .jsx file and no engine function returns the set.
//   DOMAIN_MEASURE_BAND             the product of DOMAIN_MEASURE and LEVEL_BAND: each member names a measure
//                                   domMeasure returns and a band, every pair once.
// Not proven by any run, and why, is printed at the end: a class that is one by definition, a set with
// no count of its own, and the obsolete axes.
// ===================================================================

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fork } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { loadMap, MapError } from './datamap/load.mjs'

const __filename = fileURLToPath(import.meta.url)
const SRC = path.resolve(path.dirname(__filename), '../src')
const args = process.argv.slice(2)
const argOf = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null }
const QUICK = args.includes('--quick')
const STEP = QUICK ? 11 : 1 // one chart in eleven: a prime, so the sample mixes genders and hours
const PART = argOf('--part') // set on a child process: "k/n"
const Y0 = 1940
const Y1 = 2010
const TODAY = '2026-12-04' // the age of a reader is taken on the day the map was counted

// ---- the engine, loaded once in each process
async function engine() {
  const A = SRC + '/'
  const { calculateBaziChart } = await import(A + 'engine/calculator.js')
  const { structureOf } = await import(A + 'engine/depth/index.js')
  const { ruleStrength } = await import(A + 'engine/depth/pairings.js')
  const { almanacContext, periodOf, readPeriod, leadsFor } = await import(A + 'engine/almanac/index.js')
  const { yearSign } = await import(A + 'engine/almanac/yearSign.js')
  const { buildEnergyChart } = await import(A + 'engine/buildEnergyChart.js')
  const jd = await import(A + 'components/journey/journeyData.js')
  const { STEM_CARD_DATA } = await import(A + 'content/index.js')
  const { resolvePositions } = await import(A + 'components/reading/positionsResolve.js')
  const { resolveChapters } = await import(A + 'components/reading/depthResolve.js')
  const { resolveAlmanac } = await import(A + 'components/dashboard/almanac/almanacResolve.js')
  return { calculateBaziChart, structureOf, ruleStrength, almanacContext, periodOf, readPeriod, leadsFor, yearSign, buildEnergyChart, jd, STEM_CARD_DATA, resolvePositions, resolveChapters, resolveAlmanac }
}

// ---- one share of the two runs. Gives { tallies: { name: [cells] }, charts, errors }
async function runPart(k, n) {
  const E = await engine()
  const T = {}
  const inc = (name, cell) => { (T[name] ||= new Set()).add(cell) }
  const errs = {}
  const safe = (name, f) => { try { return f() } catch (e) { const key = `${name}: ${String(e.message).slice(0, 90)}`; errs[key] = (errs[key] || 0) + 1; return null } }
  const lc = (x) => String(x || '').toLowerCase()
  const SIGN = (x) => (x > 0 ? 'grow' : x < 0 ? 'release' : 'even')
  const charts = { dense: 0, calendar: 0 }

  // the dense run: the structure of every chart, by the rules the page runs (v2)
  let dayIndex = -1
  for (let t = Date.UTC(Y0, 0, 1); t <= Date.UTC(Y1, 11, 31); t += 86400000) {
    dayIndex++
    if (dayIndex % STEP !== 0 || Math.floor(dayIndex / STEP) % n !== k) continue
    const d = new Date(t)
    const base = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), location: 'Beijing' }
    for (let j = 0; j < 13; j++) {
      const hu = j === 12
      const chart = safe('chart', () => E.calculateBaziChart({ ...base, hour: hu ? 12 : j * 2, hourUnknown: hu || undefined, gender: (dayIndex * 13 + j) % 2 ? 'male' : 'female' }))
      if (!chart) continue
      charts.dense++
      const st = safe('structure', () => E.structureOf(chart, { strength: E.ruleStrength(chart), hourUnknown: hu, luck: chart.luckPillars, rules: 'v2' }))
      if (st) inc('STRUCTURE_STATE', `${st.key}|${st.status}|${st.breakerId}|${st.path ?? '-'}`)
    }
  }

  // the calendar run: what a year, a month and a day bring to a chart
  let i = 0
  for (let y = Y0; y <= Y1; y++) for (let mo = 1; mo <= 12; mo++) for (let h = 0; h < 24; h++) {
    i++
    if (i % STEP !== 0 || Math.floor(i / STEP) % n !== k) continue
    const day = 1 + ((y * 7 + mo * 11 + h * 5) % 28)
    const hu = i % 24 === 0
    const chart = safe('chart', () => E.calculateBaziChart({ year: y, month: mo, day, hour: hu ? 12 : h, hourUnknown: hu, location: 'Beijing', gender: i % 2 ? 'male' : 'female' }))
    if (!chart) continue
    charts.calendar++
    const ctx = E.almanacContext(chart, { hourUnknown: hu, birthDate: chart.meta.birthDate })
    for (let yy = 2024; yy <= 2083; yy++) {
      const p = E.periodOf('year', `${yy}-07-01`)
      const r = safe('year', () => E.readPeriod(ctx, p, { asOf: `${yy}-07-01` }))
      if (r) { inc('FAMILY_ENERGY_STATE.year', `${lc(r.energy.fn)}.${r.energy.state}`); inc('FAMILY_PERIOD_POLE.year', `${lc(r.energy.fn)}.${SIGN(r.energy.sign)}`) }
      if (yy <= 2035) {
        const ys = safe('yearSign', () => E.yearSign(chart, yy))
        if (ys) for (const x of ys.reactions) inc('YEAR_REACTION_FAMILY_STRENGTH', `${x.id}.${x.strong ? 'strong' : 'weak'}`)
      }
    }
    for (let q = 0; q < 36; q++) {
      const d = `${2025 + Math.floor((q + 1) / 12)}-${String(((q + 1) % 12) + 1).padStart(2, '0')}-15`
      const r = safe('month', () => E.readPeriod(ctx, E.periodOf('month', d), { asOf: d }))
      if (r) inc('FAMILY_ENERGY_STATE.month', `${lc(r.energy.fn)}.${r.energy.state}`)
    }
    for (const r of safe('days', () => E.leadsFor(ctx, '2026-01-15', 400)) || []) {
      const L = r.lead
      inc('PERIOD_LEAD', L.gate ? `${L.kind}.${L.gate}` : L.kind === 'mark' ? `mark.${L.mark}` : L.kind === 'star' ? `star.${L.star}` : L.kind)
      inc('FAMILY_ENERGY_STATE.day', `${lc(r.energy.fn)}.${r.energy.state}`)
      inc('FAMILY_PERIOD_POLE.day', `${lc(r.energy.fn)}.${SIGN(r.energy.sign)}`)
    }
    // the spans a lift is worked out for, read from the page models
    if (i % 500 === 0) {
      const m = safe('journey', () => E.jd.buildJourneyModel({ chart, ec: E.buildEnergyChart(chart), identity: {}, card: E.STEM_CARD_DATA[chart.pillars.day.stem] }))
      if (m) {
        const opts = { hourUnknown: hu, condition: m.condition, roles: Object.fromEntries(Object.entries(m.byEl).map(([key, v]) => [key, v.role])), today: TODAY }
        const ch = safe('chapters', () => E.resolveChapters(chart, E.resolvePositions(chart, hu), opts))
        const hasLift = (x) => x && x.lift && Number.isInteger(x.lift.step)
        if (ch) {
          if ((ch.chapters || []).some((c) => hasLift(c.energy))) inc('TIME_SPAN', 'chapter')
          if ((ch.chapters || []).some((c) => (c.decades || []).some(hasLift))) inc('TIME_SPAN', 'decade')
          if ((ch.years || []).some(hasLift)) inc('TIME_SPAN', 'year')
        }
        for (const kind of ['day', 'month', 'year']) {
          const al = safe(`almanac.${kind}`, () => E.resolveAlmanac(chart, { kind, date: TODAY, hourUnknown: hu, birthDate: chart.meta.birthDate }))
          if (hasLift(al)) inc('TIME_SPAN', kind)
        }
      }
    }
  }
  return { charts, errors: errs, tallies: Object.fromEntries(Object.entries(T).map(([name, set]) => [name, [...set]])) }
}

if (PART) {
  const [k, n] = PART.split('/').map(Number)
  const out = await runPart(k, n)
  process.send(out, () => process.exit(0))
} else {
  // ---- the parent: read the map, share the runs out, compare
  let map
  try { map = loadMap(argOf('--source') ? { dir: argOf('--source') } : {}) } catch (e) {
    if (e instanceof MapError) { console.error(e.message); process.exit(1) }
    throw e
  }
  const jobs = Math.max(1, Number(argOf('--jobs')) || Math.min(4, os.availableParallelism ? os.availableParallelism() : os.cpus().length))
  const t0 = Date.now()
  console.log(`data variable map, the engine runs${QUICK ? ' (--quick: one chart in eleven, a first look and not a proof)' : ''}: ${jobs} ${jobs === 1 ? 'process' : 'processes'}. The full runs take about five minutes on four cores, longer on a busy machine.`)
  const parts = await Promise.all(Array.from({ length: jobs }, (_, k) => new Promise((resolve, reject) => {
    const child = fork(__filename, [...(QUICK ? ['--quick'] : []), '--part', `${k}/${jobs}`], { stdio: ['ignore', 'inherit', 'inherit', 'ipc'] })
    let got = null
    child.on('message', (m) => { got = m })
    child.on('exit', (code) => (got ? resolve(got) : reject(new Error(`share ${k + 1} of ${jobs} ended with code ${code} and sent no result`))))
    child.on('error', reject)
  }))).catch((e) => { console.error(`✗ the engine runs could not finish: ${e.message}`); process.exit(1) })
  const T = {}
  const errors = {}
  const charts = { dense: 0, calendar: 0 }
  for (const p of parts) {
    for (const [name, cells] of Object.entries(p.tallies)) for (const c of cells) (T[name] ||= new Set()).add(c)
    for (const [key, cnt] of Object.entries(p.errors)) errors[key] = (errors[key] || 0) + cnt
    charts.dense += p.charts.dense
    charts.calendar += p.charts.calendar
  }
  const cells = (...names) => { const out = new Set(); for (const nm of names) for (const c of T[nm] || []) out.add(c); return out }

  // DOMAIN_MEASURE: the object domMeasure returns, read from the source. `seats` is a working number, not a measure.
  const domMeasures = () => {
    const text = fs.readFileSync(path.join(SRC, 'components/journey/JourneyStage.jsx'), 'utf8')
    const i = text.indexOf('const domMeasure = (() => {')
    if (i < 0) throw new Error('JourneyStage.jsx has no domMeasure')
    const body = text.slice(i, text.indexOf('})();', i))
    const m = /return \{([^;]*)\};/.exec(body)
    if (!m) throw new Error('domMeasure returns no object literal')
    const keys = []
    let depth = 0
    let cur = ''
    for (const ch of m[1] + ',') {
      if ('([{'.includes(ch)) depth++
      else if (')]}'.includes(ch)) depth--
      if (ch === ',' && depth === 0) { const key = /^\s*([A-Za-z_]\w*)/.exec(cur); if (key) keys.push(key[1]); cur = '' } else cur += ch
    }
    return new Set(keys.filter((x) => x !== 'seats'))
  }

  // ---- the proofs: axis id -> { run, reached: Set, parts: { label: Set } }
  const PROOFS = {
    STRUCTURE_STATE: { run: 'dense', reached: cells('STRUCTURE_STATE') },
    FAMILY_ENERGY_STATE: { run: 'calendar', reached: cells('FAMILY_ENERGY_STATE.day', 'FAMILY_ENERGY_STATE.month', 'FAMILY_ENERGY_STATE.year'), parts: { 'a day': cells('FAMILY_ENERGY_STATE.day'), 'a month': cells('FAMILY_ENERGY_STATE.month'), 'a year': cells('FAMILY_ENERGY_STATE.year') } },
    FAMILY_PERIOD_POLE: { run: 'calendar', reached: cells('FAMILY_PERIOD_POLE.day', 'FAMILY_PERIOD_POLE.year'), parts: { 'a day': cells('FAMILY_PERIOD_POLE.day'), 'a year': cells('FAMILY_PERIOD_POLE.year') } },
    YEAR_REACTION_FAMILY_STRENGTH: { run: 'calendar', reached: cells('YEAR_REACTION_FAMILY_STRENGTH') },
    PERIOD_LEAD: { run: 'calendar', reached: cells('PERIOD_LEAD') },
    TIME_SPAN: { run: 'calendar', reached: cells('TIME_SPAN') },
  }
  if (argOf('--dump')) {
    const dump = Object.fromEntries(Object.entries(PROOFS).map(([id, p]) => [id, [...p.reached].sort()]))
    fs.writeFileSync(path.resolve(argOf('--dump')), JSON.stringify({ quick: QUICK, charts, cells: dump }, null, 2) + '\n')
    console.log(`  wrote the cells reached to ${argOf('--dump')}`)
  }
  const fails = []
  const lines = []
  const label = (a) => `${a.display} × ${a.count}`
  const pad = (x, w) => String(x).padEnd(w)
  const cellsOf = (list) => list.map((c) => `      ${c}`).join('\n')
  // Each axis is compared cell by cell: every cell the engine reaches must be a member the map lists, and
  // (in the full run) every member the map lists must be reached. An axis with no list of members, or a list
  // that is not as long as its count, fails: the test never falls back to the count alone.
  for (const [id, p] of Object.entries(PROOFS)) {
    const a = map.AX[id]
    if (!a) { fails.push(`${id}: this test holds a proof for an axis the map no longer has`); continue }
    const got = p.reached.size
    const partsLine = p.parts ? ` (${Object.entries(p.parts).map(([w, set]) => `${set.size} for ${w}`).join(', ')})` : ''
    if (!Array.isArray(a.members) || a.members.length !== a.count) {
      fails.push(`${label(a)}: the map lists ${Array.isArray(a.members) ? `${a.members.length} members against a count of ${a.count}` : 'no members'}, so the cells cannot be compared. The engine reaches ${got}${partsLine}`)
      lines.push(`  ✗ ${pad(label(a), 40)} ${pad(p.run, 9)} ${got} reached${partsLine}, no list of members to compare with`)
      continue
    }
    const members = new Set(a.members.map(String))
    const stray = [...p.reached].filter((c) => !members.has(c)).sort()
    const unmet = QUICK ? [] : a.members.map(String).filter((c) => !p.reached.has(c))
    const met = a.members.length - a.members.map(String).filter((c) => !p.reached.has(c)).length
    let ok = true
    if (stray.length) { ok = false; fails.push(`${label(a)}: the engine reaches ${stray.length} ${stray.length === 1 ? 'cell' : 'cells'} the map does not list:\n${cellsOf(stray)}`) }
    if (unmet.length) { ok = false; fails.push(`${label(a)}: the map lists ${unmet.length} ${unmet.length === 1 ? 'member' : 'members'} the engine never reaches (it reaches ${got}${partsLine}):\n${cellsOf(unmet)}`) }
    const sample = QUICK && met < a.count && !stray.length
    lines.push(`  ${ok ? (sample ? '·' : '✓') : '✗'} ${pad(label(a), 40)} ${pad(p.run, 9)} ${met} of ${a.count} members reached, ${stray.length} ${stray.length === 1 ? 'cell' : 'cells'} not listed${partsLine}${sample ? ', in a sample' : ''}`)
  }
  // DOMAIN_MEASURE from the text, then its product
  {
    const a = map.AX.DOMAIN_MEASURE
    let got = null
    try { got = domMeasures() } catch (e) { fails.push(`DOMAIN_MEASURE: the proof could not run: ${e.message}`) }
    if (a && got) {
      const want = new Set((a.members || []).map(String))
      const stray = [...got].filter((x) => !want.has(x))
      const unmet = [...want].filter((x) => !got.has(x))
      const same = Array.isArray(a.members) && a.members.length === a.count && !stray.length && !unmet.length
      if (!Array.isArray(a.members) || a.members.length !== a.count) fails.push(`${label(a)}: the map lists ${Array.isArray(a.members) ? `${a.members.length} members against a count of ${a.count}` : 'no members'}, so the measures cannot be compared`)
      if (stray.length) fails.push(`${label(a)}: domMeasure returns ${stray.length === 1 ? 'a measure' : 'measures'} the map does not list:\n${cellsOf(stray)}`)
      if (unmet.length) fails.push(`${label(a)}: the map lists ${unmet.length === 1 ? 'a measure' : 'measures'} domMeasure does not return:\n${cellsOf(unmet)}`)
      lines.push(`  ${same ? '✓' : '✗'} ${pad(label(a), 40)} ${pad('text', 9)} ${got.size} returned by domMeasure (${[...got].join(', ')}), ${stray.length + unmet.length} differ from the list`)
      // DOMAIN_MEASURE_BAND: each member is <measure>=<its name>_<band>. The measures and the bands of its
      // members must be the measures domMeasure returns by the members of the other part, every pair once.
      // The name in the middle is checked by the loader (tools/datamap/load.mjs) against DOMAIN_MEASURE's
      // member_names, so a wrong name stops this test, and npm run check, before the runs start.
      const b = map.AX.DOMAIN_MEASURE_BAND
      if (b) {
        const others = (b.of || []).filter((x) => x !== 'DOMAIN_MEASURE')
        const bands = others.length === 1 && Array.isArray(map.AX[others[0]]?.members) ? map.AX[others[0]].members.map(String) : null
        const want2 = bands ? [...got].flatMap((m) => bands.map((x) => `${m}.${x}`)) : []
        const have2 = (b.members || []).map(String).map((c) => { const mm = /^([^=]+)=.*_([^_]+)$/.exec(c); return mm ? `${mm[1]}.${mm[2]}` : `?${c}` })
        const haveSet = new Set(have2)
        const stray2 = have2.filter((c) => !want2.includes(c))
        const unmet2 = want2.filter((c) => !haveSet.has(c))
        const twice = have2.length - haveSet.size
        const ok2 = bands && have2.length === b.count && !stray2.length && !unmet2.length && !twice
        if (!bands) fails.push(`${label(b)}: its other part (${others.join(', ')}) lists no members, so the cells cannot be compared`)
        if (have2.length !== b.count) fails.push(`${label(b)}: the map lists ${have2.length} members against a count of ${b.count}`)
        if (stray2.length) fails.push(`${label(b)}: the map lists ${stray2.length === 1 ? 'a cell' : 'cells'} that no measure of domMeasure by a band makes (measure.band):\n${cellsOf(stray2)}`)
        if (unmet2.length) fails.push(`${label(b)}: ${unmet2.length === 1 ? 'a measure by a band is' : 'measures by bands are'} not listed (measure.band):\n${cellsOf(unmet2)}`)
        if (twice) fails.push(`${label(b)}: ${twice} ${twice === 1 ? 'cell is' : 'cells are'} listed twice`)
        lines.push(`  ${ok2 ? '✓' : '✗'} ${pad(label(b), 40)} ${pad('product', 9)} ${got.size} measures × ${bands ? bands.length : '?'} bands, ${stray2.length + unmet2.length} cells differ from the list`)
      }
    }
  }
  const BY_DEFINITION = {
    PART: 'no count of its own: the number of parts is on each variable',
    TEMPLATED: 'one by definition: text written once for every reader',
    CHART: 'one by definition: one chart a reader',
    PAIR: 'one by definition: one pair at a time',
    NONE: 'no class: a free number or date',
    ROLE_STATE: 'obsolete: read from the keys of two retired templates',
    PRESENCE: 'obsolete: empty in the station and read by nothing',
  }
  const errList = Object.entries(errors)
  for (const [key, cnt] of errList) fails.push(`the engine threw ${cnt} ${cnt === 1 ? 'time' : 'times'}: ${key}`)
  console.log(`  charts: ${charts.dense.toLocaleString('en-US')} in the dense run, ${charts.calendar.toLocaleString('en-US')} in the calendar run. ${Math.round((Date.now() - t0) / 1000)} seconds.`)
  for (const l of lines) console.log(l)
  console.log('  Not proven by any run:')
  for (const [id, why] of Object.entries(BY_DEFINITION)) if (map.AX[id]) console.log(`  · ${pad(label(map.AX[id]), 40)} ${why}`)
  if (fails.length) {
    console.error(`✗ data variable map, the engine runs: ${fails.length} ${fails.length === 1 ? 'difference' : 'differences'} between the cells the engine reaches and the members Reading/Database/datamap/axes.json lists`)
    for (const f of fails) console.error(`    ${f}`)
    console.error('  First ask which side is wrong. If the engine is right, change the count with node tools/datamap/set-count.mjs AXIS N (and the members, the cells cut and the proof on the axis by hand), then run node tools/build-data-var-map.mjs. If the map is right, the engine has the fault: do not change the map to hide it.')
    process.exit(1)
  }
  const n = Object.keys(PROOFS).length + 2
  console.log(QUICK
    ? `✓ data variable map, the engine runs (--quick): the sample reaches no cell the ${n} axes do not list. The full run is the proof.`
    : `✓ data variable map, the engine runs: on ${n} of ${n} axes the cells the engine reaches equal the members the map lists, cell for cell.`)
}
