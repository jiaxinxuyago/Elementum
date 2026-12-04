import sys,glob,os,importlib,shutil
sys.path.insert(0,os.path.dirname(__file__))
import lib
for f in ['p_firstrun','p_revelation','p_catalogue','p_daymaster','p_dm','p_energy','p_misc']:
    if os.path.exists(os.path.join(os.path.dirname(__file__),f+'.py')): importlib.import_module(f)
errs=lib.build()
import obsolete
d=lib.OUT+'scripts_1/'; os.makedirs(d,exist_ok=True)
here=os.path.dirname(os.path.abspath(__file__))
if os.path.abspath(d)!=here:
    for f in glob.glob(here+'/*.py'): shutil.copy(f,d)
