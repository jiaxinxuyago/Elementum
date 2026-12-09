// G6 proof 1: every export of the app modules G6 changed, base tree against head tree (JSON.stringify, a function by
// its arity). usage: node exports-compare.mjs <base worktree> <head worktree>
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [B, H] = process.argv.slice(2).map((p) => path.resolve(p));
const MODS = ['src/content/positions.js', 'src/content/readingContentLoader.js', 'src/content/readingContentEager.js', 'src/components/journey/journeyData.js', 'src/components/journey/journeyWords.js'];
const enc = (v) => (typeof v === 'function' ? `function/${v.length}` : v);
let bad = 0;
for (const m of MODS) {
  const a = await import(pathToFileURL(path.join(B, 'Elementum_App', m)).href); const b = await import(pathToFileURL(path.join(H, 'Elementum_App', m)).href);
  const ka = Object.keys(a).sort(); const kb = Object.keys(b).sort(); const both = ka.filter((k) => kb.includes(k));
  const differ = both.filter((k) => JSON.stringify(enc(a[k])) !== JSON.stringify(enc(b[k])));
  bad += differ.length;
  console.log(`${m}: ${both.length} exports in both, ${differ.length} differ${differ.length ? ` (${differ.join(', ')})` : ''}. Only in the base: ${ka.filter((k) => !kb.includes(k)).join(', ') || 'none'}. Only in the head: ${kb.filter((k) => !ka.includes(k)).join(', ') || 'none'}.`);
}
process.exit(bad ? 1 : 0);
