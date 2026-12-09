// the status line of the share sheet after a "Share to …" tap, in every kept job of main's walks: both lines occur on main
import fs from 'node:fs'; import path from 'node:path';
for (const dir of process.argv.slice(2)) {
  const jd = path.join(dir, 'jobs'); if (!fs.existsSync(jd)) continue;
  for (const f of fs.readdirSync(jd).filter((x) => x.endsWith('.json'))) {
    const R = JSON.parse(fs.readFileSync(path.join(jd, f), 'utf8')).screens; const n = { rendering: 0, saved: 0, other: 0 }; const wheel = {};
    for (const [k, r0] of Object.entries(R)) { const r = r0.same_as ? R[r0.same_as] : r0; if (!r || typeof r.text !== 'string') continue;
      if (/button:Share to [A-Za-z]+#\d+$/.test(k)) { if (/Rendering your card/.test(r.text)) n.rendering++; else if (/Image saved/.test(r.text)) n.saved++; else n.other++; }
      if (/^[^|]+\|[^|]+\|compat-friends\|/.test(k)) { const m = /YEAR\n(\d{4})\n/.exec(r.text); if (m) wheel[m[1]] = (wheel[m[1]] || 0) + 1; } }
    console.log(`${dir.split('scratchpad/')[1] || dir} ${f}: after "Share to": Rendering your card… ${n.rendering}, Image saved ${n.saved}, other ${n.other}. Friend's year wheel, the year on top: ${JSON.stringify(wheel)}`);
  }
}
