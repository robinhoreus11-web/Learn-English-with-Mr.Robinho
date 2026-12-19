"""19 Dec 2026, one-off, already applied: correction in the writing exercises, long conversations keep their instructions."""
import re
def edit(p,f):
    s=open(p,encoding='utf-8').read();s2=f(s);open(p,'w',encoding='utf-8').write(s2)
def one(s,a,b,n=1):
    assert s.count(a)==n,(a[:80],s.count(a));return s.replace(a,b)
def w(s):
    a=".filter(m => m && typeof m.text === 'string' && m.text.trim()).slice(-16).map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text.trim().slice(0, 7000) }));"
    s=one(s,a,a.replace(".slice(-16)",""))
    return one(s,"messages = [{ role: 'system', content: SITE(","if (all.length > 24) all.splice(1, all.length - 24);   // the first message holds the exercise: a long conversation must never lose it\n    messages = [{ role: 'system', content: SITE(")
edit('worker/partner.js',w)
def page(s):
    s=one(s,'<p class="act-privacy" dir="rtl" lang="ar">مسودتك بتتحفظ في المتصفح ده، ومش بتغيّر تقدّمك في المسار. مفيش رفع أو تقييم آلي، ومفيش تسجيل صوت في التمرين ده.</p>',"<p class=\"act-privacy\" dir=\"auto\">${pick('مسودتك بتتحفظ في المتصفح ده. لو طلبت تصحيح، بتتبعت للذكاء الاصطناعي ومش بنحفظها عندنا.','Your draft stays in this browser. If you ask for a correction, it is sent to the AI; we do not keep it.','খসড়া এই ব্রাউজারেই থাকে। সংশোধন চাইলে AI-এর কাছে যায়; আমরা রাখি না।')}</p>")
    s=one(s,'المسودة على المتصفح ده بس. مفيش رفع أو تقييم آلي.','المسودة على المتصفح ده. لو طلبت تصحيح، بتتبعت للذكاء الاصطناعي ومش بنحفظها.')
    s=one(s,'Drafts stay in this browser. No upload or automatic scoring.','Drafts stay in this browser. If you ask for a correction, the text is sent to the AI; we do not keep it.')
    s=one(s,'খসড়া এই ব্রাউজারেই থাকে। আপলোড বা স্বয়ংক্রিয় মূল্যায়ন নেই।','খসড়া এই ব্রাউজারেই থাকে। সংশোধন চাইলে AI-এর কাছে যায়; আমরা রাখি না।')
    s=one(s,'ड्राफ़्ट इसी ब्राउज़र में रहता है। कोई अपलोड या स्वचालित मूल्यांकन नहीं।','ड्राफ़्ट इसी ब्राउज़र में रहता है। सुधार माँगने पर AI को भेजा जाता है; हम नहीं रखते।')
    s=one(s,"micToggle(b,async(_said,wav)=>localReplay(out,wav),{max:75,silence:3500})","micToggle(b,async(said,wav)=>{localReplay(out,wav);if(said&&window.rbCoach)rbCoach.retold(out,said)},{max:75,silence:3500})")
    return one(s,'rb-coach.js?v=4','rb-coach.js?v=5')
edit('index.html',page);edit('beta.html',page)
def coach(s):
    s=one(s,"shadowBtns=()=>{","shadowBtns=()=>{writers();")
    return one(s,"/* ---------- every dialogue, podcast","""/* ---------- one correction card for every writing or speaking exercise ---------- */
async function correct(box,text,task,b){text=String(text||'').trim();if(text.length<6)return toast(pick('اكتب أو قول جملة واحدة على الأقل.','Write or say at least one sentence.'));await run({live:()=>box.isConnected},b,async()=>{const j=await ask(`Exercise: ${String(task).replace(/\\s+/g,' ').slice(0,1800)}\\nThe learner's answer: \"\"\"${text.slice(0,3500)}\"\"\"\\nCheck two things: does it do the task, and is the English right. Real mistakes only. JSON: {"score":0-100,"good":"one thing done well","fixes":[{"said":"his words","better":"better words","why":"short reason"}] (at most 4),"task":"what is missing from the task, or empty","better":"his own answer, corrected and natural, about the same length"}`);if(!box.isConnected)return;
 const fx=(Array.isArray(j.fixes)?j.fixes:[]).filter(x=>x&&x.better).slice(0,4);fx.forEach(x=>errAdd(String(x.said||''),String(x.better),'talk',String(x.why||'')));const L=okLines(String(j.better||'').split(/(?<=[.!?])\\s+/));
 box.innerHTML=`<div class="card mt" dir="${LANG==='ar'?'rtl':'ltr'}"><b>✨ ${pct(j.score)}%</b><p dir="auto">👏 ${esc(j.good||'')}</p>${fx.map(x=>`<p dir="auto"><span class="pw-bad en">${esc(x.said||'')}</span> → <b class="en">${esc(x.better)}</b><br><span class="sm">${esc(x.why||'')}</span></p>`).join('')}${j.task?`<p dir="auto">🎯 ${esc(j.task)}</p>`:''}<b>${pick('قولها كده','Say it like this')}:</b><p class="en" dir="ltr">${esc(j.better||'')}</p>${L.length?`<button type="button" class="btn" data-rbdrill>🗣️ ${pick('درّبني أقولها','Practise saying it')}</button>`:''}</div>`;const d=box.querySelector('[data-rbdrill]');if(d)d.onclick=()=>shadowOpen(L,'');box.scrollIntoView({behavior:'smooth',block:'nearest'})})}
function writers(){document.querySelectorAll('textarea[data-action-draft],#rb-tone-draft,#xc-draft').forEach(ta=>{if(ta.dataset.rbw)return;ta.dataset.rbw=1;const sec=ta.closest('.act-panel,section')||ta.parentElement,at=ta.matches('[data-action-draft]')&&ta.nextElementSibling||ta;const w=document.createElement('div');w.className='rbw';w.innerHTML=`<div class="row mt"><button type="button" class="btn mic" data-rbwm aria-label="${pick('قول ردّك بصوتك','Say your answer')}">🎤</button><button type="button" class="btn pri" data-rbwf>✨ ${pick('صحّح ردّي','Correct my answer')}</button></div><div role="status"></div>`;at.after(w);
 const task=()=>{const p=[...sec.querySelectorAll('h2,p')].filter(x=>ta.compareDocumentPosition(x)&2&&!x.closest('details,.act-privacy')&&!x.matches('.act-privacy,.act-kicker')).map(x=>x.textContent);const s=document.querySelector('#main .act-panel');return (s&&s!==sec?'Situation: '+s.innerText.slice(0,1000)+' ':'')+'Task: '+p.join(' ').slice(0,900)};
 const m=w.querySelector('[data-rbwm]');m.onclick=()=>micToggle(m,t=>{if(!ta.isConnected)return;if(!t)return toast(pick('ما قدرناش نكتب كلامك. اكتبه بإيدك.','We could not write down your words. Please type them.'));ta.value=(ta.value.trim()+' '+t).trim();ta.dispatchEvent(new Event('input',{bubbles:true}))},{max:75,silence:3000,auto:true,keep:true,onState:s=>{m.textContent=s==='rec'?'⏹':s==='busy'?'…':'🎤'}});
 w.querySelector('[data-rbwf]').onclick=e=>correct(w.lastElementChild,ta.value,task(),e.currentTarget)})}
function retold(out,said){const d=document.createElement('div');d.innerHTML=`<p class="xs mut">${pick('سمعنا منك','We heard')}:</p><p class="en" dir="ltr">${esc(said)}</p><button type="button" class="btn pri">✨ ${pick('صحّح حكايتي','Correct my retelling')}</button><div role="status"></div>`;out.append(d);const lg=[...document.querySelectorAll('#msLog .msl.st .tx')].map(x=>x.textContent).join(' ').slice(0,1400);d.querySelector('button').onclick=e=>correct(d.lastElementChild,said,'Retell this short story in your own words. Story: '+lg,e.currentTarget)}

/* ---------- every dialogue, podcast""").replace("window.rbCoach={shadowOpen,earOpen};","window.rbCoach={shadowOpen,earOpen,retold};")
edit('rb-coach.js',coach)
