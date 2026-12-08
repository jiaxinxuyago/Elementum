#!/bin/bash
# B26 R4: pick one commit of a batch onto the stack. Hand-kept files come from the commit (variables.json merged
# record by record, station JSON and tools as git merges them, a conflict there stops the script). Every generated
# file is put back to HEAD's and then written again by the tools, never merged by hand.
#   pick.sh <worktree root> <commit> <log name>
set -u
W="$1"; C="$2"; NAME="$3"; HERE=$(cd "$(dirname "$0")" && pwd); L="$HERE/../logs"; mkdir -p "$L"
cd "$W" || exit 1
[ -z "$(git status --porcelain)" ] || { echo "the worktree is not clean"; exit 1; }
hand() { case "$1" in
  Elementum_App/tools/*) return 0;;
  Reading/Database/datamap/variables.json|Reading/Database/datamap/axes.json|Reading/Database/datamap/pages.json|Reading/Database/datamap/obsolete.json|Reading/Database/datamap/README.md) return 0;;
  Reading/Database/templates/by_axis/json/*.template.json) return 1;;
  Reading/Database/templates/by_axis/json/*.json) return 0;;
  *) return 1;; esac; }
git cherry-pick -n "$C" > "$L/$NAME-pick.log" 2>&1; echo "cherry-pick -n $C: exit $? ($(git status --porcelain | grep -c '^\(UU\|AA\|DU\|UD\|AU\|UA\)') paths in conflict)"
nh=0; ng=0
while read -r f; do
  if hand "$f"; then
    nh=$((nh+1))
    if [ "$f" = Reading/Database/datamap/variables.json ]; then node "$HERE/merge-records.mjs" "$W" "$C" || exit 1; git add "$f"
    elif git status --porcelain -- "$f" | grep -q '^\(UU\|AA\|DU\|UD\|AU\|UA\)'; then echo "CONFLICT in a hand-kept file: $f"; exit 1; fi
    echo "  hand-kept: $f"
  else
    ng=$((ng+1))
    if git cat-file -e "HEAD:$f" 2>/dev/null; then git checkout -q HEAD -- "$f"; else git rm -q -f --cached -- "$f" 2>/dev/null; rm -f -- "$f"; fi
  fi
done < <(git show --name-only --format= "$C")
echo "  $nh hand-kept files from the commit, $ng generated files put back to HEAD's for the tools to write"
[ -z "$(git status --porcelain | grep '^\(UU\|AA\|DU\|UD\|AU\|UA\)')" ] || { echo "a conflict is left"; git status --porcelain | grep '^\(UU\|AA\)'; exit 1; }
cd Elementum_App
step() { local n="$1"; shift; "$@" > "$L/$NAME-$n.log" 2>&1; local rc=$?; echo "  $n exit $rc: $(grep -E 'wrote|current|written again|agree|moved|✗' "$L/$NAME-$n.log" | tail -1 | cut -c1-150)"; return $rc; }
step map1 node tools/build-data-var-map.mjs || exit 1
step twin node tools/build-template-twins.mjs || exit 1
step map2 node tools/build-data-var-map.mjs || exit 1
step map3 node tools/build-data-var-map.mjs || exit 1
step map-check node tools/build-data-var-map.mjs --check || exit 1
step content node tools/build-reading-content.mjs || exit 1
step content-check node tools/build-reading-content.mjs --check || exit 1
step lock-check node tools/datamap/lockBase.mjs --check || exit 1
step sync-check node tools/sync-md-to-station.mjs --check || exit 1
cd "$W" && git add -A && git commit -q -C "$C" && echo "  committed $(git rev-parse --short HEAD): $(git log -1 --format=%s | cut -c1-90)"
