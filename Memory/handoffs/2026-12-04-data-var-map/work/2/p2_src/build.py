import sys, os, json, glob, runpy
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import lib
for f in sorted(glob.glob(os.path.join(HERE, 'v*.py'))) + sorted(glob.glob(os.path.join(HERE, 'p*.py'))):
    runpy.run_path(f)
W = lib.W
order = [p for p in lib.MINE if p in lib.OUT]
todo = [p for p in lib.MINE if p not in lib.OUT]
json.dump({'pages': [lib.OUT[p] for p in order]}, open(os.path.join(W, 'pages_2.json'), 'w'), ensure_ascii=False, indent=2)
json.dump({'variables': list(lib.NEEDED.values()), 'axes_needed': []}, open(os.path.join(W, 'vars_needed_2.json'), 'w'), ensure_ascii=False, indent=2)
json.dump({'trace': lib.TRACE}, open(os.path.join(W, 'trace_2.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
nf = sum(len(lib.OUT[p]['fields']) for p in order)
print('pages %d of %d, fields %d, trace rows %d, needed vars %d' % (len(order), len(lib.MINE), nf, len(lib.TRACE), len(lib.NEEDED)))
if todo: print('todo:', todo)
