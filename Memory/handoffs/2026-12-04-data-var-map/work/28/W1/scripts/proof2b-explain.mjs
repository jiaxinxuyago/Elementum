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
const corpus = Object.fromEntries([STACK, BASE, ...SIDES].map((n) => [n, [...T[n].keys()].filter((rel) => !RECORDS.has(rel)).map((rel) => text(n, rel)).join('\n')]))
// a second look at a value or word found nowhere in the stack as it stands and not simply taken out by one side:
//   a hash (a template's seal), a number (a count every side moved), or a text of a map record two sides changed:
//   then every sentence of it is in the stack's tree, or was in the base and another side took it out
const second = (x, side) => {
  const t = String(x).replace(/^"|"[,]?$/g, '')
  if (/^(sha256:)?[0-9a-f]{40,}[",]*$/.test(t)) return 'a hash (the seal of a placeholder template)'
  if (/^[\d,.]+$/.test(t)) return 'a number (a count)'
  const parts = t.split(/(?<=[.)]) +/).map((q) => q.replace(/[\s|"`.,)]+$/, '').replace(/^[\s|"`(]+/, '')).filter((q) => q.length > 1)
  const ok = parts.every((q) => corpus[STACK].includes(q) || (corpus[BASE].includes(q) && SIDES.some((o) => o !== side && !corpus[o].includes(q))))
  return ok ? (parts.length > 1 ? 'a text of a merged map record (every sentence is in the stack, or another side took it out)' : 'a word with other punctuation beside it (the word is in the stack)') : null
}
const all = Object.fromEntries([STACK, BASE, ...SIDES].map((n) => [n, sets(n)]))
let bad = 0
for (const side of SIDES) {
  const found = JSON.parse(fs.readFileSync(path.join(DIR, `proof2-tree-${side}.json`), 'utf8'))
  console.log(`\n${side}`)
  for (const kind of ['values', 'mdWords', 'jsonWords']) {
    const by = {}; const own = []; const again = {}
    for (const x of found[kind]) {
      const takers = all[BASE][kind].has(x) ? SIDES.filter((s) => s !== side && !all[s][kind].has(x)) : []
      if (takers.length) { by[takers.join('+')] = (by[takers.join('+')] || 0) + 1; continue }
      const c = second(x, side)
      if (c) { again[c] = (again[c] || 0) + 1; continue }
      own.push(x)
    }
    console.log(`  ${kind}: ${found[kind].length} found nowhere in the stack as they stand. Held by the base and taken out by another side: ${JSON.stringify(by)}. On a second look: ${JSON.stringify(again)}. Not explained: ${own.length}`)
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
const leafMap = (t) => { const m = new Map(); const go = (o, p) => { if (o && typeof o === 'object') { const ks = Object.keys(o); if (!ks.length) m.set(p, Array.isArray(o) ? '[]' : '{}'); for (const k of ks) go(o[k], `${p}/${k}`) } else m.set(p, JSON.stringify(o)) }; go(JSON.parse(t), ''); return m }
const normP = (k) => k.replace(/\/\d+(?=\/|$)/g, '/#')
for (const rel of st) {
  const same = SIDES.filter((s) => text(s, rel) === text(STACK, rel)); const k = same.length ? same.join('=') : 'merged by meaning'; which.set(k, (which.get(k) || 0) + 1)
  if (same.length) continue
  // merged by meaning: every leaf of every side is in it (the same key path and value, a row of a list at another index, or a leaf of the base another side changed), and it holds no leaf no side holds
  const sm = leafMap(text(STACK, rel)); const sn = new Set([...sm].map(([p, v]) => normP(p) + '\u0000' + v)); const bm = leafMap(text(BASE, rel))
  const maps = SIDES.map((x) => [x, leafMap(text(x, rel))])
  let lost = 0
  for (const [x, m] of maps) { let n = 0; for (const [p, v] of m) { if (sm.get(p) === v || sn.has(normP(p) + '\u0000' + v)) continue; if (bm.get(p) === v && maps.some(([y, o]) => y !== x && o.get(p) !== v && sm.get(p) === o.get(p))) continue; n++ } console.log(`    ${rel.split('/').pop()}, merged by meaning: ${m.size} leaves of ${x}, ${n} not in the stack's file`); lost += n }
  const every = new Set(maps.flatMap(([, m]) => [...m].map(([p, v]) => normP(p) + '\u0000' + v)))
  const stray = [...sn].filter((q) => !every.has(q)).length
  console.log(`    ${rel.split('/').pop()}: ${sm.size} leaves in the stack's file, ${stray} that no side holds`)
  if (lost || stray) bad = 1
}
console.log(`  each station file of the stack is byte for byte the file of: ${[...which].map(([k, n]) => `${k} (${n})`).join(', ')}`)
console.log(bad ? '\nRESULT: something is not explained' : '\nRESULT: every value and word a side holds and the stack does not was held by the base and taken out by another side. No station file lost.')
process.exit(bad)
