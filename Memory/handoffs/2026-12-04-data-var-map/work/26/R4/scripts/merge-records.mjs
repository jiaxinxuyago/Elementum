// B26 R4: variables.json merged by meaning, record by record, for one picked commit.
//   node merge-records.mjs <worktree root> <commit>
// base = the commit's parent, theirs = the commit, ours = HEAD of the worktree. A record the commit changed is taken
// from the commit, and it must be the base's in ours (no two sides change one record). Every other record is ours.
// The keys of the file outside the records must be the same on the three sides.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const [root, c] = process.argv.slice(2);
const V = 'Reading/Database/datamap/variables.json';
const show = (ref) => JSON.parse(execFileSync('git', ['-C', root, 'show', `${ref}:${V}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
const base = show(`${c}^`); const theirs = show(c); const ours = show('HEAD');
const J = JSON.stringify;
for (const k of Object.keys(theirs)) if (k !== 'variables' && (J(theirs[k]) !== J(base[k]) || J(ours[k]) !== J(base[k]))) throw new Error(`the key ${k} of variables.json differs between the sides`);
if (J(ours.variables.map((v) => v.id)) !== J(theirs.variables.map((v) => v.id))) throw new Error('the list of variables differs');
let taken = 0; const names = [];
const out = { ...ours, variables: ours.variables.map((o) => {
  const b = base.variables.find((v) => v.id === o.id); const t = theirs.variables.find((v) => v.id === o.id);
  if (J(b) === J(t)) return o;
  if (J(o) !== J(b)) throw new Error(`${o.id} is changed by the commit and by HEAD`);
  taken++; names.push(o.id); return t;
}) };
fs.writeFileSync(path.join(root, V), J(out, null, 2) + '\n');
const oursChanged = ours.variables.filter((o) => J(o) !== J(base.variables.find((v) => v.id === o.id))).length;
console.log(`variables.json: ${taken} records taken from ${c} (${names.join(', ')}), ${oursChanged} records of HEAD differ from the commit's parent and are kept, ${ours.variables.length - taken - oursChanged} the same on all sides`);
