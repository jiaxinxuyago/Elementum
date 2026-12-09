#!/bin/bash
# finish.sh <commit>: commit the settled pick with the batch commit's own message, author and date.
# An empty pick is not committed: it says so.
set -u
C=$1
if [ -n "$(git diff --name-only --diff-filter=U)" ]; then echo "unmerged files left"; exit 1; fi
if git diff --cached --quiet; then echo "EMPTY after the generated files went back: $C not committed"; git cherry-pick --quit 2>/dev/null; exit 0; fi
git commit -q -C "$C" && git log -1 --format='%h %s'
git cherry-pick --quit 2>/dev/null; true
