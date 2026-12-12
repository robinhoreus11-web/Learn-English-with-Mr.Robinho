/* ===== v17: five features that feel premium and cost nothing: league, certificates with QR, weekly summary, install as an app, phone-call role-plays ===== */
const DXB=()=>new Date(Date.now()+4*36e5);/* Dubai time, like the points on the server */
const weekKey=(d=DXB())=>{const x=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()));const day=(x.getUTCDay()+6)%7;x.setUTCDate(x.getUTCDate()-day);return x.toISOString().slice(0,10)};
const dayKey=()=>DXB().toISOString().slice(0,10);

/* ---------- activity log (feeds the weekly summary) ---------- */
function actDay(){const A=ls.get('rb_act',{});const k=dayKey();A[k]=A[k]||{w:0,n:0,l:0,v:0,best:''};return [A,A[k]]}
function actSave(A){const keys=Object.keys(A).sort();while(keys.length>21)delete A[keys.shift()];ls.set('rb_act',A)}
if(typeof transcribe==='function'){const _tr=transcribe;transcribe=async function(...a){const r=await _tr.apply(this,a);try{const t=String(typeof r==='string'?r:(r&&(r.text||r.txt))||'').trim();const w=t.split(/\s+/).filter(Boolean).length;
 if(w){const [A,D]=actDay();D.w+=w;D.n++;if(w>=5&&w<=28&&w>D.best.split(/\s+/).filter(Boolean).length)D.best=t;actSave(A)}}catch(e){}return r}}
if(typeof revAdd==='function'){const _ra=revAdd;revAdd=function(s){const before=ls.get('rb_rev',[]).length;_ra(s);if(ls.get('rb_rev',[]).length>before){const [A,D]=actDay();D.v++;actSave(A)}}}
if(API&&API.saveWord){const _sw=API.saveWord;API.saveWord=async(...a)=>{const r=await _sw(...a);const [A,D]=actDay();D.v++;actSave(A);return r}}
if(API&&API.saveProgress){const _sp=API.saveProgress;API.saveProgress=async(code,...a)=>{const r=await _sp(code,...a);if(!/^league/.test(code)){const [A,D]=actDay();D.l++;actSave(A)}return r}}
function weekStats(wk=weekKey()){const A=ls.get('rb_act',{});const days=Object.keys(A).filter(k=>weekKey(new Date(k+'T12:00:00Z'))===wk);
 const s={words:0,turns:0,lessons:0,newWords:0,best:'',days:days.length};days.forEach(k=>{const d=A[k];s.words+=d.w;s.turns+=d.n;s.lessons+=d.l;s.newWords+=d.v;if(d.best&&d.best.length>s.best.length)s.best=d.best});
 s.minutes=Math.max(s.words?1:0,Math.round(s.words/110));return s}
/* points earned this week: remembered at the start of each week */
function weekPoints(){const k=weekKey();const st=ls.get('rb_wkpts',{});const p=(S.me&&S.me.points)||0;if(st.k!==k){ls.set('rb_wkpts',{k,start:p})}return Math.max(0,p-((st.k===k?st.start:p)))}

/* ---------- 🏆 league ---------- */
const LEAGUES=[['🥉',pick('البرونزي','Bronze','ব্রোঞ্জ'),'#b07a4a'],['🥈',pick('الفضي','Silver','রৌপ্য'),'#8c99a6'],['🥇',pick('الدهبي','Gold','স্বর্ণ'),'#d4a017'],['💎',pick('الماسي','Diamond','হীরা'),'#3aa6c8'],['👑',pick('الأسطوري','Legend','কিংবদন্তি'),'#8a4fd0']];
function leagueState(){const L=ls.get('rb_league',{tier:0});/* a new week: move up or down from last week's place */
 const k=weekKey();if(L.last&&L.last.wk&&L.last.wk!==k&&L.applied!==L.last.wk){const {rank,size}=L.last;
  if(rank&&rank<=Math.min(5,Math.ceil(size/3))&&size>=2){L.tier=Math.min(4,L.tier+1);L.moved='up'}else if(size>=10&&rank>size-3){L.tier=Math.max(0,L.tier-1);L.moved='down'}else L.moved='';
  L.applied=L.last.wk;ls.set('rb_league',L);if(S.user)API.saveProgress('league:tier',L.tier*25).catch(()=>{})}
 return L}
async function leagueSync(){if(!S.user||S.lgSynced)return;S.lgSynced=1;try{const rows=await API.progress();const r=(rows||[]).find(x=>x.lesson_code==='league:tier');if(r){const L=ls.get('rb_league',{tier:0});const t=Math.round((r.score||0)/25);if(t>L.tier){L.tier=t;ls.set('rb_league',L)}}}catch(e){}}
V.league=async(seg)=>{await leagueSync();const L=leagueState();const [ic,nm,col]=LEAGUES[L.tier];let rows=[];try{rows=await API.leaderboard()}catch(e){}
 const meName=S.me&&S.me.name;let mine=rows.findIndex(r=>r.name===meName);if(mine<0){rows.push({name:meName,pts:weekPoints(),me:1});rows.sort((a,b)=>b.pts-a.pts);mine=rows.findIndex(r=>r.me)}else rows[mine].me=1;
 /* your group: up to 20 learners around you in this week's points */
 const start=Math.max(0,Math.min(mine-9,rows.length-20));const G=rows.slice(start,start+20);const rank=G.findIndex(r=>r.me)+1;const size=G.length;
 L.last={wk:weekKey(),rank,size};ls.set('rb_league',L);
 const up=Math.min(5,Math.ceil(size/3)),down=size>=10?size-3:size+1;
 const ends=(()=>{const d=DXB();const left=7-((d.getUTCDay()+6)%7);return left<=1?pick('بيخلص النهارده بالليل','ends tonight','আজ রাতে শেষ'):pick(`باقي ${left} أيام`,`${left} days left`,`${left} দিন বাকি`)})();
 set(`${seg}<div class="card league" style="--lc:${col}"><div class="row" style="flex-wrap:nowrap"><span class="lgi">${ic}</span><div><div class="xs mut">${pick('دوريك','Your league','আপনার লিগ')}</div><h2 style="margin:0">${pick('الدوري','League','লিগ')} ${nm}</h2><div class="sm mut">${ends}</div></div></div>
  ${L.moved==='up'?`<div class="okc mt">🎉 ${pick('اترقّيت من الأسبوع اللي فات!','You moved up last week!','গত সপ্তাহে আপনি উপরে উঠেছেন!')}</div>`:L.moved==='down'?`<div class="mut sm mt">${pick('نزلت دوري الأسبوع ده، بس ترجع بسهولة 💪','You moved down this week, but you can climb back 💪','এই সপ্তাহে নেমেছেন, আবার উঠতে পারবেন 💪')}</div>`:''}
  <p class="sm mt">${pick(`أول ${up} يطلعوا الدوري اللي فوق${size>=10?'، وآخر 3 ينزلوا':''}. النقاط بتيجي من الدروس والكلام والقصص والمراجعة.`,`Top ${up} move up${size>=10?', bottom 3 move down':''}. Points come from lessons, speaking, stories and review.`,`শীর্ষ ${up} জন উপরে যায়।`)}</p></div>
 <div class="card mt lgtable">${G.map((r,i)=>{const z=i+1<=up?'up':i+1>down?'down':'';return `<div class="lgrow ${r.me?'me':''} ${z}"><b class="en">${i+1}</b><span class="av">${r.avatar_url?`<img src="${esc(r.avatar_url)}" alt="">`:esc((r.name||'?').trim().charAt(0))}</span><span class="nm">${esc(r.name||'—')}${r.me?` <span class="pill">${pick('انت','You','আপনি')}</span>`:''}</span><span class="sp"></span><b class="en">${r.pts||0}</b><span class="xs mut">${pick('نقطة','pts','পয়েন্ট')}</span></div>${i+1===up&&size>up?'<div class="lgline up">▲ '+pick('منطقة الصعود','Promotion zone','উন্নতির জোন')+'</div>':''}${i+1===down&&size>=10?'<div class="lgline down">▼ '+pick('منطقة الهبوط','Demotion zone','অবনমন জোন')+'</div>':''}`}).join('')}</div>
 ${size<5?`<p class="xs mut mt">${pick('الدوري لسه صغير، وهيكبر كل ما طلاب أكتر يدخلوا. اعزم صحابك!','The league is still small and will grow as more learners join. Invite your friends!','লিগ এখনো ছোট। বন্ধুদের আমন্ত্রণ জানান!')}</p>`:''}`)};
function leagueLine(){const L=ls.get('rb_league',null);if(!L||!L.last)return '';const [ic,nm]=LEAGUES[L.tier||0];return `<a class="card slim mb" href="#community/league"><span>${ic}</span><span>${pick('الدوري','League','লিগ')} ${nm}${L.last.rank?` · ${pick('المركز','place','স্থান')} <b class="en">${L.last.rank}</b>`:''}</span><span class="sp"></span><span>›</span></a>`}

/* ---------- 🎓 certificates ---------- */
function certName(level){if(/^T:/.test(level)){const T=tpById(level.slice(2));return T?pick('شهادة '+T.ar,T.en+' certificate',T.en):level}return level}
function certWhat(level){if(/^T:/.test(level)){const T=tpById(level.slice(2));return `has successfully completed the life topic <b style="font-size:22px">${esc(T?T.en:level.slice(2))}</b><br><span class="sm mut">10-day speaking plan · ${T?T.subs.length:3} situations · ${T?T.subs.reduce((n,s)=>n+s.ex.length,0):''} expressions</span>`}
 return `has successfully completed level <b style="font-size:22px">${esc(level)}</b> (CEFR)`}
function certQR(id){try{const box=document.querySelector('.cert');if(!box||typeof qrcode!=='function')return;const q=qrcode(0,'M');q.addData(location.origin+location.pathname+'#verify/'+id);q.make();
 const d=document.createElement('div');d.className='certqr';d.innerHTML=q.createSvgTag({cellSize:3,margin:2,scalable:true})+`<div class="xs mut en">Scan to verify</div>`;box.append(d)}catch(e){}}
function certShareBtns(id,c){return ` <button class="btn" data-certimg="${esc(id)}">🖼️ ${pick('صورة للمشاركة','Share image','শেয়ার ছবি')}</button>`}
async function certImage(id){const c=await API.verifyCert(id);if(!c)return null;const W=1600,H=1131;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 g.fillStyle='#fffaf0';g.fillRect(0,0,W,H);g.strokeStyle='#0f6e66';g.lineWidth=18;g.strokeRect(40,40,W-80,H-80);g.strokeStyle='#e07a3a';g.lineWidth=4;g.strokeRect(78,78,W-156,H-156);
 g.textAlign='center';g.fillStyle='#0f6e66';g.font='600 30px Inter, Arial';g.fillText('LEARN ENGLISH WITH Mr. ROBINHO',W/2,190);
 g.fillStyle='#1f2a2a';g.font='bold 76px Georgia, serif';g.fillText('Certificate of Achievement',W/2,310);g.font='32px Georgia, serif';g.fillStyle='#555';g.fillText('This certifies that',W/2,390);
 g.fillStyle='#e07a3a';g.font='bold 84px Georgia, serif';g.fillText(c.name||'',W/2,500);
 g.fillStyle='#1f2a2a';g.font='36px Georgia, serif';const T=/^T:/.test(c.level)?tpById(c.level.slice(2)):null;g.fillText(T?'has successfully completed the life topic':'has successfully completed level',W/2,590);
 g.font='bold 54px Georgia, serif';g.fillText(T?T.en:c.level+' (CEFR)',W/2,670);g.font='28px Georgia, serif';g.fillStyle='#666';g.fillText(new Date(c.issued_at).toLocaleDateString('en-GB',{dateStyle:'long'}),W/2,740);
 g.font='italic 42px Georgia, serif';g.fillStyle='#1f2a2a';g.fillText('Moataz Fathy El-Kady',W/2-260,900);g.fillRect(W/2-470,915,420,2);g.font='22px Arial';g.fillStyle='#666';g.fillText('Mr. Robinho',W/2-260,950);
 try{const q=qrcode(0,'M');q.addData(location.origin+location.pathname+'#verify/'+id);q.make();const n=q.getModuleCount(),cs=Math.floor(220/n),x0=W/2+260-n*cs/2,y0=800;g.fillStyle='#fff';g.fillRect(x0-12,y0-12,n*cs+24,n*cs+24);g.fillStyle='#000';
  for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))g.fillRect(x0+k*cs,y0+r*cs,cs,cs);g.font='20px Arial';g.fillStyle='#666';g.fillText('Scan to verify · ID '+String(id).slice(0,8),W/2+260,y0+n*cs+44)}catch(e){}
 return await new Promise(r=>cv.toBlob(r,'image/png'))}
async function shareBlob(blob,name,text){const f=new File([blob],name,{type:blob.type});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-certimg]');if(!b)return;b.disabled=true;try{const bl=await certImage(b.dataset.certimg);if(bl)await shareBlob(bl,'certificate.png',pick('شهادتي من Mr. Robinho 🎓','My certificate from Mr. Robinho 🎓'))}finally{b.disabled=false}});
/* a topic's 10 days are done: claim the certificate and show it as a surprise */
async function claimTopic(tid,quiet){if(!S.user)return null;const k='rb_tpcert';const M=ls.get(k,{});if(M[tid])return M[tid];
 try{const id=await API.claimTopicCert(tid);if(id){M[tid]=id;ls.set(k,M);return id}}catch(e){if(!quiet)console.warn('certificate',e)}return null}
if(typeof tpMark==='function'){const _tm=tpMark;tpMark=function(tid,day,step){const had=tpOf(tid).badge;_tm(tid,day,step);if(!had&&tpOf(tid).badge)setTimeout(async()=>{const id=await claimTopic(tid);celebrateCert(tid,id)},600)}}
function celebrateCert(tid,id){const T=tpById(tid);if(!T)return;sheetClose&&sheetClose();const d=document.createElement('div');d.id='shsheet';
 d.innerHTML=`<div class="shbg" data-shclose></div><div class="shbox c"><span class="shgrab"></span><div style="font-size:64px">🎓</div><h2>${pick('مبروك! خلّصت موضوع','Congratulations! You finished',' অভিনন্দন!')} ${esc(tpName(T))}</h2>
 <p>${id?pick('شهادتك جاهزة باسمك، وفيها QR أي حد يقدر يتأكد منها.','Your certificate is ready, with a QR code anyone can check.','আপনার সার্টিফিকেট তৈরি।'):pick('شهادتك هتتجهز أول ما السيرفر يتحدّث. لقيتها في حسابي.','Your certificate will be ready as soon as the server is updated; find it in your account.','সার্টিফিকেট শীঘ্রই।')}</p>
 <div class="row mt" style="justify-content:center">${id?`<a class="btn pri big" href="#cert/${esc(id)}" data-shgo>🎓 ${pick('شوف الشهادة','See the certificate','সার্টিফিকেট দেখুন')}</a>`:''}<button class="btn" data-shclose>${pick('إغلاق','Close','বন্ধ')}</button></div></div>`;document.body.append(d);requestAnimationFrame(()=>d.classList.add('open'))}

/* ---------- 📊 weekly summary ("my week") ---------- */
function wrapSlides(){const s=weekStats();const L=ls.get('rb_league',{tier:0});const [ic,nm]=LEAGUES[L.tier||0];const pts=weekPoints();const me=S.me||{};
 return [
  {bg:'w1',big:'🎤',t:pick(`اتكلمت ${s.minutes} دقيقة`,`You spoke for ${s.minutes} minutes`,`${s.minutes} মিনিট কথা বলেছেন`),d:pick(`${s.words} كلمة بصوتك في ${s.turns} مرة`,`${s.words} words out loud in ${s.turns} turns`,`${s.words}টি শব্দ`)},
  {bg:'w2',big:'📚',t:pick(`${s.newWords} كلمة وجملة جديدة`,`${s.newWords} new words and sentences`,`${s.newWords}টি নতুন শব্দ`),d:pick(`و${s.lessons} درس وخطوة خلّصتهم`,`and ${s.lessons} lessons and steps done`,`${s.lessons}টি পাঠ`)},
  {bg:'w3',big:'⭐',t:pick('أحسن جملة قلتها','Your best sentence','আপনার সেরা বাক্য'),q:s.best||pick('الأسبوع الجاي اتكلم أكتر عشان نختارلك جملة 😉','Speak more next week so we can pick one 😉','পরের সপ্তাহে আরও বলুন 😉')},
  {bg:'w4',big:'🔥',t:pick(`سلسلتك ${me.streak||0} يوم`,`A ${me.streak||0}-day streak`,`${me.streak||0} দিনের ধারা`),d:`${ic} ${pick('الدوري','League','লিগ')} ${nm}${L.last&&L.last.rank?' · '+pick('المركز','place','স্থান')+' '+L.last.rank:''} · ${pts} ${pick('نقطة الأسبوع ده','points this week','পয়েন্ট')}`},
  {bg:'w5',big:'🚀',t:pick('أسبوعك في كلمة: شغّال!','Your week in one word: on fire!','আপনার সপ্তাহ: দারুণ!'),d:`${esc(me.name||'')} · ${pick('المستوى','Level','লেভেল')} ${startLevel()}`,share:1}]}
V.wrapped=()=>{if(!S.user)return go('auth/up');const sl=wrapSlides();ls.set('rb_wrap_seen',weekKey());const W=S.wrap&&S.wrap.wk===weekKey()&&document.getElementById('wrapst')?S.wrap:(S.wrap={i:0,sl,wk:weekKey()});W.sl=sl;
 set(`<div class="wrapst" id="wrapst"><div class="wbars">${sl.map(()=>'<i><b></b></i>').join('')}</div><button class="wx" data-go="path" aria-label="close">✕</button><div class="wslide"></div><div class="wnav"><span data-wp></span><span data-wn></span></div></div>`);wrapShow()};
function wrapShow(){const W=S.wrap;const w=document.getElementById('wrapst');if(!W||!w)return;const x=W.sl[W.i];w.className='wrapst '+x.bg;$$('.wbars i').forEach((b,k)=>b.className=k<W.i?'done':k===W.i?'on':'');
 $('.wslide').innerHTML=`<div class="wbig">${x.big}</div><h1>${x.t}</h1>${x.q?`<p class="wq en">“${esc(x.q)}”</p>`:''}${x.d?`<p>${x.d}</p>`:''}${x.share?`<button class="btn big wshare" data-wshare>📤 ${pick('شارك أسبوعك','Share your week','শেয়ার করুন')}</button>`:''}`;
 clearTimeout(S.wrapT);if(W.i<W.sl.length-1)S.wrapT=setTimeout(()=>{if(!document.getElementById('wrapst'))return;W.i++;wrapShow()},5200)}
document.addEventListener('click',e=>{if(!e.target.closest('#wrapst')||e.target.closest('[data-wshare],.wx')||!S.wrap)return;const W=S.wrap;if(e.target.closest('[data-wp]'))W.i=Math.max(0,W.i-1);else if(W.i<W.sl.length-1)W.i++;else return;wrapShow()},true);
async function wrapImage(){const s=weekStats();const me=S.me||{};const L=ls.get('rb_league',{tier:0});const [ic,nm]=LEAGUES[L.tier||0];const W=1080,H=1920;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#0f6e66');gr.addColorStop(1,'#e07a3a');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';
 g.font='600 40px Inter, Arial';g.fillText('LEARN ENGLISH WITH Mr. ROBINHO',W/2,150);g.font='bold 80px Arial';g.fillText(LANG==='ar'?'أسبوعي في الإنجليزي':'My English week',W/2,300);
 const rows=[['🎤',s.minutes,LANG==='ar'?'دقيقة كلام':'minutes speaking'],['📚',s.newWords,LANG==='ar'?'كلمة وجملة جديدة':'new words'],['✅',s.lessons,LANG==='ar'?'درس وخطوة':'lessons & steps'],['🔥',me.streak||0,LANG==='ar'?'يوم متواصل':'day streak']];
 rows.forEach((r,k)=>{const y=480+k*250;g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.roundRect?g.roundRect(120,y-120,W-240,200,40):g.rect(120,y-120,W-240,200);g.fill();g.fillStyle='#fff';g.font='90px Arial';g.fillText(r[0],250,y+10);g.font='bold 110px Arial';g.fillText(String(r[1]),540,y+20);g.font='40px Arial';g.fillText(r[2],800,y+5)});
 g.font='bold 56px Arial';g.fillText(`${ic} ${nm}`,W/2,1560);g.font='44px Arial';g.fillText(me.name||'',W/2,1660);g.font='34px Arial';g.fillText(location.host+location.pathname.replace(/\/$/,''),W/2,1800);
 return await new Promise(r=>cv.toBlob(r,'image/png'))}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-wshare]');if(!b)return;b.disabled=true;try{await shareBlob(await wrapImage(),'my-week.png',pick('أسبوعي في تعلم الإنجليزي مع Mr. Robinho 🚀','My English week with Mr. Robinho 🚀'))}finally{b.disabled=false}});
function wrapCard(){if(!S.user)return '';const d=DXB();const fri=d.getUTCDay()===5||d.getUTCDay()===6;if(!fri||ls.get('rb_wrap_seen')===weekKey())return '';
 return `<a class="card slim mb wrapcard" href="#wrapped"><span>🎁</span><b>${pick('ملخص أسبوعك جاهز!','Your week in review is ready!','আপনার সপ্তাহের সারসংক্ষেপ প্রস্তুত!')}</b><span class="sp"></span><span>›</span></a>`}

/* ---------- 📱 install as an app ---------- */
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
async function installApp(){const ev=(typeof INSTALL_EVT!=='undefined'&&INSTALL_EVT);if(ev){ev.prompt();try{const r=await ev.userChoice;if(r&&r.outcome==='accepted')toast('📱 '+pick('اتثبّت التطبيق!','Installed!','ইনস্টল হয়েছে!'))}catch(e){}INSTALL_EVT=null;return}
 const d=document.createElement('div');d.id='shsheet';d.innerHTML=`<div class="shbg" data-shclose></div><div class="shbox"><span class="shgrab"></span><h2>📱 ${pick('ثبّت Mr. Robinho على موبايلك','Install Mr. Robinho on your phone','ফোনে ইনস্টল করুন')}</h2>
 ${isIOS()?`<ol class="steps2"><li>${pick('افتح الموقع من Safari.','Open the site in Safari.','Safari-তে খুলুন।')}</li><li>${pick('دوس زرار المشاركة','Tap the Share button','শেয়ার বাটন চাপুন')} <span class="shicon2">⬆️</span></li><li>${pick('اختار «إضافة إلى الشاشة الرئيسية»','Choose “Add to Home Screen”','“Add to Home Screen” বেছে নিন')} <span class="shicon2">➕</span></li></ol>`
 :`<ol class="steps2"><li>${pick('افتح قايمة المتصفح','Open the browser menu','ব্রাউজার মেনু খুলুন')} <span class="shicon2">⋮</span></li><li>${pick('اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»','Choose “Install app” or “Add to Home screen”','“Install app” বেছে নিন')}</li></ol>`}
 <p class="sm mut">${pick('هتلاقي أيقونة Mr. Robinho جنب تطبيقاتك، وبيفتح على طول من غير متصفح.','You\'ll get a Mr. Robinho icon next to your apps, opening straight away.','আপনার অ্যাপের পাশে আইকন পাবেন।')}</p><button class="btn" data-shclose>${pick('تمام','OK','ঠিক আছে')}</button></div>`;document.body.append(d);requestAnimationFrame(()=>d.classList.add('open'))}
document.addEventListener('click',e=>{if(e.target.closest('[data-install]')){e.preventDefault();installApp()}if(e.target.closest('[data-installno]')){ls.set('rb_pwa_offer',1);e.target.closest('.card').remove()}});
function installCard(){if(!S.user||isStandalone()||ls.get('rb_pwa_offer')||doneCount()<1)return '';
 return `<div class="card slim mb instcard"><span>📱</span><span><b>${pick('ثبّت التطبيق على موبايلك','Install the app on your phone','অ্যাপ ইনস্টল করুন')}</b><span class="xs mut" style="display:block">${pick('أيقونة على الشاشة، ويفتح أسرع','An icon on your screen, opens faster','দ্রুত খোলে')}</span></span><span class="sp"></span><button class="btn sm pri" data-install>${pick('ثبّت','Install','ইনস্টল')}</button><button class="btn sm" data-installno aria-label="close">✕</button></div>`}

/* ---------- 📞 phone-call role-plays ---------- */
const CALLS=[
 {id:'hotel-book',sid:'h-book',icon:'🧳',name:'Mr. Daniel Brooks',role:pick('ضيف عايز يحجز','A guest booking a room','বুকিং করা অতিথি'),you:pick('انت موظف الاستقبال','You are the receptionist','আপনি রিসেপশনিস্ট'),goal:pick('احجزله أوضة لليلتين، وقوله السعر والفطار','Book him a room for two nights; tell him the price and breakfast','দুই রাতের রুম বুক করুন'),
  sys:'You are Daniel Brooks, a polite British guest calling a hotel in Muscat to book a double room for two nights next weekend. Ask about the price, breakfast and parking. The student is the receptionist.',open:'Hello, good morning! I\'d like to book a room for next weekend, please.'},
 {id:'hotel-complain',sid:'h-complain',icon:'😠',name:'Mrs. Linda Shaw',role:pick('ضيفة زعلانة','An angry guest','রাগান্বিত অতিথি'),you:pick('انت موظف الاستقبال','You are the receptionist','আপনি রিসেপশনিস্ট'),goal:pick('هدّيها، اعتذر، واعرض حل للتكييف','Calm her down, apologise and offer a solution for the AC','শান্ত করুন ও সমাধান দিন'),
  sys:'You are Linda Shaw, a tired and annoyed hotel guest in room 412. The air conditioning is broken and it is very hot. You are a bit angry at first, but you calm down if the receptionist apologises and offers a real solution (a technician, another room, something free).',open:'Hello? Is this reception? I\'m in room 412 and the air conditioning isn\'t working. It\'s really hot in here!'},
 {id:'hotel-checkin',sid:'h-check',icon:'🛎️',name:'Mr. Kenji Sato',role:pick('ضيف وصل الفندق','A guest arriving','আগত অতিথি'),you:pick('انت موظف الاستقبال','You are the receptionist','আপনি রিসেপশনিস্ট'),goal:pick('اعمله تشيك إن: الباسبور، الأوضة، الفطار، الواي فاي','Check him in: passport, room, breakfast, Wi-Fi','চেক-ইন করুন'),
  sys:'You are Kenji Sato, a friendly Japanese guest who has just arrived at the hotel reception with a reservation. Speak simple English. Ask about breakfast time and the Wi-Fi.',open:'Good evening. I have a reservation. My name is Kenji Sato.'},
 {id:'clinic',sid:'d-appt',icon:'🏥',name:'Green Clinic',role:pick('موظفة العيادة','The clinic receptionist','ক্লিনিকের রিসেপশনিস্ট'),you:pick('انت المريض','You are the patient','আপনি রোগী'),goal:pick('احجز ميعاد النهارده وقول عندك إيه','Book an appointment today and say what\'s wrong','আজ অ্যাপয়েন্টমেন্ট নিন'),
  sys:'You are Sara, the receptionist at Green Clinic. The student is calling to book a doctor\'s appointment. Ask what the problem is, whether they are a new patient, their name and date of birth, and offer a time today.',open:'Good morning, Green Clinic, Sara speaking. How can I help you?'},
 {id:'pharmacy',sid:'d-pharm',icon:'💊',name:'City Pharmacy',role:pick('الصيدلي','The pharmacist','ফার্মাসিস্ট'),you:pick('انت الزبون','You are the customer','আপনি গ্রাহক'),goal:pick('اطلب دوا للبرد واسأل آخده إزاي','Ask for cold medicine and how to take it','ঠান্ডার ওষুধ চান'),
  sys:'You are a kind pharmacist. The student wants something for a cold. Ask about symptoms and allergies, recommend simple over-the-counter medicine and explain the dose. Language practice only; keep advice general and suggest seeing a doctor if it gets worse.',open:'Hello! How can I help you today?'},
 {id:'airport',sid:'t-air',icon:'🛂',name:'Passport control',role:pick('ظابط الجوازات','The immigration officer','ইমিগ্রেশন অফিসার'),you:pick('انت المسافر','You are the traveller','আপনি যাত্রী'),goal:pick('جاوب على أسئلة الجوازات بثقة','Answer passport-control questions with confidence','প্রশ্নের উত্তর দিন'),
  sys:'You are a polite but serious immigration officer at London Heathrow. Ask the traveller the usual questions: purpose of visit, how long, where staying, return ticket, job. Keep each question short.',open:'Good afternoon. Passport, please. What\'s the purpose of your visit?'},
 {id:'taxi',sid:'t-trans',icon:'🚕',name:'Taxi driver',role:pick('سواق التاكسي','The taxi driver','ট্যাক্সি চালক'),you:pick('انت الراكب','You are the passenger','আপনি যাত্রী'),goal:pick('قوله رايح فين، واسأل عن الوقت والسعر','Say where you\'re going, ask the time and price','গন্তব্য ও ভাড়া জিজ্ঞাসা করুন'),
  sys:'You are a chatty, friendly taxi driver in Dubai. The student is the passenger. Ask where they want to go, chat a little about the traffic and the weather, and tell them the price at the end.',open:'Hello, my friend! Where are we going today?'},
 {id:'interview',sid:'w-interview',icon:'💼',name:'Ms. Rachel Green',role:pick('مديرة الموارد البشرية','The HR manager','এইচআর ম্যানেজার'),you:pick('انت المتقدم للوظيفة','You are the candidate','আপনি প্রার্থী'),goal:pick('جاوب على 4 أسئلة مقابلة','Answer four interview questions','চারটি প্রশ্নের উত্তর দিন'),
  sys:'You are Rachel Green, an HR manager at a 5-star hotel, doing a short phone interview for a receptionist job. Ask four questions one at a time: tell me about yourself, your experience, your strengths, why this job. Be warm and professional.',open:'Hello, this is Rachel Green from the Palm Bay Hotel. Is now a good time for a quick interview?'},
 {id:'boss',sid:'w-boss',icon:'👔',name:'Mr. Faris',role:pick('مديرك في الشغل','Your manager','আপনার ম্যানেজার'),you:pick('انت الموظف','You are the employee','আপনি কর্মচারী'),goal:pick('اطلب يوم إجازة بأدب واعرض حل للشيفت','Ask politely for a day off and offer a solution','ছুটি চান'),
  sys:'You are Mr. Faris, a busy but fair hotel manager. The employee is calling you. You are a little worried about staff on Thursday, but you agree if they ask politely and offer someone to cover the shift.',open:'Hello, Faris speaking. What can I do for you?'},
 {id:'landlord',sid:'ho-repair',icon:'🔧',name:'Mr. Nasser',role:pick('صاحب الشقة','The landlord','বাড়িওয়ালা'),you:pick('انت الساكن','You are the tenant','আপনি ভাড়াটে'),goal:pick('بلّغ عن مشكلتين في الشقة واعرف هييجوا إمتى','Report two problems and find out when someone will come','দুটি সমস্যা জানান'),
  sys:'You are Mr. Nasser, the landlord. The tenant is calling about problems in the flat. Ask what is wrong, ask questions, and agree when a plumber or electrician can come.',open:'Hello, Nasser here. Is everything OK with the flat?'},
];
function callFor(key){if(key.startsWith('s:')){const [T,s]=tpSub(key.slice(2));if(!s)return null;const c=CALLS.find(x=>x.sid===s.id);if(c)return c;
  return {id:key,sid:s.id,icon:T.icon,name:pick('مكالمة','A call','কল')+' · '+tpName(s),role:tpName(T),you:pick('اتكلم زي ما بتتكلم في الحقيقة','Speak as you would in real life','বাস্তবের মতো বলুন'),goal:s.task,sys:'Play the other person in this real-life situation: '+s.talk+'. Use and recycle these expressions naturally: '+s.ex.slice(0,10).map(x=>x.en).join('; '),open:null}}
 return CALLS.find(x=>x.id===key)||null}
const callSys=c=>`${c.sys}
Rules: this is a phone call with an English learner (level ${startLevel()}). Stay in character. Speak naturally but simply: one or two short sentences per turn, then let them answer. Never correct them during the call. If they are silent or confused, help kindly with an easier question. When the goal of the call is reached (${c.goal}) or after about 8 exchanges, say a natural goodbye and end your message with [END].`;
V.call=async(key)=>{if(!key)return go('library');const c=callFor(decodeURIComponent(key));if(!c)return go('library');S.call&&(S.call.end=true);
 set(`<div class="callpg pre"><div class="cavatar">${c.icon}</div><h1>${esc(c.name)}</h1><div class="crole">${esc(c.role)}</div>
 <div class="card cgoal"><div class="xs">${esc(c.you)}</div><b>🎯 ${esc(c.goal)}</b></div>
 <p class="sm">${pick('المكالمة بالصوت: هو بيتكلم، وانت ترد بالمايك. في الآخر هتاخد تقرير بأخطائك وجمل أحسن.','A voice call: they speak, you answer with the mic. At the end you get a report with your mistakes and better sentences.','ভয়েস কল: শেষে রিপোর্ট পাবেন।')}</p>
 <div class="crow"><button class="cbtn green" data-callgo="${esc(key)}" aria-label="call">📞</button></div><a class="sm clink" href="#library">${pick('رجوع','Back','ফিরে যান')}</a></div>`)};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-callgo],[data-callend]');if(!b)return;
 if('callend' in b.dataset){if(S.call)S.call.end=true;stopSpeech();if(MIC.rec)MIC.rec.stop('user');return}
 const key=decodeURIComponent(b.dataset.callgo);const c=callFor(key);if(!c)return;
 const C=S.call={end:false,t0:Date.now(),H:[{role:'user',parts:[{text:callSys(c)+'\nStart the call now with your first line.'}]}],me:[],c};
 set(`<div class="callpg live"><div class="cavatar talk" id="cav">${c.icon}</div><h1>${esc(c.name)}</h1><div class="crole en" id="cclock">00:00</div>
  <div class="ccap" id="ccap"></div><div class="chint sm" id="chint">${pick('بيتصل…','Calling…','কল হচ্ছে…')}</div>
  <div class="crow"><button class="cbtn mic" id="cmic" aria-label="mic">🎤</button><button class="cbtn red" data-callend aria-label="hang up">📞</button></div></div>`);
 const clock=setInterval(()=>{const s=Math.floor((Date.now()-C.t0)/1000);const el=$('#cclock');if(!el||C.done){clearInterval(clock);return}el.textContent=`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;if(s>=420)C.end=true},500);
 const cap=(who,tx)=>{const el=$('#ccap');if(el)el.innerHTML=`<span class="xs">${who}</span><span class="en">${esc(tx)}</span>`};
 try{let first=true;let turns=0;while(!C.end){let tx;
   if(first&&c.open){tx=c.open}else{try{tx=await tkTurn(C.H)}catch(err){cap('⚠️',errMsg(err));$('#chint').textContent=pick('الذكاء الاصطناعي مش متاح دلوقتي. جرّب بعد شوية.','The AI is not available right now. Try again later.','AI এখন পাওয়া যাচ্ছে না।');break}}
   first=false;const endNow=/\[END\]/.test(tx);tx=tx.replace(/\[END\]/g,'').trim();C.H.push({role:'model',parts:[{text:tx}]});
   cap(esc(c.name),tx);$('#cav')&&$('#cav').classList.add('talk');$('#chint').textContent=pick('بيتكلم…','Speaking…','বলছেন…');await say(tx);$('#cav')&&$('#cav').classList.remove('talk');
   if(endNow||C.end||turns>=9)break;$('#chint').textContent=pick('دورك: اتكلم','Your turn: speak','আপনার পালা');
   const r=await hearOnce($('#cmic'),{silence:1800,max:40,wait:12000});if(C.end&&!r.txt)break;
   if(!r.txt){C.H.push({role:'user',parts:[{text:'(silence — help them kindly)'}]});continue}
   turns++;C.me.push(r.txt);cap(pick('انت','You','আপনি'),r.txt);C.H.push({role:'user',parts:[{text:r.txt}]})}}
 finally{C.done=true;C.end=true;clearInterval(clock)}
 await callReport(C)});
async function callReport(C){const c=C.c;const box=document.createElement('div');box.className='card mt creport';box.innerHTML=`<h2>📋 ${pick('تقرير المكالمة','Call report','কল রিপোর্ট')}</h2><p class="mut">…</p>`;
 const pg=$('.callpg');if(pg){pg.classList.remove('live');pg.classList.add('done');pg.append(box)}else $('#main').append(box);box.scrollIntoView({behavior:'smooth'});
 if(!C.me.length){box.innerHTML=`<p>${pick('المكالمة خلصت قبل ما تتكلم. جرّب تاني وخد وقتك 🙂','The call ended before you spoke. Try again and take your time 🙂','আবার চেষ্টা করুন 🙂')}</p><a class="btn pri" href="#call/${encodeURIComponent(c.id.startsWith('s:')?c.id:c.id)}">${pick('اتصل تاني','Call again','আবার কল')}</a>`;return}
 let J=null;try{const raw=await ai([{role:'user',parts:[{text:`You are an English teacher. A learner (level ${startLevel()}) did a phone role-play. Goal: ${c.goal}. Situation: ${c.sys}
Learner's turns (speech recognition, may contain small recognition errors; ignore those):
${C.me.map((x,i)=>`${i+1}. ${x}`).join('\n')}
Reply with JSON only: {"done":true|false,"stars":1-5,"mistakes":[{"said":"...","better":"..."}] (max 3, real grammar or word-choice mistakes only),"phrases":["...","...","..."] (3 natural expressions they could use next time),"praise":"one short sentence in ${LANG==='bn'?'Bengali':LANG==='hi'?'Hindi':LANG==='en'?'English':'Egyptian Arabic'}","tip":"one short tip in ${LANG==='bn'?'Bengali':LANG==='hi'?'Hindi':LANG==='en'?'English':'Egyptian Arabic'}"}`}]}],.3);
  J=JSON.parse(String(raw).replace(/^[^{]*/,'').replace(/[^}]*$/,''))}catch(e){}
 const mins=Math.max(1,Math.round((Date.now()-C.t0)/60000));
 if(!J){box.innerHTML=`<p>${pick(`مكالمة ${mins} دقيقة، وقلت ${C.me.length} جمل. التقرير التفصيلي مش متاح دلوقتي.`,`A ${mins}-minute call with ${C.me.length} answers. The detailed report isn't available right now.`,'রিপোর্ট এখন পাওয়া যাচ্ছে না।')}</p>`;return}
 (J.mistakes||[]).forEach(m=>{if(m&&m.better){revAdd(m.better);if(typeof errAdd==='function')errAdd(m.said,m.better,'call','')}});(J.phrases||[]).forEach(p=>p&&revAdd(p));
 const st=Math.max(1,Math.min(5,+J.stars||3));if(S.user)API.award('speaking','call:'+c.id+':'+today()).then(p=>p&&bump(p)).catch(()=>{});
 const H=ls.get('rb_calls',{});H[c.id]=Math.max(H[c.id]||0,st);ls.set('rb_calls',H);
 box.innerHTML=`<h2>📋 ${pick('تقرير المكالمة','Call report','কল রিপোর্ট')}</h2><div class="cstars">${'★'.repeat(st)}${'☆'.repeat(5-st)}</div>
 <p>${J.done?'✅ '+pick('حققت هدف المكالمة!','You reached the goal of the call!','লক্ষ্য অর্জন!'):'🎯 '+pick('الهدف لسه ما اتحققش كامل، جرّب تاني','The goal wasn\'t fully reached; try again','আবার চেষ্টা করুন')} · ${mins} ${pick('دقيقة','min','মিনিট')}</p>${J.praise?`<p>👏 ${esc(J.praise)}</p>`:''}
 ${(J.mistakes||[]).length?`<h3>${pick('صحّح دول','Fix these','এগুলো ঠিক করুন')}</h3>${J.mistakes.map(m=>`<div class="cfix"><s class="en">${esc(m.said||'')}</s><b class="en">✓ ${esc(m.better||'')}</b><button class="ib" data-say="${esc(m.better||'')}">🔊</button></div>`).join('')}`:''}
 ${(J.phrases||[]).length?`<h3>${pick('جمل تقولها المرة الجاية','Say this next time','পরের বার বলুন')}</h3>${J.phrases.map(p=>`<div class="cfix"><b class="en">${esc(p)}</b><button class="ib" data-say="${esc(p)}">🔊</button></div>`).join('')}`:''}
 ${J.tip?`<p class="sm mut">💡 ${esc(J.tip)}</p>`:''}<p class="xs mut">${pick('الجمل دي اتضافت لمراجعتك 🔁','These sentences were added to your review 🔁','রিভিউতে যোগ হয়েছে 🔁')}</p>
 <div class="row"><a class="btn pri" href="#call/${encodeURIComponent(c.id)}">${pick('اتصل تاني','Call again','আবার কল')}</a><a class="btn" href="#library">${pick('المكتبة','Library','লাইব্রেরি')}</a></div>`}
/* leaving the page ends the call */
addEventListener('hashchange',()=>{if(S.call&&!S.call.done&&!location.hash.startsWith('#call')){S.call.end=true;stopSpeech();if(MIC.rec)MIC.rec.stop('user')}});
function callRow(){const H=ls.get('rb_calls',{});return CALLS.map(c=>({icon:c.icon,title:c.name,sub:c.role+(H[c.id]?' · '+'★'.repeat(H[c.id]):''),href:'#call/'+c.id,desc:`${c.you} · 🎯 ${c.goal}`}))}
/* "call" button inside each life subtopic */
if(V.tsub){const _ts=V.tsub;V.tsub=async(sid,...a)=>{await _ts(sid,...a);const h=$('#main h1');if(h&&!$('#main .callbtn'))h.insertAdjacentHTML('afterend',`<a class="btn pri callbtn mb" href="#call/${encodeURIComponent('s:'+sid)}">📞 ${pick('اتصل وجرّب الموقف','Call and practise this situation','কল করে অনুশীলন করুন')}</a>`)}}

/* ---------- places: account page and the path ---------- */
if(V.me){const _me=V.me;V.me=async(...a)=>{await _me(...a);const host=$('#main .col')||$('#main');if(!host)return;
 const tops=TPD.topics.filter(T=>T.ready&&tpOf(T.id).badge);const M=ls.get('rb_tpcert',{});
 host.insertAdjacentHTML('beforeend',`<div class="card"><h3>✨ ${pick('مميزاتي','My extras','আমার অতিরিক্ত')}</h3><div class="col">
  <a class="btn" href="#wrapped">📊 ${pick('ملخص أسبوعي','My week in review','আমার সপ্তাহ')}</a>
  <a class="btn" href="#community/league">🏆 ${pick('الدوري','League','লিগ')}</a>
  ${isStandalone()?'':`<button class="btn" data-install>📱 ${pick('ثبّت التطبيق على موبايلك','Install the app on your phone','অ্যাপ ইনস্টল করুন')}</button>`}
  ${tops.filter(T=>!M[T.id]).map(T=>`<button class="btn" data-claimtp="${T.id}">🎓 ${pick('استلم شهادة','Get the certificate:','সার্টিফিকেট:')} ${esc(tpName(T))}</button>`).join('')}</div></div>`)}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-claimtp]');if(!b)return;b.disabled=true;const id=await claimTopic(b.dataset.claimtp);if(id)go('cert/'+id);else{b.disabled=false;toast(pick('الشهادة مش متاحة دلوقتي، جرّب بعد شوية.','The certificate isn\'t available right now; try later.','এখন পাওয়া যাচ্ছে না।'))}});
if(typeof pathExtras==='function'){const _pe=pathExtras;pathExtras=function(){return leagueLine()+wrapCard()+installCard()+_pe()}}
