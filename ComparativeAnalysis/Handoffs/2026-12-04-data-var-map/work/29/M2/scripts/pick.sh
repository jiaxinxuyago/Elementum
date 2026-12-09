#!/bin/bash
# pick.sh <commit>: cherry-pick one batch commit onto the stack without committing, then put every
# generated file the commit touched back to the stack's side (HEAD). Generated files are rebuilt by
# their tools after the batch has landed, never merged by hand. Prints what is left to settle.
# Run from the worktree root. Then: settle the unmerged hand kept files, `git add`, `finish.sh <commit>`.
set -u
C=$1
GEN='^Elementum_App/src/components/dev/dataVarMap\.generated\.json$|^Elementum_App/src/content/reading-content(\.eager|\.dev)?\.json$|^Reading/Database/datamap/_(generated|recount)\.json$|^Reading/Database/REA_03_generation_schema\.xlsx$|^Reading/Database/templates/_written_files\.json$|^Reading/Database/templates/corpus_review\.html$|^Reading/Database/templates/by_axis/md/|^Reading/Database/templates/by_variable/|^Reading/Database/templates/by_axis/json/(.*/)?(README\.md|00_AXES\.md|[^/]*\.template\.json)$|^Reading/Documents/REA_0(1|3|3A)_[^/]*\.md$'
git -c core.quotepath=false cherry-pick -n "$C" > /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/M2/pick.out 2>&1; echo "cherry-pick -n exit $?"
grep -c CONFLICT /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/M2/pick.out | sed 's/^/conflict lines: /'
n=0
git -c core.quotepath=false diff-tree --no-commit-id --name-only -r "$C" | grep -E "$GEN" > /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/M2/pick.gen
while IFS= read -r p; do
  if git cat-file -e "HEAD:$p" 2>/dev/null; then git checkout -q HEAD -- "$p"; else git rm -q -f --cached -- "$p" 2>/dev/null; rm -f -- "$p"; fi
  n=$((n+1))
done < /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/M2/pick.gen
echo "generated files put back to the stack's side: $n"
echo "unmerged (hand kept, to settle):"; git -c core.quotepath=false diff --name-only --diff-filter=U
echo "staged:"; git -c core.quotepath=false diff --cached --name-only | sed 's/^/  /'
