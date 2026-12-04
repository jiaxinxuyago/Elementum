// ===================================================================
// ELEMENTUM · the birth instant test (ENG3, ENG4, ENG6; dev tooling, not shipped)
// ===================================================================
// The engine reads one instant of true solar time and takes the day and
// hour pillars from it (engine/calculator.js birthInstantOf, DEV_01 §2.9).
// Three proofs, each against a derivation that shares no code with it:
//   1. Fixed births worked by hand: midnight in Beijing, Ürümqi on Beijing
//      time, Tokyo at 23:00, New York in summer time, Shanghai in its 1988
//      summer time.
//   2. A sweep: 1900 to 2026, every clock hour, 12 longitudes, 6 offsets.
//      The day comes from a Julian day number and the hour from minutes,
//      with no Date object, anchored on the owner-verified golden day
//      (1995-04-29 = 庚寅).
//   3. The device: the same sweep under five device time zones must give
//      one answer (ENG3). The script runs itself once per zone.
//   4. The zone offsets the app passes in (lib/birthZone.js) for known dates.
//
//   node tools/qa-birth-instant.mjs        exit 0 clean · 1 a difference
// In `npm run check`.
// ===================================================================
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { calculateBaziChart } from '../src/engine/calculator.js';
import { utcOffsetMinutesAt } from '../src/lib/birthZone.js';

const STEMS = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const BRANCHES = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const jdn = (y, m, d) => { const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3; return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045; };
const ANCHOR = { jdn: jdn(1995, 4, 29), idx: 26 }; // 庚寅, the owner-verified golden day
const mod = (n, k) => ((n % k) + k) % k;

// the independent derivation: minutes and a Julian day number
function expected(y, m, d, hour, lon, off) {
  const total = hour * 60 + lon * 4 - off;
  const shift = Math.floor(total / 1440);
  const solar = total - shift * 1440;              // minutes into the solar day
  const day = jdn(y, m, d) + shift + (solar >= 23 * 60 ? 1 : 0);
  const i = mod(ANCHOR.idx + day - ANCHOR.jdn, 60);
  const hb = Math.floor((solar / 60 + 1) / 2) % 12;
  const ds = i % 10;
  return { day: STEMS[ds] + BRANCHES[i % 12], hour: STEMS[(ds * 2 + hb) % 10] + BRANCHES[hb] };
}
const engine = (y, m, d, hour, lon, off) => {
  const p = calculateBaziChart({ year: y, month: m, day: d, hour, gender: 'male', longitude: lon, utcOffsetMinutes: off }).pillars;
  return { day: p.day.stem + p.day.branch, hour: p.hour.stem + p.hour.branch };
};

function sweep() {
  const lons = [-157.9, -118.2, -74, -43.2, 0, 13.4, 55.3, 87.6, 104.1, 116.4074, 121.5, 139.7];
  const offs = [-600, -300, 0, 330, 480, 540];
  let n = 0, bad = 0; const first = []; const h = createHash('sha1');
  for (let y = 1900; y <= 2026; y += 3) for (const [m, d] of [[1, 1], [2, 28], [4, 30], [7, 15], [12, 31]]) for (let hour = 0; hour < 24; hour++) for (const lon of lons) for (const off of offs) {
    const e = expected(y, m, d, hour, lon, off), g = engine(y, m, d, hour, lon, off); n++;
    h.update(g.day + g.hour);
    if (e.day !== g.day || e.hour !== g.hour) { bad++; if (first.length < 5) first.push(`${y}-${m}-${d} ${hour}:00 lon ${lon} offset ${off}: engine ${g.day} ${g.hour}, expected ${e.day} ${e.hour}`); }
  }
  return { n, bad, first, hash: h.digest('hex') };
}

// the child run: one line, the sweep's digest under this process's TZ
if (process.argv[2] === '--digest') { const s = sweep(); console.log(`${s.hash} ${s.bad}`); process.exit(0); }

let fail = 0;
const say = (ok, line) => { console.log(`${ok ? '✓' : '✗'} ${line}`); if (!ok) fail++; };

// 1 · births worked by hand
const HAND = [
  ['Beijing 1995-04-29 23:00 (solar 22:46, the same day)',        [1995, 4, 29, 23, 116.4074, 480], '庚寅', '丁亥'],
  ['Beijing 1995-04-30 00:00 (solar 23:46 on the 29th, 晚子时)',    [1995, 4, 30, 0, 116.4074, 480],  '辛卯', '戊子'],
  ['Beijing 1995-04-30 01:00 (solar 00:46)',                      [1995, 4, 30, 1, 116.4074, 480],  '辛卯', '戊子'],
  ['Ürümqi 1995-04-30 00:00 Beijing time (solar 21:50 on the 29th)', [1995, 4, 30, 0, 87.6, 480],   '庚寅', '丁亥'],
  ['Tokyo 1995-04-29 23:00 (solar 23:19, 晚子时)',                  [1995, 4, 29, 23, 139.7, 540],   '辛卯', '戊子'],
  ['New York 1990-07-15 12:00 summer time (solar 11:04)',         [1990, 7, 15, 12, -74, -240],     '辛巳', '甲午'],
  ['Shanghai 1988-07-01 00:30 summer time (solar 23:36 on 30 June)', [1988, 7, 1, 0.5, 121.5, 540], '丁巳', '庚子'],
  ['The golden chart, 120°E, 1995-04-29 18:00',                   [1995, 4, 29, 18, 120, 480],      '庚寅', '乙酉'],
];
for (const [name, args, day, hour] of HAND) { const g = engine(...args); say(g.day === day && g.hour === hour, `${name}: ${g.day} ${g.hour}${g.day === day && g.hour === hour ? '' : ` (expected ${day} ${hour})`}`); }

// 2 · the sweep against the independent derivation
const s = sweep();
say(s.bad === 0, `sweep: ${s.n} births, ${s.bad} differ from the independent derivation`);
s.first.forEach((l) => console.log('    ' + l));

// 3 · one answer on every device
const self = fileURLToPath(import.meta.url);
const zones = ['UTC', 'America/New_York', 'Europe/London', 'Asia/Singapore', 'Asia/Shanghai', 'Australia/Sydney'];
const digests = zones.map((tz) => execFileSync(process.execPath, [self, '--digest'], { env: { ...process.env, TZ: tz }, encoding: 'utf8' }).trim());
say(new Set(digests).size === 1, `device time zones: ${zones.length} zones, ${new Set(digests).size} answer${new Set(digests).size === 1 ? '' : 's'}`);
if (new Set(digests).size !== 1) zones.forEach((z, i) => console.log(`    ${z}: ${digests[i]}`));

// 4 · the offsets the app passes in
const ZONES = [
  ['Asia/Shanghai 1995-04-30 (no summer time)', 'Asia/Shanghai', 1995, 4, 30, 0, 480],
  ['Asia/Shanghai 1988-07-01 (summer time)', 'Asia/Shanghai', 1988, 7, 1, 12, 540],
  ['America/New_York 1990-07-15 (summer time)', 'America/New_York', 1990, 7, 15, 12, -240],
  ['America/New_York 1990-01-15', 'America/New_York', 1990, 1, 15, 12, -300],
  ['Asia/Kolkata 2000-06-01', 'Asia/Kolkata', 2000, 6, 1, 12, 330],
  ['Europe/London 1975-07-01 (summer time)', 'Europe/London', 1975, 7, 1, 12, 60],
];
for (const [name, tz, y, m, d, h, want] of ZONES) { const got = utcOffsetMinutesAt(tz, y, m, d, h); say(got === want, `${name}: ${got} min${got === want ? '' : ` (expected ${want})`}`); }
say(utcOffsetMinutesAt('Not/AZone', 2000, 1, 1, 12) === undefined && utcOffsetMinutesAt(null, 2000, 1, 1, 12) === undefined, 'an unknown or missing zone gives no offset (the engine then reads UTC+8)');

console.log(fail ? `\n${fail} FAILED` : '\n✓ the birth instant: one solar time, the same on every device');
process.exit(fail ? 1 : 0);
