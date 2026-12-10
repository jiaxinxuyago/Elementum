#!/bin/bash
# a stop of the rebase: a generated file takes the picked commit's side (the exec step writes it again by tool). A hand
# kept file stops here for a person.
cd "$(git rev-parse --show-toplevel)"
hand=0
for f in $(git diff --name-only --diff-filter=U); do
  case "$f" in
    Elementum_App/src/components/dev/dataVarMap.generated.json|Reading/Database/REA_03_generation_schema.xlsx|Reading/Database/datamap/_generated.json|Reading/Database/datamap/_recount.json|Reading/Database/templates/_written_files.json|Reading/Database/templates/by_axis/md/_sync_base.json|Reading/Documents/REA_0*|Reading/Database/templates/by_variable/*|Reading/Database/templates/by_axis/*/README.md|Reading/Database/templates/by_axis/md/*|*.template.json|Elementum_App/src/content/reading-content*.json)
      git checkout --theirs -- "$f" && git add -- "$f" && echo "generated, the commit's side: $f";;
    *) echo "HAND KEPT, stop: $f"; hand=1;;
  esac
done
exit $hand
