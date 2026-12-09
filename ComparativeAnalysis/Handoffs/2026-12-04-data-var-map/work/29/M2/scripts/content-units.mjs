// content-units.mjs <stack rev> <main rev> <G4 rev> <G5 rev>
// Point 5 of MERGE2.md: each file of the content file (reading-content.json, .dev.json, .eager.json), read on its own
// (no join of parts, so a unit that moves between the parts is seen), unit by unit. A unit is one address
// (variable > sign > member > form > alternate) and its words; an absent unit is "none".
// For every address: which batch changed it against main, and whether the stack holds it as that batch has it.
// Counts: changed by G4 only, by G5 only, by both (the same way, else a CLASH: two batches gave one address other words),
// other (the stack differs from main and no batch changed it, or the stack is not as the batch has it). Exit 1 on any
// clash or other. The out of reach marks are checked the same way.
import { execFileSync } from 'node:child_process'
const [stackRev, mainRev, g4Rev, g5Rev] = process.argv.slice(2)
const FILES = ['reading-content.json', 'reading-content.dev.json', 'reading-content.eager.json'].map((f) => `Elementum_App/src/content/${f}`)
const show = (rev, f) => { try { return JSON.parse(execFileSync('git', ['show', `${rev}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] })) } catch { return null } }
const units = (doc) => { const m = new Map(); for (const [id, signs] of Object.entries(doc?.variables || {})) for (const [g, members] of Object.entries(signs || {})) for (const [mm, forms] of Object.entries(members || {})) for (const [f, alts] of Object.entries(forms || {})) for (const [a, w] of Object.entries(alts || {})) m.set(JSON.stringify([id, g, mm, f, a]), JSON.stringify(w)); return m }
const marks = (doc) => { const m = new Map(); for (const [id, l] of Object.entries(doc?.out_of_reach || {})) for (const a of l || []) m.set(JSON.stringify([id, ...a]), 'on'); return m }
let bad = 0
for (const f of FILES) {
  for (const [kind, get] of [['units', units], ['out of reach marks', marks]]) {
    const [s, m, a, b] = [stackRev, mainRev, g4Rev, g5Rev].map((r) => get(show(r, f)))
    const keys = new Set([...s.keys(), ...m.keys(), ...a.keys(), ...b.keys()])
    const n = { same: 0, g4: 0, g5: 0, both: 0, clash: 0, other: 0 }, byVar = { g4: {}, g5: {}, both: {} }
    for (const k of keys) {
      const [sv, mv, av, bv] = [s, m, a, b].map((x) => x.get(k))
      const ca = av !== mv, cb = bv !== mv, id = JSON.parse(k)[0]
      let ok, c
      if (!ca && !cb) { ok = sv === mv; c = 'same' }
      else if (ca && cb) { if (av !== bv) { n.clash++; bad = 1; console.log(`  CLASH ${f} ${k}\n    G4 ${av}\n    G5 ${bv}\n    stack ${sv}`); continue } ok = sv === av; c = 'both' }
      else if (ca) { ok = sv === av; c = 'g4' } else { ok = sv === bv; c = 'g5' }
      if (!ok) { n.other++; bad = 1; console.log(`  OTHER ${f} ${k} (${c}): main ${mv} G4 ${av} G5 ${bv} stack ${sv}`); continue }
      n[c]++; if (c !== 'same') byVar[c][id] = (byVar[c][id] || 0) + 1
    }
    console.log(`${f.split('/').pop()} ${kind}: stack ${s.size}, main ${m.size}, G4 ${a.size}, G5 ${b.size}. Unchanged ${n.same}. Changed by G4 only ${n.g4}, by G5 only ${n.g5}, by both the same way ${n.both}, clash ${n.clash}, other ${n.other}.`)
    for (const c of ['g4', 'g5', 'both']) if (Object.keys(byVar[c]).length) console.log(`    ${c}: ${Object.entries(byVar[c]).map(([id, x]) => `${id} ${x}`).join(', ')}`)
  }
}
console.log(bad ? 'RESULT: a unit is not as a batch has it, or two batches clash' : 'RESULT: every unit that differs from main differs as one batch has it, every change of each batch is in the stack')
process.exit(bad)
