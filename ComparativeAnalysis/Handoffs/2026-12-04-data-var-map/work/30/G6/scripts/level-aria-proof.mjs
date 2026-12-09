// G6 value proof: levelAria(label, n) gives what the template literal `${label}: level ${n} of 5` gave, for any value.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const APP = path.resolve(process.argv[2]);
const { levelAria, unit } = await import(pathToFileURL(path.join(APP, 'src/components/journey/journeyWords.js')).href);
const { FUNCTION_METRICS } = await import(pathToFileURL(path.join(APP, 'src/content/metrics.js')).href);
const frameText = unit('code.MetricBars.stand_words', 'frame', 'aria.level');
const labels = new Set(['Weight', '', 'x', '{n}', '{label}', '$&', null, undefined, 0]);
for (const f of Object.values(FUNCTION_METRICS)) for (const b of f.bars || []) labels.add(b.label);
const ns = [0, 1, 2, 3, 4, 5, 6, 2.5, -1, null, undefined, '3', NaN];
let n = 0, bad = 0;
for (const l of labels) for (const v of ns) { n++; const want = `${l}: level ${v} of 5`; const got = levelAria(l, v); if (got !== want) { bad++; if (bad < 6) console.log('DIFFERS', JSON.stringify([l, v, want, got])); } }
console.log(`frame: ${JSON.stringify(frameText)}. ${labels.size} labels x ${ns.length} levels = ${n} cases, ${bad} differ.`);
process.exit(bad || frameText !== '{label}: level {n} of 5' ? 1 : 0);
