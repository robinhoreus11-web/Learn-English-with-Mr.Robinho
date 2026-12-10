# Bengali text of the B1–C2 lessons (written together with the Arabic in advanced_*.py).
import glob, importlib, pathlib
for f in sorted(glob.glob(str(pathlib.Path(__file__).parent / 'advanced_[bc][12]*.py'))):
    importlib.import_module(pathlib.Path(f).stem)
from advanced_kit import BN as L
