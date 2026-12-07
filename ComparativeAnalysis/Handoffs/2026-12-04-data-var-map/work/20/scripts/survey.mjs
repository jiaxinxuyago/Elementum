// B29 survey: for every text variable with station pointers, the slots with no member and the slots whose
// member, form and alternate are shared with another slot (list items), as the map's template gives them.
//   node survey.mjs <worktree>
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const W = path.resolve(process.argv[2]);
const imp = (p) => import(pathToFileURL(path.join(W, 'Elementum_App', p)).href);
const { loadMap, TEXT_TYPES } = await imp('tools/datamap/load.mjs');
const { buildTemplates } = await imp('tools/datamap/templates.mjs');
const map = loadMap(); const { files } = buildTemplates(map, { root: W });
let nul = 0, col = 0;
for (const f of files) {
  if (!TEXT_TYPES.includes(f.type)) continue;
  const t = JSON.parse(f.content); const alts = t.alternates?.names || [];
  const ss = t.slots.filter((s) => s.state === 'pointer' && s.at?.kind === 'station');
  if (!ss.length) continue;
  const key = (s) => { let fm = s.form ?? '-', a = '-'; for (const x of alts) { if (fm === x) { fm = '-'; a = x; } else if (fm.endsWith('.' + x)) { fm = fm.slice(0, -x.length - 1); a = x; } } return JSON.stringify([s.year_sign || '', s.member ?? '-', fm, a]); };
  const n = new Map(); for (const s of ss) n.set(key(s), (n.get(key(s)) || 0) + 1);
  const nm = ss.filter((s) => s.member == null); const cl = ss.filter((s) => n.get(key(s)) > 1);
  if (!nm.length && !cl.length) continue;
  nul += nm.length; col += cl.length;
  const v = map.VAR[f.variable];
  console.log(`== ${f.variable} [${f.mode}] axis ${v.axis} (${map.AX[v.axis]?.kind}) forms ${v.forms} ${v.form_axis || ''} alts ${v.alternates} | ${ss.length} pointers, ${nm.length} no member, ${cl.length} shared`);
  for (const s of [...nm.slice(0, 2), ...cl.slice(0, 2)]) console.log('   ', JSON.stringify({ slot: s.slot, member: s.member, form: s.form, ys: s.year_sign, oor: s.out_of_reach ? 1 : 0 }));
}
console.log({ no_member: nul, shared: col });
