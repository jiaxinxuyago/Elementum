// Second buddy check, B3: Life Chapters at a frame of 667. On every card of the reading, short and in full:
// the checker reads the chapter's own sections by its own eyes (the heading span.lc-sec outside a decade block and
// the paragraph after it), then taps each of the rows that share the chapter's path and holds the text the row lights
// against the paragraph under the right heading. Screenshots of the lit row on the cards asked for.
// usage: node b3light.r3.mjs <chart> <tier> <height> [shots: comma list of labels like short-5,full-3]
import { open, closeAll, loadSource, sleep, fs } from './lib.mjs';
const [chart = 'A', tier = 'advisor', h = '667', shotsArg = ''] = process.argv.slice(2);
const src = loadSource(); const IDS = src.pages.map((p) => p.id); const out = []; const shots = shotsArg.split(',').filter(Boolean);
const R = await open({ chart, tier, h: Number(h) }); await R.load();
const mySecs = () => R.page.evaluate(() => {
  const V = window.__qa.V; const T = window.__qa.T; const frame = document.querySelector('.el-frame').getBoundingClientRect(); const o = { chapter: {}, decade: [] };
  for (const s of document.querySelectorAll('.dpp-chapters .dpp-page .lc-sec')) {
    if (!V(s)) continue; const r = s.getBoundingClientRect(); if (r.right < frame.left || r.left > frame.right) continue;
    let p = s.nextElementSibling; while (p && !(p.tagName === 'P')) p = p.nextElementSibling;
    const txt = p && V(p) ? T(p) : null; const head = T(s);
    if (s.closest('.lc-dec, .lc-year')) o.decade.push({ head, txt }); else o.chapter[/^The energy/i.test(head) ? 'energy' : /^Underneath/i.test(head) ? 'under' : /^Working with it/i.test(head) ? 'working' : head] = { head, txt };
  }
  return o;
});
const FIELDS = { 'Chapter energy reading': 'energy', 'Chapter ground line': 'under', 'Working with it line': 'working', 'Underneath heading of the chapter': 'underHead' };
const tapRow = async (key) => {
  const b = R.page.locator(`[data-devbar="panel"] [data-schema-row="${key}"] > button`).first();
  if (!(await b.count())) return null;
  if ((await b.getAttribute('aria-expanded')) === 'true') { await b.click(); await sleep(120); }
  await b.click(); await sleep(260);
  return R.page.evaluate((k) => {
    const row = document.querySelector(`[data-schema-row="${k}"]`); const box = row.querySelector(':scope > div > div'); const line = (box ? box.textContent : '').replace(/\s+/g, ' ').trim();
    const hl = [...document.querySelectorAll('.devbar-hl')].map((e) => { const r = e.getBoundingClientRect(); const mid = document.elementsFromPoint(r.left + r.width / 2, r.top + Math.min(r.height / 2, 14)).find((x) => !x.closest('[data-devbar]')); return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), under: mid ? (mid.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) : null }; });
    return { line, hl };
  }, key);
};
const walkCards = async (kind) => {
  await R.rewind();
  for (let k = 1; k <= 40; k++) {
    await sleep(700);
    const t = await R.tab(IDS); const fp = await R.fp(); const secs = await mySecs();
    const ids = t.heads.map((x) => x.id); const rec = { card: `${kind}-${k}`, prog: fp.prog, tab: ids, mine: secs, taps: {}, faults: [] };
    for (const [field, what] of Object.entries(FIELDS)) {
      const row = t.rows.find((r) => r.binds[0] && r.binds[0].field === field); const want = what === 'underHead' ? (secs.chapter.under ? secs.chapter.under.head : null) : (secs.chapter[what] ? secs.chapter[what].txt : null);
      if (!row) { if (want) rec.faults.push(`"${field}" is on the card and the tab has no row for it`); continue; }
      const lit = await tapRow(row.key); rec.taps[field] = { key: row.key, line: lit.line.slice(0, 150), boxes: lit.hl.length, under: lit.hl[0] ? lit.hl[0].under : null };
      const m = lit.line.match(/^On the page now(?: \((\d+) places\))?: (.*)$/);
      if (want) {
        if (!m) rec.faults.push(`"${field}" is on the card ("${want.slice(0, 40)}") and the row says: ${lit.line.slice(0, 60)}`);
        else { const got = m[2].replace(/It is on the page and outside.*$|Found by a looser.*$|The map gives the same path.*$/, '').trim(); if (!want.startsWith(got.slice(0, 60))) rec.faults.push(`"${field}" lights "${got.slice(0, 50)}", the card's own is "${want.slice(0, 50)}"`); if (m[1] && Number(m[1]) > 1) rec.faults.push(`"${field}" lights ${m[1]} places`); if (/The map gives the same path/.test(lit.line)) rec.faults.push(`"${field}" still says the outline may be another field's`); if (!lit.hl.length && !/outside the frame/.test(lit.line)) rec.faults.push(`"${field}" found and no outline drawn`); }
      } else if (m) rec.faults.push(`"${field}" is not on the card and the row lights "${m[2].slice(0, 50)}"`);
      if (shots.includes(rec.card) && (field === 'Working with it line' || (field === 'Chapter energy reading' && want))) { await R.page.evaluate((key) => { const row = document.querySelector(`[data-schema-row="${key}"]`); const bar = row.closest('[data-devbar]'); const r = row.getBoundingClientRect(); const b = bar.getBoundingClientRect(); bar.scrollTop += r.top - b.top - 120; }, row.key); await tapRow(row.key); await R.page.screenshot({ path: `shots/r3-b3-${chart}-${rec.card}-${what}.png` }); rec.shot = (rec.shot || []).concat(`shots/r3-b3-${chart}-${rec.card}-${what}.png`); }
    }
    // close any open row so the next card starts clean
    await R.page.evaluate(() => { const b = document.querySelector('[data-devbar="panel"] [data-schema-row] > button[aria-expanded="true"]'); if (b) b.click(); });
    out.push(rec);
    if (!(await R.count('button[aria-label="Next card"]:not([disabled])'))) break;
    await R.next(300);
  }
};
await R.jr(['chapters']); await walkCards('short');
await R.jr(['chapters']); await R.rewind(); if (await R.click('.lc-full', 0, 900)) await walkCards('full');
const withEnergy = out.filter((r) => r.mine.chapter.energy).length; const withUnder = out.filter((r) => r.mine.chapter.under).length; const withWork = out.filter((r) => r.mine.chapter.working).length;
const runOn = out.filter((r) => (r.mine.chapter.energy || r.mine.chapter.under) && r.tab.length === 1 && r.tab[0] === 'guidance.chapters.sections');
const faults = out.flatMap((r) => r.faults.map((f) => `${r.card} (${r.prog}) tab ${r.tab.join('+')}: ${f}`));
const sum = { run: R.name, cards: out.length, cards_with_the_energy: withEnergy, with_underneath: withUnder, with_working_with_it: withWork, run_on_cards_named_sections: runOn.map((r) => r.card), taps: out.reduce((n, r) => n + Object.keys(r.taps).length, 0), faults, errs: R.errs };
fs.writeFileSync(`b3light-${chart}-${tier}-${h}.r3.json`, JSON.stringify({ sum, out }, null, 1)); console.log(JSON.stringify(sum, null, 1).slice(0, 3000));
await R.close(); await closeAll();
