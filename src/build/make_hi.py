"""Builds ../data_hi.js: Hindi goals, unit titles and lesson explanations, loaded only for Hindi learners."""
import json, pathlib, glob, importlib
import path_hi
b = pathlib.Path(__file__).parent
L = {}
for f in sorted(glob.glob(str(b / 'lessons_hi_*.py'))):
    m = importlib.import_module(pathlib.Path(f).stem)
    L.update(m.L)
# the same lesson can also be opened from the library (lib:course:index): give it the same Hindi text
raw = (b.parent / 'data.js').read_text(); D = json.loads(raw[raw.index('{'):raw.rindex('}') + 1])
for l in D['path']:
    if l['code'] in L and l['refs']:
        c, i = l['refs'][0]; L.setdefault(f'lib:{c}:{i}', L[l['code']])
out = {'goal': path_hi.GOALS, 'units': path_hi.UNITS, 'rev': path_hi.REV_HI, 'L': L}
(b.parent / 'data_hi.js').write_text('window.DATA_BN=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';')
print('hindi lessons', len(L))
