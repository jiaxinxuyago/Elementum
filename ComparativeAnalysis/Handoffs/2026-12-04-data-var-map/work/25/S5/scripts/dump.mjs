import { unitsOf, wordsOf, linesOf } from './spec.mjs';
import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
for (const u of unitsOf(root)) { const t = fs.readFileSync(path.join(root, u.file), 'utf8'); console.log(`${u.key}.${u.form ?? '-'} @${linesOf(t, u.src).join(',')}${u.wrap ? ' wrap@' + linesOf(t, u.wrap.src).join(',') : ''}${u.twin ? ' twin@' + linesOf(t, u.twin.src).join(',') : ''} = ${JSON.stringify(wordsOf(u))}`); }
