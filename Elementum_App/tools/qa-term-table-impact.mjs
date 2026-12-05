// ===================================================================
// ELEMENTUM · what the rebuilt 节 table changes (owner ENG8 A, 2026-12-05)
// ===================================================================
// The older table (src/engine/almanac/solarTermsOlder.js) and the rebuilt one
// (solarTerms.js) differ by up to 14 minutes. A birth whose solar time falls
// between the two instants of one 节 takes the month pillar of the other side,
// and the year pillar too at 立春. This tool measures the gap over 1900–2100
// and lists every whole clock hour birth, in the cities below, that changes.
//   node tools/qa-term-table-impact.mjs
// ===================================================================
process.env.TZ = 'UTC';
const { calculateBaziChart, setLegacyTermTable } = await import('../src/engine/calculator.js');
const { termInstant, TERM_NAMES } = await import('../src/engine/almanac/solarTerms.js');
const { utcOffsetMinutesAt } = await import('../src/lib/birthZone.js');

// the gap, new minus older, in minutes
const gaps = [];
for (let y = 1900; y <= 2100; y++) for (let i = 0; i < 12; i++) {
  setLegacyTermTable(true); const a = termInstant(y, i); setLegacyTermTable(false); gaps.push((termInstant(y, i) - a) / 60000);
}
const abs = gaps.map(Math.abs); const mean = abs.reduce((p, q) => p + q, 0) / abs.length;
console.log(`节 instants 1900–2100: ${gaps.length}. New minus older: ${Math.min(...gaps)} to ${Math.max(...gaps)} minutes, ${mean.toFixed(1)} on average.`);

const CITIES = [['Beijing', 116.4, 'Asia/Shanghai'], ['Shanghai', 121.5, 'Asia/Shanghai'], ['Chengdu', 104.1, 'Asia/Shanghai'], ['Hong Kong', 114.2, 'Asia/Hong_Kong'],
  ['Singapore', 103.8, 'Asia/Singapore'], ['Tokyo', 139.7, 'Asia/Tokyo'], ['London', -0.1, 'Europe/London'], ['New York', -74.0, 'America/New_York'], ['Los Angeles', -118.2, 'America/Los_Angeles']];
const pil = (c) => `${c.pillars.year.stem}${c.pillars.year.branch} ${c.pillars.month.stem}${c.pillars.month.branch}`;
let births = 0, changed = 0; const rows = [];
for (const [city, lon, zone] of CITIES) {
  let n = 0;
  for (let y = 1940; y <= 2024; y++) for (let i = 0; i < 12; i++) {
    setLegacyTermTable(false); const at = termInstant(y, i);
    // every whole clock hour within a day of the 节
    const local = new Date(at + 8 * 3600000);
    for (let dd = -1; dd <= 1; dd++) for (let h = 0; h < 24; h++) {
      const d = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + dd));
      const inp = { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: h, longitude: lon, location: city, gender: 'female' };
      inp.utcOffsetMinutes = utcOffsetMinutesAt(zone, inp.year, inp.month, inp.day, h);
      setLegacyTermTable(true); const a = pil(calculateBaziChart(inp));
      setLegacyTermTable(false); const b = pil(calculateBaziChart(inp)); births++;
      if (a !== b) { changed++; n++; rows.push(`| ${city} | ${inp.year}-${String(inp.month).padStart(2, '0')}-${String(inp.day).padStart(2, '0')} ${String(h).padStart(2, '0')}:00 | ${TERM_NAMES[i]} | ${a} | ${b} |`); }
    }
  }
  console.log(`${city}: ${n} of ${85 * 12 * 72} whole hour births within a day of a 节 change`);
}
console.log(`\nAll cities: ${changed} of ${births} births within a day of a 节 change (${((100 * changed) / births).toFixed(3)}%). Over all births that is about 1 in ${Math.round((births / changed) * (365.25 / 12 / 3))}.`);
console.log('\n| City | Birth clock | 节 | Older year and month | New year and month |\n|---|---|---|---|---|');
console.log(rows.join('\n'));
