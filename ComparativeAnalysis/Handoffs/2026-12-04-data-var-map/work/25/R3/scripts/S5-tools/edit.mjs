// node edit.mjs <file> <old> <new>: replace one exact text in a file, once, or fail
import fs from 'node:fs';
const [f, a, b] = process.argv.slice(2);
const t = fs.readFileSync(f, 'utf8');
if (t.split(a).length !== 2) { console.log(`edit: "${a}" is not in ${f} exactly once`); process.exit(1); }
fs.writeFileSync(f, t.replace(a, b));
