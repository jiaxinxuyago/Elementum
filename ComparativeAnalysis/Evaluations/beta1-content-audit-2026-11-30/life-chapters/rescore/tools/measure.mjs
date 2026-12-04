// Life Chapters re-score corrective batch (2026-12-04): the before and after measures for rules 1 and 6, by script.
//   node tools/measure.mjs [--json out.json]
// Rule 1: the sentence builds of the year block (every year landing and every year energy line), over the station set before
// (live) and after (live + rescore/batch.json + rescore/batch-new-keys.json), and over the year block of the 120 re-score pages
// (rescore/pages.json, the batch laid over each section as page-check.mjs does; the new keys are on no page yet).
// Rule 6: "the energy of" and "your chart" per page, in the lines everyone reads (not UNDERNEATH, not chips or labels).
// It reads only.
import fs from 'node:fs'; import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname) + '/'; const RS = path.resolve(HERE, '..') + '/';
const ROOT = path.resolve(HERE, '../../../../../..') + '/';
const station = JSON.parse(fs.readFileSync(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_chapters.json', 'utf8')).candidates.units;
const batch = JSON.parse(fs.readFileSync(RS + 'batch.json', 'utf8')); const fresh = JSON.parse(fs.readFileSync(RS + 'batch-new-keys.json', 'utf8'));
const after = { ...station }; for (const u of [...batch, ...fresh]) after[u.key] = u.new;
const over = Object.fromEntries(batch.map((u) => [u.key, u.new]));

const VERBS = new Set(('give keep take choose decide work weigh ask listen stay find let hold answer pick say cool look try turn spend check share pass explain add ' +
  'protect name tell talk go put notice show stand speak follow widen cross move enjoy make read rest accept compete teach trust come get slow see build plant ' +
  'think start return draw write sing catch hear set run meet learn use bring fix arrange stick like know do grow chase dig cook wait finish guard leave ' +
  'handle save sleep calm thank play join drop keep look send step live laugh mend bake carry').split(' '));
export function build(s) {
  const t = s.trim();
  if (!/^You\b/.test(t)) {
    if (/^(When|As|Once|If|While|Whenever|Before|After|Now that|Since)\b/.test(t)) return 'subordinate clause first';
    if (/^(\w+ed|\w+ing|Drawn|Met)\b/.test(t) && !/^(Something|Nothing|Everything|Morning|Evening)\b/.test(t)) return 'participle first';
    if (/^(All|Through|Across|Again|Once|Season|Month|Week|For|Over|From|This|Into|Well|Another|Early)\b/.test(t)) return 'time phrase first';
    return 'place or other phrase first';
  }
  if (/(,| and)? then \w+/.test(t)) return 'You …, then …';
  const m = [...t.matchAll(/,? and (\w+)/g)].some((x) => VERBS.has(x[1].toLowerCase()) || /^, and/.test(x[0]) && !/^, and (the|a|an|your|each|every|it|they|their|its|people|friends|what|so)$/.test(x[0].trim()));
  if (m) return 'You … and … (two verbs)';
  if (/\b(by|through) \w+ing\b/.test(t)) return 'You … by doing';
  if (/, \w+ing\b/.test(t) && !/, (something|nothing|everything|morning|evening|anything)\b/.test(t)) return 'You …, doing';
  if (/\b(when|whenever|before|until|while|as|once|now that|if|since|so that)\b/.test(t.split(' ').slice(2).join(' '))) return 'You … when/as/until …';
  return 'You … (one verb)';
}
const sents = (t) => (t.match(/[^.!?]+[.!?]+/g) || []).map((s) => s.trim());
const isYear = (k) => /· year\./.test(k); const isLand = (k) => /· land\.year\./.test(k);
function dist(list) {
  const c = {}; for (const s of list) { const b = build(s); c[b] = (c[b] || 0) + 1; }
  const n = list.length; const rows = Object.entries(c).sort((a, b) => b[1] - a[1]).map(([b, k]) => ({ build: b, count: k, share: +(k / n).toFixed(3) }));
  return { sentences: n, builds: rows.length, top: rows[0], rows, youOpen: +(list.filter((s) => /^You\b/.test(s)).length / n).toFixed(3) };
}
function thisYearPos(t) { const i = t.indexOf('this year'); const w = t.slice(0, i).split(/\s+/).filter(Boolean).length; const all = t.split(/\s+/).length; return w <= 3 ? 'opening' : (all - w <= 4 ? 'close' : 'middle'); }
const setOf = (src, pred, child) => Object.entries(src).filter(([k]) => pred(k) && (child === undefined || /\.early$/.test(k) === child));
const out = { stationSet: {}, pages: {}, formula: {} };
for (const [name, src] of [['before', station], ['after', after]]) {
  const land = setOf(src, isLand); const yrA = setOf(src, isYear, false); const yrC = setOf(src, isYear, true);
  const landS = land.flatMap(([, t]) => sents(t)); const yrS = yrA.flatMap(([, t]) => sents(t)); const yrCS = yrC.flatMap(([, t]) => sents(t));
  const pos = {}; for (const [, t] of land) { const p = thisYearPos(t); pos[p] = (pos[p] || 0) + 1; }
  out.stationSet[name] = { landings: { units: land.length, ...dist(landS), thisYear: pos }, yearLines: { units: yrA.length, ...dist(yrS), secondSentence: dist(yrA.map(([, t]) => sents(t)[1])) },
    childYearLines: yrC.length ? { units: yrC.length, ...dist(yrCS) } : null, wholeYearBlock: dist([...landS, ...yrS, ...yrCS]) };
}
// pages: refill the batch over each section (as page-check.mjs does)
const EL = '(Wood|Fire|Earth|Metal|Water)'; const esc = (s) => s.replace(/[.*+?^$()[\]\\|]/g, '\\$&');
function refill(key, text) {
  const tpl = station[key]; if (tpl == null || over[key] == null) return text;
  const names = []; const re = new RegExp('^' + esc(tpl).replace(/\{(el|e|g)\}/g, (_, n) => { names.push(n); return EL; }) + '$');
  const m = text.match(re); if (!m && /\{/.test(tpl)) throw new Error('no match for ' + key);
  const fill = {}; names.forEach((n, i) => { fill[n === 'e' ? 'el' : n] = m[i + 1]; });
  return over[key].replace(/\{el\}|\{e\}/g, fill.el || '').replace(/\{g\}/g, fill.g || '');
}
const pages = JSON.parse(fs.readFileSync(RS + 'pages.json', 'utf8')).filter((p) => p.id !== 'L999');
const per = []; const yb = { before: [], after: [] };
for (const p of pages) {
  const row = { page: p.id };
  for (const name of ['before', 'after']) {
    const secs = p.sections.filter((s) => s.key && !s.nonProse).map((s) => ({ ...s, text: name === 'after' ? refill(s.key, s.text) : s.text }));
    const read = secs.filter((s) => !/UNDERNEATH/.test(s.head));
    row[name] = { energyOf: read.reduce((n, s) => n + (s.text.match(/the energy of/g) || []).length, 0), yourChart: read.reduce((n, s) => n + (s.text.match(/your chart/gi) || []).length, 0),
      maxYourChartInAUnit: Math.max(...read.map((s) => (s.text.match(/your chart/gi) || []).length)) };
    const ys = secs.filter((s) => /^YEAR/.test(s.head)).flatMap((s) => sents(s.text)); yb[name].push(...ys);
    const d = dist(ys); row[name].yearBlock = { sentences: d.sentences, youOpen: d.youOpen, top: d.top.build + ' ' + d.top.share, twoVerbYou: +((d.rows.find((r) => r.build === 'You … and … (two verbs)') || { count: 0 }).count / d.sentences).toFixed(3) };
  }
  per.push(row);
}
const stat = (k, name) => { const v = per.map((r) => r[name][k]); return { mean: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2), min: Math.min(...v), max: Math.max(...v) }; };
out.pages = { yearBlockBefore: dist(yb.before), yearBlockAfter: dist(yb.after) };
out.formula = { energyOf: { before: stat('energyOf', 'before'), after: stat('energyOf', 'after') }, yourChart: { before: stat('yourChart', 'before'), after: stat('yourChart', 'after') },
  maxYourChartInAUnit: { before: Math.max(...per.map((r) => r.before.maxYourChartInAUnit)), after: Math.max(...per.map((r) => r.after.maxYourChartInAUnit)) } };
out.perPage = per;
const J = process.argv.indexOf('--json'); if (J > 0) fs.writeFileSync(process.argv[J + 1], JSON.stringify(out, null, 1));
const show = (d) => `${d.sentences} sentences, ${d.builds} builds, top "${d.top.build}" ${(d.top.share * 100).toFixed(0)}%, open on "You" ${(d.youOpen * 100).toFixed(0)}%\n      ` + d.rows.map((r) => `${r.build} ${r.count}`).join(' · ');
for (const n of ['before', 'after']) { const s = out.stationSet[n]; console.log(`STATION ${n}\n  landings (${s.landings.units}): ${show(s.landings)}\n      "this year": ${JSON.stringify(s.landings.thisYear)}\n  year lines (${s.yearLines.units}): ${show(s.yearLines)}\n  year lines, second sentence: ${show(s.yearLines.secondSentence)}`
  + (s.childYearLines ? `\n  child year lines (${s.childYearLines.units}): ${show(s.childYearLines)}` : '') + `\n  whole year block: ${show(s.wholeYearBlock)}`); }
console.log(`PAGES (120, year block as composed)\n  before: ${show(out.pages.yearBlockBefore)}\n  after:  ${show(out.pages.yearBlockAfter)}`);
console.log(`FORMULA per page (lines everyone reads): "the energy of" before ${JSON.stringify(out.formula.energyOf.before)} after ${JSON.stringify(out.formula.energyOf.after)}; "your chart" before ${JSON.stringify(out.formula.yourChart.before)} after ${JSON.stringify(out.formula.yourChart.after)}; most "your chart" in one unit: before ${out.formula.maxYourChartInAUnit.before}, after ${out.formula.maxYourChartInAUnit.after}`);
