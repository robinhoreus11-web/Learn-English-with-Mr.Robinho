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
