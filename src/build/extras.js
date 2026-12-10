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
  <div class="row mt"><button class="btn ${done?'':'pri'}" data-daily>${done?'🔁 '+pick('جاوب تاني','Answer again','আবার উত্তর দিন'):'🎤 '+pick('جاوب بصوتك','Answer by voice','কণ্ঠে উত্তর দিন')}</button><a class="btn sm ghost" href="#pairs">🎯 ${pick('لعبة الأصوات','Sound pairs','শব্দের খেলা')}</a><span class="xs mut">${pick('اتكلم لحد دقيقة. لما تسكت 3 ثواني هوقف لوحدي.','Speak for up to a minute. I stop when you are quiet for 3 seconds.','এক মিনিট পর্যন্ত বলুন। ৩ সেকেন্ড চুপ থাকলে আমি থামব।')}</span></div>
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

/* ---------- design v8: drawn line icons instead of emoji in the interface (lesson text, chat and posts keep theirs) ---------- */
Object.assign(ICO,{spk:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 slow:'<path d="M3 17h13a4 4 0 0 0 4-4 6 6 0 0 0-12 0v4"/><circle cx="20" cy="9" r="1"/>',flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 2 2 2 3 2-1-2-1-5 0-7z"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
 hotel:'<path d="M4 21V5l8-2 8 2v16M9 21v-4h6v4M8 8h1M15 8h1M8 12h1M15 12h1"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
 moon:'<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',phones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',talk:'<circle cx="9" cy="9" r="4"/><path d="M2 21c1-4 4-6 7-6s6 2 7 6M17 6a5 5 0 0 1 0 6M19.5 3.5a8.5 8.5 0 0 1 0 11"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16zM14 7l3 3"/>',note:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',play:'<path d="M8 5l11 7-11 7z"/>'});
const EMO={'🔊':'spk','🎤':'mic','🎙️':'mic','🎙':'mic','🐢':'slow','🔥':'flame','⭐':'star','🧭':'path','🤖':'spark','🏨':'hotel','💬':'community','🏆':'trophy','📚':'library','🌙':'moon','☀️':'sun','⏹':'stop','▶':'play','📖':'library','🎧':'phones','🗣️':'talk','🗣':'talk','✍️':'pen','✍':'pen','📝':'note'};
const EMO_RE=new RegExp('('+Object.keys(EMO).sort((a,b)=>b.length-a.length).join('|')+')\\uFE0F?','g');
function iconize(root){if(!root||root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{EMO_RE.lastIndex=0;if(!EMO_RE.test(n.data))return NodeFilter.FILTER_REJECT;
  const p=n.parentElement;return !p||p.closest('.md,.ai,.post,.cmt,textarea,input,option,script,style,svg,[data-noico]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
 const list=[];while(w.nextNode())list.push(w.currentNode);
 for(const n of list){const f=document.createDocumentFragment();let last=0;n.data.replace(EMO_RE,(m,e,i)=>{if(i>last)f.append(n.data.slice(last,i));const s=document.createElement('span');s.className='icw';s.innerHTML=ico(EMO[e]);f.append(s);last=i+m.length;return m});
  if(last<n.data.length)f.append(n.data.slice(last));n.replaceWith(f)}}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType===1)iconize(n);else if(n.nodeType===3&&n.parentElement)iconize(n.parentElement)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:false});
addEventListener('DOMContentLoaded',()=>iconize(document.body));
