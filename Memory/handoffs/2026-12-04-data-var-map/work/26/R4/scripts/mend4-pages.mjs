// B26 R4 mend 4: NOT_IN_STATION comes off every page binding whose variable has the station as its source (all
// rounds). A field's flags are the union of its bindings' flags, so the flag and its note come off a field when no
// binding of it carries the flag any more. Nothing else of pages.json changes.
//   node mend4-pages.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
const PJ = path.join(root, 'Reading/Database/datamap/pages.json');
const text = fs.readFileSync(PJ, 'utf8'); const P = JSON.parse(text);
if (JSON.stringify(P, null, 2) + '\n' !== text) throw new Error('pages.json is not in the layout this script writes back');
const VAR = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(root, 'Reading/Database/datamap/variables.json'), 'utf8')).variables.map((v) => [v.id, v]));
const F = 'NOT_IN_STATION';
let bindings = 0; let fields = 0; let kept = 0; const vars = new Set(); const pages = new Set();
for (const p of P.pages) for (const f of p.fields) {
  let touched = false;
  for (const e of f.vars) {
    if (!(e.flags || []).includes(F)) continue;
    const v = VAR[e.var]; if (!v) throw new Error(`${p.id}: no variable ${e.var}`);
    if (v.source.kind !== 'station') { kept++; continue; }
    if (v.flags.includes(F)) throw new Error(`${e.var} is station-sourced and carries the flag itself`);
    e.flags = e.flags.filter((x) => x !== F); bindings++; vars.add(e.var); touched = true;
  }
  if (!touched) continue;
  pages.add(p.id);
  if (!f.vars.some((e) => (e.flags || []).includes(F))) { f.flags = f.flags.filter((x) => x !== F); if (f.flag_note) delete f.flag_note[F]; fields++; }
}
fs.writeFileSync(PJ, JSON.stringify(P, null, 2) + '\n');
console.log(`NOT_IN_STATION taken off ${bindings} bindings of ${vars.size} variables, on ${pages.size} pages. ${fields} fields carry it no more. ${kept} bindings keep it (their variable is not station-sourced).`);
