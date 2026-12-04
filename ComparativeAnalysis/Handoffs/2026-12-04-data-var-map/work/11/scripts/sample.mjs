import { LIST } from './lib.mjs';
let seed = 20261204; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const R = LIST.units.filter((r) => r.action === 'retire'); const byFile = {}; for (const r of R) (byFile[r.file] ||= []).push(r);
const pick = []; for (const rs of Object.values(byFile)) pick.push(rs[Math.floor(rnd() * rs.length)]); // one from every file
const rest = R.filter((r) => !pick.includes(r) && !/tpl_stars|tpl_almanac/.test(r.file)); while (pick.length < 60) { const r = rest.splice(Math.floor(rnd() * rest.length), 1)[0]; pick.push(r); }
const g = {}; for (const r of pick) g[r.group] = (g[r.group] || 0) + 1; console.log(pick.length, JSON.stringify(g));
for (const r of pick) console.log(`${r.group.slice(0, 1)}|${r.file.split('/').pop()}|${r.key.replace('candidates.', '').replace(/units\["|"\]/g, '')}|${r.sha1}`);
