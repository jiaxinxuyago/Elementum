// DM-1 step 1 (day-master DM-1 option A; findings DM-M01, DM-M04, DM-M06), code only:
//  - THE REMEDY is hidden when the energy to release is thin or absent
//  - THE EDGE is held back on an absent energy (the "latent" lead for a thin one needs new text: not done)
//  - the album ribbon leaves an absent energy out of its Release list
//  - a Balanced page shows no carry line with a step
// Prints, per energy, what the energy page's "What it means now" box holds, and the ribbon.
import { reader, imp } from './_lib.mjs';
const { buildElementScreen, buildMergedModel } = await imp('components/journey/journeyData.js');
const cut = (t) => (t && t.length > 130 ? `${t.slice(0, 130)}…` : t);
export const sheet = (birth, hu = false) => {
  const { chart, m, pillars } = reader(birth, hu); const g = buildMergedModel(m, chart);
  return { m, g, pillars, rows: g.order.map((el) => { const r = m.byEl[el]; const s = buildElementScreen(m, el); const friction = r.role === 'friction' || r.coreExcess; const f = s.fnReading || {};
    return { el, r, friction, turn: s.mech?.turn || null, remedy: friction ? f.remedy : null, edge: !friction ? f.edge : null, advise: f.advise || '' }; }) };
};
const show = (label, birth, hu = false) => {
  const { m, g, pillars, rows } = sheet(birth, hu);
  console.log(`\n══ ${label} · ${pillars}${hu ? ' (hour not read)' : ''} · ${m.condition} ══`);
  console.log(`  ribbon: ${g.rx}`);
  if (!g.balanced) console.log(`  ribbon lists: Release [${g.ease.map((el) => `${m.byEl[el].name} ${m.byEl[el].presence}%`).join(', ')}] · Grow [${g.seek.map((el) => `${m.byEl[el].name} ${m.byEl[el].presence}%`).join(', ')}]`);
  for (const x of rows) {
    console.log(`  ${x.r.name} ${x.r.presence}% ${x.r.volume} · ${x.r.isCore ? 'core' : x.r.role}${x.friction ? ' · release' : m.balanced ? ' · keep' : ' · grow'}`);
    console.log(`      state line: ${cut(x.turn) || '(none)'}`);
    if (x.remedy) console.log(`      THE REMEDY: release ${x.r.name} through ${x.remedy.name} · ${cut(x.remedy.rest)}`);
    else if (x.edge) console.log(`      THE EDGE: ${cut(x.edge.lead || x.edge.body)}`);
    else if (x.advise) console.log(`      THE ${x.friction ? 'REMEDY' : 'ADVICE'} (plain box): ${cut(x.advise)}`);
    else console.log(`      (no remedy, edge or advice block)`);
  }
};
if (process.argv[1].endsWith('10-dm1-below-the-rungs.mjs')) {
  show('D013 · 1951-02-23, no hour', { year: 1951, month: 2, day: 23, hour: 2, gender: 'male' }, true);
  show('D015 · 1983-06-16, no hour', { year: 1983, month: 6, day: 16, hour: 23, gender: 'male' }, true);
  show('D002 · 1990-09-17 05h', { year: 1990, month: 9, day: 17, hour: 5, gender: 'male' });
  show('D028 · 2003-04-08 08h (Balanced)', { year: 2003, month: 4, day: 8, hour: 8, gender: 'male' });
  show('control: the golden chart', { year: 1995, month: 4, day: 29, hour: 18, gender: 'male' });
}
