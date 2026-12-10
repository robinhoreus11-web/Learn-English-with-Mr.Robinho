"""Checks every Bengali lesson against the lesson it translates: same number of words, exercises and options,
no Arabic letters, nothing empty. Run after make_data.py."""
import json, re, sys, glob, importlib, pathlib
b = pathlib.Path(__file__).parent
raw = (b.parent / 'data.js').read_text()
D = json.loads(raw[raw.index('{'):raw.rindex('}') + 1])
lib = {c['id']: c for c in D['lib']}
path = {l['code']: l for l in D['path']}
def lesson(code):
    if code.startswith('lib:'):
        _, c, i = code.split(':'); return lib[c]['lessons'][int(i)]
    l = path[code]
    if not l['refs']: return None
    c, i = l['refs'][0]; return lib[c]['lessons'][i]
AR = re.compile('[؀-ۿ]'); BN = re.compile('[ঀ-৿]')
bad = 0; n = 0
for f in sorted(glob.glob(str(b / 'lessons_bn_*.py'))):
    m = importlib.import_module(pathlib.Path(f).stem)
    for code, t in m.L.items():
        n += 1; L = lesson(code)
        def err(x):
            global bad; bad += 1; print(code, x)
        if not L: err('no such ready lesson'); continue
        txt = json.dumps(t, ensure_ascii=False)
        if AR.search(txt): err('Arabic letters inside Bengali')
        for k in ('title', 'body', 'task'):
            if not t.get(k) or not BN.search(t[k]): err('missing/empty ' + k)
        if len(t.get('vocab', [])) != len(L.get('vocab', [])): err(f"vocab {len(t.get('vocab', []))} != {len(L.get('vocab', []))}")
        if len(t.get('why', [])) != len(L.get('ex', [])): err(f"why {len(t.get('why', []))} != {len(L.get('ex', []))}")
        for i, e in enumerate(L.get('ex', [])):
            if any(AR.search(o) for o in e.get('o', [])) and str(i) not in map(str, t.get('o', {})): err(f'ex {i} has Arabic options, no Bengali')
            if AR.search(e.get('q', '')) and str(i) not in map(str, t.get('q', {})): err(f'ex {i} has an Arabic question, no Bengali')
        for i, o in t.get('o', {}).items():
            if len(o) != len(L['ex'][int(i)]['o']): err(f'ex {i} option count')
print(f'{n} Bengali lessons checked, {bad} problems')
sys.exit(1 if bad else 0)
