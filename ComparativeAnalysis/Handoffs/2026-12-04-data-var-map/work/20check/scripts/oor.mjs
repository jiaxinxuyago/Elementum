import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const W = path.resolve(process.argv[2]);
const C = JSON.parse(fs.readFileSync(path.join(W, 'Elementum_App/src/content/reading-content.json'), 'utf8'));
const { readingContent: R } = await import(pathToFileURL(path.join(W, 'Elementum_App/src/content/readingContentLoader.js')).href);
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.template.json') ? [path.join(d, e.name)] : []);
const steps = (key) => [...key.slice('candidates'.length).matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));
const st = new Map(); const sf = (f) => { if (!st.has(f)) st.set(f, JSON.parse(fs.readFileSync(path.join(W, f), 'utf8'))); return st.get(f); };
const map = new Set(); const reasons = {}; let offNoText = 0;
for (const f of walk(path.join(W, 'Reading/Database/templates/by_axis/json'))) {
  const t = JSON.parse(fs.readFileSync(f, 'utf8')); const alts = t.alternates?.names || [];
  for (const s of t.slots || []) {
    if (!s.out_of_reach) continue;
    const words = s.at?.kind === 'station' ? ['candidates', ...steps(s.at.key)].reduce((x, k) => x?.[k], sf(s.at.file)) : null;
    if (typeof words !== 'string') { offNoText++; continue; }
    let form = s.form ?? '-', alt = '-';
    for (const a of alts) { if (form === a) { form = '-'; alt = a; } else if (form.endsWith('.' + a)) { form = form.slice(0, -a.length - 1); alt = a; } }
    map.add(JSON.stringify([t.$template, s.year_sign || '-', s.member, form, alt]));
    const r = typeof s.out_of_reach === 'string' ? s.out_of_reach.replace(/Written for .*?, a cell/, 'Written for X, a cell').slice(0, 90) : String(s.out_of_reach);
    reasons[r] = (reasons[r] || 0) + 1;
  }
}
const file = new Set(Object.entries(C.out_of_reach).flatMap(([id, l]) => l.map((a) => JSON.stringify([id, ...a]))));
const onlyMap = [...map].filter((x) => !file.has(x)), onlyFile = [...file].filter((x) => !map.has(x));
let wordsBack = 0; for (const x of file) { const [id, sign, m, f, a] = JSON.parse(x); if (typeof R.unit(id, m, f, a, { sign }) === 'string' && R.isOutOfReach(id, m, f, a, { sign })) wordsBack++; }
console.log({ format: C.format, counts: C.counts, mapOutOfReachText: map.size, fileOutOfReach: file.size, onlyMap: onlyMap.length, onlyFile: onlyFile.length, unitReturnsAndFlagged: wordsBack, offNoText });
console.log(reasons);
const la = [...file].filter((x) => x.includes('lived.animal')); console.log('lived.animal', la.length, la.slice(0, 2));
const sv = 'tpl_depth · STRUCTURE · status';
console.log('members default', R.members(sv).length, 'with outOfReach', R.members(sv, { outOfReach: true }).length, 'first', R.members(sv).slice(0, 2));
console.log('even hidden', R.members('tpl_almanac · ENERGY · day').includes('mind.even'), R.members('tpl_almanac · ENERGY · day', { outOfReach: true }).includes('mind.even'));
console.log('unit of hidden', R.unit(sv, 'jianlu_ge.formed.none')?.slice(0, 40), R.isOutOfReach(sv, 'jianlu_ge.formed.none'), R.isOutOfReach(sv, '正官|formed|none|-'));
const lv = 'tpl_year · lived.animal'; console.log('lived.animal 乙巳 members', R.members(lv, { sign: '乙巳' }).length, R.members(lv, { sign: '乙巳', outOfReach: true }).length);
let realHidden = 0; for (const id of R.variables()) for (const g of ['-', ...R.signs(id)]) { const all = R.members(id, { sign: g, outOfReach: true }); const shown = new Set(R.members(id, { sign: g })); for (const m of all) if (!shown.has(m)) { const u = R.units(id, { sign: g })[m]; const anyIn = Object.entries(u).some(([f, al]) => Object.keys(al).some((a) => !R.isOutOfReach(id, m, f, a, { sign: g }))); if (anyIn) realHidden++; } }
console.log('members hidden that still have a reachable unit', realHidden);
