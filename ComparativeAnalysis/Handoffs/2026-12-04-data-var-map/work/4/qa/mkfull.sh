#!/bin/bash
# mkfull.sh <name> : a fuller scratch copy, enough for every writer of build-data-var-map.mjs.
set -e
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/qa4
D=$S/$1
rm -rf "$D"
mkdir -p "$D/Elementum_App/tools" "$D/Elementum_App/src/components/dev" "$D/Reading/Database" "$D/Reading/Documents"
cd /home/user/elementum
cp Elementum_App/tools/build-template-twins.mjs Elementum_App/tools/build-data-var-map.mjs "$D/Elementum_App/tools/"
cp -r Elementum_App/tools/datamap "$D/Elementum_App/tools/"
cp Elementum_App/package.json "$D/Elementum_App/"
ln -s /home/user/elementum/Elementum_App/node_modules "$D/Elementum_App/node_modules"
cp Elementum_App/src/components/dev/dataVarMap.generated.json "$D/Elementum_App/src/components/dev/"
cp -r Reading/Database/templates Reading/Database/datamap "$D/Reading/Database/"
cp Reading/Database/REA_03_generation_schema.xlsx "$D/Reading/Database/"
cp Reading/Documents/REA_0*.md "$D/Reading/Documents/"
echo "$D"
