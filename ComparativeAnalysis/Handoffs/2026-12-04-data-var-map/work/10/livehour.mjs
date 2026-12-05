// node livehour.mjs <base> <out dir> <suffix> : every screen of the hour finder on a build without dev tools:
// the intro, the three questions, and the result for two answer sets (the 巳 hour and the 午 hour)
import fs from 'node:fs';
import { launch, session, sleep, GOLD } from './lib.mjs';
const [base, out, suffix] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await launch(); const texts = {};
for (const [name, picks] of [['si', [1, 0, 3]], ['wu', [2, 1, 1]]]) {
  const P = await session(b, base, { tier: 'free', birth: { ...GOLD, hour: null, hourUnknown: true } });
  const snap = async (n) => { texts[n] = (await P.text()).replace(/\s+/g, ' '); await P.shot(`${out}/hour_${n}_${suffix}.png`); };
  await P.hash('chart-resonance'); if (name === 'si') await snap('intro');
  await P.clickText(/^Begin/, 'button'); await sleep(600);
  for (let k = 0; k < 3; k++) { if (name === 'si') await snap(`question${k + 1}`); await P.page.evaluate((i) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[i].click(); }, picks[k]); await sleep(700); }
  await snap(`result_${name}`); await P.ctx.close();
}
fs.writeFileSync(`${out}/hour_${suffix}.texts.json`, JSON.stringify(texts, null, 1)); console.log(suffix, Object.keys(texts).join(', '), '|', texts.result_wu.slice(0, 120));
await b.close();
