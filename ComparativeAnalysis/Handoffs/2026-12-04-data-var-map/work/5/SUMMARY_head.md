# Phase 5: the dev bar's Schema tab, rebuilt on the data variable map

Date 2026-12-04. Builder: Phase 5. Dev server on port 5199 for the proofs, stopped at the end.

## What was built

All of it is dev tooling behind the dev bar. Files:

| File | What it is |
|---|---|
| `Elementum_App/src/components/dev/schemaPage.js` | The reader of the map, no React. `loadMap()` fetches the slim copy when the tab first opens. `findPageIds()` tells the page templates on screen from each page's `signal.test` and nothing else. `rowsOf()` and `bindingLine()` make the rows. `lightField()` outlines a field's element and reads the text it holds |
| `Elementum_App/src/components/dev/SchemaTab.jsx` | The tab: three views, Page, Axes, Flags |
| `Elementum_App/src/components/dev/DevBar.jsx` | The old Schema view and its helpers taken out (210 lines), the new tab mounted. The panel carries `data-devbar="panel"`. It is 340 px wide as before on the Chart tab and up to 390 px on the Schema tab |
| `Elementum_App/src/components/dev/obsolete/devVariables.js` | Retired, moved here with a first-line note. Its one importer was `DevBar.jsx`. Nothing imports it now |
| `Elementum_App/src/devtools.js` | One hook, `window.__schemaPage(opt)`, set only when the dev tools are on |
| `Elementum_App/tools/qa-schema-sweep.mjs` | The sweep |

### The page finder

- Built from `test` alone. Every key is read: `hash`, `screen`, `reader`, `visible`, `absent`, `text`, `no_text`, `guide`, `no_guide`, `tab`, `no_tab`.
- "On screen" leaves out an inactive journey screen (`.jscreen:not(.active)`), a card the reader has turned off (`[data-lf-off]`) and the dev bar itself. A text test on `body` does not read the dev bar's own words.
- The tab of a domain page is read from the DOM, seen or not.
- `app.tabbar` and any page with `overlay: true` is never offered.
- A sheet is the page. Nine templates open over another page: the upgrade sheet, the words sheet, the share card, the energy sheet, the sign-in sheet, the recovery sheet, the leave dialog, the purchase ceremony and the welcome back screen. When one is on screen it is shown as the page and the tab names the page under it ("A sheet is open. Under it: reading.catalogue"), with a tap to read that page. The page under it is found by its own test, with the sheet's element let through its `absent` list. The list of the nine is a constant in `schemaPage.js`, since the slim copy marks only the tab bar.
- A second block on the same page. The finder returns more than one template when a block's test fails only because it names a sibling block as absent. The templates of one reader overlap (the census listed on each the blocks it met there), so a second block is shown under its own head for the fields it adds: those found on the page now that no template before it lists. Without this rule the chapter page of Life Chapters showed 66 rows of three templates for a page that draws 19 fields.
- It runs while the tab is open on a throttled observer (at most four times a second, about 2 ms a pass), and on route and journey screen changes.

### The Schema tab

- Head: id, name, kind, tiers, the number of fields, the page note, "from code, not walked" where the census read the page from its component.
- A page picker by area (a select, ten groups, 135 pages) and "Follow the screen". Picking a page turns Follow off and the tab says which page is on screen.
- Rows in the form `[UI Field] - [Var] - [AXIS] × [Count]`, one line a binding, with `(n to write)`, `, each year sign` and `no axis`. A chip for the binding's own type, a solid chip for each of its own flags (new axis in red, special family in amber, not in station, count not proven), the tier it opens at, a lock mark with the tiers that meet it locked, `singleton`, `all shown`. A flagged field has an amber edge.
- Tap a row: the element lights up on the page by its `sel` (an outline that holds and fades over 2.8 s) and the row opens to the text the element holds now (80 characters), the field note, and for each variable: name, when, axis (a link to the Axes view), forms, alternates, units, written, status, source, flags, note, and the `sel`. When the selector finds nothing the row says "not on screen", and it says why when the page is not the one on screen or the field was read from code.
- `sel` is a census path, not CSS. The reader turns it into a selector: each step is an ancestor with a class, classes that vary by chart (`{el}`, `#`) become prefix matches, and an element with no class is told by its font size and weight.
- Filters with counts: All, Text, Metrics, Icons, Pictures, Derived, Flagged.
- A catalogue or art page shows its singletons only with "Show every field". With no singleton it shows every field and says so (ruling 36).
- Foot of a page: "Interface labels (n)" closed, and one line with the counts of fixed icons, pictures and marks.
- Axes view: a search box (id, name or member), one row an axis with `AXIS × count`, name, kind, the tier of a new axis, flags, status when not live, the number of fields and variables. Tap: id, made of, members (or the rule and four samples), basis, station folder, the variables homed there with their state, the fields that use it, each a jump to its page.
- Flags view: new axes with content to write (11, open at first), new axes in need of a name and a home (76), new axes that are a part only (14), then the special families (67 axes) with their fields. Each field row is a jump to its page in the picker with the row opened. After them: count not proven, axis changed, text not in the station.
- Foot of every view: the totals, and "265 obsolete rows, kept for reference in Reading/Database/datamap/obsolete.json".
- A metric or a derived value shows "worked out in code" where a text shows "n of m written".

### The hook

`window.__schemaPage()` returns a promise of `{ ids, second, secondFields?, under, sheet, at, rows, hash }`. It is a promise because the map loads on the first call. `rows` are the rows the tab shows for the ids (singletons only on a catalogue or art page). `__schemaPage({ probe: true })` adds `on` to each row: the number of elements its field's selector finds.

## What I decided

1. **The slim copy is fetched as a file, not imported as code.** The plan said a dynamic import. The service worker precaches every `js` chunk of the build (`vite.config.js`, `globPatterns: ['**/*.{js,css,html,svg}']`), the dev bar's chunk among them. A dynamic import would have put 840 kB into the precache of every reader of elementum.life. `import url from './dataVarMap.generated.json?url'` and `fetch` keep it a `.json` asset, loaded only when the Schema tab opens (or a test calls the hook), and outside the precache.
2. **The panel is up to 390 px wide on the Schema tab**, 340 px as before on the Chart tab (`clamp(340px, 100vw - 494px, 390px)`). Fonts, sizes and colours are the dev bar's own. No new colour, no italic.
3. **A second block shows only the fields it adds** (above).
4. **Sheets are a constant list** in `schemaPage.js` (above).
5. **Lighting never guesses.** A row whose page is not on screen is not lit. The outline is a box drawn over the page (class `devbar-hl`), never a style on the element. The page is scrolled only through its own scroller.
6. **No value resolver.** The only chart value shown is the text of the lit element.

## For the director

- **The dev bar's chunk is precached for readers, and it grew.** That was so before this task (26.57 kB). It is now 51.07 kB, so the precache of elementum.life grows by 23.9 KiB. To stop it: one line in `vite.config.js`, `globIgnores: ['**/DevBar-*.js']` under `workbox` (not my file).
- The production build now carries `assets/dataVarMap.generated-<hash>.json` (840 kB, 123 kB gzip). No reader's page asks for it.
- `npm run check` was not run by me: Phase 3 is changing it. `npx eslint .` is 0 errors (86 warnings, none in my files).
- The third sweep run was cut by a page reload at 12:33 UTC, when a git command of the director's rewrote `DevBar.jsx` and `devtools.js` under the dev server. The sweep now loads and seeds again when a page loses its dev hooks, and says so under Notes.
