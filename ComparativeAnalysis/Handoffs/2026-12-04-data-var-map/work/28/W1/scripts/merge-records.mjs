// merge-records.mjs <file> <base rev> <ours rev> <theirs rev> [--write] [--hand <json file>]
// A three way merge of one of the map's hand kept JSON files (variables.json, pages.json, axes.json) by meaning, record
// by record and field by field, for a pick git could not settle. Nothing is typed: every value comes from one side.
//   a field one side changed                         that side's value
//   a field both changed to the same value           that value
//   a list both changed                              the base list less what either side took out, then what either
//                                                    side added (ours first), each once
//   a text both changed, each by adding to the end   the base, then our addition, then theirs
//   a text both changed some other way               not settled here: printed with the three texts. --hand names a
//                                                    JSON file { "<record> <field>": "ours" | "theirs" | "ours+theirs tail" }
//   a record one side added                          added, in that side's place
// Then: a record whose source.also holds no code place any more loses its lock_base (the rule of every G batch: the
// base goes with the last code place). Each such record is printed.
// Without --write nothing is written. The file is written as the tools keep it (two spaces, final newline).
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const [file, baseRev, oursRev, theirsRev, ...rest] = process.argv.slice(2)
const WRITE = rest.includes('--write')
const hand = rest.includes('--hand') ? JSON.parse(fs.readFileSync(rest[rest.indexOf('--hand') + 1], 'utf8')) : {}
const show = (rev) => execFileSync('git', ['show', `${rev}:${file}`], { encoding: 'utf8', maxBuffer: 1 << 28 })
const [B, O, T] = [baseRev, oursRev, theirsRev].map((r) => JSON.parse(show(r)))
const S = (x) => JSON.stringify(x)
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x)
const isRecords = (x) => Array.isArray(x) && x.length > 0 && x.every((r) => isObj(r) && typeof r.id === 'string')
const flatList = (x) => Array.isArray(x) && x.every((e) => typeof e !== 'object' || e === null)
let settled = { one: 0, same: 0, lists: 0, texts: 0, hand: 0 }; const open = []
function merge(b, o, t, where) {
  if (S(o) === S(t)) return o
  if (S(b) === S(o)) { settled.one++; return t }
  if (S(b) === S(t)) return o
  // both changed
  if (isRecords(o) && isRecords(t)) {
    const bm = new Map((b || []).map((r) => [r.id, r])), tm = new Map(t.map((r) => [r.id, r]))
    const out = []
    for (const r of o) { if (!tm.has(r.id)) { if (bm.has(r.id) && S(bm.get(r.id)) !== S(r)) open.push(`${where}/${r.id}: theirs removed a record ours changed`); else if (!bm.has(r.id)) out.push(r); continue } out.push(merge(bm.get(r.id), r, tm.get(r.id), `${where}/${r.id}`)) }
    // records theirs added: after the record that precedes them in theirs
    const om = new Set(o.map((r) => r.id))
    t.forEach((r, i) => { if (om.has(r.id) || bm.has(r.id)) return; const prev = t[i - 1]?.id; const at = prev ? out.findIndex((x) => x.id === prev) + 1 : 0; out.splice(at, 0, r); console.log(`  record added by theirs: ${where}/${r.id}`) })
    return out
  }
  if (isObj(o) && isObj(t)) {
    const bb = isObj(b) ? b : {}
    const out = {}
    const keys = [...Object.keys(o)]; Object.keys(t).forEach((k, i, all) => { if (!keys.includes(k)) { const prev = all[i - 1]; const at = prev ? keys.indexOf(prev) + 1 : 0; keys.splice(at, 0, k) } })
    for (const k of keys) {
      const inO = k in o, inT = k in t, inB = k in bb
      if (inO && inT) out[k] = merge(bb[k], o[k], t[k], `${where} ${k}`)
      else if (inO) { if (!inB) out[k] = o[k]; else if (S(bb[k]) === S(o[k])) { settled.one++ } else open.push(`${where} ${k}: theirs removed a field ours changed`) }
      else { if (!inB) out[k] = t[k]; else if (S(bb[k]) === S(t[k])) { /* ours removed it */ } else open.push(`${where} ${k}: ours removed a field theirs changed`) }
    }
    return out
  }
  if (flatList(o) && flatList(t) && flatList(b || [])) {
    const bl = b || []; const gone = new Set(bl.filter((x) => !o.includes(x) || !t.includes(x)))
    const out = bl.filter((x) => !gone.has(x)); for (const x of [...o, ...t]) if (!bl.includes(x) && !out.includes(x)) out.push(x)
    settled.lists++
    console.log(`  list: ${where}: base ${bl.length}, ours ${o.length}, theirs ${t.length}, merged ${out.length}`)
    for (const x of bl) if (gone.has(x)) console.log(`      out (${!o.includes(x) ? 'ours' : ''}${!o.includes(x) && !t.includes(x) ? ' and ' : ''}${!t.includes(x) ? 'theirs' : ''}): ${String(x).slice(0, 110)}`)
    for (const x of out) if (!bl.includes(x)) console.log(`      in (${o.includes(x) ? 'ours' : 'theirs'}): ${String(x).slice(0, 110)}`)
    return out
  }
  if (typeof o === 'string' && typeof t === 'string' && typeof b === 'string') {
    const h = hand[where]
    if (h === 'ours') { settled.hand++; return o } if (h === 'theirs') { settled.hand++; return t }
    if (o.startsWith(b) && t.startsWith(b)) { settled.texts++; console.log(`  text, both added to the end: ${where}\n      ours adds:   ${o.slice(b.length).slice(0, 300)}\n      theirs adds: ${t.slice(b.length).slice(0, 300)}`); return o + t.slice(b.length) }
    if (h === 'ours+theirs tail') { let i = 0; while (i < b.length && b[i] === t[i]) i++; if (!t.startsWith(b)) { open.push(`${where}: --hand says ours+theirs tail and theirs does not start with the base`); return o } settled.hand++; return o + t.slice(b.length) }
    open.push(`${where}: a text both changed\n      base:   ${b}\n      ours:   ${o}\n      theirs: ${t}`)
    return o
  }
  open.push(`${where}: both changed (${typeof o}, ${typeof t})\n      base:   ${S(b)?.slice(0, 300)}\n      ours:   ${S(o)?.slice(0, 300)}\n      theirs: ${S(t)?.slice(0, 300)}`)
  return o
}
const out = merge(B, O, T, '')
// the lock base goes with the last code place
const codePlace = (s) => /\.(jsx?|mjs)\b/.test(String(s))
for (const r of out.variables || []) if (r.lock_base && !((r.source && r.source.also) || []).some(codePlace)) console.log(`  LOCK: ${r.id} holds a lock_base and no code place in source.also (${S((r.source && r.source.also) || [])})`)
console.log(`fields one side changed (theirs taken): ${settled.one}. Lists merged: ${settled.lists}. Texts joined: ${settled.texts}. Settled by --hand: ${settled.hand}. Not settled: ${open.length}`)
for (const l of open) console.log(`  OPEN ${l}`)
if (WRITE && !open.length) { fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n'); console.log(`written: ${file}`) } else if (WRITE) console.log('not written: settle what is open')
process.exit(open.length ? 1 : 0)
