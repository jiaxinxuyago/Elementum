// ===================================================================
// ELEMENTUM · the chart's current flow against Your Almanac's calendar (ENG1)
// ===================================================================
// The chart carries a year, a month and a day for "now" (currentFlowYear,
// currentFlowMonth, currentFlowDay). Your Almanac reads the same three from
// almanac/index.js periodOf: the year from 立春, the month from its 节, the
// day at midnight on the reader's own clock. The calculator cannot import
// periodOf (the import would be circular), so this check holds the two
// together: every local day of 2024–2030, at four times of day, on the clocks
// of several time zones, and the same through calculateBaziChart with the
// clock set by hand. The engine's default is checked; the older reckoning that
// elementum.life keeps until ENG1_LIVE (setLegacyCurrentFlow) gets one reading.
//
//   node tools/qa-flow-calendar.mjs          # check (exit 1 on any difference)
//   node tools/qa-flow-calendar.mjs --show   # also print the pillars around the turn of 2027
//
// The time zone of a run comes from TZ, so each zone runs in its own process.
// ===================================================================
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ZONES = ['UTC', 'Asia/Shanghai', 'Asia/Kolkata', 'Europe/London', 'America/New_York', 'America/Los_Angeles', 'Australia/Sydney', 'Pacific/Auckland'];
const SELF = fileURLToPath(import.meta.url);
const zoneArg = process.argv.indexOf('--zone');

if (zoneArg < 0) {
  // parent: one child per zone
  let failed = 0; let ran = 0;
  for (const zone of ZONES) {
    try {
      const out = execFileSync(process.execPath, [SELF, '--zone', zone, ...process.argv.slice(2)], { env: { ...process.env, TZ: zone }, encoding: 'utf8' });
      process.stdout.write(out); if (!/not applied/.test(out)) ran++;
    } catch (e) { failed++; ran++; process.stdout.write(String(e.stdout || '')); process.stderr.write(String(e.stderr || '')); }
  }
  if (!ran) { console.error('No zone could be checked on this machine.'); process.exit(1); }
  if (failed) { console.error(`\nFLOW CALENDAR: the chart's current flow differs from periodOf in ${failed} zone${failed === 1 ? '' : 's'}.`); process.exit(1); }
  console.log(`\nFlow calendar clean: the chart's current flow agrees with periodOf in ${ran} zone${ran === 1 ? '' : 's'}.`);
  process.exit(0);
}

// ── child: one zone ────────────────────────────────────────────────
const zone = process.argv[zoneArg + 1];
// the local clock must really be this zone's (a January and a July instant read the same both ways)
const wall = (ms, timeZone) => new Intl.DateTimeFormat('en-GB', { timeZone, dateStyle: 'short', timeStyle: 'short' }).format(ms);
if ([Date.UTC(2026, 0, 15, 12), Date.UTC(2026, 6, 15, 12)].some((ms) => wall(ms, zone) !== wall(ms, undefined))) { console.log(`${zone}: not applied on this machine, skipped`); process.exit(0); }

const RealDate = Date; let clock = null;
// calculateBaziChart reads the clock with new Date(); set it by hand
globalThis.Date = class extends RealDate {
  constructor(...a) { if (a.length === 0 && clock != null) super(clock); else super(...a); }
  static now() { return clock != null ? clock : RealDate.now(); }
};
const { calculateBaziChart, currentFlowAt, setLegacyCurrentFlow } = await import('../src/engine/calculator.js');
const { periodOf } = await import('../src/engine/almanac/index.js');

const pad = (n) => String(n).padStart(2, '0');
const stamp = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
const yearLine = (p, n) => `${n} ${p.stem}${p.branch} ${p.start} to ${p.end}`;
const monthLine = (p) => `${p.stem}${p.branch} ${p.start} to ${p.end}`;
const diffs = []; let checked = 0;

// 1 · the helper against periodOf, every local day
for (let d = new RealDate(2024, 0, 1, 12); d.getFullYear() < 2031; d.setDate(d.getDate() + 1)) {
  for (const [h, mi] of [[0, 0], [0, 30], [12, 0], [23, 59]]) {
    const t = new RealDate(d.getFullYear(), d.getMonth(), d.getDate(), h, mi); checked++;
    const f = currentFlowAt(t); const py = periodOf('year', t); const pm = periodOf('month', t); const pd = periodOf('day', t);
    const a = [yearLine(f.year, f.year.year), monthLine(f.month), `${f.day.stem}${f.day.branch}`]; const b = [yearLine(py, py.baziYear), monthLine(pm), `${pd.stem}${pd.branch}`];
    if (a[0] !== b[0]) diffs.push(`${stamp(t)} year: chart ${a[0]} · periodOf ${b[0]}`);
    if (a[1] !== b[1]) diffs.push(`${stamp(t)} month: chart ${a[1]} · periodOf ${b[1]}`);
    if (a[2] !== b[2]) diffs.push(`${stamp(t)} day: chart ${a[2]} · periodOf ${b[2]}`);
  }
}

// 2 · the same through the chart, with the clock set by hand
const BIRTH = { year: 1990, month: 6, day: 15, hour: 10, gender: 'female', longitude: 120, location: 'Beijing' };
const through = (t) => { clock = t.getTime(); const c = calculateBaziChart(BIRTH); clock = null; return c; };
const SHOWN = [[2027, 1, 1], [2027, 1, 4], [2027, 1, 5], [2027, 1, 6], [2027, 1, 15], [2027, 2, 3], [2027, 2, 4], [2027, 2, 5], [2027, 6, 21], [2027, 7, 15], [2027, 12, 7], [2027, 12, 31]];
const rows = [];
for (const [y, m, dd] of SHOWN) for (const [h, mi] of [[0, 30], [12, 0], [23, 30]]) {
  const t = new RealDate(y, m - 1, dd, h, mi); const c = through(t); checked++;
  const py = periodOf('year', t); const pm = periodOf('month', t); const pd = periodOf('day', t);
  const cy = c.currentFlowYear; const cm = c.currentFlowMonth; const cd = c.currentFlowDay;
  if (`${cd.stem}${cd.branch}` !== `${pd.stem}${pd.branch}`) diffs.push(`${stamp(t)} chart day ${cd.stem}${cd.branch} · periodOf ${pd.stem}${pd.branch}`);
  if (`${cy.year} ${cy.stem}${cy.branch}` !== `${py.baziYear} ${py.stem}${py.branch}`) diffs.push(`${stamp(t)} chart year ${cy.year} ${cy.stem}${cy.branch} · periodOf ${py.baziYear} ${py.stem}${py.branch}`);
  if (`${cm.stem}${cm.branch}` !== `${pm.stem}${pm.branch}`) diffs.push(`${stamp(t)} chart month ${cm.stem}${cm.branch} · periodOf ${pm.stem}${pm.branch}`);
  if (h === 12) rows.push(`  ${y}-${pad(m)}-${pad(dd)}  year ${cy.year} ${cy.stem}${cy.branch} (${cy.start} to ${cy.end})  month ${cm.stem}${cm.branch} (${cm.start} to ${cm.end})  day ${cd.stem}${cd.branch}`);
}

// 3 · the older version (elementum.life until ENG1_LIVE) still reads as it did: the Western year on 15 January
setLegacyCurrentFlow(true);
{ const c = through(new RealDate(2027, 0, 15, 12)); const got = `${c.currentFlowYear.year} ${c.currentFlowYear.stem}${c.currentFlowYear.branch} ${c.currentFlowMonth.stem}${c.currentFlowMonth.branch}`; checked++;
  if (got !== '2027 丁未 辛丑') diffs.push(`older version, 2027-01-15: ${got}, was 2027 丁未 辛丑`); }
setLegacyCurrentFlow(false);

console.log(`${zone}: ${checked} readings, ${diffs.length} difference${diffs.length === 1 ? '' : 's'}`);
if (process.argv.includes('--show')) for (const r of rows) console.log(r);
if (diffs.length) { for (const s of diffs.slice(0, 20)) console.log('  ' + s); if (diffs.length > 20) console.log(`  … and ${diffs.length - 20} more`); process.exit(1); }
