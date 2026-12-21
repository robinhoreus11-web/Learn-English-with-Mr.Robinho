/* Shared AI add-on for the horror advanced editions (case.html).
   Next to every English answer box: speak (academy Whisper) and "correct me" (academy /partner).
   Next to the coach prompt box: send it here instead of copy-paste. AI text is shown with textContent only. */
(()=>{'use strict';
const AI='https://robinho-ai.robinhoreus11.workers.dev';
const PROMPTS=new Set(['case-prompt','prompt']);
const css=`.rb-cai{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
.rb-cai button{font:inherit;min-height:44px;padding:6px 14px;border-radius:12px;border:1px solid #6a4b52;background:#3a2a2e;color:#f6eee8;cursor:pointer}
.rb-cai button.rec{background:#6e2733;border-color:#d36b77}.rb-cai button:disabled{opacity:.5}
.rb-cai-st{font-size:15px;opacity:.85;min-height:1.2em;margin:2px 0}
.rb-cai-fb{margin:8px 0;padding:10px 12px;border-radius:12px;background:#1d2420;border:1px solid #35503f;color:#f3ece6;line-height:1.7}
.rb-cai-fb div{margin:4px 0}
body nav a,body header a,body .top a,body a[href*="horror-books"],body a[href*="from=shelf"],body a[href="./"],body a[href="index.html"]{display:inline-flex;align-items:center;min-height:44px;padding:0 10px}
body main button,body select{min-height:44px}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const mk=(t,v,c)=>{const e=document.createElement(t);if(v!=null)e.textContent=v;if(c)e.className=c;return e};
function lang(){
 const s=document.querySelector('#case-language');
 if(s){const v=s.value||'';if(/bengali/i.test(v))return'Bengali';if(/hindi/i.test(v))return'Hindi';if(/english/i.test(v)&&!/arabic/i.test(v))return'English';}
 let l='ar';try{l=localStorage.getItem('rb_lang')||'ar'}catch{}
 return{bn:'Bengali',hi:'Hindi',en:'English'}[l]||'Arabic';
}
function show(box,text){box.replaceChildren();String(text).replace(/\*\*/g,'').replace(/\s+(?=[2-6][).]\s)/g,'\n').split(/\n+/).filter(x=>x.trim()).forEach(l=>{const d=mk('div',l.trim());d.dir='auto';box.append(d)});box.hidden=false;}
async function ask(text,L){
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),60000);
 try{const q=await fetch(AI+'/partner',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({task:'site',lang:L==='English'?'Arabic':L,messages:[{role:'me',text}]})});
  if(q.status===429)return{err:'ردود الذكاء الاصطناعي المجانية خلصت دلوقتي. جرّب بعدين.'};
  const j=q.ok?await q.json():{};return j.text?{text:j.text}:{err:'ما وصلش رد. جرّب تاني.'};
 }catch{return{err:'الاتصال اتأخر. جرّب تاني.'}}finally{clearTimeout(tm)}
}
const b64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=rej;r.readAsDataURL(b)});
async function hear(blob){
 const audio=await b64(blob);if(audio.length<2000)return'';
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),15000);
 try{const q=await fetch(AI+'/stt',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({audio,lite:1,lang:'en'})});
  if(!q.ok)return'';const j=await q.json();const t=String(j.text||'').replace(/\s+/g,' ').trim();
  return /^(thank you\.?|thanks for watching!?|you\.?|bye\.?)$/i.test(t)?'':t;
 }catch{return''}finally{clearTimeout(tm)}
}
function context(ta){
 let n=ta.parentElement,txt='';
 for(let i=0;i<5&&n&&n!==document.body;i++,n=n.parentElement){
  const c=n.cloneNode(true);c.querySelectorAll('textarea,script,style,.rb-cai,.rb-cai-fb,.rb-cai-st,audio,select').forEach(x=>x.remove());
  txt=c.innerText||c.textContent||'';if(txt.replace(/\s+/g,' ').length>120)break;
 }
 return txt.replace(/\s+/g,' ').trim().slice(0,900);
}
const story=()=>(document.title||'').split('|').map(s=>s.trim()).filter(Boolean).reverse().join(' — ');
function answerBox(ta){
 const bar=mk('div',null,'rb-cai'),mic=mk('button','🎤 قول إجابتك'),fix=mk('button','✨ صحّحلي'),stt=mk('p','','rb-cai-st'),fb=mk('div',null,'rb-cai-fb');
 mic.type=fix.type='button';stt.setAttribute('role','status');fb.hidden=true;bar.append(mic,fix);ta.after(bar,stt,fb);
 let rec=null,spoken=false,timer=0;
 mic.onclick=async()=>{
  if(rec&&rec.state==='recording'){clearTimeout(timer);rec.stop();return;}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){stt.textContent='المتصفح ده مش بيسجّل صوت. اكتب إجابتك.';return;}
  let s;try{s=await navigator.mediaDevices.getUserMedia({audio:true})}catch{stt.textContent='المايك مقفول. اسمح للمتصفح بالمايك، أو اكتب.';return;}
  const parts=[];rec=new MediaRecorder(s);rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  rec.onstop=async()=>{s.getTracks().forEach(t=>t.stop());mic.classList.remove('rec');mic.textContent='🎤 قول إجابتك';
   const blob=new Blob(parts,{type:rec.mimeType||'audio/webm'});rec=null;stt.textContent='بسمع صوتك…';
   const t=await hear(blob);if(!t){stt.textContent='ما سمعتش كلام واضح. جرّب تاني بصوت أعلى، أو اكتب.';return;}
   ta.value=(ta.value.trim()?ta.value.trim()+' ':'')+t;ta.dispatchEvent(new Event('input',{bubbles:true}));spoken=true;
   stt.textContent='سمعتك بتقول: “'+t+'”';correct();};
  rec.start();mic.classList.add('rec');mic.textContent='⏹ وقّف';stt.textContent='بسجّل… اتكلم بالإنجليزي (لحد ٤٥ ثانية).';timer=setTimeout(()=>rec&&rec.state==='recording'&&rec.stop(),45000);
 };
 async function correct(){
  const a=ta.value.trim();if(a.split(/\s+/).length<3){stt.textContent='اكتب أو قول جملة كاملة الأول.';return;}
  const L=lang();fix.disabled=true;fb.hidden=true;const old=stt.textContent;stt.textContent='بصحّح…';
  const r=await ask(`Exercise from the B1–B2 horror story "${story()}" on Mr. Robinho's site. Do not reveal events the exercise does not show.
Exercise on screen: ${context(ta)}
Learner's answer${spoken?' (spoken, transcribed by speech recognition: ignore spelling and punctuation)':''}: "${a}"
Reply in ${L}, short, plain text:
1) Does it answer what the exercise asks? One sentence. If the exercise is a real-life situation outside the story, judge it as real life, not against the story.
2) Corrected English: rewrite it correctly, keeping the learner's idea. If it is already correct, say so and do not invent mistakes.
3) Up to 3 short notes on real grammar or word-choice mistakes only.
4) One more natural sentence they could say.`,L);
  fix.disabled=false;stt.textContent=r.err||(old.startsWith('سمعتك')?old:'');if(r.text)show(fb,r.text);
 }
 fix.onclick=()=>{spoken=false;correct()};
}
function promptBox(ta){
 const bar=mk('div',null,'rb-cai'),go=mk('button','✨ ابعت للمدرب واعرض الرد هنا'),stt=mk('p','','rb-cai-st'),fb=mk('div',null,'rb-cai-fb');
 go.type='button';stt.setAttribute('role','status');fb.hidden=true;bar.append(go);ta.after(bar,stt,fb);
 go.onclick=async()=>{const t=ta.value.trim();if(t.length<20){stt.textContent='جهّز الطلب الأول.';return;}
  go.disabled=true;fb.hidden=true;stt.textContent='المدرب بيكتب…';const r=await ask(t,lang());go.disabled=false;stt.textContent=r.err||'';if(r.text)show(fb,r.text);};
}
function scan(){document.querySelectorAll('textarea:not([data-rb-cai])').forEach(ta=>{ta.dataset.rbCai='1';(PROMPTS.has(ta.id)?promptBox:answerBox)(ta)});}
scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
})();
