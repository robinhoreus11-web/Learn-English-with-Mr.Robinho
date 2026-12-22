/* The Forge File. AI goes through the academy's free server (Groq Whisper to hear, /partner to correct). AI text is shown with textContent only. */
(function(){
'use strict';
const AI='https://robinho-ai.robinhoreus11.workers.dev';
const B=window.ATLAS||{},P=B.pages||[],C=window.HotelCase||[];
const $=id=>document.getElementById(id);
const K={page:'rb-shawamekh-reader-v1-page',max:'rb-shawamekh-case-max',open:'rb-shawamekh-case-open',done:'rb-shawamekh-case-done',lang:'rb-shawamekh-case-lang'};
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v}catch{return d}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let done={};try{done=JSON.parse(get(K.done,'{}'))||{}}catch{}
let max=Math.max(+get(K.max,0)||0,(+get(K.page,0)||0));set(K.max,String(max));
let allOpen=get(K.open,'')==='1',cur=Math.min(max,14);
$('lang').value={ar:'Arabic',en:'English',bn:'Bengali',hi:'Hindi'}[window.BookLang?BookLang.load(K.lang):'ar'];$('lang').onchange=()=>window.BookLang?.save(K.lang,{Arabic:'ar',English:'en',Bengali:'bn',Hindi:'hi'}[$('lang').value]);
function score(){$('score').textContent='لقيت '+ar(Object.keys(done).length)+' من '+ar(C.length)+' دليل · تقدّمك محفوظ على الجهاز ده';}
function chips(){
 const box=$('chips');box.replaceChildren();
 P.forEach((p,i)=>{const b=document.createElement('button');b.type='button';
  const open=allOpen||i<=max;b.textContent=(done[i]?'✓ ':'')+'ص '+ar(i+1)+(open?'':' 🔒');
  b.disabled=!open;if(!open)b.classList.add('locked');b.setAttribute('aria-pressed',String(i===cur));
  b.onclick=()=>{cur=i;show();};box.append(b);});
 $('unlock').hidden=allOpen||max>=14;
}
$('unlock').onclick=()=>{if(!confirm('المشاهد الجاية فيها أحداث من آخر القصة. تفتحها؟'))return;allOpen=true;set(K.open,'1');chips();};
function shuffle(a,seed){a=a.slice();let s=seed*9301+49297;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
function show(){
 const p=P[cur],c=C[cur];if(!p||!c)return;
 $('pno').textContent='صفحة '+ar(cur+1)+' من ١٥';$('ptitle').textContent=p.title;
 const a=B.audioPages?.[String(cur+1)];$('aud').src=a?a.mixed:'';
 const t=$('ptext');t.replaceChildren();for(const x of p.paragraphs){const q=document.createElement('p');q.textContent=(x.role?x.role+': ':'')+x.text;t.append(q);}
 $('q').textContent=c.q;const o=$('opts');o.replaceChildren();$('why').hidden=true;
 shuffle(c.o.map((v,i)=>[v,i]),cur+3).forEach(([v,i])=>{const b=document.createElement('button');b.type='button';b.textContent=v;
  b.onclick=()=>{[...o.children].forEach(x=>x.disabled=true);b.classList.add(i===c.a?'right':'wrong');
   if(i!==c.a)[...o.children].find(x=>x.textContent===c.o[c.a]).classList.add('right');
   $('why').textContent=(i===c.a?'✓ صح. ':'✗ مش ده. ')+c.why;$('why').hidden=false;
   if(i===c.a){done[cur]=1;set(K.done,JSON.stringify(done));score();chips();}};o.append(b);});
 $('say').textContent=c.say;$('ans').value='';$('fb').hidden=true;$('model').hidden=true;$('heard').hidden=true;$('micst').textContent='';$('aist').textContent='';
 chips();
}
$('showModel').onclick=()=>{$('model').textContent='Example: '+C[cur].model;$('model').hidden=false;};

/* ---- hearing ---- */
let rec=null,chunks=[],stream=null,timer=0;
const b64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=rej;r.readAsDataURL(b)});
async function hear(blob){
 const audio=await b64(blob);if(audio.length<2000)return'';
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),15000);
 try{const q=await fetch(AI+'/stt',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({audio,lite:1,lang:'en'})});
  if(q.status===429)throw new Error('busy');if(!q.ok)return'';const j=await q.json();
  const t=String(j.text||'').replace(/\s+/g,' ').trim();return /^(thank you\.?|thanks for watching!?|you\.?|bye\.?)$/i.test(t)?'':t;
 }finally{clearTimeout(tm)}
}
function stop(){clearTimeout(timer);if(rec&&rec.state!=='inactive')rec.stop();}
$('mic').onclick=async()=>{
 if(rec&&rec.state==='recording'){stop();return;}
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){$('micst').textContent='المتصفح ده مش بيسجّل صوت. اكتب إجابتك في المربع.';return;}
 try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}catch{$('micst').textContent='المايك مقفول. اسمح للمتصفح بالمايك، أو اكتب إجابتك.';return;}
 chunks=[];rec=new MediaRecorder(stream);
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
 rec.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());$('mic').classList.remove('rec');$('mic').textContent='🎤 سجّل إجابتك';
  const blob=new Blob(chunks,{type:rec.mimeType||'audio/webm'});rec=null;$('micst').textContent='بسمع صوتك…';
  try{const t=await hear(blob);
   if(!t){$('micst').textContent='ما سمعتش كلام واضح. جرّب تاني بصوت أعلى، أو اكتب.';return;}
   $('heard').textContent='سمعتك بتقول: “'+t+'”';$('heard').hidden=false;$('ans').value=t;$('micst').textContent='';check();
  }catch{$('micst').textContent='السيرفر مشغول دلوقتي. اكتب إجابتك واضغط «صحّحلي».';}
 };
 rec.start();$('mic').classList.add('rec');$('mic').textContent='⏹ وقّف التسجيل';$('micst').textContent='بسجّل… اتكلم بالإنجليزي (لحد ٤٥ ثانية).';
 timer=setTimeout(stop,45000);
};

/* ---- correcting ---- */
async function check(){
 const a=$('ans').value.trim(),c=C[cur],p=P[cur];
 if(a.split(/\s+/).length<3){$('aist').textContent='اكتب أو قول جملة كاملة الأول.';return;}
 const L=$('lang').value,spoken=!$('heard').hidden;
 const story=p.paragraphs.map(x=>(x.role?x.role+': ':'')+x.text).join('\n');
 const prompt=`Exercise: a B1–B2 learner answers a question about page ${cur+1} of the horror story "The Djinn of Al Shawamekh Hotel".
Story page (do not reveal anything from later pages):
${story}

Question: ${c.q.replace(/\?$/,'')}? — Task: ${c.say}
Learner's answer${spoken?' (spoken, transcribed by speech recognition: ignore spelling and punctuation)':''}: "${a}"

Reply in ${L}, short, plain text, no markdown tables:
1) Does the answer fit the story? One sentence.
2) Corrected English: rewrite the learner's answer correctly, keeping their idea. If it is already correct, say so and do not invent mistakes.
3) Up to 3 short notes on real grammar or word-choice mistakes only.
4) One more natural English sentence they could say.`;
 $('check').disabled=true;$('aist').textContent='بصحّح…';$('fb').hidden=true;
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),60000);
 try{const q=await fetch(AI+'/partner',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({task:'site',lang:L==='English'?'Arabic':L,messages:[{role:'me',text:prompt}]})});
  if(q.status===429){$('aist').textContent='ردود الذكاء الاصطناعي المجانية خلصت دلوقتي. شوف الإجابة النموذجية وجرّب بعدين.';return;}
  const j=q.ok?await q.json():{};if(!j.text){$('aist').textContent='ما وصلش رد. جرّب تاني.';return;}
  const fb=$('fb');fb.replaceChildren();String(j.text).replace(/\*\*/g,'').replace(/\s+(?=[2-4][).]\s)/g,'\n').split(/\n+/).filter(x=>x.trim()).forEach(line=>{const d=document.createElement('div');d.dir='auto';d.style.margin='4px 0';d.textContent=line.trim();fb.append(d)});fb.style.whiteSpace='normal';fb.hidden=false;$('aist').textContent='';
 }catch{$('aist').textContent='الاتصال اتأخر. جرّب تاني.';}
 finally{clearTimeout(tm);$('check').disabled=false;}
}
$('check').onclick=check;
score();show();
})();
