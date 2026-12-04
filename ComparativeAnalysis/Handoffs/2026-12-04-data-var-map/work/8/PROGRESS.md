# Work 8 ledger (B2 static guard, B8 pages not walked)

- 1. Read backlog, FINAL_CHECK, QA3, schemaPage.js, the sweep, brief 3 and 6. Started.
- 2. Design settled: AST index of src with espree (0.33 s for 176 files), routes by evaluating FLOW out of App.jsx, reader ids from id= on components that pass to data-leaf, text by regex over strings. Writing Elementum_App/tools/qa-schema-static.mjs.
- 3. Guard written: Elementum_App/tools/qa-schema-static.mjs. Real tree: exit 0, 0 missing, 0 field warnings, 1.0 s. Next: bite tests in scratch copy t2, then eslint, then B8.
