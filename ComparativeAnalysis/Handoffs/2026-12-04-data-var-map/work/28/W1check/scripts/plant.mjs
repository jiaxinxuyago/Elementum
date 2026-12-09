// plant.mjs <scratch worktree> : one word changed in each of eight units of the content file of a SCRATCH checkout
// (never committed), so each value proof can be seen to go red. The early slice gets the same change where it holds the unit.
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const F = path.join(WT, 'Elementum_App/src/content/reading-content.json'); const E = path.join(WT, 'Elementum_App/src/content/reading-content.eager.json');
const PLANTS = [
  ['G1 pairs.js', 'ELEMENT_PAIR.carry', '-', '土_土.catalyst', 'clause', '-', 'shallow', 'shallowish'],
  ['G1 compatContent.js (early slice)', 'tpl_compat · pairs', '-', 'Metal×Metal', 'archetype', '-', 'Mirror', 'Looking Glass'],
  ['G1 UpgradeModal.jsx, WelcomeScreen.jsx, archetypeSource.js', 'STEM.archetype_name', '-', '丁', '-', '-', 'Candle', 'Taper'],
  ['G1 dailyGuidance.js (a tone unit)', 'code.dailyGuidance.RELATIONS', '-', 'action', 'tone', '-', null, null],
  ['G2 positions.js', 'POSITION.term', '-', 'bijian_day_branch', '-', '-', 'Twin', 'Double'],
  ['G2 depthResolve.js', 'tpl_depth · GOD · year_domain', '-', '七杀.Career', '-', '-', 'deadline', 'due date'],
  ['G3 almanacResolve.js', 'tpl_almanac · ENERGY · day', '-', 'action.even', '-', 'a', 'normal', 'usual'],
  ['G3 yearResolve.js', 'tpl_year · feel', '丁未', 'action.even', '-', '-', 'honest', 'fair'],
  ['G3 almanacWords.js (a J word)', 'code.AlmanacViews.also_touched', '-', 'one', 'when.day', '-', 'today', 'this day'],
];
const c = JSON.parse(fs.readFileSync(F, 'utf8')); const e = JSON.parse(fs.readFileSync(E, 'utf8'));
for (const [who, v, s, m, f, a, from, to] of PLANTS) {
  const was = c.variables[v][s][m][f][a]; const now = from == null ? was + ' (planted)' : was.replace(from, to);
  if (now === was) throw new Error(`nothing to change at ${v} > ${m} > ${f}`);
  c.variables[v][s][m][f][a] = now; if (e.variables[v]) e.variables[v][s][m][f][a] = now;
  console.log(`${who}: ${v} > ${s} > ${m} > ${f} > ${a}\n    ${JSON.stringify(was.slice(0, 90))} -> ${JSON.stringify(now.slice(0, 90))}`);
}
fs.writeFileSync(F, JSON.stringify(c)); fs.writeFileSync(E, JSON.stringify(e));
