import fs from 'node:fs'; import { LIST, parsePath } from './lib.mjs';
const ROOT = process.argv[2]; if (!ROOT.includes('scratchpad')) throw new Error('scratch only'); const which = process.argv[3];
const rows = LIST.units.filter((r) => r.action === 'retire with code' && (which === 'structure' ? /tpl_depth/.test(r.file) : /CONDITION\//.test(r.file)));
for (const r of rows) { const f = ROOT + '/' + r.file; const doc = JSON.parse(fs.readFileSync(f, 'utf8')); const p = parsePath(r.key); const last = p.pop(); const o = p.reduce((a, k) => a[k], doc); if (which === 'structure') delete o[last]; else o[last] = null; fs.writeFileSync(f, JSON.stringify(doc, null, 2) + '\n'); }
console.log('changed', rows.length, rows.slice(0, 3).map((r) => r.key).join(' | '));
