// export-kinds.mjs <worktree> : for the 15 modules of G1's export proof, name every export the dump keeps only as
// "a function of N arguments" (so its words are not compared there), and every Map, Set or getter the dump cannot see.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const WT = process.argv[2]; const SRC = path.join(WT, 'Elementum_App/src');
const MODULES = ['content/pairs.js', 'content/metrics.js', 'content/tgNames.js', 'content/tgPatterns.js', 'content/stemVariants.js', 'content/compatContent.js', 'content/mergedReading.js', 'content/ladder.js', 'content/k2.js', 'content/reading/readingContent.js', 'content/reading/facesContent.js', 'content/dailyGuidance.js', 'content/archetypeSource.js', 'content/index.js', 'content/reading/index.js',
  'content/positions.js', 'components/journey/journeyData.js', 'components/reading/depthResolve.js', 'components/reading/chaptersResolve.js', 'components/reading/domainsResolve.js', 'components/reading/stationUnits.js',
  'components/dashboard/almanac/almanacResolve.js', 'components/dashboard/almanac/yearResolve.js', 'components/dashboard/almanac/almanacWords.js', 'engine/almanac/index.js', 'engine/almanac/yearSign.js', 'engine/almanac/heluo.js', 'engine/almanac/yearReactions.js'];
let odd = 0;
const walk = (x, p, seen = new Set()) => { if (!x || typeof x !== 'object' || seen.has(x)) return; seen.add(x);
  if (x instanceof Map || x instanceof Set) { console.log('   a Map or Set the dump reads as empty:', p); odd++; return; }
  for (const k of Reflect.ownKeys(x)) { const d = Object.getOwnPropertyDescriptor(x, k); if (typeof k === 'symbol') { console.log('   symbol key', p); odd++; continue; } if (d.get) { console.log('   getter', p + '.' + k); odd++; continue; } if (!d.enumerable && !(Array.isArray(x) && k === 'length')) { console.log('   not enumerable', p + '.' + String(k)); odd++; } walk(d.value, p + '.' + k, seen); } };
for (const m of MODULES) { let mod; try { mod = await import(pathToFileURL(path.join(SRC, m)).href); } catch (e) { console.log(m, 'cannot be loaded by node:', String(e.message).slice(0, 120)); continue; }
  const fns = Object.entries(mod).filter(([, v]) => typeof v === 'function').map(([k, v]) => `${k}/${v.length}`);
  console.log(`${m}: ${Object.keys(mod).length} exports, functions: ${fns.join(', ') || 'none'}`);
  for (const [k, v] of Object.entries(mod)) walk(v, k); }
console.log('odd things:', odd);
