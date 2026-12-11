/* ===== v18 "this week": mistakes notebook, Arab & Bengali pronunciation pack, shadowing, streak freeze, privacy-friendly analytics ===== */

/* ---------- 📒 my mistakes notebook ---------- */
function errAdd(said,better,src,why){said=String(said||'').trim();better=String(better||'').trim();if(!better||better.length>200)return;
 if(said&&said.toLowerCase().replace(/[^a-z ]/g,'')===better.toLowerCase().replace(/[^a-z ]/g,''))return;
 const L=ls.get('rb_err',[]);if(L.some(x=>x.b.toLowerCase()===better.toLowerCase()))return;L.unshift({s:said.slice(0,200),b:better,src:src||'',w:String(why||'').slice(0,160),d:today(),ok:0});ls.set('rb_err',L.slice(0,300))}
/* a sentence said badly in any speaking exercise: keep which words were missed */
{const _p2=pronResultHtml;pronResultHtml=function(target,said,wav,pace){try{if(said){const r=pronCompare(target,said);if(r.score<70){const miss=r.marked.filter(x=>!x.ok).map(x=>x.w).join(', ');errAdd(said,target,'pron',miss?pick('كلمات اتقالت غلط أو ما اتسمعتش: ','Words missed: ','বাদ পড়া শব্দ: ')+miss:'')}}}catch(e){}return _p2(target,said,wav,pace)}}
const ERRSRC={talk:['💬',pick('محادثة','Conversation','কথোপকথন')],call:['📞',pick('مكالمة','Call','কল')],pron:['🎤',pick('نطق','Pronunciation','উচ্চারণ')],shadow:['🎧','Shadowing']};
{const _rv=V.review;V.review=(tab)=>{const n=ls.get('rb_err',[]).filter(x=>!x.ok).length;
 const seg=`<div class="seg mb"><button class="${tab!=='errors'?'on':''}" data-go="review">🔁 ${pick('المراجعة','Review','রিভিউ')}</button><button class="${tab==='errors'?'on':''}" data-go="review/errors">📒 ${pick('أخطائي','My mistakes','আমার ভুল')}${n?` <span class="pill">${n}</span>`:''}</button></div>`;
 if(tab!=='errors'){_rv();$('#main').insertAdjacentHTML('afterbegin',seg);return}
 const L=ls.get('rb_err',[]);const open=L.filter(x=>!x.ok),done=L.filter(x=>x.ok);
 const row=(x,i)=>`<div class="card errrow ${x.ok?'ok':''}"><div class="row xs mut" style="gap:6px">${(ERRSRC[x.src]||['✏️',''])[0]} ${(ERRSRC[x.src]||['',''])[1]} · ${esc(x.d)}${x.ok?' · ✅ '+pick('اتصلّحت','Fixed','ঠিক হয়েছে'):''}</div>
  ${x.s?`<div class="en errs"><s>${esc(x.s)}</s></div>`:''}<div class="row" style="flex-wrap:nowrap;gap:8px"><button class="ib" data-say="${esc(x.b)}">🔊</button><b class="en" style="flex:1">${esc(x.b)}</b></div>
  ${x.w?`<div class="xs mut">${esc(x.w)}</div>`:''}${x.ok?'':`<div class="row mt"><button class="btn sm mic" data-errpr="${L.indexOf(x)}">🎤 ${pick('قولها صح','Say it right','সঠিকভাবে বলুন')}</button><span class="sm errout"></span></div>`}</div>`;
 set(`<h1>📒 ${pick('دفتر أخطائي','My mistakes notebook','আমার ভুলের খাতা')}</h1>${seg}<p class="mut">${pick('كل غلطة من المحادثة والمكالمات وتمارين النطق بتتجمع هنا لوحدها بتصحيحها. قول الجملة الصح بصوتك، ولما تقولها كويس بتتعلّم ✅.','Every mistake from conversations, calls and pronunciation practice is collected here with its correction. Say the right sentence; when you say it well it is marked ✅.','কথোপকথন, কল ও উচ্চারণের প্রতিটি ভুল এখানে জমা হয়।')}</p>
 ${open.length>=2?`<div class="card mb"><button class="btn" data-erranalyse>🧠 ${pick('حلّل أخطائي: إيه اللي بيتكرر؟','Analyse my mistakes: what keeps coming back?','আমার ভুল বিশ্লেষণ')}</button><div id="erran" class="mt"></div></div>`:''}
 ${open.length?open.map(row).join(''):`<div class="card empty">${pick('مفيش أخطاء مفتوحة 🎉 اتكلم في المحادثة أو المكالمات وهتتجمع هنا لوحدها.','No open mistakes 🎉 Talk in conversations or calls and they will appear here.','কোনো খোলা ভুল নেই 🎉')}</div>`}
 ${done.length?`<details class="mt"><summary class="sm">${pick('اللي صلّحتها','Fixed','ঠিক করা')} (${done.length})</summary>${done.slice(0,40).map(row).join('')}</details>`:''}`);
 const an=ls.get('rb_err_an',null);if(an&&an.d===today())$('#erran')&&($('#erran').innerHTML=an.h)}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-errpr]');if(!b)return;const L=ls.get('rb_err',[]);const x=L[+b.dataset.errpr];if(!x)return;const out=b.parentElement.querySelector('.errout');
 micToggle(b,said=>{if(!said){out.textContent=pick('ما سمعتش، جرّب تاني','Didn\'t catch that, try again','শুনতে পাইনি');return}const r=pronCompare(x.b,said);out.innerHTML=`${r.score}% · <span class="en">${esc(said)}</span>`;
  if(r.score>=80){x.ok=1;ls.set('rb_err',L);out.innerHTML+=' ✅';if(S.user)API.award('speaking','err:'+today()).then(p=>p&&bump(p)).catch(()=>{});setTimeout(()=>V.review('errors'),1200)}},{auto:true,silence:1300,max:15})});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-erranalyse]');if(!b)return;b.disabled=true;const box=$('#erran');box.textContent='…';const L=ls.get('rb_err',[]).filter(x=>!x.ok).slice(0,25);
 try{const raw=await ai([{role:'user',parts:[{text:`You are an English teacher for ${LANG==='bn'?'Bengali':'Arabic'} speakers. Here are a learner's mistakes (what they said → the correct sentence):\n${L.map(x=>`- ${x.s||'(pronunciation)'} → ${x.b}`).join('\n')}\nFind the 3 patterns that repeat most (grammar, word choice or pronunciation). Reply with JSON only: {"patterns":[{"title":"short title in ${LLN()}","explain":"one or two simple sentences in ${LLN()}","example":"one correct English example"}]}`}]}],.3);
  const J=JSON.parse(String(raw).replace(/```json|```/g,'').replace(/^[^{]*/,'').replace(/[^}]*$/,''));
  const h=(J.patterns||[]).slice(0,3).map((p,i)=>`<div class="errpat"><b>${i+1}. ${esc(p.title||'')}</b><p class="sm">${esc(p.explain||'')}</p>${p.example?`<div class="row" style="gap:6px"><button class="ib" data-say="${esc(p.example)}">🔊</button><span class="en sm">${esc(p.example)}</span></div>`:''}</div>`).join('');
  box.innerHTML=h||pick('مش لاقي أنماط واضحة لسه. اتكلم أكتر وجرّب تاني.','No clear patterns yet. Practise more and try again.','এখনো স্পষ্ট ধরন নেই।');ls.set('rb_err_an',{d:today(),h})}catch(err){box.textContent=pick('التحليل مش متاح دلوقتي، جرّب بعد شوية.','The analysis isn\'t available right now; try later.','এখন পাওয়া যাচ্ছে না।')}b.disabled=false});

/* ---------- 👄 pronunciation pack for Arabic and Bengali speakers ---------- */
const PRON_GROUPS={
 pb:{icon:'🅿️',t:'p / b',for:'ar',ar:'العرب بيقولوا "b" مكان "p": park بتطلع bark. الـ p فيها نفَس: حط إيدك قدام بقك وحس بالهوا.',en:'Arabic has no /p/, so park can sound like bark. /p/ has a puff of air: feel it on your hand.',pairs:[['pig','big'],['pie','buy'],['pull','bull'],['pack','back'],['cap','cab'],['rope','robe'],['park','bark'],['pear','bear']]},
 fv:{icon:'🦷',t:'f / v',for:'ar',ar:'الـ v زي الـ f بالظبط بس بصوت: سنانك فوق على شفتك تحت، وحنجرتك بتهتز.',en:'/v/ is /f/ with voice: top teeth on your lower lip, and your throat buzzes.',pairs:[['fan','van'],['ferry','very'],['fine','vine'],['few','view'],['safe','save'],['leaf','leave'],['fast','vast']]},
 th:{icon:'👅',t:'th',for:'both',ar:'الـ th: طرف لسانك بين سنانك، وانفخ. ما تقولهاش "s" ولا "t".',en:'/θ/: tongue tip between your teeth and blow. Not /s/ or /t/.',pairs:[['think','sink'],['thank','tank'],['three','tree'],['mouth','mouse'],['thin','tin'],['thick','sick'],['both','boat']]},
 ie:{icon:'🙂',t:'i / ee',for:'both',ar:'ship قصيرة ومرتاحة، وsheep طويلة وبتبتسم. الفرق ده بيغيّر المعنى خالص.',en:'ship is short and relaxed; sheep is long, with a smile. The difference changes the meaning.',pairs:[['ship','sheep'],['live','leave'],['sit','seat'],['fill','feel'],['hit','heat'],['bit','beat']]},
 ea:{icon:'😮',t:'e / a',for:'ar',ar:'bed بُقك نص مفتوح، وbad بقك مفتوح أكتر وفكك نازل.',en:'bed: mouth half open; bad: mouth wider, jaw down.',pairs:[['bed','bad'],['men','man'],['pen','pan'],['set','sat']]},
 vw:{icon:'🌊',t:'v / w',for:'bn',ar:'الـ v سنانك على شفتك، والـ w شفايفك مدوّرة من غير سنان. (أصعب حاجة للبنغال)',en:'/v/: teeth on the lip; /w/: round lips, no teeth. (The hardest one for Bengali speakers.)',bn:'/v/: দাঁত ঠোঁটে; /w/: ঠোঁট গোল, দাঁত নয়।',pairs:[['vest','west'],['vine','wine'],['vet','wet'],['vow','wow']]},
 zj:{icon:'🐝',t:'z / j',for:'bn',ar:'الـ z صوت نحلة "zzz"، مش "j". (مشكلة شائعة عند البنغال)',en:'/z/ is a bee sound "zzz", not /dʒ/. (Common for Bengali speakers.)',bn:'/z/ মৌমাছির শব্দ "zzz", /dʒ/ নয়।',pairs:[['zest','jest'],['Zack','Jack']]},
};
const SILENT=[['knife','k'],['listen','t'],['island','s'],['Wednesday','d'],['receipt','p'],['salmon','l'],['comb','b'],['honest','h'],['half','l'],['castle','t'],['write','w'],['answer','w']];
V.sounds=async(step)=>{const idx=await nrecLoad();const R=ls.get('rb_sounds',{});
 const mine=LANG==='bn'?['vw','zj','th','ie']:['pb','fv','th','ie','ea'];
 const card=(k)=>{const g=PRON_GROUPS[k];const sc=R[k];return `<a class="card sndc" href="#pairs/${k}"><span class="sndi">${g.icon}</span><div style="flex:1"><b class="en">${g.t}</b><div class="xs mut">${esc(pick(g.ar,g.en,g.bn||g.en))}</div></div>${sc!=null?`<span class="pill ${sc>=8?'okp':''}">${sc}/10</span>`:''}</a>`};
 set(`<h1>👄 ${pick('نطق العرب والبنغال','Pronunciation for Arabic & Bengali speakers','আরব ও বাঙালিদের উচ্চারণ')}</h1>
 <p class="mut">${pick('الأصوات دي بالذات هي اللي بتفرق نطقك. كل كارت لعبة 10 أسئلة: اسمع واختار الكلمة. 8 من 10 يعني ودنك اتعلمتها.','These sounds are the ones that change how you sound. Each card is a 10-question game: listen and pick the word. 8/10 means your ear has got it.','এই শব্দগুলোই উচ্চারণ বদলায়। প্রতিটি কার্ড ১০ প্রশ্নের খেলা।')}</p>
 <h2>${pick('الأهم ليك','Most important for you','আপনার জন্য সবচেয়ে জরুরি')}</h2><div class="grid g2">${mine.map(card).join('')}</div>
 <h2 class="mt">${pick('باقي الأصوات','Other sounds','অন্য শব্দ')}</h2><div class="grid g2">${Object.keys(PRON_GROUPS).filter(k=>!mine.includes(k)).map(card).join('')}</div>
 <h2 class="mt">🤫 ${pick('الحروف الساكتة: قولها صح','Silent letters: say them right','নীরব অক্ষর')}</h2><p class="sm mut">${pick('الحرف الملوّن ما بيتنطقش. اسمع، وبعدين قولها بصوتك.','The coloured letter is silent. Listen, then say it.','রঙিন অক্ষরটি উচ্চারিত হয় না।')}</p>
 <div class="grid g2">${SILENT.map(([w,l])=>{const i=w.toLowerCase().indexOf(l);return `<div class="card silc"><button class="ib" data-say="${w}">🔊</button><b class="en">${esc(w.slice(0,i))}<span class="silent">${esc(w.slice(i,i+1))}</span>${esc(w.slice(i+1))}</b><span class="sp"></span><button class="btn sm mic" data-silsay="${w}">🎤</button><span class="xs silout"></span></div>`}).join('')}</div>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-silsay]');if(!b)return;const w=b.dataset.silsay;const out=b.parentElement.querySelector('.silout');
 micToggle(b,said=>{const ok=spokenWords(said||'').some(x=>x===w.toLowerCase());out.textContent=ok?'✅':said?`❌ ${said}`:'…'},{auto:true,silence:900,max:5})});
/* remember the score of each sound group from the game */
{const _pp=V.pairs;V.pairs=async(g)=>{await _pp(g);const G=S.pg;if(g&&G&&G.n>=10){const R=ls.get('rb_sounds',{});R[g]=Math.max(R[g]||0,G.right);ls.set('rb_sounds',R)}}}

/* ---------- 🎧 shadowing: say each line together with the voice ---------- */
function shadowBtns(){$$('[data-playlines]').forEach(b=>{const id=b.dataset.playlines;if($(`[data-shscore="${id}"]`))return;const after=$(`[data-shadow="${id}"]`)||b;
 after.insertAdjacentHTML('afterend',` <button class="btn shbtn" data-shscore="${esc(id)}">🎯 ${pick('Shadowing بتقييم','Scored shadowing','স্কোরসহ শ্যাডোয়িং')}</button>`)})}
let _shT=0;new MutationObserver(()=>{if(_shT)return;_shT=requestAnimationFrame(()=>{_shT=0;shadowBtns()})}).observe(document.getElementById('main')||document.body,{childList:true,subtree:true});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-shscore]');if(!b)return;const box=document.getElementById(b.dataset.shscore);if(!box)return;
 const lines=[...box.querySelectorAll('.line')].map(r=>{const x=r.querySelector('[data-say]');return (x&&x.dataset.say)||(r.querySelector('.en')||r).textContent.trim()}).filter(Boolean).slice(0,30);if(!lines.length)return;
 $('#shsheet')&&$('#shsheet').remove();const P=S.shadow={i:0,stop:false,res:[]};const d=document.createElement('div');d.id='shsheet';
 d.innerHTML=`<div class="shbg" data-shclose></div><div class="shbox shdw" role="dialog" aria-modal="true"><span class="shgrab"></span><h2>🎧 Shadowing</h2><p class="sm mut">${pick('حط سماعات 🎧. هتسمع كل جملة، وانت تقولها معاه في نفس اللحظة، زي الصدى. ما تستناش لما يخلّص.','Use headphones 🎧. Say each sentence together with the voice, like an echo. Don\'t wait for it to finish.','হেডফোন ব্যবহার করুন। কণ্ঠের সাথে একসাথে বলুন।')}</p>
 <div class="shline en" id="shline">…</div><div class="shprog" id="shprog"></div><button class="btn big mic" id="shmic" hidden>🎤</button><div class="row mt"><button class="btn" data-shstop>${pick('إيقاف','Stop','থামুন')}</button></div></div>`;
 document.body.append(d);requestAnimationFrame(()=>d.classList.add('open'));
 for(P.i=0;P.i<lines.length&&!P.stop;P.i++){const L=lines[P.i];$('#shline').textContent=L;$('#shprog').textContent=`${P.i+1} / ${lines.length}`;
  let said='';const rec=micToggle($('#shmic'),t=>{said=t||''},{auto:false,max:Math.min(20,4+L.split(' ').length),keep:true});
  await new Promise(r=>setTimeout(r,250));await say(L);await new Promise(r=>setTimeout(r,700));if(MIC.rec)MIC.rec.stop('user');await rec;
  const sc=said?pronCompare(L,said).score:0;P.res.push([L,sc,said]);if(said&&sc<70)errAdd(said,L,'shadow','');}
 const box2=$('.shdw');if(!box2)return;const avg=P.res.length?Math.round(P.res.reduce((n,x)=>n+x[1],0)/P.res.length):0;
 box2.innerHTML=`<span class="shgrab"></span><h2>🎧 ${pick('نتيجة الـ Shadowing','Shadowing result','ফলাফল')}: ${avg}%</h2>${P.res.map(([l,s])=>`<div class="row" style="flex-wrap:nowrap;gap:8px"><b class="en" style="min-width:42px">${s}%</b><span class="en sm">${esc(l)}</span></div>`).join('')}
 <p class="xs mut mt">${pick('الجمل اللي أقل من 70% اتضافت لدفتر أخطائي.','Lines under 70% were added to your mistakes notebook.','৭০%-এর নিচের লাইন খাতায় যোগ হয়েছে।')}</p><div class="row mt"><button class="btn pri" data-shscore="${esc(b.dataset.shscore)}">↻ ${pick('تاني','Again','আবার')}</button><button class="btn" data-shclose>${pick('إغلاق','Close','বন্ধ')}</button></div>`;
 if(S.user&&avg>=60)API.award('speaking','shadow:'+today()).then(p=>p&&bump(p)).catch(()=>{})});
document.addEventListener('click',e=>{if(e.target.closest('[data-shstop],[data-shclose]')&&S.shadow&&!S.shadow.stop){S.shadow.stop=true;stopSpeech();if(MIC.rec)MIC.rec.stop('user');sheetClose()}});

/* ---------- 🧊 streak freeze (counted on the server; see migration-07) ---------- */
function freezeNote(){const me=S.me||{};if(!('streak_freeze_week' in me))return '';const used=me.streak_freeze_week&&me.streak_freeze_week>=weekKey();
 return `<div class="card slim"><span>🧊</span><span class="sm">${used?pick('استخدمت تجميد السلسلة الأسبوع ده. الأسبوع الجاي هيرجع.','You used this week\'s streak freeze. It comes back next week.','এই সপ্তাহের ফ্রিজ ব্যবহার হয়েছে।'):pick('عندك تجميد سلسلة: لو فوّت يوم واحد الأسبوع ده، سلسلتك ما تتكسرش.','You have a streak freeze: miss one day this week and your streak stays.','এই সপ্তাহে একদিন বাদ দিলেও ধারা থাকবে।')}</span></div>`}

/* ---------- 📊 privacy-friendly analytics (GoatCounter: no cookies, no personal data), switched on from the admin panel ---------- */
let GC=null;const GC_DEFAULT='moatazrobinho';safe(()=>API.settings(),[]).then(rows=>{const r=(rows||[]).find(x=>x.key==='analytics');const code=(r&&r.value&&String(r.value.goatcounter||'').trim())||GC_DEFAULT;
 if(!/github\.io$/.test(location.hostname)||/[?&]mock=1/.test(location.search))return;
 if(!code||!/^[a-z0-9-]{2,40}$/i.test(code))return;GC=code;window.goatcounter={no_onload:true};const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter=`https://${code}.goatcounter.com/count`;
 s.onload=()=>gcHit();document.head.append(s)});
function gcHit(){try{if(!GC||!window.goatcounter||!goatcounter.count)return;const r=(location.hash.slice(1).split('/')[0])||'home';goatcounter.count({path:'/'+r,title:r})}catch(e){}}
addEventListener('hashchange',gcHit);
{const _ad=V.admin;V.admin=async(tab)=>{await _ad(tab);if((tab||'home')!=='home'||!isAdmin())return;let cur='';try{const rows=await API.settings();const r=(rows||[]).find(x=>x.key==='analytics');cur=(r&&r.value&&r.value.goatcounter)||GC_DEFAULT}catch(e){}
 $('#main').insertAdjacentHTML('beforeend',`<div class="card mt"><h3>📊 ${pick('قياس الاستخدام (مجاني، من غير كوكيز)','Usage analytics (free, no cookies)')}</h3>
  <p class="sm">${pick('اعمل حساب مجاني على goatcounter.com، واكتب اسم الموقع اللي اخترته هنا (مثلاً robinho). هتشوف أكتر الصفحات زيارة وعدد الزوار، من غير ما نجمع بيانات شخصية.','Create a free account on goatcounter.com and enter your site code here (e.g. robinho). You will see visits per page without collecting personal data.')}</p>
  <form id="gcf" class="row"><input class="inp en" name="gc" value="${esc(cur)}" placeholder="robinho" style="flex:1" maxlength="40"><button class="btn pri">${t('save')}</button></form>${cur?`<p class="sm mt"><a href="https://${esc(cur)}.goatcounter.com" target="_blank" rel="noopener">${pick('افتح لوحة القياس','Open the analytics dashboard')} ↗</a></p>`:''}</div>`);
 $('#gcf').onsubmit=async e=>{e.preventDefault();const v=String(new FormData(e.target).get('gc')||'').trim().toLowerCase();if(v&&!/^[a-z0-9-]{2,40}$/.test(v))return toast(pick('الاسم حروف إنجليزي وأرقام بس','Letters, numbers and - only'));await API.saveSetting('analytics',{goatcounter:v});toast('✓');V.admin('home')}}}
/* the privacy page says so */
try{LEGAL.ar.sections.splice(2,0,['قياس الاستخدام','بنستخدم GoatCounter لقياس الاستخدام: أداة بتعدّ زيارات الصفحات من غير كوكيز ومن غير أي بيانات شخصية (لا اسم، ولا إيميل، ولا عنوان IP كامل). الهدف إننا نعرف أنهي أجزاء المنصة مفيدة ونحسّنها.']);
 LEGAL.en.sections.splice(2,0,['Usage analytics','We use GoatCounter for usage analytics: it counts page visits without cookies and without personal data (no name, no email, no full IP address). It helps us see which parts of the platform are useful.'])}catch(e){}

/* ---------- places ---------- */
{const _pe=pathExtras;pathExtras=function(){let h=_pe();const R=ls.get('rb_sounds',{});if(firstDays()>=1&&firstDays()<=7&&!Object.keys(R).length&&S.user)h+=`<a class="card slim mb tip" href="#sounds"><span>👄</span><span><b>${pick('اقتراح النهارده','Today\'s tip','আজকের পরামর্শ')}:</b> ${pick('اختبر نطقك في الأصوات اللي بتلخبط العرب','Test the sounds that trip up Arabic speakers','বাঙালিদের কঠিন শব্দগুলো পরীক্ষা করুন')}</span><span class="sp"></span><span>›</span></a>`;return h}}
{const _me2=V.me;V.me=async(...a)=>{await _me2(...a);const f=freezeNote();if(f){const c=$('#main .col .card');c&&c.insertAdjacentHTML('afterend',f)}}}
