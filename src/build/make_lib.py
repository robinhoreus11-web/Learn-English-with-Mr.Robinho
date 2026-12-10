# Adds the graded free-library readings (public-domain retellings) to ../lib.js. Safe to run again.
import json, re, sys
sys.path.insert(0, '.')
from lib_open_a import OPEN_A
from lib_open_b import OPEN_B
p = '../lib.js'
s = open(p).read()
pre = 'window.RB_LIB='
d = json.loads(s[len(pre):].rstrip().rstrip(';'))
T = [x for x in d['reading']['texts'] if not x['id'].startswith('o-')]
for x in OPEN_A + OPEN_B:
    x = dict(x)
    x.setdefault('series', None); x.setdefault('ch', None)
    x['track'] = 'graded'
    n = sum(len(re.findall(r"[A-Za-z']+", para)) for para in x['paras'])
    x['words'] = n; x['min'] = max(1, round(n / 130))
    T.append(x)
import hashlib
def mix(qq):
    """Put the right answer in a varied, stable position (True/False questions keep TRUE, FALSE, NOT GIVEN order)."""
    right = qq['o'][qq['c']]
    if qq.get('tf'):
        opts = ['TRUE', 'FALSE', 'NOT GIVEN']
    else:
        wrong = [o for i, o in enumerate(qq['o']) if i != qq['c']]
        k = int(hashlib.md5(qq['q'].encode()).hexdigest(), 16) % (len(wrong) + 1)
        opts = wrong[:k] + [right] + wrong[k:]
    qq['o'] = opts; qq['c'] = opts.index(right)
for x in T:
    for qq in x.get('q', []):
        mix(qq)
# listening quizzes were written with the right answer first: give them varied, stable positions too
def walk(o):
    if isinstance(o, dict):
        if isinstance(o.get('o'), list) and isinstance(o.get('c'), int) and 'q' in o and not o.get('_mixed'):
            mix(o); o['_mixed'] = 1
        for v in o.values(): walk(v)
    elif isinstance(o, list):
        for v in o: walk(v)
walk(d['listening'])
d['reading']['texts'] = T
# (library version is not bumped: lib.js is loaded with the build stamp, so browsers always get the new file)
open(p, 'w').write(pre + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';')
print('reading texts', len(T), 'graded', sum(1 for x in T if x['track'] == 'graded'))
