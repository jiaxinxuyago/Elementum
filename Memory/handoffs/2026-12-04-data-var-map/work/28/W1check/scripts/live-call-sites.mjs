// live-call-sites.mjs <tree's Elementum_App> <live dist> : every place the live dist's code names a variable of the
// content file with typed member and form after it (a call of unit() with a fixed address), looked up in the two
// files. A fixed address of the live code that only the dev part holds is a live call site of a dev only unit.
import fs from 'node:fs'; import path from 'node:path';
const [TREE, DIST] = process.argv.slice(2); const A = path.join(DIST, 'assets');
const rd = (f) => JSON.parse(fs.readFileSync(path.join(TREE, 'src/content', f), 'utf8')); const live = rd('reading-content.json'); const dev = rd('reading-content.dev.json');
const ids = new Set([...Object.keys(live.variables), ...Object.keys(dev.variables)]);
const has = (file, v, m, f = '-', a = '-') => { const s = file.variables[v]?.['-']; return typeof s?.[m]?.[f]?.[a] === 'string'; };
const hasMember = (file, v, m) => Boolean(file.variables[v]?.['-']?.[m]);
const lit = '`([^`$\\\\]*)`'; const re = new RegExp(`${lit}((?:,${lit}){0,3})`, 'g');
const tally = { 'in the live part': 0, 'ONLY IN THE DEV PART': 0, 'in neither (a probe)': 0, 'member not typed': 0 }; const rows = [];
for (const f of fs.readdirSync(A).filter((x) => x.endsWith('.js') && !/^reading-(content|dev)-/.test(x))) { const t = fs.readFileSync(path.join(A, f), 'utf8'); let m;
  while ((m = re.exec(t))) { const v = m[1]; if (!ids.has(v)) continue; const rest = [...m[2].matchAll(new RegExp(lit, 'g'))].map((x) => x[1]); const next = t[re.lastIndex];
    if (!rest.length) { tally['member not typed']++; continue; }
    const [mem, form, alt] = rest; const partial = next === ','; // more arguments follow that are not typed strings
    let where;
    if (rest.length === 1 && partial) where = hasMember(live, v, mem) ? 'in the live part' : hasMember(dev, v, mem) ? 'ONLY IN THE DEV PART' : 'in neither (a probe)';
    else where = has(live, v, mem, form, alt) ? 'in the live part' : has(dev, v, mem, form, alt) ? 'ONLY IN THE DEV PART' : hasMember(live, v, mem) && partial ? 'in the live part' : 'in neither (a probe)';
    tally[where]++; if (where !== 'in the live part') rows.push(`  ${where}: ${v} > ${rest.join(' > ')}${partial ? ' > (a value)' : ''}   in ${f.replace(/-[\w-]{8}\.js$/, '')}`); } }
console.log(`fixed addresses named by the live dist's code: ${JSON.stringify(tally)}`); for (const r of [...new Set(rows)]) console.log(r);
// and the tables of members the live code holds for a mixed variable: each typed string of the live code that is a member only the dev part holds
for (const [v, signs] of Object.entries(dev.variables)) { if (!live.variables[v]) continue; for (const mem of Object.keys(signs['-'] || {})) { if (hasMember(live, v, mem)) { for (const form of Object.keys(signs['-'][mem])) console.log(`  mixed: ${v} > ${mem} > ${form} is dev only, and the member also holds live forms`); continue; } const inCode = fs.readdirSync(A).filter((x) => x.endsWith('.js') && !/^reading-(content|dev)-/.test(x) && fs.readFileSync(path.join(A, x), 'utf8').includes('`' + mem + '`')); console.log(`  mixed: ${v} > ${mem} is a dev only member. The live code types that member's name in: ${inCode.map((x) => x.replace(/-[\w-]{8}\.js$/, '')).join(', ') || 'no file'}`); } }
