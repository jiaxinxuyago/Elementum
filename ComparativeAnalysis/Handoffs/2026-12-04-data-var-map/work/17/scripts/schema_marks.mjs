// node schema_marks.mjs <base> : on the dev build, pages 1 and 2 of the guided reading for a Yin and a Yang chart. The Schema tab's
// page (window.__schemaPage, probe on) and, for each taichi field, how many of its elements are found on the page.
import { launch, session, sleep } from './lib.mjs';
const [base] = process.argv.slice(2);
const b = await launch(); let bad = 0;
for (const [y, mo, d, h] of [[1987, 3, 11, 14], [1996, 5, 7, 21]]) {
  const P = await session(b, base, { tier: 'free', birth: { year: y, month: mo, day: d, hour: h } });
  await P.hash('app-reading', 2500);
  await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click());
  for (let i = 0; i < 2; i++) {
    await sleep(800);
    const r = await P.page.evaluate(async () => { const sp = await window.__schemaPage({ probe: true }); return { ids: sp.ids, rows: sp.rows.map((x) => ({ field: x.field, var: x.var, on: x.on })) }; });
    const tai = r.rows.filter((x) => /Taichi/.test(x.field));
    const missing = r.rows.filter((x) => x.on === 0).map((x) => x.field);
    if (tai.length === 0 || tai.some((x) => x.on < 1)) bad++;
    console.log(`${y} page ${i + 1} -> ${r.ids.join(',')} | ${tai.map((x) => `${x.field} [${x.var}] found ${x.on}`).join(' | ')} | rows not on screen: ${missing.join(', ') || 'none'}`);
    await P.page.evaluate(() => [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled)?.click());
  }
  await P.ctx.close();
}
console.log('bad', bad); await b.close(); process.exit(bad ? 1 : 0);
