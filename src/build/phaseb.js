/* ===== Phase B: course tests & certificates, word quiz, story sources, reading plan, topic of the week, likes, members,
   announcements, upgrade requests, brand settings, library editor, install as app, import from the old site ===== */
const AVATARS=['😀','😎','🤓','🧑‍🎓','👩‍🎓','👨‍💼','👩‍💼','🧕','🧔','👳','🦁','🐯','🦅','⚽','🏨','✈️','📚','🌟','🚀','🌙'];
const shuffleArr=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const safe=async(fn,d)=>{try{return await fn()}catch(e){console.warn(e);return d}};

/* ---------- library overrides (admin edits stored in the lessons table under codes libx:<kind>:<id>) ---------- */
function mergeLib(){const B=window.RB_LIB_BASE;if(!B)return window.RB_LIB;const L=JSON.parse(JSON.stringify(B));
 const arr={read:L.reading.texts,topic:L.listening.topics,convo:L.listening.convos,scen:L.speaking.scenarios,set:L.writing.sets};
 for(const [code,o] of S.overrides){if(!code.startsWith('libx:'))continue;if(!(o.published||isStaff()))continue;const [,kind,id]=code.split(':');const a=arr[kind];if(!a||!o.data)continue;
  const i=a.findIndex(x=>x.id===id);if(o.data.deleted){if(i>=0)a.splice(i,1);continue}const item={...o.data,id};if(i>=0)a[i]=item;else a.push(item)}
 return L}

/* ---------- dynamic story-studio sets: from my words / from my lessons ---------- */
S.dyn={};
function lessonVocabPool(){const pool=new Map();const add=v=>{for(const [w,a] of v||[])if(w&&!pool.has(w.toLowerCase())&&w.split(' ').length<=3)pool.set(w.toLowerCase(),{w,ar:a})};
 for(const code of S.done.keys()){const L=contentFor(code);if(L)add(L.vocab)}
 if(pool.size<6)for(const l of PATH.filter(l=>isReady(l.code)&&l.level===startLevel()).slice(0,6)){const L=contentFor(l.code);if(L)add(L.vocab)}
 if(pool.size<6)for(const l of PATH.filter(l=>isReady(l.code)).slice(0,8)){const L=contentFor(l.code);if(L)add(L.vocab)}return [...pool.values()]}
function getSet(id){if(id==='mine'||id==='lessons'){if(!S.dyn[id]){const pool=id==='mine'?(S.words||[]).map(w=>({w:w.word,ar:w.data?.ar||''})):lessonVocabPool();
  S.dyn[id]={id,dyn:true,icon:id==='mine'?'⭐':'📚',title:id==='mine'?'من كلماتي':'من دروسي',title_en:id==='mine'?'From my words':'From my lessons',level:startLevel(),pool,words:shuffleArr(pool).slice(0,6).map(x=>({w:x.w,pos:'',ar:x.ar,en:'',ex:'',f:[]})),models:[]}}return S.dyn[id]}
 const D=window.RB_LIB;return D&&D.writing.sets.find(v=>v.id===id)}
const _write=V.write;V.write=async(id)=>{if(id==='mine'){await loadWords();if(!S.user){return set(`${backTo('write',pick('ورشة القصة','Story studio'))}<div class="card empty mt">${t('loginNeeded')}</div>`)}
  if((S.words||[]).length<3)return set(`${backTo('write',pick('ورشة القصة','Story studio'))}<div class="card empty mt">${pick('احفظ 3 كلمات على الأقل في «كلماتي» لتستخدم هذا المصدر. اضغط على أي كلمة في القصص أو الدروس واحفظها ⭐','Save at least 3 words first.')}</div>`)}
 await needLib();return _write(id)};

/* ---------- reading plan & topic of the week & watch more ---------- */
function readPlan(D){return `<div class="col mb">${D.reading.plan.map(w=>{const items=w.items.map(id=>D.reading.texts.find(x=>x.id===id)).filter(Boolean);const dn=items.filter(x=>S.done.has('read:'+x.id)).length;
 return `<div class="card"><div class="row"><h3 style="margin:0">${esc(pick(w.title,w.title_en))}</h3><span class="sp"></span><span class="mut sm">${dn}/${items.length}</span></div><div class="prog mt mb"><i style="width:${items.length?dn/items.length*100:0}%"></i></div>
 ${items.map(x=>`<a class="node ${S.done.has('read:'+x.id)?'done':''}" href="#read/${x.id}" style="text-decoration:none;color:inherit;margin-bottom:6px"><span class="dot">${S.done.has('read:'+x.id)?'✓':'📖'}</span><span><span class="t en" style="display:block">${esc(x.title_en)}</span><span class="g">${esc(x.title)} · ${x.level}</span></span></a>`).join('')}</div>`}).join('')}</div>`}
function weekTopic(D){const T=D.listening.topics;if(!T.length)return '';const wk=Math.floor((Date.now()/864e5+3)/7);const x=T[wk%T.length];const left=7-Math.floor((Date.now()/864e5+3)%7);
 return `<a class="card next mb" href="#listen/t/${x.id}" style="display:block;text-decoration:none"><div class="mut sm">📅 ${pick('موضوع الأسبوع','Topic of the week')} · ${pick(`موضوع جديد بعد ${left} أيام`,`new topic in ${left} days`,`${left} দিন পর নতুন বিষয়`)}</div><h2 style="margin:4px 0">${x.icon} ${esc(pick(x.title,x.title_en))}</h2><div>${esc(x.intro)}</div></a>`}
function watchMore(x){const q=encodeURIComponent((x.kw||x.title_en)+' English');return `<div class="card mt"><h3>🎥 ${pick('شاهد واستمع أكثر','Watch and listen more')}</h3><p class="xs mut">${pick('روابط خارجية تفتح خارج المنصة','External links')}</p><div class="row">
 <a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}">▶ YouTube</a><a class="btn sm" target="_blank" rel="noopener" href="https://www.ted.com/search?q=${encodeURIComponent(x.kw||x.title_en)}">🎤 TED</a><a class="btn sm" target="_blank" rel="noopener" href="https://www.bbc.co.uk/learningenglish">📻 BBC Learning English</a></div></div>`}

/* ---------- course (bundle) test and completion certificate ---------- */
const _lib=V.lib;V.lib=(cid)=>{_lib(cid);const c=LIB.get(cid);if(!c||!c.quiz||!c.quiz.length)return;const sc=S.done.get('quiz:'+cid);
 $('#main').insertAdjacentHTML('beforeend',`<div class="card mt"><div class="row"><h3 style="margin:0">🏁 ${pick('اختبار الحزمة','Bundle test')}</h3><span class="sp"></span>${sc!=null?`<span class="pill">${sc}%</span>`:''}</div><p class="mut sm">${c.quiz.length} ${pick('سؤالًا. انجح بـ 70% لتحصل على شهادة إتمام.','questions. Pass with 70% to get a certificate.')}</p>
 <div class="row"><a class="btn pri" href="#libquiz/${cid}">${sc!=null?pick('أعد الاختبار','Retake'):pick('ابدأ الاختبار','Start test')}</a>${sc>=70?`<a class="btn" href="#ccert/${cid}">🎓 ${pick('شهادة الإتمام','Certificate')}</a>`:''}</div></div>`)};
V.libquiz=(cid)=>{const c=LIB.get(cid);if(!c||!c.quiz)return go('library');const key='cq:'+cid;if(!S.lq[key])S.lq[key]={};
 set(`${backTo('lib/'+cid,pick(c.title,c.title_en))}<div style="max-width:780px;margin:0 auto"><h1 class="mt">🏁 ${esc(pick(c.title,c.title_en))}</h1><div class="card"><div data-quiz="${key}">${quizHtml(key,c.quiz)}</div><div id="cqres"></div></div></div>`);courseQuizResult(cid)};
async function courseQuizAnswered(key,box){const cid=key.slice(3);const c=LIB.get(cid);box.innerHTML=quizHtml(key,c.quiz);courseQuizResult(cid);
 const A=S.lq[key];if(Object.keys(A).length!==c.quiz.length)return;const score=Math.round(c.quiz.filter((q,i)=>A[i]===q.c).length/c.quiz.length*100);
 if(S.user){await safe(()=>API.saveProgress('quiz:'+cid,Math.max(score,S.done.get('quiz:'+cid)||0)));S.done.set('quiz:'+cid,Math.max(score,S.done.get('quiz:'+cid)||0));if(score>=70){const p=await API.award('unit_test',cid);if(p)bump(p)}saveUserCache()}courseQuizResult(cid)}
function courseQuizResult(cid){const c=LIB.get(cid),key='cq:'+cid,A=S.lq[key]||{},el=$('#cqres');if(!el||Object.keys(A).length!==c.quiz.length)return;const score=Math.round(c.quiz.filter((q,i)=>A[i]===q.c).length/c.quiz.length*100);
 el.innerHTML=`<div class="c mt"><div class="flash">${score}%</div>${score>=70?`<p class="okc"><b>${pick('نجحت! 🎉','You passed! 🎉')}</b></p>${S.user?`<a class="btn pri" href="#ccert/${cid}">🎓 ${pick('شهادة الإتمام','Get certificate')}</a>`:`<a class="btn pri" href="#auth/up">${t('loginNeeded')}</a>`}`:`<p>${pick('تحتاج 70% للنجاح. راجع الدروس وحاول مرة أخرى.','You need 70%. Review and try again.')}</p>`}<button class="btn mt" data-cqretry="${cid}">↻ ${pick('أعد الاختبار','Retake')}</button></div>`}
V.ccert=(cid)=>{const c=LIB.get(cid);const sc=S.done.get('quiz:'+cid);if(!c||!S.me||!(sc>=70))return set(`<div class="card empty">${pick('انجح في اختبار الحزمة أولًا (70%).','Pass the bundle test first (70%).')}</div>`);
 set(`<div class="cert"><div class="en" style="letter-spacing:.2em;font-size:12px">${esc(BRAND.l1)} ${esc(BRAND.l2)}</div><h1 class="en">Certificate of Completion</h1><div class="en mut">This certifies that</div><div class="nm">${esc(S.me.name)}</div>
 <div class="en">has completed the course <b>${esc(c.title_en)}</b> with a score of <b>${sc}%</b></div><div class="en mut mt">${new Date().toLocaleDateString('en-GB',{dateStyle:'long'})}</div>
 <div class="en mt" style="font-family:Georgia,serif;font-size:20px;font-style:italic">Moataz Fathy El-Kady</div><div class="xs mut">${pick('شهادة إتمام حزمة تدريبية. الشهادات الرسمية لكل مستوى تصدر بعد اختبار المستوى.','Course completion certificate. Official level certificates follow the level exam.')}</div></div>
 <div class="row mt noprint" style="justify-content:center"><button class="btn pri" onclick="print()">🖨️ PDF</button></div>`)};

/* ---------- my words: quiz me & use in a story ---------- */
const _words=V.words;V.words=async()=>{await _words();const ws=S.words||[];
 $('#main h1').insertAdjacentHTML('afterend',`<div class="row mb"><a class="btn pri ${ws.length<4?'disabled':''}" href="${ws.length<4?'#words':'#wquiz'}" ${ws.length<4?'aria-disabled="true" style="opacity:.5"':''}>🧠 ${pick('اختبرني','Quiz me')}</a><a class="btn" href="#write/mine">✍️ ${pick('استخدمها في قصة','Use in a story')}</a></div>${ws.length<4?`<p class="xs mut">${pick('احفظ 4 كلمات على الأقل لتفتح «اختبرني».','Save 4 words to unlock the quiz.')}</p>`:''}`)};
V.wquiz=async()=>{const ws=await loadWords();if(ws.length<4)return go('words');if(!S.wq||S.wq.done){const qs=shuffleArr(ws).slice(0,Math.min(10,ws.length)).map(w=>{const wrong=shuffleArr(ws.filter(x=>x.word!==w.word&&x.data?.ar).map(x=>x.data.ar)).slice(0,3);const o=shuffleArr([w.data?.ar||'—',...wrong]);return {q:w.word,o,c:o.indexOf(w.data?.ar||'—')}});S.wq={qs,done:false};S.lq['wq:x']={}}
 set(`${backTo('words',t('myWords'))}<div style="max-width:680px;margin:0 auto"><h1 class="mt">🧠 ${pick('اختبرني','Quiz me')}</h1><p class="mut sm">${pick('اختر المعنى الصحيح لكل كلمة.','Pick the right meaning.')}</p><div class="card"><div data-quiz="wq:x">${quizHtml('wq:x',S.wq.qs)}</div><div id="wqres"></div></div></div>`)};

/* ---------- community: likes and members ---------- */
const _community=V.community;V.community=async(tab)=>{await _community(tab);if(tab)return;const cards=$$('.post[data-pid]');if(!cards.length)return;
 const likes=await safe(()=>API.likes(cards.map(c=>c.dataset.pid)),null);if(!likes)return;
 for(const c of cards){const pid=c.dataset.pid,l=likes.filter(x=>x.post_id===pid),mine=l.some(x=>x.user_id===S.user.id);const slot=c.querySelector('.likeslot');if(slot)slot.innerHTML=`<button class="btn sm ${mine?'on':''}" data-like="${pid}" data-v="${mine?0:1}">${mine?'❤️':'🤍'} ${l.length||''}</button>`}};
V.membersTab=async(seg)=>{const ms=await safe(()=>API.members(),null);if(!ms)return set(seg+`<div class="card empty">${pick('قسم الأعضاء يحتاج تحديث قاعدة البيانات (المرحلة ب).','Members need the database update.')}</div>`);S.members=ms;const q=(S.mq||'').toLowerCase();
 set(seg+`<input class="inp mb" id="mq" placeholder="${pick('ابحث عن عضو…','Search members…')}" value="${esc(S.mq||'')}"><div class="grid g3">${ms.filter(m=>!q||m.name.toLowerCase().includes(q)).map(m=>`<a class="card" href="#member/${m.id}" style="text-decoration:none;color:inherit"><div class="row" style="flex-wrap:nowrap"><span class="av" style="width:48px;height:48px;font-size:24px">${esc(m.avatar||(m.name||'?')[0])}</span><div style="min-width:0"><b>${esc(m.name)}</b>${m.role!=='student'?` <span class="pill">${m.role==='admin'?'Mr. Robinho':esc(m.role)}</span>`:''}<div class="row sm mut"><span class="pill lv lv-${esc(m.level)}">${esc(m.level)}</span>⭐ ${m.points} · 🔥 ${m.streak}</div></div></div>${m.bio?`<p class="sm mut" dir="auto" style="margin:8px 0 0">${esc(m.bio)}</p>`:''}</a>`).join('')}</div>`);
 $('#mq').oninput=e=>{S.mq=e.target.value;clearTimeout(S._mq);S._mq=setTimeout(()=>{V.membersTab(seg);const i=$('#mq');i.focus();i.setSelectionRange(i.value.length,i.value.length)},300)}};
V.member=async(id)=>{if(!S.members)S.members=await safe(()=>API.members(),[]);const m=(S.members||[]).find(x=>x.id===id);if(!m)return set(`<div class="card empty">${pick('لم نجد هذا العضو.','Member not found.')}</div>`);
 set(`${backTo('community/members',pick('الأعضاء','Members'))}<div class="card c mt" style="max-width:520px;margin:14px auto"><div class="av" style="width:84px;height:84px;font-size:44px;margin:0 auto">${esc(m.avatar||(m.name||'?')[0])}</div><h2 class="mt">${esc(m.name)}</h2>
 <div class="row" style="justify-content:center"><span class="pill lv lv-${esc(m.level)}">${esc(m.level)}</span>${m.role!=='student'?`<span class="pill">${m.role==='admin'?'Mr. Robinho':esc(m.role)}</span>`:''}</div>
 ${m.bio?`<p dir="auto">${esc(m.bio)}</p>`:''}<div class="row mt" style="justify-content:space-around"><div class="stat"><b>⭐ ${m.points}</b><span>${t('points')}</span></div><div class="stat"><b>🔥 ${m.streak}</b><span>${t('streak')}</span></div></div>
 <p class="xs mut">${pick('عضو منذ','Member since')} ${new Date(m.created_at).toLocaleDateString()}</p></div>`)};

/* ---------- account: avatar, bio, upgrade request ---------- */
const _me=V.me;V.me=async()=>{await _me();const me=S.me;const form=$('#mf');if(!form)return;
 form.querySelector('button.pri').insertAdjacentHTML('beforebegin',`<label class="f">${pick('صورتك الرمزية','Your avatar')}<div class="row" id="avs">${AVATARS.map(a=>`<button type="button" class="ib ${me.avatar===a?'on':''}" style="${me.avatar===a?'border-color:var(--pri);background:var(--soft)':''}" data-av="${a}">${a}</button>`).join('')}</div></label>
 <label class="f">${pick('نبذة قصيرة عنك','Short bio')}<textarea class="inp" name="bio" maxlength="300" dir="auto" style="min-height:70px">${esc(me.bio||'')}</textarea></label><input type="hidden" name="avatar" value="${esc(me.avatar||'')}">`);
 if(!('bio' in me))form.querySelectorAll('[name=bio],[name=avatar],#avs').forEach(x=>x.closest('label')?x.closest('label').remove():x.remove());
 if(me.plan!=='pro'&&!promoOn()){const r=await safe(()=>API.myRequest(),undefined);if(r!==undefined){const box=document.createElement('div');box.className='card';
  box.innerHTML=`<h3>💎 ${pick('الاشتراك المميز','Pro membership')}</h3>${r&&r.status==='pending'?`<p class="okc">${pick('طلبك وصل للإدارة ✓ وسيتم التواصل معك.','Your request was sent ✓')}</p>`:r&&r.status==='declined'?`<p class="mut">${pick('تم الرد على طلبك السابق. تواصل مع الإدارة لمزيد من التفاصيل.','Your last request was answered.')}</p>`:`<p class="sm mut">${pick('الاشتراك المميز يفتح كل الدروس والمسارات الخاصة. اطلبه وسيتواصل معك Mr. Robinho.','Pro unlocks every lesson and track.')}</p><button class="btn acc" data-upreq>💎 ${pick('اطلب الاشتراك المميز','Request Pro')}</button>`}`;
  $('#main .col').prepend(box)}}};

/* ---------- path: announcements, install tip, import from the old site ---------- */
const _path=V.path;V.path=async()=>{await _path();const main=$('#main');const top=[];
 const ann=await safe(()=>API.announcements(),[]);const seen=ls.get('rb_ann_hide',[]);const a=(ann||[]).find(x=>!seen.includes(x.id));
 if(a)top.push(`<div class="card mb annc"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span style="font-size:24px">📢</span><div class="sp" dir="auto" style="white-space:pre-wrap">${esc(a.body)}<div class="xs mut">${new Date(a.created_at).toLocaleDateString()}</div></div><button class="ib" data-annhide="${a.id}">✕</button></div></div>`);
 const old=oldSiteData();if(old&&S.user&&!ls.get('rb_imported_'+S.user.id))top.push(`<div class="card mb" style="border-color:var(--acc)"><h3>📦 ${pick('وجدنا تقدّمك من الموقع القديم على هذا الجهاز','We found your progress from the old site')}</h3><p class="sm">${pick(`${old.lessons} درسًا مكتملًا، ${old.words.length} كلمة، ${old.stories.length} قصة.`,`${old.lessons} lessons, ${old.words.length} words, ${old.stories.length} stories.`,`${old.lessons}টি পাঠ, ${old.words.length}টি শব্দ, ${old.stories.length}টি গল্প।`)}</p><div class="row"><button class="btn acc" data-import>⬇️ ${pick('انقله لحسابي','Import to my account')}</button><button class="btn ghost" data-importskip>${pick('لا، شكرًا','No thanks')}</button></div></div>`);
 /* v17: the install offer now appears once, after the first lesson (wow.js installCard) */
 if(top.length)main.insertAdjacentHTML('afterbegin',top.join(''))};
function oldSiteData(){let raw;try{raw=JSON.parse(localStorage.getItem('robinho_state_v4')||'null')}catch(e){}if(!raw||!raw.me)return null;const prog=raw.me.progress||{};let n=0;for(const k in prog)n+=(prog[k]||[]).length;
 const words=Array.isArray(raw.words)?raw.words:[],stories=Array.isArray(raw.stories)?raw.stories:[];if(!n&&!words.length&&!stories.length)return null;return {prog,lessons:n,words,stories,read:raw.me.read||{}}}
async function importOld(btn){const old=oldSiteData();if(!old)return;btn.disabled=true;let done=0;const total=old.lessons+old.words.length+old.stories.length;const upd=()=>{btn.textContent=`… ${done}/${total}`};
 const pathByRef=new Map();for(const l of PATH)if(l.refs[0])pathByRef.set(l.refs[0][0]+':'+l.refs[0][1],l.code);
 for(const cid in old.prog){const c=LIB.get(cid);if(!c)continue;for(const lid of old.prog[cid]||[]){const i=c.lessons.findIndex(x=>x.id===lid);if(i<0)continue;const codes=['lib:'+cid+':'+i];if(pathByRef.has(cid+':'+i))codes.push(pathByRef.get(cid+':'+i));
  for(const code of codes)if(!S.done.has(code)){await safe(()=>API.saveProgress(code,100));S.done.set(code,100)}done++;upd()}}
 for(const id in old.read){if(!S.done.has('read:'+id)){S.done.set('read:'+id,1)}}
 for(let i=0;i<old.words.length;i+=8){await Promise.all(old.words.slice(i,i+8).map(w=>safe(()=>API.saveWord(String(w.w||'').toLowerCase(),{ar:w.ar||'',en:w.en||'',ex:Array.isArray(w.ex)?w.ex[0]:w.ex||''},0,addDays(1)))));done+=Math.min(8,old.words.length-i);upd()}
 for(const st of old.stories){await safe(()=>API.addStory((st.words||[]).slice(0,3).join(', '),String(st.text||'').slice(0,3000),null));done++;upd()}
 ls.set('rb_imported_'+S.user.id,Date.now());S.words=null;saveUserCache();toast(pick('تم نقل تقدّمك ✓','Imported ✓'));render()}

/* ---------- install as an app ---------- */
let INSTALL_EVT=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALL_EVT=e;if(/^#?(path)?$/.test(location.hash.replace('#','')))softRerender()});
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function installTip(){if(isStandalone()||ls.get('rb_install_hide'))return '';const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(!INSTALL_EVT&&!ios)return '';
 return `<div class="card mb"><div class="row" style="flex-wrap:nowrap"><span style="font-size:26px">📲</span><div class="sp"><b>${pick('ثبّت المنصة على شاشة موبايلك','Install the app on your phone')}</b><div class="sm mut">${ios?pick('في Safari: اضغط زر المشاركة ⬆️ ثم «إضافة إلى الشاشة الرئيسية».','In Safari: tap Share ⬆️ then “Add to Home Screen”.'):pick('افتحها كتطبيق بضغطة واحدة من شاشتك.','Open it like an app.')}</div></div>${INSTALL_EVT?`<button class="btn pri sm" data-install>${pick('ثبّت','Install')}</button>`:''}<button class="ib" data-installhide>✕</button></div></div>`}
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

/* ---------- brand settings ---------- */
const BRAND=Object.assign({l1:'LEARN ENGLISH WITH',l2:'Mr. ROBINHO',l3:'by Moataz Fathy El-Kady',pri:'',acc:''},ls.get('rb_brand',{}));
function applyBrand(){const b=$('.brand .bt')||$('.brand');if(b){const [x,y,z]=b.children;x.textContent=BRAND.l1;const parts=BRAND.l2.split(' ');y.innerHTML=parts.length>1?`${esc(parts.slice(0,-1).join(' '))} <b>${esc(parts.at(-1))}</b>`:`<b>${esc(BRAND.l2)}</b>`;z.textContent=BRAND.l3}
 const r=document.documentElement.style;if(/^#[0-9a-f]{6}$/i.test(BRAND.pri))r.setProperty('--pri',BRAND.pri);else r.removeProperty('--pri');if(/^#[0-9a-f]{6}$/i.test(BRAND.acc))r.setProperty('--acc',BRAND.acc);else r.removeProperty('--acc')}
applyBrand();safe(()=>API.settings(),[]).then(rows=>{const b=(rows||[]).find(r=>r.key==='brand');if(b){Object.assign(BRAND,b.value);ls.set('rb_brand',BRAND);applyBrand()}});

/* ---------- admin: announcements, upgrade requests, library editor, brand ---------- */
const ADMIN_TABS=()=>[['home',pick('نظرة عامة','Overview')],['students',pick('الطلاب','Students')],['requests','💎 '+pick('الطلبات','Requests')],['ann','📢 '+pick('الإعلانات','News')],['lessons',pick('الدروس','Lessons')],['libed','📚 '+pick('المكتبة','Library')],['brand','🎨 '+pick('الهوية','Brand')],['videos','🎬 '+pick('الفيديوهات','Videos')],['backup','💾 '+pick('نسخة احتياطية','Backup')],['events',t('events')]];
const _admin=V.admin;V.admin=async(tab)=>{if(!isStaff())return go('path');tab=tab||'home';const seg=`<h1>🛠️ ${pick('لوحة الإدارة','Admin dashboard')}</h1><div class="seg mb">${ADMIN_TABS().map(([k,l])=>`<button class="${tab===k?'on':''}" data-go="admin/${k}">${l}</button>`).join('')}</div>`;
 const fixSeg=()=>{const old=$('#main .seg');if(old){old.outerHTML=seg.slice(seg.indexOf('<div class="seg'));}};
 if(!['requests','ann','libed','brand','videos'].includes(tab)){await _admin(tab);fixSeg();return}
 if(tab==='videos')return set(seg+await vidAdmin());
 const need=`<div class="card empty">${pick('هذا القسم يحتاج تحديث قاعدة البيانات (ملف migration-02). شغّله مرة واحدة في Supabase.','Needs the database update (migration-02).')}</div>`;
 if(tab==='ann'){const ann=await safe(()=>API.announcements(),null);if(!ann)return set(seg+need);
  set(seg+`<div class="card mb"><form id="annf" class="col"><textarea class="inp" name="b" maxlength="1000" dir="auto" required placeholder="${pick('اكتب إعلانًا يظهر لكل الطلاب في صفحة «مساري»…','Write an announcement…')}"></textarea><button class="btn pri">📢 ${pick('انشر الإعلان','Publish')}</button></form></div>
  ${ann.map(a=>`<div class="card mb"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="sp" dir="auto" style="white-space:pre-wrap">${esc(a.body)}<div class="xs mut">${new Date(a.created_at).toLocaleString()}</div></div><button class="btn sm ghost danger" data-delann="${a.id}">${t('del')}</button></div></div>`).join('')||`<div class="card empty">${pick('لا توجد إعلانات.','No announcements.')}</div>`}`);
  $('#annf').onsubmit=e=>{e.preventDefault();const b=String(new FormData(e.target).get('b')).trim();if(!b)return;return once('ann',async()=>{await API.addAnn(b);toast(t('saved'));V.admin('ann')})};return}
 if(tab==='requests'){const rq=await safe(()=>API.adminRequests(),null);if(!rq)return set(seg+need);
  return set(seg+`<div class="card tw"><table class="t"><thead><tr><th>${t('name')}</th><th>${t('email')}</th><th>${pick('ملاحظة','Note')}</th><th>${pick('الحالة','Status')}</th><th></th></tr></thead><tbody>${rq.map(r=>`<tr><td>${esc(r.name)}</td><td class="en xs">${esc(r.email)}</td><td dir="auto" class="sm">${esc(r.note||'')}</td><td><span class="pill">${{pending:pick('جديد','New'),done:pick('تم التفعيل','Activated'),declined:pick('مرفوض','Declined')}[r.status]}</span></td>
  <td>${r.status==='pending'&&isAdmin()?`<button class="btn sm acc" data-reqok="${r.user_id}">💎 ${pick('فعّل المميز','Activate Pro')}</button> <button class="btn sm ghost" data-reqno="${r.user_id}">${pick('ارفض','Decline')}</button>`:''}</td></tr>`).join('')||`<tr><td class="empty" colspan="5">${pick('لا توجد طلبات.','No requests.')}</td></tr>`}</tbody></table></div>`)}
 if(tab==='brand'){if(!isAdmin())return set(seg+`<div class="card empty">${pick('للمدير فقط.','Admins only.')}</div>`);
  set(seg+`<div class="card" style="max-width:560px"><form id="brf" class="col"><label class="f">${pick('السطر الأول','Line 1')}<input class="inp en" name="l1" value="${esc(BRAND.l1)}" maxlength="40"></label><label class="f">${pick('الاسم الكبير','Main name')}<input class="inp en" name="l2" value="${esc(BRAND.l2)}" maxlength="30"></label><label class="f">${pick('السطر الأخير','Line 3')}<input class="inp en" name="l3" value="${esc(BRAND.l3)}" maxlength="50"></label>
  <div class="row"><label class="f">${pick('اللون الأساسي','Main colour')}<input type="color" name="pri" value="${BRAND.pri||'#4338ca'}"></label><label class="f">${pick('اللون الثانوي','Second colour')}<input type="color" name="acc" value="${BRAND.acc||'#0f766e'}"></label></div>
  <div class="row"><button class="btn pri">${t('save')}</button><button type="button" class="btn ghost" data-brandreset>${pick('الألوان الأصلية','Default colours')}</button></div></form></div>`);
  $('#brf').oninput=e=>{const d=Object.fromEntries(new FormData($('#brf')));Object.assign(BRAND,d);applyBrand()};
  $('#brf').onsubmit=async e=>{e.preventDefault();Object.assign(BRAND,Object.fromEntries(new FormData(e.target)));try{await API.saveSetting('brand',BRAND);ls.set('rb_brand',BRAND);toast(t('saved'))}catch(err){toast(errMsg(err))}};return}
 if(tab==='libed'){const D=await needLib();const kinds=[['read',pick('القصص والقراءة','Reading'),D.reading.texts],['topic',pick('مواضيع الاستماع','Podcast topics'),D.listening.topics],['convo',pick('المحادثات اليومية','Conversations'),D.listening.convos],['scen',pick('مواقف المحادثة','Speaking scenarios'),D.speaking.scenarios],['set',pick('ورشة القصة','Story sets'),D.writing.sets]];const k=S.libk||'read';const cur=kinds.find(x=>x[0]===k);
  set(seg+`<div class="seg mb">${kinds.map(([kk,l])=>`<button class="${kk===k?'on':''}" data-libk="${kk}">${l}</button>`).join('')}</div><div class="row mb"><button class="btn pri" data-libnew="${k}">＋ ${pick('أضف جديدًا','Add new')}</button><span class="xs mut">${pick('التعديلات تُحفظ في قاعدة البيانات وتظهر للطلاب فورًا.','Edits are saved and shown at once.')}</span></div>
  <div class="card tw"><table class="t"><tbody>${cur[2].map(x=>`<tr><td>${x.icon||''} <span class="en">${esc(x.title_en||x.title||x.id)}</span><div class="xs mut">${esc(x.title||'')} · ${esc(x.level||'')}</div></td><td>${S.overrides.has('libx:'+k+':'+x.id)?`<span class="pill">${pick('معدّل','Edited')}</span>`:''}</td><td><button class="btn sm" data-libedit="${k}:${x.id}">${pick('تعديل','Edit')}</button></td></tr>`).join('')}</tbody></table></div>`);return}};
function libEditor(kind,id){const D=window.RB_LIB;const arr={read:D.reading.texts,topic:D.listening.topics,convo:D.listening.convos,scen:D.speaking.scenarios,set:D.writing.sets}[kind];const cur=id&&arr.find(x=>x.id===id);
 const tpl={read:{track:'stories',level:'B1',genre:'Story',genre_ar:'قصة',title:'عنوان',title_en:'Title',source:'Original story for this academy',paras:['First paragraph…'],gloss:[{w:'word',pos:'n',ar:'كلمة',en:'meaning',ex:['Example.'],f:[]}],q:[{q:'Question?',o:['A','B','C'],c:0}],words:100,min:1},
  topic:{icon:'🎧',title:'عنوان',title_en:'Title',intro:'مقدمة',vocab:[['word','كلمة']],podcast:{title:'Episode',lines:[['Sam','Hello!']],q:[{q:'Question?',o:['A','B'],c:0}]},report:{title:'Practice news report (fictional)',text:'…',q:[]},talk:'Talk about…',kw:'topic'},
  convo:{icon:'☕',title:'عنوان',title_en:'Title',level:'B1',lines:[['A','Hello!'],['B','Hi!']],q:[],vocab:[],ai_role:'a friendly person',user_role:'a customer'},
  scen:{icon:'💬',title:'عنوان',title_en:'Title',level:'B1',ai_role:'a friendly person',user_role:'yourself',goal:'…',phrases:['How about you?'],ielts:null},
  set:{icon:'✍️',title:'عنوان',title_en:'Title',level:'B1',words:[{w:'word',pos:'n',ar:'كلمة',en:'meaning',ex:'Example.',f:[]}],models:[{title:'Model',text:'…'}]}}[kind];
 const newId=id||(kind+'-'+Date.now().toString(36));const base=cur?{...cur}:tpl;delete base.id;
 const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card"><div class="row"><h2 style="margin:0">${cur?pick('تعديل','Edit'):pick('إضافة','Add')} <span class="en xs">${esc(newId)}</span></h2><span class="sp"></span><button class="ib" data-x>✕</button></div>
 <textarea class="inp en" id="lbj" style="min-height:360px;font-family:monospace;font-size:13px">${esc(JSON.stringify(base,null,1))}</textarea><div id="lbe" class="err"></div>
 <div class="row mt">${cur?`<button class="btn danger" data-lbdel>${pick('إخفاء من المكتبة','Hide')}</button>`:''}${S.overrides.has('libx:'+kind+':'+newId)?`<button class="btn" data-lbreset>${pick('إلغاء التعديل','Undo edit')}</button>`:''}<span class="sp"></span><button class="btn pri" data-lbsave>${t('save')}</button></div></div>`;document.body.appendChild(m);
 const code='libx:'+kind+':'+newId;const savePayload=async data=>{await API.saveLesson({code,track:'lib',level:LEVELS.includes(data.level)?data.level:'B1',unit:0,ord:0,title:String(data.title_en||data.title||newId).slice(0,200),free:true,published:true,data});await loadOverrides();m.remove();toast(t('saved'));V.admin('libed')};
 m.onclick=async e=>{if(e.target===m||e.target.closest('[data-x]'))return m.remove();try{
  if(e.target.closest('[data-lbsave]')){let d;try{d=JSON.parse($('#lbj').value)}catch(err){$('#lbe').textContent='JSON: '+err.message;return}await savePayload(d)}
  if(e.target.closest('[data-lbdel]')){if(confirm(pick('إخفاء هذا العنصر من المكتبة؟','Hide this item?')))await savePayload({deleted:true,title:cur.title,title_en:cur.title_en})}
  if(e.target.closest('[data-lbreset]')){await API.delLesson(code);await loadOverrides();m.remove();V.admin('libed')}}catch(err){$('#lbe').textContent=errMsg(err)}}}

function markTargets(text,words){const src=String(text);const ranges=[];
 for(const w of words||[]){for(const f0 of [w.w,...(w.f||[])].filter(Boolean)){const f=String(f0).replace(/^to\s+/i,'').replace(/^be\s+/i,'').trim();if(!f)continue;const parts=f.split(/\s+/).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?:s|es|ed|d|ing)?');const re=new RegExp('\\b'+parts.join('\\s+')+'\\b','gi');let m;while((m=re.exec(src)))ranges.push([m.index,m.index+m[0].length])}}
 let pos=0;return src.split(/(\s+)/).map(t=>{const a=pos,b=pos+t.length;pos=b;if(!/\S/.test(t))return t;const hit=ranges.some(([s,e])=>a<e&&b>s);return `<span class="wd${hit?' tw':''}">${esc(t)}</span>`}).join('')}
function parseStories(r){const clean=String(r||'').replace(/\r/g,'');const parts=clean.split(/(?:^|\n)[\s#*_]*(?:TITLE|Title|Story\s*\d+)\s*[*_]*\s*[:：-]\s*/).slice(1);
 let out=parts.map(b=>{const lines=b.trim().split('\n');const title=lines.shift().replace(/[*_#"]/g,'').trim();const text=lines.join('\n').replace(/\n\s*(-{3,}|\*{3,})\s*$/,'').replace(/^[\s-]+|[\s-]+$/g,'').trim();return {title:title||'Story',text}}).filter(m=>m.text.length>40);
 if(!out.length)out=clean.split(/\n\s*(?:-{3,}|\*{3,})\s*\n/).map((t,i)=>({title:'Story '+(i+1),text:t.trim()})).filter(m=>m.text.length>40);return out.slice(0,2)}
/* ---------- actions ---------- */
document.addEventListener('click',async e=>{const el=e.target.closest('button');if(!el)return;const d=el.dataset;
 if(d.cqretry){S.lq['cq:'+d.cqretry]={};return V.libquiz(d.cqretry)}
 if(d.like){el.disabled=true;await safe(()=>API.like(d.like,d.v==='1'));return V.community()}
 if(d.av){$$('#avs [data-av]').forEach(b=>{const on=b===el;b.style.borderColor=on?'var(--pri)':'';b.style.background=on?'var(--soft)':''});$('#mf [name=avatar]').value=d.av;return}
 if('upreq' in d){const note=prompt(pick('أضف ملاحظة لـ Mr. Robinho (اختياري): مثل رقم واتساب أو أفضل وقت للتواصل','Add a note (optional)'),'');if(note===null)return;try{await API.requestUpgrade(String(note).slice(0,500));toast(pick('تم إرسال طلبك ✓','Request sent ✓'));V.me()}catch(err){toast(errMsg(err))}return}
 if(d.annhide){const h=ls.get('rb_ann_hide',[]);h.push(d.annhide);ls.set('rb_ann_hide',h.slice(-30));el.closest('.annc').remove();return}
 if('import' in d)return importOld(el);
 if('importskip' in d){ls.set('rb_imported_'+S.user.id,'skip');return render()}
 if('install' in d){if(INSTALL_EVT){INSTALL_EVT.prompt();INSTALL_EVT=null;render()}return}
 if('installhide' in d){ls.set('rb_install_hide',1);el.closest('.card').remove();return}
 if(d.delann){if(!confirm(t('del')+'?'))return;await API.delAnn(d.delann);return V.admin('ann')}
 if(d.reqok){try{await API.setPlan(d.reqok,'pro',null);await API.setRequest(d.reqok,'done');toast(t('saved'))}catch(err){toast(errMsg(err))}return V.admin('requests')}
 if(d.reqno){await safe(()=>API.setRequest(d.reqno,'declined'));return V.admin('requests')}
 if('brandreset' in d){BRAND.pri='';BRAND.acc='';applyBrand();try{await API.saveSetting('brand',BRAND);ls.set('rb_brand',BRAND)}catch(err){}return V.admin('brand')}
 if(d.libk){S.libk=d.libk;return V.admin('libed')}
 if(d.libnew)return libEditor(d.libnew,null);
 if(d.libedit){const [k,...r]=d.libedit.split(':');return libEditor(k,r.join(':'))}
 if('wshuffle' in d){const x=getSet(S.ws.id);x.words=shuffleArr(x.pool).slice(0,6).map(w=>({w:w.w,pos:'',ar:w.ar,en:'',ex:'',f:[]}));x.models=[];return V.write(S.ws.id)}
 if('wgen' in d){const x=getSet(S.ws.id);el.disabled=true;el.textContent=pick('جاري الكتابة… ⏳','Writing… ⏳');x.models=[];x.genBusy=true;
  const words=x.words.map(w=>w.w).join(', ');const themes=['a funny everyday situation','a surprising moment at work or while travelling'];let fails=0;
  const one=th=>ai([{role:'user',parts:[{text:`Write ONE short story (60–90 words) for an English learner at level ${startLevel()}, about ${th}. Use ALL of these words or phrases naturally: ${words}. First line exactly: TITLE: <a short title>. Then the story. No other text.`}]}],.9)
   .then(r=>{const m=parseStories(r)[0]||(r&&r.trim().length>40?{title:'Story',text:r.trim()}:null);if(m){x.models.push(m);prefetchVoice(m.text)}else fails++}).catch(err=>{fails++;toast(errMsg(err))})
   .finally(()=>{x.genBusy=x.models.length+fails<2;if(S.route==='write/'+x.id)keepY(()=>V.write(S.ws.id))});
  themes.forEach(one);return}
});
/* word quiz uses the shared quiz renderer */
const _origCqa=courseQuizAnswered;courseQuizAnswered=async function(key,box){if(key==='wq:x'){box.innerHTML=quizHtml(key,S.wq.qs);const A=S.lq[key];if(Object.keys(A).length===S.wq.qs.length){S.wq.done=true;const ok=S.wq.qs.filter((q,i)=>A[i]===q.c).length;
  $('#wqres').innerHTML=`<div class="c mt"><div class="flash">${ok}/${S.wq.qs.length}</div><a class="btn pri" href="#wquiz">↻ ${pick('اختبار جديد','New quiz')}</a></div>`;if(S.user){const p=await API.award('exercises','wq:'+today());if(p)bump(p)}}return}return _origCqa(key,box)};

/* make sure every visitor gets the newest version (the web host keeps pages in cache for a few minutes) */
if(location.protocol==='https:')setTimeout(()=>fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.v||j.v===BUILD)return;let k='';try{k=sessionStorage.getItem('rb_rl')}catch(e){}if(k===j.v)return;try{sessionStorage.setItem('rb_rl',j.v)}catch(e){}
 if(!SP.busy&&!document.querySelector('.modal')&&!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))location.replace(location.pathname+'?v='+j.v+location.hash)}).catch(()=>{}),1500);
