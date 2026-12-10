/* ===== Unit tests and the daily speaking challenge ===== */

/* ---------- unit test: 10 questions from the five lessons of a unit, pass mark 80% ---------- */
function unitQuestions(id){const out=[];const lessons=PATH.filter(l=>l.level+'.'+l.unit===id&&isReady(l.code));
 for(const l of lessons){const L=contentFor(l.code);if(!L)continue;const qs=[...(L.ex||[]),...(L.lis&&L.lis.q||[])].filter(x=>x.t==='mc'||x.t==='gap');
  const h=strH(id+l.code);const pickN=Math.min(2,qs.length);const used=new Set();
  for(let k=0;used.size<pickN&&k<20;k++)used.add((h+k*7)%qs.length);
  [...used].forEach(i=>out.push({...qs[i],from:l.code}))}
 return out.sort((a,b)=>strH(id+a.q)-strH(id+b.q)).slice(0,10)}
function uqBtn(id){const qs=PATH.filter(l=>l.level+'.'+l.unit===id&&isReady(l.code)).length;if(qs<3)return '';const sc=S.done.get('quiz:unit:'+id);
 return `<a class="btn sm ${sc!=null?'ghost':''} uqbtn" href="#unitquiz/${id}">📝 ${pick('اختبار الوحدة','Unit test','ইউনিট টেস্ট')}${sc!=null?` · ✓ ${sc}%`:''}</a>`}
V.unitquiz=(id)=>{const qs=unitQuestions(id);if(!S.uq||S.uq.id!==id)S.uq={id,ans:{},ok:{}};const Q=S.uq;const [lv,u]=id.split('.');
 const answered=Object.keys(Q.ans).length,okN=Object.values(Q.ok).filter(Boolean).length,score=qs.length?Math.round(okN/qs.length*100):0;
 const body=qs.map((x,i)=>{const a=Q.ans[i],ok=Q.ok[i];
  if(x.t==='mc')return `<div class="ex"><div class="q ${hasAr(x.q)?'':'en'}">${i+1}. ${esc(x.q)}</div>${x.o.map((o,j)=>`<button class="op ${hasAr(o)?'':'en'} ${a===j?(ok?'good':'bad'):''} ${a!=null&&!ok&&j===x.c?'good':''}" data-uqmc="${i}" data-j="${j}" ${a!=null?'disabled':''}>${esc(o)}</button>`).join('')}${a!=null&&x.why?`<div class="why">${esc(x.why)}</div>`:''}</div>`;
  return `<div class="ex"><div class="q en">${i+1}. ${esc(x.q)}</div><div class="row"><input class="inp en" style="flex:1;min-width:160px" data-uqin="${i}" value="${esc(a||'')}" ${ok!=null?'disabled':''} autocapitalize="off" autocomplete="off"><button class="btn" data-uqgap="${i}" ${ok!=null?'disabled':''}>${t('check')}</button></div>${ok!=null?`<div class="why"><b class="${ok?'okc':'err'}">${ok?t('correct'):t('wrong')}</b>${ok?'':` — ${t('answer')}: <span class="en">${esc(x.a[0])}</span>`}</div>`:''}</div>`}).join('');
 const done=answered===qs.length&&qs.length>0;
 set(`<div style="max-width:760px;margin:0 auto"><a href="#path" class="sm">← ${t('path')}</a>
  <h1 class="mt">📝 ${pick('اختبار الوحدة','Unit test','ইউনিট টেস্ট')} <span class="pill lv lv-${lv}">${lv}</span> <span class="mut sm">${t('unit')} ${u}</span></h1>
  <div class="mut">${esc(unitT(id))} · ${qs.length} ${pick('أسئلة من دروس الوحدة. النجاح من 80%.','questions from the unit lessons. Pass mark 80%.','টি প্রশ্ন, ইউনিটের পাঠ থেকে। পাস নম্বর ৮০%।')}</div>
  <div class="steps mt"><i class="on" style="flex:${Math.max(answered,0.01)}"></i><i style="flex:${Math.max(qs.length-answered,0.01)}"></i></div>
  <div class="card mt">${body||`<div class="empty">${t('soon')}</div>`}</div>
  ${done?`<div class="card mt c"><div style="font-size:44px">${score>=80?'🏅':'💪'}</div><h2>${score}%</h2><p>${score>=80?pick('ممتاز! نجحت في اختبار الوحدة.','Great! You passed the unit test.','চমৎকার! আপনি ইউনিট টেস্টে পাস করেছেন।'):pick('قرّبت! راجع الدروس وجرّب تاني.','Almost! Review the lessons and try again.','প্রায় হয়ে গেছে! পাঠগুলো রিভিউ করে আবার চেষ্টা করুন।')}</p>
   <div class="row" style="justify-content:center"><button class="btn" data-uqretry>↻ ${pick('إعادة الاختبار','Retake','আবার দিন')}</button><a class="btn pri" href="#path">${t('path')}</a></div></div>`:''}</div>`);
 if(done&&!Q.saved){Q.saved=true;if(S.user)(async()=>{try{if(score>=80){await API.saveProgress('quiz:unit:'+id,score);S.done.set('quiz:unit:'+id,score);const p=await API.award('unit_test',id);if(p)bump(p)}}catch(e){toast(errMsg(e))}})();else toast(t('loginNeeded'))}};
document.addEventListener('click',e=>{const el=e.target.closest('button');if(!el||!S.uq)return;const d=el.dataset;
 if(d.uqmc!=null){const x=unitQuestions(S.uq.id)[d.uqmc];S.uq.ans[d.uqmc]=+d.j;S.uq.ok[d.uqmc]=+d.j===x.c;keepY(()=>V.unitquiz(S.uq.id));return}
 if(d.uqgap!=null){const x=unitQuestions(S.uq.id)[d.uqgap];const v=$(`[data-uqin="${d.uqgap}"]`).value;if(!v.trim())return;S.uq.ans[d.uqgap]=v;S.uq.ok[d.uqgap]=x.a.some(a=>normAns(a)===normAns(v));keepY(()=>V.unitquiz(S.uq.id));return}
 if('uqretry' in d){const id=S.uq.id;S.uq=null;V.unitquiz(id);scrollTo(0,0)}});

/* ---------- daily speaking challenge: one question a day, answer by voice, short feedback ---------- */
const DAILY={
 A:["What did you eat for breakfast today?","Describe your bedroom.","What do you usually do on Fridays?","Tell me about your best friend.","What is your favourite food, and why?","What time do you usually get up, and what do you do first?","Describe your city in three sentences.","What did you do last weekend?","What is the weather like today?","Who is in your family?","What do you like doing in your free time?","Describe your job or your school.","What is your favourite place in your town?","What are you going to do tomorrow?","How do you go to work or school?","What did you buy last week?","Tell me about a good holiday.","What is your favourite season, and why?","What can you cook?","Describe your morning routine."],
 B:["Tell me about a time you helped someone.","What would you change about your city?","Describe a difficult day at work and what you learned from it.","Is it better to work for a big company or a small one?","Tell me about a person who inspired you.","What do you think about working from home?","Describe the best meal you have ever had.","How has your life changed in the last five years?","What advice would you give a new hotel employee?","Talk about a problem in your country and a possible solution.","Do you prefer travelling alone or with friends? Why?","Describe a guest or customer you will never forget.","What makes a good manager?","Tell me about a skill you want to learn, and why.","Should everyone learn more than one foreign language?","Describe a tradition in your country.","What would you do if you won a free trip anywhere?","How do you deal with stress?","Tell me about a mistake that taught you something.","Describe your dream job."],
 C:["Is tourism good or bad for local culture?","How will artificial intelligence change customer service?","What does success mean to you?","Should hotels be judged by their staff or by their buildings?","Describe a decision you would make differently today.","Is social media making people more or less connected?","What is the most important quality in a leader, and why?","How can a city balance growth and heritage?","Do online reviews help or hurt small businesses?","What responsibilities do companies have to their workers?","Is it better to be a specialist or a generalist?","How should schools prepare young people for work?","What is one thing your culture could teach the world?","Should luxury be about things or about experiences?","How do you persuade someone who disagrees with you?","What would you say to your younger self?","Is it possible to be truly fluent in a second language?","What makes a story memorable?","How has migration shaped your community?","Describe a moment when you had to be diplomatic."]};
function dailyQ(){const g=startLevel()[0];const list=DAILY[g]||DAILY.A;const d=Math.floor(Date.now()/86400000);return list[d%list.length]}
function dailyCard(){const q=dailyQ();const st=ls.get('rb_daily',{});const done=st.day===today();
 return `<div class="card mb daily"><div class="row"><b>🎙️ ${pick('تحدّي الكلام اليوم','Today\'s speaking challenge','আজকের কথা বলার চ্যালেঞ্জ')}</b><span class="sp"></span><span class="xs mut">${pick('دقيقة واحدة','1 minute','১ মিনিট')}</span></div>
  <div class="row mt" style="flex-wrap:nowrap;align-items:flex-start"><button class="ib" data-say="${esc(q)}" aria-label="listen">🔊</button><div class="en" style="font-size:18px;font-weight:600;flex:1">${esc(q)}</div></div>
  <div class="row mt"><button class="btn ${done?'':'pri'}" data-daily>${done?'🔁 '+pick('جاوب تاني','Answer again','আবার উত্তর দিন'):'🎤 '+pick('جاوب بصوتك','Answer by voice','কণ্ঠে উত্তর দিন')}</button><span class="xs mut">${pick('اتكلم لحد دقيقة. لما تسكت 3 ثواني هوقف لوحدي.','Speak for up to a minute. I stop when you are quiet for 3 seconds.','এক মিনিট পর্যন্ত বলুন। ৩ সেকেন্ড চুপ থাকলে আমি থামব।')}</span></div>
  <div id="dailyOut" class="mt">${done&&st.fb?`<div class="ai">${esc(st.fb)}</div>`:''}</div></div>`}
document.addEventListener('click',async e=>{const el=e.target.closest('[data-daily]');if(!el)return;const q=dailyQ();const out=$('#dailyOut');
 return micToggle(el,async(said,wav)=>{if(!said){out.innerHTML=`<div class="err sm">${pick('لم أسمع كلامًا واضحًا، حاول مرة أخرى.','I did not catch that, try again.')}</div>`;return}
  const url=URL.createObjectURL(wav);out.innerHTML=`<div class="xs mut en">${pick('سمعتُ','Heard')}: “${esc(said)}”</div><div class="mut mt">💭 …</div>`;
  const prompt=`You are Mr. Robinho, a warm English teacher. Your student (level ${startLevel()}, first language ${LLN()}) answered this speaking question by voice: "${q}". Transcript from speech recognition (it may contain small recognition errors): """${said}"""
Reply in exactly this format, short:
✅ Better version: (their answer rewritten in natural, correct English at their level, at most 3 sentences)
💡 Tip: (one short tip in ${LLN()} about their biggest mistake or how to sound more natural)
⭐ Score: x/10`;
  try{const fb=await ai([{role:'user',parts:[{text:prompt}]}],.4);ls.set('rb_daily',{day:today(),fb});
   out.innerHTML=`<div class="xs mut en">${pick('سمعتُ','Heard')}: “${esc(said)}”</div><div class="ai mt">${esc(fb)}</div><button class="btn sm mt" data-playme="${url}">▶ ${pick('اسمع صوتك','Hear yourself')}</button>`;
   if(S.user){const p=await API.award('speaking','daily:'+today());if(p)bump(p)}}catch(err){out.innerHTML=`<div class="err">${esc(errMsg(err))}</div>`}},{max:60,silence:3500})});
