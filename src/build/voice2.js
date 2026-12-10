/* ===== Voice v9: intonation check, model-vs-me picture, echo practice, sound-pair game, smart preloading ===== */

/* --- pitch: autocorrelation per 40 ms frame (10 ms hop), 70–400 Hz; 0 = unvoiced --- */
function pitchTrack(x,sr){const N=Math.round(sr*.04),H=Math.round(sr*.01),lo=Math.floor(sr/400),hi=Math.ceil(sr/70),out=[];
 let peak=0;for(let i=0;i<x.length;i+=7)peak=Math.max(peak,Math.abs(x[i]));const gate=peak*.06;
 for(let s=0;s+N+hi<x.length;s+=H){let e=0,mx=0;for(let i=0;i<N;i++){e+=x[s+i]*x[s+i];mx=Math.max(mx,Math.abs(x[s+i]))}
  if(mx<gate){out.push(0);continue}let best=0,bl=0;
  for(let L=lo;L<=hi;L++){let c=0,e2=0;for(let i=0;i<N;i+=2){c+=x[s+i]*x[s+i+L];e2+=x[s+i+L]*x[s+i+L]}const r=c/Math.sqrt(e*e2/2+1e-12)*2;if(r>best){best=r;bl=L}}
  out.push(best>.55?sr/bl:0)}
 // drop single-frame jumps (octave errors)
 for(let i=1;i<out.length-1;i++)if(out[i]&&out[i-1]&&out[i+1]&&Math.abs(Math.log2(out[i]/out[i-1]))>.5&&Math.abs(Math.log2(out[i]/out[i+1]))>.5)out[i]=(out[i-1]+out[i+1])/2;
 // 5-frame median keeps the line smooth like a drawn melody
 const sm=out.map((f,i)=>{if(!f)return 0;const w=out.slice(Math.max(0,i-2),i+3).filter(Boolean).sort((p,q)=>p-q);return w[w.length>>1]});
 return sm}
const med=a=>{const b=a.filter(Boolean).sort((p,q)=>p-q);return b.length?b[b.length>>1]:0};
/* the tune at the end of the sentence: the last stretch of voice compared with the body of the sentence, in semitones */
function tuneOf(f0){const v=f0.map((f,i)=>[f,i]).filter(p=>p[0]);if(v.length<12)return null;
 const tail=v.slice(-Math.max(5,Math.round(v.length*.22))).map(p=>p[0]),body=v.slice(Math.round(v.length*.3),-Math.max(5,Math.round(v.length*.22))).map(p=>p[0]);
 const st=12*Math.log2(med(tail)/(med(body)||med(tail)));return {st,dir:st>1.5?'up':st<-1.5?'down':'flat'}}
const AUX=/^(is|are|am|was|were|do|does|did|can|could|will|would|shall|should|have|has|had|may|might|must|isn't|aren't|don't|doesn't|didn't|can't|won't)\b/i;
function expectTune(t){t=String(t).trim();if(!/\?\s*$/.test(t))return /[.!]\s*$/.test(t)?'down':null;if(/\bor\b/i.test(t))return null;return AUX.test(t.replace(/^["'“(]+/,''))?'up':'down'}
function wavPcm(buf){const dv=new DataView(buf);let o=12,sr=16000;while(o+8<=dv.byteLength){const id=String.fromCharCode(dv.getUint8(o),dv.getUint8(o+1),dv.getUint8(o+2),dv.getUint8(o+3)),sz=dv.getUint32(o+4,true);
  if(id==='fmt ')sr=dv.getUint32(o+12,true);if(id==='data'){const n=Math.floor(Math.min(sz,dv.byteLength-o-8)/2),x=new Float32Array(n);for(let i=0;i<n;i++)x[i]=dv.getInt16(o+8+i*2,true)/32768;return {x,sr}}o+=8+sz+(sz&1)}return null}
/* decode the recorded model sentence (the bundle is usually cached already) */
const MODEL_BUF=new Map();
async function modelPcm(text){const idx=await nrecLoad();const s=idx.m[nrecKey(text)];if(!s)return null;const f=NREC.base+idx.f[s[0]];
 if(!MODEL_BUF.has(f))MODEL_BUF.set(f,(async()=>{const ac=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24000);return await ac.decodeAudioData(await (await fetch(f)).arrayBuffer())})());
 let b;try{b=await MODEL_BUF.get(f)}catch(e){MODEL_BUF.delete(f);return null}const a=Math.floor(s[1]/1000*b.sampleRate),z=Math.floor(s[2]/1000*b.sampleRate);return {x:b.getChannelData(0).slice(a,z),sr:b.sampleRate}}
function trimVoice(p){if(!p)return p;const x=p.x;let pk=0;for(let i=0;i<x.length;i+=3)pk=Math.max(pk,Math.abs(x[i]));const g=pk*.05;let a=0,z=x.length-1;while(a<z&&Math.abs(x[a])<g)a++;while(z>a&&Math.abs(x[z])<g)z--;
 return {x:x.slice(Math.max(0,a-Math.round(p.sr*.03)),Math.min(x.length,z+Math.round(p.sr*.05))),sr:p.sr}}
/* draw the two voices one under the other: wave as a soft band, pitch as a line */
function drawVoice(cv,p,f0,col){const W=cv.width=cv.clientWidth*devicePixelRatio,H=cv.height=cv.clientHeight*devicePixelRatio,g=cv.getContext('2d');g.clearRect(0,0,W,H);if(!p)return;
 const x=p.x,step=x.length/W;g.fillStyle=col+'40';for(let i=0;i<W;i++){let m=0;const a=Math.floor(i*step),b=Math.floor((i+1)*step);for(let k=a;k<b;k+=2)m=Math.max(m,Math.abs(x[k]));const h=Math.min(1,m*1.6)*H*.42;g.fillRect(i,H/2-h,1,h*2)}
 const v=f0.filter(Boolean);if(v.length<3)return;const lo=Math.log2(Math.min(...v)/1.15),hi=Math.log2(Math.max(...v)*1.15);g.strokeStyle=col;g.lineWidth=2.5*devicePixelRatio;g.lineCap='round';g.beginPath();let on=false;
 f0.forEach((f,i)=>{const X=i/f0.length*W;if(!f){on=false;return}const Y=H-(Math.log2(f)-lo)/(hi-lo)*H*.86-H*.07;if(on)g.lineTo(X,Y);else g.moveTo(X,Y);on=true});g.stroke()}
const TUNE_TX={up:()=>pick('صوتك طلع في الآخر ↗','your voice went up ↗','শেষে আপনার সুর উঠেছে ↗'),down:()=>pick('صوتك نزل في الآخر ↘','your voice went down ↘','শেষে আপনার সুর নেমেছে ↘'),flat:()=>pick('صوتك فضل مستوي →','your voice stayed flat →','আপনার সুর সমান ছিল →')};
async function fillCompare(box,target,wav){try{
  const me=trimVoice(wavPcm(await wav.arrayBuffer()));const model=trimVoice(await modelPcm(target));
  const fm=me?pitchTrack(me.x,me.sr):[],fo=model?pitchTrack(model.x,model.sr):[];const tm=tuneOf(fm),to=tuneOf(fo);
  const want=expectTune(target)||(to&&to.dir!=='flat'?to.dir:null);   // the grammar rule first: recorded voices do not always lift yes/no questionslet tip='';
  if(tm&&want){const ok=tm.dir===want||(want==='down'&&tm.dir==='flat'&&tm.st<0);tip=`<div class="tune ${ok?'ok':'no'}">${ok?'✓ ':''}${pick('النغمة','Intonation','সুর')}: ${TUNE_TX[tm.dir]()}${ok?'':' · '+pick('المفروض','it should go','হওয়া উচিত')+' '+(want==='up'?'↗':'↘')}</div>`}
  const durTx=me&&model?(()=>{const r=(me.x.length/me.sr)/(model.x.length/model.sr);return `<span class="xs mut">${pick('مدتك','Your time','আপনার সময়')} ${(me.x.length/me.sr).toFixed(1)}s · ${pick('النموذج','model','মডেল')} ${(model.x.length/model.sr).toFixed(1)}s${r>1.6?' · '+pick('حاول تربط الكلمات','try linking the words','শব্দগুলো জুড়ে বলুন'):''}</span>`})():'';
  box.innerHTML=`<div class="vcmp-in">${model?`<div class="vlab"><span>${pick('صوت النموذج','Model voice','মডেলের কণ্ঠ')}</span></div><canvas class="vc vc-m"></canvas>`:''}<div class="vlab"><span>${pick('صوتك','Your voice','আপনার কণ্ঠ')}</span></div><canvas class="vc vc-u"></canvas>${tip}${durTx}</div>`;
  if(model)drawVoice(box.querySelector('.vc-m'),model,fo,getComputedStyle(document.documentElement).getPropertyValue('--pri').trim()||'#0f6e6a');
  drawVoice(box.querySelector('.vc-u'),me,fm,getComputedStyle(document.documentElement).getPropertyValue('--sun').trim()||'#e2743c');
 }catch(e){box.remove()}}
let CMP_ID=0;const CMP_JOBS=new Map();
function cmpSlot(target,wav){const id='vc'+(++CMP_ID);CMP_JOBS.set(id,[target,wav]);setTimeout(()=>{const b=document.getElementById(id);const j=CMP_JOBS.get(id);CMP_JOBS.delete(id);if(b&&j)fillCompare(b,j[0],j[1])},30);
 return `<details class="vcmp" id="${id}-d" open><summary>${pick('قارن صوتك بالنموذج','Compare with the model','মডেলের সাথে তুলনা')}</summary><div id="${id}" class="vcmp-box"><div class="xs mut">…</div></div></details>`}
// a re-render keeps the html: redraw any comparison whose canvases are empty after it comes back
const _pr=pronResultHtml;pronResultHtml=function(target,said,wav,pace){const h=_pr(target,said,wav,pace);return said&&wav&&wav.size>1000?h.replace(/<\/div>$/,cmpSlot(target,wav)+'</div>'):h};

/* --- echo practice: model sentence plays, then the mic opens by itself; three sentences in a row, hands free --- */
async function echoRun(btn){const blk=btn.closest('.say-it-wrap')||document;const items=[...blk.querySelectorAll('[data-sayit]')];if(!items.length)return;
 if(S.echo){S.echo.stop=true;return}S.echo={stop:false};btn.classList.add('rec');
 try{for(const b of items){if(S.echo.stop)break;const line=b.closest('.say-it');line.scrollIntoView({block:'center',behavior:'smooth'});line.classList.add('hl');
   const s=line.querySelector('[data-say]').dataset.say;await say(s);if(S.echo.stop)break;await new Promise(r=>setTimeout(r,250));
   b.click();await new Promise(r=>{const iv=setInterval(()=>{if(S.echo.stop||(!b.classList.contains('rec')&&!b.disabled&&line.querySelector('.pr').innerHTML.includes('%'))){clearInterval(iv);r()}},200);setTimeout(()=>{clearInterval(iv);r()},40000)});
   line.classList.remove('hl');await new Promise(r=>setTimeout(r,900))}}
 finally{S.echo=null;btn.classList.remove('rec')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-echo]');if(b)echoRun(b)});

/* --- sound-pair game: hear one word, pick which one it was (ship / sheep …) --- */
const PAIRS=[['ship','sheep'],['live','leave'],['sit','seat'],['bed','bad'],['men','man'],['think','sink'],['thank','tank'],['three','tree'],['mouth','mouse'],
 ['fan','van'],['vest','west'],['pack','back'],['pull','bull'],['cap','cab'],['very','ferry']].filter(p=>p[0]!==p[1]);
V.pairs=async(g)=>{const idx=await nrecLoad();const src=(g&&typeof PRON_GROUPS!=='undefined'&&PRON_GROUPS[g])?PRON_GROUPS[g].pairs:PAIRS;const ok0=src.filter(p=>p.every(w=>idx.m[nrecKey(w)]));const ok=ok0.length?ok0:PAIRS.filter(p=>p.every(w=>idx.m[nrecKey(w)]));if(!S.pg||S.pg.done||S.pg.g!==g)S.pg={n:0,right:0,q:null,ans:null,done:false,g};const G=S.pg;
 if(!G.q){const p=ok[Math.floor(Math.random()*ok.length)];G.q={p:Math.random()<.5?p:[p[1],p[0]],w:p[Math.random()<.5?0:1]};G.ans=null}
 const total=10;set(`<div style="max-width:560px;margin:0 auto"><a href="#lib/c-pron" class="sm">← ${pick('دورة النطق','Pronunciation course','উচ্চারণ কোর্স')}</a>
  <h1 class="mt">${pick('لعبة الأصوات المتشابهة','Sound pairs','একই রকম শব্দের খেলা')}</h1><p class="mut">${pick('اسمع الكلمة واختار اللي سمعتها. ودنك هتتعلم تفرّق بين الأصوات.','Listen and choose the word you heard. Your ear learns to tell the sounds apart.','শব্দটি শুনে যেটা শুনেছেন সেটা বেছে নিন।')}</p>
  <div class="steps"><i class="on" style="flex:${G.n||.01}"></i><i style="flex:${total-G.n||.01}"></i></div>
  ${G.n>=total?`<div class="card c mt"><h2>${G.right}/${total}</h2><p>${G.right>=8?pick('ودنك ممتازة!','Great ear!','দারুণ কান!'):pick('كمّل تدريب، هتفرق بسرعة.','Keep practising, it gets easier.','অনুশীলন চালিয়ে যান।')}</p><button class="btn pri" data-pgagain>${pick('العب تاني','Play again','আবার খেলুন')}</button></div>`:
  `<div class="card c mt"><button class="bigmic" data-pgplay aria-label="listen">🔊</button><div class="xs mut mt">${pick('اضغط واسمع (تقدر تسمع أكتر من مرة)','Tap to listen (as many times as you like)','শুনতে চাপুন')}</div>
   <div class="row mt" style="justify-content:center;gap:14px">${G.q.p.map(w=>`<button class="btn big en pgopt ${G.ans?(w===G.q.w?'good':w===G.ans?'bad':''):''}" data-pgpick="${w}" ${G.ans?'disabled':''}>${w}</button>`).join('')}</div>
   ${G.ans?`<p class="mt">${G.ans===G.q.w?pick('صح! ✓','Correct! ✓','সঠিক! ✓'):pick('الكلمة كانت','It was','শব্দটি ছিল')+` <b class="en">${G.q.w}</b>`}</p><div class="row" style="justify-content:center"><button class="btn sm ghost en" data-say="${G.q.p[0]}">🔊 ${G.q.p[0]}</button><button class="btn sm ghost en" data-say="${G.q.p[1]}">🔊 ${G.q.p[1]}</button><button class="btn pri" data-pgnext>${pick('التالي','Next','পরের')}</button></div>`:''}</div>`}
  <div class="xs mut c mt">${G.right} ✓ · ${G.n}/${total}</div></div>`);
 if(!G.ans&&G.n<total&&!G.played){G.played=true;setTimeout(()=>say(G.q.w),350)}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pgplay],[data-pgpick],[data-pgnext],[data-pgagain]');if(!b||!S.pg)return;const G=S.pg,d=b.dataset;
 if('pgplay' in d)say(G.q.w);else if(d.pgpick){G.ans=d.pgpick;G.n++;if(G.ans===G.q.w)G.right++;V.pairs(S.pg&&S.pg.g);if(G.n>=10&&S.user&&G.right>=7)API.award('speaking','pairs:'+today()).then(p=>p&&bump(p)).catch(()=>{})}
 else if('pgnext' in d){G.q=null;G.played=false;V.pairs(S.pg&&S.pg.g)}else if('pgagain' in d){S.pg=null;V.pairs(S.pg&&S.pg.g)}});

/* --- smart preloading: when a lesson opens, fetch its voice bundle(s) quietly so the first tap plays at once --- */
async function preloadVoice(code){try{if(navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||'')))return;
 const L=contentFor(code);if(!L)return;const idx=await nrecLoad();const files=new Set();const {d,p}=lessonLines(L);[...d,...p].slice(0,40).forEach(t=>{const s=idx.m[nrecKey(t)];if(s)files.add(idx.f[s[0]])});
 [...files].slice(0,3).forEach(f=>nrecBlob(NREC.base+f).catch(()=>{}))}catch(e){}}
addEventListener('hashchange',()=>{const m=location.hash.match(/^#lesson\/(.+)$/);if(m)setTimeout(()=>preloadVoice(decodeURIComponent(m[1])),600)});
