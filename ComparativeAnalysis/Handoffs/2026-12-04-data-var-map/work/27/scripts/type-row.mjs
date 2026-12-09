// Types a word into the Words cell of one row marked to write of an md twin, as the owner would.
//   node type-row.mjs <repo root> <twin, STEM/jia.md> <key as the md shows it> <word>
import fs from 'node:fs'; import path from 'node:path';
const [root, twin, key, word] = process.argv.slice(2);
const f = path.join(root, 'Reading/Database/templates/by_axis/md', twin);
const lines = fs.readFileSync(f, 'utf8').split('\n');
const head = `| \`${key.replace(/\|/g, '\\|')}\` · to write |`;
const at = lines.findIndex((l) => l.startsWith(head));
if (at < 0) { console.log(`no row marked to write at ${key} in ${twin}`); process.exit(1); }
if (lines[at] !== `${head}  |`) { console.log(`the row is not empty: ${lines[at]}`); process.exit(1); }
lines[at] = `${head} ${word} |`;
fs.writeFileSync(f, lines.join('\n'));
console.log(`typed into ${twin} line ${at + 1}: ${lines[at]}`);
