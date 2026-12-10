/* ===== Life Topics v15: one topic for 7–10 days: words and expressions, a dialogue, a question story, many videos, conversation ===== */
const TPD=(window.RB_TOPICS||{topics:[],plan:[]});
const tpById=id=>TPD.topics.find(t=>t.id===id);
const tpSub=sid=>{for(const t of TPD.topics)for(const s of (t.subs||[]))if(s.id===sid)return [t,s];return [null,null]};
const tpName=x=>pick(x.ar,x.en,x.bn||x.en);
const tpState=()=>ls.get('rb_tp',{});
const tpSave=st=>ls.set('rb_tp',st);
const tpOf=tid=>{const st=tpState();return st[tid]||{done:{},vids:{}}};
function tpPut(tid,fn){const st=tpState();st[tid]=st[tid]||{done:{},vids:{}};fn(st[tid]);tpSave(st)}
const STEP={words:['📖',pick('الكلمات والتعبيرات','Words & expressions','শব্দ ও অভিব্যক্তি')],dialogue:['💬',pick('الحوار','The dialogue','সংলাপ')],story:['🎧',pick('قصة بالأسئلة','Question story','প্রশ্নের গল্প')],
 videos1:['🎬',pick('فيديو واحد','1 video','১টি ভিডিও')],videos2:['🎬',pick('فيديوهين','2 videos','২টি ভিডিও')],say:['🎤',pick('مهمة كلام 60 ثانية','60-second speaking task','৬০ সেকেন্ড কথা')],talk:['🗣️',pick('محادثة مع المعلم الذكي','Talk with the AI teacher','AI শিক্ষকের সাথে কথা')],
 listen20:['🎧',pick('سماع 20 دقيقة من الموضوع','20 minutes of topic listening','২০ মিনিট শোনা')],review:['🔁',pick('مراجعة كل التعبيرات','Review all expressions','সব অভিব্যক্তি রিভিউ')],
 test:['📝',pick('اختبار الموضوع','Topic test','বিষয়ের পরীক্ষা')],speak2:['🎤',pick('اتكلم دقيقتين عن الموضوع','Speak for 2 minutes','২ মিনিট কথা')]};
/* which day the learner is on: the first day with a step not done */
function tpDay(tid){const P=tpOf(tid);for(const d of TPD.plan){if(!d.steps.every(s=>P.done['d'+d.d+':'+s]))return d.d}return 11}
function tpMark(tid,day,step){let fresh=false;tpPut(tid,P=>{const k='d'+day+':'+step;if(!P.done[k]){P.done[k]=1;fresh=true}P.start=P.start||today()});
 if(!fresh)return;const d=TPD.plan.find(x=>x.d===day);const P=tpOf(tid);
 if(d&&d.steps.every(s=>P.done['d'+day+':'+s])){toast(pick(`🎉 خلّصت يوم ${day}!`,`🎉 Day ${day} done!`,`🎉 দিন ${day} শেষ!`));
  if(S.user){API.saveProgress('tp:'+tid+':d'+day,100).catch(()=>{});API.award('lesson','tp:'+tid+':d'+day).then(p=>p&&bump(p)).catch(()=>{})}
  if(day===10)tpPut(tid,P=>{P.badge=today()})}}
/* pull finished days from the server, so progress follows the learner to another device */
async function tpSync(){if(!S.user||S.tpSynced)return;S.tpSynced=1;try{const rows=await API.progress();const st=tpState();let ch=false;
 (rows||[]).forEach(r=>{const m=String(r.lesson_code||'').match(/^tp:([\w-]+):d(\d+)$/);if(!m)return;const d=TPD.plan.find(x=>x.d===+m[2]);if(!d)return;st[m[1]]=st[m[1]]||{done:{},vids:{}};d.steps.forEach(s=>{const k='d'+d.d+':'+s;if(!st[m[1]].done[k]){st[m[1]].done[k]=1;ch=true}})});if(ch)tpSave(st)}catch(e){}}
const tpCur=()=>ls.get('rb_tp_cur','');
/* ---- list of the 20 topics ---- */
V.topics=async()=>{await tpSync();const cur=tpCur();
 const card=t=>{if(!t.ready)return `<div class="card tpc soon"><div class="row" style="flex-wrap:nowrap"><span class="tpi">${t.icon}</span><div><b>${esc(tpName(t))}</b><div class="xs mut">${esc(t.soon.join(' · '))}</div></div><span class="sp"></span><span class="pill">${pick('قريباً','Soon','শীঘ্রই')}</span></div></div>`;
  const day=tpDay(t.id),P=tpOf(t.id),pct=Math.round(Math.min(10,day-1)*10);
  return `<a class="card tpc ${cur===t.id?'cur':''}" href="#topic/${t.id}"><div class="row" style="flex-wrap:nowrap"><span class="tpi">${t.icon}</span><div style="flex:1"><b>${esc(tpName(t))}</b><div class="xs mut">${t.subs.map(s=>esc(tpName(s))).join(' · ')}</div>
   <div class="prog mt"><i style="width:${pct}%"></i></div><div class="xs mut mt">${P.badge?pick('🏅 أتقنت الموضوع','🏅 Mastered','🏅 আয়ত্ত'):day>1?pick(`يوم ${Math.min(day,10)} من 10`,`Day ${Math.min(day,10)} of 10`,`দিন ${Math.min(day,10)}/10`):pick('10 أيام · ابدأ','10 days · start','১০ দিন · শুরু')} · ${t.subs.reduce((n,s)=>n+s.videos.length,0)} ${pick('فيديو','videos','ভিডিও')}</div></div></div></a>`};
 set(`<h1>🗣️ ${pick('مواضيع الحياة','Life topics','জীবনের বিষয়')}</h1>
 <p class="mut">${pick('عشان تتكلم في أي موضوع، لازم يكون عندك كلماته وجمله الجاهزة. هنا كل موضوع بتعيش فيه أسبوع لأسبوع ونص: كلمات وتعبيرات بالصوت، حوار، قصة بالأسئلة، فيديوهات كتير من يوتيوب في نفس الموضوع، ومحادثة مع المعلم الذكي.','To talk about anything you need its words and ready phrases. Live in one topic for 7–10 days: expressions with audio, a dialogue, a question story, many YouTube videos on the same topic, and a conversation with the AI teacher.','যেকোনো বিষয়ে কথা বলতে সেই বিষয়ের শব্দ ও বাক্য লাগে। প্রতিটি বিষয়ে ৭–১০ দিন থাকুন।')}</p>
 <div class="card mb tpwhy"><b>${pick('ليه بتنفع؟','Why it works','কেন কাজ করে')}</b><p class="sm">${pick('لما تسمع مصادر كتير في نفس الموضوع، نفس الكلمات بتتكرر عليك بشكل طبيعي، فالفهم بيعلى بسرعة والجمل بتطلع منك لوحدها. وبنتعلم الكلمات حسب الموقف (مش قوائم متشابهة) عشان ما تتلخبطش.','Many sources on one topic repeat the same words naturally, so understanding grows fast and the phrases come out on their own. Words are learned by situation, not in lists of look-alikes, so they don\'t get mixed up.','একই বিষয়ের অনেক উৎস শুনলে একই শব্দ বারবার আসে, তাই বোঝা দ্রুত বাড়ে।')}</p></div>
 <div class="grid g2">${TPD.topics.map(card).join('')}</div>`)};
/* ---- one topic: the 10-day plan ---- */
V.topic=async(tid)=>{await tpSync();const T=tpById(tid);if(!T||!T.ready)return go('topics');ls.set('rb_tp_cur',tid);const day=tpDay(tid),P=tpOf(tid);
 const stepLink=(d,s)=>{const sub=d.s>=0?T.subs[d.s]:null;const sid=sub?sub.id:T.subs[0].id;
  const href={words:`tsub/${sid}/words`,dialogue:`tsub/${sid}/dialogue`,story:`tsub/${sid}/story`,videos1:`tsub/${sid}/videos`,videos2:`tsub/${sid}/videos`,say:`tsub/${sid}/say`,talk:`tsub/${sid}/talk`,listen20:`tlisten/${tid}`,review:`treview/${tid}`,test:`ttest/${tid}`,speak2:`tspeak/${tid}`}[s];
  const done=P.done['d'+d.d+':'+s];return `<a class="tpstep ${done?'ok':''}" href="#${href}" data-tpday="${d.d}" data-tpstep="${s}"><span>${STEP[s][0]}</span><span>${STEP[s][1]}${sub&&d.d!==day?'':''}</span><span class="sp"></span>${done?'✓':'›'}</a>`};
 const days=TPD.plan.map(d=>{const sub=d.s>=0?T.subs[d.s]:null;const all=d.steps.every(s=>P.done['d'+d.d+':'+s]);
  return `<div class="card tpday ${d.d===day?'now':''} ${all?'done':''}"><div class="row"><b>${pick('يوم','Day','দিন')} ${d.d}</b><span class="xs mut">${sub?esc(tpName(sub)):pick('الموضوع كله','The whole topic','পুরো বিষয়')}</span><span class="sp"></span>${all?'✅':d.d===day?`<span class="pill">${pick('النهارده','Today','আজ')}</span>`:''}</div>
  ${d.d===day||all?`<div class="mt">${d.steps.map(s=>stepLink(d,s)).join('')}</div>`:`<div class="xs mut mt">${d.steps.map(s=>STEP[s][1]).join(' · ')}</div>`}</div>`}).join('');
 set(`<a href="#topics" class="sm">← ${pick('مواضيع الحياة','Life topics','জীবনের বিষয়')}</a>
 <h1 class="mt">${T.icon} ${esc(tpName(T))}</h1><p class="mut">${esc(T.why)}</p>
 ${P.badge?`<div class="card mb tpbadge">🏅 <b>${pick('أتقنت الموضوع ده!','You mastered this topic!','আপনি বিষয়টি আয়ত্ত করেছেন!')}</b> <span class="xs mut">${esc(P.badge)}</span></div>`:''}
 <div class="grid g3 mb">${T.subs.map(s=>`<a class="card tpsub" href="#tsub/${s.id}"><b>${esc(tpName(s))}</b><div class="xs mut">${s.ex.length} ${pick('تعبير','expressions','অভিব্যক্তি')} · ${s.wd.length} ${pick('كلمة','words','শব্দ')} · ${s.videos.length} ${pick('فيديو','videos','ভিডিও')}</div></a>`).join('')}</div>
 <h2>${pick('خطة الـ 10 أيام','The 10-day plan','১০ দিনের পরিকল্পনা')}</h2><p class="xs mut">${pick('يوم ورا يوم، بس لو عندك وقت كمّل. كل خطوة بتتعلّم ✓ لما تخلّصها.','Day by day; go faster if you have time. Each step gets a ✓ when it\'s done.','দিনে দিনে; সময় থাকলে এগিয়ে যান।')}</p>${days}`)};
/* the step a page belongs to, so finishing it ticks the plan */
function tpTick(sid,step){const [T,s]=tpSub(sid);if(!T)return;const i=T.subs.indexOf(s);const day=tpDay(T.id);
 const d=TPD.plan.find(x=>x.d===day&&(x.s===i||x.s<0)&&x.steps.includes(step))||TPD.plan.find(x=>x.s===i&&x.steps.includes(step)&&!tpOf(T.id).done['d'+x.d+':'+step]);if(d)tpMark(T.id,d.d,step)}
/* ---- a subtopic ---- */
const TPTABS=[['words','📖',pick('الكلمات والتعبيرات','Words & expressions','শব্দ ও অভিব্যক্তি')],['dialogue','💬',pick('الحوار','Dialogue','সংলাপ')],['videos','🎬',pick('الفيديوهات','Videos','ভিডিও')],['story','🎧',pick('القصة','Story','গল্প')],['talk','🗣️',pick('المحادثة','Conversation','কথোপকথন')],['say','🎤',pick('مهمة الكلام','Speaking task','কথা বলা')]];
const exRow=(x,i)=>`<div class="tpex say-it" id="tpx${i}"><div class="row" style="flex-wrap:nowrap;gap:8px"><button class="ib" data-say="${esc(x.en)}" aria-label="listen">🔊</button><b class="en" style="flex:1">${esc(x.en)}</b></div>
 ${LANG==='bn'?'':`<div class="tpar">${esc(x.ar)}</div>`}<div class="row tpexs" style="flex-wrap:nowrap;gap:8px"><button class="ib sm" data-say="${esc(x.ex)}" aria-label="listen">🔈</button><span class="en sm">${esc(x.ex)}</span></div></div>`;
const wdRow=w=>`<div class="tpwd"><button class="ib" data-say="${esc(w.en.split(' / ')[0])}" aria-label="listen">🔊</button><div><b class="en">${esc(w.en)}</b> <span class="en xs mut">${esc(w.ipa)}</span><div class="xs">${LANG==='bn'?'':`<span class="tpeasy">${esc(w.easy)}</span> · ${esc(w.ar)}`}</div></div></div>`;
V.tsub=async(sid,tab)=>{const [T,s]=tpSub(sid);if(!T)return go('topics');tab=tab||'words';const P=tpOf(T.id);
 const tabs=`<div class="seg mb tptabs">${TPTABS.map(x=>`<button class="${tab===x[0]?'on':''}" data-go="tsub/${sid}/${x[0]}">${x[1]} ${x[2]}</button>`).join('')}</div>`;
 let body='';
 if(tab==='words'){body=`<h2>${pick('التعبيرات','Expressions','অভিব্যক্তি')} <span class="xs mut">(${s.ex.length})</span></h2><p class="xs mut">${pick('اسمع التعبير، وبعدين اسمع الجملة وقولها بصوتك. ده أهم جزء: الجمل الجاهزة هي اللي بتخليك تتكلم بسرعة.','Hear each expression, then its sentence, and say it out loud. Ready phrases are what make you fast.','প্রতিটি অভিব্যক্তি শুনুন ও জোরে বলুন।')}</p>
  <div class="row mb"><button class="btn sm" data-tpaddrev="${sid}">🔁 ${pick('ضيف الكل للمراجعة','Add all to review','সব রিভিউতে যোগ করুন')}</button></div><div class="tpexs-list">${s.ex.map(exRow).join('')}</div>
  <h2 class="mt">${pick('الكلمات ونطقها','Words & pronunciation','শব্দ ও উচ্চারণ')}</h2><div class="grid g2">${s.wd.map(wdRow).join('')}</div>
  <button class="btn pri mt" data-tpdone="${sid}:words">✓ ${pick('خلّصت الكلمات','I\'ve done the words','শব্দ শেষ')}</button>`}
 else if(tab==='dialogue'){body=`<p class="xs mut">${pick('اسمع الحوار كله، وبعدين اسمع كل سطر لوحده وقوله وراه.','Hear the whole dialogue, then each line, and repeat it.','পুরো সংলাপ শুনুন, তারপর প্রতিটি লাইন বলুন।')}</p>
  <button class="btn pri mb" data-playlines="tpdlg">▶ ${pick('شغّل الحوار','Play the dialogue','সংলাপ চালান')}</button><div id="tpdlg" class="card">${s.dlg.map(([sp,tx])=>`<div class="line row" style="flex-wrap:nowrap;gap:8px"><button class="ib" data-say="${esc(tx)}">🔊</button><b class="xs mut" style="min-width:22px">${esc(sp)}</b><span class="en">${esc(tx)}</span></div>`).join('')}</div>
  <button class="btn pri mt" data-tpdone="${sid}:dialogue">✓ ${pick('خلّصت الحوار','I\'ve done the dialogue','সংলাপ শেষ')}</button>`}
 else if(tab==='videos'){const seen=P.vids||{};const n=s.videos.filter(v=>seen[v.id]).length;
  body=`<div class="row mb"><b>${pick(`شفت ${n} من ${s.videos.length}`,`Watched ${n} of ${s.videos.length}`,`${s.videos.length}টির মধ্যে ${n}টি দেখা`)}</b></div><p class="xs mut">${pick('مترتبة من الأسهل للأصعب. قبل كل فيديو هتلاقي تعبيراته وكلماته بالنطق، ذاكرهم الأول وبعدين اتفرّج.','Easiest first. Each video shows its expressions and words first: study them, then watch.','সহজ থেকে কঠিন। আগে অভিব্যক্তি, তারপর ভিডিও।')}</p>
  <div class="vgrid">${[...s.videos].sort((a,b)=>a.lv.localeCompare(b.lv)||a.dur-b.dur).map(v=>`<a class="vcard" href="#tvid/${sid}/${v.id}"><div class="vthumb" style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')"><span class="vdur en">${vidDur(v.dur)}</span>${seen[v.id]?'<span class="vdone">✓</span>':''}</div>
   <div class="vmeta"><div class="row" style="gap:6px"><span class="pill lv lv-${esc(v.lv)}">${esc(v.lv)}</span><span class="xs mut">${v.ex.length} ${pick('تعبير','expressions','অভিব্যক্তি')}</span></div><b class="en vt">${esc(v.title)}</b><span class="xs mut en">${esc(v.ch)}</span></div></a>`).join('')}</div>`}
 else if(tab==='story'){const st=MS.find(x=>x.id===s.story);body=st?`<div class="card"><b class="en">${esc(st.title)}</b><p class="sm">${esc(pick(st.ar,st.title,st.bn))}</p><p class="xs mut">${pick('قصة قصيرة، وبعد كل جملة سؤال سهل جاوب عليه بصوتك بسرعة.','A short story with quick easy questions: answer out loud, fast.','ছোট গল্প, দ্রুত উত্তর দিন।')}</p><a class="btn pri" href="#ms/${st.id}" data-tpdone="${sid}:story">▶ ${pick('ابدأ القصة','Start the story','গল্প শুরু')}</a></div>`:''}
 else if(tab==='talk'){body=`<div class="card"><p>${pick('محادثة صوتية مع المعلم الذكي في الموضوع ده بالظبط. هيستخدم تعبيرات الموضوع ويصحّحلك.','A voice conversation with the AI teacher on exactly this topic. It uses the topic\'s expressions and corrects you.','ঠিক এই বিষয়ে AI শিক্ষকের সাথে কথা।')}</p><a class="btn pri" href="#talk" data-tptalk="${sid}">🗣️ ${pick('ابدأ المحادثة','Start talking','কথা শুরু')}</a></div>`}
 else if(tab==='say'){body=`<div class="card say-it"><div class="row" style="flex-wrap:nowrap;gap:8px"><button class="ib" data-say="${esc(s.task)}">🔊</button><b class="en">${esc(s.task)}</b></div>
  <p class="xs mut mt">${pick('اتكلم 60 ثانية. حاول تستخدم 3 تعبيرات على الأقل من الموضوع. هنقولك سمعنا إيه، وأنهي تعبيرات استخدمتها.','Speak for 60 seconds and use at least 3 of the topic\'s expressions. We\'ll show what we heard and which expressions you used.','৬০ সেকেন্ড বলুন, অন্তত ৩টি অভিব্যক্তি ব্যবহার করুন।')}</p>
  <button class="btn pri mic" data-tpsay="${sid}">🎤 ${pick('اتكلم','Speak','বলুন')}</button><div class="tpsayout mt"></div></div>`}
 set(`<a href="#topic/${T.id}" class="sm">← ${T.icon} ${esc(tpName(T))}</a><h1 class="mt">${esc(tpName(s))} <span class="pill lv lv-${s.lv}">${s.lv}</span></h1>${tabs}${body}`)};
/* how many of the expressions a spoken answer used (key words of each expression, loosely) */
const tpKey=e=>e.toLowerCase().replace(/[^a-z' ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!/^(the|and|you|your|for|can|could|please|have|this|that|with|are|what|how|its|it's|i'd|i'm|is|to)$/.test(w));
function tpUsed(said,ex){const t=' '+String(said||'').toLowerCase().replace(/[^a-z' ]/g,' ')+' ';return ex.filter(x=>{const k=tpKey(x.en.split(' / ')[0].replace(/…/g,''));return k.length&&k.every(w=>t.includes(' '+w+' ')||t.includes(' '+w.replace(/s$/,'')+' '))})}
async function tpSpeak(b,ex,onDone,max=70){const box=b.parentElement.querySelector('.tpsayout');micToggle(b,async(said)=>{if(!said){box.innerHTML=`<div class="xs mut">${pick('ما سمعناش كلام. جرّب تاني وقرّب الموبايل.','We didn\'t hear anything. Try again, closer to the phone.','কিছু শোনা যায়নি।')}</div>`;return}
 const used=tpUsed(said,ex);const words=said.split(/\s+/).filter(Boolean).length;
 box.innerHTML=`<div class="card"><div class="xs mut">${pick('سمعنا','We heard','আমরা শুনেছি')}:</div><p class="en">“${esc(said)}”</p><div class="row xs"><span>🗣️ ${words} ${pick('كلمة','words','শব্দ')}</span><span>✨ ${used.length} ${pick('تعبير من الموضوع','topic expressions','বিষয়ের অভিব্যক্তি')}</span></div>${used.length?`<div class="chips mt">${used.map(x=>`<span class="chip on en">${esc(x.en)}</span>`).join('')}</div>`:''}
  <p class="sm mt">${used.length>=3?pick('ممتاز! استخدمت تعبيرات الموضوع 👏','Great! You used the topic\'s expressions 👏','দারুণ! 👏'):pick('كويس! المرة الجاية حاول تدخّل 3 تعبيرات من الموضوع.','Good! Next time try to use 3 of the topic\'s expressions.','ভালো! পরের বার ৩টি অভিব্যক্তি ব্যবহার করুন।')}</p></div>`;
 if(words>=15)onDone&&onDone();if(S.user&&words>=15)API.award('speaking','tp:'+b.dataset.tpsay+':'+today()).then(p=>p&&bump(p)).catch(()=>{})},{max})}
/* ---- one video: expressions and words first, key moments, the video, then questions ---- */
let TYP=null;
V.tvid=async(sid,vid)=>{const [T,s]=tpSub(sid);if(!T)return go('topics');const v=s.videos.find(x=>x.id===vid);if(!v)return go('tsub/'+sid+'/videos');
 const ex=v.ex.map(i=>s.ex[i]),wd=v.wd.map(i=>s.wd[i]);const list=[...s.videos].sort((a,b)=>a.lv.localeCompare(b.lv)||a.dur-b.dur);const next=list[list.indexOf(v)+1];
 const qs=tpQuiz(ex,v.id);
 set(`<div class="vpage"><a href="#tsub/${sid}/videos" class="sm">← ${esc(tpName(s))}</a>
 <h1 class="en mt vtitle">${esc(v.title)}</h1><div class="row xs mut mb"><span class="pill lv lv-${esc(v.lv)}">${esc(v.lv)}</span><span>${vidDur(v.dur)}</span><span class="sp"></span><a class="en" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${esc(v.ch)} ↗</a></div>
 <div class="card mb"><b>${pick('هتتعلم إيه','What you\'ll learn','কী শিখবেন')}</b><p class="sm">${esc(v.ar)}</p></div>
 <details class="card mb tpprep" open><summary><b>① ${pick('قبل ما تتفرج: التعبيرات','Before you watch: expressions','দেখার আগে: অভিব্যক্তি')} (${ex.length})</b></summary>
  <p class="xs mut">${pick('دي تعبيرات الموقف اللي الفيديو بيتكلم عنه. اسمعها وقولها، وبعدين دوّر عليها وانت بتتفرج.','The key expressions for the situation in this video. Hear and say them, then listen for them while you watch.','এই ভিডিওর পরিস্থিতির মূল অভিব্যক্তি।')}</p>
  <div class="tpexs-list">${ex.map(exRow).join('')}</div><button class="btn sm mt" data-tpaddrev="${sid}" data-tpv="${v.id}">🔁 ${pick('ضيف التعبيرات دي للمراجعة','Add these to review','রিভিউতে যোগ করুন')}</button></details>
 <details class="card mb"><summary><b>② ${pick('الكلمات ونطقها','Words & pronunciation','শব্দ ও উচ্চারণ')} (${wd.length})</b></summary><div class="grid g2 mt">${wd.map(wdRow).join('')}</div></details>
 ${v.moments.length?`<div class="card mb"><b>③ ${pick('اسمع كويس عند','Listen carefully at','মনোযোগ দিয়ে শুনুন')}</b><div class="mt">${v.moments.map(m=>`<button class="btn sm tpmom" data-tpseek="${m[0]}"><span class="en">${vidDur(m[0])}</span> · <span class="en">${esc(m[1])}</span></button>`).join('')}</div></div>`:''}
 <div class="vplayer" id="tvbox"><button class="vposter" data-tvplay style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')" aria-label="play"><span class="vpbtn">▶</span></button></div>
 <div class="row mt vctl"><button class="btn sm" data-tvrate="0.75">0.75×</button><button class="btn sm" data-tvrate="1">1×</button><button class="btn sm" data-tvback>⟲ 5s</button></div>
 <h2 class="mt">${pick('اختبر نفسك','Check yourself','নিজেকে যাচাই করুন')}</h2><div id="tpq">${qs.map((q,i)=>`<div class="ex"><div class="q">${i+1}. ${pick('يعني إيه','What does this mean','এর অর্থ কী')}: <b class="en">${esc(q.en)}</b></div>${q.o.map((o,j)=>`<button class="op" data-tpq="${i}" data-j="${j}" data-c="${q.c}">${esc(o)}</button>`).join('')}</div>`).join('')}</div>
 <div class="card mt say-it"><b>🎤 ${pick('سؤال كلام','Speaking question','কথা বলার প্রশ্ন')}</b><div class="row mt" style="flex-wrap:nowrap;gap:8px"><button class="ib" data-say="${esc(s.task)}">🔊</button><span class="en">${esc(s.task)}</span></div><button class="btn pri mic mt" data-tpsay="${sid}" data-tpvid="${v.id}">🎤 ${pick('اتكلم','Speak','বলুন')}</button><div class="tpsayout mt"></div></div>
 <div class="row mt"><button class="btn" data-tpwatched="${sid}:${v.id}">✓ ${pick('اتفرجت عليه','I watched it','দেখেছি')}</button><span class="sp"></span>${next?`<a class="btn pri" href="#tvid/${sid}/${next.id}">${pick('الفيديو اللي بعده','Next video','পরের ভিডিও')} ›</a>`:''}</div>
 <p class="xs mut mt">${pick('الفيديو بيتعرض من يوتيوب من مكانه الأصلي، واسم القناة فوق. المنصة ما لهاش علاقة بالقناة.','The video plays from YouTube; the channel is named above. The platform is not connected with the channel.','ভিডিওটি ইউটিউব থেকে চলে।')}</p></div>`)};
/* meaning questions from the video's expressions: right Arabic meaning + two others from the same list */
function tpQuiz(ex,seed){const h=[...seed].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);const pickN=(arr,n,o)=>arr.map((x,i)=>[x,(i*7919+h+o)>>>0]).sort((a,b)=>a[1]%97-b[1]%97).slice(0,n).map(x=>x[0]);
 return pickN(ex,3,1).map((x,k)=>{const wrong=pickN(ex.filter(y=>y!==x),2,k+3).map(y=>y.ar);const o=[...wrong];const c=(h>>>0)%3;o.splice(c,0,x.ar);return {en:x.en,o,c:o.indexOf(x.ar)}})}
async function tvStart(id,at){const box=$('#tvbox');if(!box)return;box.innerHTML='<div id="tvyt"></div>';await ytApi();if(TYP){try{TYP.destroy()}catch(e){}}
 TYP=new YT.Player('tvyt',{videoId:id,host:'https://www.youtube-nocookie.com',playerVars:{playsinline:1,rel:0,modestbranding:1,autoplay:1,start:at||0},
  events:{onReady:e=>{try{e.target.playVideo()}catch(x){}},onStateChange:e=>{if(e.data===0)tpWatched(S.route.split('/')[1],id)},onError:()=>{box.innerHTML=`<div class="verr"><b>${pick('الفيديو ده مش متاح للعرض هنا دلوقتي.','This video cannot be shown here right now.','ভিডিওটি এখন দেখানো যাচ্ছে না।')}</b><p class="sm"><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${pick('افتحه على يوتيوب','Open it on YouTube','ইউটিউবে খুলুন')} ↗</a></p></div>`;tpReportDead(id)}}})}
function tpReportDead(id){const k='rb_tp_dead';const d=ls.get(k,{});if(d[id])return;d[id]=today();ls.set(k,d);try{if(S.user&&API.saveSetting)API.settings().then(rows=>{const r=(rows||[]).find(x=>x.key==='tp_dead');const v=(r&&r.value)||{};if(v[id])return;v[id]=today();return API.saveSetting('tp_dead',v)}).catch(()=>{})}catch(e){}}
function tpWatched(sid,id){const [T]=tpSub(sid);if(!T)return;let fresh=false;tpPut(T.id,P=>{P.vids=P.vids||{};if(!P.vids[id]){P.vids[id]=1;fresh=true}});
 if(!fresh)return;toast(pick('✓ اتسجّل الفيديو','✓ Video saved','✓ ভিডিও সংরক্ষিত'));
 /* videos steps: a day with "videos1" needs one new video of that subtopic, "videos2" needs two */
 const day=tpDay(T.id);const d=TPD.plan.find(x=>x.d===day);if(!d)return;const st=d.steps.find(s=>s==='videos1'||s==='videos2');if(!st)return;
 const P=tpOf(T.id);P.dv=P.dv||{};const key='d'+day;tpPut(T.id,Q=>{Q.dv=Q.dv||{};Q.dv[key]=(Q.dv[key]||0)+1});if((tpOf(T.id).dv[key])>=(st==='videos2'?2:1))tpMark(T.id,day,st)}
/* ---- the whole topic: 20-minute listening, review, test, 2-minute talk ---- */
function tpLines(T){const L=[];T.subs.forEach(s=>{s.dlg.forEach(d=>L.push(d[1]));s.ex.forEach(x=>{L.push(x.en);L.push(x.ex)})});return L}
V.tlisten=async(tid)=>{const T=tpById(tid);if(!T)return go('topics');const idx=await nrecLoad();
 const items=[];T.subs.forEach(s=>{const add=(title,lines)=>{const segs=lines.map(t=>idx.m[nrecKey(t)]).filter(Boolean);if(segs.length>=2)items.push({title,segs,sec:segs.reduce((n,x)=>n+(x[2]-x[1])/1000+0.6,0)})};
  add('💬 '+s.en,s.dlg.map(d=>d[1]));const st=MS.find(x=>x.id===s.story);if(st)add('🎧 '+st.title,st.beats.flatMap(b=>b.t==='q'?[b.x,b.a]:[b.x]));
  for(let i=0;i<s.ex.length;i+=8)add('📖 '+s.en+' '+(i/8+1),s.ex.slice(i,i+8).flatMap(x=>[x.en,x.ex]))});
 const out=[];let tot=0;for(let r=0;tot<1200&&r<3;r++)for(const it of items){if(tot>=1200)break;out.push(it);tot+=it.sec}
 if(S.l20&&S.l20.playing)l20Stop();S.l20={i:0,playing:false,plan:{list:out,sec:Math.round(tot)},topic:tid};go('listen20')};
V.treview=async(tid)=>{const T=tpById(tid);if(!T)return go('topics');let n=0;T.subs.forEach(s=>s.ex.forEach(x=>{const before=ls.get('rb_rev',[]).length;revAdd(x.ex);if(ls.get('rb_rev',[]).length>before)n++}));
 const day=tpDay(tid);if(TPD.plan.find(d=>d.d===day&&d.steps.includes('review')))tpMark(tid,day,'review');toast(pick(`🔁 اتضاف ${n} جملة لمراجعتك`,`🔁 ${n} sentences added to your review`,`🔁 ${n}টি বাক্য যোগ হয়েছে`));go('review')};
V.ttest=async(tid)=>{const T=tpById(tid);if(!T)return go('topics');const ex=T.subs.flatMap(s=>s.ex);const qs=tpQuiz(ex,'t'+today()).concat(tpQuiz(ex,'u'+today()),tpQuiz(ex,'w'+today())).slice(0,9);S.tpt={tid,ok:0,n:0,total:qs.length};
 set(`<a href="#topic/${tid}" class="sm">← ${T.icon} ${esc(tpName(T))}</a><h1 class="mt">📝 ${pick('اختبار الموضوع','Topic test','বিষয়ের পরীক্ষা')}</h1><p class="xs mut">${pick('7 من 9 أو أكتر وتنجح.','7 of 9 or more to pass.','৯টির মধ্যে ৭টি পেলে পাস।')}</p>
 <div id="tpq">${qs.map((q,i)=>`<div class="ex"><div class="q">${i+1}. <button class="ib sm" data-say="${esc(q.en)}">🔊</button> <b class="en">${esc(q.en)}</b></div>${q.o.map((o,j)=>`<button class="op" data-tpq="${i}" data-j="${j}" data-c="${q.c}" data-tpt="1">${esc(o)}</button>`).join('')}</div>`).join('')}</div><div id="tptres"></div>`)};
V.tspeak=async(tid)=>{const T=tpById(tid);if(!T)return go('topics');const ex=T.subs.flatMap(s=>s.ex);const q={hotel:'Tell me about a day at a hotel: booking, checking in, a problem, and how it was solved.',health:'Tell me about the last time you were sick: your symptoms, the doctor or the pharmacy, and how you got better.',travel:'Tell me about a trip: the airport, how you got around, and a time you asked for directions.',me:'Introduce yourself to a new friend: who you are, your normal day, and your family.',work:'Tell me about your work: how you got the job, a normal day, and your boss and colleagues.',food:'Tell me about food in your life: a restaurant you like, a dish you can cook, and how healthy you eat.',shop:'Tell me about shopping and money: something you bought, a good bargain, and how you manage your money.',emergency:'Tell me about a problem you had: an accident, something stolen or something you lost. What happened, and what did you do?',sport:'Tell me about sport in your life: your favourite team, a sport you play, and how you keep fit.'}[tid]||'Talk about this topic for two minutes.';
 set(`<a href="#topic/${tid}" class="sm">← ${T.icon} ${esc(tpName(T))}</a><h1 class="mt">🎤 ${pick('اتكلم دقيقتين','Speak for 2 minutes','২ মিনিট বলুন')}</h1>
 <div class="card say-it"><b class="en">${esc(q)}</b><p class="xs mut mt">${pick('دقيقتين من غير وقفة طويلة. استخدم أكبر عدد من تعبيرات الموضوع.','Two minutes without long pauses. Use as many topic expressions as you can.','দুই মিনিট, যত বেশি অভিব্যক্তি সম্ভব।')}</p><button class="btn pri mic" data-tpsay="${tid}" data-tpfinal="1">🎤 ${pick('ابدأ','Start','শুরু')}</button><div class="tpsayout mt"></div></div>`);S.tpSpeakEx=ex};
/* ---- clicks ---- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-tpdone],[data-tpaddrev],[data-tvplay],[data-tpseek],[data-tvrate],[data-tvback],[data-tpq],[data-tpsay],[data-tpwatched],[data-tptalk]');if(!b)return;const d=b.dataset;
 if(d.tpdone){const [sid,step]=d.tpdone.split(':');tpTick(sid,step);if(b.tagName!=='A'){b.disabled=true;b.textContent='✓ '+pick('تمام','Done','সম্পন্ন')}return}
 if(d.tpaddrev!==undefined){const [T,s]=tpSub(d.tpaddrev);if(!s)return;const v=d.tpv&&s.videos.find(x=>x.id===d.tpv);const ex=v?v.ex.map(i=>s.ex[i]):s.ex;ex.forEach(x=>revAdd(x.ex));b.disabled=true;toast(pick(`🔁 ${ex.length} جملة في مراجعتك`,`🔁 ${ex.length} sentences in your review`,`🔁 ${ex.length}টি বাক্য রিভিউতে`));return}
 if('tvplay' in d){tvStart(S.route.split('/')[2]);return}
 if(d.tpseek){const t=+d.tpseek;if(TYP&&TYP.seekTo){TYP.seekTo(t,true);try{TYP.playVideo()}catch(x){}}else tvStart(S.route.split('/')[2],t);$('#tvbox').scrollIntoView({behavior:'smooth',block:'center'});return}
 if(d.tvrate){try{TYP.setPlaybackRate(+d.tvrate)}catch(x){}return}
 if('tvback' in d){try{TYP.seekTo(Math.max(0,TYP.getCurrentTime()-5),true)}catch(x){}return}
 if(d.tpq!==undefined){const box=b.parentElement;if(box.dataset.ans)return;box.dataset.ans=1;const ok=+d.j===+d.c;b.classList.add(ok?'good':'bad');if(!ok)box.querySelectorAll('.op')[+d.c].classList.add('good');box.querySelectorAll('.op').forEach(x=>x.disabled=true);
  if(d.tpt&&S.tpt){S.tpt.n++;if(ok)S.tpt.ok++;if(S.tpt.n===S.tpt.total){const pass=S.tpt.ok>=7;$('#tptres').innerHTML=`<div class="card mt"><b>${S.tpt.ok}/${S.tpt.total}</b> ${pass?pick('نجحت! 🎉','Passed! 🎉','পাস! 🎉'):pick('قرّبت! راجع التعبيرات وجرّب تاني بكرة.','Almost! Review the expressions and try again tomorrow.','প্রায়! আবার চেষ্টা করুন।')}</div>`;if(pass){const day=tpDay(S.tpt.tid);if(day===10)tpMark(S.tpt.tid,10,'test')}}}return}
 if(d.tpsay){if(d.tpfinal){tpSpeak(b,S.tpSpeakEx||[],()=>{const tid=d.tpsay;if(tpDay(tid)===10)tpMark(tid,10,'speak2')},150);return}
  const [T,s]=tpSub(d.tpsay);if(!s)return;const v=d.tpvid&&s.videos.find(x=>x.id===d.tpvid);tpSpeak(b,v?v.ex.map(i=>s.ex[i]):s.ex,()=>{if(!v)tpTick(d.tpsay,'say')});return}
 if(d.tpwatched){const [sid,id]=d.tpwatched.split(':');tpWatched(sid,id);b.disabled=true;return}
 if(d.tptalk){const [T,s]=tpSub(d.tptalk);S.talkPre=d.tptalk;tpTick(d.tptalk,'talk')}});
/* the conversation lesson opens on the subtopic chosen here */
if(typeof TOPICS!=='undefined'){TPD.topics.forEach(T=>(T.subs||[]).forEach(s=>TOPICS.push(['tp:'+s.id,pick(s.ar,s.en,s.bn),s.talk+'. Use and teach these expressions naturally: '+s.ex.slice(0,14).map(x=>x.en).join('; ')])));
 const _t2=V.talk;V.talk=(...a)=>{_t2(...a);if(S.talkPre){const k='tp:'+S.talkPre;S.talkPre=null;const chips=$$('#tkTop .chip');chips.forEach(c=>{c.classList.toggle('on',c.dataset.tktop===k);if(c.dataset.tktop!==k&&c.dataset.tktop.startsWith('tp:'))c.hidden=true});const on=chips.find(c=>c.dataset.tktop===k);on&&on.scrollIntoView({block:'nearest'})}else $$('#tkTop .chip').forEach(c=>{if(c.dataset.tktop.startsWith('tp:'))c.hidden=true})}}
/* a card on the path: this week's topic */
function tpWeekCard(){const cur=tpById(tpCur())||TPD.topics[0];if(!cur||!cur.ready)return '';const day=tpDay(cur.id);
 return `<a class="card tpweek mb" href="#topic/${cur.id}"><div class="row" style="flex-wrap:nowrap"><span class="tpi">${cur.icon}</span><div style="flex:1"><div class="xs mut">${pick('موضوع الأسبوع','Topic of the week','সপ্তাহের বিষয়')}</div><b>${esc(tpName(cur))}</b><div class="prog mt"><i style="width:${Math.min(10,day-1)*10}%"></i></div><div class="xs mut mt">${day>10?pick('🏅 خلّصته! اختار موضوع جديد','🏅 Done! Pick a new topic','🏅 শেষ! নতুন বিষয় বেছে নিন'):pick(`يوم ${day} من 10`,`Day ${day} of 10`,`দিন ${day}/10`)}</div></div><span>›</span></div></a>`}
{const _cr=coachRow;coachRow=function(){return tpWeekCard()+_cr()}}
/* the topic listening plan belongs to its topic: leaving it brings back the normal daily 20 minutes next time */
addEventListener('hashchange',()=>{const r=(location.hash.slice(1)||'').split('/')[0];if(r!=='listen20'&&S.l20&&S.l20.topic&&!S.l20.playing)S.l20=null});
