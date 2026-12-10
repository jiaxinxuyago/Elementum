// seed.mjs <L0 capture dir> <my dir> : copy L0's finished jobs of c08 (free, seeker, and advisor once L0 has walked it)
// and the screenshots they name. A job my folder already holds is left as it is.
// L0's captures are read, never written. The tool reads a kept job back and does not walk it again.
import fs from 'node:fs'; import path from 'node:path';
const [from, to] = process.argv.slice(2);
fs.mkdirSync(path.join(to, 'jobs'), { recursive: true }); fs.mkdirSync(path.join(to, 'shots'), { recursive: true });
let shots = 0, screens = 0;
let jobs = 0;
for (const tier of ['free', 'seeker', 'advisor']) {
  const f = path.join(from, 'jobs', `c08__${tier}.json`); if (!fs.existsSync(f) || fs.existsSync(path.join(to, 'jobs', `c08__${tier}.json`))) continue; jobs++;
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  fs.copyFileSync(f, path.join(to, 'jobs', `c08__${tier}.json`));
  for (const s of Object.values(j.screens)) { screens++; if (s.shot && !fs.existsSync(path.join(to, 'shots', s.shot))) { fs.copyFileSync(path.join(from, 'shots', s.shot), path.join(to, 'shots', s.shot)); shots++; } }
}
console.log(`${to}: ${jobs} jobs, ${screens} screens, ${shots} screenshots copied from ${from}`);
