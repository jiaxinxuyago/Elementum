// ===================================================================
// ELEMENTUM · the dev only reading words (9 December 2026)
// ===================================================================
// The owner's rule: elementum.life stays the older version for everything. The words that only the design pass draws
// (the year reading, the heads and labels of the pass's Almanac pages, the words of its compatibility page and of the
// day measures) are kept in a part of their own, src/content/reading-content.dev.json, written by
// tools/build-reading-content.mjs from the same station for the units the data variable map marks `dev_only` or
// names in `dev_only_units` (Reading/Database/datamap/README.md).
//
// This module is the ONLY door to that part. It joins the part to the one reader of readingContentLoader.js and
// exports that reader's unit(). So the part follows reachability, not a flag: a build holds it exactly when code
// that is reached uses this module's `unit`. The live build drops the design pass's pages, so it drops this call
// (it is marked pure) and with it the part. tools/qa-words-same.mjs sizes, run after every build, fails a live dist
// that holds a unit of the part.
//
// Who imports it: a call site that reads a dev only unit, and no other. Such a function must be one the live build
// does not reach (yearResolve.js, and the helpers of almanacWords.js that only the pass's pages call). A function
// the live build reaches reads through readingContentLoader.js: there a dev only unit is a miss, as it must be.
// The day a page is released: take the mark off in the map, run the content tool, and read through the loader again.
// The address of a unit is the same through either door: unit(variable, member, form, alternate, { sign, values, missing, optional }).
// ===================================================================
import DEV from './reading-content.dev.json' with { type: 'json' };
import { joinPart } from './readingContentCore.js';
import { readingContent } from './readingContentLoader.js';

export const unit = /* @__PURE__ */ joinPart(readingContent, DEV);
