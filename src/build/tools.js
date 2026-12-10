/* ===== Phase A tools: line renderer, listening bar, shadowing, pronunciation check, voice studio, dark mode ===== */
function lineList(lines,hide){return `<div class="lines">${lines.map(([w,s],i)=>`<div class="line" data-ln="${i}"><button class="ib" data-say="${esc(s)}" aria-label="listen">🔊</button>${w?`<span class="who en">${esc(w)}</span>`:''}<div class="lt"><span class="en tap kt" ${hide?'style="filter:blur(5px)"':''}>${wrapWords(s)}</span>
 <div class="tools"><button class="ib sm2" data-slowsay="${esc(s)}" title="${pick('ببطء','Slow')}">🐢</button><button class="ib sm2" data-loop3="${esc(s)}" title="${pick('كرّر 3 مرات','Repeat ×3')}"><b>×3</b></button><button class="ib sm2" data-pron="${esc(s)}" title="${pick('سجّل نطقك وقارنه','Check my pronunciation')}">🎤</button></div><div class="pr"></div></div></div>`).join('')}</div>`}
function audioBar(){return `<div class="abar row mb"><button class="btn sm ${SP.slow?'on':''}" data-slowtog>🐢 ${pick('بطيء','Slow')}</button><button class="btn sm" data-stop>⏹</button><span class="sp"></span><button class="btn sm" data-fs="-1" aria-label="smaller text">A−</button><button class="btn sm" data-fs="1" aria-label="bigger text">A+</button><button class="btn sm" data-studio>🎙️ ${pick('الصوت','Voice')}</button></div>`}
/* reading size */
function applyFs(){document.documentElement.style.setProperty('--rfs',(ls.get('rb_fs',17))+'px')}applyFs();

/* shadowing: listen to a line, then repeat it during a timed pause */
async function shadow(box){const rows=$$('.line',box);if(!rows.length)return;stopSpeech();const tok=SP.tok;setBusy(1);
 let st=document.createElement('div');st.id='shStat';st.className='shstat';box.prepend(st);
 const show=(i,phase,pct)=>{if(!st.isConnected)return;st.innerHTML=`<div class="row sm"><b>${phase==='listen'?'🎧 '+pick('استمع','Listen'):'🗣️ '+pick('كرّر الآن بصوت عالٍ','Repeat aloud now')}</b><span class="sp"></span><span class="mut">${i+1}/${rows.length}</span><button class="btn sm" data-stop>⏹</button></div><div class="prog mt"><i style="width:${pct}%"></i></div>`};
 for(let i=0;i<rows.length&&tok===SP.tok;i++){const text=rows[i].querySelector('[data-say]').dataset.say;rows.forEach((n,j)=>n.classList.toggle('hl',j===i));rows[i].scrollIntoView({block:'center',behavior:'smooth'});
  show(i,'listen',100);const kt=rows[i].querySelector('.kt');SP.onProg=kt?(f=>kara(kt,f)):null;await sayLine(text,tok);SP.onProg=null;if(kt&&tok===SP.tok)kara(kt,1);if(tok!==SP.tok)break;
  const ms=Math.min(9000,Math.max(1600,text.split(/\s+/).length*520/rateNow()+700));const t0=Date.now();
  while(tok===SP.tok&&Date.now()-t0<ms){show(i,'repeat',Math.round((Date.now()-t0)/ms*100));await wait(120,tok)}}
 if(tok===SP.tok){setBusy(-1);rows.forEach(n=>n.classList.remove('hl'));st.innerHTML=`<div class="okc sm"><b>✓ ${pick('أحسنت! أنهيت جولة الظل','Well done! Shadowing complete')}</b></div>`;setTimeout(()=>st.remove(),3500);if(S.user){const p=await API.award('speaking','shadow:'+S.route);if(p)bump(p)}}}

/* pronunciation: word matching is in voice.js (pronCompare) */
async function pronCheck(btn,target){const box=btn.closest('.lt').querySelector('.pr');
 await micToggle(btn,async(said,wav)=>{box.innerHTML=pronResultHtml(target,said,wav,await paceOf(target,wav.speechMs));
  const r=pronCompare(target,said);if(r.score>=60&&S.user){const p=await API.award('speaking','pron:'+today());if(p)bump(p)}},
  {keep:true,auto:true,max:20,onState:st=>{btn.textContent=st==='rec'?'⏹':st==='busy'?'…':'🎤'}})}
/* the shared result card: score, every word green or red, words to practise, pace, and the learner's own voice */
function pronResultHtml(target,said,wav,pace){const url=URL.createObjectURL(wav);
 if(!said)return `<div class="err sm">${pick('لم أسمع كلامًا واضحًا، حاول مرة أخرى.','I did not catch that, try again.')}</div><button class="btn sm mt" data-playme="${url}">▶ ${pick('اسمع صوتك','Hear yourself')}</button>`;
 const r=pronCompare(target,said);const col=r.score>=85?'var(--ok)':r.score>=60?'#b45309':'var(--bad)';
 const bad=[...new Set(r.marked.filter(x=>!x.ok).map(x=>x.w.replace(/[^A-Za-z'’-]/g,'')).filter(Boolean))].slice(0,4);
 const paceTx=pace==='slow'?pick('🐢 حاول تتكلم أسرع شوية','🐢 Try to speak a little faster','🐢 আরেকটু দ্রুত বলার চেষ্টা করুন'):pace==='fast'?pick('🐇 هدّي شوية ووضّح الكلمات','🐇 Slow down a little and say every word clearly','🐇 একটু ধীরে, প্রতিটি শব্দ স্পষ্ট করে বলুন'):pace==='ok'?pick('⏱️ سرعتك طبيعية','⏱️ Natural speed','⏱️ স্বাভাবিক গতি'):'';
 return `<div class="pronres"><div class="row sm"><b style="color:${col};font-size:18px">${r.score}%</b><span>${r.score>=85?pick('ممتاز! 🌟','Excellent! 🌟'):r.score>=60?pick('جيد، حسّن الكلمات الحمراء','Good, fix the red words'):pick('استمع مرة أخرى وكرّر','Listen again and repeat')}</span><span class="sp"></span><button class="btn sm" data-playme="${url}">▶ ${pick('اسمع صوتك','Hear yourself')}</button></div>
  <div class="en mt" style="font-size:17px">${r.marked.map(x=>`<span class="${x.ok?'pw-ok':'pw-bad'}">${esc(x.w)}</span>`).join(' ')}</div>
  ${bad.length?`<div class="row mt" style="gap:6px;flex-wrap:wrap"><span class="xs mut">${pick('تدرّب على:','Practise:','অনুশীলন করুন:')}</span>${bad.map(w=>`<button class="btn sm ghost en" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div>`:''}
  ${paceTx?`<div class="xs mut mt">${paceTx}</div>`:''}<div class="xs mut en mt">${pick('سمعتُ','Heard')}: “${esc(said)}”</div></div>`}
/* voice studio */
function openVoiceStudio(){const draw=()=>{const vs=accentVoices();m.querySelector('.card').innerHTML=`<div class="row"><h2 style="margin:0">🎙️ ${pick('استوديو الصوت','Voice studio')}</h2><span class="sp"></span><button class="ib" data-x>✕</button></div>
 <label class="row mt" style="font-weight:600"><input type="checkbox" id="vcRec" ${VC.rec?'checked':''}> ${pick('الأصوات الطبيعية المسجّلة (الأفضل)','Recorded natural voices (best)')}</label><p class="xs mut" style="margin:2px 0 10px">${pick('تُستخدم في الدروس والقصص والحوارات المسجّلة. الجمل غير المسجّلة تُقرأ بصوت الجهاز المختار بالأسفل.','Used for recorded lessons and stories; other sentences use the device voice below.')}</p>
 <label class="row" style="font-weight:600"><input type="checkbox" id="vcCloud" ${VC.cloud!==false?'checked':''}> ${pick('صوت طبيعي للنصوص الجديدة (من خادم الأكاديمية)','Natural voice for new texts (academy server)')}</label><p class="xs mut" style="margin:2px 0 10px">${pick('للقصص التي يكتبها المعلّم الذكي وردوده. يحتاج إنترنت.','For AI-written stories and replies. Needs internet.')}</p>
 <label class="f">${pick('اللكنة','Accent')}<select class="inp" id="vcAcc">${[['en-US','🇺🇸 American (US)'],['en-GB','🇬🇧 British (UK)'],['en-AU','🇦🇺 Australian (AU)']].map(([v,l])=>`<option value="${v}" ${VC.accent===v?'selected':''}>${l}</option>`).join('')}</select></label>
 <label class="f mt">${pick('صوت الجهاز','Device voice')}<select class="inp" id="vcVoice"><option value="auto">✨ ${pick('تلقائي (أفضل صوت متاح)','Automatic (best available)')}${vs[0]?' — '+esc(vs[0].name):''}</option>${vs.slice(0,20).map(v=>`<option value="${esc(v.name)}" ${VC.voice===v.name?'selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>
 ${vs.length?'':`<p class="xs mut">${pick('لا توجد أصوات إنجليزية في هذا المتصفح؛ جرّب Chrome أو Safari.','No English voices in this browser; try Chrome or Safari.')}</p>`}
 <label class="f mt">${pick('السرعة','Speed')}: <b id="vcRv">${VC.rate}×</b><input type="range" id="vcRate" min="0.6" max="1.3" step="0.05" value="${VC.rate}"></label>
 <div class="row mt"><button class="btn pri" data-vctest>▶ ${pick('جرّب الصوت','Test voice')}</button><span class="sp"></span><button class="btn" data-x>${t('save')} ✓</button></div>`};
 const m=document.createElement('div');m.className='modal';m.innerHTML='<div class="card" style="max-width:520px"></div>';document.body.appendChild(m);draw();
 try{speechSynthesis.onvoiceschanged=()=>{if(m.isConnected)draw()}}catch(e){}
 m.addEventListener('change',e=>{if(e.target.id==='vcRec')VC.rec=e.target.checked;if(e.target.id==='vcCloud')VC.cloud=e.target.checked;if(e.target.id==='vcAcc'){VC.accent=e.target.value;VC.voice='auto';saveVC();draw()}if(e.target.id==='vcVoice')VC.voice=e.target.value;saveVC()});
 m.addEventListener('input',e=>{if(e.target.id==='vcRate'){VC.rate=+e.target.value;$('#vcRv',m).textContent=VC.rate+'×';saveVC()}});
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-x]')){m.remove();return}if(e.target.closest('[data-vctest]')){stopSpeech();const tok=SP.tok;setBusy(1);ttsSay('Hello! Welcome to Learn English with Mister Robinho. Let\'s practise together.',tok).then(()=>{if(tok===SP.tok)setBusy(-1)})}})}

/* dark / light */
function setTheme(th){document.documentElement.dataset.theme=th;ls.set('rb_theme',th);const mc=document.querySelector('meta[name=theme-color]');if(mc)mc.content=th==='dark'?'#0b1020':'#0f1530'}

/* floating stop button while audio plays */
(()=>{const b=document.createElement('button');b.id='stopFab';b.className='stopfab';b.dataset.stop='';b.innerHTML='⏹ '+pick('إيقاف الصوت','Stop audio');document.body.appendChild(b)})();

document.addEventListener('click',async e=>{const el=e.target.closest('button');if(!el)return;const d=el.dataset;
 if('stop' in d){stopSpeech();return}
 if(d.slowsay){stopSpeech();const tok=SP.tok;setBusy(1);const was=SP.slow;SP.slow=true;try{await sayLine(d.slowsay,tok)}finally{SP.slow=was;if(tok===SP.tok)setBusy(-1)}return}
 if(d.loop3)return loop3(d.loop3);
 if(d.pron)return pronCheck(el,d.pron);
 if(d.playme){stopSpeech();const a=new Audio(d.playme);a.play();return}
 if('slowtog' in d){SP.slow=!SP.slow;$$('[data-slowtog]').forEach(b=>b.classList.toggle('on',SP.slow));toast(SP.slow?pick('🐢 الصوت بطيء الآن','🐢 Slow audio on'):pick('السرعة العادية','Normal speed'));return}
 if(d.fs){const v=Math.max(14,Math.min(26,ls.get('rb_fs',17)+(+d.fs)));ls.set('rb_fs',v);applyFs();return}
 if(d.shadow){const box=document.getElementById(d.shadow);if(box)shadow(box);return}
 if('studio' in d)return openVoiceStudio();
 if('themetog' in d){setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');$$('[data-themetog]').forEach(b=>{if(b.classList.contains('ic'))b.textContent=document.documentElement.dataset.theme==='dark'?'☀️':'🌙'});return}
});
/* Space bar toggles the mic in voice-only mode (desktop) */
document.addEventListener('keydown',e=>{if(e.code!=='Space'||!S.liveOn||!S.route.startsWith('speak/'))return;if(document.activeElement&&/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName))return;const b=$('[data-livemic]');if(b){e.preventDefault();b.click()}});
