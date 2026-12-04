import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import lib, p_vars
for m in ('p_year','p_profile','p_upgrade','p_fallback'):
    try: __import__(m)
    except ModuleNotFoundError as e:
        if m in str(e): print('not written yet:',m)
        else: raise
errs=lib.build()
sys.exit(1 if errs else 0)
