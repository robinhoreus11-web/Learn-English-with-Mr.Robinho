/* ===== Video library v11: YouTube / Facebook videos shown inside the platform, each one a small lesson ===== */
const VDB={base:(window.RB_VIDEOS&&RB_VIDEOS.videos)||[],cats:(window.RB_VIDEOS&&RB_VIDEOS.cats)||[],lists:(window.RB_VIDEOS&&RB_VIDEOS.lists)||[],extra:null};
Object.assign(ICO,{film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/>',rewind:'<path d="M11 7 6 12l5 5M18 7l-5 5 5 5"/>'});
if(typeof EMO!=='undefined'){EMO['🎬']='film';}
/* links: youtube.com/watch, youtu.be, /shorts/, /embed/, /live/; facebook.com/…/videos/…, /watch/?v=, /reel/, fb.watch */
function parseVideoUrl(u){u=String(u||'').trim();let m=u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
 if(m)return {kind:'yt',id:m[1],short:/\/shorts\//.test(u),url:'https://www.youtube.com/watch?v='+m[1]};
 if(/^(https?:\/\/)?((www|m|web)\.)?(facebook\.com|fb\.watch)\//i.test(u)&&/(videos\/|watch\/?\?v=|reel\/|fb\.watch\/)/i.test(u)){const url=u.startsWith('http')?u:'https://'+u;return {kind:'fb',id:'fb'+(url.match(/(\d{6,})/)||['',String(Math.abs([...url].reduce((h,c)=>h*31+c.charCodeAt(0)|0,7)))])[1],short:/reel\//i.test(url),url}}
 return null}
const vidAll=()=>[...VDB.base,...(VDB.extra||[])];
async function vidLoadExtra(){if(VDB.extra)return VDB.extra;try{const rows=await API.settings();const r=(rows||[]).find(x=>x.key==='videos');VDB.extra=Array.isArray(r&&r.value&&r.value.list)?r.value.list:[]}catch(e){VDB.extra=[]}return VDB.extra}
const vidCat=k=>VDB.cats.find(c=>c[0]===k)||[k,k,k,k];
const vidCatName=k=>{const c=vidCat(k);return pick(c[1],c[2],c[3])};
const vidDur=s=>!s?'':s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'):Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const vidThumb=v=>v.kind==='fb'?'':`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;
const vidSeen=()=>ls.get('rb_vid',{});
function vidCard(v){const s=vidSeen()[v.id]||{};const th=vidThumb(v);
 return `<a class="vcard" href="#video/${encodeURIComponent(v.id)}"><div class="vthumb ${v.short?'tall':''}" ${th?`style="background-image:url('${th}')"`:''}>${th?'':`<span class="fbmark">f</span>`}<span class="vdur en">${vidDur(v.dur)}</span>${s.done?'<span class="vdone">✓</span>':''}${s.pct?`<i class="vbar" style="width:${Math.min(100,s.pct)}%"></i>`:''}</div>
  <div class="vmeta"><div class="row" style="gap:6px"><span class="pill lv lv-${esc(v.lv)}">${esc(v.lv)}</span><span class="xs mut">${esc(vidCatName(v.cat))}</span>${v.quiz?`<span class="xs vles">${pick('درس كامل','Full lesson','পূর্ণ পাঠ')}</span>`:''}</div><b class="en vt">${esc(v.title)}</b><span class="xs mut en">${esc(v.ch||'')}</span></div></a>`}
/* ---- list page ---- */
V.videos=async(cat)=>{await vidLoadExtra();const F=S.vf=S.vf||{lv:'',d:''};cat=cat&&cat!=='all'?cat:'';
 let list=vidAll().filter(v=>(!cat||v.cat===cat)&&(!F.lv||v.lv[0]===F.lv)&&(!F.d||(F.d==='s'?v.dur<180:F.d==='m'?v.dur>=180&&v.dur<=600:v.dur>600)));
 const chips=`<div class="seg mb vcats"><button class="${!cat?'on':''}" data-go="videos">${pick('الكل','All','সব')}</button>${VDB.cats.map(c=>`<button class="${cat===c[0]?'on':''}" data-go="videos/${c[0]}">${pick(c[1],c[2],c[3])}</button>`).join('')}</div>`;
 const filt=`<div class="row mb vfilt"><select class="inp" data-vf="lv"><option value="">${pick('كل المستويات','All levels','সব লেভেল')}</option>${['A','B','C'].map(l=>`<option value="${l}" ${F.lv===l?'selected':''}>${l}1–${l}2</option>`).join('')}</select>
  <select class="inp" data-vf="d"><option value="">${pick('أي مدة','Any length','যেকোনো দৈর্ঘ্য')}</option><option value="s" ${F.d==='s'?'selected':''}>${pick('أقل من 3 دقايق','Under 3 min','৩ মিনিটের কম')}</option><option value="m" ${F.d==='m'?'selected':''}>3–10 ${pick('دقايق','min','মিনিট')}</option><option value="l" ${F.d==='l'?'selected':''}>${pick('أكتر من 10','Over 10 min','১০ মিনিটের বেশি')}</option></select></div>`;
 const lists=!cat&&!F.lv&&!F.d?`<h2 class="mt">${pick('قوايم تشغيل','Playlists','প্লেলিস্ট')}</h2><div class="grid g3 mb">${VDB.lists.map(p=>`<a class="card vlist" href="#video/${p[4][0]}?list=${p[0]}"><b>${esc(pick(p[1],p[2],p[3]))}</b><span class="xs mut">${p[4].length} ${pick('فيديو','videos','ভিডিও')}</span></a>`).join('')}</div>`:'';
 set(`<h1>🎬 ${pick('فيديوهات','Videos','ভিডিও')}</h1><p class="mut">${pick('فيديوهات من يوتيوب وفيسبوك جوه المنصة: اتفرّج، وجاوب، واتكلم. الفيديو بيتعرض من مكانه الأصلي، واسم القناة تحته.','YouTube and Facebook videos inside the platform: watch, answer and speak. Each video plays from its original channel, credited below it.','ইউটিউব আর ফেসবুকের ভিডিও প্ল্যাটফর্মের ভেতরেই: দেখুন, উত্তর দিন, বলুন। ভিডিও মূল চ্যানেল থেকে চলে।')}</p>
  ${chips}${filt}${lists}<div class="vgrid">${list.map(vidCard).join('')||`<div class="empty">${pick('مفيش فيديوهات بالفلتر ده.','No videos match.','কোনো ভিডিও নেই।')}</div>`}</div>`)};
document.addEventListener('change',e=>{const s=e.target.closest('[data-vf]');if(!s)return;S.vf=S.vf||{};S.vf[s.dataset.vf]=s.value;V.videos((S.route.split('/')[1]||'').split('?')[0])});
/* ---- player ---- */
let YTP=null;
function ytApi(){if(window.YT&&YT.Player)return Promise.resolve();return new Promise(r=>{const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();r()};if(!document.querySelector('script[src*="iframe_api"]')){const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)}})}
async function vidStart(v){const box=$('#vbox');if(!box)return;
 if(v.kind==='fb'){box.innerHTML=`<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(v.url)}&show_text=false&autoplay=true" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" title="${esc(v.title)}"></iframe>`;
  setTimeout(()=>{const n=$('#vnote');if(n)n.hidden=false},6000);return}
 box.innerHTML='<div id="vyt"></div>';await ytApi();if(YTP){try{YTP.destroy()}catch(e){}}
 YTP=new YT.Player('vyt',{videoId:v.id,host:'https://www.youtube-nocookie.com',playerVars:{playsinline:1,rel:0,modestbranding:1,autoplay:1,cc_load_policy:0,start:v.start||0,...(v.end?{end:v.end}:{})},
  events:{onReady:e=>{try{e.target.playVideo()}catch(x){}vidWatch(v)},onError:e=>{box.innerHTML=`<div class="verr"><b>${pick('الفيديو ده مش متاح للعرض هنا.','This video cannot be shown here.','ভিডিওটি এখানে দেখানো যাচ্ছে না।')}</b><p class="sm">${pick('صاحبه قفل التضمين أو مسحه. تقدر تشوفه على يوتيوب.','Its owner turned off embedding or removed it. You can open it on YouTube.','মালিক এমবেড বন্ধ করেছেন বা মুছে ফেলেছেন।')}</p><a class="btn" href="${v.url||'https://www.youtube.com/watch?v='+v.id}" target="_blank" rel="noopener">YouTube ↗</a></div>`}}})}
function vidWatch(v){clearInterval(S.vIv);const stops=(v.stops||[]).map((s,i)=>({t:s[0],q:s[1],i}));S.vStopDone=S.vStopDone||{};
 S.vIv=setInterval(()=>{if(!YTP||!YTP.getCurrentTime||S.route.split('/')[0]!=='video'){clearInterval(S.vIv);return}const t=YTP.getCurrentTime(),d=YTP.getDuration()||v.dur||1;
  const seen=vidSeen();const pct=Math.round(t/d*100);if(pct>((seen[v.id]||{}).pct||0)){seen[v.id]={...(seen[v.id]||{}),pct};if(pct>=90)seen[v.id].watched=1;ls.set('rb_vid',seen)}
  const st=stops.find(s=>!S.vStopDone[v.id+':'+s.i]&&t>=s.t&&t<s.t+10);if(st){YTP.pauseVideo();S.vStopDone[v.id+':'+st.i]=1;vidAsk(v,st)}},500)}
function vidAsk(v,st){const box=$('#vstop');if(!box)return;const x=st.q;
 box.innerHTML=`<div class="card vq"><div class="xs mut">${pick('وقفة سؤال','Quick question','ছোট প্রশ্ন')} · ${vidDur(st.t)}</div><div class="q en mt">${esc(x.q)}</div>${x.o.map((o,j)=>`<button class="op en" data-vstop="${st.i}" data-j="${j}">${esc(o)}</button>`).join('')}<div class="vwhy"></div></div>`;
 box.scrollIntoView({behavior:'smooth',block:'center'})}
const vidWhy=x=>LANG==='bn'?(x.why_bn||''):LANG==='en'?'':x.why;
V.video=async(id)=>{await vidLoadExtra();const [vid,qs]=String(id).split('?');const v=vidAll().find(x=>x.id===decodeURIComponent(vid));if(!v)return set(`<div class="empty">${pick('الفيديو مش موجود.','Video not found.','ভিডিও পাওয়া যায়নি।')}</div>`);
 const list=(new URLSearchParams(qs||'').get('list'));const pl=VDB.lists.find(p=>p[0]===list);const pi=pl?pl[4].indexOf(v.id):-1;const next=pl&&pl[4][pi+1];
 const Q=S.vq&&S.vq.id===v.id?S.vq:(S.vq={id:v.id,ans:{},ok:{},say:{}});const L=v.quiz;const intro=pick(v.ar,v.ar||'',v.bn)||'';
 const words=(v.words||[]).map(w=>`<div class="vword"><button class="ib" data-say="${esc(w[0])}" aria-label="listen">🔊</button><b class="en">${esc(w[0])}</b><span>${esc(LANG==='bn'?w[2]:w[1])}</span></div>`).join('');
 const quiz=L?L.map((x,i)=>{const a=Q.ans[i],ok=Q.ok[i];const why=vidWhy(x);
  if(x.t==='mc')return `<div class="ex"><div class="q en">${i+1}. ${esc(x.q)}</div>${x.o.map((o,j)=>`<button class="op en ${a===j?(ok?'good':'bad'):''} ${a!=null&&!ok&&j===x.c?'good':''}" data-vq="${i}" data-j="${j}" ${a!=null?'disabled':''}>${esc(o)}</button>`).join('')}${a!=null&&why?`<div class="why">${esc(why)}</div>`:''}</div>`;
  return `<div class="ex"><div class="q en">${i+1}. ${esc(x.q)}</div><div class="row"><input class="inp en" style="flex:1;min-width:150px" data-vqin="${i}" value="${esc(a||'')}" ${ok!=null?'disabled':''} autocapitalize="off" autocomplete="off"><button class="btn" data-vqgap="${i}" ${ok!=null?'disabled':''}>${t('check')}</button></div>${ok!=null?`<div class="why"><b class="${ok?'okc':'err'}">${ok?t('correct'):t('wrong')}</b>${ok?'':` — <span class="en">${esc(x.a[0])}</span>`}${why?' · '+esc(why):''}</div>`:''}</div>`}).join(''):'';
 const answered=L?Object.keys(Q.ans).length:0,right=L?Object.values(Q.ok).filter(Boolean).length:0;
 set(`<div class="vpage"><a href="#videos/${v.cat}" class="sm">← ${esc(vidCatName(v.cat))}</a>
  <h1 class="en mt vtitle">${esc(v.title)}</h1><div class="row xs mut mb"><span class="pill lv lv-${esc(v.lv)}">${esc(v.lv)}</span><span>${vidDur(v.dur)}</span>${v.accent?`<span>· ${esc(v.accent)}</span>`:''}<span class="sp"></span><a class="en" href="${esc(v.url||'https://www.youtube.com/watch?v='+v.id)}" target="_blank" rel="noopener">${esc(v.ch||'')} ↗</a></div>
  <div class="vplayer ${v.short?'tall':''}" id="vbox"><button class="vposter" data-vplay ${vidThumb(v)?`style="background-image:url('${vidThumb(v)}')"`:''} aria-label="play"><span class="vpbtn">▶</span></button></div>
  ${v.kind==='fb'?`<p class="xs mut" id="vnote" hidden>${pick('لو الفيديو ما ظهرش، يبقى مش عام على فيسبوك أو المتصفح مانع محتوى فيسبوك.','If nothing shows, the video is not public or your browser blocks Facebook content.','কিছু না দেখালে ভিডিওটি পাবলিক নয় বা ব্রাউজার ফেসবুক আটকাচ্ছে।')}</p>`:''}
  ${v.kind!=='fb'?`<div class="row mt vctl"><button class="btn sm" data-vrate="0.75">0.75×</button><button class="btn sm" data-vrate="1">1×</button><button class="btn sm" data-vback>⟲ 5s</button>${pl?`<span class="sp"></span><span class="xs mut">${esc(pick(pl[1],pl[2],pl[3]))} · ${pi+1}/${pl[4].length}</span>${next?`<a class="btn sm pri" href="#video/${next}?list=${pl[0]}">${pick('التالي','Next','পরের')} ←</a>`:''}`:''}</div>`:''}
  <div id="vstop"></div>
  ${intro?`<p class="mt">${esc(intro)}</p>`:''}
  ${words?`<div class="card mt"><h3>${pick('كلمات قبل ما تتفرّج','Words before you watch','দেখার আগে শব্দ')}</h3><div class="vwords">${words}</div></div>`:''}
  ${L?`<div class="card mt"><h3>${pick('أسئلة بعد المشاهدة','After you watch','দেখার পরে')}</h3>${quiz}${answered===L.length?`<div class="c mt"><b style="font-size:22px">${right}/${L.length}</b></div>`:''}</div>`:''}
  ${v.say?`<div class="card mt sayit"><h3>🗣️ ${pick('قولها بصوتك','Say it aloud','জোরে বলুন')}</h3>${v.say.map((s,i)=>`<div class="say-it line"><div class="row" style="flex-wrap:nowrap"><button class="ib" data-say="${esc(s)}">🔊</button><span class="en" style="flex:1">${esc(s)}</span><button class="btn sm mic" data-vsay="${i}">🎤</button></div><div class="pr">${Q.say[i]||''}</div></div>`).join('')}</div>`:''}
  ${v.task?`<div class="card mt daily"><h3>🎙️ ${pick('اتكلم دقيقة','Speak for a minute','এক মিনিট বলুন')}</h3><p class="en">${esc(v.task[0])}</p><p class="sm mut">${esc(LANG==='bn'?v.task[2]:LANG==='en'?'':v.task[1])}</p><button class="btn pri" data-vtask>🎤 ${pick('جاوب بصوتك','Answer by voice','কণ্ঠে উত্তর দিন')}</button><div id="vtaskOut" class="mt"></div></div>`:''}
  ${v.sum?`<div class="card mt"><h3>${pick('الخلاصة','Summary','সারসংক্ষেপ')}</h3><p ${LANG==='ar'?'':'class="en"'}>${esc(pick(v.sum[0],v.sum[1],v.sum[2]))}</p></div>`:''}
  <h2 class="mt">${pick('فيديوهات تانية','More videos','আরও ভিডিও')}</h2><div class="vgrid">${vidAll().filter(x=>x.cat===v.cat&&x.id!==v.id).slice(0,4).map(vidCard).join('')}</div></div>`);
 if(answered===L?.length&&L&&!Q.saved){Q.saved=true;const seen=vidSeen();seen[v.id]={...(seen[v.id]||{}),done:1};ls.set('rb_vid',seen);if(S.user&&right/L.length>=.6)API.award('listening','video:'+v.id).then(p=>p&&bump(p)).catch(()=>{})}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-vplay],[data-vrate],[data-vback],[data-vstop],[data-vq],[data-vqgap],[data-vsay],[data-vtask]');if(!b)return;const d=b.dataset;
 const v=vidAll().find(x=>x.id===decodeURIComponent((S.route.split('/')[1]||'').split('?')[0]));if(!v)return;
 if('vplay' in d)return vidStart(v);
 if(d.vrate){try{YTP.setPlaybackRate(+d.vrate)}catch(x){}return}
 if('vback' in d){try{YTP.seekTo(Math.max(0,YTP.getCurrentTime()-5),true)}catch(x){}return}
 if(d.vstop!=null){const x=v.stops[+d.vstop][1],ok=+d.j===x.c;b.parentElement.querySelectorAll('.op').forEach((o,j)=>{o.disabled=true;if(j===x.c)o.classList.add('good');else if(j===+d.j)o.classList.add('bad')});
  const w=b.parentElement.querySelector('.vwhy');w.innerHTML=`<p class="sm mt">${ok?'✓ ':''}${esc(vidWhy(x))}</p><button class="btn sm pri" data-vgo>${pick('كمّل الفيديو','Continue the video','ভিডিও চালিয়ে যান')} ▶</button>`;return}
 if(d.vq!=null){const x=v.quiz[+d.vq];S.vq.ans[d.vq]=+d.j;S.vq.ok[d.vq]=+d.j===x.c;keepY(()=>V.video(S.route.split('/')[1]));return}
 if(d.vqgap!=null){const x=v.quiz[+d.vqgap];const val=$(`[data-vqin="${d.vqgap}"]`).value;if(!val.trim())return;S.vq.ans[d.vqgap]=val;S.vq.ok[d.vqgap]=x.a.some(a=>normAns(a)===normAns(val));keepY(()=>V.video(S.route.split('/')[1]));return}
 if(d.vsay!=null){const s=v.say[+d.vsay];const box=b.closest('.say-it').querySelector('.pr');return micToggle(b,async(said,wav)=>{const h=pronResultHtml(s,said,wav,null);S.vq.say[d.vsay]=h;box.innerHTML=h},{auto:true,max:20})}
 if('vtask' in d){const out=$('#vtaskOut');return micToggle(b,async(said,wav)=>{if(!said){out.innerHTML=`<div class="err sm">${pick('لم أسمع كلامًا واضحًا، حاول مرة أخرى.','I did not catch that, try again.')}</div>`;return}out.innerHTML=`<div class="xs mut en">“${esc(said)}”</div><div class="mut mt">…</div>`;
  try{const fb=await ai([{role:'user',parts:[{text:`You are Mr. Robinho, a warm English teacher. After watching a video called "${v.title}", your student (level ${startLevel()}, first language ${LLN()}) answered this speaking task by voice: "${v.task[0]}". Transcript (may contain small recognition errors): """${said}"""\nReply briefly:\n✅ Better version: (their answer in natural, correct English, at most 3 sentences)\n💡 Tip: (one short tip in ${LLN()})\n⭐ Score: x/10`}]}],.4);
   out.innerHTML=`<div class="xs mut en">“${esc(said)}”</div><div class="ai mt">${esc(fb)}</div>`;if(S.user){const p=await API.award('speaking','vtask:'+v.id);if(p)bump(p)}}catch(err){out.innerHTML=`<div class="err">${esc(errMsg(err))}</div>`}},{max:60,silence:3500})}});
document.addEventListener('click',e=>{if(e.target.closest('[data-vgo]')){$('#vstop').innerHTML='';try{YTP.playVideo()}catch(x){}}});
/* ---- a video for today on the path page ---- */
function vidTodayCard(){const all=VDB.base.filter(v=>v.quiz);if(!all.length)return '';const lv=startLevel()[0];const pool=all.filter(v=>v.lv[0]===lv);const L=pool.length?pool:all;const v=L[Math.floor(Date.now()/864e5)%L.length];
 return `<a class="card mb vtoday" href="#video/${v.id}"><div class="vthumb sm" style="background-image:url('${vidThumb(v)}')"><span class="vdur en">${vidDur(v.dur)}</span></div><div><div class="xs mut">🎬 ${pick('فيديو النهارده','Video of the day','আজকের ভিডিও')}</div><b class="en">${esc(v.title)}</b><div class="xs mut en">${esc(v.ch)}</div></div></a>`}
/* ---- admin: add videos by link, check links ---- */
async function vidAdmin(){await vidLoadExtra();VDB.extra=VDB.extra||[];const ex=VDB.extra;
 return `<div class="card"><h2>🎬 ${pick('إضافة فيديو','Add a video')}</h2><p class="sm mut">${pick('الزق رابط يوتيوب أو فيسبوك (فيديو عام). العنوان والقناة بيتجابوا لوحدهم من يوتيوب.','Paste a YouTube or public Facebook link. Title and channel are fetched from YouTube.')}</p>
  <div class="col"><input class="inp en" id="vaUrl" placeholder="https://www.youtube.com/watch?v=…"><div class="row"><select class="inp" id="vaCat">${VDB.cats.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('')}</select><select class="inp" id="vaLv">${['A1','A2','B1','B2','C1','C2'].map(l=>`<option>${l}</option>`).join('')}</select></div>
  <input class="inp en" id="vaTitle" placeholder="${pick('العنوان (اختياري)','Title (optional)')}"><div class="row"><input class="inp" id="vaStart" type="number" min="0" placeholder="${pick('يبدأ من ثانية','Start (s)')}" style="max-width:140px"><input class="inp" id="vaEnd" type="number" min="0" placeholder="${pick('ينتهي عند ثانية','End (s)')}" style="max-width:140px"></div>
  <button class="btn pri" data-vadd>${pick('إضافة','Add')}</button><div id="vaMsg" class="sm"></div></div></div>
  <div class="card mt"><div class="row"><h3 style="margin:0">${pick('الفيديوهات اللي أضفتها','Videos you added')} (${ex.length})</h3><span class="sp"></span><button class="btn sm" data-vcheck>${pick('افحص الروابط','Check links')}</button></div><div id="vaCheck" class="sm mt"></div>
  ${ex.map((v,i)=>`<div class="row mt" style="border-top:1px solid var(--line);padding-top:8px"><span class="pill lv lv-${v.lv}">${v.lv}</span><a class="en" href="#video/${v.id}" style="flex:1">${esc(v.title)}</a><span class="xs mut">${esc(vidCatName(v.cat))}</span><button class="btn sm ghost" data-vdel="${i}">${pick('حذف','Delete')}</button></div>`).join('')||`<p class="mut sm">${pick('لسه مفيش.','None yet.')}</p>`}</div>`}
const vidSaveExtra=()=>API.saveSetting('videos',{list:VDB.extra});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-vadd],[data-vdel],[data-vcheck]');if(!b)return;const msg=$('#vaMsg');
 if('vadd' in b.dataset){const p=parseVideoUrl($('#vaUrl').value);if(!p){msg.innerHTML=`<span class="err">${pick('الرابط مش رابط فيديو يوتيوب أو فيسبوك.','Not a YouTube or Facebook video link.')}</span>`;return}
  if(vidAll().some(v=>v.id===p.id)){msg.innerHTML=`<span class="err">${pick('الفيديو ده موجود بالفعل.','Already added.')}</span>`;return}
  b.disabled=true;let title=$('#vaTitle').value.trim(),ch='';if(p.kind==='yt'){try{const j=await (await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(p.url))).json();title=title||j.title;ch=j.author_name}catch(x){}}
  const v={id:p.id,kind:p.kind,url:p.url,short:p.short,cat:$('#vaCat').value,lv:$('#vaLv').value,title:(title||'Video').slice(0,140),ch:(ch||(p.kind==='fb'?'Facebook':'YouTube')).slice(0,80),dur:0,start:+$('#vaStart').value||0,end:+$('#vaEnd').value||0,added:Date.now()};
  VDB.extra=[...(VDB.extra||[]),v];try{await vidSaveExtra();toast(pick('اتضاف ✓','Added ✓'));V.admin('videos')}catch(err){VDB.extra.pop();msg.innerHTML=`<span class="err">${esc(errMsg(err))}</span>`;b.disabled=false}}
 if(b.dataset.vdel!=null){if(!confirm(pick('تحذف الفيديو ده من المنصة؟','Remove this video from the platform?')))return;const i=+b.dataset.vdel,old=VDB.extra.slice();VDB.extra.splice(i,1);try{await vidSaveExtra();V.admin('videos')}catch(err){VDB.extra=old;toast(errMsg(err))}}
 if('vcheck' in b.dataset){const out=$('#vaCheck');out.textContent='…';await ytApi();const vs=vidAll().filter(v=>v.kind!=='fb');const bad=[];const host=document.createElement('div');host.style.cssText='position:fixed;left:-9999px;width:320px';document.body.append(host);
  await Promise.all(vs.map(v=>new Promise(r=>{const d=document.createElement('div');host.append(d);let done=false;const fin=x=>{if(!done){done=true;if(x)bad.push(v);r()}};new YT.Player(d,{videoId:v.id,host:'https://www.youtube-nocookie.com',events:{onReady:()=>fin(false),onError:()=>fin(true)}});setTimeout(()=>fin(false),12000)})));
  host.remove();out.innerHTML=bad.length?`<span class="err">${pick('مش شغالين','Not working')}: ${bad.map(v=>esc(v.title)).join('، ')}</span>`:`<span class="okc">✓ ${pick('كل الفيديوهات شغالة','All videos work')} (${vs.length})</span>`}});
