"""Builds ../data_bn.js: Bengali goals, unit titles and lesson explanations, loaded only for Bengali learners."""
import json, pathlib, glob, importlib
import path_bn
b = pathlib.Path(__file__).parent
L = {}
for f in sorted(glob.glob(str(b / 'lessons_bn_*.py'))):
    m = importlib.import_module(pathlib.Path(f).stem)
    L.update(m.L)
out = {'goal': path_bn.GOALS, 'units': path_bn.UNITS, 'rev': path_bn.REV_BN, 'L': L}
(b.parent / 'data_bn.js').write_text('window.DATA_BN=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';')
print('bengali lessons', len(L))
