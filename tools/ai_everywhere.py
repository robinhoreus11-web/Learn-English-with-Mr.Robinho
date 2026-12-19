"""19 Dec 2026, one-off, already applied: AI in every section (rb-coach.js) and on the book, novel and story pages (rb-shadowing-ai.js)."""
import re
def edit(p,rs):
    s=open(p,encoding='utf-8').read()
    for a,b in rs:
        assert s.count(a)==1,(p,a[:70],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
m="\n/* ---------- every dialogue, podcast"
edit('rb-coach.js',[(m,open('/tmp/every.js',encoding='utf-8').read()+m),("shadowBtns=()=>{writers();","shadowBtns=()=>{writers();everywhere();")])
s=open('rb-shadowing-ai.js',encoding='utf-8').read().rstrip();assert s.endswith('})();')
open('rb-shadowing-ai.js','w',encoding='utf-8').write(s[:-5]+open('/tmp/page.js',encoding='utf-8').read()+'})();\n')
for p in('index.html','beta.html'):edit(p,[("rb-coach.js?v=8","rb-coach.js?v=9")])
for p in('rb-shadowing.html','rb-shadowing.beta.html'):edit(p,[("rb-shadowing-ai.js?v=4","rb-shadowing-ai.js?v=5")])
for p in('learn-through-books/study.html','novels/index.html','novels/index.beta.html','story-listening/index.html'):
    s=open(p,encoding='utf-8').read();a=re.search(r'<script[^>]*src="\.\./rb-i18n[^>]*></script>',s);assert a,p
    s=s[:a.end()]+'<script defer src="../rb-shadowing-ai.js?v=5"></script>'+s[a.end():];open(p,'w',encoding='utf-8').write(s)
edit('story-listening/index.html',[("لا يطلب الكورس إذن الميكروفون ولا يسجّلك.","المايك بيفتح بس لو دوست «سجّل» في كارت المدرب.")])
