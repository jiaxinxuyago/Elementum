// ===================================================================
// ELEMENTUM · the birth clock's offset from UTC (ENG4, owner 2026-12-03)
// ===================================================================
// The calculator reads a birth clock in the birthplace's own zone. This
// gives that zone's offset on the birth date itself, in minutes east of
// UTC, from the device's time zone data: summer time and a country's
// older offsets are counted (China 1986 to 1991, for one).
// It lives outside src/engine/ on purpose. The engine takes the offset as
// a number and stays free of the device's zone data (DEV_03 C4). The
// store resolves the zone from the birthplace (store/chartContext.jsx,
// resolveUtcOffsetForCalc) and node tools import this file directly.
// ===================================================================

// the zone's offset at an instant, in minutes: what its wall clock reads, taken as UTC, less the instant
function zoneOffsetAt(timeZone, instant) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const v = Object.fromEntries(f.formatToParts(new Date(instant)).map((x) => [x.type, Number(x.value)]));
  return (Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute, v.second) - instant) / 60000;
}
export function utcOffsetMinutesAt(timeZone, year, month, day, hour) {
  if (!timeZone || ![year, month, day].every(Number.isFinite)) return undefined;
  try {
    // the wall time taken as UTC, then corrected twice: the second pass settles a birth near a clock change
    const wall = Date.UTC(year, month - 1, day, 0, Math.round((Number.isFinite(hour) ? hour : 12) * 60));
    let off = zoneOffsetAt(timeZone, wall);
    off = zoneOffsetAt(timeZone, wall - off * 60000);
    return Number.isFinite(off) ? off : undefined;
  } catch { return undefined; } // a zone name this device does not know: read as UTC+8
}
