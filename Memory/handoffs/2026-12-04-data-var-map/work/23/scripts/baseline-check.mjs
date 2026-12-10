// The state of a capture of tools/qa-words-same.mjs: jobs done, screens, and the screens caught while a lazy screen
// was still loading (the Suspense fallback "A MOMENT…" on screen), the fault of the baseline's first pass.
//   node baseline-check.mjs <capture dir | screens.json(.gz)> [...]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const MID = /A MOMENT\s*(…|\.\.\.)/i;
for (const src of process.argv.slice(2)) {
  let screens = {}; let jobs = null; let notes = [];
  if (fs.statSync(src).isDirectory()) {
    const J = path.join(src, 'jobs');
    const files = fs.existsSync(J) ? fs.readdirSync(J).filter((f) => f.endsWith('.json')) : [];
    if (files.length) { jobs = files.length; for (const f of files) { const j = JSON.parse(fs.readFileSync(path.join(J, f), 'utf8')); Object.assign(screens, j.screens); notes.push(...(j.log || [])); } }
    else { const f = path.join(src, 'screens.json'); screens = JSON.parse(fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : zlib.gunzipSync(fs.readFileSync(f + '.gz')).toString('utf8')); }
  } else screens = JSON.parse(src.endsWith('.gz') ? zlib.gunzipSync(fs.readFileSync(src)).toString('utf8') : fs.readFileSync(src, 'utf8'));
  const keys = Object.keys(screens);
  const mid = keys.filter((k) => MID.test(screens[k].text || ''));
  const cut = new Set(mid.map((k) => k.split('|').slice(0, 2).join(' ')));
  const withText = keys.filter((k) => screens[k].text != null).length;
  const empty = keys.filter((k) => screens[k].text != null && !screens[k].text.trim()).length;
  const shots = keys.filter((k) => screens[k].shot).length;
  const cap = notes.filter((l) => /taps not tried/.test(l)).length; const replay = notes.filter((l) => /could not replay/.test(l)).length; const stopped = notes.filter((l) => /stopped:|page errors/.test(l)).length;
  console.log(`${src}\n  ${jobs == null ? '' : `${jobs} jobs, `}${keys.length} screens (${withText} with their own words, ${keys.length - withText} met again), ${shots} with a screenshot, ${empty} with no words`);
  console.log(`  caught mid-load ("A MOMENT…" on screen): ${mid.length} screens in ${cut.size} cases and tiers`);
  if (jobs != null) console.log(`  notes: ${cap} route walks stopped at the cap, ${replay} paths of taps not met again, ${stopped} stopped or page errors`);
  for (const k of mid.slice(0, 5)) console.log(`    ${k}`);
}
