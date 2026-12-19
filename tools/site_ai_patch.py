"""Switches the AI inside the student site on again (hearing, answers, corrections): python3 tools/site_ai_patch.py beta.html
   Everything goes through our own server without Google: /stt and /partner (task 'site')."""
import sys, re
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
if 'AI_SITE' in s: sys.exit('already there')
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
r("const AI_PROXY='';", "const AI_PROXY='';\nconst AI_SITE='https://robinho-ai.robinhoreus11.workers.dev';   // hearing (/stt) and answers (/partner); AI_PROXY stays empty: no server voice here")
# one fair daily share per device, the same record as ai/app.js
a = s.index("async function ai(){throw new Error("); b = s.index("\n", a)
s = s[:a] + """const AI_SHARE=30;
function aiShare(add){let o={};try{o=JSON.parse(localStorage.getItem('rb-ai-v1'))||{}}catch{}const d=new Date(),day=Math.floor((d-d.getTimezoneOffset()*6e4)/864e5);
 if(!o.used||o.used.d!==day)o.used={d:day,n:0};if(add){o.used.n++;o.chats=o.chats||[];try{localStorage.setItem('rb-ai-v1',JSON.stringify(o))}catch{}}return o.set&&o.set.owner?0:o.used.n}
async function ai(contents){
 if(aiShare()>=AI_SHARE)throw new Error(pick('خلصت ردود الذكاء الاصطناعي بتاعتك النهارده. كمّل تدريب، والردود بترجع بكرة.','You have used today\\'s AI answers. Keep practising; they come back tomorrow.','আজকের AI উত্তর শেষ। অনুশীলন চালিয়ে যান, কাল আবার পাবেন।'));
 const messages=contents.map(c=>({role:c.role==='model'?'ai':'me',text:(c.parts||[]).map(x=>x.text||'').join('\\n')})).filter(m=>m.text.trim());
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),60000);let q=null;
 try{q=await fetch(AI_SITE+'/partner',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({task:'site',lang:LLN(),messages})})}catch(e){}finally{clearTimeout(tm)}
 if(q&&q.ok){const j=await q.json();if(j.text){aiShare(true);return j.text}}
 throw new Error(q&&q.status===429?pick('الرصيد المجاني للذكاء الاصطناعي خلص دلوقتي. جرّب بعد شوية.','The free AI allowance is used up for now. Try again later.','বিনামূল্যের AI সীমা এখন শেষ। পরে চেষ্টা করুন।'):pick('الذكاء الاصطناعي ما ردّش. جرّب تاني.','The AI did not answer. Try again.','AI উত্তর দেয়নি। আবার চেষ্টা করুন।'))}""" + s[b:]
r("async function transcribe(){STT.last=null;return ''}", """async function transcribe(blob){STT.last=null;if(!blob||Date.now()<STT.until)return '';const audio=await blobB64(blob);
 for(let i=0;i<2;i++){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);
  try{const q=await fetch(AI_SITE+'/stt',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({audio})});
   if(q.ok){const j=await q.json();if(typeof j.text==='string'){STT.last=j;return cleanHeard(j.text)}return ''}
   if(q.status===429){let w=120;try{const j=await q.json();if(+j.retry>0)w=Math.min(+j.retry,21600)}catch{}STT.until=Date.now()+w*1000;return ''}
   if(q.status<500)return ''}catch(e){}finally{clearTimeout(tm)}}
 return ''}   // '' = the learner replays the recording himself, as before""")
s = s.replace("${AI_PROXY?`<button class=\"btn pri mt\" data-aifix>", "${AI_SITE?`<button class=\"btn pri mt\" data-aifix>")
# the hidden screens
m = re.search(r"unsupported=new Set\(\[([^\]]*)\]\)", s); assert m
keep = [x for x in m[1].split(',') if x.strip(" '\"") not in ('talk', 'call', 'tutor', 'calls')]
s = s[:m.start(1)] + ','.join(keep) + s[m.end(1):]
for sel in ('a[href="#talk"],', 'a[href^="#call"],', 'a[href="#tutor"],', ',[data-wcheck],[data-wmic]'): s = s.replace(sel, '')
# live role-play
r("if(kind==='m')return oldSpeak(kind,id);", "return oldSpeak(kind,id);")
r("ده تدريب ذاتي، مش محادثة ذكاء اصطناعي.", "الذكاء الاصطناعي بيلعب الدور التاني، وبيديك تقرير في الآخر.")
r("This is self-guided, not a live AI conversation.", "The AI plays the other person and gives you a report at the end.")
r("المحادثة الآلية مش متاحة في النسخة المجانية.", "لو عايز محادثة كاملة، افتح حصة المحادثة.")
r("Automated conversation is unavailable in this edition.", "For a full conversation, open the conversation lesson.")
r("التسجيل موجود على الجهاز ده فقط. اسمعه وقارن بالنموذج؛ التصحيح التلقائي مش متاح هنا.", "ما قدرناش نكتب كلامك المرة دي. اسمع تسجيلك وقارنه بالنموذج.")
r("Your recording stays on this device. Listen and compare; automatic scoring is not available here.", "We could not write down your words this time. Listen to your recording and compare it with the model.")
# speaking tasks in lessons: the words heard go into the box, ready for correction
r("return micToggle(el,(_tx,wav)=>localReplay($('#taskReplay'),wav),{max:taskRecordingLimit(contentFor(code),code),localOnly:true})",
  "return micToggle(el,(tx,wav)=>{localReplay($('#taskReplay'),wav);const n=$('#taskReplay [role=status]');if(tx){const bx=$('#taskTx');bx.value=(bx.value.trim()+' '+tx).trim();bx.dispatchEvent(new Event('input',{bubbles:true}));if(n)n.textContent=pick('كتبنا كلامك تحت. راجعه، وبعدين دوس تصحيح.','Your words are in the box below. Check them, then ask for a correction.','আপনার কথা নিচে লেখা হয়েছে। দেখে নিয়ে সংশোধন চান।')}},{max:taskRecordingLimit(contentFor(code),code)})")
# stories with questions: the spoken answer is heard and checked; without hearing, the old pause
r("  const delay=mode==='speak'?5000:2200;if(mini)await msShortDelay(run,delay,true);",
  """  let heard=false;if(mode==='speak'&&Date.now()>=STT.until&&!run.noMic){const row=$('#msLog')?.lastElementChild;try{
    const rr=await voxStart({auto:true,max:15,silence:1200,wait:5000,active:current});const iv=setInterval(()=>{if(!current())rr.stop('route')},200);const rs=await rr.done;clearInterval(iv);if(!current())break;
    const vc=rs.started?voxClean(rs.pcm,rs.sr):null,said=vc&&vc.speechMs>250?await transcribe(voxWav(vc.pcm,vc.sr)):'';if(!current())break;heard=true;
    if(row){const good=said&&(pronCompare(b.a,said).score>=50||spokenWords(said).filter(w=>w.length>3).some(w=>spokenWords(b.a).includes(w)));
     row.innerHTML=`<span class="who">🎤</span><span class="en tx">${said?esc(said)+(good?' ✓':''):'<span class="mut">'+pick('ما سمعناش إجابتك. اسمع النموذج وقولها.','We did not hear an answer. Listen to the model and say it.','উত্তর শোনা যায়নি। নমুনা শুনে বলুন।')+'</span>'}</span>`}}
   catch(e){run.noMic=true}}
  const delay=heard?300:mode==='speak'?5000:2200;if(mini)await msShortDelay(run,delay,!heard);""")
r("جاوب بصوتك وبعدين قارن بالإجابة. مفيش تقييم آلي.", "جاوب بصوتك دلوقتي… بنسمعك.")
r("Answer aloud, then compare. There is no automatic score.", "Answer aloud now… we are listening.")
# privacy
r("في Mr. Robinho AI: تسجيل صوتك وكلامك", "في Mr. Robinho AI وفي تمارين الكلام والكتابة اللي فيها تصحيح أو رد: تسجيل صوتك وكلامك")
r("In Mr. Robinho AI, your recording", "In Mr. Robinho AI, and in speaking and writing exercises that answer or correct you, your recording")
s = s.replace("تسجيل التدريب من الصفحة بيبقى على جهازك.", "مش بنحفظ تسجيلات صوتك على السيرفر."); s = re.sub(r"Practice recorded ([^.]*)stays? on (your|this) device\.", "We do not keep your voice recordings on our server.", s)
open(p, 'w', encoding='utf-8').write(s)
