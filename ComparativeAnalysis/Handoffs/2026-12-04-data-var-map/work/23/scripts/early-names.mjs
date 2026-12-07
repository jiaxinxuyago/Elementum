// The early slice holds exactly the names the first screens show today: WelcomeScreen's WELCOME_PLATES and
// UpgradeModal's ARCHETYPE_NAMES (which DayMasterChangeNote reads), read from the source, against
// reading-content.eager.json read through readingContentEager.js. Run from Elementum_App.
import fs from 'node:fs';
const W = fs.readFileSync('src/components/onboarding/WelcomeScreen.jsx', 'utf8');
const U = fs.readFileSync('src/components/dashboard/UpgradeModal.jsx', 'utf8');
const PIN = { jia: '甲', yi: '乙', bing: '丙', ding: '丁', wu: '戊', ji: '己', geng: '庚', xin: '辛', ren: '壬', gui: '癸' };
const plates = [...W.match(/const WELCOME_PLATES = \[(.*)\];/)[1].matchAll(/\['(\w+)', '\w+', '([^']+)'\]/g)].map((m) => [PIN[m[1]], m[2]]);
const names = [...U.match(/export const ARCHETYPE_NAMES = \{([\s\S]*?)\};/)[1].matchAll(/'(.)': '([^']+)'/g)].map((m) => [m[1], m[2]]);
const { readingContentEager, unit } = await import(process.cwd() + '/src/content/readingContentEager.js');
const { unit: whole } = await import(process.cwd() + '/src/content/readingContentLoader.js');
const members = readingContentEager.members('STEM.archetype_name');
console.log('early slice variables:', readingContentEager.variables().join(', '), '| members:', members.join(' '));
let bad = 0;
for (const [label, list] of [['WelcomeScreen WELCOME_PLATES', plates], ['UpgradeModal ARCHETYPE_NAMES (DayMasterChangeNote reads it)', names]]) {
  const set = new Set(list.map(([s]) => s));
  const miss = members.filter((m) => !set.has(m)); const extra = [...set].filter((s) => !members.includes(s));
  const diff = list.filter(([s, n]) => unit('STEM.archetype_name', s) !== n);
  console.log(`${label}: ${list.length} names, ${list.length - diff.length} equal the early slice, ${diff.length} differ, ${miss.length} stems only in the slice, ${extra.length} only in the screen`);
  for (const [s, n] of diff) console.log(`   ${s}: screen ${JSON.stringify(n)} slice ${JSON.stringify(unit('STEM.archetype_name', s))}`);
  bad += diff.length + miss.length + extra.length;
}
const wholeDiff = members.filter((m) => unit('STEM.archetype_name', m) !== whole('STEM.archetype_name', m));
console.log(`early slice against the whole file: ${members.length - wholeDiff.length} of ${members.length} equal`);
for (const [s, n] of names) console.log(`   ${s} ${n}`);
console.log(bad + wholeDiff.length ? `✗ ${bad + wholeDiff.length} differences` : '✓ the early slice holds exactly the ten names the first screens show');
process.exit(bad + wholeDiff.length ? 1 : 0);
