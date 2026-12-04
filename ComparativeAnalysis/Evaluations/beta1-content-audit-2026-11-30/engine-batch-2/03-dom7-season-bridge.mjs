// DOM-7 item 3 (B-002, RB-007): the AU-14 bridge fires when the season avoids a stem of the structure's character and then
// names the whole element, which the same season asks for through its other stem (辛 born in 子 avoids 癸, asks 壬; 庚 born
// in 卯 avoids 乙, asks 甲). With the switch on the bridge is not printed when a stem the season asks for has the avoided
// stem's element (the report's first option; its second, a new template naming the kind, is new text and not written).
import { reader, imp, iso } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
const { seasonOf } = await imp('engine/depth/index.js');
for (const [id, birth, hu] of [
  ['B092 first audit = B095 re-score', { year: 2000, month: 12, day: 8, hour: 23, gender: 'male' }],
  ['B104 first audit', { year: 1963, month: 3, day: 8, hour: 9, gender: 'male' }, true],
  ['control: D074 chart (the bridge stays)', { year: 1993, month: 11, day: 4, hour: 21, gender: 'female' }],
]) {
  const r = reader(birth, !!hu, { today: null }); const se = seasonOf(r.chart, { hourUnknown: !!hu });
  console.log(`\n══ ${id} · born ${iso(birth)} ${birth.hour}:00 ${birth.gender}${hu ? ' · no birth hour' : ''} · ${r.pillars}`);
  console.log(`  season ${se.monthName}${r.chart.pillars.day.stem}: asks ${se.asks.map((a) => `${a.stem}(${a.rank})`).join(' ')} · avoids ${se.avoid.map((a) => `${a.stem} ${a.god}`).join(', ') || 'none'}`);
  for (const dom7 of [false, true]) {
    const B = resolveBlueprint(r.chart, r.positions, { ...r.opts, dom7 });
    if (!dom7) console.log(`  ${B.title}\n  season reading: ${B.runs.season?.text}`);
    console.log(`  -- switch ${dom7 ? 'ON (dev site)' : 'OFF (elementum.life)'} · bridge: ${B.runs.bridge ? B.runs.bridge.text : 'none'}`);
  }
}
