// ===================================================================
// ELEMENTUM · build-solar-terms — the minute-exact 节 table (owner F1 A, ENG8 A)
// ===================================================================
// The twelve month-opening solar terms (节) for 1900–2100, from the Sun's
// apparent ecliptic longitude: the Earth's heliocentric longitude from the
// truncated VSOP87 series (Meeus, Astronomical Algorithms, Appendix III),
// with the FK5 correction, nutation, aberration and ΔT. Each term is the
// instant the longitude crosses its mark. Writes
// src/engine/almanac/solarTerms.js.
// Owner ENG8 A (2026-12-05): the table before this one came from the low
// accuracy formula and ran up to 14 minutes before the published instants.
// It is kept, frozen, in solarTermsOlder.js until ENG8_LIVE.
//   node tools/build-solar-terms.mjs          # write the table
//   node tools/build-solar-terms.mjs --check  # the table against 60 published
//                                             # instants, and against this tool
// ===================================================================
import fs from 'fs';

const OUT = new URL('../src/engine/almanac/solarTerms.js', import.meta.url);
// index 0 = 小寒 (the 丑 month), as calculator.js SOLAR_TERMS
const NAMES = ['小寒', '立春', '惊蛰', '清明', '立夏', '芒种', '小暑', '立秋', '白露', '寒露', '立冬', '大雪'];
const LON = [285, 315, 345, 15, 45, 75, 105, 135, 165, 195, 225, 255];
const APPROX = [[1, 6], [2, 4], [3, 6], [4, 5], [5, 6], [6, 6], [7, 7], [8, 7], [9, 8], [10, 8], [11, 7], [12, 7]];
const rad = (d) => (d * Math.PI) / 180;
const norm = (d) => ((d % 360) + 360) % 360;

// The Earth's heliocentric longitude, VSOP87 as truncated in Meeus Appendix III:
// rows of [A, B, C] for A·cos(B + C·t), A in 1e-8 radians, t in Julian millennia from J2000.
const L0=[[175347046,0,0],[3341656,4.6692568,6283.07585],[34894,4.6261,12566.1517],[3497,2.7441,5753.3849],[3418,2.8289,3.5231],[3136,3.6277,77713.7715],[2676,4.4181,7860.4194],[2343,6.1352,3930.2097],[1324,0.7425,11506.7698],[1273,2.0371,529.691],[1199,1.1096,1577.3435],[990,5.233,5884.927],[902,2.045,26.298],[857,3.508,398.149],[780,1.179,5223.694],[753,2.533,5507.553],[505,4.583,18849.228],[492,4.205,775.523],[357,2.92,0.067],[317,5.849,11790.629],[284,1.899,796.298],[271,0.315,10977.079],[243,0.345,5486.778],[206,4.806,2544.314],[205,1.869,5573.143],[202,2.458,6069.777],[156,0.833,213.299],[132,3.411,2942.463],[126,1.083,20.775],[115,0.645,0.98],[103,0.636,4694.003],[102,0.976,15720.839],[102,4.267,7.114],[99,6.21,2146.17],[98,0.68,155.42],[86,5.98,161000.69],[85,1.3,6275.96],[85,3.67,71430.7],[80,1.81,17260.15],[79,3.04,12036.46],[75,1.76,5088.63],[74,3.5,3154.69],[74,4.68,801.82],[70,0.83,9437.76],[62,3.98,8827.39],[61,1.82,7084.9],[57,2.78,6286.6],[56,4.39,14143.5],[56,3.47,6279.55],[52,0.19,12139.55],[52,1.33,1748.02],[51,0.28,5856.48],[49,0.49,1194.45],[41,5.37,8429.24],[41,2.4,19651.05],[39,6.17,10447.39],[37,6.04,10213.29],[37,2.57,1059.38],[36,1.71,2352.87],[36,1.78,6812.77],[33,0.59,17789.85],[30,0.44,83996.85],[30,2.74,1349.87],[25,3.16,4690.48]];
const L1=[[628331966747,0,0],[206059,2.678235,6283.07585],[4303,2.6351,12566.1517],[425,1.59,3.523],[119,5.796,26.298],[109,2.966,1577.344],[93,2.59,18849.23],[72,1.14,529.69],[68,1.87,398.15],[67,4.41,5507.55],[59,2.89,5223.69],[56,2.17,155.42],[45,0.4,796.3],[36,0.47,775.52],[29,2.65,7.11],[21,5.34,0.98],[19,1.85,5486.78],[19,4.97,213.3],[17,2.99,6275.96],[16,0.03,2544.31],[16,1.43,2146.17],[15,1.21,10977.08],[12,2.83,1748.02],[12,3.26,5088.63],[12,5.27,1194.45],[12,2.08,4694],[11,0.77,553.57],[10,1.3,6286.6],[10,4.24,1349.87],[9,2.7,242.73],[9,5.64,951.72],[8,5.3,2352.87],[6,2.65,9437.76],[6,4.67,4690.48]];
const L2=[[52919,0,0],[8720,1.0721,6283.0758],[309,0.867,12566.152],[27,0.05,3.52],[16,5.19,26.3],[16,3.68,155.42],[10,0.76,18849.23],[9,2.06,77713.77],[7,0.83,775.52],[5,4.66,1577.34],[4,1.03,7.11],[4,3.44,5573.14],[3,5.14,796.3],[3,6.05,5507.55],[3,1.19,242.73],[3,6.12,529.69],[3,0.31,398.15],[3,2.28,553.57],[2,4.38,5223.69],[2,3.75,0.98]];
const L3=[[289,5.844,6283.076],[35,0,0],[17,5.49,12566.15],[3,5.2,155.42],[1,4.72,3.52],[1,5.3,18849.23],[1,5.97,242.73]];
const L4=[[114,3.142,0],[8,4.13,6283.08],[1,3.84,12566.15]];
const L5=[[1,3.14,0]];
const ser = (S, t) => S.reduce((a, [A, B, C]) => a + A * Math.cos(B + C * t), 0);

// ΔT in seconds (Espenak–Meeus polynomials)
function deltaT(y) {
  if (y < 1920) { const t = y - 1900; return -2.79 + 1.494119 * t - 0.0598939 * t ** 2 + 0.0061966 * t ** 3 - 0.000197 * t ** 4; }
  if (y < 1941) { const t = y - 1920; return 21.2 + 0.84493 * t - 0.0761 * t ** 2 + 0.0020936 * t ** 3; }
  if (y < 1961) { const t = y - 1950; return 29.07 + 0.407 * t - t ** 2 / 233 + t ** 3 / 2547; }
  if (y < 1986) { const t = y - 1975; return 45.45 + 1.067 * t - t ** 2 / 260 - t ** 3 / 718; }
  if (y < 2005) { const t = y - 2000; return 63.86 + 0.3345 * t - 0.060374 * t ** 2 + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5; }
  if (y < 2050) { const t = y - 2000; return 62.92 + 0.32217 * t + 0.005589 * t ** 2; }
  return -20 + 32 * ((y - 1820) / 100) ** 2 - 0.5628 * (2150 - y);
}
// apparent geocentric longitude of the Sun at a UTC instant (ms), in degrees
function sunLon(ms) {
  const d = new Date(ms); const y = d.getUTCFullYear() + (d.getUTCMonth() + 0.5) / 12;
  const jde = ms / 86400000 + 2440587.5 + deltaT(y) / 86400;
  const t = (jde - 2451545) / 365250, T = t * 10;
  const L = (ser(L0, t) + ser(L1, t) * t + ser(L2, t) * t ** 2 + ser(L3, t) * t ** 3 + ser(L4, t) * t ** 4 + ser(L5, t) * t ** 5) / 1e8;
  const lon = norm((L * 180) / Math.PI + 180) - 0.09033 / 3600; // geocentric, then FK5
  // nutation in longitude, the four main terms
  const Om = rad(125.04452 - 1934.136261 * T), Ls = rad(280.4665 + 36000.7698 * T), Lm = rad(218.3165 + 481267.8813 * T);
  const dpsi = (-17.2 * Math.sin(Om) - 1.32 * Math.sin(2 * Ls) - 0.23 * Math.sin(2 * Lm) + 0.21 * Math.sin(2 * Om)) / 3600;
  // aberration, from the Sun's distance R (AU)
  const M = rad(357.52911 + 35999.05029 * T); const e = 0.016708634 - 0.000042037 * T;
  const R = (1.000001018 * (1 - e * e)) / (1 + e * Math.cos(M + rad((1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M))));
  return norm(lon + dpsi - 20.4898 / 3600 / R);
}
export function termInstant(year, i) {
  const [m, d] = APPROX[i]; let lo = Date.UTC(year, m - 1, d - 3), hi = Date.UTC(year, m - 1, d + 3);
  const diff = (ms) => ((sunLon(ms) - LON[i] + 540) % 360) - 180; // negative before the mark
  for (let k = 0; k < 50; k++) { const mid = (lo + hi) / 2; if (diff(mid) < 0) lo = mid; else hi = mid; }
  return Math.round(hi / 60000) * 60000;
}

const FROM = 1900, TO = 2100;
function fileText() {
  const rows = [];
  for (let y = FROM; y <= TO; y++) rows.push(LON.map((_, i) => Math.round((termInstant(y, i) - Date.UTC(y, 0, 1)) / 60000).toString(36)).join(','));
  return `// GENERATED by tools/build-solar-terms.mjs — do not edit. The twelve 节 (index 0 = 小寒) for ${FROM}–${TO},
// as minutes after 1 January 00:00 UTC of the year, base 36. Truncated VSOP87 (Meeus Appendix III): within one
// minute of the 60 instants the Hong Kong Observatory publishes for 2020 and 2024 to 2027 (owner ENG8 A).
import { olderTermInstant } from './solarTermsOlder.js';
export const TERM_NAMES = ${JSON.stringify(NAMES)};
const FROM = ${FROM}; const TO = ${TO};
const ROWS = ${JSON.stringify(rows.join(';'))}.split(';').map((r) => r.split(',').map((x) => parseInt(x, 36)));
// ENG8: the older table, for wherever the older version shows (elementum.life until ENG8_LIVE, and the dev
// bar's "before" view). The app's store sets it. Delete with ENG8_LIVE, and solarTermsOlder.js with it.
let legacyTermTable = false;
export function setLegacyTermTable(on) { legacyTermTable = !!on; }
/** The UTC instant (ms) of term i (0 = 小寒 … 11 = 大雪) in a Gregorian year, or null outside ${FROM}–${TO}. */
export function termInstant(year, i) { if (year < FROM || year > TO) return null; if (legacyTermTable) return olderTermInstant(year, i); return Date.UTC(year, 0, 1) + ROWS[year - FROM][i] * 60000; }
`;
}

if (process.argv.includes('--check')) {
  // Published instants, Hong Kong Time (UTC+8), to the minute: the Hong Kong Observatory's yearly files
  // https://www.hko.gov.hk/en/gts/astronomy/data/files/24SolarTerms_YYYY.xml, read 2026-12-05. The twelve 节 are
  // the odd entries of each file, 小寒 first.
  const HKO = {
    2020: ['01-06 05:30', '02-04 17:03', '03-05 10:57', '04-04 15:38', '05-05 08:51', '06-05 12:58', '07-06 23:14', '08-07 09:06', '09-07 12:08', '10-08 03:55', '11-07 07:14', '12-07 00:09'],
    2024: ['01-06 04:49', '02-04 16:27', '03-05 10:23', '04-04 15:02', '05-05 08:10', '06-05 12:10', '07-06 22:20', '08-07 08:09', '09-07 11:11', '10-08 03:00', '11-07 06:20', '12-06 23:17'],
    2025: ['01-05 10:33', '02-03 22:10', '03-05 16:07', '04-04 20:49', '05-05 13:57', '06-05 17:57', '07-07 04:05', '08-07 13:52', '09-07 16:52', '10-08 08:41', '11-07 12:04', '12-07 05:05'],
    2026: ['01-05 16:23', '02-04 04:02', '03-05 21:59', '04-05 02:40', '05-05 19:49', '06-05 23:48', '07-07 09:57', '08-07 19:43', '09-07 22:41', '10-08 14:29', '11-07 17:52', '12-07 10:53'],
    2027: ['01-05 22:10', '02-04 09:46', '03-06 03:40', '04-05 08:17', '05-06 01:25', '06-06 05:26', '07-07 15:37', '08-08 01:27', '09-08 04:28', '10-08 20:17', '11-07 23:39', '12-07 16:38'],
  };
  let bad = 0, n = 0, exact = 0;
  for (const y of Object.keys(HKO)) HKO[y].forEach((s, i) => {
    const want = Date.parse(`${y}-${s.replace(' ', 'T')}:00+08:00`); const off = (termInstant(+y, i) - want) / 60000; n++;
    if (off === 0) exact++;
    if (Math.abs(off) > 1) { bad++; console.log(`✗ ${y} ${NAMES[i]} is ${off} min from the published instant`); }
  });
  console.log(`build-solar-terms: ${n} published instants, ${exact} on the minute, ${n - exact - bad} one minute off, ${bad} further`);
  if (fs.readFileSync(OUT, 'utf8') !== fileText()) { bad++; console.log('✗ src/engine/almanac/solarTerms.js is not what this tool writes: run it without --check'); }
  process.exit(bad ? 1 : 0);
}

fs.writeFileSync(OUT, fileText());
