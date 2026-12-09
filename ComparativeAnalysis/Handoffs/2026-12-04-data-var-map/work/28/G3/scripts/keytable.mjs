// G3: the map's own address of every station unit of the TEMPLATED unit files (tpl_almanac, tpl_depth, tpl_chapters,
// tpl_year, tpl_stars): station key -> [variable, sign, member, form, alternate], from the map's slots (buildTemplates).
//   node keytable.mjs <worktree> <out.json>
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const W = path.resolve(process.argv[2]);
const APP = path.join(W, 'Elementum_App');
const imp = (p) => import(pathToFileURL(path.join(APP, p)).href);
const { loadMap } = await imp('tools/datamap/load.mjs');
const { buildTemplates } = await imp('tools/datamap/templates.mjs');
const map = loadMap();
const { files } = buildTemplates(map, { root: W });
const steps = (key) => [...key.slice('candidates'.length).matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));
const out = {};
for (const f of files) {
  const t = JSON.parse(f.content); const alts = t.alternates?.names || [];
  for (const s of t.slots) {
    if (s.state !== 'pointer' || s.at?.kind !== 'station') continue;
    let form = s.form ?? '-', alt = '-';
    for (const a of alts) { if (form === a) { form = '-'; alt = a; } else if (form.endsWith('.' + a)) { form = form.slice(0, -a.length - 1); alt = a; } }
    const file = s.at.file.replace('Reading/Database/templates/by_axis/json/', '');
    (out[file] ||= []).push({ key: s.at.key, steps: steps(s.at.key), variable: f.variable, sign: s.year_sign || '-', member: s.member ?? '-', form, alt, oor: !!s.out_of_reach });
  }
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
for (const [k, v] of Object.entries(out)) if (/TEMPLATED|00_NAMED/.test(k)) console.log(k, v.length);
