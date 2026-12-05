// ===================================================================
// ELEMENTUM · the archetype schema against the reading content (CR-1 g)
// ===================================================================
// src/contract/archetypeSchema.js names every field of the ten archetype
// cards (STEM_CARD_DATA). This keeps the two in step. It FAILS when a card
// carries a field the schema does not declare, or lacks a required one. Word
// and length limits the words exceed are listed as warnings: the words are
// locked corpus, so a change there is the reading owner's call.
//   node tools/qa-archetype-schema.mjs
// ===================================================================
import { STEM_CARD_DATA, coverageFor } from '../src/content/index.js';
import { ARCHETYPE_SCHEMA } from '../src/contract/index.js';

const isLeaf = (n) => n && typeof n === 'object' && typeof n.type === 'string';
const declared = new Set(), leaves = new Set();
(function walk(node, path) {
  for (const [k, v] of Object.entries(node)) {
    if (k === '_meta') continue;
    const p = path ? `${path}.${k}` : k;
    declared.add(p);
    if (isLeaf(v)) leaves.add(p); else if (v && typeof v === 'object') walk(v, p);
  }
})(ARCHETYPE_SCHEMA, '');

const fails = [], warns = {};
for (const [stem, card] of Object.entries(STEM_CARD_DATA)) {
  for (const r of coverageFor(card).rows) {
    if (r.kind !== 'leaf') continue;
    if (r.status === 'missing') fails.push(`${stem} ${r.path}: required and missing`);
    else if (typeof r.status === 'string' && r.status.startsWith('violates')) (warns[`${r.path} ${r.status}`] ||= []).push(stem);
  }
  (function walk(o, path) {
    for (const [k, v] of Object.entries(o || {})) {
      const p = path ? `${path}.${k}` : k;
      if (!declared.has(p)) fails.push(`${stem} ${p}: in the card, not in the schema`);
      else if (v && typeof v === 'object' && !Array.isArray(v) && !leaves.has(p)) walk(v, p);
    }
  })(card, '');
}
for (const [k, stems] of Object.entries(warns)) console.log(`warning  ${k} (${stems.join('')})`);
for (const f of fails) console.log(`✗ ${f}`);
console.log(`qa-archetype-schema: ${Object.keys(STEM_CARD_DATA).length} cards, ${leaves.size} declared fields, ${fails.length} failures, ${Object.keys(warns).length} warnings`);
process.exit(fails.length ? 1 : 0);
