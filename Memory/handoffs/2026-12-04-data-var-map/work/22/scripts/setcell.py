#!/usr/bin/env python3
# setcell.py <md file> <key> <new cell text, already in md encoding>: replace the Words cell of the row of <key>
import sys, re
md, key, cell = sys.argv[1], sys.argv[2], sys.argv[3]
lines = open(md, encoding='utf-8').read().split('\n')
want = '| `' + key.replace('|', '\\|') + '` | '
hits = [i for i, l in enumerate(lines) if l.startswith(want)]
assert len(hits) == 1, (key, len(hits))
lines[hits[0]] = want + cell + ' |'
open(md, 'w', encoding='utf-8').write('\n'.join(lines))
print('set', md.split('by_axis/md/')[-1], key)
