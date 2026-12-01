// DM-4 code half (day-master E1): on a no-hour chart the god pick for each energy must not read the hour pillar,
// and the allies line gets its count from the engine as a slot ({Of}); the station text is unchanged.
// Charts D022 (1962-04-17, no hour, 壬寅 甲辰 乙酉 癸未) and D013 (1951-02-23, no hour, 辛卯 庚寅 甲午 乙丑).
import { reader, imp } from './_lib.mjs';
const { buildMergedModel } = await imp('components/journey/journeyData.js');
const { TG_PERSONA } = await imp('content/index.js').catch(() => ({}));
const show = (label, birth, hu) => {
  const { chart, ec, m, pillars } = reader(birth, hu);
  console.log(`\n${label} · ${pillars} · hour ${hu ? 'unknown (not read)' : 'known'}`);
  for (const e of [...ec.energies].sort((a, b) => a.el.localeCompare(b.el))) {
    console.log(`  ${e.el.padEnd(5)} ${String(e.presence).padStart(3)}% ${e.volume.padEnd(8)} lead ${e.leadGod}${TG_PERSONA?.[e.leadGod] ? ` (${TG_PERSONA[e.leadGod]})` : ''} · faces ${e.faces.map((f) => `${f.god} ${Math.round(f.weight * 100) / 100}`).join(', ') || 'none'}`);
  }
  const mm = buildMergedModel(m, chart);
  const t = chart.dayMaster.strengthTests;
  console.log(`  allies test (engine): ${t.allies.n} of ${t.allies.of}, ${t.allies.ok ? 'pass' : 'fail'}`);
  console.log(`  allies line (page):   ${mm.codex.tests.find((x) => x.key === 'Allies').text}`);
};
show('D022 1962-04-17 male', { year: 1962, month: 4, day: 17, hour: 14, gender: 'male' }, true);
show('D022 with the hour given (14h)', { year: 1962, month: 4, day: 17, hour: 14, gender: 'male' }, false);
show('D013 1951-02-23 male', { year: 1951, month: 2, day: 23, hour: 2, gender: 'male' }, true);
show('D013 with the hour given (02h)', { year: 1951, month: 2, day: 23, hour: 2, gender: 'male' }, false);
