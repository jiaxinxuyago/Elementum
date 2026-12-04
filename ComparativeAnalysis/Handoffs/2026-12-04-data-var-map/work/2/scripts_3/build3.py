import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib3, defs_vars, p_almanac
try:
    import p_compat
except ImportError: pass
errs, pages, trace = lib3.build()
print('pages', len(pages), 'fields', sum(len(p['fields']) for p in pages), 'trace', len(trace), 'needed vars', len(lib3.NEED))
for e in errs: print('ERR', e)
print('errors', len(errs))
