// ===================================================================
// ELEMENTUM · what the birth instant changes (ENG3, ENG4, ENG6; dev tooling, not shipped)
// ===================================================================
// Before the owner releases ENG6_LIVE: how many charts change, where and
// why. For each city a seeded sample of births (1940 to 2024, whole clock
// hours, as the app's wheels give them) is read three ways:
//   older     the engine as elementum.life runs it (on a UTC device)
//   ENG6      one solar instant, the clock still taken as UTC+8
//   ENG6+ENG4 one solar instant, the clock read in the city's own zone
// ENG3 (the device's zone) is not in these counts: it depends on the
// reader's device, not on the birth. tools/qa-birth-instant.mjs proves the
// new reading is the same on every device.
//   node tools/qa-birth-instant-impact.mjs [--n 4000] [--md <file>]
// Reports only. Exit 0.
// ===================================================================
import fs from 'node:fs';
import { calculateBaziChart, setLegacyBirthInstant } from '../src/engine/calculator.js';
import { utcOffsetMinutesAt } from '../src/lib/birthZone.js';

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const N = Number(arg('--n', 4000)), MD = arg('--md', null);
if (process.env.TZ !== 'UTC' && new Date(2000, 0, 1).getTimezoneOffset() !== 0) console.warn('note: the "older" column depends on this device\'s zone (ENG3). Run with TZ=UTC for the reference figures.');

const CITIES = [
  ['Beijing', 116.4074, 'Asia/Shanghai'], ['Shanghai', 121.4737, 'Asia/Shanghai'], ['Guangzhou', 113.2644, 'Asia/Shanghai'],
  ['Chengdu', 104.0665, 'Asia/Shanghai'], ['Ürümqi', 87.6168, 'Asia/Shanghai'], ['Hong Kong', 114.1694, 'Asia/Hong_Kong'],
  ['Taipei', 121.5654, 'Asia/Taipei'], ['Singapore', 103.8198, 'Asia/Singapore'], ['Kuala Lumpur', 101.6869, 'Asia/Kuala_Lumpur'],
  ['Tokyo', 139.6917, 'Asia/Tokyo'], ['Seoul', 126.978, 'Asia/Seoul'], ['Sydney', 151.2093, 'Australia/Sydney'],
  ['London', -0.1276, 'Europe/London'], ['Paris', 2.3522, 'Europe/Paris'], ['New York', -74.006, 'America/New_York'],
  ['Toronto', -79.3832, 'America/Toronto'], ['Los Angeles', -118.2437, 'America/Los_Angeles'], ['Vancouver', -123.1207, 'America/Vancouver'],
];
let seed = 20261204; const rand = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pil = (c, k) => c.pillars[k].stem + c.pillars[k].branch;
const read = (b, lon, off, legacy) => { setLegacyBirthInstant(legacy); const c = calculateBaziChart({ ...b, gender: 'male', longitude: lon, utcOffsetMinutes: off }); setLegacyBirthInstant(false); return c; };

const rows = [], examples = [];
for (const [name, lon, zone] of CITIES) {
  const r = { name, lon, n: 0, e6Day: 0, e6Hour: 0, allDay: 0, allHour: 0, allMonth: 0, allYear: 0, allAny: 0 };
  for (let i = 0; i < N; i++) {
    const y = 1940 + Math.floor(rand() * 85), dt = new Date(Date.UTC(y, 0, 1 + Math.floor(rand() * 365)));
    const b = { year: y, month: dt.getUTCMonth() + 1, day: dt.getUTCDate(), hour: Math.floor(rand() * 24) };
    const off = utcOffsetMinutesAt(zone, b.year, b.month, b.day, b.hour);
    const old = read(b, lon, 480, true), e6 = read(b, lon, 480, false), all = read(b, lon, off, false);
    r.n++;
    if (pil(old, 'day') !== pil(e6, 'day')) r.e6Day++;
    if (pil(old, 'hour') !== pil(e6, 'hour')) r.e6Hour++;
    const dDay = pil(old, 'day') !== pil(all, 'day'), dHour = pil(old, 'hour') !== pil(all, 'hour'), dMonth = pil(old, 'month') !== pil(all, 'month'), dYear = pil(old, 'year') !== pil(all, 'year');
    if (dDay) r.allDay++; if (dHour) r.allHour++; if (dMonth) r.allMonth++; if (dYear) r.allYear++;
    if (dDay || dHour || dMonth || dYear) r.allAny++;
    if (dDay && examples.filter((e) => e.name === name).length < 2) examples.push({ name, when: `${b.year}-${String(b.month).padStart(2, '0')}-${String(b.day).padStart(2, '0')} ${String(b.hour).padStart(2, '0')}:00`, off, old: `${pil(old, 'day')} ${pil(old, 'hour')}`, now: `${pil(all, 'day')} ${pil(all, 'hour')}` });
  }
  rows.push(r);
}
const pct = (a, n) => `${(100 * a / n).toFixed(1)}%`;
const out = [];
out.push('# What the birth instant changes (ENG3, ENG4, ENG6)', '');
out.push(`Made by \`Elementum_App/tools/qa-birth-instant-impact.mjs --n ${N}\` on a UTC device. ${N} seeded births a city, 1940 to 2024, whole clock hours. "Older" is the engine as elementum.life runs it today. Nothing here is live: the new reading is behind \`ENG6_LIVE\` (false) and shows on the dev link's new version only.`, '');
out.push('## How many charts change, by city', '');
out.push('| City | Longitude | Day pillar, ENG6 alone | Hour pillar, ENG6 alone | Day pillar, with ENG4 | Hour pillar, with ENG4 | Month pillar | Year pillar | Any pillar |', '|---|---|---|---|---|---|---|---|---|');
for (const r of rows) out.push(`| ${r.name} | ${r.lon.toFixed(1)}° | ${pct(r.e6Day, r.n)} | ${pct(r.e6Hour, r.n)} | ${pct(r.allDay, r.n)} | ${pct(r.allHour, r.n)} | ${pct(r.allMonth, r.n)} | ${pct(r.allYear, r.n)} | ${pct(r.allAny, r.n)} |`);
out.push('', 'The day pillar is the Day Master and its seat, so a change there changes the archetype or the whole reading. "ENG6 alone" keeps every clock on UTC+8, as today, and only carries the date across midnight. "With ENG4" also reads the clock in the city\'s own zone, summer time included.', '');
out.push('## Two births a city whose Day Master changes', '', '| City | Birth clock | Zone offset used | Older day and hour | New day and hour |', '|---|---|---|---|---|');
for (const e of examples) out.push(`| ${e.name} | ${e.when} | ${e.off >= 0 ? '+' : ''}${(e.off / 60).toFixed(e.off % 60 ? 2 : 0)} h | ${e.old} | ${e.now} |`);
const text = out.join('\n') + '\n';
if (MD) { fs.writeFileSync(MD, text); console.log(`written: ${MD}`); }
console.log(text);
