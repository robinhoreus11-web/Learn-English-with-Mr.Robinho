import json,sys
sys.path.insert(0,'.')
from curriculum import U,L,MAP
courses=json.load(open('courses.json'))
# A1–A2 foundation course (original lessons), also shown in the free library
from foundation_a1 import A1
from foundation_a2a import A2a
from foundation_a2b import A2b
F=A1+A2a+A2b
qz=[]
for l in F:
    for e in l['ex']:
        if e['t']=='mc' and len(qz)<12 and l['code'].endswith(('.2','.3')) and len(e['o'])==3:
            qz.append({'q':e['q'],'o':e['o'],'c':e['c'],'id':'c-foundation-q%02d'%(len(qz)+1)}); break
courses.insert(1,{'id':'c-foundation','title':'الأساسيات من A1 إلى A2','title_en':'Foundations A1–A2','desc':'38 درسًا للمبتدئين: التحية، والروتين، والمدينة، والماضي، والمقارنة، والخطط، والقواعد والنصائح — بمواقف من الخليج ومصر والفنادق.','desc_en':'38 beginner lessons: greetings, routines, the town, the past, comparing, plans, rules and advice.','cover':'overview','quiz':qz,'lessons':F})
for i,l in enumerate(F,1):
    assert l['code'] not in MAP or l['code'] in ('A2.1.2','A2.1.4'), l['code']
    MAP[l['code']]=[('c-foundation',i)]
# B1–C2 lessons written for the gaps in the path ("coming soon"), also shown in the free library
import glob,importlib,pathlib,re
ADV=[]
for f in sorted(glob.glob('advanced_[bc][12]*.py')):
    m=importlib.import_module(pathlib.Path(f).stem)
    ADV+= [x for v in vars(m).values() if isinstance(v,list) and v and isinstance(v[0],dict) and 'code' in v[0] for x in v]
ADV.sort(key=lambda l:[int(x) if x.isdigit() else x for x in re.split(r'[.]',l['code'])])
if ADV:
    courses.insert(2,{'id':'c-advanced','title':'المسار المتقدم من B1 إلى C2','title_en':'Advanced path B1–C2','desc':'دروس أصلية تكمّل مسارك من B1 حتى C2: قصص، وعمل، ونقاش، وأسلوب.','desc_en':'Original lessons that complete your path from B1 to C2: stories, work, debate and style.','cover':'overview','quiz':[],'lessons':ADV})
    for i,l in enumerate(ADV,1):
        assert l['code'] not in MAP, ('already has a lesson', l['code'])
        MAP[l['code']]=[('c-advanced',i)]
# explanations for the older exercises that had none
from old_why import WHY as OLD_WHY
for c in courses:
    for les in c['lessons']:
        for i, e in enumerate(les.get('ex') or []):
            k = f"{c['id'][2:5]}.{les.get('id')}.{i}"
            if not (e.get('why') or '').strip() and k in OLD_WHY: e['why'] = OLD_WHY[k]
# pronunciation course (library only)
from pron_course import COURSE as PRON_COURSE
courses.insert(3 if ADV else 2, PRON_COURSE)
# the older course lessons and quizzes were written with the right answer first: give every question a varied,
# stable position (the foundation and B1–C2 lessons already do this when they are written)
import hashlib
def mixq(qq, salt):
    if not isinstance(qq.get('o'), list) or not isinstance(qq.get('c'), int) or qq.get('tf'): return
    right = qq['o'][qq['c']]; wrong = [o for i, o in enumerate(qq['o']) if i != qq['c']]
    k = int(hashlib.md5((salt + '|' + qq.get('q', '')).encode()).hexdigest(), 16) % (len(wrong) + 1)
    qq['o'] = wrong[:k] + [right] + wrong[k:]; qq['c'] = qq['o'].index(right)
for c in courses:
    if c['id'] in ('c-foundation', 'c-advanced', 'c-pron'): continue
    for les in c['lessons']:
        for e in (les.get('ex') or []) + ((les.get('lis') or {}).get('q') or []):
            if e.get('t', 'mc') == 'mc': mixq(e, c['id'] + les.get('id', ''))
    for q in c.get('quiz') or []: mixq(q, c['id'])
# practice blocks in the older lessons printed the answer right after the question ("→ saw"): keep it, but hidden
# (‖answer‖ is shown blurred until the learner taps it), so they try first
import re as _re
def hide_answers(body):
    out=[];prac=False
    for line in body.split('\n'):
        if _re.match(r'^#+\s',line): prac=bool(_re.match(r'(?i)^#+\s*(practice|try it|exercise|your turn|quick check|check)',line))
        elif prac and '‖' not in line:
            m=_re.match(r'^(.*\?)\s*\(([^()]+)\)\s*$',line)
            if m: line=f'{m.group(1)} ‖{m.group(2)}‖'
            else:
                m=_re.match(r'^(.*?\S)\s*(?:→|->)\s*([^→]+?)\s*$',line)
                if m and ('___' in m.group(1) or '?' in m.group(1) or '"' in m.group(1)): line=f'{m.group(1)} → ‖{m.group(2)}‖'
        out.append(line)
    return '\n'.join(out)
for c in courses:
    if c['id'] in ('c-foundation','c-advanced','c-pron'): continue
    for les in c['lessons']:
        if les.get('body'): les['body']=hide_answers(les['body'])
cid={c['id']:c for c in courses}
for l in L:
    refs=MAP.get(l['code'],[])
    l['refs']=[[c,i-1] for c,i in refs]
used={(c,i) for v in MAP.values() for c,i in v}
lib=[]
for c in courses:
    lib.append({'quiz':c.get('quiz',[]),'id':c['id'],'title':c['title'],'title_en':c['title_en'],'desc':c.get('desc',''),'desc_en':c.get('desc_en',''),'cover':c.get('cover',''),'lessons':c['lessons']})
data={'units':U,'path':L,'lib':lib}
js='window.RB_DATA='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';'
open('../data.js','w').write(js)
ready=sum(1 for l in L if l['refs'])
print('lessons',len(L),'ready',ready,'bytes',len(js))
unused=[(c['id'],i+1) for c in courses for i in range(len(c['lessons'])) if (c['id'],i+1) not in used and c['id'] not in('c-hotel','c-ielts','c-overview','c-pron')]
print('unused core-lib lessons',unused)
