// B26 R4 mend 2: every entry of engine_keys gets a name the loader can find on its line. A table keeps its name. A
// line where the key sits in a test or in a bond the code makes takes the first of its key words as its name, read
// from the note the entry already holds and checked on the line.
//   node mend2-keys.mjs <worktree root>
import fs from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
const V = path.join(root, 'Reading/Database/datamap/variables.json');
const doc = JSON.parse(fs.readFileSync(V, 'utf8'));
const line = (f, n) => fs.readFileSync(path.join(root, 'Elementum_App/src', f), 'utf8').split('\n')[n - 1] || '';
let changed = 0; let kept = 0;
for (const v of doc.variables) {
  if (!v.engine_keys) continue;
  v.engine_keys = v.engine_keys.map((x) => {
    if (/^[\w./-]+:\d+ \S+ \(.*\)$/.test(x) && !/^[\w./-]+:\d+ \(/.test(x)) { kept++; return x; }
    const m = /^([\w./-]+):(\d+) \(([^ ,]+)((?:, [^ ,]+)*) (in a test[^.]*)\. (.*)\)$/.exec(x);
    if (!m) throw new Error(`cannot read ${x}`);
    const words = [m[3], ...m[4].split(', ').filter(Boolean)];
    const l = line(m[1], Number(m[2]));
    for (const w of words) if (!l.includes(w)) throw new Error(`${m[1]}:${m[2]} does not hold ${w}`);
    changed++;
    const rest = words.slice(1);
    return `${m[1]}:${m[2]} ${words[0]} (${rest.length ? `with ${rest.join(', ')}, ` : ''}${m[5]}. ${m[6]})`;
  });
}
fs.writeFileSync(V, JSON.stringify(doc, null, 2) + '\n');
console.log(`engine_keys: ${changed} entries given the key word as their name, ${kept} tables keep their name`);
