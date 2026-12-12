/* ===== LEARN ENGLISH WITH Mr. ROBINHO — beta app ===== */
const DATA=window.RB_DATA,PLACE=window.RB_PLACE;
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const AI_PROXY='https://robinho-ai.robinhoreus11.workers.dev';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- i18n ---------- */
const TX={
 ar:{path:'مساري',practice:'تدرّب',library:'المكتبة الحرة',home:'الرئيسية',auth:'دخول',community:'المجتمع',events:'الفعاليات',me:'حسابي',admin:'الإدارة',signin:'تسجيل الدخول',signup:'إنشاء حساب',signout:'تسجيل الخروج',
  email:'البريد الإلكتروني',password:'كلمة المرور',name:'الاسم',forgot:'نسيت كلمة المرور؟',haveAcc:'عندي حساب',noAcc:'ليس لديك حساب؟',
  heroT:'تعلّم الإنجليزية خطوة بخطوة، من A1 حتى C2',heroP:'مسار واضح، دروس قصيرة بأصوات طبيعية، تصحيح ذكي لكتابتك وكلامك، ومجتمع يساعدك على الاستمرار.',startFree:'ابدأ مجانًا',
  next:'الدرس التالي',cont:'تابع',start:'ابدأ',done:'تم',soon:'قريبًا',streak:'أيام متتالية',points:'نقطة',lessonsDone:'درس مكتمل',level:'المستوى',
  core:'المسار الأساسي',hotel:'إنجليزية الفنادق',ielts:'الآيلتس',unit:'الوحدة',goal:'الهدف',back:'رجوع',nextStep:'التالي',prev:'السابق',finish:'إنهاء الدرس',
  learn:'الشرح',vocab:'المفردات',listen:'استمع',exercises:'تمارين',task:'المهمة',check:'تحقّق',correct:'صحيح ✓',wrong:'ليست صحيحة',answer:'الإجابة',
  aiFix:'صحّح لي بالذكاء الاصطناعي',record:'سجّل صوتك',stop:'إيقاف',playAll:'تشغيل الكل',addWord:'أضف لكلماتي',added:'أُضيفت ✓',
  myWords:'كلماتي',review:'مراجعة اليوم',skillsLib:'مكتبة المهارات',placement:'اختبار تحديد المستوى',tutor:'المعلّم الذكي',
  post:'نشر',writePost:'اكتب شيئًا للمجتمع…',comment:'تعليق',leader:'ترتيب الأسبوع',del:'حذف',pin:'تثبيت',unpin:'إلغاء التثبيت',
  rsvp:'سأحضر',going:'مسجّل ✓',join:'رابط الانضمام',noEvents:'لا توجد فعاليات قادمة حاليًا.',save:'حفظ',saved:'تم الحفظ ✓',
  certs:'شهاداتي',verify:'التحقق من شهادة',plan:'الاشتراك',free:'مجاني',pro:'مميز',lang:'English',loginNeeded:'سجّل الدخول لتحفظ تقدّمك وتشارك في المجتمع.',
  checkEmail:'أرسلنا رسالة تأكيد إلى بريدك. افتحها واضغط الرابط، ثم ارجع لتسجيل الدخول.',resetSent:'أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك.',newPass:'كلمة مرور جديدة',
  welcome:'أهلًا بك',skip:'تخطَّ',by:'by Moataz Fathy El-Kady'},
 en:{path:'My path',practice:'Practice',library:'Free library',home:'Home',auth:'Sign in',community:'Community',events:'Events',me:'Account',admin:'Admin',signin:'Sign in',signup:'Create account',signout:'Sign out',
  email:'Email',password:'Password',name:'Name',forgot:'Forgot password?',haveAcc:'I have an account',noAcc:'No account yet?',
  heroT:'Learn English step by step, from A1 to C2',heroP:'A clear path, short lessons with natural voices, smart feedback on your writing and speaking, and a community that keeps you going.',startFree:'Start free',
  next:'Next lesson',cont:'Continue',start:'Start',done:'Done',soon:'Coming soon',streak:'day streak',points:'points',lessonsDone:'lessons done',level:'Level',
  core:'Core path',hotel:'Hotel English',ielts:'IELTS',unit:'Unit',goal:'Goal',back:'Back',nextStep:'Next',prev:'Back',finish:'Finish lesson',
  learn:'Learn',vocab:'Vocabulary',listen:'Listen',exercises:'Exercises',task:'Task',check:'Check',correct:'Correct ✓',wrong:'Not quite',answer:'Answer',
  aiFix:'Correct me with AI',record:'Record',stop:'Stop',playAll:'Play all',addWord:'Add to my words',added:'Added ✓',
  myWords:'My words',review:"Today's review",skillsLib:'Skill library',placement:'Placement test',tutor:'AI tutor',
  post:'Post',writePost:'Write something for the community…',comment:'Comment',leader:'This week',del:'Delete',pin:'Pin',unpin:'Unpin',
  rsvp:"I'll attend",going:'Going ✓',join:'Join link',noEvents:'No upcoming events yet.',save:'Save',saved:'Saved ✓',
  certs:'My certificates',verify:'Verify a certificate',plan:'Plan',free:'Free',pro:'Pro',lang:'العربية',loginNeeded:'Sign in to save your progress and join the community.',
  checkEmail:'We sent a confirmation email. Open it, tap the link, then come back to sign in.',resetSent:'We sent a password reset link to your email.',newPass:'New password',
  welcome:'Welcome',skip:'Skip',by:'by Moataz Fathy El-Kady'}};
TX.bn=BN_TX;TX.hi=HI_TX;let LANG=ls.get('rb_lang',/^bn/i.test(navigator.language||'')?'bn':/^hi/i.test(navigator.language||'')?'hi':'ar');if(!['ar','en','bn','hi'].includes(LANG))LANG='ar';
const t=k=>(TX[LANG]&&TX[LANG][k])||((LANG==='bn'||LANG==='hi')&&TX.en[k])||TX.ar[k]||k;
/* pick(arabic, english, bengali?): Bengali comes from the third argument, else from the Bengali table by the English text, else English */
const pick=(ar,en,bn)=>LANG==='bn'?(bn||(en!=null&&BN_UI[en])||en||ar):LANG==='hi'?((en!=null&&HI_UI[en])||en||ar):(LANG==='en'&&en?en:ar);
const LOC=()=>LANG==='ar'?'ar-EG':LANG==='bn'?'bn-BD':LANG==='hi'?'hi-IN':'en-GB';const LLN=()=>LANG==='bn'?'Bengali':LANG==='hi'?'Hindi':'Arabic';const LANGS=[['ar','عربي'],['en','English'],['bn','বাংলা'],['hi','हिन्दी']];

/* ---------- state ---------- */
const S={user:null,me:null,done:new Map(),overrides:new Map(),words:null,ready:false,route:'',track:ls.get('rb_track','core')};
const doneCount=()=>[...S.done.keys()].filter(k=>!/^(quiz|read|listen|speak):/.test(k)).length;
const isStaff=()=>['teacher','admin'].includes(S.me?.role),isAdmin=()=>S.me?.role==='admin';
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
const errMsg=e=>{const m=String(e?.message||e||'');if(XL())return errBn(m);const map={'Invalid login credentials':'البريد أو كلمة المرور غير صحيحة','Email not confirmed':'لم يتم تأكيد البريد بعد. افتح رسالة التأكيد.','User already registered':'هذا البريد مسجّل بالفعل. سجّل الدخول.'};
 if(LANG==='ar'){for(const k in map)if(m.includes(k))return map[k];if(/at least 6/.test(m))return 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';if(/rate limit/i.test(m))return 'محاولات كثيرة، انتظر قليلًا ثم حاول.';if(/failed to fetch|networkerror|network down|load failed|network request failed|timeout|aborted/i.test(m)||(typeof navigator!=='undefined'&&navigator.onLine===false))return 'تعذّر الاتصال بالإنترنت. تأكد من الشبكة وحاول مرة أخرى.';if(/jwt|not authenticated|permission denied|row-level security/i.test(m))return 'انتهت الجلسة أو لا تملك الصلاحية. سجّل الدخول من جديد.';if(/^[\x00-\x7f]*$/.test(m)&&m.length>3)return 'حدث خطأ غير متوقع. حاول مرة أخرى بعد قليل.'}else if(/failed to fetch|network down|load failed/i.test(m))return 'Could not connect. Check your internet and try again.';return m||(LANG==='ar'?'حدث خطأ':'Something went wrong')};
/* stability: one action at a time per key (stops double taps) and a friendly message instead of a silent failure */
const BUSY=new Set();async function once(key,fn){if(BUSY.has(key))return;BUSY.add(key);try{return await fn()}catch(e){console.error(e);toast(errMsg(e))}finally{BUSY.delete(key)}}
window.addEventListener('unhandledrejection',e=>{try{e.preventDefault();console.error(e.reason);const m=String(e.reason?.message||e.reason||'');if(/abort|^off$|^tts/i.test(m))return;toast(errMsg(e.reason))}catch(_){}});

/* ---------- lessons ---------- */
const PATH=DATA.path,BYCODE=new Map(PATH.map(l=>[l.code,l]));
const LIB=new Map(DATA.lib.map(c=>[c.id,c]));
function libLesson(cid,i){const c=LIB.get(cid);return c&&c.lessons[i]}
function pathContent(code){const o=S.overrides.get(code);if(o&&o.data&&Object.keys(o.data).length&&(o.published||isStaff()))return o.data;
 const l=BYCODE.get(code);if(!l||!l.refs.length)return null;const [c,i]=l.refs[0];return libLesson(c,i)}
const isReady=code=>{if(String(code).startsWith('lib:')){const [,c,i]=code.split(':');return !!libLesson(c,+i)}return !!pathContent(code)};
function trackList(tr){if(tr==='core')return PATH.map(l=>({code:l.code,title:l.en,goal:l.goal,level:l.level,unit:l.unit,ord:l.ord}));
 const cid=tr==='hotel'?'c-hotel':'c-ielts';return LIB.get(cid).lessons.map((l,i)=>({code:`lib:${cid}:${i}`,title:l.title_en,goal:l.title,level:l.level,i}))}
function contentFor(code){let L;if(code.startsWith('lib:')){const [,c,i]=code.split(':');L=libLesson(c,+i)}else L=pathContent(code);return L&&XL()?bnLesson(L,code):L}
/* every lesson also gets practice built from its own lines: say it aloud, put the words in order, listen and write */
const strH=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return h};
const wcount=s=>String(s).trim().split(/\s+/).length;
const plainEn=s=>/[a-z]/i.test(s)&&!/_{2,}|[\u0600-\u06FF\u0980-\u09FF]/.test(s);
function lessonLines(L){return {d:(L.dlg||(L.lis&&L.lis.lines)||[]).map(x=>x[1]),p:[...new Set(L.ph||[])]}}
function sayItems(L){if(!L)return[];const {d,p}=lessonLines(L);const out=[];for(const s of [...p,...d])if(plainEn(s)&&wcount(s)>=2&&wcount(s)<=12&&!out.includes(s)){out.push(s);if(out.length===3)break}return out}
function lessonExs(L,code){if(!L)return[];const base=[...(L.ex||[]),...(L.lis&&L.lis.q||[])];
 const {d,p}=lessonLines(L);const say=sayItems(L);const pool=[...d,...p].filter(s=>plainEn(s)&&wcount(s)>=4&&wcount(s)<=10&&!say.includes(s));if(!pool.length)return base;
 const h=strH(code);const a=pool[h%pool.length];const rest=pool.filter(s=>s!==a);const b=rest.length?rest[(h>>>7)%rest.length]:null;
 const toks=a.trim().split(/\s+/);const ord=toks.map((w,i)=>i);for(let i=ord.length-1;i>0;i--){const j=(strH(code+':'+i))%(i+1);[ord[i],ord[j]]=[ord[j],ord[i]]}if(ord.every((v,i)=>v===i))ord.reverse();
 const out=[...base,{t:'ord',text:a.trim(),w:ord.map(i=>toks[i])}];if(b)out.push({t:'dict',text:b.trim()});return out}
function titleFor(code){if(code.startsWith('lib:')){const l=contentFor(code);return l?pick(l.title,l.title_en):code}const l=BYCODE.get(code);return l?l.en:code}
const goalOf=l=>!XL()?l.goal:String(l.code||'').startsWith('lib:')?(BN_C.L[l.code]?.title||''):(BN_C.goal[l.code]||'');
function startLevel(){const lv=S.me?.level||ls.get('rb_guest_level','A1');return LEVELS.includes(lv)?lv:'A1'}
function nextLesson(){const from=LEVELS.indexOf(startLevel());const list=PATH.filter(l=>isReady(l.code)&&!S.done.has(l.code));return list.find(l=>LEVELS.indexOf(l.level)>=from)||list[0]||null}

/* ---------- speech: recorded natural voices first, then the browser voice ---------- */
const IN_BETA=/\/beta\//.test(location.pathname);const NREC={idx:null,p:null,au:null,base:IN_BETA?'../':'',unlocked:false};
const ADBG=(()=>{try{const q=new URLSearchParams(location.search).get('audiodebug');if(q!=null)localStorage.setItem('rb_adbg',q==='0'?'0':'1');return localStorage.getItem('rb_adbg')}catch(e){return null}})();
const adbgOn=()=>ADBG==='1';
function alog(m){if(!adbgOn())return;let b=document.getElementById('adbg');if(!b){b=document.createElement('div');b.id='adbg';b.style.cssText='position:fixed;left:4px;right:4px;top:60px;z-index:99999;background:rgba(0,0,0,.82);color:#7f7;font:11px/1.35 monospace;padding:6px;border-radius:8px;max-height:42vh;overflow:hidden;pointer-events:none;direction:ltr;text-align:left;white-space:pre-wrap';document.body.appendChild(b)}const a=NREC.au;const st=a?` [rs${a.readyState} ns${a.networkState} t${a.currentTime.toFixed(1)} ${a.paused?'P':'>'}${a.muted?'M':''} v${a.volume}]`:'';b.textContent=(new Date().toISOString().slice(14,21)+' '+m+st+'\n'+b.textContent).slice(0,1600)}
const nrecNorm=s=>String(s).trim().replace(/\s+/g,' ').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').toLowerCase();
function nrecKey(s){let h=0x811c9dc5;for(const b of new TextEncoder().encode(nrecNorm(s))){h^=b;h=Math.imul(h,0x01000193)>>>0}return h.toString(16)}
function nrecLoad(){if(NREC.idx)return Promise.resolve(NREC.idx);if(!NREC.p){const get=(u,b)=>fetch(u).then(r=>r.ok?r.json():null).then(j=>j&&j.m&&j.f?(NREC.base=b,j):null).catch(()=>null);
 const B=IN_BETA?'../':'';NREC.p=get(B+'index.json?v=10',B).then(j=>j||get(B+'audio/index.json?v=5',B+'audio/')).then(j=>NREC.idx=j||{f:[],m:{}})}return NREC.p}
setTimeout(nrecLoad,800);
const VC=Object.assign({accent:'en-US',voice:'auto',rate:1,rec:true},ls.get('rb_vc',{}));const saveVC=()=>ls.set('rb_vc',VC);
const SP={tok:0,slow:false,busy:0};const rateNow=()=>VC.rate*(SP.slow?.75:1);
function setBusy(d){SP.busy=Math.max(0,SP.busy+d);document.body.classList.toggle('speaking',SP.busy>0)}
function stopSpeech(){SP.tok++;SP.onProg=null;$$('.wd.said,.wd.now').forEach(w=>w.classList.remove('said','now'));try{speechSynthesis.cancel()}catch(e){}if(NREC.au){NREC.au.pause()}SP.busy=0;document.body.classList.remove('speaking');$$('.line.hl').forEach(n=>n.classList.remove('hl'));const sh=$('#shStat');if(sh)sh.remove()}
const enVoices=()=>{try{return speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang))}catch(e){return[]}};
const rankVoice=v=>(/natural|neural|online/i.test(v.name)?3:0)+(/google|samantha|daniel|serena|libby|sonia|aria|jenny|guy/i.test(v.name)?2:0)+(v.localService?0:1);
function accentVoices(){const acc=VC.accent.toLowerCase().replace('_','-');const all=enVoices();const m=all.filter(v=>v.lang.toLowerCase().replace('_','-')===acc);return (m.length?m:all).sort((a,b)=>rankVoice(b)-rankVoice(a))}
function ttsVoice(){const vs=accentVoices();return (VC.voice!=='auto'&&enVoices().find(v=>v.name===VC.voice))||vs[0]}
function ttsSay(text,tok,rate){return new Promise(res=>{if(!('speechSynthesis' in window))return res();const u=new SpeechSynthesisUtterance(text);const v=ttsVoice();u.lang=v?v.lang:VC.accent;if(v)u.voice=v;u.rate=rate||rateNow();let done=false,gotB=false;const t0=Date.now(),est=Math.max(800,text.split(/\s+/).length*380/(rate||rateNow()));const fin=()=>{if(!done){done=true;clearInterval(iv);res()}};u.onend=u.onerror=fin;u.onboundary=e=>{if(e.name==='word'&&SP.onProg){gotB=true;SP.onProg(Math.min(1,(e.charIndex+1)/text.length))}};const iv=setInterval(()=>{if(tok!==SP.tok){try{speechSynthesis.cancel()}catch(e){}fin();return}if(!gotB&&SP.onProg&&!speechSynthesis.paused)SP.onProg(Math.min(.97,(Date.now()-t0)/est))},120);if(tok!==SP.tok)return fin();speechSynthesis.speak(u)})}
/* recorded-voice player, ported from the live site: unlocks audio on the first tap (iPhone), starts muted, seeks, and falls back to a full download when the phone cannot seek */
const NREC_SILENT='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAABQAAAqAAbW1tbW1tbW1tbW1tbW1tbW1tbZKSkpKSkpKSkpKSkpKSkpKSkpKStra2tra2tra2tra2tra2tra2trbb29vb29vb29vb29vb29vb29vb2///////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQEUAAAAAAAAAKgvT9A1gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
function nrecAudio(){if(!NREC.au){const a=new Audio();['play','playing','pause','ended','error','stalled','waiting','seeking','seeked','loadedmetadata','canplay','abort','emptied','suspend'].forEach(ev=>a.addEventListener(ev,()=>alog('ev '+ev+(ev==='error'&&a.error?(' code'+a.error.code+' '+(a.error.message||'')):'')+(ev==='loadedmetadata'?' dur'+a.duration:''))));a.preload='auto';try{a.preservesPitch=true;a.webkitPreservesPitch=true}catch(e){}NREC.au=a}return NREC.au}
/* iPhone: play voices like a media app, so the ring/silent switch does not mute them (Audio Session API, iOS 17+) */
function setPlayback(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}}setPlayback();
function nrecUnlock(){setPlayback();const a=nrecAudio();if(NREC.unlocked||!a.paused)return;NREC.unlocked=true;try{a.src=NREC_SILENT;const p=a.play();if(p&&p.then)p.then(()=>{if(a.src===NREC_SILENT)a.pause()}).catch(e=>{if(e&&e.name==='NotAllowedError')NREC.unlocked=false})}catch(e){}}
document.addEventListener('pointerdown',nrecUnlock,{capture:true,passive:true});document.addEventListener('keydown',nrecUnlock,{capture:true});
/* iPhone (and the Facebook / Instagram in-app browsers) count only a finished tap as permission to play sound, not the start of a touch */
document.addEventListener('touchend',nrecUnlock,{capture:true,passive:true});document.addEventListener('click',nrecUnlock,{capture:true});
const IN_APP=/FBAN|FBAV|FB_IAB|FBIOS|Instagram|musical_ly|TikTok|Snapchat|Line\/|LinkedInApp/i.test(navigator.userAgent||'');
function audioBlocked(){if(NREC.warned)return;NREC.warned=true;const u=location.href,ios=/iPhone|iPad|iPod/i.test(navigator.userAgent);
 const ext=ios?'x-safari-'+u:'intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end';
 const d=document.createElement('div');d.className='audblk';d.setAttribute('role','alert');
 d.innerHTML=`<span>🔇 ${IN_APP?pick('متصفح التطبيق ده (فيسبوك أو إنستجرام) بيمنع الصوت. افتح الموقع في '+(ios?'Safari':'Chrome')+' عشان تسمع.','This app\'s browser blocks sound. Open the site in '+(ios?'Safari':'Chrome')+' to hear it.','এই অ্যাপের ব্রাউজার শব্দ বন্ধ রাখে। '+(ios?'Safari':'Chrome')+'-এ খুলুন।'):pick('الصوت ما اشتغلش. دوس على الزرار تاني، ولو التليفون على الصامت جرّب ترفع الصوت.','Sound didn\'t start. Tap the button again, and check your volume.','শব্দ চালু হয়নি। আবার চাপুন।')}</span>${IN_APP?`<a class="btn sm pri" href="${ext}">${pick('افتح في ','Open in ','খুলুন ')+(ios?'Safari':'Chrome')}</a>`:''}<button class="ib" aria-label="close" onclick="this.parentElement.remove()">✕</button>`;
 document.body.append(d)}
function nrecBlob(file){if(!NREC.blob)NREC.blob=new Map();if(NREC.blob.has(file))return NREC.blob.get(file);const p=fetch(file).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.blob()}).then(b=>URL.createObjectURL(b));NREC.blob.set(file,p);p.catch(()=>NREC.blob.delete(file));return p}
/* plays one or more consecutive recorded segments of the same file in one go (no pause between them, which phones handle badly);
   resolves with the number of segments finished */
function playRange(file,segs,tok,cb={}){return new Promise(res=>{const a=nrecAudio();const rate=rateNow();const me=NREC.own=(NREC.own||0)+1;const mine=()=>NREC.own===me;
 const a0=segs[0][0],start=Math.max(0,a0-0.04),end=segs[segs.length-1][1]+0.12;let iv=0,to=0,done=false,live=false,last=0,blobbing=false,k=-1;const t0=Date.now();
 const fin=n=>{if(done)return;alog('fin '+n+'/'+segs.length+' ended'+a.ended+' mine'+mine());done=true;clearInterval(iv);clearTimeout(to);if(mine()){a.onerror=null;try{if(!a.paused)a.pause()}catch(e){}a.muted=false}res(n)};
 const failed=why=>{alog('FAILED '+(why||'')+' live'+live+' k'+k);fin(live?Math.max(0,k):0)};alog('session '+(navigator.audioSession?navigator.audioSession.type:'none')+' range '+file.split('/').pop()+' '+start.toFixed(1)+'-'+end.toFixed(1)+' n'+segs.length+(NREC.noRange?' blob':''));
 const go=src=>{a.muted=true;const abs=new URL(src,location.href).href;if(a.src!==abs)a.src=src;else{try{a.currentTime=start;last=Date.now()}catch(e){}}const p=a.play();if(p&&p.catch)p.catch(e=>{alog('play() rejected '+(e&&e.name)+' '+(e&&e.message||''));if(e&&e.name==='NotAllowedError')audioBlocked();if(e&&e.name!=='AbortError'&&!blobbing)failed('play')})};
 const toBlob=()=>{if(blobbing)return;alog('-> blob');blobbing=true;NREC.noRange=true;nrecBlob(file).then(u=>{if(done)return;last=0;go(u)}).catch(failed)};
 const tick=()=>{if(!mine())return fin(segs.length);if(tok!==SP.tok)return fin(segs.length);
  if(!live){if(a.readyState<1)return;
   if(a.seeking||Math.abs(a.currentTime-start)>.3){const n=Date.now();if(!blobbing&&n-t0>1500)return toBlob();if(!a.seeking&&n-last>300){last=n;try{a.currentTime=start}catch(e){}}return}
   live=true;alog('LIVE at '+a.currentTime.toFixed(2)+' after '+(Date.now()-t0)+'ms');a.defaultPlaybackRate=rate;a.playbackRate=rate;a.muted=false;if(a.paused){const p=a.play();if(p&&p.catch)p.catch(e=>{if(e&&e.name==='NotAllowedError')audioBlocked();if(e&&e.name!=='AbortError')failed()})}return}
  const ct=a.currentTime;if(ct<start-0.35&&!a.seeking){a.muted=true;live=false;last=0;try{a.currentTime=start}catch(e){}return}
  while(k+1<segs.length&&ct>=segs[k+1][0]-0.06){k++;cb.onSeg&&cb.onSeg(k)}
  if(k>=0&&cb.onProg){const [s0,s1]=segs[k];cb.onProg(k,Math.max(0,Math.min(1,(ct-s0)/Math.max(.2,s1-s0))))}
  if(ct>=end||a.ended)fin(segs.length)};
 to=setTimeout(()=>{if(!live)failed('timeout12s')},12000);a.onerror=()=>{alog('onerror '+(a.error&&a.error.code));if(!blobbing)toBlob();else failed('error')};iv=setInterval(tick,40);
 if(NREC.noRange){blobbing=true;nrecBlob(file).then(u=>{if(!done)go(u)}).catch(failed)}else go(file)})}
function playSeg(file,a0,a1,tok){return playRange(file,[[a0,a1]],tok,{onProg:(k,f)=>{if(SP.onProg)SP.onProg(f)}}).then(n=>n>0)}
/* natural voice from the academy server for sentences that are not pre-recorded (new stories, tutor replies); device voice is the last fallback */
const CLOUD={mem:new Map(),off:false,until:0};
async function cloudBlob(text){if(Date.now()<CLOUD.until)throw new Error('tts paused');const t=String(text).replace(/\s+/g,' ').trim().slice(0,1500);if(CLOUD.mem.has(t))return CLOUD.mem.get(t);
 const p=(async()=>{let c=null;try{c=await caches.open('rb-tts');const hit=await c.match('/tts/'+nrecKey(t)+'/'+t.length);if(hit)return URL.createObjectURL(await hit.blob())}catch(e){}
  // one hiccup of the voice server must not switch the learner to the robotic device voice: try again at once, and
  // rest only for as long as the server says (90 s when busy, until 00:00 UTC when the free daily allowance is used up)
  const once=async()=>{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),20000);try{return await fetch(AI_PROXY+'/tts',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t})})}finally{clearTimeout(tm)}};
  let r;try{r=await once()}catch(e){r=null}
  if(!r||r.status>=500){await new Promise(z=>setTimeout(z,700));try{r=await once()}catch(e){CLOUD.fails=(CLOUD.fails||0)+1;if(CLOUD.fails>=3)CLOUD.until=Date.now()+20000;throw e}}
  if(r.status===501||r.status===404){CLOUD.off=true;throw new Error('off')}
  if(r.status===429){let s=90;try{const j=await r.clone().json();if(j&&+j.retry>0)s=Math.min(+j.retry,6*3600)}catch(e){}CLOUD.until=Date.now()+s*1000}
  else if(r.status>=500){CLOUD.fails=(CLOUD.fails||0)+1;if(CLOUD.fails>=3){CLOUD.until=Date.now()+20000;CLOUD.fails=0}}
  if(!r.ok||!/audio/.test(r.headers.get('content-type')||''))throw new Error('tts '+r.status);CLOUD.fails=0;
  const b=await r.blob();try{if(c)await c.put('/tts/'+nrecKey(t)+'/'+t.length,new Response(b,{headers:{'Content-Type':'audio/mpeg'}}))}catch(e){}return URL.createObjectURL(b)})();
 CLOUD.mem.set(t,p);p.catch(()=>CLOUD.mem.delete(t));return p}
function prefetchVoice(text){if(VC.cloud!==false&&!CLOUD.off&&Date.now()>=CLOUD.until)cloudBlob(text).catch(()=>{})}
function playUrl(url,tok,est){return new Promise(res=>{const a=nrecAudio();let done=false;const fin=v=>{if(done)return;done=true;clearInterval(iv);a.onended=a.onerror=null;try{a.pause()}catch(e){}res(v)};
 a.muted=false;a.src=url;a.defaultPlaybackRate=a.playbackRate=rateNow();a.onended=()=>{if(SP.onProg)SP.onProg(1);fin(true)};a.onerror=()=>fin(false);
 const pr=a.play();if(pr&&pr.catch)pr.catch(()=>fin(false));const iv=setInterval(()=>{if(tok!==SP.tok)return fin(true);if(SP.onProg){const e=est||3;const d=isFinite(a.duration)&&a.duration>0&&a.duration<e*3+5?a.duration:e;SP.onProg(Math.min(1,a.currentTime/d))}},50)})}
async function sayLine(text,tok){const idx=await nrecLoad();const s=idx.m[nrecKey(text)];if(s&&VC.rec){const ok=await playSeg(NREC.base+idx.f[s[0]],s[1]/1000,s[2]/1000,tok);if(ok)return}
 alog('rec miss/fail -> cloud/tts: '+String(text).slice(0,30));if(tok===SP.tok&&VC.cloud!==false&&!CLOUD.off&&/[a-z]/i.test(text)){try{const url=await cloudBlob(text);if(tok!==SP.tok)return;if(await playUrl(url,tok,text.split(/\s+/).length*.4/rateNow()))return}catch(e){}}
 if(tok===SP.tok)await ttsSay(text,tok)}
async function say(text,el){stopSpeech();const tok=SP.tok;setBusy(1);SP.onProg=el&&el.querySelector('.wd')?(f=>kara(el,f)):null;try{await sayLine(text,tok);if(tok===SP.tok&&el)kara(el,1)}finally{if(tok===SP.tok){setBusy(-1);SP.onProg=null}}}
async function sayLines(lines,onLine,elFor){stopSpeech();const tok=SP.tok;setBusy(1);const E=i=>elFor&&elFor(i);
 const tts=async i=>{onLine&&onLine(i);const el=E(i);SP.onProg=el?(f=>kara(el,f)):null;await sayLine(lines[i],tok);SP.onProg=null;if(tok===SP.tok&&el)kara(el,1)};
 try{const idx=await nrecLoad();const seg=i=>VC.rec&&idx.m[nrecKey(lines[i])];let i=0;
  while(i<lines.length&&tok===SP.tok){const s=seg(i);if(!s){await tts(i);i++;continue}
   let j=i;while(j+1<lines.length){const p=seg(j),t=seg(j+1);if(t&&t[0]===s[0]&&t[1]>=p[2]&&t[1]-p[2]<1500&&p[2]-p[1]<8000&&t[2]-t[1]<8000)j++;else break}
   const segs=[];for(let q=i;q<=j;q++){const m=seg(q);segs.push([m[1]/1000,m[2]/1000])}
   const base=i;const n=await playRange(NREC.base+idx.f[s[0]],segs,tok,{onSeg:k=>{if(k>0){const pe=E(base+k-1);if(pe)kara(pe,1)}onLine&&onLine(base+k)},onProg:(k,f)=>{const el=E(base+k);if(el)kara(el,f)}});
   if(tok!==SP.tok)break;for(let q=base;q<base+n;q++){const el=E(q);if(el)kara(el,1)}
   if(n>=segs.length)i=j+1;else{await tts(base+n);i=base+n+1}}}
 finally{if(tok===SP.tok){setBusy(-1);SP.onProg=null;onLine&&onLine(-1)}}}
const wait=(ms,tok)=>new Promise(r=>{const t0=Date.now();const iv=setInterval(()=>{if(tok!==SP.tok||Date.now()-t0>=ms){clearInterval(iv);r()}},50)});
async function loop3(text){stopSpeech();const tok=SP.tok;setBusy(1);for(let i=0;i<3&&tok===SP.tok;i++){await sayLine(text,tok);await wait(650,tok)}if(tok===SP.tok)setBusy(-1)}

/* progressive word highlight: every spoken word lights up and stays lit */
function wrapWords(text){return String(text).split(/(\s+)/).map(t=>/\S/.test(t)?`<span class="wd">${esc(t)}</span>`:t).join('')}
function kara(el,f){if(!el)return;let ws=el._ws;if(!ws){ws=[...el.querySelectorAll('.wd')];const L=ws.map(w=>w.textContent.length+(/[.,!?;:]$/.test(w.textContent)?3:0)+1);const tot=L.reduce((a,b)=>a+b,0)||1;let c=0;el._cut=L.map(l=>(c+=l)/tot);el._ws=ws}
 const cut=el._cut;let k=cut.findIndex(c=>c>f+1e-6);if(k<0)k=ws.length;for(let i=0;i<ws.length;i++){ws[i].classList.toggle('said',i<k);ws[i].classList.toggle('now',i===k&&f<1)}}
/* ---------- AI (through the site's own proxy; no key in the page) ---------- */
async function ai1(contents,temp=.5){const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),90000);let r;try{r=await fetch(AI_PROXY+'/chat',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({contents,generationConfig:{temperature:temp}})})}catch(e){throw new Error(pick('المعلّم الذكي لم يرد في الوقت. تأكد من الإنترنت وحاول مرة أخرى.','The AI did not answer in time. Try again.','AI শিক্ষক সময়মতো উত্তর দেয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।'))}finally{clearTimeout(tm)}
 let j=null;try{j=await r.json()}catch(e){}if(!r.ok||!j||j.error){const er=new Error(r.status===429?pick('المعلّم الذكي عليه ضغط الآن، حاول بعد دقيقة.','The AI is busy, try again in a minute.','AI শিক্ষক এখন ব্যস্ত, এক মিনিট পর চেষ্টা করুন।'):((j&&j.error)||'AI error'));er.busy=r.status===429;throw er}return String(j.text||'').trim()}
// when the free AI is busy for a moment, wait and ask again by itself (twice) before showing an error
async function ai(contents,temp=.5){for(let i=0;;i++){try{return await ai1(contents,temp)}catch(e){if(e.busy&&i<2){await new Promise(r=>setTimeout(r,12000*(i+1)));continue}throw e}}}
/* recording, recognition and word matching live in voice.js */

/* ---------- tiny markdown (escaped first) ---------- */
function md(src){const out=[];let list=null;const flush=()=>{if(list){out.push(list==='table'?'</table></div>':`</${list}>`);list=null}};
 const D=s=>{const a=(s.match(/[\u0600-\u06FF]/g)||[]).length,e=(s.match(/[A-Za-z]/g)||[]).length;return a>e?'rtl':'ltr'};
 const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/&quot;(.{1,200}?)&quot;/g,'<q>“$1”</q>').replace(/‖(.{1,200}?)‖/g,(m,v)=>`<span class="spoil" role="button" tabindex="0" title="${esc(pick('اضغط لترى الإجابة','Tap to see the answer','উত্তর দেখতে চাপুন'))}">${v}</span>`);
 for(const raw of String(src||'').split('\n')){const l=raw.trimEnd();
  if(/^##\s/.test(l)){flush();const x=l.replace(/^##\s*/,'');out.push(`<h2 dir="${D(x)}">${inl(x)}</h2>`)}
  else if(/^\s*[-•]\s/.test(l)){const x=l.replace(/^\s*[-•]\s/,'');if(list!=='ul'){flush();out.push(`<ul dir="${D(x)}">`);list='ul'}out.push(`<li dir="${D(x)}">${inl(x)}</li>`)}
  else if(/^\s*\d+[.)]\s/.test(l)){const x=l.replace(/^\s*\d+[.)]\s/,'');if(list!=='ol'){flush();out.push(`<ol dir="${D(x)}">`);list='ol'}out.push(`<li dir="${D(x)}">${inl(x)}</li>`)}
  else if(/^\s*\|.*\|\s*$/.test(l)){const cells=l.trim().slice(1,-1).split('|').map(c=>c.trim());
   if(cells.every(c=>/^:?-{3,}:?$/.test(c)))continue;
   if(list!=='table'){flush();out.push(`<div class="tw"><table class="t mdt" dir="${D(cells.join(' '))}">`);list='table';out.push(`<tr>${cells.map(c=>`<th>${inl(c)}</th>`).join('')}</tr>`)}
   else out.push(`<tr>${cells.map(c=>`<td dir="${D(c)}">${inl(c)}</td>`).join('')}</tr>`)}
  else if(!l.trim())flush();else{flush();out.push(`<p dir="${D(l)}">${inl(l)}</p>`)}}
 flush();return out.join('')}
const hasAr=s=>/[؀-ۿ]/.test(s);

/* ---------- word lookup: tap any English word ---------- */
const DCACHE=ls.get('rb_dict',{});
async function lookup(w){w=w.toLowerCase();const bn=XL(),ck=(bn?LANG+':':'')+w;if(DCACHE[ck])return DCACHE[ck];const e={w,en:'',ipa:'',ar:''};
 const tf=(u,ms=6000)=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal})};
 await Promise.all([tf('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w)).then(r=>r.ok?r.json():null).then(j=>{const x=j&&j[0];if(!x)return;e.ipa=x.phonetic||(x.phonetics||[]).map(p=>p.text).find(Boolean)||'';const m=x.meanings&&x.meanings[0];if(m){e.pos=m.partOfSpeech;e.en=m.definitions[0]?.definition||''}}).catch(()=>{}),
  tf('https://api.mymemory.translated.net/get?q='+encodeURIComponent(w)+'&langpair=en|'+(bn?LANG:'ar')).then(r=>r.ok?r.json():null).then(j=>{const a=j?.responseData?.translatedText;if(a&&(bn?(LANG==='hi'?/[\u0900-\u097F]/:/[\u0980-\u09FF]/).test(a):hasAr(a)))e.ar=a}).catch(()=>{})]);
 if(e.en||e.ar){DCACHE[ck]=e;ls.set('rb_dict',DCACHE)}return e}
function wordAt(x,y){let node,off;if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);if(!r)return null;node=r.startContainer;off=r.startOffset}else if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(!p)return null;node=p.offsetNode;off=p.offset}
 if(!node||node.nodeType!==3)return null;const s=node.data;let a=off,b=off;while(a>0&&/[A-Za-z'’-]/.test(s[a-1]))a--;while(b<s.length&&/[A-Za-z'’-]/.test(s[b]))b++;const w=s.slice(a,b).replace(/^['’-]+|['’-]+$/g,'');return w.length>1?w:null}
document.addEventListener('click',async e=>{const pop=$('.pop');if(pop&&!pop.contains(e.target))pop.remove();
 const zone=e.target.closest('.tap');if(!zone||e.target.closest('button,a,input,textarea'))return;const w=wordAt(e.clientX,e.clientY);if(!w)return;
 const p=document.createElement('div');p.className='pop';p.innerHTML=`<div class="row"><b class="en" style="font-size:18px">${esc(w)}</b><button class="ib" data-say="${esc(w)}">🔊</button><span class="sp"></span><span class="mut sm">…</span></div>`;
 document.body.appendChild(p);const top=Math.min(e.clientY+14,innerHeight-190);p.style.top=top+'px';p.style.left=Math.max(8,Math.min(e.clientX-150,innerWidth-330))+'px';say(w);
 const d=await lookup(w);if(!p.isConnected)return;p.innerHTML=`<div class="row"><b class="en" style="font-size:18px">${esc(w)}</b><span class="mut sm en">${esc(d.ipa||'')}</span><button class="ib" data-say="${esc(w)}">🔊</button></div>
  ${d.ar?`<div style="font-size:18px;margin:6px 0">${esc(d.ar)}</div>`:''}${d.en?`<div class="sm mut en">${d.pos?`<i>${esc(d.pos)}</i> · `:''}${esc(d.en)}</div>`:''}${!d.ar&&!d.en?`<div class="mut sm">${pick('لم نجد المعنى الآن','No meaning found','এখন অর্থ পাওয়া যায়নি')}</div>`:''}
  ${S.user?`<button class="btn sm mt" data-addword="${esc(w)}" data-ar="${esc(d.ar||'')}">＋ ${t('addWord')}</button>`:''}`});

/* ---------- routing & shell ---------- */
const ICO={path:'<path d="M4 19c4 0 4-6 8-6s4-6 8-6"/><circle cx="4" cy="19" r="1.7"/><circle cx="20" cy="7" r="1.7"/>',library:'<path d="M4 5c3-1 6-1 8 1v13c-2-2-5-2-8-1zM20 5c-3-1-6-1-8 1v13c2-2 5-2 8-1z"/>',
 community:'<path d="M4 5h16v11H9l-5 4z"/>',events:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 admin:'<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>',home:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',auth:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l2 2"/>'};
const ico=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]||''}</svg>`;
const NAV=[['path'],['library'],['review'],['community'],['me']];
function go(h){if(location.hash==='#'+h)render();else location.hash=h}
addEventListener('hashchange',render);
function shell(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';bnFont();
 const r=S.route.split('/')[0]||(S.user?'path':'home');const nav=S.user?[...NAV,...(isStaff()?[['admin']]:[])]:[['home'],['library'],['auth']];
 const on=k=>r===k||(k==='path'&&r==='lesson')||(k==='library'&&['sounds','pairs','videos','video','read','listen','speak','write','lib','skills','words','tutor','placement','topics','topic','tsub','tvid','tlisten','treview','ttest','tspeak','ms','talk','listen20','pairs','events'].includes(r));
 $('#tabs').innerHTML=nav.map(([k])=>`<a href="#${k}" class="${on(k)?'on':''}">${t(k)}</a>`).join('');
 $('#bnav').innerHTML=nav.map(([k])=>`<a href="#${k}" class="${on(k)?'on':''}"><i>${ico(k)}</i>${t(k)}</a>`).join('');
 $('#topR').innerHTML=`<button class="tbtn ic" data-studio title="${pick('استوديو الصوت','Voice studio')}">🎙️</button><button class="tbtn ic" data-themetog title="${pick('الوضع الداكن','Dark mode')}">${document.documentElement.dataset.theme==='dark'?'☀️':'🌙'}</button><button class="tbtn ic" data-lang title="${t('lang')}" aria-label="Language">${LANG==='ar'?'ع':LANG==='bn'?'বাং':LANG==='hi'?'हि':'EN'} ▾</button>${S.user?'':`<a class="tbtn" href="#auth" style="text-decoration:none">${t('signin')}</a>`}`}
async function render(){stopSpeech();saveUserCache();const h=decodeURIComponent(location.hash.slice(1));S.route=h;const [r,...a]=h.split('/');const main=$('#main');
 if(!S.ready){main.innerHTML='<div class="empty">…</div>';return}
 if(r==='verify')return V.verify(a[0]);
 if(r==='cert')return V.cert(a[0]);
 if(S.recovery)return V.newpass();
 if(!S.user&&promoOn()&&!guestTry(r,a)&&!['auth','home','','privacy','placement','ch','call','join'].includes(r)){ls.set('rb_after_login',location.hash);if(r==='read'||r==='lesson'){toast(pick('عجبتك؟ اعمل حساب ببلاش وكمّل كل القصص والدروس 📖','Liked it? Sign up free to continue all stories and lessons 📖','ভালো লেগেছে? বিনামূল্যে সাইন আপ করে সব পড়া চালিয়ে যান 📖'));return go('auth/up')}toast(pick('سجّل دخولك مجانًا وكل المنصة مفتوحة لك شهر كامل 🎁','Sign in for free and the whole platform is open to you for a month 🎁','বিনামূল্যে সাইন ইন করুন, পুরো প্ল্যাটফর্ম এক মাস আপনার জন্য খোলা 🎁'));return go('auth/up')}
 if(!S.user&&!['auth','lesson','placement','home','','library','read','listen','speak','write','lib','tutor','skills','libquiz','privacy','unitquiz','pairs','videos','video','ms','listen20','topics','topic','tsub','tvid','wrapped','sounds','call','ch','join'].includes(r)){return go('home')}
 if(S.user&&S.me&&!S.me.goal&&!ls.get('rb_onb_skip_'+S.user.id)&&!S.backOnce&&r!=='onboard'&&r!=='lesson'&&r!=='placement')return go('onboard');
 shell();scrollTo(0,0);
 try{const fn=V[r||(S.user?'path':'home')]||(S.user?V.path:V.home);await fn(...a);if(!S.user&&((r==='read'&&a[0])||r==='lesson'))main.insertAdjacentHTML('beforeend',guestCta())}catch(e){console.error(e);main.innerHTML=`<div class="card err">${esc(errMsg(e))}</div>`}}
/* a guest can try one story (the first one opened) and the first lesson, then is asked to sign up */
function guestTry(r,a){if(r==='library'||(r==='read'&&!a[0]))return true;if(r==='lesson')return a[0]==='A1.1.1';
 if(r==='read'&&a[0]){const k=ls.get('rb_guest_story');if(!k){ls.set('rb_guest_story',a[0]);return true}return k===a[0]}return false}
function guestCta(){return `<div class="card mt" style="max-width:780px;margin:16px auto;text-align:center;border:2px solid var(--acc,#e2743c)"><h3>${pick('عجبك؟ 😍','Did you like it? 😍','ভালো লেগেছে? 😍')}</h3><p>${pick('اعمل حساب ببلاش في دقيقة، وكمّل 51 قصة و175 درس، وتقدمك يتحفظ.','Create a free account in a minute to continue 51 stories and 175 lessons, and save your progress.','এক মিনিটে বিনামূল্যে অ্যাকাউন্ট খুলুন, সব গল্প ও পাঠ চালিয়ে যান।')}</p><a class="btn big pri" href="#auth/up">${t('startFree')}</a></div>`}
const set=html=>{$('#main').innerHTML=html};

/* ---------- views ---------- */
const V={};
V.home=()=>{if(S.user)return go('path');const n=PATH.filter(l=>isReady(l.code)).length;
 set(`${promoBanner()}<div class="hero pic"><div class="hbg" role="img" aria-label="${esc(pick('شاب وبنت بيتكلموا إنجليزي في كافيه','Two friends speaking English at a café','দুই বন্ধু ক্যাফেতে ইংরেজি বলছে'))}"></div><div class="htxt"><h1>${t('heroT')}</h1><p>${t('heroP')}</p><div class="row mt"><a class="btn big pri" href="#auth/up">${t('startFree')}</a>${S.user?'':`<a class="btn big ghost" href="#read/o-lion-mouse">📖 ${pick('جرّب قصة من غير حساب','Try a story, no account','অ্যাকাউন্ট ছাড়া একটি গল্প')}</a>`}<a class="btn big ghost" href="#placement">${t('placement')}</a><a class="btn big ghost" href="#library">📚 ${t('library')}</a></div></div></div>
 <div class="grid g3 mt">${[['🧭',pick('مسار واضح من A1 إلى C2','A clear path from A1 to C2'),pick('175 درسًا مرتبة في 35 وحدة، تعرف دائمًا ما هو درسك التالي.','175 lessons in 35 units; you always know your next lesson.')],
  ['🔊',pick('أصوات طبيعية','Natural voices'),pick('استمع لكل حوار بصوت طبيعي، واضغط على أي كلمة لتعرف معناها.','Hear every dialogue in a natural voice and tap any word for its meaning.')],
  ['🤖',pick('تصحيح ذكي','Smart feedback'),pick('اكتب أو سجّل صوتك، والمعلّم الذكي يصحح لك ويشرح بالعربي.','Write or record yourself; the AI tutor corrects you and explains.')],
  ['🏨',pick('إنجليزية الفنادق والآيلتس','Hotel English & IELTS'),pick('مسارات خاصة للعمل والسفر والامتحان.','Special tracks for work, travel and exams.')],
  ['💬',pick('مجتمع وفعاليات','Community & events'),pick('شارك وتعلّم مع غيرك، واحضر المحاضرات المباشرة.','Learn with others and join live sessions.')],
  ['🏆',pick('نقاط وشهادات','Points & certificates'),pick('نقاط على كل خطوة، وشهادة موثّقة لكل مستوى.','Points for every step and a verifiable certificate per level.')]].map(([i,h,p])=>`<div class="card"><div style="font-size:28px">${i}</div><h3>${h}</h3><p class="mut sm" style="margin:0">${p}</p></div>`).join('')}</div>
 <div class="card mt"><h2>${pick('جرّب درسًا الآن','Try a lesson now')}</h2><div class="nodes">${PATH.filter(l=>isReady(l.code)).slice(0,4).map(nodeHtml).join('')}</div><p class="mut sm">${pick(`${n} درسًا جاهزًا الآن، والباقي يُضاف تباعًا.`,`${n} lessons ready now, more added regularly.`,`এখন ${n}টি পাঠ প্রস্তুত, নিয়মিত আরও যোগ হচ্ছে।`)}</p></div>`)};

V.auth=(mode)=>{if(S.user)return go('path');mode=mode||'in';const up=mode==='up',fg=mode==='forgot';
 set(`<div class="card" style="max-width:440px;margin:20px auto"><h2>${fg?t('forgot'):up?t('signup'):t('signin')}</h2><form id="af" class="col">
 ${up?`<label class="f">${t('name')}<input class="inp" name="name" required maxlength="60" autocomplete="name"></label>`:''}
 <label class="f">${t('email')}<input class="inp en" name="email" type="email" required autocomplete="email"></label>
 ${fg?'':`<label class="f">${t('password')}<input class="inp en" name="password" type="password" required minlength="6" autocomplete="${up?'new-password':'current-password'}"></label>`}
 <div id="am" class="sm"></div><button class="btn pri">${fg?pick('أرسل الرابط','Send link','লিংক পাঠান'):up?t('signup'):t('signin')}</button></form>
 <div class="row mt sm">${up?`<a href="#auth/in">${t('haveAcc')}</a>`:`<span class="mut">${t('noAcc')}</span><a href="#auth/up">${t('signup')}</a>`}<span class="sp"></span>${fg?`<a href="#auth/in">${t('signin')}</a>`:`<a href="#auth/forgot">${t('forgot')}</a>`}</div></div>`);
 $('#af').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),b=e.target.querySelector('button'),m=$('#am');b.disabled=true;m.className='sm';m.textContent='…';
  try{const email=String(f.get('email')).trim();
   if(fg){await API.resetPassword(email);m.className='sm okc';m.textContent=t('resetSent')}
   else if(up){const r=await API.signUp(email,String(f.get('password')),String(f.get('name')).trim());if(r.needConfirm){m.className='sm okc';m.textContent=t('checkEmail')}}
   else await API.signIn(email,String(f.get('password')))}catch(err){m.className='err';m.textContent=errMsg(err)}b.disabled=false}};

V.newpass=()=>{shell();set(`<div class="card" style="max-width:440px;margin:20px auto"><h2>${t('newPass')}</h2><form id="np" class="col"><input class="inp en" type="password" name="p" minlength="6" required autocomplete="new-password"><div id="nm"></div><button class="btn pri">${t('save')}</button></form></div>`);
 $('#np').onsubmit=async e=>{e.preventDefault();try{await API.setPassword(new FormData(e.target).get('p'));S.recovery=false;toast(t('saved'));go('path')}catch(err){$('#nm').className='err';$('#nm').textContent=errMsg(err)}}};

/* onboarding: welcome → placement (optional) → goal → daily time → first lesson */
V.onboard=(step)=>{const st=+step||0;const me=S.me||{};const goals=[['work',pick('العمل والفنادق','Work & hotels'),'🏨'],['travel',pick('السفر والحياة اليومية','Travel & daily life'),'✈️'],['ielts',pick('الآيلتس','IELTS'),'🎓'],['general',pick('تحسين عام وطلاقة','General fluency'),'🗣️']];
 const dots=`<div class="steps">${[0,1,2,3].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>`;
 if(st===0)return set(`<div class="card" style="max-width:620px;margin:10px auto">${dots}<h1>${t('welcome')} ${esc(me.name||'')} 👋</h1><p class="mut">${pick('سنجهّز لك مسارك في أقل من دقيقتين: نحدد مستواك، هدفك، ووقتك اليومي، ثم نبدأ أول درس.','We will set up your path in under two minutes: your level, your goal and your daily time, then your first lesson.')}</p>
  <div class="col mt"><a class="btn pri big" href="#placement/onb">${pick('حدّد مستواي (5 دقائق)','Find my level (5 min)')}</a><button class="btn" data-onblv>${pick('أعرف مستواي، سأختاره','I know my level')}</button></div>
  <div id="lvpick" class="row mt" hidden>${LEVELS.map(l=>`<button class="btn" data-setlv="${l}"><span class="pill lv lv-${l}">${l}</span></button>`).join('')}</div></div>`);
 if(st===1)return set(`<div class="card" style="max-width:620px;margin:10px auto">${dots}<h2>${pick('ما هدفك الأساسي؟','What is your main goal?')}</h2><div class="grid g2">${goals.map(([k,l,i])=>`<button class="node" data-goal="${k}"><span class="dot">${i}</span><span class="t">${l}</span></button>`).join('')}</div></div>`);
 if(st===2)return set(`<div class="card" style="max-width:620px;margin:10px auto">${dots}<h2>${pick('كم دقيقة تستطيع يوميًا؟','How many minutes a day?')}</h2><div class="grid g3">${[[10,pick('خفيف','Light')],[20,pick('منتظم','Regular')],[30,pick('جاد','Serious')],[45,pick('مكثّف','Intensive')]].map(([m,l])=>`<button class="node" data-mins="${m}"><span class="dot">${m}</span><span class="t">${l}<br><span class="g">${m} ${pick('دقيقة','min')}</span></span></button>`).join('')}</div></div>`);
 const n=nextLesson();
 set(`<div class="card" style="max-width:620px;margin:10px auto">${dots}<h1>🎉 ${pick('جاهز!','All set!')}</h1><p>${pick('مستواك','Your level')}: <span class="pill lv lv-${esc(me.level)}">${esc(me.level)}</span></p>
  <h2 class="mt">${pick('تحب تبدأ إزاي؟','How would you like to start?','কীভাবে শুরু করবেন?')}</h2><div class="grid g2 mt onbpick">
  <a class="card onbc pri" href="${n?'#lesson/'+n.code:'#path'}" data-firstday><span class="onbi">🏠</span><b>${pick('ابدأ مساري','Start my path','আমার পথ শুরু')}</b><span class="sm mut">${n?esc(fixT(n.en)):''}${n?' · ':''}${pick('درس واحد كل يوم، خطوة بخطوة','One lesson a day, step by step','প্রতিদিন একটি পাঠ')}</span></a>
  <a class="card onbc" href="#library" data-firstday><span class="onbi">📚</span><b>${pick('اتفرّج في المكتبة الحرة','Explore the free library','ফ্রি লাইব্রেরি দেখুন')}</b><span class="sm mut">${pick('بودكاست، فيديوهات، مواضيع الحياة، محادثة','Podcasts, videos, life topics, conversation','পডকাস্ট, ভিডিও, বিষয়, কথা')}</span></a></div></div>`)};

V.placement=(from)=>{const A=S.pans||(S.pans={});const done=Object.keys(A).length;
 if(S.pres){const r=S.pres;return set(`<div class="card" style="max-width:640px;margin:0 auto"><h2>${pick('نتيجتك','Your result')}</h2><div class="row"><span class="flash">${r.score}/${PLACE.length}</span><div>${pick('مستواك المقترح','Suggested level')}: <span class="pill lv lv-${r.level}" style="font-size:16px">${r.level}</span></div></div>
  ${LEVELS.map(l=>`<div class="row sm"><span class="pill lv lv-${l}" style="width:42px;text-align:center">${l}</span><div class="prog sp"><i style="width:${r.by[l]/5*100}%"></i></div><b>${r.by[l]}/5</b></div>`).join('')}
  <div class="row mt">${S.user?`<button class="btn pri" data-pdone="${from||''}">${pick('اعتمد هذا المستوى','Use this level')}</button>`:`<a class="btn pri" href="#auth/up">${pick('أنشئ حسابًا واحفظ مستواك','Create an account to save it')}</a>`}<button class="btn" data-pretry>${pick('أعد الاختبار','Retake')}</button></div></div>`)}
 set(`<div class="card mb" style="max-width:760px;margin:0 auto 14px"><h2>${t('placement')}</h2><p class="mut sm">${pick('30 سؤالًا قصيرًا من A1 إلى C2. لا تخمّن: إذا لم تعرف اختر ما تراه أقرب.','30 short questions from A1 to C2.')}</p><div class="prog"><i style="width:${done/PLACE.length*100}%"></i></div></div>
 <div style="max-width:760px;margin:0 auto">${PLACE.map((q,i)=>`<div class="ex"><div class="q en">${i+1}. ${esc(q[1])}</div>${q[2].map((o,j)=>`<button class="op en ${A[i]===j?'good':''}" style="${A[i]===j?'background:#e0e7ff;border-color:#6366f1':''}" data-pq="${i}" data-pj="${j}">${esc(o)}</button>`).join('')}</div>`).join('')}
 <button class="btn pri big" data-psubmit="${from||''}" ${done<PLACE.length?'disabled':''}>${pick('النتيجة','See result')} (${done}/${PLACE.length})</button></div>`)};
function gradePlace(){const by={};LEVELS.forEach(l=>by[l]=0);let score=0;PLACE.forEach((q,i)=>{if(S.pans[i]===q[3]){by[q[0]]++;score++}});
 let level='A1';for(const l of LEVELS){if(by[l]>=3)level=l;else break}
 const idx=LEVELS.indexOf(level);if(by[level]>=5&&idx<5)level=LEVELS[idx+1];S.pres={score,by,level}}

/* my path */
function nodeHtml(l){const ready=isReady(l.code),done=S.done.has(l.code),n=S._next===l.code;
 return `<a class="node ${done?'done':''} ${ready?'':'soon'} ${n?'cur':''}" href="#lesson/${l.code}" style="text-decoration:none;color:inherit"><span class="dot">${done?'✓':ready?l.ord||'▶':'…'}</span><span><span class="t ${hasAr(l.en||l.title)?'':'en'}" style="display:block">${esc(fixT(l.en||l.title))}</span><span class="g">${esc(goalOf(l))}${ready?'':' · '+t('soon')}</span></span></a>`}
/* ---------- free month: everything open to every signed-in learner until PROMO_UNTIL ---------- */
let PROMO_UNTIL='2027-01-10T23:59:59+04:00';
const promoOn=()=>Date.now()<new Date(PROMO_UNTIL).getTime();
const promoDate=()=>new Date(PROMO_UNTIL).toLocaleDateString(LOC(),{day:'numeric',month:'long',year:'numeric'});
function promoBanner(){if(!promoOn())return '';return `<div class="promo mb"><b>🎁 ${pick('المنصة كلها مجانًا لمدة شهر!','The whole platform is free for a month!','পুরো প্ল্যাটফর্ম এক মাস বিনামূল্যে!')}</b><span>${pick('كل الدروس والفيديوهات والمدرس الذكي وتدريب النطق، لحد','All lessons, videos, the AI tutor and speaking practice, until','সব পাঠ, ভিডিও, AI শিক্ষক আর উচ্চারণ অনুশীলন, পর্যন্ত')} ${promoDate()}. ${pick('الشرط الوحيد: سجّل دخولك.','The only condition: sign in.','একমাত্র শর্ত: সাইন ইন করুন।')}</span>${S.user?'':`<a class="btn" href="#auth/up">${pick('سجّل مجانًا','Sign up free','বিনামূল্যে সাইন আপ')}</a>`}</div>`}
V.path=()=>{const me=S.me,n=nextLesson();S._next=n&&n.code;const tr=S.track;const doneN=doneCount();
 const head=`<div class="grid g2 mb"><div class="card next">${n?`<div class="mut sm">${t('next')} · <span class="en">${n.code}</span></div><h2 class="en" style="margin:4px 0">${esc(fixT(n.en))}</h2><div>${esc(goalOf(n))}</div><a class="btn big mt" href="#lesson/${n.code}">${doneCount()?t('cont'):t('start')} ${LANG==='ar'?'←':'→'}</a>`:`<h2>${pick('أكملت كل الدروس الجاهزة 🎉','You finished all ready lessons 🎉')}</h2>`}</div>
  <div class="card"><div class="row"><div class="stat"><b>🔥 ${me?.streak||0}</b><span>${t('streak')}</span></div><span class="sp"></span><div class="stat"><b>⭐ ${me?.points||0}</b><span>${t('points')}</span></div><span class="sp"></span><div class="stat"><b>${doneN}</b><span>${t('lessonsDone')}</span></div></div>
  <div class="mt sm mut">${t('level')}: <span class="pill lv lv-${esc(startLevel())}">${esc(startLevel())}</span> · ${pick('هدفك اليومي','Daily goal')}: ${me?.daily_minutes||20} ${pick('دقيقة','min')}</div></div></div>
  ${promoBanner()}${dailyCard()}${pathExtras()}<div class="seg mb">${['core','hotel','ielts'].map(k=>`<button class="${tr===k?'on':''}" data-track="${k}">${t(k)}</button>`).join('')}</div>`;
 if(tr!=='core'){const list=trackList(tr);return set(head+`<div class="nodes">${list.map((l,i)=>nodeHtml({...l,en:l.title,ord:i+1})).join('')}</div>`)}
 const curLv=startLevel();let html='';
 for(const lv of LEVELS){const ls_=PATH.filter(l=>l.level===lv),rd=ls_.filter(l=>isReady(l.code)).length,dn=ls_.filter(l=>S.done.has(l.code)).length;
  const units=[...new Set(ls_.map(l=>l.unit))];const open=lv===curLv||(n&&n.level===lv);
  html+=`<details class="card mb" ${open?'open':''}><summary class="lvhead" style="cursor:pointer;margin:0"><span class="pill lv lv-${lv}" style="font-size:15px">${lv}</span><b>${pick('المستوى','Level')} ${lv}</b><span class="sp"></span><span class="mut sm">${dn}/${ls_.length} · ${rd} ${pick('جاهز','ready')}</span></summary>
  <div class="prog mb mt"><i style="width:${dn/ls_.length*100}%"></i></div>
  ${units.map(u=>`<div class="unit"><h3><span class="mut sm">${t('unit')} ${u}</span> ${esc(unitT(lv+'.'+u))}</h3><div class="nodes">${ls_.filter(l=>l.unit===u).map(nodeHtml).join('')}</div>${uqBtn(lv+'.'+u)}</div>`).join('')}</details>`}
 set(head+html)};

document.addEventListener('click',e=>{const sp=e.target.closest('.spoil');if(sp)sp.classList.add('show')});
document.addEventListener('keydown',e=>{const sp=e.target.closest&&e.target.closest('.spoil');if(sp&&(e.key==='Enter'||e.key===' ')){e.preventDefault();sp.classList.add('show')}});
/* lesson player */
V.lesson=(code)=>{const L=contentFor(code);const meta=BYCODE.get(code);
 if(!L){return set(`<div class="card" style="max-width:640px;margin:0 auto"><a href="#path" class="sm">← ${t('back')}</a><h2 class="en mt">${esc(meta?meta.en:code)}</h2><p>${esc(meta?goalOf(meta):'')}</p><div class="empty">🛠️ ${t('soon')} — ${pick('هذا الدرس قيد الإعداد وسيضاف قريبًا.','This lesson is being prepared.')}</div></div>`)}
 const steps=[['learn',1]];if(L.vocab&&L.vocab.length)steps.push(['vocab',1]);if((L.dlg&&L.dlg.length)||(L.lis&&L.lis.lines))steps.push(['listen',1]);steps.push(['exercises',1]);if(L.task)steps.push(['task',1]);
 const P=S.player&&S.player.code===code?S.player:(S.player={code,i:0,ans:{},ok:{}});const k=steps[Math.min(P.i,steps.length-1)][0];
 const lines=L.dlg?L.dlg.map(([w,s])=>[w,s]):(L.lis?L.lis.lines:[]);const exs=lessonExs(L,code);
 let body='';
 if(k==='learn')body=`<div class="md tap">${md(L.body)}</div>${(L.ph||[]).length?`<h3 class="mt">🗣️ ${pick('اسمع وكرّر','Listen and repeat')}</h3><div class="row mb"><button class="btn sm" data-shadow="phl">🗣️ ${pick('وضع الظل','Shadowing')}</button></div><div id="phl">${lineList([...new Set(L.ph)].slice(0,8).map(p=>['',p]))}</div>`:''}`;
 if(k==='vocab')body=L.vocab.map(([w,a])=>`<div class="voc"><button class="ib" data-say="${esc(w)}">🔊</button><span class="w en">${esc(w)}</span><span class="sp mut">${esc(a)}</span>${S.user?`<button class="btn sm ghost" data-addword="${esc(w)}" data-ar="${esc(a)}">＋</button>`:''}</div>`).join('');
 if(k==='listen')body=`<div class="row mb"><button class="btn pri" data-playlines="lines">▶ ${t('playAll')}</button><button class="btn" data-shadow="lines">🗣️ ${pick('وضع الظل','Shadowing')}</button><label class="sm mut row"><input type="checkbox" id="hideTx" ${P.hide?'checked':''}> ${pick('أخفِ النص','Hide text')}</label></div>
  <div id="lines">${lineList(lines,P.hide)}</div>`;
 if(k==='exercises')body=exs.map((x,i)=>{const a=P.ans[i],ok=P.ok[i];
  if(x.t==='ord'){const sel=(P.ord&&P.ord[i])||[];const done=ok!=null;
   return `<div class="ex"><div class="q">${i+1}. 🧩 ${pick('رتّب الكلمات لتكوّن الجملة','Put the words in order','শব্দগুলো সাজিয়ে বাক্য বানান')}</div>
    <div class="ordline en">${sel.length?sel.map(q=>`<span class="chip on">${esc(x.w[q])}</span>`).join(''):'<span class="mut sm">…</span>'}</div>
    <div class="chips">${x.w.map((w,q)=>`<button class="chip en" data-ord="${i}" data-k="${q}" ${sel.includes(q)||done?'disabled':''}>${esc(w)}</button>`).join('')}${sel.length&&!done?`<button class="btn sm ghost" data-ordreset="${i}" aria-label="reset">↺</button>`:''}</div>
    ${done?`<div class="why"><b class="${ok?'okc':'err'}">${ok?t('correct'):t('wrong')}</b>${ok?'':` — <span class="en">${esc(x.text)}</span>`} <button class="ib sm2" data-say="${esc(x.text)}">🔊</button></div>`:''}</div>`}
  if(x.t==='dict'){const res=P.dict&&P.dict[i];
   return `<div class="ex"><div class="q">${i+1}. ✍️ ${pick('اسمع واكتب الجملة','Listen and write the sentence','শুনে বাক্যটি লিখুন')}</div><div class="row"><button class="btn sm" data-say="${esc(x.text)}">🔊 ${pick('اسمع','Listen','শুনুন')}</button><button class="btn sm" data-slowsay="${esc(x.text)}">🐢 ${pick('ببطء','Slow')}</button></div>
    <div class="row mt"><input class="inp en" style="flex:1;min-width:160px" data-dictin="${i}" value="${esc(a||'')}" ${ok!=null?'disabled':''} autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"><button class="btn" data-dict="${i}" ${ok!=null?'disabled':''}>${t('check')}</button></div>
    ${ok!=null?`<div class="why"><b class="${ok?'okc':'err'}">${ok?t('correct'):t('wrong')}</b> — <span class="en">${res?res.map(m=>`<span class="${m.ok?'pw-ok':'pw-bad'}">${esc(m.w)}</span>`).join(' '):esc(x.text)}</span></div>`:''}</div>`}
  if(x.t==='mc')return `<div class="ex"><div class="q ${hasAr(x.q)?'':'en'}">${i+1}. ${esc(x.q)}</div>${x.o.map((o,j)=>`<button class="op ${hasAr(o)?'':'en'} ${a===j?(ok?'good':'bad'):''} ${a!=null&&!ok&&j===x.c?'good':''}" data-mc="${i}" data-j="${j}" ${a!=null?'disabled':''}>${esc(o)}</button>`).join('')}${a!=null&&x.why?`<div class="why">${esc(x.why)}</div>`:''}</div>`;
  return `<div class="ex"><div class="q en">${i+1}. ${esc(x.q)}</div><div class="row"><input class="inp en" style="flex:1;min-width:160px" data-gapin="${i}" value="${esc(a||'')}" ${ok!=null?'disabled':''} autocapitalize="off" autocomplete="off"><button class="btn" data-gap="${i}" ${ok!=null?'disabled':''}>${t('check')}</button></div>${ok!=null?`<div class="why"><b class="${ok?'okc':'err'}">${ok?t('correct'):t('wrong')}</b>${ok?'':` — ${t('answer')}: <span class="en">${esc(x.a[0])}</span>`}${x.why?' · '+esc(x.why):''}</div>`:''}</div>`}).join('');
 if(k==='exercises'){const SI=sayItems(L);if(SI.length){const good=Object.values(P.say||{}).filter(r=>r.score>=60).length;
  body+=`<div class="sayit say-it-wrap"><div class="row"><h3 style="margin:0">🗣️ ${pick('قولها بصوتك','Say it aloud','জোরে বলুন')}</h3><span class="sp"></span><button class="btn sm" data-echo title="${esc(pick('أسمعك الجملة وبعدين أفتح الميكروفون لوحدي، للتلات جمل ورا بعض','I play each sentence, then open the mic by myself, for all three','প্রতিটি বাক্য শুনিয়ে নিজেই মাইক খুলব, তিনটি পরপর'))}">🔁 ${pick('اسمع وكرّر ورا بعض','Listen & repeat all','শুনুন ও পরপর বলুন')}</button></div><p class="mut sm">${pick('اسمع الجملة، اضغط 🎤 وقولها. هقف لوحدي لما تخلّص، وهقارن كلامك كلمة بكلمة.','Listen, tap 🎤 and say it. I stop by myself when you finish and compare your words one by one.','শুনুন, 🎤 চাপুন এবং বলুন। আপনি থামলে আমি নিজেই থামব আর প্রতিটি শব্দ মিলিয়ে দেখব।')}</p>
   ${SI.map((s,q)=>{const r=P.say&&P.say[q];return `<div class="say-it line"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><button class="ib" data-say="${esc(s)}" aria-label="listen">🔊</button><span class="en tap kt" style="flex:1">${wrapWords(s)}</span><button class="btn sm mic" data-sayit="${q}" aria-label="record">🎤</button></div><div class="pr">${r?r.html:''}</div></div>`}).join('')}
   <div class="xs mut mt">${pick('نطقت صح','Said well','ঠিকভাবে বলা হয়েছে')}: <b class="cnt">${good}/${SI.length}</b></div></div>`}}
 if(k==='task'){const tk=L.task;body=`<p><b>${esc(pick(tk.ar,tk.en))}</b></p><p class="en mut sm">${esc(tk.en)}</p>
  ${tk.type==='speak'?`<button class="btn acc" data-mic>🎙️ ${t('record')}</button><p class="mut xs">${pick('سجّل ثم سنحوّل كلامك إلى نص ونصحّحه لك.','Record, then we transcribe and correct you.')}</p>`:''}
  <textarea class="inp en mt" id="taskTx" placeholder="${tk.type==='speak'?'…':'Write here…'}">${esc(P.text||'')}</textarea><button class="btn pri mt" data-aifix>🤖 ${t('aiFix')}</button><div id="aiout" class="mt">${P.fb?`<div class="ai">${esc(P.fb)}</div>`:''}</div>`}
 const last=P.i>=steps.length-1;
 set(`<div style="max-width:760px;margin:0 auto"><div class="row"><a href="#path" class="sm">← ${t('path')}</a><span class="sp"></span>${meta?`<span class="pill lv lv-${meta.level}">${meta.level}</span><span class="en mut sm">${code}</span>`:`<span class="pill">${esc(L.level||'')}</span>`}</div>
 <h1 class="mt ${meta?'en':''}">${esc(meta?fixT(meta.en):pick(L.title,L.title_en))}</h1><div class="mut">${esc(meta?goalOf(meta):L.title_en)}</div>
 <div class="steps">${steps.map((s,i)=>`<i class="${i<=P.i?'on':''}"></i>`).join('')}</div>
 <div class="seg mb">${steps.map((s,i)=>`<button class="${i===P.i?'on':''}" data-step="${i}">${t(s[0])}</button>`).join('')}</div>
 <div class="card">${['learn','listen','vocab'].includes(k)?audioBar():''}${body}</div>
 <div class="row mt"><button class="btn" data-step="${P.i-1}" ${P.i?'':'disabled'}>${t('prev')}</button><span class="sp"></span>${last?`<button class="btn pri big" data-finish="${esc(code)}">✓ ${t('finish')}</button>`:`<button class="btn pri big" data-step="${P.i+1}">${t('nextStep')} ←</button>`}</div>
 ${meta&&meta.refs.length>1?`<div class="card mt"><h3>${pick('تدرّب أكثر على نفس الموضوع','More practice on this topic')}</h3>${meta.refs.slice(1).map(([c,i])=>`<a class="btn sm" href="#lesson/lib:${c}:${i}">${esc(pick(libLesson(c,i).title,libLesson(c,i).title_en))}</a>`).join(' ')}</div>`:''}</div>`)};
const normAns=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?,]/g,'').replace(/\s+/g,' ').trim();

/* practice hub */
V.practice=()=>go('library');
V.skills=async()=>{const words=await loadWords();const due=words.filter(w=>w.next_review<=today());
 set(`<div class="grid g2 mb"><a class="card" href="#words" style="text-decoration:none;color:inherit"><h2>📚 ${t('myWords')}</h2><div class="row"><div class="stat"><b>${words.length}</b><span>${pick('كلمة','words')}</span></div><span class="sp"></span><div class="stat"><b>${due.length}</b><span>${t('review')}</span></div></div></a>
 <a class="card" href="#tutor" style="text-decoration:none;color:inherit"><h2>🤖 ${t('tutor')}</h2><p class="mut sm" style="margin:0">${pick('دردش بالإنجليزية واطلب شرح أي قاعدة. يصحح أخطاءك بلطف.','Chat in English and ask about any rule.')}</p></a>
 <a class="card" href="#placement" style="text-decoration:none;color:inherit"><h2>🧪 ${t('placement')}</h2><p class="mut sm" style="margin:0">${pick('أعد قياس مستواك في أي وقت.','Re-check your level anytime.')}</p></a></div>
 <h2>${t('library')}</h2><div class="grid g3">${DATA.lib.filter(c=>c.id!=='c-overview').map(c=>`<a class="card" href="#lib/${c.id}" style="text-decoration:none;color:inherit"><h3>${esc(pick(c.title,c.title_en))}</h3><p class="mut sm" style="margin:0">${c.lessons.length} ${pick('درس','lessons')} · ${S.done?[...S.done.keys()].filter(k=>k.startsWith('lib:'+c.id+':')).length:0} ✓</p></a>`).join('')}</div>`)};
V.lib=(cid)=>{const c=LIB.get(cid);if(!c)return go('library');set(`<a href="#library" class="sm">← ${t('library')}</a><h1 class="mt">${esc(pick(c.title,c.title_en))}</h1><p class="mut">${esc(pick(c.desc,c.desc_en))}</p><div class="nodes">${c.lessons.map((l,i)=>nodeHtml({code:`lib:${cid}:${i}`,en:pick(l.title,l.title_en),goal:l.level,ord:i+1})).join('')}</div>`)};
const today=()=>new Date().toISOString().slice(0,10);const addDays=d=>new Date(Date.now()+d*864e5).toISOString().slice(0,10);
async function loadWords(){if(!S.user)return[];if(!S.words)S.words=await API.words();return S.words}
V.words=async()=>{const words=await loadWords();const due=words.filter(w=>w.next_review<=today());const c=S.card||0;const w=due[c];
 set(`<a href="#library" class="sm">← ${t('library')}</a><h1 class="mt">📚 ${t('myWords')}</h1>
 ${w?`<div class="card c mb"><div class="mut sm">${t('review')} ${c+1}/${due.length}</div><div class="flash en">${esc(w.word)} <button class="ib" data-say="${esc(w.word)}">🔊</button></div><div id="wback" ${S.flip?'':'hidden'} style="font-size:20px">${esc(w.data?.ar||'')}</div>
  ${S.flip?`<div class="row mt" style="justify-content:center"><button class="btn" data-wrev="0">${pick('لم أتذكرها','Forgot')}</button><button class="btn pri" data-wrev="1">${pick('تذكرتها ✓','Got it ✓')}</button></div>`:`<button class="btn pri mt" data-flip>${pick('اكشف المعنى','Show meaning')}</button>`}</div>`:`<div class="card mb c">${words.length?pick('لا مراجعة اليوم 👏','Nothing to review today 👏'):pick('أضف كلمات من الدروس بالضغط على ＋ أو على أي كلمة إنجليزية.','Add words from lessons with ＋ or by tapping any English word.')}</div>`}
 <div class="card"><form id="wf" class="row"><input class="inp en" name="w" placeholder="word" style="flex:1;min-width:120px" required><input class="inp" name="a" placeholder="${pick('المعنى','meaning')}" style="flex:1;min-width:120px"><button class="btn">＋</button></form>
 <div class="mt">${words.map(x=>`<div class="voc"><button class="ib" data-say="${esc(x.word)}">🔊</button><span class="w en">${esc(x.word)}</span><span class="sp mut">${esc(x.data?.ar||'')}</span><span class="xs mut">${esc(x.next_review)}</span><button class="btn sm ghost danger" data-delword="${esc(x.word)}">✕</button></div>`).join('')}</div></div>`);
 $('#wf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);return once('word',async()=>{await addWord(String(f.get('w')).trim(),String(f.get('a')).trim());V.words()})}};
async function addWord(w,ar){if(!S.user)return toast(t('loginNeeded'));if(!w)return;if(!ar){const d=await lookup(w);ar=d.ar||''}
 await API.saveWord(w.toLowerCase(),{ar},0,addDays(1));S.words=null;const p=await API.award('word',w.toLowerCase());if(p)bump(p);toast(t('added'))}
V.tutor=()=>{const H=S.chat||(S.chat=[]);
 set(`<a href="#library" class="sm">← ${t('library')}</a><h1 class="mt">🤖 ${t('tutor')}</h1><div class="card"><div id="chat" class="col">${H.length?H.map(m=>`<div class="${m.role==='user'?'ubub':'ai'} ${hasAr(m.text)?'':'en'}" style="">${esc(m.text)}</div>`).join(''):`<div class="mut">${pick('اكتب بالإنجليزية أو بالعربية. مثال: Can you explain the present perfect?','Write in English or Arabic.')}</div>`}</div>
 <form id="cf" class="row mt"><input class="inp" name="m" style="flex:1" required autocomplete="off"><button class="btn pri">➤</button><button type="button" class="btn" data-chatmic>🎙️</button></form></div>`);
 $('#cf').onsubmit=async e=>{e.preventDefault();const m=String(new FormData(e.target).get('m')).trim();if(!m)return;H.push({role:'user',text:m});V.tutor();const box=$('#chat');box.insertAdjacentHTML('beforeend','<div class="mut">…</div>');
  const sys=`You are Mr. Robinho, a friendly English teacher. The person writing to you is your student: a ${LLN()}-speaking learner at level ${startLevel()} (never call the student Mr. Robinho). Reply in simple English at the student's level${/^A/.test(startLevel())?', in short sentences':''}. If the student makes mistakes, first show the corrected sentence, then a very short explanation in ${LLN()}. Keep replies under ${/^A/.test(startLevel())?80:120} words. End with one short question to keep the conversation going.`;
  try{const r=await ai([{role:'user',parts:[{text:sys}]},{role:'model',parts:[{text:'OK.'}]},...H.slice(-12).map(x=>({role:x.role==='user'?'user':'model',parts:[{text:x.text}]}))],.7);H.push({role:'model',text:r})}catch(err){H.push({role:'model',text:errMsg(err)})}
  if(S.route==='tutor')V.tutor()}};

/* community */
V.community=async(tab)=>{tab=tab||'feed';const seg=`<div class="seg mb"><button class="${tab==='feed'?'on':''}" data-go="community">${t('community')}</button><button class="${tab==='top'?'on':''}" data-go="community/top">🏆 ${t('leader')}</button><button class="${tab==='members'?'on':''}" data-go="community/members">👥 ${pick('الأعضاء','Members')}</button><button class="${tab==='league'?'on':''}" data-go="community/league">🏆 ${pick('الدوري','League','লিগ')}</button></div>`;if(tab==='league')return V.league(seg);
 if(tab==='members')return V.membersTab(seg);
 if(tab==='top'){const lb=await API.leaderboard();return set(seg+`<div class="card"><table class="t"><tbody>${lb.length?lb.map((r,i)=>`<tr><td style="width:40px"><b>${['🥇','🥈','🥉'][i]||i+1}</b></td><td>${esc(r.name||'—')}</td><td><b>⭐ ${r.pts}</b></td></tr>`).join(''):`<tr><td class="empty">${pick('لا نقاط هذا الأسبوع بعد. ابدأ درسًا!','No points this week yet.')}</td></tr>`}</tbody></table></div>`)}
 const posts=await API.posts();const cms=await API.comments(posts.map(p=>p.id));const ids=[...new Set([...posts,...cms].map(x=>x.user_id))];const nm=new Map((await API.names(ids)).map(n=>[n.id,n]));
 const who=u=>{const n=nm.get(u);return `<a class="av" href="#member/${u}" style="text-decoration:none">${esc(n?.avatar||(n?.name||'?').trim()[0]||'?')}</a><b>${esc(n?.name||'—')}</b>${n&&n.role!=='student'?`<span class="pill">${n.role==='admin'?'Mr. Robinho':t('admin')}</span>`:''}`};
 const ago=d=>new Date(d).toLocaleString(LOC(),{dateStyle:'medium',timeStyle:'short'});
 set(seg+`<div class="card mb"><form id="pf" class="col"><textarea class="inp" name="b" maxlength="4000" placeholder="${t('writePost')}" required style="min-height:80px"></textarea><div class="row"><span class="sp"></span><button class="btn pri">${t('post')}</button></div></form></div>
 ${posts.length?posts.map(p=>`<div class="card post" data-pid="${p.id}"><div class="h">${who(p.user_id)}<span class="sp"></span>${p.pinned?'📌':''}<span class="xs mut">${ago(p.created_at)}</span></div><div class="b" dir="auto">${esc(p.body)}</div>
  <div class="row mt"><span class="likeslot"></span>${isStaff()?`<button class="btn sm ghost" data-pin="${p.id}" data-v="${p.pinned?0:1}">${p.pinned?t('unpin'):t('pin')}</button>`:''}${p.user_id===S.user.id||isStaff()?`<button class="btn sm ghost danger" data-delpost="${p.id}">${t('del')}</button>`:''}</div>
  ${cms.filter(c=>c.post_id===p.id).map(c=>`<div class="cm"><div class="row sm">${who(c.user_id)}<span class="sp"></span>${c.user_id===S.user.id||isStaff()?`<button class="btn sm ghost danger" data-delcm="${c.id}">✕</button>`:''}</div><div dir="auto">${esc(c.body)}</div></div>`).join('')}
  <form class="row mt" data-cmf="${p.id}"><input class="inp" name="c" maxlength="2000" placeholder="${t('comment')}…" required style="flex:1"><button class="btn sm">${t('comment')}</button></form></div>`).join(''):`<div class="card empty">${pick('كن أول من يكتب في المجتمع 👋','Be the first to post 👋')}</div>`}`);
 $('#pf').onsubmit=e=>{e.preventDefault();const b=String(new FormData(e.target).get('b')).trim();if(!b)return;return once('post',async()=>{await API.addPost(b);const p=await API.award('post',new Date().toISOString().slice(0,13));if(p)bump(p);V.community()})};
 $$('[data-cmf]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const c=String(new FormData(f).get('c')).trim();if(!c)return;return once('cm'+f.dataset.cmf,async()=>{const r=await API.addComment(f.dataset.cmf,c);const p=await API.award('comment',r?.id||'');if(p)bump(p);V.community()})})};

/* events */
V.events=async()=>{const evs=await API.events();const mine=new Set((await API.myRsvps()).map(r=>r.event_id));
 const fmt=d=>new Date(d).toLocaleString(LOC(),{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
 set(`<h1>📅 ${t('events')}</h1>${isStaff()?`<details class="card mb"><summary><b>＋ ${pick('فعالية جديدة','New event')}</b></summary><form id="ef" class="col mt"><input class="inp" name="title" required placeholder="${pick('العنوان','Title')}"><textarea class="inp" name="description" placeholder="${pick('الوصف','Description')}"></textarea><div class="row"><input class="inp" type="datetime-local" name="at" required style="flex:1"><input class="inp" type="number" name="minutes" value="60" min="15" max="300" style="width:110px"></div><input class="inp en" name="link" type="url" placeholder="https://meet.google.com/..."><button class="btn pri">${t('save')}</button></form></details>`:''}
 ${evs.length?evs.map(e=>`<div class="card mb"><div class="row"><h3 style="margin:0">${esc(e.title)}</h3><span class="sp"></span><span class="pill">${e.minutes} ${pick('دقيقة','min')}</span></div><div class="mut sm">🕒 ${fmt(e.starts_at)}</div>${e.description?`<p style="white-space:pre-wrap">${esc(e.description)}</p>`:''}
  <div class="row mt"><button class="btn ${mine.has(e.id)?'acc':'pri'}" data-rsvp="${e.id}" data-v="${mine.has(e.id)?0:1}">${mine.has(e.id)?t('going'):t('rsvp')}</button>${e.link&&/^https:\/\//.test(e.link)?`<a class="btn" href="${esc(e.link)}" target="_blank" rel="noopener">🔗 ${t('join')}</a>`:''}<span class="sp"></span>${isStaff()?`<button class="btn sm ghost danger" data-delev="${e.id}">${t('del')}</button>`:''}</div></div>`).join(''):`<div class="card empty">${t('noEvents')}</div>`}`);
 const f=$('#ef');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);return once('event',async()=>{await API.addEvent({title:d.get('title'),description:d.get('description')||null,starts_at:new Date(d.get('at')).toISOString(),minutes:+d.get('minutes')||60,link:d.get('link')||null});toast(t('saved'));V.events()})}};

/* account */
V.me=async()=>{const me=S.me;const certs=await API.myCerts().catch(()=>[]);
 set(`<div class="grid g2"><div class="card"><h2>👤 ${t('me')}</h2><form id="mf" class="col"><label class="f">${t('name')}<input class="inp" name="name" value="${esc(me.name)}" maxlength="60" required></label>
 <label class="f">${t('level')}<select class="inp" name="level">${LEVELS.map(l=>`<option ${me.level===l?'selected':''}>${l}</option>`).join('')}</select></label>
 <label class="f">${t('goal')}<select class="inp" name="goal">${[['work',pick('العمل والفنادق','Work & hotels')],['travel',pick('السفر','Travel')],['ielts','IELTS'],['general',pick('عام','General')]].map(([k,l])=>`<option value="${k}" ${me.goal===k?'selected':''}>${l}</option>`).join('')}</select></label>
 <label class="f">${pick('الدقائق اليومية','Daily minutes')}<input class="inp" type="number" name="daily_minutes" min="5" max="120" value="${me.daily_minutes||20}"></label><button class="btn pri">${t('save')}</button></form></div>
 <div class="col"><div class="card"><div class="row"><div class="stat"><b>⭐ ${me.points}</b><span>${t('points')}</span></div><span class="sp"></span><div class="stat"><b>🔥 ${me.streak}</b><span>${t('streak')}</span></div><span class="sp"></span><div class="stat"><b>${doneCount()}</b><span>${t('lessonsDone')}</span></div></div>
  <p class="sm mut">${t('plan')}: <b>${me.plan==='pro'?t('pro'):promoOn()?t('pro')+' 🎁 '+pick('مجانًا لحد','free until','বিনামূল্যে')+' '+promoDate():t('free')}</b>${me.role!=='student'?` · <span class="pill">${esc(me.role)}</span>`:''} · <span class="en">${esc(S.user.email||'')}</span></p></div>
 <div class="card"><h3>🏅 ${t('certs')}</h3>${certs.length?certs.map(c=>`<a class="btn sm" href="#cert/${c.id}">${esc(certName(c.level))} ✓</a>`).join(' '):`<p class="mut sm">${pick('تحصل على شهادة عند اجتياز اختبار المستوى.','You get a certificate when you pass a level test.')}</p>`}</div>
 <div class="card"><h3>🔊 ${pick('الصوت والمظهر','Voice & look')}</h3><div class="row"><button class="btn" data-studio>🎙️ ${pick('استوديو الصوت','Voice studio')}</button><button class="btn" data-themetog>🌓 ${pick('داكن / فاتح','Dark / light')}</button></div></div>
 <button class="btn danger" data-signout>${t('signout')}</button></div></div>`);
 $('#mf').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));d.daily_minutes=+d.daily_minutes;return once('profile',async()=>{S.me=await API.updateProfile(d);toast(t('saved'))})};
 };

/* certificates */
V.cert=async(id)=>{shell();const c=await API.verifyCert(id);if(!c)return set(`<div class="card empty">${pick('لم نجد هذه الشهادة.','Certificate not found.')}</div>`);
 set(`<div class="cert"><div class="en" style="letter-spacing:.2em;font-size:12px">LEARN ENGLISH WITH Mr. ROBINHO</div><h1 class="en">Certificate of Achievement</h1><div class="en mut">This certifies that</div><div class="nm">${esc(c.name)}</div>
 <div class="en">${certWhat(c.level)}</div><div class="en mut mt">${new Date(c.issued_at).toLocaleDateString('en-GB',{dateStyle:'long'})}</div>
 <div class="en mt" style="font-family:Georgia,serif;font-size:20px;font-style:italic">Moataz Fathy El-Kady</div><div class="xs mut en">Certificate ID: ${esc(id)}<br>Verify: ${esc(location.origin+location.pathname)}#verify/${esc(id)}</div></div>
 <div class="row mt noprint" style="justify-content:center"><button class="btn pri" onclick="print()">🖨️ PDF</button>${typeof certShareBtns==='function'?certShareBtns(id,c):''}</div>`);if(typeof certQR==='function')certQR(id)};
V.verify=async(id)=>{shell();if(!id){return set(`<div class="card" style="max-width:480px;margin:0 auto"><h2>${t('verify')}</h2><form id="vf" class="row"><input class="inp en" name="id" required style="flex:1"><button class="btn pri">✓</button></form></div>`),$('#vf').onsubmit=e=>{e.preventDefault();go('verify/'+new FormData(e.target).get('id').trim())}}
 const c=await API.verifyCert(id).catch(()=>null);set(`<div class="card c" style="max-width:520px;margin:0 auto">${c?`<div style="font-size:44px">✅</div><h2>${pick('شهادة صحيحة','Valid certificate')}</h2><p><b>${esc(c.name)}</b> · ${esc(certName(c.level))} · ${new Date(c.issued_at).toLocaleDateString()}</p><a class="btn" href="#cert/${esc(id)}">${pick('عرض الشهادة','View')}</a>`:`<div style="font-size:44px">❌</div><h2>${pick('لم نجد شهادة بهذا الرقم','No certificate with this ID')}</h2>`}</div>`)};

/* admin */
V.admin=async(tab)=>{if(!isStaff())return go('path');tab=tab||'home';
 const seg=`<h1>🛠️ ${pick('لوحة الإدارة','Admin dashboard')}</h1><div class="seg mb">${[['home',pick('نظرة عامة','Overview')],['students',pick('الطلاب','Students')],['lessons',pick('الدروس','Lessons')],['events',t('events')]].map(([k,l])=>`<button class="${tab===k?'on':''}" data-go="admin/${k}">${l}</button>`).join('')}</div>`;
 if(tab==='home'){const o=await API.adminOverview();return set(seg+`<div class="grid g3">${[['👥',o.students,pick('طالب مسجّل','students')],['🟢',o.active_today,pick('نشط اليوم','active today')],['📈',o.active_week,pick('نشط هذا الأسبوع','active this week')],['💎',o.pro,pick('مشترك مميز','pro members')],['✅',o.lessons_done,pick('درس مكتمل','lessons completed')],['📚',PATH.filter(l=>isReady(l.code)).length+'/'+PATH.length,pick('دروس جاهزة في المسار','path lessons ready')]].map(([i,n,l])=>`<div class="card stat"><b>${i} ${n}</b><span>${l}</span></div>`).join('')}</div>
  <div class="card mt"><h3>${pick('الطلاب حسب المستوى','Students by level')}</h3>${LEVELS.map(l=>{const n=(o.by_level||{})[l]||0;return `<div class="row sm"><span class="pill lv lv-${l}" style="width:42px;text-align:center">${l}</span><div class="prog sp"><i style="width:${o.students?n/o.students*100:0}%"></i></div><b>${n}</b></div>`}).join('')}</div>`)}
 if(tab==='students'){const st=await API.adminStudents();return set(seg+`<div class="card tw"><table class="t"><thead><tr><th>${t('name')}</th><th>${t('email')}</th><th>${t('level')}</th><th>⭐</th><th>✅</th><th>${pick('آخر نشاط','Last active')}</th><th>${t('plan')}</th><th>${pick('الدور','Role')}</th><th>🏅</th></tr></thead><tbody>
  ${st.map(s=>`<tr><td>${esc(s.name)}</td><td class="en xs">${esc(s.email)}</td><td><span class="pill lv lv-${esc(s.level)}">${esc(s.level)}</span></td><td>${s.points}</td><td>${s.lessons}</td><td class="xs">${esc(s.last_active||'—')}</td>
  <td><select class="inp" style="min-height:34px;padding:4px" data-plan="${s.id}" ${isAdmin()?'':'disabled'}><option value="free" ${s.plan==='free'?'selected':''}>${t('free')}</option><option value="pro" ${s.plan==='pro'?'selected':''}>${t('pro')}</option></select></td>
  <td><select class="inp" style="min-height:34px;padding:4px" data-role="${s.id}" ${isAdmin()&&s.id!==S.user.id?'':'disabled'}>${['student','teacher','admin'].map(r=>`<option ${s.role===r?'selected':''} value="${r}">${r}</option>`).join('')}</select></td>
  <td><button class="btn sm" data-cert="${s.id}" data-name="${esc(s.name)}">${pick('إصدار','Issue')}</button></td></tr>`).join('')}</tbody></table>${st.some(s=>'role' in s)?'':''}</div>`)}
 if(tab==='lessons'){const q=S.aq||'';const rows=PATH.filter(l=>!q||(l.code+' '+l.en+' '+l.goal).toLowerCase().includes(q.toLowerCase()));
  return set(seg+`<div class="card mb"><p class="sm mut" style="margin-top:0">${pick('كل درس في المسار له رمز. الدروس الجاهزة تأتي من محتوى الموقع، ويمكنك تعديل أي درس أو إضافة درس جديد (بصيغة JSON) فيُحفظ في قاعدة البيانات ويظهر للطلاب فور نشره.','Each path lesson has a code. You can edit any lesson or add a new one (JSON); it is saved in the database and shown once published.')}</p>
  <input class="inp" id="aq" value="${esc(q)}" placeholder="${pick('ابحث بالرمز أو العنوان…','Search code or title…')}"></div><div class="card tw"><table class="t"><thead><tr><th>${pick('الرمز','Code')}</th><th>${pick('الدرس','Lesson')}</th><th>${pick('الحالة','Status')}</th><th></th></tr></thead><tbody>
  ${rows.map(l=>{const o=S.overrides.get(l.code);const st=o?(o.published?pick('منشور (معدّل)','Published (edited)'):pick('مسودة','Draft')):l.refs.length?pick('جاهز','Ready'):t('soon');
   return `<tr><td class="en">${l.code}</td><td><span class="en">${esc(l.en)}</span><div class="xs mut">${esc(l.goal)}</div></td><td><span class="pill" style="${o?'':l.refs.length?'background:#dcfce7;color:#166534':'background:#f1f2f6;color:#6b7280'}">${st}</span></td><td><button class="btn sm" data-editl="${l.code}">${pick('تعديل','Edit')}</button></td></tr>`}).join('')}</tbody></table></div>`)}
 if(tab==='events')return go('events')};
function lessonEditor(code){const o=S.overrides.get(code);const base=o?o.data:(pathContent(code)||{title:'',title_en:'',level:BYCODE.get(code).level,body:'## Rule\n...',vocab:[['word','كلمة']],ex:[{t:'mc',q:'Question?',o:['a','b','c'],c:0,why:''},{t:'gap',q:'I ___ here.',a:['am'],why:''}],task:{type:'write',en:'Write…',ar:'اكتب…'},dlg:[['A','Hello!'],['B','Hi!']]});
 const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card"><div class="row"><h2 style="margin:0">${pick('تعديل الدرس','Edit lesson')} <span class="en">${code}</span></h2><span class="sp"></span><button class="ib" data-x>✕</button></div>
 <p class="sm mut">${pick('الحقول: body (الشرح)، vocab (مفردات)، dlg (حوار)، ex (تمارين mc أو gap)، task (مهمة write أو speak).','Fields: body, vocab, dlg, ex (mc/gap), task (write/speak).')}</p>
 <textarea class="inp en" id="lj" style="min-height:340px;font-family:monospace;font-size:13px">${esc(JSON.stringify(base,null,1))}</textarea><div id="le" class="err"></div>
 <div class="row mt"><label class="row sm"><input type="checkbox" id="lpub" ${!o||o.published?'checked':''}> ${pick('منشور للطلاب','Published')}</label><span class="sp"></span>${o?`<button class="btn danger" data-lrm>${pick('إزالة التعديل','Remove edit')}</button>`:''}<button class="btn pri" data-lsave>${t('save')}</button></div></div>`;
 document.body.appendChild(m);
 m.onclick=async e=>{if(e.target===m||e.target.closest('[data-x]'))return m.remove();
  if(e.target.closest('[data-lrm]')){await API.delLesson(code);await loadOverrides();m.remove();toast(t('saved'));render()}
  if(e.target.closest('[data-lsave]')){let d;try{d=JSON.parse($('#lj').value);if(!d.body||!Array.isArray(d.ex))throw new Error('body + ex required')}catch(err){$('#le').textContent='JSON: '+err.message;return}
   const l=BYCODE.get(code);try{await API.saveLesson({code,track:'core',level:l.level,unit:l.unit,ord:l.ord,title:l.en,free:true,published:$('#lpub').checked,data:d});await loadOverrides();m.remove();toast(t('saved'));render()}catch(err){$('#le').textContent=errMsg(err)}}}}

/* ---------- actions (event delegation) ---------- */
function bump(p){if(S.me){S.me.points+=p}toast('+'+p+' ⭐')}
document.addEventListener('click',async e=>{const el=e.target.closest('button,[data-go]');if(!el)return;const d=el.dataset;
 if('lang' in d){const old=$('.langm');if(old){old.remove();return}const m=document.createElement('div');m.className='langm';m.innerHTML=LANGS.map(([k,n])=>`<button data-setlang="${k}" class="${k===LANG?'on':''}" lang="${k}">${n}</button>`).join('');const r=el.getBoundingClientRect();m.style.top=(r.bottom+6)+'px';m.style.left=Math.max(8,Math.min(r.left,innerWidth-170))+'px';document.body.appendChild(m);return}
 if(d.setlang){$('.langm')?.remove();LANG=d.setlang;ls.set('rb_lang',LANG);S.player=null;if(XL())await loadBnContent();return render()}
 if(d.go)return go(d.go);
 if(d.say!=null){const host=el.closest('.line');return say(d.say,host&&host.querySelector('.kt'))}
 if(d.track){S.track=d.track;ls.set('rb_track',d.track);return V.path()}
 if('signout' in d){await API.signOut();return}
 if(d.addword){el.disabled=true;await addWord(d.addword,d.ar);el.textContent='✓';return}
 if(d.delword){await API.delWord(d.delword);S.words=null;return V.words()}
 if('flip' in d){S.flip=true;return V.words()}
 if(d.wrev!=null){const due=S.words.filter(w=>w.next_review<=today());const w=due[S.card||0];const steps=[1,3,7,30,90];const st=d.wrev==='1'?Math.min((w.step||0)+1,4):0;
  await API.saveWord(w.word,w.data,st,addDays(d.wrev==='1'?steps[st]:1));S.words=null;S.flip=false;S.card=0;return V.words()}
 /* onboarding */
 if('onblv' in d){$('#lvpick').hidden=false;return}
 if(d.setlv)return once('onb',async()=>{S.me=await API.updateProfile({level:d.setlv});go('onboard/1')});
 if(d.goal)return once('onb',async()=>{S.me=await API.updateProfile({goal:d.goal});if(d.goal==='work'||d.goal==='ielts'){S.track=d.goal==='work'?'hotel':'ielts';ls.set('rb_track',S.track)}go('onboard/2')});
 if(d.mins)return once('onb',async()=>{S.me=await API.updateProfile({daily_minutes:+d.mins});go('onboard/3')});
 /* placement */
 if(d.pq!=null){S.pans[d.pq]=+d.pj;const y=scrollY;V.placement(S.route.split('/')[1]);scrollTo(0,y);return}
 if(d.psubmit!=null){gradePlace();scrollTo(0,0);return V.placement(d.psubmit)}
 if('pretry' in d){S.pans={};S.pres=null;return V.placement(S.route.split('/')[1])}
 if(d.pdone!=null)return once('onb',async()=>{S.me=await API.updateProfile({level:S.pres.level});const p=await API.award('placement',today());if(p)bump(p);S.pans={};S.pres=null;go(d.pdone==='onb'?'onboard/1':'path')});
 /* lesson player */
 if(d.step!=null){S.player.i=Math.max(0,+d.step);stopSpeech();const y=0;V.lesson(S.player.code);scrollTo(0,y);return}
 if('playall' in d){const L=contentFor(S.player.code);const lines=(L.dlg||L.lis.lines).map(x=>x[1]);el.disabled=true;await sayLines(lines,i=>{$$('#lines .line').forEach((n,j)=>n.classList.toggle('hl',j===i))});el.disabled=false;return}
 if(d.mc!=null){const L=contentFor(S.player.code);const x=lessonExs(L,S.player.code)[d.mc];S.player.ans[d.mc]=+d.j;S.player.ok[d.mc]=+d.j===x.c;const y=scrollY;V.lesson(S.player.code);scrollTo(0,y);return}
 if(d.ord!=null){const P=S.player,i=+d.ord;P.ord=P.ord||{};const sel=P.ord[i]=(P.ord[i]||[]).concat(+d.k);const x=lessonExs(contentFor(P.code),P.code)[i];
  if(sel.length===x.w.length){const said=sel.map(q=>x.w[q]).join(' ');P.ans[i]=said;P.ok[i]=said===x.text.replace(/\s+/g,' ')}
  const y=scrollY;V.lesson(P.code);scrollTo(0,y);return}
 if(d.ordreset!=null){S.player.ord[+d.ordreset]=[];const y=scrollY;V.lesson(S.player.code);scrollTo(0,y);return}
 if(d.dict!=null){const P=S.player,i=+d.dict;const v=$(`[data-dictin="${i}"]`).value;if(!v.trim())return;const x=lessonExs(contentFor(P.code),P.code)[i];const r=pronCompare(x.text,v);
  P.ans[i]=v;P.ok[i]=r.score>=90;P.dict=P.dict||{};P.dict[i]=r.marked;const y=scrollY;V.lesson(P.code);scrollTo(0,y);return}
 if(d.sayit!=null){const P=S.player,q=+d.sayit;const s=sayItems(contentFor(P.code))[q];const box=el.closest('.say-it').querySelector('.pr');
  return micToggle(el,async(said,wav)=>{const html=pronResultHtml(s,said,wav,await paceOf(s,wav.speechMs));const r=pronCompare(s,said||'');P.say=P.say||{};P.say[q]={score:said?r.score:0,html};if(box)box.innerHTML=html;
   const good=Object.values(P.say).filter(x=>x.score>=60).length;const cnt=$('.sayit .cnt');if(cnt)cnt.textContent=good+'/'+sayItems(contentFor(P.code)).length;
   if(good>=2&&S.user&&!P.sayDone){P.sayDone=true;const p=await API.award('speaking','say:'+P.code);if(p)bump(p)}},{keep:true,auto:true,max:20,onState:st=>{el.textContent=st==='rec'?'⏹':st==='busy'?'…':'🎤'}})}
 if(d.gap!=null){const L=contentFor(S.player.code);const x=lessonExs(L,S.player.code)[d.gap];const v=$(`[data-gapin="${d.gap}"]`).value;if(!v.trim())return;S.player.ans[d.gap]=v;S.player.ok[d.gap]=x.a.some(a=>normAns(a)===normAns(v));const y=scrollY;V.lesson(S.player.code);scrollTo(0,y);return}
 if('mic' in d){return micToggle(el,tx=>{if(!tx)return;const ta=$('#taskTx');ta.value=(ta.value?ta.value+' ':'')+tx;S.player.text=ta.value},{max:60,silence:4000})}
 if('chatmic' in d){return micToggle(el,tx=>{const f=$('#cf');if(!tx||!f)return;f.m.value=tx;f.requestSubmit()},{auto:true,silence:2000,max:45})}
 if('aifix' in d){const L=contentFor(S.player.code);const tx=$('#taskTx').value.trim();S.player.text=tx;if(!tx)return;el.disabled=true;$('#aiout').innerHTML='<div class="mut">…</div>';
  const prompt=`You are an English teacher for an ${LLN()}-speaking learner at level ${startLevel()}. Task: "${L.task.en}". Learner's answer:\n"""${tx}"""\nGive feedback in this format:\n1) Corrected version (English).\n2) The main mistakes, each with a very short explanation in ${LLN()}.\n3) One tip to sound more natural.\n4) A score out of 10.\nBe kind and concise.`;
  try{S.player.fb=await ai([{role:'user',parts:[{text:prompt}]}],.4);$('#aiout').innerHTML=`<div class="ai">${esc(S.player.fb)}</div>`;if(S.user){const p=await API.award(L.task.type==='speak'?'speaking':'story',S.player.code);if(p)bump(p)}}catch(err){$('#aiout').innerHTML=`<div class="err">${esc(errMsg(err))}</div>`}el.disabled=false;return}
 if(d.finish){const code=d.finish;const L=contentFor(code);const exs=lessonExs(L,code);const sayGood=Object.values((S.player&&S.player.say)||{}).filter(r=>r.score>=60).length,sayAll=sayItems(L).length;const ok=Object.values(S.player.ok).filter(Boolean).length;const score=exs.length?Math.round(ok/exs.length*100):100;
  if(!S.user){toast(t('loginNeeded'));return go('auth/up')}
  el.disabled=true;try{await API.saveProgress(code,score);S.done.set(code,score);const p=await API.award('lesson',code);if(p)bump(p);S.me=await API.profile();saveUserCache()}catch(err){toast(errMsg(err));el.disabled=false;return}
  S.player=null;const n=code.startsWith('lib:')?null:nextLesson();
  set(`<div class="card c" style="max-width:560px;margin:20px auto"><div style="font-size:54px">🎉</div><h2>${pick('أحسنت! أنهيت الدرس','Well done! Lesson complete')}</h2><p>${pick('نتيجة التمارين','Exercise score')}: <b>${score}%</b>${sayAll?` · 🗣️ ${pick('النطق','Speaking','উচ্চারণ')}: <b>${sayGood}/${sayAll}</b>`:''}</p>${n?`<a class="btn pri big" href="#lesson/${n.code}">${t('next')}: <span class="en">${esc(fixT(n.en))}</span></a>`:''}<div class="mt"><a href="#path">${t('path')}</a></div></div>`);return}
 /* community & events */
 if(d.delpost){if(!confirm(t('del')+'?'))return;await API.delPost(d.delpost);return V.community()}
 if(d.delcm){await API.delComment(d.delcm);return V.community()}
 if(d.pin){await API.pinPost(d.pin,d.v==='1');return V.community()}
 if(d.rsvp){await API.rsvp(d.rsvp,d.v==='1');return V.events()}
 if(d.delev){if(!confirm(t('del')+'?'))return;await API.delEvent(d.delev);return V.events()}
 /* admin */
 if(d.editl)return lessonEditor(d.editl);
 if(d.cert){const lv=prompt(pick(`مستوى الشهادة لـ ${d.name} (A1–C2):`,`Certificate level for ${d.name} (A1–C2):`,`${d.name}-এর সার্টিফিকেট লেভেল (A1–C2):`),'A1');if(!lv)return;const L_=lv.trim().toUpperCase();if(!LEVELS.includes(L_))return toast('A1–C2');
  try{const id=await API.issueCert(d.cert,L_,100);toast(t('saved'));go('cert/'+id)}catch(err){toast(errMsg(err))}return}
});
document.addEventListener('change',async e=>{const d=e.target.dataset;
 if(e.target.id==='hideTx'){S.player.hide=e.target.checked;return V.lesson(S.player.code)}
 if(d.plan){try{await API.setPlan(d.plan,e.target.value,null);toast(t('saved'))}catch(err){toast(errMsg(err))}}
 if(d.role){if(!confirm(pick('تغيير الدور؟','Change role?')))return V.admin('students');try{await API.setRole(d.role,e.target.value);toast(t('saved'))}catch(err){toast(errMsg(err))}}});
document.addEventListener('input',e=>{if(e.target.id==='aq'){S.aq=e.target.value;clearTimeout(S._aqT);S._aqT=setTimeout(()=>{const pos=e.target.selectionStart;V.admin('lessons');const i=$('#aq');i.focus();i.setSelectionRange(pos,pos)},300)}
 if(e.target.id==='taskTx'&&S.player)S.player.text=e.target.value});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.gapin!=null){e.preventDefault();$(`[data-gap="${e.target.dataset.gapin}"]`).click()}});
$('.brand').onclick=()=>go(S.user?'path':'home');

/* ---------- boot ---------- */
const SAFE_RERENDER=/^(path|home|me|admin|community|events|library|onboard|)$/;
function softRerender(){const r=S.route.split('/')[0];if(S.ready&&SAFE_RERENDER.test(r)&&!document.querySelector('.modal')&&!(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)))render()}
async function loadOverrides(){try{const rows=await API.lessons();S.overrides=new Map(rows.map(r=>[r.code,r]));ls.set('rb_ovr',rows);if(window.RB_LIB_BASE)window.RB_LIB=mergeLib()}catch(e){console.warn(e)}}
function saveUserCache(){if(S.user&&S.me)ls.set('rb_cache_'+S.user.id,{me:S.me,done:[...S.done]})}
async function fetchUser(u){let me=await API.profile();for(let i=0;!me&&i<3;i++){await new Promise(r=>setTimeout(r,700));me=await API.profile()}const done=new Map();(await API.progress()).forEach(p=>done.set(p.lesson_code,p.score));
 if(!S.user||S.user.id!==u.id)return;S.me=me;S.done=done;saveUserCache()}
async function loadUser(u){S.user=u;S.words=null;S.done=new Map();S.me=null;
 const ov=ls.get('rb_ovr',null);const ovP=loadOverrides();if(ov)S.overrides=new Map(ov.map(r=>[r.code,r]));ovP.then(softRerender);
 if(!u)return;const c=ls.get('rb_cache_'+u.id,null);
 if(c&&c.me){S.me=c.me;S.done=new Map(c.done||[]);fetchUser(u).then(softRerender).catch(e=>console.error(e));ovP.then(softRerender);return}
 try{await fetchUser(u)}catch(e){console.error(e)}}
(async()=>{API.onAuth(async(ev,u)=>{if(ev==='PASSWORD_RECOVERY')S.recovery=true;if(ev==='INITIAL_SESSION'||ev==='TOKEN_REFRESHED'||ev==='USER_UPDATED')return;if((u&&u.id)===(S.user&&S.user.id)&&ev!=='SIGNED_OUT')return;
  await loadUser(u);if(ev==='SIGNED_IN'&&/^#?(auth|home)?/.test(location.hash)&&(!location.hash||/^#(auth|home)/.test(location.hash)||/access_token/.test(location.hash))){const back=ls.get('rb_after_login','');ls.set('rb_after_login','');if(back&&!/^#(auth|home)/.test(back)){S.backOnce=true;location.hash=back}else go('path')}else render()});
 await loadUser(await API.session());if(XL())await loadBnContent();S.ready=true;if(/access_token|error_description/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+'#path');render()})();
