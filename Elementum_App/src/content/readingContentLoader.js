// ===================================================================
// ELEMENTUM · the reading content loader (owner Q33, 7 December 2026)
// ===================================================================
// The one way to read the reading words: src/content/reading-content.json, built
// from the station by tools/build-reading-content.mjs and never edited by hand.
// Plain JavaScript with no React and no app import, so a native app's JS runtime
// can reuse it as it is: createReadingContent(data) reads any parsed copy of the file.
//
// A unit is addressed as the data variable map addresses it (B29): the variable, the
// member, the form and the alternate ('-' where the variable has none), and for a line
// written again for each year sign, the sign as a step of its own:
//   unit(variable, member, form = '-', alternate = '-', { sign, values, missing })
//   e.g. unit('tpl_almanac · ENERGY · day', 'body.core_over', '-', 'a', { values: { el: 'Fire' } })
//        unit('tpl_year · feel', 'body.core_over', '-', '-', { sign: '丙午' })
//        unit('STEM.gifts', '甲', '1.phrase')          an item of a list: its number, then its field
// A unit no reader reaches (a cell the axis does not list) stays in the file, as the app ships it today. The file
// marks it in one place (out_of_reach). members() leaves such members out unless { outOfReach: true }, and
// unit() still returns its words when asked by its address. isOutOfReach() tells.
// Since B26 (G1 to G5) the screens past the first ones read their reading words through it. The first ones never import it
// (they would pull the whole file into the first paint): they read readingContentEager.js (eslint.config.js guards it).
// createReadingContent and fill live in readingContentCore.js (imports nothing), re-exported here as before.
//
// Fill-ins are filled by name only. Which value a name takes stays the caller's choice, as in the resolvers today:
// Life Chapters (chaptersResolve.js) fills {el} and {e} with fill.el and {g} with fill.g, and a missing value
// becomes nothing (pass { missing: 'empty' }). The Almanac (almanacResolve.js) fills {el} and {e} with e.el and
// {g} with e.gel, and keeps a token it has no value for. A native app that bundles its own copy of the file uses
// createReadingContent and fill from readingContentCore.js, which imports no file.
// ===================================================================
import CONTENT from './reading-content.json' with { type: 'json' };
import { createReadingContent } from './readingContentCore.js';

export { NONE, fill, createReadingContent } from './readingContentCore.js';

// A miss is loud in dev builds (vite dev, and the VITE_DEVTOOLS=1 build of the dev link): the address is written to the
// console once. The live build passes nothing, and a tool run by node has no import.meta.env. See readingContentCore.js.
const DEV_BUILD = Boolean(import.meta.env && (import.meta.env.DEV || import.meta.env.VITE_DEVTOOLS === '1'));
const said = new Set();
const onMiss = DEV_BUILD ? (a) => { const k = [a.variable, a.sign, a.member, a.form, a.alternate].join(' > '); if (said.has(k)) return; said.add(k); console.error(`[reading content] the whole file: no unit at ${k}. Pass { missing } or { optional: true } to unit() if the line is not there for every member.`); } : undefined;

export const readingContent = createReadingContent(CONTENT, { onMiss });
export const unit = readingContent.unit;
