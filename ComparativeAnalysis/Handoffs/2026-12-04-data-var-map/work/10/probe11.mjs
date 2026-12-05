// node probe11.mjs <dev base> : the hour finder's result for all 64 answer sets. For each: the title, whether it asks for lining
// figures, and whether the figures really change (the title's width against the same words with the face's own figures).
// One picture of each hour's title goes into shots/F7_after_titles.png, and the whole screen of the 午 hour into shots/F7_after_wu.png.
import fs from 'node:fs';
import { launch, session, sleep, GOLD } from './lib.mjs';
const base = process.argv[2]; const b = await launch(); const rows = []; const crops = {};
const P = await session(b, base, { tier: 'free', birth: { ...GOLD, hour: null, hourUnknown: true } });
for (let a = 0; a < 4; a++) for (let c = 0; c < 4; c++) for (let d = 0; d < 4; d++) {
  await P.hash('app-profile', 250); await P.hash('chart-resonance', 350); await P.clickText(/^Begin/, 'button'); await sleep(200);
  for (const i of [a, c, d]) { await P.page.evaluate((k) => { const bs = [...document.querySelectorAll('.el-frame button')].filter((x) => !/Back/.test(x.textContent)); bs[k].click(); }, i); await sleep(200); }
  await P.page.evaluate(() => document.fonts.ready);
  const r = await P.page.evaluate(() => {
    const t = (document.querySelector('.el-frame') || document.body).innerText;
    const el = [...document.querySelectorAll('.el-frame div')].find((e) => e.children.length === 0 && parseFloat(getComputedStyle(e).fontSize) === 26);
    if (!el) return { title: null };
    const w = (v) => { const s = document.createElement('span'); s.textContent = el.textContent; s.style.cssText = `font-family:${getComputedStyle(el).fontFamily};font-size:26px;position:absolute;visibility:hidden;white-space:nowrap;font-variant-numeric:${v}`; document.body.appendChild(s); const x = s.getBoundingClientRect().width; s.remove(); return Math.round(x * 100) / 100; };
    const box = el.getBoundingClientRect(); const big = el.previousElementSibling;
    return { title: el.textContent, big: big ? big.textContent : null, numeric: getComputedStyle(el).fontVariantNumeric, face: getComputedStyle(el).fontFamily.split(',')[0], size: getComputedStyle(el).fontSize, color: getComputedStyle(el).color, wLining: w('lining-nums'), wOld: w('normal'), wNow: Math.round(el.offsetWidth ? (() => { const s = document.createElement('span'); s.textContent = el.textContent; s.style.cssText = `font:inherit;position:absolute;visibility:hidden;white-space:nowrap`; el.appendChild(s); const x = s.getBoundingClientRect().width; s.remove(); return x; })() * 100 : 0) / 100,
      small: [...document.querySelectorAll('.el-frame div')].filter((e) => e.children.length === 0 && parseFloat(getComputedStyle(e).fontSize) === 13).length, animal: /Rat|Ox\b|Tiger|Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog\b|Pig\b/.test(t), chips: [...document.querySelectorAll('.el-frame span')].filter((e) => /also resonant/.test(e.textContent)).map((e) => Math.round(e.getBoundingClientRect().height)), y: box.top };
  });
  rows.push({ answers: [a, c, d], ...r });
  if (r.title && !crops[r.big]) { crops[r.big] = `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/h/t_${Object.keys(crops).length}.png`; await P.page.screenshot({ path: crops[r.big], clip: { x: 75, y: 84, width: 240, height: 150 } }); }
  if (r.big === '午' && !fs.existsSync('shots/F7_after_wu.png.tmp')) { await P.shot('shots/F7_after_wu.png'); fs.writeFileSync('shots/F7_after_wu.png.tmp', ''); }
}
fs.rmSync('shots/F7_after_wu.png.tmp', { force: true });
const ok = rows.filter((r) => r.title && r.numeric === 'lining-nums' && r.wNow === r.wLining && r.wLining !== r.wOld);
const byHour = {}; for (const r of rows) byHour[`${r.big} ${r.title}`] = (byHour[`${r.big} ${r.title}`] || 0) + 1;
console.log(JSON.stringify(byHour));
console.log('face, size, colour of the title:', [...new Set(rows.map((r) => `${r.face} ${r.size} ${r.color}`))].join(' / '));
console.log(`64 answer sets: ${ok.length} titles drawn with lining figures (asked for, and the drawn width is the lining width, not the old-style width). ${rows.filter((r) => r.animal).length} with an animal, ${rows.filter((r) => r.small).length} with the small line, ${rows.filter((r) => (r.chips || []).some((h) => h > 30)).length} with a chip on two lines.`);
for (const r of rows.filter((x) => !ok.includes(x))) console.log('  NOT OK', JSON.stringify(r));
fs.writeFileSync('logs/f7_64_answer_sets.json', JSON.stringify({ crops: Object.keys(crops), rows }, null, 1));
console.log('CROPS', JSON.stringify(crops));
await b.close();
