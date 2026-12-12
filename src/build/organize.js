/* ===== v16 organisation: "My path" stays calm (today's lesson + today's speaking task); everything else lives in the free library ===== */
if(TX.en&&!TX.en.review)TX.en.review='Review';if(TX.bn&&!TX.bn.review)TX.bn.review='রিভিউ';
if(typeof ICO!=='undefined'&&!ICO.review)ICO.review='<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/>';
/* the first days: one gentle suggestion from the library, picked from the learner's goal */
document.addEventListener('click',e=>{if(e.target.closest('[data-firstday]')&&!ls.get('rb_first_day'))ls.set('rb_first_day',today())});
function firstDays(){let d=ls.get('rb_first_day');if(!d&&S.user){d=today();ls.set('rb_first_day',d)}if(!d)return 99;return Math.round((new Date(today())-new Date(d))/864e5)}
function libSuggest(){const g=(S.me&&S.me.goal)||'general';
 const s={work:['topic/hotel','🏨',pick('جرّب موضوع الفندق في المكتبة','Try the hotel topic in the library','লাইব্রেরিতে হোটেল বিষয়টি দেখুন')],
  travel:['topic/travel','✈️',pick('جرّب موضوع السفر في المكتبة','Try the travel topic in the library','লাইব্রেরিতে ভ্রমণ বিষয়টি দেখুন')],
  ielts:['videos','🎬',pick('اتفرج على فيديو آيلتس في المكتبة','Watch an IELTS video in the library','লাইব্রেরিতে IELTS ভিডিও দেখুন')],
  general:['ms','🎧',pick('اسمع قصة بالأسئلة في المكتبة','Listen to a question story in the library','লাইব্রেরিতে একটি প্রশ্নের গল্প শুনুন')]}[g]||['topics','🗣️',pick('جرّب مواضيع الحياة في المكتبة','Try life topics in the library','লাইব্রেরিতে জীবনের বিষয়')];
 return s}
function pathExtras(){let h='';const due=(typeof revDue==='function')?revDue().length:0;
 if(due)h+=`<a class="card slim mb" href="#review"><span>🔁</span><b>${pick(`عندك ${due} جملة للمراجعة النهارده`,`${due} sentences to review today`,`আজ ${due}টি বাক্য রিভিউ`)}</b><span class="sp"></span><span>›</span></a>`;
 if(firstDays()<=3){const [href,i,txt]=libSuggest();h+=`<a class="card slim mb tip" href="#${href}"><span>${i}</span><span><b>${pick('اقتراح النهارده','Today\'s tip','আজকের পরামর্শ')}:</b> ${txt}</span><span class="sp"></span><span>›</span></a>`}
 return h}
/* "something for today" in the library: a different short thing each day (a video, a question story, or 20 minutes of listening) */
function libToday(){const d=Math.floor(Date.now()/864e5);const k=d%3;
 if(k===0&&typeof vidTodayCard==='function'){const c=vidTodayCard();if(c)return c}
 if(k===1&&MS.length){const lv=startLevel()[0];const pool=MS.filter(x=>(x.lv||'A')[0]<=lv);const L=pool.length?pool:MS;const st=L[d%L.length];
  return `<a class="card mb libtoday" href="#ms/${st.id}"><span class="lti">🎧</span><div><div class="xs mut">${pick('حاجة النهارده · قصة بالأسئلة','Something for today · question story','আজকের জন্য · প্রশ্নের গল্প')}</div><b class="en">${esc(st.title)}</b><div class="sm">${esc(pick(st.ar||st.title,st.title,st.bn||st.title))}</div></div></a>`}
 return `<a class="card mb libtoday" href="#listen20"><span class="lti">🎧</span><div><div class="xs mut">${pick('حاجة النهارده','Something for today','আজকের জন্য')}</div><b>${pick('20 دقيقة سماع على مستواك','20 minutes of listening at your level','আপনার লেভেলে ২০ মিনিট শোনা')}</b><div class="sm">${pick('شغّلها وانت ماشي أو في المواصلات','Play it while you walk or commute','হাঁটার সময় চালান')}</div></div></a>`}
const lcard=(href,icon,title,sub)=>`<a class="card lcard" href="#${href}"><span class="lci">${icon}</span><div><b>${title}</b><div class="xs mut">${sub}</div></div></a>`;
V.library=async()=>{const D=await needLib();const ready=TPD.topics.filter(t=>t.ready).length;
 const sec=(icon,title,cards)=>`<section class="libsec"><h2>${icon} ${title}</h2><div class="grid g2">${cards.join('')}</div></section>`;
 set(`<h1>📚 ${t('library')}</h1><p class="mut">${pick('ادخل أي حاجة تعجبك من غير ترتيب: 5 دقايق أو ساعة، براحتك.','Open anything you like, in any order: five minutes or an hour.','যেকোনো কিছু খুলুন, যেকোনো ক্রমে।')}</p>
 ${libToday()}
 ${sec('🗣️',pick('اتكلم','Speak','কথা বলুন'),[
  lcard('topics','🗣️',pick('مواضيع الحياة','Life topics','জীবনের বিষয়'),pick(`${ready} موضوع: فندق، صحة، سفر، شغل… بخطة 10 أيام`,`${ready} topics: hotel, health, travel, work… with a 10-day plan`,`${ready}টি বিষয়, ১০ দিনের পরিকল্পনা`)),
  lcard('talk','💬',pick('محادثة مع المعلم الذكي','Conversation with the AI teacher','AI শিক্ষকের সাথে কথা'),pick('اتكلم بصوتك في أي موضوع وهو يصححلك','Talk out loud on any topic; it corrects you','যেকোনো বিষয়ে কথা বলুন')),
  lcard('speak','🎭',pick('مواقف تمثيل','Role-plays','রোল-প্লে'),pick(`${D.speaking.scenarios.length} موقف: فندق، مطار، مقابلة…`,`${D.speaking.scenarios.length} role-plays: hotel, airport, interview…`,`${D.speaking.scenarios.length}টি রোল-প্লে`)),
  lcard('tutor','🤖',t('tutor'),pick('دردش واسأل عن أي قاعدة','Chat and ask about anything','চ্যাট করুন'))])}
 ${sec('🎧',pick('اسمع واتفرّج','Listen & watch','শুনুন ও দেখুন'),[
  lcard('listen20','⏱️',pick('20 دقيقة سماع','20 minutes of listening','২০ মিনিট শোনা'),pick('سماع يومي على مستواك، حتى والشاشة مقفولة','Daily listening at your level','প্রতিদিনের শোনা')),
  lcard('ms','🎧',pick('قصص بالأسئلة','Question stories','প্রশ্নের গল্প'),pick(`${MS.length} قصة: اسمع وجاوب بصوتك بسرعة`,`${MS.length} stories: listen and answer fast`,`${MS.length}টি গল্প`)),
  lcard('listen','🎙️',pick('بودكاست وأخبار','Podcasts & news','পডকাস্ট ও খবর'),pick(`${D.listening.topics.length} موضوع بودكاست و${D.listening.convos.length} حوار يومي`,`${D.listening.topics.length} podcast topics, ${D.listening.convos.length} conversations`,`${D.listening.topics.length}টি পডকাস্ট`)),
  lcard('videos','🎬',pick('فيديوهات','Videos','ভিডিও'),pick(`${VDB.base.length} فيديو: قواعد، نطق، تعبيرات، فنادق، آيلتس`,`${VDB.base.length} videos: grammar, pronunciation, idioms, IELTS`,`${VDB.base.length}টি ভিডিও`))])}
 ${sec('📖',pick('اقرا واكتب','Read & write','পড়ুন ও লিখুন'),[
  lcard('read','📖',pick('القصص والقراءة','Stories & reading','গল্প ও পড়া'),pick(`${D.reading.texts.length} نص: قصص، روايات، آيلتس`,`${D.reading.texts.length} texts: stories, classics, IELTS`,`${D.reading.texts.length}টি লেখা`)),
  lcard('write','✍️',pick('ورشة القصة','Story studio','গল্পের স্টুডিও'),pick('اتعلم كلمات واكتب قصتك','Learn words and write your story','শব্দ শিখে গল্প লিখুন'))])}
 ${sec('🎮',pick('العب وتمرّن','Play & practise','খেলুন ও অনুশীলন'),[
  lcard('pairs','👂',pick('لعبة الأصوات المتشابهة','Sound pairs game','শব্দ জোড়া খেলা'),pick('ship أو sheep؟ ودنك هتفرّق','ship or sheep? Train your ear','কান প্রশিক্ষণ')),
  lcard('words','⭐',t('myWords'),pick('كلماتك المحفوظة ومراجعتها','Your saved words and review','আপনার শব্দ')),
  lcard('placement','🧪',t('placement'),pick('اعرف مستواك من A1 لـ C2','Find your level A1–C2','আপনার লেভেল জানুন'))])}
 ${sec('🎓',pick('كورسات ومحاضرات','Courses & live classes','কোর্স ও ক্লাস'),[
  lcard('events','📅',pick('المحاضرات والفعاليات','Live classes & events','লাইভ ক্লাস ও ইভেন্ট'),pick('جدول المحاضرات المباشرة','The live class schedule','লাইভ ক্লাসের সময়সূচি')),
  ...DATA.lib.filter(c=>c.id!=='c-overview').map(c=>lcard('lib/'+c.id,'📘',esc(pick(c.title,c.title_en,c.title_en)),`${c.lessons.length} ${pick('درس','lessons','পাঠ')}`))])}`)};

/* ===== v16b: the free library as a store: a rotating banner, rows you swipe sideways, "continue where you left off", and a sheet that slides up ===== */
/* remember the last things opened in the library */
function recentLabel(r){const [k,a,b]=r.split('/');
 if(k==='topic'){const T=tpById(a);return T&&T.ready?[T.icon,tpName(T),'#'+r]:null}
 if(k==='tsub'){const [T,s]=tpSub(a);return s?[T.icon,tpName(s),'#tsub/'+a]:null}
 if(k==='tvid'){const [T,s]=tpSub(a);const v=s&&s.videos.find(x=>x.id===b);return v?['🎬',v.title,'#'+r,`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`]:null}
 if(k==='video'){const v=VDB.base.find(x=>x.id===a);return v?['🎬',v.title,'#'+r,vidThumb(v)]:null}
 if(k==='ms'&&a){const st=MS.find(x=>x.id===a);return st?['🎧',st.title,'#'+r]:null}
 if(k==='listen20')return['⏱️',pick('20 دقيقة سماع','20 minutes of listening','২০ মিনিট শোনা'),'#listen20'];
 if(k==='talk')return['💬',pick('محادثة مع المعلم الذكي','Conversation with the AI teacher','AI শিক্ষকের সাথে কথা'),'#talk'];
 return null}
addEventListener('hashchange',()=>{const r=location.hash.slice(1);const x=recentLabel(r);if(!x)return;const L=ls.get('rb_recent',[]).filter(y=>y[2]!==x[2]);L.unshift(x);ls.set('rb_recent',L.slice(0,10))});
/* cards: each opens a sheet first (title, short description, "start") */
const shItem=(o)=>`<a class="shc${o.img?' img':''}${o.book?' book':''}" href="${o.href}" data-sheet="${esc(JSON.stringify(o))}">${o.img?`<span class="shthumb" style="background-image:url('${o.img}')${o.book?`,linear-gradient(160deg,hsl(${o.book} 55% 42%),hsl(${o.book+40} 60% 22%))`:''}">${o.badge?`<span class="shb">${esc(o.badge)}</span>`:''}</span>`:`<span class="shicon">${o.icon||'📘'}</span>`}<b>${esc(o.title)}</b>${o.sub?`<span class="xs mut">${esc(o.sub)}</span>`:''}${o.prog!=null?`<span class="prog"><i style="width:${o.prog}%"></i></span>`:''}</a>`;
const shRow=(icon,title,all,items)=>items.length?`<section class="shrow"><div class="row shh"><h2>${icon} ${title}</h2><span class="sp"></span>${all?`<a class="sm" href="#${all}">${pick('عرض الكل','See all','সব দেখুন')} ›</a>`:''}</div><div class="shscroll">${items.map(shItem).join('')}</div></section>`:'';
function libBanner(){const d=Math.floor(Date.now()/864e5);const slides=[];
 const cur=tpById(tpCur())||TPD.topics[0];if(cur&&cur.ready)slides.push({bg:'b1',icon:cur.icon,k:pick('موضوع الأسبوع','Topic of the week','সপ্তাহের বিষয়'),t:tpName(cur),s:pick(`يوم ${Math.min(tpDay(cur.id),10)} من 10`,`Day ${Math.min(tpDay(cur.id),10)} of 10`,`দিন ${Math.min(tpDay(cur.id),10)}/10`),href:'#topic/'+cur.id});
 if(MS.length){const st=MS[d%MS.length];slides.push({bg:'b2',icon:'🎧',k:pick('قصة النهارده','Today\'s story','আজকের গল্প'),t:st.title,s:pick(st.ar||'',st.title,st.bn||st.title),href:'#ms/'+st.id})}
 const vs=VDB.base.filter(v=>v.kind!=='fb');if(vs.length){const v=vs[d%vs.length];slides.push({bg:'b3',img:vidThumb(v),k:pick('فيديو النهارده','Today\'s video','আজকের ভিডিও'),t:v.title,s:v.ch,href:'#video/'+v.id})}
 slides.push({bg:'b4',icon:'⏱️',k:pick('اسمع وانت ماشي','Listen on the go','চলার পথে শুনুন'),t:pick('20 دقيقة سماع على مستواك','20 minutes at your level','আপনার লেভেলে ২০ মিনিট'),s:pick('حتى والشاشة مقفولة','Even with the screen off','স্ক্রিন বন্ধ থাকলেও'),href:'#listen20'});
 return `<div class="lhero" id="lhero"><div class="herotrack">${slides.map(x=>`<a class="hslide ${x.bg}" href="${x.href}">${x.img?`<span class="simg" style="background-image:url('${x.img}')"></span>`:`<span class="sicon">${x.icon}</span>`}<span class="stext"><span class="xs">${esc(x.k)}</span><b>${esc(x.t)}</b><span class="sm">${esc(x.s||'')}</span></span></a>`).join('')}</div><div class="dots">${slides.map((_,i)=>`<i data-hdot="${i}" class="${i?'':'on'}"></i>`).join('')}</div></div>`}
function heroRun(){const h=$('#lhero');if(!h)return;const tr=h.querySelector('.herotrack');const n=tr.children.length;let i=0,hold=0;
 const dots=[...h.querySelectorAll('.dots i')];const show=j=>{i=(j+n)%n;const w=tr.clientWidth;tr.scrollTo({left:(LANG==='ar'?-1:1)*i*w,behavior:'smooth'});dots.forEach((d,k)=>d.classList.toggle('on',k===i))};
 tr.addEventListener('scroll',()=>{const w=tr.clientWidth||1;const j=Math.round(Math.abs(tr.scrollLeft)/w);dots.forEach((d,k)=>d.classList.toggle('on',k===j));i=j},{passive:true});
 ['touchstart','pointerdown'].forEach(ev=>tr.addEventListener(ev,()=>{hold=Date.now()},{passive:true}));
 dots.forEach((d,k)=>d.onclick=()=>{hold=Date.now();show(k)});
 clearInterval(S.heroT);S.heroT=setInterval(()=>{if(!document.body.contains(tr))return clearInterval(S.heroT);if(Date.now()-hold<8000)return;show(i+1)},5000)}
V.library=async()=>{const D=await needLib();const lv=startLevel();
 const rec=ls.get('rb_recent',[]).map(([icon,title,href,img])=>({icon,title,href,img,desc:pick('كمّل من حيث وقفت','Continue where you left off','যেখানে ছিলেন সেখান থেকে')}));
 const topics=TPD.topics.filter(T=>T.ready).map(T=>({icon:T.icon,title:tpName(T),sub:T.subs.map(s=>tpName(s)).join(' · '),href:'#topic/'+T.id,desc:T.why,prog:Math.min(10,tpDay(T.id)-1)*10,meta:pick(`3 مواضيع فرعية · ${T.subs.reduce((n,s)=>n+s.videos.length,0)} فيديو · خطة 10 أيام`,`3 subtopics · ${T.subs.reduce((n,s)=>n+s.videos.length,0)} videos · 10-day plan`,'')}));
 const stories=[...MS].sort((a,b)=>((a.lv||'A')[0]===lv[0]?0:1)-((b.lv||'A')[0]===lv[0]?0:1)).slice(0,24).map(st=>({icon:'🎧',title:st.title,sub:(st.lv||'')+' · '+pick(st.ar||'',st.title,st.bn||st.title),href:'#ms/'+st.id,desc:pick('اسمع القصة وجاوب على الأسئلة بصوتك بسرعة.','Listen to the story and answer the questions out loud, fast.','গল্প শুনুন, দ্রুত মুখে উত্তর দিন।')}));
 const vids=VDB.base.filter(v=>v.kind!=='fb').slice(0,24).map(v=>({img:vidThumb(v),badge:vidDur(v.dur),title:v.title,sub:v.lv+' · '+v.ch,href:'#video/'+v.id,desc:pick(v.ar||'',v.title,v.bn||v.title)}));
 const books=[...D.reading.texts].sort((a,b)=>Math.abs(LEVELS.indexOf(a.level)-LEVELS.indexOf(lv))-Math.abs(LEVELS.indexOf(b.level)-LEVELS.indexOf(lv))).slice(0,20).map(x=>({img:CVP()+encodeURIComponent(x.id)+'.webp?v='+(CVV[x.id]||BUILD),book:cvHue(x.id),title:pick(x.title,x.title_en,x.title_en),sub:x.level+' · '+x.min+' '+pick('د','min','মি'),href:'#read/'+x.id,desc:pick(x.genre_ar,x.genre,x.genre)+' · '+x.min+' '+pick('دقايق قراءة','min read','মিনিট')}));
 const pods=[...D.listening.topics.map(x=>({icon:x.icon,title:pick(x.title,x.title_en,x.title_en),sub:x.podcast.title,href:'#listen/t/'+x.id,desc:pick('بودكاست قصير وأخبار تدريبية في الموضوع.','A short podcast and practice news on this topic.','ছোট পডকাস্ট ও খবর।')})),...D.listening.convos.map(x=>({icon:x.icon,title:pick(x.title,x.title_en,x.title_en),sub:x.level||'',href:'#listen/c/'+x.id,desc:pick('محادثة يومية حقيقية تسمعها وتكررها.','A real daily conversation to hear and repeat.','দৈনন্দিন কথোপকথন।')}))];
 const speak=[{icon:'💬',title:pick('محادثة مع المعلم الذكي','Conversation with the AI teacher','AI শিক্ষকের সাথে কথা'),href:'#talk',desc:pick('اتكلم بصوتك في أي موضوع، وفي الآخر بيديك ملخص بأخطائك وكلمات جديدة.','Talk out loud on any topic; at the end you get your mistakes and new words.','যেকোনো বিষয়ে কথা বলুন।')},
  {icon:'🎭',title:pick('مواقف تمثيل','Role-plays','রোল-প্লে'),sub:`${D.speaking.scenarios.length}`,href:'#speak',desc:pick('فندق، مطار، مقابلة شغل… والذكاء الاصطناعي بيلعب الدور التاني.','Hotel, airport, job interview… the AI plays the other person.','হোটেল, বিমানবন্দর, ইন্টারভিউ…')},
  {icon:'🤖',title:t('tutor'),href:'#tutor',desc:pick('اسأل عن أي قاعدة أو كلمة.','Ask about any rule or word.','যেকোনো প্রশ্ন করুন।')},
  {icon:'⏱️',title:pick('20 دقيقة سماع','20 minutes of listening','২০ মিনিট শোনা'),href:'#listen20',desc:pick('سماع يومي على مستواك، حتى والشاشة مقفولة.','Daily listening at your level, even with the screen off.','প্রতিদিনের শোনা।')}];
 const play=[{icon:'👄',title:pick('نطق العرب والبنغال','Arab & Bengali sounds','আরব-বাঙালি উচ্চারণ'),href:'#sounds',desc:pick('p/b و f/v و th والحروف الساكتة: الأصوات اللي بتفرق نطقك.','p/b, f/v, th and silent letters: the sounds that change your accent.','p/b, f/v, th ও নীরব অক্ষর।')},{icon:'👂',title:pick('لعبة الأصوات المتشابهة','Sound pairs','শব্দ জোড়া'),href:'#pairs',desc:pick('ship ولا sheep؟ درّب ودنك.','ship or sheep? Train your ear.','কান প্রশিক্ষণ।')},
  {icon:'⭐',title:t('myWords'),href:'#words',desc:pick('كلماتك المحفوظة ومراجعتها.','Your saved words and their review.','আপনার শব্দ।')},
  {icon:'📖',title:pick('القصص والقراءة','Stories & reading','গল্প ও পড়া'),sub:`${D.reading.texts.length}`,href:'#read',desc:pick('قصص وروايات وقراءة آيلتس.','Stories, classics and IELTS reading.','গল্প ও পড়া।')},
  {icon:'✍️',title:pick('ورشة القصة','Story studio','গল্পের স্টুডিও'),href:'#write',desc:pick('اتعلم كلمات واكتب قصتك.','Learn words and write your story.','গল্প লিখুন।')},
  {icon:'🧪',title:t('placement'),href:'#placement',desc:pick('اعرف مستواك من A1 لـ C2.','Find your level A1–C2.','লেভেল জানুন।')}];
 const courses=[{icon:'📅',title:pick('المحاضرات والفعاليات','Live classes & events','লাইভ ক্লাস'),href:'#events',desc:pick('جدول المحاضرات المباشرة.','The live class schedule.','লাইভ ক্লাসের সময়সূচি।')},...DATA.lib.filter(c=>c.id!=='c-overview').map(c=>({icon:'📘',title:pick(c.title,c.title_en,c.title_en),sub:`${c.lessons.length} ${pick('درس','lessons','পাঠ')}`,href:'#lib/'+c.id,desc:pick(c.title,c.title_en,c.title_en)}))];
 set(`<h1>📚 ${t('library')}</h1>${libBanner()}
 ${shRow('↩️',pick('كمّل من حيث وقفت','Continue where you left off','যেখানে ছিলেন'),'',rec)}
 ${shRow('🗣️',pick('مواضيع الحياة','Life topics','জীবনের বিষয়'),'topics',topics)}
 ${shRow('💬',pick('اتكلم','Speak','কথা বলুন'),'',speak)}
 ${typeof callRow==='function'?shRow('📞',pick('مكالمات','Phone calls','ফোন কল'),'',callRow()):''}
 ${shRow('📖',pick('قصص مصوّرة للقراءة','Illustrated stories to read','ছবির গল্প পড়ুন'),'read',books)}
 ${shRow('🎧',pick('قصص بالأسئلة','Question stories','প্রশ্নের গল্প'),'ms',stories)}
 ${shRow('🎬',pick('فيديوهات','Videos','ভিডিও'),'videos',vids)}
 ${shRow('🎙️',pick('بودكاست وأخبار','Podcasts & news','পডকাস্ট ও খবর'),'listen',pods)}
 ${shRow('🎮',pick('العب واقرا واكتب','Play, read & write','খেলুন, পড়ুন, লিখুন'),'',play)}
 ${shRow('🎓',pick('كورسات ومحاضرات','Courses & live classes','কোর্স ও ক্লাস'),'',courses)}`);heroRun()};
/* the sheet that slides up from the bottom */
function sheetClose(){const s=$('#shsheet');if(s){s.classList.remove('open');setTimeout(()=>s.remove(),220)}}
document.addEventListener('click',e=>{const c=e.target.closest('[data-sheet]');if(!c)return;e.preventDefault();let o;try{o=JSON.parse(c.dataset.sheet)}catch(x){return go(c.getAttribute('href').slice(1))}
 sheetClose();const d=document.createElement('div');d.id='shsheet';d.innerHTML=`<div class="shbg" data-shclose></div><div class="shbox" role="dialog" aria-modal="true"><span class="shgrab"></span>
  ${o.img?`<span class="shbig" style="background-image:url('${o.img}')"></span>`:`<span class="shbigi">${o.icon||'📘'}</span>`}<h2 class="${/[a-z]/i.test(o.title)&&!/[؀-ۿ]/.test(o.title)?'en':''}">${esc(o.title)}</h2>
  ${o.sub?`<div class="sm mut">${esc(o.sub)}</div>`:''}${o.meta?`<div class="xs mut mt">${esc(o.meta)}</div>`:''}${o.desc?`<p>${esc(o.desc)}</p>`:''}${o.prog?`<div class="prog"><i style="width:${o.prog}%"></i></div>`:''}
  <div class="row mt"><a class="btn pri big" href="${o.href}" data-shgo>▶ ${pick('ابدأ','Start','শুরু')}</a><button class="btn" data-shclose>${pick('إغلاق','Close','বন্ধ')}</button></div></div>`;
 document.body.append(d);requestAnimationFrame(()=>d.classList.add('open'))});
document.addEventListener('click',e=>{if(e.target.closest('[data-shclose]'))sheetClose();else if(e.target.closest('[data-shgo]'))setTimeout(sheetClose,0)});
addEventListener('keydown',e=>{if(e.key==='Escape')sheetClose()});addEventListener('hashchange',()=>sheetClose());
