# F18 progress ledger (folder 17)

- Worktree wt17 at origin/main 225dc4b. node_modules linked.
- Read the seven-section page's marks. One component, `Taichi.jsx` (`Taichi`, `WithTaichi`), an inline SVG (no file asset). The light half marked for a Yang stem, the dark half for a Yin stem (YIN table in Taichi.jsx).
  - Element line (MergedViews.jsx:123): one `<Taichi size={18} className="dmp-tai">` before the whole line, not beside the word Yang/Yin inside it. Placement: `.dmp-elline` inline-flex, align-items center, gap 6px, and `.dmp-lit .dmp-tai` margin-right 6px (merged.css:438, :441).
  - Overview (MergedViews.jsx:134) and edge line (:178): `<WithTaichi>` puts a size 14 mark before each word Yin or Yang, the pair kept on one line (`.tai-word`, merged.css:481).
  - Same text sources on both pages: overview is STEM_CARD_DATA identity.overview (guided page 1), edge is DM_READING edge and the element line is STEM_LADDER element_line (guided page 2, dmr-pline). Checked JourneyStage.jsx:999.
  - Every stem's element line, overview and edge line writes Yin or Yang as a word (10 of 10 each).
