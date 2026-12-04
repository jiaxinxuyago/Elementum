#!/bin/bash
# mkcopy.sh <name> : a scratch copy of the parts of the repo the twin tool and the map tool touch.
# Layout kept (Elementum_App/tools, Reading/Database, Reading/Documents) so each tool's own
# relative paths land inside the copy and never in the real tree.
set -e
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa4
D=$S/$1
rm -rf "$D"
mkdir -p "$D/Elementum_App/tools" "$D/Reading/Database" "$D/Reading/Documents"
cd /home/user/elementum
cp Elementum_App/tools/build-template-twins.mjs Elementum_App/tools/build-data-var-map.mjs "$D/Elementum_App/tools/"
cp -r Elementum_App/tools/datamap "$D/Elementum_App/tools/"
cp -r Reading/Database/templates Reading/Database/datamap "$D/Reading/Database/"
echo "$D"
