/* ===== Coach v13: mini-stories with spoken questions, a 10-minute conversation with the AI teacher, and a sentence review ===== */
const MS=(window.RB_MS||[]);
/* listen for one spoken answer; resolves with the text ('' when nothing was heard) */
function hearOnce(btn,opt={}){return new Promise(res=>{let txt='',wav=null,done=false;const fin=()=>{if(!done){done=true;res({txt,wav})}};
 micToggle(btn,async(t,w)=>{txt=t||'';wav=w},{auto:true,silence:opt.silence||1300,max:opt.max||10,wait:opt.wait||7000,keep:true,onState:s=>{if(s==='idle')fin()}}).then(()=>setTimeout(fin,50)).catch(fin);
 setTimeout(fin,(opt.max||10)*1000+25000)})}
const msMatch=(said,ok)=>{const h=' '+spokenWords(said).join(' ')+' ';return ok.some(a=>{const w=spokenWords(a).join(' ');return w&&h.includes(' '+w+' ')})};
/* ---------- the story list ---------- */
V.ms=(id)=>{if(id)return msPlay(decodeURIComponent(id));const seen=ls.get('rb_ms',{});
 set(`<h1>🎧 ${pick('قصص بالأسئلة','Question stories','প্রশ্নের গল্প')}</h1>
 <p class="mut">${pick('المدرس بيحكي قصة قصيرة جملة جملة، ويسألك أسئلة سهلة كتير. جاوب بصوتك بسرعة، كلمة واحدة كفاية. كرّر نفس القصة كام يوم لحد ما ترد من غير تفكير.','The teacher tells a short story and asks lots of easy questions. Answer out loud, fast: one word is enough. Repeat the same story for a few days until you answer without thinking.','শিক্ষক ছোট গল্প বলেন আর অনেক সহজ প্রশ্ন করেন। দ্রুত মুখে উত্তর দিন, এক শব্দই যথেষ্ট। কয়েক দিন একই গল্প চালিয়ে যান।')}</p>
 <div class="grid g3 mt">${MS.map(s=>{const r=seen[s.id];return `<a class="card mscard" href="#ms/${s.id}"><div class="row"><span class="pill lv lv-${s.lv}">${s.lv}</span>${r?`<span class="xs okc">✓ ${r.best}% · ${r.n}×</span>`:''}</div><b class="en mt">${esc(s.title)}</b><span class="sm mut">${esc(pick(s.ar,s.title,s.bn))}</span></a>`}).join('')}</div>`)};
function msPlay(id){const s=MS.find(x=>x.id===id);if(!s)return set(`<div class="empty">${t('soon')}</div>`);S.msRun=null;
 const qn=s.beats.filter(b=>b.t==='q').length;
 set(`<div class="mspage"><a href="#ms" class="sm">← ${pick('القصص','Stories','গল্প')}</a><h1 class="en mt">${esc(s.title)}</h1><p class="mut">${esc(pick(s.ar,'',s.bn))} · ${qn} ${pick('سؤال','questions','প্রশ্ন')}</p>
  <div class="card msctl"><div class="seg"><button class="on" data-msmode="speak">🎤 ${pick('أجاوب بصوتي','I answer out loud','আমি মুখে উত্তর দিই')}</button><button data-msmode="listen">🎧 ${pick('أسمع بس','Just listen','শুধু শুনি')}</button></div>
   <label class="row sm mt"><input type="checkbox" id="msText" checked> ${pick('اعرض الكلام مكتوب','Show the words','লেখা দেখান')}</label>
   <div class="row mt"><button class="btn pri big" data-msgo>▶ ${pick('ابدأ القصة','Start the story','গল্প শুরু')}</button><button class="btn" data-msstop hidden>⏹ ${t('stop')}</button><button class="btn sm mic" id="msMic" hidden>🎤</button></div></div>
  <div id="msLog" class="mslog mt"></div><div id="msEnd"></div></div>`)}
function msLine(kind,html){const box=$('#msLog');if(!box)return null;const d=document.createElement('div');d.className='msl '+kind;d.innerHTML=html;box.append(d);d.scrollIntoView({block:'end',behavior:'smooth'});return d}
async function msRun(s,mode){const run=S.msRun={stop:false};const show=()=>$('#msText')&&$('#msText').checked;let right=0,asked=0;
 $('[data-msgo]').hidden=true;$('[data-msstop]').hidden=false;$('#msLog').innerHTML='';$('#msEnd').innerHTML='';
 for(const b of s.beats){if(run.stop)break;
  const el=msLine(b.t==='s'?'st':'qu',`<span class="who">${b.t==='s'?'📖':'❓'}</span><span class="en tx ${show()?'':'blur'}">${esc(b.x)}</span>`);await say(b.x);if(run.stop)break;
  if(b.t!=='q'){await new Promise(r=>setTimeout(r,250));continue}
  asked++;let ok=false,heard='';
  if(mode==='speak'){const mic=$('#msMic');mic.hidden=false;const a=msLine('me',`<span class="who">🎤</span><span class="tx mut">${pick('جاوب دلوقتي…','Answer now…','এখন উত্তর দিন…')}</span>`);
   const r=await hearOnce(mic,{silence:1200,max:9,wait:6500});mic.hidden=true;if(run.stop)break;heard=r.txt;ok=!!heard&&msMatch(heard,b.ok);
   a.innerHTML=`<span class="who">${ok?'✅':heard?'🔸':'…'}</span><span class="en tx">${heard?esc(heard):pick('ما سمعتش إجابة','No answer heard','উত্তর শোনা যায়নি')}</span>`;if(ok)right++}
  else{await new Promise(r=>setTimeout(r,2200));if(run.stop)break}
  msLine('an',`<span class="who">💬</span><span class="en tx">${esc(b.a)}</span>`);await say(b.a);await new Promise(r=>setTimeout(r,300))}
 $('[data-msgo]').hidden=false;$('[data-msstop]').hidden=true;if(run.stop)return;
 const pct=asked?Math.round(right/asked*100):0;const seen=ls.get('rb_ms',{});const prev=seen[s.id]||{n:0,best:0};
 if(mode==='speak'){seen[s.id]={n:prev.n+1,best:Math.max(prev.best,pct)};ls.set('rb_ms',seen);if(S.user&&pct>=60)API.award('speaking','ms:'+s.id).then(p=>p&&bump(p)).catch(()=>{})}
 const pov=s.pov.split(/(?<=[.!?"])\s+(?=[A-Z])/);
 $('#msEnd').innerHTML=`<div class="card mt c">${mode==='speak'?`<div style="font-size:40px;font-weight:700">${right}/${asked}</div><p>${pct>=80?pick('ممتاز! ردودك سريعة.','Excellent! Fast answers.','চমৎকার! দ্রুত উত্তর।'):pct>=50?pick('كويس! اسمعها تاني بكرة وهتبقى أسرع.','Good! Listen again tomorrow and you will be faster.','ভালো! কাল আবার শুনুন।'):pick('عادي جدًا في الأول. اسمع القصة مرتين وجرّب تاني.','That is normal at first. Listen twice and try again.','শুরুতে এটা স্বাভাবিক। দুবার শুনে আবার চেষ্টা করুন।')}</p>`:''}<button class="btn" data-msgo>↻ ${pick('تاني','Again','আবার')}</button></div>
  <div class="card mt"><h3>🔄 ${pick('نفس القصة من زاوية تانية','Same story, another point of view','একই গল্প, অন্য দৃষ্টিকোণ')}</h3><p class="sm mut">${pick('اسمع ولاحظ إزاي الأفعال اتغيّرت، من غير ما تذاكر قواعد.','Listen and notice how the verbs change, no grammar rules needed.','শুনুন আর লক্ষ্য করুন ক্রিয়া কীভাবে বদলায়।')}</p>
   <p class="en mt"><b>${esc(s.pov_title)}</b></p><div id="msPov">${pov.map(x=>`<div class="line"><button class="ib" data-say="${esc(x)}">🔊</button><span class="en kt">${esc(x)}</span></div>`).join('')}</div>
   <button class="btn pri mt" data-mspov>▶ ${t('playAll')}</button></div>
  <div class="card mt daily"><h3>🎙️ ${pick('احكي القصة بكلامك','Retell the story in your words','নিজের ভাষায় গল্পটা বলুন')}</h3><p class="sm mut">${pick('دقيقة واحدة. مش لازم تبقى مظبوطة، المهم تتكلم.','One minute. It does not need to be perfect; just speak.','এক মিনিট। নিখুঁত হতে হবে না, শুধু বলুন।')}</p>
   <button class="btn pri" data-msretell>🎤 ${pick('ابدأ','Start','শুরু')}</button><div id="msRetell" class="mt"></div></div>`;
 $('#msEnd').scrollIntoView({behavior:'smooth'})}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-msmode],[data-msgo],[data-msstop],[data-mspov],[data-msretell]');if(!b)return;
 const s=MS.find(x=>x.id===decodeURIComponent((S.route.split('/')[1]||'')));if(!s)return;const d=b.dataset;
 if(d.msmode){b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));S.msMode=d.msmode;return}
 if('msgo' in d)return msRun(s,S.msMode||'speak');
 if('msstop' in d){if(S.msRun)S.msRun.stop=true;stopSpeech();if(MIC.rec)MIC.rec.stop('user');return}
 if('mspov' in d){const L=$$('#msPov .line');return sayLines(L.map(n=>n.querySelector('[data-say]').dataset.say),i=>L.forEach((n,j)=>n.classList.toggle('hl',j===i)))}
 if('msretell' in d){const out=$('#msRetell');return micToggle(b,async(said)=>{if(!said)return;out.innerHTML=`<div class="xs mut en">“${esc(said)}”</div><div class="mut mt">…</div>`;
  try{const fb=await ai([{role:'user',parts:[{text:`You are Mr. Robinho, a warm English teacher. The student (level ${startLevel()}, first language ${LLN()}) retold this story out loud: """${s.beats.filter(x=>x.t==='s').map(x=>x.x).join(' ')}""". Their retelling (speech recognition, may contain small errors): """${said}"""\nReply briefly:\n👏 (one sentence of real praise about what they did well)\n✅ Better version: (their retelling in natural, correct English, max 4 sentences, keep their ideas)\n💡 Tip: (one short tip in ${LLN()})`}]}],.4);
   out.innerHTML=`<div class="xs mut en">“${esc(said)}”</div><div class="ai mt">${esc(fb)}</div>`;revAdd(fb.match(/Better version:\s*(.+)/)?.[1])}catch(err){out.innerHTML=`<div class="err">${esc(errMsg(err))}</div>`}},{max:75,silence:3500})}});

/* ---------- a 10-minute conversation with the AI teacher, then a lesson summary ---------- */
const TOPICS=[['life',pick('يومي وحياتي','My day and my life','আমার দিন ও জীবন'),'the student\'s daily life, family and plans'],['work',pick('شغلي','My work','আমার কাজ'),'the student\'s job; if they work in a hotel, real situations with guests'],
 ['travel',pick('السفر','Travel','ভ্রমণ'),'travel, places they visited or want to visit'],['food',pick('الأكل','Food','খাবার'),'food, cooking and restaurants'],['free',pick('أي موضوع','Anything','যেকোনো বিষয়'),'whatever the student wants to talk about']];
V.talk=()=>{const hist=ls.get('rb_talk',[]);S.talk=null;
 set(`<div class="talkpage"><h1>💬 ${pick('حصة محادثة','Conversation lesson','কথোপকথন ক্লাস')}</h1><p class="mut">${pick('حصة صوتية مع المدرس الذكي: هو بيسأل عن حياتك ويسمعك، ويصحّحلك بلطف وهو بيرد، وفي الآخر بيديك ملخص: أخطاءك، وجمل أحسن، وكلمات جديدة.','A voice lesson with the AI teacher: he asks about your life, listens, corrects you gently as he answers, and gives you a summary at the end: mistakes, better sentences and new words.','AI শিক্ষকের সাথে ভয়েস ক্লাস: তিনি প্রশ্ন করেন, শোনেন, আলতো করে শুধরে দেন, শেষে সারসংক্ষেপ দেন।')}</p>
  <div class="card"><b>${pick('المدة','Length','সময়')}</b><div class="seg mt" id="tkLen"><button data-tklen="5">5 ${pick('دقايق','min','মিনিট')}</button><button class="on" data-tklen="10">10 ${pick('دقايق','min','মিনিট')}</button></div>
   <b class="mt" style="display:block">${pick('الموضوع','Topic','বিষয়')}</b><div class="chips mt" id="tkTop">${TOPICS.map((x,i)=>`<button class="chip ${i===0?'on':''}" data-tktop="${x[0]}">${x[1]}</button>`).join('')}</div>
   <button class="btn pri big mt" data-tkstart>🎤 ${pick('ابدأ الحصة','Start the lesson','ক্লাস শুরু')}</button><p class="xs mut mt">${pick('نصيحة: البس سماعة، واتكلم براحتك. مفيش حد بيحكم عليك.','Tip: use headphones and relax. Nobody is judging you.','টিপ: হেডফোন ব্যবহার করুন, নিশ্চিন্তে বলুন।')}</p></div>
  ${hist.length?`<h2 class="mt">${pick('حصصك اللي فاتت','Your past lessons','আগের ক্লাস')}</h2><div class="card">${hist.slice(-8).reverse().map(h=>`<div class="row" style="border-bottom:1px solid var(--line);padding:6px 0"><span class="sm">${new Date(h.at).toLocaleDateString()}</span><span class="sm">${h.min} ${pick('د','min','মি')}</span><span class="sm">🗣️ ${h.words} ${pick('كلمة','words','শব্দ')}</span><span class="sm">⚡ ${h.wpm} ${pick('كلمة/د','wpm','শব্দ/মি')}</span><span class="sm">✏️ ${h.fixes}</span></div>`).join('')}</div>`:''}</div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tklen],[data-tktop]');if(!b)return;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});
const tkSys=(topic,min)=>`You are Mr. Robinho, a friendly, patient English conversation teacher in a one-to-one voice lesson of ${min} minutes. Your student is at level ${startLevel()}; their first language is ${LLN()}. Topic: ${topic}.
Rules: the STUDENT should do most of the talking. Each of your turns is at most 2 short sentences plus ONE open question. Use simple English for the level.
If the student makes a mistake, do not explain grammar; repeat their idea correctly in your answer in a natural way (for example: "Oh, you went to the market yesterday? What did you buy?"). Show real interest, ask follow-up questions about details and feelings.
If the student says only a word, encourage a full sentence warmly. Never say you are an AI. Start now with a warm greeting and a first easy question.`;
async function tkTurn(contents){const r=await ai(contents,.7);return String(r||'').replace(/\*+/g,'').trim()}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-tkstart],[data-tkend]');if(!b)return;
 if('tkend' in b.dataset){if(S.talk)S.talk.end=true;stopSpeech();if(MIC.rec)MIC.rec.stop('user');return}
 const min=+($('#tkLen .on')||{}).dataset?.tklen||10;const tk=($('#tkTop .on')||{}).dataset?.tktop||'life';const topic=(TOPICS.find(x=>x[0]===tk)||TOPICS[0])[2];
 const T=S.talk={end:false,t0:Date.now(),min,H:[{role:'user',parts:[{text:tkSys(topic,min)}]}],me:[],speechMs:0};
 set(`<div class="talkpage"><div class="row"><h1 style="margin:0">💬 ${pick('الحصة شغالة','Lesson in progress','ক্লাস চলছে')}</h1><span class="sp"></span><b id="tkClock" class="en">00:00</b></div>
  <div id="tkLog" class="mslog mt"></div><div class="row mt tkbar"><button class="btn big mic" id="tkMic">🎤</button><span class="sm mut" id="tkHint">${pick('المدرس بيتكلم…','The teacher is speaking…','শিক্ষক বলছেন…')}</span><span class="sp"></span><button class="btn" data-tkend>${pick('إنهاء الحصة','End the lesson','ক্লাস শেষ')}</button></div></div>`);
 const clock=setInterval(()=>{const s=Math.floor((Date.now()-T.t0)/1000);const c=$('#tkClock');if(!c||T.end&&T.done){clearInterval(clock);return}c.textContent=`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;if(s>=min*60)T.end=true},500);
 try{while(!T.end){let tx;try{tx=await tkTurn(T.H)}catch(err){msLine('an',`<span class="err">${esc(errMsg(err))}</span>`);break}
   T.H.push({role:'model',parts:[{text:tx}]});msLine('an',`<span class="who">🧑‍🏫</span><span class="en tx">${esc(tx)}</span>`);$('#tkHint').textContent=pick('المدرس بيتكلم…','The teacher is speaking…','শিক্ষক বলছেন…');
   await say(tx);if(T.end)break;$('#tkHint').textContent=pick('دورك: اتكلم، وأنا هوقف لما تسكت','Your turn: speak, I stop when you pause','আপনার পালা: বলুন');
   const r=await hearOnce($('#tkMic'),{silence:2000,max:45,wait:12000});if(T.end&&!r.txt)break;
   if(!r.txt){T.H.push({role:'user',parts:[{text:'(the student was silent; encourage them kindly and ask an easier question)'}]});continue}
   T.me.push(r.txt);T.speechMs+=(r.wav&&r.wav.speechMs)||0;msLine('me',`<span class="who">🙂</span><span class="en tx">${esc(r.txt)}</span>`);T.H.push({role:'user',parts:[{text:r.txt}]})}}
 finally{T.done=true;T.end=true;clearInterval(clock)}
 await tkSummary(T)});
async function tkSummary(T){const words=T.me.join(' ').split(/\s+/).filter(Boolean).length;const mins=Math.max(1,Math.round((Date.now()-T.t0)/60000));const wpm=T.speechMs>3000?Math.round(words/(T.speechMs/60000)):0;
 const out=document.createElement('div');out.className='card mt';out.innerHTML=`<h2>📝 ${pick('ملخص الحصة','Lesson summary','ক্লাসের সারসংক্ষেপ')}</h2><p class="mut">…</p>`;$('.talkpage').append(out);out.scrollIntoView({behavior:'smooth'});
 if(!T.me.length){out.innerHTML=`<p>${pick('الحصة خلصت قبل ما تتكلم. جرّب تاني وخد وقتك.','The lesson ended before you spoke. Try again and take your time.','আপনি কথা বলার আগেই ক্লাস শেষ। আবার চেষ্টা করুন।')}</p>`;return}
 let J=null;try{const raw=await ai([{role:'user',parts:[{text:`You are an English teacher writing the summary of a conversation lesson. The student's turns (speech recognition, may have small errors):\n${T.me.map((x,i)=>`${i+1}. ${x}`).join('\n')}\nReturn ONLY JSON, no code fence: {"good":["2 short points the student did well"],"fix":[{"said":"student's words","better":"natural correct sentence","why":"very short reason in ${LLN()}"}],"words":[["useful new word or phrase from the topic","meaning in ${LLN()}"]],"next":"one sentence in ${LLN()}: what to practise next"}. At most 5 fixes, exactly 5 words. Ignore tiny recognition errors.`}]}],.3);
  J=JSON.parse(String(raw).replace(/```json|```/g,'').trim().replace(/^[^{]*/,'').replace(/[^}]*$/,''))}catch(e){J=null}
 const fixes=J&&Array.isArray(J.fix)?J.fix:[];
 const h=ls.get('rb_talk',[]);h.push({at:Date.now(),min:mins,words,wpm,fixes:fixes.length});ls.set('rb_talk',h.slice(-50));fixes.forEach(f=>{revAdd(f.better);if(typeof errAdd==='function')errAdd(f.said,f.better,'talk',f.why)});
 if(S.user)API.award('speaking','talk:'+today()).then(p=>p&&bump(p)).catch(()=>{});
 out.innerHTML=`<h2>📝 ${pick('ملخص الحصة','Lesson summary','ক্লাসের সারসংক্ষেপ')}</h2>
  <div class="row"><div class="stat"><b>${mins}</b><span class="xs mut">${pick('دقيقة','minutes','মিনিট')}</span></div><div class="stat"><b>${words}</b><span class="xs mut">${pick('كلمة قلتها','words you said','বলা শব্দ')}</span></div>${wpm?`<div class="stat"><b>${wpm}</b><span class="xs mut">${pick('كلمة في الدقيقة','words per minute','শব্দ/মিনিট')}</span></div>`:''}</div>
  ${J?`${(J.good||[]).length?`<h3 class="mt">👏 ${pick('عملت كويس في','You did well','ভালো করেছেন')}</h3><ul class="en">${J.good.map(g=>`<li>${esc(g)}</li>`).join('')}</ul>`:''}
  ${fixes.length?`<h3 class="mt">✏️ ${pick('جمل أحسن (اتضافت لمراجعتك)','Better sentences (added to your review)','আরও ভালো বাক্য')}</h3>${fixes.map(f=>`<div class="tkfix"><div class="xs mut en">${esc(f.said||'')}</div><div class="en"><button class="ib" data-say="${esc(f.better||'')}">🔊</button> <b>${esc(f.better||'')}</b></div>${f.why?`<div class="xs">${esc(f.why)}</div>`:''}</div>`).join('')}`:''}
  ${(J.words||[]).length?`<h3 class="mt">📚 ${pick('كلمات جديدة','New words','নতুন শব্দ')}</h3>${J.words.map(w=>`<div class="voc"><button class="ib" data-say="${esc(w[0])}">🔊</button><span class="w en">${esc(w[0])}</span><span class="sp mut">${esc(w[1]||'')}</span>${S.user?`<button class="btn sm ghost" data-addword="${esc(w[0])}" data-ar="${esc(w[1]||'')}">＋</button>`:''}</div>`).join('')}`:''}
  ${J.next?`<p class="mt"><b>➡️</b> ${esc(J.next)}</p>`:''}`:`<p class="mut">${pick('مقدرتش أعمل الملخص دلوقتي، بس حصتك اتسجلت.','Could not make the summary now, but your lesson was saved.','এখন সারসংক্ষেপ করা গেল না।')}</p>`}
  <div class="row mt"><a class="btn pri" href="#talk">${pick('حصة جديدة','New lesson','নতুন ক্লাস')}</a>${fixes.length?`<a class="btn" href="#review">${pick('راجع جملك','Review your sentences','বাক্য রিভিউ')}</a>`:''}</div>`}

/* ---------- sentence review: sentences you said wrongly come back after 1, 3, 7 and 14 days ---------- */
const REV_DAYS=[1,3,7,14];
function revAdd(s){s=String(s||'').trim().replace(/^["“]|["”]$/g,'');if(s.length<4||s.length>160||!/[a-z]/i.test(s))return;const q=ls.get('rb_rev',[]);if(q.some(x=>x.s.toLowerCase()===s.toLowerCase()))return;
 q.push({s,step:0,due:Date.now()+864e5});ls.set('rb_rev',q.slice(-120))}
const revDue=()=>ls.get('rb_rev',[]).filter(x=>x.due<=Date.now()&&x.step<REV_DAYS.length);
// sentences the learner said badly in any speaking exercise join the review
const _prh=pronResultHtml;pronResultHtml=function(target,said,wav,pace){try{if(said&&pronCompare(target,said).score<70)revAdd(target)}catch(e){}return _prh(target,said,wav,pace)};
V.review=()=>{const due=revDue();const all=ls.get('rb_rev',[]);
 set(`<h1>🔁 ${pick('راجع جملك','Review your sentences','বাক্য রিভিউ')}</h1><p class="mut">${pick('الجمل اللي غلطت فيها بترجعلك بعد يوم، و3 أيام، وأسبوع، وأسبوعين. قولها صح وتتنقل للمرحلة اللي بعدها.','Sentences you found hard come back after 1, 3, 7 and 14 days. Say one well and it moves on.','কঠিন বাক্যগুলো ১, ৩, ৭ ও ১৪ দিন পরে ফিরে আসে।')}</p>
 <p class="sm">${pick('النهارده','Today','আজ')}: <b>${due.length}</b> · ${pick('في المراجعة','In review','রিভিউতে')}: ${all.filter(x=>x.step<REV_DAYS.length).length} · ${pick('اتعلمتها','Learned','শেখা হয়েছে')}: ${all.filter(x=>x.step>=REV_DAYS.length).length}</p>
 <div class="card mt">${due.length?due.map((x,i)=>`<div class="say-it line"><div class="row" style="flex-wrap:nowrap"><button class="ib" data-say="${esc(x.s)}">🔊</button><span class="en" style="flex:1">${esc(x.s)}</span><button class="btn sm mic" data-revsay="${esc(x.s)}">🎤</button></div><div class="pr"></div></div>`).join(''):`<div class="empty">${pick('مفيش جمل النهارده. برافو! 🎉','Nothing due today. Well done! 🎉','আজ কিছু নেই। দারুণ! 🎉')}</div>`}</div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-revsay]');if(!b)return;const s=b.dataset.revsay;const box=b.closest('.say-it').querySelector('.pr');
 micToggle(b,async(said,wav)=>{const sc=pronCompare(s,said).score;box.innerHTML=_prh(s,said,wav,null);const q=ls.get('rb_rev',[]);const it=q.find(x=>x.s===s);if(!it)return;
  if(sc>=80){it.step++;it.due=Date.now()+(REV_DAYS[it.step]||30)*864e5}else{it.due=Date.now()+864e5}ls.set('rb_rev',q)},{auto:true,max:20})});
let coachRow=function(){const n=revDue().length;return `<div class="coachrow mb"><a class="card cbox" href="#ms"><b>🎧 ${pick('قصص بالأسئلة','Question stories','প্রশ্নের গল্প')}</b><span class="xs mut">${pick('اسمع وجاوب بصوتك','Listen and answer out loud','শুনুন, মুখে উত্তর দিন')}</span></a>
 <a class="card cbox" href="#talk"><b>💬 ${pick('حصة محادثة','Conversation lesson','কথোপকথন ক্লাস')}</b><span class="xs mut">${pick('10 دقايق مع المدرس','10 minutes with the teacher','শিক্ষকের সাথে ১০ মিনিট')}</span></a>
 <a class="card cbox ${n?'due':''}" href="#review"><b>🔁 ${pick('راجع جملك','Review','রিভিউ')}${n?` <span class="pill">${n}</span>`:''}</b><span class="xs mut">${pick('الجمل الصعبة بترجعلك','Hard sentences come back','কঠিন বাক্য ফিরে আসে')}</span></a></div>`};

/* ---------- interests: stories and conversation topics follow what the learner likes ---------- */
const INTERESTS=[['hotel','🏨',()=>pick('الفنادق','Hotels','হোটেল')],['football','⚽',()=>pick('الكورة','Football','ফুটবল')],['food','🍲',()=>pick('الأكل','Food','খাবার')],['travel','✈️',()=>pick('السفر','Travel','ভ্রমণ')],
 ['work','💼',()=>pick('الشغل','Work','কাজ')],['family','👨‍👩‍👧',()=>pick('العيلة','Family','পরিবার')],['study','📚',()=>pick('الدراسة','Study','পড়াশোনা')]];
const myInterests=()=>ls.get('rb_interests',[]);
function interestChips(){const m=myInterests();return `<div class="chips" id="intChips">${INTERESTS.map(([k,e,n])=>`<button class="chip ${m.includes(k)?'on':''}" data-int="${k}">${e} ${n()}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-int]');if(!b)return;let m=myInterests();const k=b.dataset.int;m=m.includes(k)?m.filter(x=>x!==k):[...m,k];ls.set('rb_interests',m);b.classList.toggle('on',m.includes(k))});
const _msList=V.ms;V.ms=(id)=>{if(id)return _msList(id);const m=myInterests();MS.sort((a,b)=>(m.includes(b.tag)?1:0)-(m.includes(a.tag)?1:0));_msList();
 const h=$('#main h1');if(h)h.insertAdjacentHTML('afterend',`<div class="card mb"><b>${pick('اهتماماتك','Your interests','আপনার আগ্রহ')}</b><p class="xs mut">${pick('القصص اللي تهمك بتظهر الأول، والمدرس بيتكلم معاك عنها.','Stories you like come first, and the teacher talks with you about them.','আপনার পছন্দের গল্প আগে আসে।')}</p>${interestChips()}</div>`)};
TOPICS.splice(4,0,['hotel',pick('الفندق','The hotel','হোটেল'),'working in a hotel: guests, check-in, complaints, small talk with guests'],['football',pick('الكورة','Football','ফুটবল'),'football: teams, matches, favourite players']);
const _talk=V.talk;V.talk=()=>{_talk();const m=myInterests();const pref=TOPICS.find(x=>m.includes(x[0]));if(pref){$$('#tkTop .chip').forEach(c=>c.classList.toggle('on',c.dataset.tktop===pref[0]))}};

/* ---------- 20 minutes of listening a day: recorded dialogues, stories and readings at your level, one after another ---------- */
async function listenPlan(){const idx=await nrecLoad();const lv=startLevel();const day=Math.floor(Date.now()/864e5);const items=[];
 const add=(title,lines)=>{const segs=lines.map(t=>idx.m[nrecKey(t)]).filter(Boolean);if(segs.length>=2)items.push({title,segs,sec:segs.reduce((s,x)=>s+(x[2]-x[1])/1000+0.6,0)})};
 const lessons=PATH.filter(l=>l.level===lv&&isReady(l.code));lessons.forEach(l=>{const L=contentFor(l.code);if(L){const {d}=lessonLines(L);add(l.code+' · '+(L.title_en||''),d)}});
 MS.filter(s=>s.lv===lv||(lv<'A2'&&s.lv==='A2')||(lv>'B1'&&s.lv==='B1')).forEach(s=>add('🎧 '+s.title,s.beats.flatMap(b=>b.t==='q'?[b.x,b.a]:[b.x])));
 try{const D=await needLib();(D.reading.texts||[]).filter(x=>x.level===lv).forEach(x=>add('📖 '+(x.title_en||x.title||''),(x.paras||x.p||[]).map(p=>typeof p==='string'?p:p.en||'').filter(Boolean)))}catch(e){}
 // rotate by day, take about 20 minutes
 const start=items.length?day%items.length:0;const out=[];let tot=0;for(let i=0;i<items.length&&tot<1200;i++){const it=items[(start+i)%items.length];out.push(it);tot+=it.sec}return {list:out,sec:Math.round(tot)}}
function runsOf(segs,files){const s=[...segs].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const runs=[];for(const x of s){const r=runs[runs.length-1];if(r&&r.f===x[0]&&x[1]/1000-r.segs[r.segs.length-1][1]<2.5)r.segs.push([x[1]/1000,x[2]/1000]);else runs.push({f:x[0],segs:[[x[1]/1000,x[2]/1000]]})}return runs}
V.listen20=async()=>{const P=S.l20=S.l20||{i:0,playing:false};if(!P.plan)P.plan=await listenPlan();const L=P.plan.list;
 set(`<div class="mspage"><h1>🎧 ${pick('اسمع كتير: 20 دقيقة النهارده','Listen a lot: today\'s 20 minutes','বেশি শুনুন: আজকের ২০ মিনিট')}</h1><p class="mut">${pick('حوارات وقصص وقراءات على قد مستواك، ورا بعض. سيبها شغالة وانت ماشي أو بتطبخ. ودنك بتتعلم حتى لو مش مركز 100%.','Dialogues, stories and readings at your level, one after another. Let it play while you walk or cook.','আপনার লেভেলের সংলাপ, গল্প আর পাঠ, একটার পর একটা।')} · ${startLevel()} · ${Math.round(P.plan.sec/60)} ${pick('دقيقة','min','মিনিট')}</p>
  <div class="card c"><div class="row" style="justify-content:center;gap:14px"><button class="bigmic" data-l20play aria-label="play">${P.playing?'⏸':'▶'}</button><button class="btn" data-l20next>${pick('التالي','Next','পরের')} ⏭</button></div>
   <p class="mt en" id="l20now">${L[P.i]?esc(L[P.i].title):''}</p><div class="steps mt"><i class="on" style="flex:${P.i||.01}"></i><i style="flex:${Math.max(.01,L.length-P.i)}"></i></div></div>
  <div class="card mt">${L.map((x,i)=>`<div class="row l20row ${i===P.i?'hl':''}" style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="xs mut">${i+1}</span><span class="en sm" style="flex:1">${esc(x.title)}</span><span class="xs mut">${Math.max(1,Math.round(x.sec/60))} ${pick('د','min','মি')}</span></div>`).join('')||`<div class="empty">${t('soon')}</div>`}</div>
  <p class="xs mut mt">${pick('الأصوات بتتحفظ على جهازك، فتقدر تسمع بعدين من غير نت.','Voices are kept on your device, so you can listen later without internet.','কণ্ঠগুলো ডিভাইসে থাকে, পরে ইন্টারনেট ছাড়াই শুনতে পারবেন।')}</p></div>`)};
async function l20Loop(){const P=S.l20;const idx=await nrecLoad();const L=P.plan.list;
 if('mediaSession' in navigator){navigator.mediaSession.setActionHandler('pause',()=>l20Stop());navigator.mediaSession.setActionHandler('play',()=>{if(!P.playing)l20Start()});navigator.mediaSession.setActionHandler('nexttrack',()=>{P.skip=true;stopSpeech()})}
 while(P.playing&&P.i<L.length){const it=L[P.i];const tok=++SP.tok;
  if('mediaSession' in navigator){navigator.mediaSession.metadata=new MediaMetadata({title:it.title,artist:'Mr. Robinho',album:pick('اسمع كتير','Listen a lot','বেশি শুনুন')});navigator.mediaSession.playbackState='playing'}
  P.skip=false;for(const r of runsOf(it.segs)){if(!P.playing||P.skip||tok!==SP.tok)break;await playRange(NREC.base+idx.f[r.f],r.segs,tok)}
  if(!P.playing)break;if(tok!==SP.tok&&!P.skip)break;P.i++;if(S.route==='listen20')V.listen20();await new Promise(r=>setTimeout(r,700))}
 if(P.i>=L.length){P.playing=false;if(P.topic&&typeof tpMark==='function'){const d=tpDay(P.topic);if(TPD.plan.find(x=>x.d===d&&x.steps.includes('listen20')))tpMark(P.topic,d,'listen20')}if(S.user)API.award('listening','l20:'+today()).then(p=>p&&bump(p)).catch(()=>{});if(S.route==='listen20')V.listen20()}}
function l20Start(){const P=S.l20;if(!P||!P.plan)return;nrecUnlock&&nrecUnlock();P.playing=true;if(P.i>=P.plan.list.length)P.i=0;if(S.route==='listen20')V.listen20();l20Loop()}
function l20Stop(){const P=S.l20;if(!P)return;P.playing=false;stopSpeech();if('mediaSession' in navigator)navigator.mediaSession.playbackState='paused';if(S.route==='listen20')V.listen20()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-l20play],[data-l20next]');if(!b||!S.l20)return;
 if('l20play' in b.dataset)return S.l20.playing?l20Stop():l20Start();
 if('l20next' in b.dataset){if(S.l20.playing){S.l20.skip=true;stopSpeech();S.l20.i++;S.l20.playing=false;setTimeout(l20Start,150)}else{S.l20.i=Math.min(S.l20.i+1,S.l20.plan.list.length-1);V.listen20()}}});
const _coachRow=coachRow;coachRow=()=>_coachRow().replace('</div>$','')+`<a class="card cbox l20box mb" href="#listen20"><b>🎧 ${pick('اسمع كتير: 20 دقيقة','Listen a lot: 20 minutes','বেশি শুনুন: ২০ মিনিট')}</b><span class="xs mut">${pick('حوارات وقصص على قد مستواك، ورا بعض، وتشتغل من غير نت','Dialogues and stories at your level, one after another, offline too','আপনার লেভেলের সংলাপ ও গল্প, অফলাইনেও')}</span></a>`;

/* leaving a page stops what it was playing or recording: a story, a conversation lesson or the 20-minute listening
   must not keep talking (or open the microphone) on another page */
addEventListener('hashchange',()=>{const r=(location.hash.slice(1)||'').split('/')[0];
 let hit=false;
 if(S.msRun&&r!=='ms'){S.msRun.stop=true;S.msRun=null;hit=true}
 if(S.talk&&!S.talk.done&&r!=='talk'){S.talk.end=true;hit=true}
 if(S.l20&&r!=='listen20'){if(S.l20.playing)hit=true;S.l20.playing=false;if('mediaSession' in navigator){navigator.mediaSession.playbackState='none';['play','pause','nexttrack'].forEach(a=>{try{navigator.mediaSession.setActionHandler(a,null)}catch(e){}})}}
 if(hit){stopSpeech();if(MIC.rec)MIC.rec.stop('user')}});
