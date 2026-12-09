// month-reader.mjs : in every live walk kept on this machine (L0's, G1's, G2's, G3's, read only), the first screen of
// the Almanac month page as Seeker and as Advisor: is the paged reader on ("1 of 6 · 1 min") or not yet?
// The reader turns on in a requestAnimationFrame after the page mounts (components/journey/V5Reader.jsx:31 and :85,
// live build). A walk that reads the screen before that frame ran keeps it with the reader off.
import fs from 'node:fs'; import path from 'node:path';
const S = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad';
const WHAT = { 'L0b/proof/main_live': 'main', 'L0b/proof/l0_live': 'main (L0, the same bytes)', 'G1/proof/A_live': 'main (L0 jobs)', 'G1/proof/C_live': 'main (L0 jobs)', 'G1/proof/B_live': 'G1', 'G2/proof/A_live': 'main', 'G2/proof/C_live': 'main', 'G2/proof/B_live': 'G2', 'G3/cap/A_live': 'main', 'G3/cap/B1_live': 'G3', 'G3/cap/B_live': 'G3' };
const tally = {};
for (const g of ['L0b/proof', 'G1/proof', 'G2/proof', 'G3/cap']) {
  const d = path.join(S, g); if (!fs.existsSync(d)) continue;
  for (const n of fs.readdirSync(d).sort()) {
    const j = path.join(d, n, 'jobs'); if (!fs.existsSync(j) || /dev/.test(n)) continue; const name = `${g}/${n}`;
    for (const f of fs.readdirSync(j).sort()) {
      if (!/seeker|advisor/.test(f)) continue; let J; try { J = JSON.parse(fs.readFileSync(path.join(j, f), 'utf8')); } catch { continue; }
      const k = Object.keys(J.screens).find((x) => x.split('|')[2] === 'app-month' && x.endsWith('|app-month|')); if (!k) continue;
      const t = J.screens[k].text || ''; const on = /\d+ of \d+ · \d+ min/.test(t); const tier = /seeker/.test(f) ? 'seeker' : 'advisor';
      const key = `${name} (${WHAT[name] || '?'}) ${tier}`; (tally[key] ||= { on: 0, off: [] }); if (on) tally[key].on++; else tally[key].off.push(`${f.replace('.json', '')} at ${fs.statSync(path.join(j, f)).mtime.toISOString().slice(11, 19)}`);
    }
  }
}
for (const [k, v] of Object.entries(tally)) console.log(`${k}: reader on in ${v.on} jobs, not yet on in ${v.off.length}${v.off.length ? ` (${v.off.join(', ')})` : ''}`);
