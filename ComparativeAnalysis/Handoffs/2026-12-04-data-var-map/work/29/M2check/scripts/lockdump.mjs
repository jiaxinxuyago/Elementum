// node lockdump.mjs <worktree root> <out.json>: the locked words of that tree, by its own tools
import fs from 'node:fs';
const [root, out] = process.argv.slice(2);
const T = root + '/Elementum_App/tools/datamap/';
const { loadMap } = await import(T + 'load.mjs');
const { buildTemplates } = await import(T + 'templates.mjs');
const { lockedWords } = await import(T + 'lockBase.mjs');
const map = loadMap(); const { files } = buildTemplates(map, { root });
const { words } = lockedWords(map, files, root);
const also = Object.fromEntries(map.variables.filter((v) => v.source && Array.isArray(v.source.also)).map((v) => [v.id, v.source.also]));
fs.writeFileSync(out, JSON.stringify({ words: words.map(({ variable, address, word, shown }) => ({ variable, address, word, shown })), also }, null, 1));
console.log(root, words.length, 'locked words', new Set(words.map((w) => w.variable)).size, 'variables');
