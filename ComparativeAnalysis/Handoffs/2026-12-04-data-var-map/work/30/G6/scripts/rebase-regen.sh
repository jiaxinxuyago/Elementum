#!/bin/bash
# run by git rebase --exec after each picked commit: the generated files of the map and the content file written again by
# their tools, and the commit amended if anything changed. Stops (exit 1) when a tool fails.
cd "$(git rev-parse --show-toplevel)/Elementum_App" || exit 1
node tools/build-data-var-map.mjs > /dev/null || exit 1
node tools/build-template-twins.mjs > /dev/null || exit 1
node tools/build-data-var-map.mjs > /dev/null || exit 1
node tools/build-data-var-map.mjs --check > /dev/null || exit 1
node tools/build-reading-content.mjs > /dev/null || exit 1
cd .. && git add -A && if ! git diff --cached --quiet; then git commit -q --amend --no-edit && echo "regen amended $(git log -1 --format='%h %s' | cut -c1-70)"; else echo "regen clean $(git log -1 --format='%h %s' | cut -c1-70)"; fi
