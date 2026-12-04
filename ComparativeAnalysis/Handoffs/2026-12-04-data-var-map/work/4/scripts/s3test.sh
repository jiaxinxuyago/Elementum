#!/bin/bash
# S3: the twin tool with a broken map, in a scratch copy.
SRC=/home/user/elementum; R=$1
mk() { rm -rf $R; mkdir -p $R/Elementum_App/tools $R/Reading/Database $R/Reading/Documents; cp $SRC/Elementum_App/tools/build-template-twins.mjs $R/Elementum_App/tools/; cp -r $SRC/Elementum_App/tools/datamap $R/Elementum_App/tools/; cp -r $SRC/Reading/Database/templates $SRC/Reading/Database/datamap $R/Reading/Database/; cp $SRC/Reading/Documents/REA_16_The_Voice.md $R/Reading/Documents/; }
hash() { (cd $R/Reading/Database/templates/$1 && find . -type f | sort | xargs sha256sum | sha256sum | cut -c1-12); }
run() { name=$1; (cd $R/Elementum_App && node tools/build-template-twins.mjs > $R/out.txt 2> $R/err.txt; echo $? > $R/code.txt)
  echo "== $name: exit $(cat $R/code.txt). by_axis/json $(hash by_axis/json) (before $J0). twins $(find $R/Reading/Database/templates/by_axis/md -name '*.md' ! -name README.md ! -name '_*' | wc -l), pivots $(grep -l '"axes"' $R/Reading/Database/templates/by_variable/json/*.json | wc -l), pivots with a block $(grep -l '"map"' $(grep -l '"axes"' $R/Reading/Database/templates/by_variable/json/*.json) | wc -l), records $(grep -L '"axes"' $R/Reading/Database/templates/by_variable/json/*.json | wc -l), corpus_review $(test -s $R/Reading/Database/templates/corpus_review.html && echo yes)"
  echo "   stderr lines: $(wc -l < $R/err.txt). $(head -c 420 $R/err.txt | sed "s#$R/##g")"; }
mk; J0=$(hash by_axis/json); run "sound map"
mk; node -e "const fs=require('fs');const p='$R/Reading/Database/datamap/axes.json';const j=JSON.parse(fs.readFileSync(p));j.axes.find(a=>a.id==='SOLAR_TERM').new_axis_tier='to_home';fs.writeFileSync(p,JSON.stringify(j,null,2))"; run "fails the loader's checks (a tier changed by hand)"
mk; rm $R/Reading/Database/datamap/pages.json; run "one source file missing"
mk; echo '{ "axes": [' > $R/Reading/Database/datamap/axes.json; run "a source file that is not JSON"
mk; rm -rf $R/Reading/Database/datamap; run "no source at all"
mk; rm $R/Elementum_App/tools/datamap/load.mjs; echo '{ "axes": [' > $R/Reading/Database/datamap/axes.json; run "no loader, and a source file that is not JSON"
mk; rm $R/Elementum_App/tools/datamap/load.mjs; run "no loader, sound map"
rm -rf $R
