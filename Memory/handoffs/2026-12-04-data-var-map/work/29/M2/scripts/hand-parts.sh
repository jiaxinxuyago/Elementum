#!/bin/bash
# hand-parts.sh: the hand part of REA_01 and REA_03 (every line outside the GENERATED marks) on main, G4, G5 and the stack (work tree).
cd /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wtM2
strip() { awk '/<!-- GENERATED:.* START -->/{g=1; print; next} /<!-- GENERATED:.* END -->/{g=0} !g'; }
for f in Reading/Documents/REA_01_Archetype_System.md Reading/Documents/REA_03_Reading_Generation_Schema.md; do
  for r in origin/main a93590a3 9cd19836; do echo "$(git show $r:$f | strip | sha1sum | cut -c1-12) $r $(basename $f)"; done
  echo "$(strip < $f | sha1sum | cut -c1-12) stack $(basename $f)"
done
