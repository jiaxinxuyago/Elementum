// Phase 5 buddy check: every page of the map read in the tab through the page picker, every field shown, against the source.
// The head (name, kind, tiers, field count, from code, note), every row, the interface labels and the fixed counts.
import { open, closeAll, loadSource, expRows, diffRows, sleep, fs } from './lib.mjs';
const src = loadSource(); const IDS = src.pages.map((p) => p.id);
const R = await open({ chart: 'A', tier: 'advisor' }); await R.load(); await R.jr(['catalogue']);
let fields = 0; let binds = 0; const bad = []; let okPages = 0; let labelsOk = 0; let fixedOk = 0; let notes = 0;
for (const p of src.pages) {
  await R.page.locator('[data-devbar="panel"] select').selectOption(p.id); await sleep(60);
  const listKind = (p.kind === 'catalogue' || p.kind === 'art') && p.fields.some((f) => f.singleton);
  if (listKind && await R.page.locator('[data-devbar="panel"] button', { hasText: /^Show every field$/ }).count()) { await R.page.locator('[data-devbar="panel"] button', { hasText: /^Show every field$/ }).first().click(); await sleep(60); }
  const t = await R.tab(IDS); const h = t.heads[0] || {}; const d = [];
  if (h.id !== p.id) d.push(`head ${h.id}`);
  const got = t.rows.filter((r) => r.key.startsWith(p.id + '#'));
  for (const x of diffRows(got, expRows(src, p.id, { mode: 'every' }))) d.push(x);
  if (h.name !== p.name) d.push(`name "${h.name}"`); if ((h.chips || [])[0] !== p.kind) d.push(`kind ${h.chips}`);
  const tiers = (h.chips || []).filter((c) => /^(Free|Seeker|Advisor)$/.test(c)).map((c) => c.toLowerCase()); if (JSON.stringify(tiers) !== JSON.stringify(p.tiers)) d.push(`tiers ${tiers}`);
  if (!(h.chips || []).includes(`${p.fields.length} fields`)) d.push(`field count ${h.chips}`);
  if (!!p.from_code !== (h.chips || []).some((c) => /from code/.test(c))) d.push('from code chip');
  const fx = p.fixed || {}; const nl = (fx.labels || []).length; if (h.labels === `▸ Interface labels${nl}`) labelsOk++; else d.push(`labels "${h.labels}" for ${nl}`);
  const wantFixed = `Fixed, the same for every reader: icons ${Array.isArray(fx.icons) ? fx.icons.length : fx.icons || 0} · pictures ${Array.isArray(fx.images) ? fx.images.length : fx.images || 0} · marks ${Array.isArray(fx.marks) ? fx.marks.length : fx.marks || 0}`; if (h.fixed === wantFixed) fixedOk++; else d.push(`fixed "${h.fixed}" for "${wantFixed}"`);
  if (p.note) { notes++; const shown = await R.page.evaluate((n) => document.querySelector('[data-devbar="panel"]').textContent.includes(n.slice(0, 60)), p.note); if (!shown) d.push('page note not shown'); }
  if (listKind) { await R.page.locator('[data-devbar="panel"] button', { hasText: /^Singletons only$/ }).first().click().catch(() => {}); await sleep(40); }
  fields += got.length; binds += got.reduce((s, r) => s + r.binds.length, 0);
  if (d.length) bad.push(`${p.id}: ${d.slice(0, 3).join(' || ')}`); else okPages++;
}
fs.writeFileSync('allpages.json', JSON.stringify({ pages: src.pages.length, pages_equal: okPages, fields_shown: fields, bindings_shown: binds, labels_equal: labelsOk, fixed_equal: fixedOk, pages_with_a_note: notes, bad, errs: R.errs }, null, 1));
console.log(`pages ${src.pages.length}, equal to the source ${okPages}. fields shown ${fields}, bindings ${binds}. labels ${labelsOk}, fixed ${fixedOk}, notes ${notes}. errors ${R.errs.length}`); for (const b of bad.slice(0, 12)) console.log('  ' + b.slice(0, 300));
await R.close(); await closeAll();
