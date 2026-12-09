// proof2b-explain.mjs <trees dir> <stack> <base> <side>...
// Reads what proof 2 found across the whole tree (values and words of a side found nowhere in the stack) and says of
// each where it went: the base held it and another side's tree no longer does (that side took it out or rewrote it),
// or the side itself added it (then it must be in the stack: a finding).
// Then the station files proper (by_axis/json/<AXIS>/<member>.json, not templates): each of the stack against each side.
import fs from 'node:fs'
import path from 'node:path'
const [DIR, STACK, BASE, ...SIDES] = process.argv.slice(2)
const ROOT = 'Reading/Database/templates'
const RECORDS = new Set([`${ROOT}/_written_files.json`, `${ROOT}/by_axis/md/_sync_base.json`])
const walk = (d, out = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, out); else out.push(p) } return out }
const files = (name) => { const r = path.join(DIR, name); return new Map(walk(path.join(r, ROOT)).map((p) => [path.relative(r, p), p])) }
const T = Object.fromEntries([STACK, BASE, ...SIDES].map((n) => [n, files(n)]))
const text = (name, rel) => { const p = T[name].get(rel); return p ? fs.readFileSync(p, 'utf8') : null }
const leafValues = (t, set) => { const go = (o) => { if (o && typeof o === 'object') for (const k of Object.keys(o)) go(o[k]); else set.add(JSON.stringify(o)) }; try { go(JSON.parse(t)) } catch { /* not JSON */ } }
const sets = (name) => { const v = new Set(), w = new Set(), jw = new Set()
  for (const rel of T[name].keys()) { if (RECORDS.has(rel)) continue; const t = text(name, rel)
    if (rel.endsWith('.json')) { leafValues(t, v); for (const x of t.split(/\s+/)) if (x) jw.add(x) } else for (const x of t.split(/\s+/)) if (x) w.add(x) }
  return { values: v, mdWords: w, jsonWords: jw } }
const all = Object.fromEntries([STACK, BASE, ...SIDES].map((n) => [n, sets(n)]))
let bad = 0
for (const side of SIDES) {
  const found = JSON.parse(fs.readFileSync(path.join(DIR, `proof2-tree-${side}.json`), 'utf8'))
  console.log(`\n${side}`)
  for (const kind of ['values', 'mdWords', 'jsonWords']) {
    const by = {}; const own = []
    for (const x of found[kind]) {
      if (!all[BASE][kind].has(x)) { own.push(x); continue }
      const takers = SIDES.filter((s) => s !== side && !all[s][kind].has(x))
      if (!takers.length) { own.push(x); continue }
      by[takers.join('+')] = (by[takers.join('+')] || 0) + 1
    }
    console.log(`  ${kind}: ${found[kind].length} found nowhere in the stack. Held by the base and taken out by another side: ${JSON.stringify(by)}. Not explained: ${own.length}`)
    for (const x of own.slice(0, 30)) console.log(`    NOT EXPLAINED ${String(x).slice(0, 200)}`)
    if (own.length) bad = 1
  }
}
// the station files proper
const isStation = (rel) => rel.startsWith(`${ROOT}/by_axis/json/`) && rel.endsWith('.json') && !rel.endsWith('.template.json')
const st = [...T[STACK].keys()].filter(isStation)
console.log(`\nThe station files proper (by_axis/json, every .json that is not a template): ${st.length} in the stack.`)
for (const side of [BASE, ...SIDES]) {
  const theirs = [...T[side].keys()].filter(isStation)
  const diff = st.filter((rel) => text(STACK, rel) !== text(side, rel)), gone = theirs.filter((rel) => !T[STACK].has(rel)), added = st.filter((rel) => !T[side].has(rel))
  console.log(`  against ${side}: ${theirs.length} files there, ${st.length - diff.length} byte for byte the same, ${diff.length} differ, ${gone.length} of theirs not in the stack, ${added.length} only in the stack`)
  const groups = new Map(); for (const rel of diff) { const g = rel.replace(`${ROOT}/by_axis/json/`, '').split('/').slice(0, -1).join('/'); groups.set(g, (groups.get(g) || 0) + 1) }
  if (diff.length) console.log(`    by folder: ${[...groups].map(([g, n]) => `${g} ${n}`).join(', ')}`)
  for (const rel of gone) console.log(`    NOT IN THE STACK ${rel}`)
  if (gone.length) bad = 1
}
// each station file of the stack is byte for byte the file of one side at least, and which
const which = new Map()
for (const rel of st) { const same = SIDES.filter((s) => text(s, rel) === text(STACK, rel)); const k = same.length ? same.join('=') : 'NONE'; which.set(k, (which.get(k) || 0) + 1); if (!same.length) { console.log(`    a station file of the stack that is no side's file: ${rel}`); bad = 1 } }
console.log(`  each station file of the stack is byte for byte the file of: ${[...which].map(([k, n]) => `${k} (${n})`).join(', ')}`)
console.log(bad ? '\nRESULT: something is not explained' : '\nRESULT: every value and word a side holds and the stack does not was held by the base and taken out by another side. No station file lost.')
process.exit(bad)
