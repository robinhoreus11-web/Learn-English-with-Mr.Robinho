/* The AI part of the Shadowing page: writes down the learner's recording, compares it with the model, and coaches.
   Server: /stt (hearing) and /partner (answers). Recordings are not kept. The word matching is copied from index.html. */
(()=>{
const URL_AI='https://robinho-ai.robinhoreus11.workers.dev',SHARE=30;
const lang=()=>{const l=(document.documentElement.lang||'ar').slice(0,2);return ['ar','bn','hi'].includes(l)?l:'en'};
const T=(ar,en,bn,hi)=>({ar,en,bn,hi})[lang()]||en;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function voxWav(pcm,sr){const b=new ArrayBuffer(44+pcm.length*2),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+pcm.length*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,pcm.length*2,true);
 for(let i=0;i<pcm.length;i++){const s=Math.max(-1,Math.min(1,pcm[i]));v.setInt16(44+i*2,s<0?s*0x8000:s*0x7fff,true)}
 return new Blob([b],{type:'audio/wav'})}

const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function numWords(n){n=+n;if(n<20)return NUMW[n];if(n<100)return TENS[Math.floor(n/10)]+(n%10?' '+NUMW[n%10]:'');if(n<1000)return NUMW[Math.floor(n/100)]+' hundred'+(n%100?' '+numWords(n%100):'');if(n<10000)return numWords(Math.floor(n/1000))+' thousand'+(n%1000?' '+numWords(n%1000):'');return String(n)}
const CONTR=[[/\bcan't\b/g,'can not'],[/\bcannot\b/g,'can not'],[/\bwon't\b/g,'will not'],[/\bshan't\b/g,'shall not'],[/n't\b/g,' not'],[/'re\b/g,' are'],[/'ve\b/g,' have'],[/'ll\b/g,' will'],[/'d\b/g,' would'],[/'m\b/g,' am'],[/\blet's\b/g,'let us'],[/'s\b/g,' s']];
function spokenWords(s){let t=String(s).toLowerCase().replace(/[’‘`]/g,"'");CONTR.forEach(([a,b])=>t=t.replace(a,b));
 t=t.replace(/(\d+):(\d+)/g,'$1 $2').replace(/(\d+)%/g,'$1 percent').replace(/\d+/g,m=>numWords(m)).replace(/-/g,' ');
 return t.replace(/[^a-z' ]+/g,' ').replace(/'/g,'').split(/\s+/).filter(Boolean)}
const near=(a,b)=>{if(a===b)return true;if(a.length<4||b.length<4)return false;
 // forgive only spelling differences between British and American English: one letter more or less (colour/color,
 // travelled/traveled) or s/c, s/z (practise/practice, organise/organize). A different sound (Amar/Omar) stays wrong.
 let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;let j=0;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;
 const ra=a.slice(i,a.length-j),rb=b.slice(i,b.length-j);
 if((ra.length===1&&rb.length===0)||(ra.length===0&&rb.length===1))return !(j===0&&/^[sd]$/.test(ra+rb));   // a dropped final s / d (brothers, liked) is a real mistake
 return ra.length===1&&rb.length===1&&['sc','cs','sz','zs'].includes(ra+rb)};
/* compare the target sentence with what was heard: per word ok / missed, a score, and the words to practise */
/* names (a capital letter inside the sentence: Sara, Omar, Cairo) are spelled many ways by speech recognition
   (Sara/Sarah, Lina/Lena, Mohamed/Mohammed): one or two letters may differ, so a learner is not marked wrong for that */
function editDist(a,b){const d=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;
 for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
const nearName=(a,b)=>a===b||(a.length>=3&&b.length>=3&&editDist(a,b)<=(Math.max(a.length,b.length)>5?2:1));
/* compare the target sentence with what was heard: per word ok / missed, a score, and the words to practise */
function pronCompare(target,said){const words=String(target).split(/\s+/).filter(Boolean);const T=[],P=[];
 words.forEach((w,wi)=>{const prev=wi?words[wi-1]:'.';const name=wi>0&&/^["'“(]*[A-Z][a-z]/.test(w)&&!/[.!?:]["'”)]*$/.test(prev)&&!/^["'“(]*I\b/.test(w);
  spokenWords(w).forEach(x=>{T.push(x);P.push(name)})});
 const H=spokenWords(said);const n=T.length,m=H.length;const eq=(i,j)=>P[i]?nearName(T[i],H[j]):near(T[i],H[j]);
 const dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=eq(i,j)?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 const ok=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(eq(i,j)){ok[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
 let k=0;const marked=words.map(w=>{const c=spokenWords(w);if(!c.length)return {w,ok:true};const good=c.every(()=>ok[k++]);return {w,ok:good}});
 const hit=ok.filter(Boolean).length;const extra=Math.max(0,m-hit-(n-hit));
 return {score:n?Math.round(hit/n*100):0,marked,extra}}

const css=document.createElement('style');css.textContent=`#ai-out:not(:empty){margin-top:12px;padding-top:12px;border-top:1px solid var(--line,#8884)}#ai-out p{margin:.45rem 0}#ai-out .n{font-size:30px;font-weight:800}#ai-out .ok{color:#2f9e6e}#ai-out .no{color:#e07a3f;text-decoration:underline wavy}#ai-out .en{font-size:1.1rem;line-height:1.7}#own-link{display:grid;gap:.2rem;padding:.75rem 1rem;border:1px solid var(--line,#8886);border-radius:12px;color:inherit;text-decoration:none}#own-link[hidden]{display:none}`;document.head.append(css);
const out=()=>document.getElementById('ai-out');let turn=0,ctx;
const gone=()=>T('الذكاء الاصطناعي ما ردّش. جرّب تاني.','The AI did not answer. Try again.','AI উত্তর দেয়নি। আবার চেষ্টা করুন।','AI ने जवाब नहीं दिया। फिर कोशिश करें।');
async function wav(blob){ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();const b=await ctx.decodeAudioData(await blob.arrayBuffer()),o=new OfflineAudioContext(1,Math.max(1,Math.ceil(b.duration*16000)),16000),s=o.createBufferSource();s.buffer=b;s.connect(o.destination);s.start();return voxWav((await o.startRendering()).getChannelData(0),16000)}
async function post(path,body,ms){const a=new AbortController(),t=setTimeout(()=>a.abort(),ms);try{return await fetch(URL_AI+path,{method:'POST',signal:a.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}finally{clearTimeout(t)}}
async function hear(blob){const w=await wav(blob),audio=await new Promise((y,n)=>{const f=new FileReader();f.onload=()=>y(String(f.result).split(',')[1]||'');f.onerror=n;f.readAsDataURL(w)});const q=await post('/stt',{audio},30000);if(!q.ok)return '';const t=String((await q.json()).text||'').replace(/\s+/g,' ').trim();return /^(thank you\.?|thanks for watching!?|you\.?|bye\.?|\[.*\]|\(.*\))$/i.test(t)?'':t}
function share(add){let o={};try{o=JSON.parse(localStorage.getItem('rb-ai-v1'))||{}}catch{}const d=new Date(),day=Math.floor((d-d.getTimezoneOffset()*6e4)/864e5);if(!o.used||o.used.d!==day)o.used={d:day,n:0};if(add){o.used.n++;o.chats=o.chats||[];try{localStorage.setItem('rb-ai-v1',JSON.stringify(o))}catch{}}return o.set&&o.set.owner?0:o.used.n}
async function ask(p){if(share()>=SHARE)throw new Error(T('خلصت ردود الذكاء الاصطناعي بتاعتك النهارده. كمّل تدريب، والردود بترجع بكرة.','You have used today\'s AI answers. They come back tomorrow.','আজকের AI উত্তর শেষ। কাল আবার পাবেন।','आज के AI जवाब ख़त्म। कल फिर मिलेंगे।'));
 const name=T('Arabic','English','Bengali','Hindi');let q;try{q=await post('/partner',{task:'site',lang:name,messages:[{role:'me',text:p.replace(/"(good|why|pattern|how|next)":"/g,(m,k)=>`"${k}":"(in ${name}) `)+`\nReturn only valid JSON. The English to learn (likely, better, said, w, like) stays in English. All other values are explanations: write them in ${name}${name==='Arabic'?' (simple Egyptian Arabic, never in English)':''}, one short sentence each.`}]},60000)}catch(e){throw new Error(gone())}
 if(!q.ok)throw new Error(q.status===429?T('الرصيد المجاني خلص دلوقتي. جرّب بعد شوية.','The free AI allowance is used up for now. Try later.','বিনামূল্যের AI সীমা শেষ। পরে চেষ্টা করুন।','मुफ़्त AI सीमा अभी ख़त्म। बाद में कोशिश करें।'):gone());const t=String((await q.json()).text||'');share(true);try{return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}catch(e){throw new Error(gone())}}
const marks=(a,b)=>{const r=pronCompare(a,b);return {score:r.score,html:r.marked.map(x=>`<span class="${x.ok?'ok':'no'}">${esc(x.w)}</span>`).join(' ')}};
const en=h=>`<p class="en" dir="ltr" lang="en">${h}</p>`,p=x=>x?`<p dir="auto">${esc(x)}</p>`:'';
const real=x=>{if(!x||!x.better)return false;const a=spokenWords(x.said||'');return a.length<=10&&a.join('')!==spokenWords(x.better).join('')};
const arr=a=>(Array.isArray(a)?a:[]).slice(0,4);
function button(label,fn,main){const b=document.createElement('button');b.type='button';b.textContent=label;if(main)b.className='primary';b.onclick=async()=>{b.disabled=true;try{await fn(b)}catch(e){const x=document.createElement('p');x.textContent=e.message;b.after(x);b.disabled=false}};out().append(b);return b}
const add=h=>{const d=document.createElement('div');d.innerHTML=h;out().append(d);d.scrollIntoView({behavior:'smooth',block:'nearest'});return d};
window.rbShadowAI={clear(){turn++;const o=out();if(o)o.replaceChildren()},
 async take(blob,live,c){const me=++turn,ok=()=>me===turn&&live();const o=out();o.innerHTML=`<p>✨ ${T('بنكتب كلامك…','Writing down your words…','আপনার কথা লেখা হচ্ছে…','आपके शब्द लिखे जा रहे हैं…')}</p>`;let said='';try{said=await hear(blob)}catch(e){}if(!ok())return;
  if(!said){o.innerHTML=`<p>${T('ما قدرناش نكتب كلامك المرة دي. اسمع تسجيلك وقارنه بنفسك.','We could not write down your words this time. Listen and compare yourself.','এবার আপনার কথা লেখা যায়নি। নিজে শুনে তুলনা করুন।','इस बार आपके शब्द नहीं लिखे जा सके। ख़ुद सुनकर तुलना करें।')}</p>`;return}
  const heard=`<p><small>${T('سمعنا منك','We heard','আমরা শুনেছি','हमने सुना')}:</small></p>${en(esc(said))}`;
  if(c.mode==='mission')return mission(c,said,heard,ok);
  const cues=c.mode==='podcast'?(c.podcast.cues||[]).map(x=>x[2]):[];const target=c.mode==='shadow'?c.line.en:cues.join(' ');
  if(target){let body;
   if(c.mode==='shadow'){const r=marks(target,said);body=`<p class="n">${r.score}%</p>${en(r.html)}`;}
   else{const L=cues.map(x=>({x,...marks(x,said)})),hit=L.filter(x=>x.score>=50);body=`<p class="n">${hit.length} / ${L.length}</p><p>${T('جمل وصلت من كلامك','sentences came through','টি বাক্য বোঝা গেছে','वाक्य समझ आए')}</p>`+L.map(x=>en(x.score>=50?x.html:`<span style="opacity:.55">${esc(x.x)}</span>`)).join('')}
   o.innerHTML=body+heard;button('✨ '+T('نصيحة المدرب','Coach\'s advice','কোচের পরামর্শ','कोच की सलाह'),async b=>{const j=await ask(`A learner repeated this model aloud (shadowing).\nMODEL: ${target.slice(0,3000)}\nSPEECH RECOGNITION HEARD: ${said}\nHe may have repeated only a part. You only have text, so never claim to have heard his voice. If he said different words, name the words he changed or left out. Otherwise explain the main differences (final sounds, p/b, v/f, th, small words, endings, linking). If it matches, praise and give one rhythm tip. JSON: {"pattern":"what happens","how":"how to fix it","link":[{"w":"2 to 4 words from the model","like":"how they sound together"}] (at most 3),"next":"one thing to do in the next recording"}`);if(!ok())return;b.remove();add(p(j.pattern)+p(j.how)+arr(j.link).map(x=>en(`<b>${esc(x.w||'')}</b> → ${esc(x.like||'')}`)).join('')+(j.next?`<p dir="auto">🎯 ${esc(j.next)}</p>`:''))},true);}
  else{o.innerHTML=heard;button('✨ '+T('صحّح كلامي','Correct my words','আমার কথা ঠিক করুন','मेरे शब्द सुधारें'),async b=>{const j=await ask(`A learner shadowed a short piece of the video "${c.podcast.title}" (${c.podcast.source}). We do not have the original words. Speech recognition heard: """${said}""". JSON: {"correct":true if what he said is already a grammatical English sentence, else false,"likely":"if correct, exactly his sentence; else the natural English he probably tried to say","fixes":[{"said":"his words","better":"better words","why":"short reason"}] (at most 3; empty if what he said is already correct English),"next":"one rhythm or linking tip for this text"}`);if(!ok())return;b.remove();const fine=j.correct===true||j.correct==='true';add((fine?`<p>✅ ${T('جملتك صح.','Your sentence is correct.','আপনার বাক্য ঠিক আছে।','आपका वाक्य सही है।')}</p>`:en(`<b>${esc(j.likely||'')}</b>`))+(fine?[]:arr(j.fixes)).filter(real).map(x=>en(`<span class="no">${esc(x.said||'')}</span> → <b>${esc(x.better||'')}</b>`)+p(x.why)).join('')+(j.next?`<p dir="auto">🎯 ${esc(j.next)}</p>`:'')+`<p><small>${T('ده تخمين من كلامك، مش نص الفيديو.','This is a guess from your words, not the video\'s text.','এটা অনুমান, ভিডিওর লেখা নয়।','यह अनुमान है, वीडियो का टेक्स्ट नहीं।')}</small></p>`)},true);}
  o.scrollIntoView({behavior:'smooth',block:'nearest'})}};
async function mission(c,said,heard,ok){const m=c.mission,ch=m.choices[c.branch],second=c.stage>=2&&ch;out().innerHTML=heard+`<p>✨ ${T('المدرب بيراجع ردّك…','The coach is checking your answer…','কোচ দেখছেন…','कोच देख रहे हैं…')}</p>`;
 try{const j=await ask(`Speaking mission. Situation: ${m.setupEn}\nThe staff member said: "${second?ch.reply:m.prompt}"\nThe learner answered (speech recognition): "${said}"\n${second?'':`Possible staff replies: ${m.choices.map((x,i)=>`${i}: ${x.reply}`).join(' | ')}\n`}Goals (index: goal): ${m.rubric.map((x,i)=>`${i}: ${x}`).join(' | ')}\nJSON: {"met":[indexes of the goals his answer reached],${second?'':'"reply":index of the staff reply that fits his answer best,'}"good":"one thing he did well","fixes":[{"said":"his words","better":"better words","why":"short reason"}] (at most 2, real mistakes only),"better":"his answer in natural polite English"}`);if(!ok())return;
  const met=arr(j.met).map(Number).filter(i=>m.rubric[i]);met.forEach(c.tick);out().innerHTML=heard+`<p dir="auto">👏 ${esc(j.good||'')}</p>`+arr(j.fixes).filter(real).map(x=>en(`<span class="no">${esc(x.said||'')}</span> → <b>${esc(x.better||'')}</b>`)+p(x.why)).join('')+`<p><b>${T('قولها كده','Say it like this','এভাবে বলুন','ऐसे कहिए')}:</b></p>${en(esc(j.better||''))}`+m.rubric.map((x,i)=>`<p>${met.includes(i)?'✅':'◻️'} ${esc(x)}</p>`).join('');
  const i=Number(j.reply);if(c.stage<2)button('▶ '+T('اسمع ردّ الموظف عليك','Hear the staff member\'s reply','কর্মীর উত্তর শুনুন','कर्मचारी का जवाब सुनें'),async()=>c.go(m.choices[i]?i:0),true);else if(c.stage===2)button(T('خلص المهمة وشوف أهدافك','Finish and see your goals','শেষ করে লক্ষ্য দেখুন','पूरा करें और लक्ष्य देखें'),async()=>c.finish(),true)}
 catch(e){if(ok())out().innerHTML=heard+`<p>${esc(e.message)}</p>`}}
const notes=()=>{const N={mic:T('المايك مش هيفتح إلا لما تضغط «سجّل». تسجيلك بيروح للسيرفر بتاعنا عشان يتكتب ويتصحّح، ومش بنحفظه.','The microphone opens only when you tap record. Your recording goes to our server to be written down and corrected; we do not keep it.','রেকর্ড চাপলেই মাইক্রোফোন চালু হয়। রেকর্ডিং লেখার জন্য সার্ভারে যায়; আমরা রাখি না।','रिकॉर्ड दबाने पर ही माइक्रोफ़ोन खुलता है। रिकॉर्डिंग लिखने के लिए सर्वर पर जाती है; हम उसे नहीं रखते।'),foot:T('تدريب مجاني بمساعدة الذكاء الاصطناعي. راجع المهم بنفسك.','Free practice with AI help. Check anything important yourself.','AI-এর সাহায্যে বিনামূল্যের অনুশীলন।','AI की मदद से मुफ़्त अभ्यास।')};
 document.querySelectorAll('[data-ai-note]').forEach(x=>{const t=N[x.dataset.aiNote];if(x.textContent!==t)x.textContent=t});const a=document.getElementById('own-link');if(a){const h=`<b>${T('جملي أنا','My own sentences','আমার নিজের বাক্য','मेरे अपने वाक्य')}</b><small>${T('اكتب موقف من شغلك، والمدرب يكتبلك الجمل','Describe a situation; the coach writes the sentences','পরিস্থিতি লিখুন, কোচ বাক্য লিখবেন','स्थिति लिखें, कोच वाक्य लिखेंगे')}</small>`;if(a.dataset.l!==lang()){a.dataset.l=lang();a.innerHTML=h;a.hidden=false}}};
addEventListener('DOMContentLoaded',notes);new MutationObserver(notes).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
