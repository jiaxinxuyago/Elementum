#!/bin/bash
# scratch probes of the checker, never committed. One build at a time.
S=/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad
R=$S/chkL0/scr; A=$R/Elementum_App; L=$S/chkL0/logs
reset() { git -C $R checkout -q -- . ; }
build() { (cd $A && npm run build > $L/scr-$1-build.log 2>&1; echo "rc=$?" >> $L/scr-$1-build.log; rm -rf $S/chkL0/dist-scr-$1; cp -r dist $S/chkL0/dist-scr-$1); }
K2='import { unit as __qU } from "./readingContentLoader.js";\nglobalThis.__probeK2 = __qU("STEM.archetype_name", "甲");'
EAG='import { unit as __qE } from "../../content/readingContentEager.js";\nglobalThis.__probeW = __qE("STEM.archetype_name", "甲");'
OLD() { python3 - "$A/vite.config.js" <<'PY'
import re,sys
p=sys.argv[1]; s=open(p,encoding='utf8').read()
i=s.index('        codeSplitting: {'); j=s.index('        },\n      },\n    },', i)
new="""        manualChunks(id) {
          if (/[\\\\/]src[\\\\/]content[\\\\/]reading-content\\.json(\\?.*)?$/.test(id)) return 'reading-content';
          if (/[\\\\/]src[\\\\/]content[\\\\/](k2|archetypeSource|domains|positions|pairs|depthChaptersEnergy|depth|depthStars|almanac|dmPools)\\.js$/.test(id)) return 'content';
          return undefined;
"""
s=s[:i]+new+s[j:]
open(p,'w',encoding='utf8').write(s)
PY
}
# S1: new rule, k2 reads the loader, Welcome reads the early slice
reset; printf "$K2\n" >> $A/src/content/k2.js; printf "$EAG\n" >> $A/src/components/onboarding/WelcomeScreen.jsx; build s1
# S2: the old manualChunks function, same probes
OLD; build s2
# S3: new rule, a first-paint file reads the loader itself
reset; printf 'import { unit as __qL } from "../../content/readingContentLoader.js";\nglobalThis.__probeW = __qL("STEM.archetype_name", "甲");\n' >> $A/src/components/onboarding/WelcomeScreen.jsx; build s3
# S4: new rule, k2 reads the JSON by a named import (no loader)
reset; printf 'import { variables as __qV } from "./reading-content.json";\nglobalThis.__probeK2 = __qV["STEM.archetype_name"];\n' >> $A/src/content/k2.js; build s4
# S5: old rule, k2 reads the loader, NO first screen reads the early slice
reset; printf "$K2\n" >> $A/src/content/k2.js; OLD; build s5
reset; git -C $R status --short > $L/scr-status-end.log
echo done > $L/scr.done
