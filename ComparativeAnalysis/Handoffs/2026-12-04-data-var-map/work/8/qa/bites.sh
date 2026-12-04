#!/bin/bash
# The bite tests of tools/qa-schema-static.mjs, run in a scratch copy of the repo (never in the repo).
# Usage: bash bites.sh <scratch copy root> [the tool to try]   (the copy holds Elementum_App and Reading/Database, node_modules linked)
T="$1"; TOOL="${2:-/home/user/elementum/Elementum_App/tools/qa-schema-static.mjs}"; cd "$T/Elementum_App" || exit 2
cp "$TOOL" tools/
rm -rf "$T/_keep"; cp -r src "$T/_keep"
t() { echo; echo "=== $1"; node tools/qa-schema-static.mjs $3 | grep -v "^$" | cut -c1-360 | head -${2:-3}; echo "exit ${PIPESTATUS[0]}"; rm -rf src; cp -r "$T/_keep" src; }
echo "=== the copy as it is"; node tools/qa-schema-static.mjs | cut -c1-200; echo "exit ${PIPESTATUS[0]}"
sed -i 's/className="lc-board lc-boardv"/className="lc-brd lc-boardv"/; s/className="lc-board"/className="lc-brd"/' src/components/journey/ChaptersViews.jsx
t "1. a class a page signal uses, renamed in the component that sets it: lc-board in ChaptersViews.jsx (the css rule is left)" 6
sed -i 's/className="dmr-ground"/className="dmr-floor"/' src/components/journey/RunSequence.jsx
t "2. a class only a field path uses: dmr-ground in RunSequence.jsx" 3
sed -i "s/'app-codex', /'app-book', /" src/App.jsx; t "3. a route renamed in FLOW of App.jsx: app-codex" 3
sed -i 's/data-screen="run"/data-screen="running"/' src/components/journey/JourneyStage.jsx; t "4. a journey screen renamed: run" 3
sed -i 's/id="compat-fit"/id="compat-match"/' src/components/dashboard/tabs/CompatB1.jsx; t "5. a reader id renamed: compat-fit" 3
sed -i 's/id={`fn-\${elScreen.el}`}/id={`func-${elScreen.el}`}/' src/components/journey/JourneyStage.jsx; t "6. the fixed start of a reader id renamed: fn-" 2
sed -i 's/A small adjustment/One small change/g' src/components/ErrorBoundary.jsx; t "7. the words of a text test reworded: A small adjustment" 2
sed -i '167s/<section /<div /; 175s/<\/section>/<\/div>/' src/components/dashboard/almanac/AlmanacDayB1.jsx; t "8. a tag changed: section.alp becomes a div" 2
sed -i 's/aria-label="Sign in"/aria-label="Log in"/' src/components/dashboard/AuthModal.jsx; t "9. an attribute value reworded: aria-label Sign in" 2
sed -i 's/data-leaf={id}/data-reader={id}/' src/components/journey/V5Reader.jsx; t "10. what the tab itself reads: the reader loses data-leaf" 2
sed -i 's/ t-\${/ tt-${/' src/components/journey/MergedViews.jsx src/components/journey/LadderViews.jsx; t "11. a class built from parts, the fixed start renamed: t-" 3
sed -i "s/k: 'who'/k: 'me'/g" src/components/journey/MergedViews.jsx src/components/journey/LadderViews.jsx; t "12. a class built from parts, the value renamed: who of the story cards" 2
sed -i 's/alp-work w\${n}/alp-work v${n}/' src/components/dashboard/almanac/AlmanacDayB1.jsx src/components/dashboard/almanac/AlmanacMonthB1.jsx; t "13. a class built over a list, the fixed start renamed: w1 w2 w3" 3
sed -i "s/group: 'years'/group: 'yearly'/" src/components/journey/DepthViews.jsx; t "14. a whole class from a value: years of the Stars pages" 2
sed -i "s/The meetings/The crossings/g" src/components/dashboard/almanac/AlmanacYearB2.jsx; t "15. a part name reworded where another file still has the word: a note, not a fault" 2
sed -i 's/{round + 1} of {ROUNDS.length}/Question {round + 1}/' src/components/dashboard/ChartResonanceScreen.jsx; t "16. words beside a value reworded: N of 3 of the hour finder" 2
sed -i '50s/^/<<</' src/components/ErrorBoundary.jsx; t "17. a file that does not parse" 2
sed -i 's/className="lc-board lc-boardv"/className="lc-brd lc-boardv"/; s/className="lc-board"/className="lc-brd"/' src/components/journey/ChaptersViews.jsx
export GIT_DIR=/home/user/elementum/.git; t "18. --blame names the file the class was last in (history read from the real repo, nothing written)" 1 --blame; unset GIT_DIR
# The three renames of the buddy check, finding S2: a class set in more than one file, renamed in the file of one page alone.
perl -pi -e 's/(?<![\w-])alp-work(?![\w-])/alp-wrk/g' src/components/dashboard/almanac/AlmanacMonthB1.jsx; t "S2a. alp-work renamed in AlmanacMonthB1.jsx alone (AlmanacDayB1.jsx still sets it)" 4
perl -pi -e 's/(?<![\w-])adb(?![\w-])/adbx/g' src/components/dashboard/almanac/AlmanacDayB1.jsx; t "S2b. adb renamed in AlmanacDayB1.jsx alone (AlmanacMonthB1.jsx still sets it)" 2
perl -pi -e 's/(?<![\w-])dpp-page(?![\w-])/dpp-pg/g' src/components/journey/DepthViews.jsx; echo; echo "pages named after S2c: $(node tools/qa-schema-static.mjs | grep -c '^FAIL')"; t "S2c. dpp-page renamed in DepthViews.jsx alone (ChaptersViews.jsx and the default of paperFit.jsx still set it)" 3
echo; echo "=== the copy restored"; node tools/qa-schema-static.mjs | cut -c1-60; echo "exit ${PIPESTATUS[0]}"; rm -rf "$T/_keep"
