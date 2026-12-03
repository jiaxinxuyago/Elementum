// Domains rewrite batch (2026-12-03), the resolver half: one chart's Energy Blueprint as text, each unit with its key, for the
// before and after files in this folder (DOM-6: the bond lines; R4-16: the season).
//   node bp_dump.mjs 1968 3 14 9 female            the Blueprint read in 2026
//   node bp_dump.mjs --find                        charts whose page reads a past bond line (for picking a case)
import { calculateBaziChart } from '../../../../../Elementum_App/src/engine/calculator.js';
import { resolvePositions } from '../../../../../Elementum_App/src/components/reading/positionsResolve.js';
import { resolveBlueprint } from '../../../../../Elementum_App/src/components/reading/depthResolve.js';
const page = (y, mo, d, h, gender) => { const chart = calculateBaziChart({ location: 'Beijing', year: +y, month: +mo, day: +d, hour: +h, gender }); return { chart, B: resolveBlueprint(chart, resolvePositions(chart, false), { hourUnknown: false, year: 2026, today: '2026-12-01' }) }; };
const short = (k) => k.replace(/^TEMPLATED tpl_depth · /, '');
const args = process.argv.slice(2);
if (args[0] === '--find') {
  for (let y = 1950; y <= 1992; y += 3) for (const [mo, d] of [[1, 20], [3, 14], [5, 9], [7, 27], [9, 6], [11, 18]]) for (const h of [3, 9, 15, 21]) {
    const { B } = page(y, mo, d, h, 'female'); const ks = B.pairs.bonds.map((b) => short(b.key));
    if (ks.filter((k) => /bond\.\w+\.(month_day|year_day|year_month)/.test(k)).length >= 2) console.log(`${y} ${mo} ${d} ${h} female · ${ks.join(' | ')}`);
  }
} else {
  const [y, mo, d, h, gender] = args; const { chart, B } = page(y, mo, d, h, gender); const P = chart.pillars;
  const say = (head, u) => { if (u) console.log(`${head}\n    ${u.text}   <${short(u.key)}>${u.draft ? ' DRAFT' : ''}`); };
  console.log(`born ${y}-${mo}-${d} ${h}:00 ${gender} · ${['year', 'month', 'day', 'hour'].map((g) => P[g].stem + P[g].branch).join(' ')} · read in 2026 at ${2026 - y} · ${B.title}`);
  say('\nSTRUCTURE', B.structure.reading); say(`STATE · ${B.structure.statusLabel}`, B.structure.status);
  say(`\nSEASON · ${B.runs.seasonCell?.name} asks ${B.runs.seasonCell?.asks}`, B.runs.season); say('BRIDGE', B.runs.bridge);
  for (const n of B.runs.needs) say(`NEED · ${n.label}`, n);
  console.log('');
  for (const b of B.pairs.bonds) say(`BOND · ${b.label}`, b);
  say('NO HARD BOND', B.pairs.noneHard);
}
