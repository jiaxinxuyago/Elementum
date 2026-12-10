// check-variables.mjs <stack rev or WORK> <base> <side rev>... (W1's script, for wave 2: G4 and G5 on origin/main)
// The merge of the map's hand kept files (variables.json, pages.json, axes.json) by meaning, checked field by field.
// For every record and every field: what each side changed against the batches' base (origin/main, the same app and map tree as 75c51161 and 533dbb9c). The stack must hold
//   the base value when no side changed it,
//   the one changed value when one side changed it (or the sides agree),
//   for a list two or more sides changed: the base list less every entry a side took out, plus every entry a side added,
//   for a text two or more sides changed: every side's addition (a side that added to the end of the base: its tail.
//   A side that rewrote: its whole text at the start).
// The merger's own changes are known and counted apart, never forgiven silently:
//   lock_base gone from the one record the map tool refused (scripts/locks-go.mjs) and the sentence in its notes.
// A list every side emptied may have lost its key (the map writes no empty source.also): undefined is read as [].
// Anything else is named. Exit 1 on any.
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const [stackRev, baseRev, ...sides] = process.argv.slice(2)
const FILES = ['Reading/Database/datamap/variables.json', 'Reading/Database/datamap/pages.json', 'Reading/Database/datamap/axes.json']
const LOCKS_GONE = new Set(['code.AlmanacViews.CODEX_NOTE'])
const W1_NOTE = ' B26 M2 (9 December 2026, the merge of wave 2): with G4 and G5 in one stack no code place is left in source.also (G4 switched CompatB1.jsx, G5 DepthViews.jsx), so the lock base went with the last place and the words are editable in the md twin.'
const read = (rev, f) => JSON.parse(rev === 'WORK' ? fs.readFileSync(f, 'utf8') : execFileSync('git', ['show', `${rev}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 }))
const S = (x) => JSON.stringify(x)
const flat = (o, pre = '', out = {}) => {
  if (Array.isArray(o) && o.every((x) => typeof x !== 'object' || x === null)) { out[pre] = o; return out }
  if (o && typeof o === 'object') { const ks = Array.isArray(o) ? o.map((_, i) => i) : Object.keys(o); if (!ks.length) out[pre] = o; for (const k of ks) flat(o[k], pre ? `${pre}.${k}` : String(k), out); return out }
  out[pre] = o; return out
}
let bad = 0, checked = 0, lists = 0, textsJoined = 0, one = 0, merger = 0
for (const f of FILES) {
  const name = f.split('/').pop()
  const docs = Object.fromEntries([stackRev, baseRev, ...sides].map((r) => [r, read(r, f)]))
  const top = (d) => (Array.isArray(d) ? { rows: d } : d)
  for (const r of Object.keys(docs)) docs[r] = top(docs[r])
  const tables = Object.keys(docs[baseRev]).filter((k) => Array.isArray(docs[baseRev][k]) && docs[baseRev][k].length && docs[baseRev][k].every((x) => x && x.id))
  const rest = Object.keys(docs[baseRev]).filter((k) => !tables.includes(k))
  const recs = (rev) => { const m = new Map(); for (const t of tables) for (const r of docs[rev][t] || []) m.set(`${t}/${r.id}`, flat(r)); for (const k of rest) m.set(`#${k}`, flat(docs[rev][k])); return m }
  const R = Object.fromEntries(Object.keys(docs).map((r) => [r, recs(r)]))
  const ids = new Set(Object.values(R).flatMap((m) => [...m.keys()]))
  for (const id of ids) {
    const fields = new Set(Object.values(R).flatMap((m) => Object.keys(m.get(id) || {})))
    const rid = id.replace(/^[^/]+\//, '')
    for (const k of fields) {
      checked++
      const b = R[baseRev].get(id)?.[k]
      const changed = sides.filter((s) => S(R[s].get(id)?.[k]) !== S(b))
      let have = R[stackRev].get(id)?.[k]
      // the merger's own changes
      if (name === 'variables.json' && LOCKS_GONE.has(rid) && k.startsWith('lock_base') && have === undefined) { merger++; continue }
      if (name === 'variables.json' && LOCKS_GONE.has(rid) && k === 'notes' && typeof have === 'string' && have.endsWith(W1_NOTE)) { merger++; have = have.slice(0, -W1_NOTE.length) }
      const vals = changed.map((s) => R[s].get(id)?.[k])
      let ok
      if (!changed.length) ok = S(have) === S(b)
      else if (new Set(vals.map(S)).size === 1) { ok = S(have) === S(vals[0]); one++ }
      else if ((Array.isArray(b) || b === undefined) && vals.every((v) => Array.isArray(v) || v === undefined)) {
        lists++
        const bl = b || []
        const out = new Set(), add = []
        for (const v0 of vals) { const v = v0 || []; for (const x of bl) if (!v.includes(x)) out.add(x); for (const x of v) if (!bl.includes(x) && !add.includes(x)) add.push(x) }
        const want = [...bl.filter((x) => !out.has(x)), ...add]
        const hl = have === undefined ? [] : have
        ok = Array.isArray(hl) && S([...hl].sort()) === S([...want].sort())
        console.log(`  list changed by ${changed.join(' and ')}: ${name} ${rid} ${k}: base ${bl.length}, ${changed.map((s, i) => `${s} ${(vals[i] || []).length}`).join(', ')}, wanted ${want.length}, the stack ${Array.isArray(have) ? have.length : have}${ok ? '' : '  NOT AS WANTED'}`)
      } else if (typeof b === 'string' && vals.every((v) => typeof v === 'string') && typeof have === 'string') {
        textsJoined++
        const parts = vals.map((v) => (v.startsWith(b) ? { tail: v.slice(b.length) } : { whole: v }))
        ok = parts.every((p) => (p.tail !== undefined ? have.includes(p.tail) : have.startsWith(p.whole))) && parts.filter((p) => p.whole).length <= 1
        // and nothing else: the stack is the rewritten text or the base, then the tails
        const tails = [...new Set(parts.filter((p) => p.tail !== undefined).map((p) => p.tail))]
        const start = parts.find((p) => p.whole)?.whole ?? b
        const perms = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])))
        ok = ok && perms(tails).some((p) => start + p.join('') === have)
        console.log(`  text changed by ${changed.join(' and ')}: ${name} ${rid} ${k}: every side's addition is in the stack, and nothing else: ${ok ? 'yes' : 'NO'}`)
      } else { ok = false; console.log(`  CLASH ${name} ${rid} ${k}: ${changed.map((s, i) => `${s}: ${S(vals[i])?.slice(0, 200)}`).join('\n      ')}\n      the stack: ${S(have)?.slice(0, 200)}`) }
      if (!ok) { bad++; if (!changed.length || new Set(vals.map(S)).size === 1) console.log(`  DIFFERS ${name} ${rid} ${k}:\n      wanted ${S(changed.length ? vals[0] : b)?.slice(0, 300)}\n      the stack ${S(have)?.slice(0, 300)}`) }
    }
  }
}
console.log(`${checked} fields checked in ${FILES.length} files. Changed by one side (or by sides that agree): ${one}. Lists two sides or more changed: ${lists}. Texts two sides or more changed: ${textsJoined}. The merger's own changes (lock_base leaves gone, the sentence in one note): ${merger}. Not as wanted: ${bad}`)
process.exit(bad ? 1 : 0)
