// the hour finder's result for every answer set: any chip that wraps, any animal left
import { launch, session, sleep, GOLD } from './lib.mjs';
const base = process.argv[2]; const b = await launch(); const seen = {}; let wraps = 0; let animals = 0;
const P = await session(b, base, { tier: 'free', birth: { ...GOLD, hour: null, hourUnknown: true } });
for (let a = 0; a < 4; a++) for (let c = 0; c < 4; c++) for (let d = 0; d < 4; d++) {
  await P.hash('app-profile', 250); await P.hash('chart-resonance', 350); await P.clickText(/^Begin/, 'button'); await sleep(200);
  for (const i of [a, c, d]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(200); }
  const r = await P.page.evaluate(() => { const t = (document.querySelector('.el-frame') || document.body).innerText; const chips = [...document.querySelectorAll('.el-frame span')].filter((e) => /also resonant/.test(e.textContent)); return { title: t.split('\n').filter(Boolean).slice(2, 5).join(' / '), chips: chips.map((e) => e.textContent), tall: chips.map((e) => Math.round(e.getBoundingClientRect().height)), animal: /Rat|Ox\b|Tiger|Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog\b|Pig\b/.test(t) }; });
  if (r.tall.some((h) => h > 30)) wraps++; if (r.animal) animals++;
  seen[r.title] = (seen[r.title] || 0) + 1; if (r.tall.some((h) => h > 30) || r.animal) console.log('!', a, c, d, JSON.stringify(r));
  if (a === 2 && c === 1 && d === 1) await P.shot(process.argv[3]);
}
console.log(JSON.stringify(seen, null, 1)); console.log('64 answer sets:', wraps, 'with a chip on two lines,', animals, 'with an animal');
await b.close();
