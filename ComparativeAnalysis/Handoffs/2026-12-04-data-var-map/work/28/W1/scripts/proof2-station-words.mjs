// proof2-station-words.mjs <trees dir> <stack> <base> <side>...
// Proof 2 of the merge: every word under Reading/Database/templates (station JSON, md twins, views) of each batch's
// head is in the stack. The trees are `git archive` copies: <trees dir>/<name>/Reading/Database/templates.
// Sides: the names of the trees that moved from the base (L0 = main as it moved, G1, G2, ...). The first is main's side.
//
// 1. JSON, leaf by leaf (file, key path, value). For each leaf of a side's tree:
//      in the stack with the same value                                   same
//      another side changed or removed it since the base, and the stack    taken by <that side>
//      holds that side's value
//      anything else                                                       NOT IN THE STACK (named)
//    The two tool records (_written_files.json, _sync_base.json) hold hashes, not words: counted apart.
// 2. md and html, line by line (the set of lines of each file), the same three cases.
// 3. Across the whole tree: every distinct string value of a side's JSON and every distinct word (split on white space)
//    of a side's md is somewhere in the stack's tree, unless the base held it and another side took it out.
// Exit 1 when anything is named NOT IN THE STACK.
import fs from 'node:fs'
import path from 'node:path'
const [DIR, STACK, BASE, ...SIDES] = process.argv.slice(2)
const ROOT = 'Reading/Database/templates'
const RECORDS = new Set([`${ROOT}/_written_files.json`, `${ROOT}/by_axis/md/_sync_base.json`])
const walk = (d, out = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, out); else out.push(p) } return out }
const files = (name) => { const r = path.join(DIR, name); return new Map(walk(path.join(r, ROOT)).map((p) => [path.relative(r, p), p])) }
const T = Object.fromEntries([STACK, BASE, ...SIDES].map((n) => [n, files(n)]))
const text = (name, rel) => { const p = T[name].get(rel); return p ? fs.readFileSync(p, 'utf8') : null }
const leaves = (t) => { const m = new Map(); if (t == null) return m; let j; try { j = JSON.parse(t) } catch { m.set('#broken', t); return m }
  const go = (o, p) => { if (o && typeof o === 'object') { const ks = Object.keys(o); if (!ks.length) m.set(p, Array.isArray(o) ? '[]' : '{}'); for (const k of ks) go(o[k], `${p}/${k}`) } else m.set(p, JSON.stringify(o)) }
  go(j, ''); return m }
const lines = (t) => { const m = new Map(); if (t == null) return m; for (const l of t.split('\n')) m.set(l, (m.get(l) || 0) + 1); return m }
let bad = 0
const report = []
for (const side of SIDES) {
  const tally = { json: { files: 0, leaves: 0, same: 0, taken: {}, miss: 0 }, rec: { leaves: 0, same: 0, other: 0 }, md: { files: 0, lines: 0, same: 0, taken: {}, miss: 0 } }
  const named = []
  for (const rel of T[side].keys()) {
    const isJson = rel.endsWith('.json')
    const parse = isJson ? leaves : lines
    const b = parse(text(side, rel)), s = parse(text(STACK, rel)), o = parse(text(BASE, rel))
    if (RECORDS.has(rel)) { for (const [k, v] of b) { tally.rec.leaves++; if (s.get(k) === v) tally.rec.same++; else tally.rec.other++ } continue }
    const t = isJson ? tally.json : tally.md
    t.files++
    const others = SIDES.filter((x) => x !== side).map((x) => [x, parse(text(x, rel))])
    for (const [k, v] of b) {
      isJson ? t.leaves++ : t.lines++
      if (isJson ? s.get(k) === v : s.has(k)) { t.same++; continue }
      // not in the stack as this side holds it: did another side change or remove it since the base?
      const inBase = isJson ? o.get(k) === v : o.has(k)
      let by = null
      if (inBase) for (const [x, m] of others) { const moved = isJson ? m.get(k) !== v : !m.has(k); if (moved && (isJson ? s.get(k) === m.get(k) : true)) { by = x; break } }
      if (by) { t.taken[by] = (t.taken[by] || 0) + 1; continue }
      t.miss++; named.push({ rel, k, v: isJson ? v : k, stack: isJson ? s.get(k) : undefined, inBase, others: isJson ? others.map(([x, m]) => `${x}: ${m.get(k)}`) : others.map(([x, m]) => `${x}: ${m.has(k) ? 'has the line' : 'has not'}`) })
    }
  }
  console.log(`\n${side}`)
  console.log(`  JSON: ${tally.json.files} files, ${tally.json.leaves} leaves. In the stack with the same value: ${tally.json.same}. Changed since the base by another side, whose value the stack holds: ${JSON.stringify(tally.json.taken)}. NOT IN THE STACK: ${tally.json.miss}.`)
  console.log(`  md and html: ${tally.md.files} files, ${tally.md.lines} distinct lines. In the stack's file: ${tally.md.same}. Lines of the base another side rewrote or took out: ${JSON.stringify(tally.md.taken)}. NOT IN THE STACK: ${tally.md.miss}.`)
  console.log(`  tool records (hashes, not words): ${tally.rec.leaves} rows, ${tally.rec.same} the same in the stack, ${tally.rec.other} other.`)
  const byFile = new Map(); for (const n of named) byFile.set(n.rel, (byFile.get(n.rel) || 0) + 1)
  if (named.length) { console.log(`  named, by file (${byFile.size} files):`); for (const [f, n] of [...byFile].slice(0, 400)) console.log(`    ${n}  ${f}`) }
  report.push({ side, named })
  if (named.length) bad = 1
}
fs.writeFileSync(path.join(DIR, 'proof2-named.json'), JSON.stringify(report, null, 1))
// 3. across the whole tree
const allJsonValues = (name) => { const set = new Set(); for (const rel of T[name].keys()) if (rel.endsWith('.json') && !RECORDS.has(rel)) for (const v of leaves(text(name, rel)).values()) set.add(v); return set }
const allWords = (name, ext) => { const set = new Set(); for (const rel of T[name].keys()) if (ext.some((e) => rel.endsWith(e)) && !RECORDS.has(rel)) for (const w of text(name, rel).split(/\s+/)) if (w) set.add(w); return set }
const sv = allJsonValues(STACK), sw = allWords(STACK, ['.md', '.html']), sj = allWords(STACK, ['.json'])
console.log(`\nAcross the whole tree. The stack: ${sv.size} distinct JSON values, ${sw.size} distinct words in md and html, ${sj.size} distinct words in JSON text.`)
for (const side of SIDES) {
  const v = allJsonValues(side), w = allWords(side, ['.md', '.html']), jw = allWords(side, ['.json'])
  const mv = [...v].filter((x) => !sv.has(x)), mw = [...w].filter((x) => !sw.has(x)), mj = [...jw].filter((x) => !sj.has(x))
  console.log(`  ${side}: ${v.size} distinct JSON values, ${mv.length} not in the stack. ${w.size} distinct words in md and html, ${mw.length} not in the stack. ${jw.size} distinct words in JSON text, ${mj.length} not in the stack.`)
  fs.writeFileSync(path.join(DIR, `proof2-tree-${side}.json`), JSON.stringify({ values: mv, mdWords: mw, jsonWords: mj }, null, 1))
}
console.log(bad ? '\nRESULT: named leaves or lines to read (see the list)' : '\nRESULT: no word of a side is missing from the stack')
process.exit(bad)
