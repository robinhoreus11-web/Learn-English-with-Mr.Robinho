"""AI inside the two existing sections: World podcasts (rb-world.js) and Shadowing (rb-shadowing*.html). One-off, already applied."""
import re
W='rb-world.js';s=open(W,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:80],s.count(a)); s=s.replace(a,b)
# repeat-after-it: whole sentences when we own the text; the turn is heard and checked
r("function piece(from) { pieceAt = Math.max(0, from); au.currentTime = pieceAt; stopAt = pieceAt + plen();",
  "let cueText = '', again = false;\n  const cueFrom = (t) => (E?.local && Array.isArray(E.cues) ? E.cues.find((c) => Number.isFinite(c[2]) && Number.isFinite(c[3]) && c[3] > t + .3) : null);\n  function piece(from) { const c = cueFrom(from); cueText = c ? c[1] : ''; pieceAt = Math.max(0, c ? c[2] : from); au.currentTime = pieceAt; stopAt = c ? c[3] : pieceAt + plen();")
r("wait = (plen() / (au.playbackRate || 1) + 1.5) * 1000;","wait = ((end - pieceAt) * (cueText ? 1.4 : 1) / (au.playbackRate || 1) + 1.5) * 1000;")
r("if (blob) { shSay('me'); await playBlob(blob); if (tok !== shTok || !shadow) return; }\n    piece(end);",
  """if (blob) {
      const heard = window.rbWorldAI ? window.rbWorldAI.turn(blob, cueText) : null;
      shSay('me'); await playBlob(blob); if (tok !== shTok || !shadow) return;
      const res = await heard; if (tok !== shTok || !shadow) return;
      const redo = !!res && res.score != null && res.score < 60 && !again; again = redo;      // one more try for a weak sentence, then go on
      if (res) { gap = setTimeout(() => { if (tok === shTok && shadow) piece(redo ? pieceAt : end); }, 2600); return; }
    }
    piece(end);""")
r("(the recording is never kept or sent)","(the recording goes to our server only to be written down, and is not kept)")
r("    compare(null);\n  }","    compare(null); window.rbWorldAI?.spoken(wav);\n  }")
r("  V.world = (s, id, at) => {","  window.rbWorld = { get E() { return E; }, get time() { return au.currentTime; }, M, quiet() { shadowOff(); au.pause(); selfStop(); } };\n  V.world = (s, id, at) => {")
# buttons
m=re.search(r"<button type=\"button\" data-wd=\"got\" data-i=\"\$\{i\}\"",s);assert m
s=s[:m.start()]+"<button type=\"button\" data-wai=\"why\" data-i=\"${i}\" aria-label=\"${L('ساعدني أفهمها', 'Help me understand it', 'বুঝতে সাহায্য করুন', 'समझने में मदद')}\">✨</button>"+s[m.start():]
m=re.search(r"<button type=\"button\" class=\"btn sm ghost\" data-wd=\"bankdel\"",s);assert m
s=s[:m.start()]+"<button type=\"button\" class=\"btn sm\" data-wai=\"phrase\" data-i=\"${b.i}\" aria-label=\"${L('اشرحها لي', 'Explain it', 'বুঝিয়ে দিন', 'समझाइए')}\">✨</button>"+s[m.start():]
m=re.search(r"<button[^>]*data-wd=\"check\"",s);assert m
s=s[:m.start()]+"<button type=\"button\" class=\"btn pri\" data-wai=\"sum\">✨ ${L('صحّح ملخصي', 'Correct my summary', 'সারাংশ ঠিক করুন', 'सारांश सुधारें')}</button> "+s[m.start():]
open(W,'w',encoding='utf-8').write(s)
# the coach file: no separate section any more, it becomes "my own sentences" of Shadowing
C='rb-coach.js';s=open(C,encoding='utf-8').read()
a=s.index("/* links to the section */");b=s.index("shadowBtns();const r=location");e=s.index("\n",b)
s=s[:a]+"shadowBtns();if(location.hash.slice(1).split('/')[0]==='shadow')V.shadow();"+s[e:]
r("${backTo('library',t('library'))}<h1 class=\"mt\">🗣️ ${pick('الشادوينج والاستماع','Shadowing & listening','শ্যাডোয়িং ও শোনা')}</h1>","<a href=\"rb-shadowing.html#practice\" class=\"sm\">← ${pick('الشادوينج','Shadowing','শ্যাডোয়িং')}</a><h1 class=\"mt\">🗣️ ${pick('الشادوينج: جملي أنا','Shadowing: my own sentences','শ্যাডোয়িং: আমার বাক্য')}</h1>")
r("window.rbCoach={shadowOpen,earOpen};","window.rbCoach={shadowOpen,earOpen};\n"+open('/tmp/worldai.js',encoding='utf-8').read())
open(C,'w',encoding='utf-8').write(s)
# the shadowing page
idx=open('index.html',encoding='utf-8').read()
a=idx.index("const NUMW=");b=idx.index("/* speaking pace compared with")
voice=idx[idx.index("function voxWav("):idx.index("const blobB64=")]
open('rb-shadowing-ai.js','w',encoding='utf-8').write(open('/tmp/shadowai.js',encoding='utf-8').read().replace('/*PRON*/',voice+idx[a:b]))
for p in('rb-shadowing.html','rb-shadowing.beta.html'):
    s=open(p,encoding='utf-8').read()
    r("<small>اتكلم عشان توصل لحل</small></button></nav>","<small>اتكلم عشان توصل لحل</small></button><a id=\"own-link\" href=\"%s#shadow\" hidden></a></nav>"%('beta.html' if 'beta' in p else 'index.html'))
    r("المايك مش هيفتح إلا لما تضغط «سجّل» وتسمح للمتصفح. صوتك ما بيترفعش ولا يتخزّن بعد ما تقفل الصفحة.","<span data-ai-note=\"mic\"></span>")
    r("<p class=\"status\" id=\"rec-message\" role=\"status\" aria-live=\"polite\"></p>","<p class=\"status\" id=\"rec-message\" role=\"status\" aria-live=\"polite\"></p><div id=\"ai-out\" role=\"status\"></div>")
    r("جلسة تدريب مجانية، من غير رفع تسجيلات أو تقييم للنطق.","<span data-ai-note=\"foot\"></span>")
    r("<p class=\"muted\">الاختيار بيحدّد ردّ الموظف. المنصة ما بتحلّلش تسجيلك.</p>","")
    r("context=origin;take.src=takeUrl;paint();","context=origin;take.src=takeUrl;paint();window.rbShadowAI?.take(blob,()=>context===origin&&key()===origin,{mode,line:shadowLine(),podcast:podcast(),mission:mission(),stage,branch,tick(i){if(!checks.has(i))checks.add(i)},go(i){move();branch=i;stage=2;render(true);play(model,mission().choices[i].audio)},finish(){move();stage=3;render(true)}});")
    r("if(drop){clearTake();say('');}","if(drop){clearTake();say('');window.rbShadowAI?.clear();}")
    r("<script type=\"module\">const embedded=","<script src=\"rb-shadowing-ai.js?v=1\"></script><script type=\"module\">const embedded=")
    open(p,'w',encoding='utf-8').write(s)
for p in('index.html','beta.html'):
    s=open(p,encoding='utf-8').read();r("rb-world.js?v=8","rb-world.js?v=9");r("rb-coach.js?v=1","rb-coach.js?v=2");open(p,'w',encoding='utf-8').write(s)
