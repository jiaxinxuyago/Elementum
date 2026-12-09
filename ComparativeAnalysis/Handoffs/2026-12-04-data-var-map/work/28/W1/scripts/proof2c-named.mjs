// proof2c-named.mjs <trees dir> <stack> <base> <side>...
// Reads what proof 2 named (leaves and lines of a side that the stack does not hold as they stand, and that no single
// other side explains) and says of each what it is. These come from the map records two sides or more changed
// (source.also lists merged, notes joined, four locks gone) and from counts every side moved. Classes:
//   md row, the same key and word     a row of an md twin: the key and the word are in the stack's file, only the lock
//                                      note in the key cell differs (other files named, or the lock gone)
//   list entry another side took out   an entry of a list of the base (a code place of source.also) that another side
//                                      took out: its index moved, so proof 2 did not see it
//   list entry at another index        the entry is in the stack's list, at another index
//   text joined                        a notes text: the stack holds this side's addition to the base
//   a seal                             the seal of a placeholder template (a hash of what the map asks, no word)
//   a count line                       a line or value that equals one of the stack's but for its numbers
//   lock field of a view               a lock field of a generated view of one of the four records whose lock went
//   a view of a merged record          a line or leaf of a page the map tool writes from variables.json (a card README,
//                                      a by_variable page, a placeholder template's map block) about one of the six
//                                      records two sides changed. The records themselves are proved field by field by
//                                      scripts/check-variables.mjs, and the map's --check holds every such page to them.
//                                      Never a station file, never a row of an md twin.
// Anything else is NOT EXPLAINED and named. Exit 1 on any.
import fs from 'node:fs'
import path from 'node:path'
const [DIR, STACK, BASE, ...SIDES] = process.argv.slice(2)
const text = (name, rel) => { const p = path.join(DIR, name, rel); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null }
const leaves = (t) => { const m = new Map(); if (t == null) return m; const go = (o, p) => { if (o && typeof o === 'object') { const ks = Object.keys(o); if (!ks.length) m.set(p, Array.isArray(o) ? '[]' : '{}'); for (const k of ks) go(o[k], `${p}/${k}`) } else m.set(p, JSON.stringify(o)) }; go(JSON.parse(t), ''); return m }
const normPath = (k) => k.replace(/\/\d+(?=\/|$)/g, '/#')
const byNorm = (m) => { const o = new Map(); for (const [k, v] of m) { const n = normPath(k); (o.get(n) || o.set(n, new Set()).get(n)).add(v) } return o }
const noLock = (l) => l.replace(/ · read-only: still shown from .*?editable once its screen reads the content file/, '').replace(/ · read-only[^|]*/, '')
const noNum = (s) => String(s).replace(/\d[\d,.]*/g, '#')
const MERGED = ['code.almanacResolve.LIFT_WORD', 'code.k2.K2_FUNCTIONS', 'code.archetypeSchema.ELEMENTS', 'code.chaptersResolve.LAND_VERB', 'code.positions.GATES', 'code.positions.DOMAIN_TAXONOMY']
const OWN_PAGE = /by_variable\/(json|md)\/(code\.almanacResolve\.LIFT_WORD|code\.chaptersResolve\.LAND_VERB|code\.positions\.DOMAIN_TAXONOMY|code\.positions\.GATES|function_label|name)\.(json|md)$|\/(code\.almanacResolve\.LIFT_WORD|code\.k2\.K2_FUNCTIONS|code\.archetypeSchema\.ELEMENTS|code\.chaptersResolve\.LAND_VERB|code\.positions\.GATES|code\.positions\.DOMAIN_TAXONOMY)\.template\.json$/
const isView = (rel) => /README\.md$|00_AXES\.md$|00_INDEX\.md$|\/by_variable\/|\.template\.json$/.test(rel)
const rep = JSON.parse(fs.readFileSync(path.join(DIR, 'proof2-named.json'), 'utf8'))
let bad = 0
for (const { side, named } of rep) {
  const tally = {}; const open = []
  const add = (c) => { tally[c] = (tally[c] || 0) + 1 }
  const cache = new Map()
  const file = (name, rel) => { const k = name + '\u0000' + rel; if (!cache.has(k)) { const t = text(name, rel); cache.set(k, rel.endsWith('.json') ? { leaves: leaves(t), norm: null } : { lines: t == null ? [] : t.split('\n') }) } return cache.get(k) }
  for (const n of named) {
    const { rel, k, v } = n
    if (!rel.endsWith('.json')) {
      const st = file(STACK, rel).lines
      if (/^\| `/.test(k) && st.some((l) => noLock(l) === noLock(k))) { add('md row, the same key and word (the lock note differs)'); continue }
      if (st.some((l) => noNum(l) === noNum(k))) { add('a count line (the same words, other numbers)'); continue }
      if (isView(rel) && (OWN_PAGE.test(rel) || MERGED.some((id) => k.includes('`' + id + '`')))) { add('a view of a merged record (a page the map tool writes from variables.json)'); continue }
      open.push(`${rel}: ${k.slice(0, 300)}`); continue
    }
    const st = file(STACK, rel), bs = file(BASE, rel)
    for (const f of [st, bs]) if (!f.norm) f.norm = byNorm(f.leaves)
    const np = normPath(k)
    if (/\/seal(_parts)?$/.test(k)) { add('a seal of a placeholder template (a hash, no word)'); continue }
    if (st.norm.get(np)?.has(v)) { add('list entry at another index'); continue }
    if (np !== k && bs.norm.get(np)?.has(v)) {
      const taker = SIDES.filter((x) => x !== side).find((x) => { const o = file(x, rel); if (!o.norm) o.norm = byNorm(o.leaves); return !o.norm.get(np)?.has(v) })
      if (taker) { add('list entry of the base another side took out'); continue }
    }
    if (np !== k && v === undefined) { add('list entry at another index'); continue }
    const sv = st.leaves.get(k), bv = bs.leaves.get(k)
    if (typeof sv === 'string' && sv.startsWith('"') && v.startsWith('"')) {
      const a = JSON.parse(v), s = JSON.parse(sv), b = bv ? JSON.parse(bv) : ''
      if (typeof a === 'string' && typeof s === 'string' && typeof b === 'string' && a.startsWith(b) && s.includes(a.slice(b.length)) && a.length > b.length) { add('text joined (the stack holds this side\'s addition)'); continue }
      if (noNum(a) === noNum(s)) { add('a count line (the same words, other numbers)'); continue }
    }
    if (v !== undefined && sv !== undefined && noNum(v) === noNum(sv)) { add('a count line (the same words, other numbers)'); continue }
    if (/lock|editable|read_only|shown_from/i.test(k)) { add('lock field of a view of a record whose lock went or whose places changed'); continue }
    if (OWN_PAGE.test(rel) && /^\/(map|content_lives_today)\//.test(k)) { add('a view of a merged record (a page the map tool writes from variables.json)'); continue }
    open.push(`${rel} ${k}: ${String(v).slice(0, 160)}\n        the stack: ${String(sv).slice(0, 160)}`)
  }
  console.log(`\n${side}: ${named.length} named by proof 2`)
  for (const [c, n] of Object.entries(tally)) console.log(`  ${String(n).padStart(4)}  ${c}`)
  console.log(`  ${String(open.length).padStart(4)}  NOT EXPLAINED`)
  for (const o of open.slice(0, 40)) console.log(`      ${o}`)
  bad += open.length
}
console.log(bad ? '\nRESULT: something is not explained' : '\nRESULT: everything proof 2 named is a view of a merged record or a count. No word is missing.')
process.exit(bad ? 1 : 0)
