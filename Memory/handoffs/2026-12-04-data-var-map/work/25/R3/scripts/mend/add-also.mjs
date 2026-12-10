// R3 mend: add the code places the check named (nine, on five records) to source.also.
// usage: node add-also.mjs <worktree>          writes Reading/Database/datamap/variables.json
// Each entry is refused unless the file and the line are real, the name (when one is given) is on that line, and the
// words given in `must` are on that line. Nothing else of a record changes but a sentence added to its notes.
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const F = path.join(WT, 'Reading/Database/datamap/variables.json'); const SRC = path.join(WT, 'Elementum_App/src');
const raw = fs.readFileSync(F, 'utf8'); const map = JSON.parse(raw);
const ADD = [
  { id: 'code.AlmanacViews.season_month_line', after: 'components/dashboard/almanac/AlmanacViews.jsx:391', must: ['This month brings it.', 'This month holds a trace.', 'This month brings none.', ".join(' and ')"],
    entry: 'components/dashboard/almanac/AlmanacViews.jsx:483 (AlmanacMonthOld, the season card of the older month page, the page the live site draws while DP2 is off: brings, trace, none)' },
  { id: 'code.AlmanacYearB2.lock_whole_year', after: 'components/dashboard/almanac/AlmanacYearB2.jsx:140', must: ['The whole of ', ', with its turning points and its two signs, opens with Advisor.'],
    entry: 'components/dashboard/almanac/AlmanacViews.jsx:557 Lock (AlmanacYearB1, the year page before AlmanacYearB2, kept as the Fallback of the year kit: the same Advisor lock sentence)' },
  { id: 'code.RunSequence.body_mind_line', after: 'components/journey/RunSequence.jsx:246', must: ['For you, Body is <b>', '</b> and Mind is <b>'],
    entry: 'components/journey/MergedViews.jsx:444 (RunPage, p.mg-you: the two names in bold)' },
  { id: 'code.RunSequence.body_mind_line', after: 'components/journey/MergedViews.jsx:444', must: ['For you, Body is <b>', '</b> and Mind is <b>'],
    entry: 'components/reading/ReadingDayMasterCard.jsx:121 (ConditionReading, p.cr-you: the two names in bold)' },
  { id: 'code.stars.STARS', after: 'engine/depth/stars.js:66', must: ["zh: '空亡'", "en: 'the Empty Seat'"],
    entry: 'engine/depth/stars.js:104 kongwang (starsOf: the zh and en of the Empty Seat typed again where the engine builds the star of a chart)' },
  { id: 'code.stars.STARS', after: 'engine/depth/stars.js:104', must: ["zh: '空亡'", "en: 'the Empty Seat'"],
    entry: 'engine/depth/stars.js:115 kongwang (arrivingStars: the zh and en of the Empty Seat typed again where the engine builds an arriving star)' },
  { id: 'tpl_relation_row · pattern', after: 'components/journey/JourneyStage.jsx:562', must: ['</b> is your <b>'],
    entry: 'components/journey/JourneyStage.jsx:841 (the names in bold, then the condition pill, the older design)' },
  { id: 'tpl_relation_row · pattern', after: 'components/journey/JourneyStage.jsx:841', must: ['<span className="ik-is">is your</span>'],
    entry: 'components/journey/JourneyStage.jsx:856 (the names in bold, the words in span.ik-is, the grow rows of the older design)' },
  { id: 'tpl_relation_row · pattern', after: 'components/journey/JourneyStage.jsx:856', must: ['<span className="ik-is">is your</span>'],
    entry: 'components/journey/JourneyStage.jsx:864 (the names in bold, the words in span.ik-is, the release rows of the older design)' },
];
const NOTE = {
  'code.AlmanacViews.season_month_line': ' R3 mend (8 December 2026): AlmanacViews.jsx:483 added to source.also, the same line on the older month page.',
  'code.AlmanacYearB2.lock_whole_year': ' R3 mend (8 December 2026): AlmanacViews.jsx:557 added to source.also, the same sentence in AlmanacYearB1.',
  'code.RunSequence.body_mind_line': ' R3 mend (8 December 2026): MergedViews.jsx:444 and ReadingDayMasterCard.jsx:121 added to source.also, the same sentence on two more pages.',
  'code.stars.STARS': ' R3 mend (8 December 2026): engine/depth/stars.js:104 and 115 added to source.also, the Empty Seat typed again where the engine builds the star.',
  'tpl_relation_row · pattern': ' R3 mend (8 December 2026): JourneyStage.jsx:841, 856 and 864 added to source.also, the same sentence in the older design.',
};
const lineOf = (file, n) => { const p = path.join(SRC, file); if (!fs.existsSync(p)) return null; return fs.readFileSync(p, 'utf8').split('\n')[n - 1] ?? null; };
let added = 0;
for (const a of ADD) {
  const r = map.variables.find((v) => v.id === a.id); if (!r) throw new Error(`no record ${a.id}`);
  const m = /^([\w./-]+):(\d+)(?:\s+([A-Za-z_$][\w$]*))?/.exec(a.entry); const l = lineOf(m[1], +m[2]);
  if (l === null) throw new Error(`no such line: ${a.entry}`);
  if (m[3] && !new RegExp(`(^|[^\\w$])${m[3]}([^\\w$]|$)`).test(l)) throw new Error(`the name ${m[3]} is not on ${m[1]}:${m[2]}`);
  for (const w of a.must) if (!l.includes(w)) throw new Error(`the words «${w}» are not on ${m[1]}:${m[2]}`);
  const also = r.source.also; const key = `${m[1]}:${m[2]}`;
  if (also.some((x) => x.startsWith(key + ' ') || x === key)) { console.log(`already listed: ${a.id} ${key}`); continue; }
  const at = also.findIndex((x) => x.startsWith(a.after)); if (at < 0) throw new Error(`no entry ${a.after} in ${a.id}`);
  also.splice(at + 1, 0, a.entry); added++; console.log(`added: ${a.id}  ${a.entry}`);
}
for (const [id, n] of Object.entries(NOTE)) { const r = map.variables.find((v) => v.id === id); if (!r.notes.includes('R3 mend (8 December 2026)')) r.notes += n; }
fs.writeFileSync(F, JSON.stringify(map, null, 2) + '\n');
console.log(`${added} entries added`);
