// node schema_check.mjs <base> : on the dev build, the page the Schema tab names (window.__schemaPage) on every page of the guided
// reading from both doors and on every card of the seven-section page from its dev door, with the rows it lists and how many of
// their paths are found on the card.
import { launch, session, sleep } from './lib.mjs';
const [base] = process.argv.slice(2);
const b = await launch();
const CH = { A: [1987, 3, 11, 14], B: [1971, 3, 11, 14], C: [1996, 5, 7, 21] };
const next = (P) => P.page.evaluate(() => { const x = [...document.querySelectorAll('.jscreen.active button[aria-label="Next card"]')].find((e) => !e.disabled); if (!x) return false; x.click(); return true; });
let bad = 0;
for (const [k, [y, mo, d, h]] of Object.entries(CH)) {
  for (const door of ['name', 'seal', 'old']) {
    const P = await session(b, base, { tier: 'free', birth: { year: y, month: mo, day: d, hour: h } });
    await P.hash('app-reading', 2500);
    if (door === 'name') await P.page.evaluate(() => document.querySelector('.jscreen.active .v5-iddoor')?.click());
    else if (door === 'seal') await P.page.evaluate(() => document.querySelector('.jscreen.active .center-seal')?.click());
    else await P.page.evaluate(() => window.__journeyGo?.('daymaster'));
    for (let i = 0; i < 12; i++) {
      await sleep(700);
      const r = await P.page.evaluate(async () => {
        const sp = await window.__schemaPage();
        const s = document.querySelector('.jscreen.active');
        const pg = [...s.querySelectorAll('.dmr-page, .dmp-sec')].find((e) => !e.hasAttribute('data-lf-off'));
        return { screen: s.getAttribute('data-screen'), cls: (pg?.className || '').replace(/^paper dmr-page |^cardstock /, ''), ids: sp.ids, rows: (sp.rows || []).length };
      });
      const want = r.screen === 'run' ? { 'dmr-p1': 'reading.dm.who', 'dmr-pline': 'reading.dm.line', 'dmr-p2': 'reading.dm.core', 'dmr-pnature': 'reading.dm.nature', 'dmr-p3': 'reading.dm.run', 'dmr-p4': 'reading.dm.condition', 'dmr-p5': 'reading.dm.energies', 'dmr-p6': 'reading.dm.energies', 'dmr-ptype': 'reading.dm.type' }[r.cls] : null;
      const ok = r.screen === 'run' ? r.ids[0] === want : r.ids.every((x) => x.startsWith('reading.daymaster.')) && r.ids.length > 0;
      if (!ok) bad++;
      console.log(`${k} ${door} ${i + 1} ${r.screen} ${r.cls} -> ${r.ids.join(',')} rows ${r.rows} ${ok ? 'ok' : 'WRONG'}`);
      if (!(await next(P))) break;
    }
    if (P.errs.length) { console.log('errors', P.errs); bad++; }
    await P.ctx.close();
  }
}
console.log('wrong', bad); await b.close(); process.exit(bad ? 1 : 0);
