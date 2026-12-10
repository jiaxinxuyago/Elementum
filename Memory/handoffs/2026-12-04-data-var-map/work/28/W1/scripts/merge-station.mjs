// merge-station.mjs <station file> <base rev> <ours rev> <theirs rev> [--write]
// A three way merge of one station JSON file by meaning, for a pick git could not settle: every key and every word of
// both sides stays. Nothing is typed: every value comes from one side.
//   a value one side changed                 that side's value
//   an object both added keys to             every key of both: ours in their order, theirs' new keys after ours' new
//                                            keys at the same place
//   a list both added rows to the end of     the base rows, then ours' new rows, then theirs'
//   anything else both changed               not settled: printed, nothing written
// Then the proof by leaves: every leaf of ours and of theirs (key path and value, a row of a list both added to by its
// value) is in the merged file, and the merged file holds no leaf that neither side holds.
// The file is written back in its own layout (indent and final newline, as tools/sync-md-to-station.mjs does).
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const [file, baseRev, oursRev, theirsRev, ...rest] = process.argv.slice(2)
const show = (rev) => execFileSync('git', ['show', `${rev}:${file}`], { encoding: 'utf8', maxBuffer: 1 << 28 })
const texts = [baseRev, oursRev, theirsRev].map(show)
const [B, O, T] = texts.map((t) => JSON.parse(t))
const S = (x) => JSON.stringify(x)
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x)
const open = []; const said = []
function merge(b, o, t, where) {
  if (S(o) === S(t)) return o
  if (S(b) === S(o)) return t
  if (S(b) === S(t)) return o
  if (isObj(o) && isObj(t)) {
    const bb = isObj(b) ? b : {}
    const keys = Object.keys(o); const tk = Object.keys(t)
    const added = { ours: keys.filter((k) => !(k in bb)), theirs: tk.filter((k) => !(k in bb) && !(k in o)) }
    tk.forEach((k, i) => { if (keys.includes(k)) return; if (k in bb) return; const prev = tk[i - 1]; let at = prev !== undefined && keys.includes(prev) ? keys.indexOf(prev) + 1 : keys.length; while (at < keys.length && !(keys[at] in bb) && !(keys[at] in t)) at++; keys.splice(at, 0, k) })
    if (added.ours.length && added.theirs.length) said.push(`  object both added keys to: ${where || '(the root)'}: ours ${added.ours.join(', ')}. Theirs ${added.theirs.join(', ')}`)
    const out = {}
    for (const k of keys) {
      const inO = k in o, inT = k in t, inB = k in bb
      if (inO && inT) out[k] = merge(bb[k], o[k], t[k], `${where}.${k}`)
      else if (inO) { if (!inB) out[k] = o[k]; else if (S(bb[k]) !== S(o[k])) open.push(`${where}.${k}: theirs took out a key ours changed`) }
      else if (!inB) out[k] = t[k]; else if (S(bb[k]) !== S(t[k])) open.push(`${where}.${k}: ours took out a key theirs changed`)
    }
    return out
  }
  if (Array.isArray(o) && Array.isArray(t) && Array.isArray(b)) {
    const starts = (x) => x.length >= b.length && b.every((e, i) => S(e) === S(x[i]))
    if (starts(o) && starts(t)) { said.push(`  list both added rows to: ${where}: base ${b.length} rows, ours adds ${o.length - b.length}, theirs adds ${t.length - b.length}, merged ${o.length + t.length - b.length}`); return [...o, ...t.slice(b.length)] }
    if (o.length === t.length && t.length === b.length) return o.map((e, i) => merge(b[i], e, t[i], `${where}[${i}]`))
  }
  open.push(`${where}: both changed\n      base:   ${S(b)?.slice(0, 200)}\n      ours:   ${S(o)?.slice(0, 200)}\n      theirs: ${S(t)?.slice(0, 200)}`)
  return o
}
const M = merge(B, O, T, '')
for (const l of said) console.log(l)
// the proof by leaves
const leaves = (j) => { const m = new Map(); const go = (o, p) => { if (o && typeof o === 'object') { const ks = Object.keys(o); if (!ks.length) m.set(p, Array.isArray(o) ? '[]' : '{}'); for (const k of ks) go(o[k], `${p}/${k}`) } else m.set(p, S(o)) }; go(j, ''); return m }
const lm = leaves(M), lo = leaves(O), lt = leaves(T), lb = leaves(B)
const values = (m) => { const c = new Map(); for (const v of m.values()) c.set(v, (c.get(v) || 0) + 1); return c }
const vm = values(lm)
let bad = 0
for (const [name, side] of [['ours', lo], ['theirs', lt]]) {
  let same = 0, moved = 0; const miss = []
  for (const [k, v] of side) { if (lm.get(k) === v) same++; else if (vm.has(v) && /\/\d+\//.test(k)) moved++; else if (lb.get(k) === v) { /* the other side changed a leaf of the base */ if (lm.get(k) === (name === 'ours' ? lt : lo).get(k)) same++; else miss.push(k) } else miss.push(k) }
  console.log(`  leaves of ${name}: ${side.size}. In the merged file at the same key path with the same value (or changed since the base by the other side): ${same}. A row of a list at another index, the value there: ${moved}. NOT in the merged file: ${miss.length}`)
  for (const k of miss.slice(0, 20)) console.log(`    NOT IN THE MERGED FILE ${k}: ${side.get(k)?.slice(0, 120)}`)
  bad += miss.length
}
const vo = values(lo), vt = values(lt)
const stray = [...lm].filter(([k, v]) => lo.get(k) !== v && lt.get(k) !== v && !vo.has(v) && !vt.has(v))
console.log(`  leaves of the merged file: ${lm.size} (base ${lb.size}, ours ${lo.size}, theirs ${lt.size}). Leaves no side holds: ${stray.length}`)
const strings = (m) => [...m.values()].filter((v) => v.startsWith('"')).length
console.log(`  string leaves (words and notes): base ${strings(lb)}, ours ${strings(lo)}, theirs ${strings(lt)}, merged ${strings(lm)} (ours + theirs - base = ${strings(lo) + strings(lt) - strings(lb)})`)
bad += stray.length
for (const l of open) console.log(`  OPEN ${l}`)
const text = texts[1]; const indent = (/^\{\r?\n( +|\t)/.exec(text) || [null, '  '])[1]; const end = /\r?\n$/.test(text) ? '\n' : ''
const outText = JSON.stringify(M, null, indent) + end
console.log(`  ours is written back byte for byte by this layout: ${JSON.stringify(O, null, indent) + end === text}`)
if (rest.includes('--write') && !open.length && !bad) { fs.writeFileSync(file, outText); console.log(`written: ${file}`) } else if (rest.includes('--write')) console.log('not written')
process.exit(open.length || bad ? 1 : 0)
