// no-words-left.mjs <worktree> : does any file G1 switched still type a word of one of G1's variables?
// Every string and template literal of the fifteen files is read with a parser and looked up among the units of the
// 71 variables in reading-content.json. A unit of two words or more found typed in a file is a copy left behind
// (exit 1), unless it sits in a table the map retired (obsolete.json: no page of the new design draws it), which
// PLAN.md leaves as it is: those are listed apart. A one-word unit found typed is listed too: those are keys the
// code keeps (a function, a domain, a metric key).
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const WT = path.resolve(process.argv[2]); const APP = path.join(WT, 'Elementum_App');
const require = createRequire(path.join(APP, 'package.json'));
const { parse } = require('@babel/parser');
const IDS = JSON.parse(fs.readFileSync(new URL('./ids.json', import.meta.url), 'utf8'));
const FILES = ['content/pairs.js', 'content/metrics.js', 'content/tgNames.js', 'content/tgPatterns.js', 'content/stemVariants.js', 'content/compatContent.js', 'content/mergedReading.js', 'content/ladder.js',
  'content/k2.js', 'content/reading/readingContent.js', 'content/reading/facesContent.js', 'content/dailyGuidance.js', 'content/archetypeSource.js', 'components/onboarding/WelcomeScreen.jsx', 'components/dashboard/UpgradeModal.jsx'];
const C = JSON.parse(fs.readFileSync(path.join(APP, 'src/content/reading-content.json'), 'utf8'));
const units = new Map(); let n = 0;
for (const id of IDS) { const v = C.variables[id]; if (!v) throw new Error(`not in the content file: ${id}`); for (const mem of Object.values(v)) for (const [m, forms] of Object.entries(mem)) for (const [f, alts] of Object.entries(forms)) for (const [a, w] of Object.entries(alts)) { n++; if (!units.has(w)) units.set(w, []); units.get(w).push(`${id} > ${m} > ${f}`); } }
// the tables the map retired, by the name of their export (obsolete.json code.archetypeSource.TG_CARD_DATA,
// code.readingContent.ENERGY_CONTENT, code.readingContent.DM_READING_FALLBACK, code.facesContent.FACE_CARD,
// code.facesContent.PERSONA_DOMAINS, GOD.family_brief, GOD.family_clause, GOD.family_element, GOD.domains, GOD.definition_line)
const RETIRED = new Set(['TG_CARD_DATA', 'ENERGY_CONTENT', 'DM_READING_FALLBACK', 'FACE_CARD', 'PERSONA_DOMAINS', 'FAMILY_BRIEF', 'FAMILY_CLAUSE', 'FAMILY_ELEMENT', 'GOD_DOMAINS', 'TG_DEFLINE']);
let copies = 0; let retired = 0; const keys = new Map(); let literals = 0;
for (const rel of FILES) {
  const src = fs.readFileSync(path.join(APP, 'src', rel), 'utf8');
  const ast = parse(src, { sourceType: 'module', plugins: ['jsx', 'importAttributes'] });
  const walk = (node, table = null) => {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'VariableDeclarator' && node.id?.type === 'Identifier' && !table) table = node.id.name;
    let text = null;
    if (node.type === 'StringLiteral') text = node.value;
    else if (node.type === 'TemplateLiteral' && node.expressions.length === 0) text = node.quasis[0].value.cooked;
    else if (node.type === 'JSXText') text = node.value.trim();
    if (text != null) {
      literals++;
      if (units.has(text)) {
        if (/\s/.test(text.trim())) {
          if (RETIRED.has(table)) { retired++; console.log(`  (retired table ${table}) ${rel}:${node.loc.start.line} types ${JSON.stringify(text.slice(0, 70))} = ${units.get(text)[0]}`); }
          else { copies++; console.log(`✗ ${rel}:${node.loc.start.line} (${table}) types ${JSON.stringify(text.slice(0, 70))} = ${units.get(text)[0]}`); }
        }
        else { const k = `${rel}: ${JSON.stringify(text)}`; keys.set(k, (keys.get(k) || 0) + 1); }
      }
    }
    for (const k of Object.keys(node)) { const v = node[k]; if (k === 'loc' || !v || typeof v !== 'object') continue; if (Array.isArray(v)) v.forEach((x) => walk(x, table)); else walk(v, table); }
  };
  walk(ast.program);
}
console.log(`${FILES.length} files, ${literals} string literals read against the ${n} units of ${IDS.length} variables.`);
console.log(`Units of two words or more still typed in a live table: ${copies}. In a table the map retired (left as it is): ${retired}.`);
const byFile = {}; for (const [k, c] of keys) { const [f, w] = k.split(': '); (byFile[f] ||= []).push(`${w}${c > 1 ? ` x${c}` : ''}`); }
console.log('One-word strings that equal a unit (keys the code keeps):');
for (const [f, l] of Object.entries(byFile)) console.log(`  ${f}: ${l.join(', ')}`);
process.exitCode = copies ? 1 : 0;
