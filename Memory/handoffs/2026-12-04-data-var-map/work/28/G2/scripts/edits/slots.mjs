// every station slot of every text variable: variable, station file, pointer key, sign, member, form, alt, words
import fs from 'node:fs'; import path from 'node:path';
const APP = process.argv[2];
const { loadMap, TEXT_TYPES } = await import(APP + '/tools/datamap/load.mjs');
const { buildTemplates } = await import(APP + '/tools/datamap/templates.mjs');
const ROOT = path.resolve(APP, '..');
const map = loadMap();
const { files } = buildTemplates(map, { root: ROOT });
const stepsOf = (key) => [...key.slice('candidates'.length).matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));
const docs = new Map(); const doc = (f) => { if (!docs.has(f)) docs.set(f, JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'))); return docs.get(f); };
const out = [];
for (const f of files) {
  if (!TEXT_TYPES.includes(f.type)) continue;
  const t = JSON.parse(f.content); const alts = (t.alternates && t.alternates.names) || [];
  for (const s of t.slots || []) {
    if (s.state !== 'pointer' || !s.at || s.at.kind !== 'station') continue;
    const steps = stepsOf(s.at.key); let at = doc(s.at.file).candidates; for (const x of steps) at = at == null ? at : at[x];
    let form = s.form ?? '-'; let alt = '-';
    for (const a of alts) { if (form === a) { form = '-'; alt = a; } else if (form.endsWith(`.${a}`)) { form = form.slice(0, -a.length - 1); alt = a; } }
    out.push({ v: f.variable, file: s.at.file.replace(/^.*by_axis\/json\//, ''), steps, slot: s.slot, sign: s.year_sign || '-', member: s.member ?? '-', form, alt, off: !!s.out_of_reach, words: at });
  }
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log(out.length, 'slots');
