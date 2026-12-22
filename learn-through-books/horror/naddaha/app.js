'use strict';
const $=id=>document.getElementById(id);
const pages=window.PAGES||[],cues=window.CUES||{};
const n=$('narration');
const ar=x=>Number(x).toLocaleString('ar-EG');
let page=0,sentence=-1,cueList=[],view='cover',currentWord=null,paintFrame=0;
let saved=0;
try{saved=Number(localStorage.getItem('naddaha-page-v1'))||0;}catch{}
saved=Math.max(0,Math.min(pages.length-1,Math.trunc(saved)));
const autoKey='naddaha-auto-advance-v1', autoBox=$('auto-advance');
let continuousStarted=null;
try{if(localStorage.getItem(autoKey)==='off')autoBox.checked=false;}catch{}
autoBox.onchange=()=>{
 try{localStorage.setItem(autoKey,autoBox.checked?'on':'off');}catch{}
 if(!autoBox.checked&&job?.autoNext){job.resume=false;playerLabel();}
};
n.addEventListener('playing',()=>{
 if(view==='reader'&&!n.paused&&n.currentSrc===n.src)continuousStarted={page,url:n.currentSrc};
});
function advanceAfterNarration(){
 const ended=continuousStarted;continuousStarted=null;
 if(!autoBox.checked||document.hidden||view!=='reader'||!n.ended||n.seeking||
    !ended||ended.page!==page||ended.url!==n.currentSrc||n.currentSrc!==n.src||
    page+1>=pages.length||job)return;

 turnPage(page+1,true);
}
const toc=$('toc');
const chapterButtons=pages.map((p,i)=>{
 const b=document.createElement('button');b.type='button';b.textContent=ar(i+1)+' · '+p.ar;b.onclick=()=>{toc.hidden=true;$('tocBtn').setAttribute('aria-expanded','false');turnPage(i)};toc.append(b);return b;
});
function pauseScene(full=false){
 if(job)job.resume=false;
 n.pause();playerLabel();
}
function clearHighlight(){
 if(currentWord){currentWord.removeAttribute('data-speaking');currentWord=null}
 if(sentence>=0)$('story').querySelector('[data-speaking-line]')?.removeAttribute('data-speaking-line');
 sentence=-1;
}
function stopPaint(){if(paintFrame)cancelAnimationFrame(paintFrame);paintFrame=0}
function animatePaint(){
 paintFrame=0;
 if(n.paused||n.ended||view!=='reader')return;
 paintWords();if(!document.hidden)paintFrame=requestAnimationFrame(animatePaint);
}
function runPaint(){if(!paintFrame&&!document.hidden)paintFrame=requestAnimationFrame(animatePaint)}

function layout(){
 const p=pages[page];
 $('folio-number').textContent=ar(page+1);
 $('count').textContent='الصفحة '+ar(page+1)+' من '+ar(pages.length);
 const bar=document.querySelector('.bar');bar.setAttribute('aria-valuenow',String(page+1));bar.firstElementChild.style.width=(page+1)/pages.length*100+'%';
 $('arabic-title').textContent=p.ar;$('page-title').textContent=p.title;
 window.dispatchEvent(new CustomEvent('foliochange',{detail:page}));
 $('translation').textContent=window.TRANSLATIONS?.[page]||'الترجمة مش متاحة دلوقتي.';
 $('status').textContent='';
 $('prev').disabled=page===0;$('next').textContent=page===pages.length-1?'ارجع للغلاف':'الصفحة التالية';
 for(const [i,b] of chapterButtons.entries()){if(i===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 loadVoice();
}
function loadVoice(){
 continuousStarted=null;
 closeWord();stopPaint();pauseScene(true);clearHighlight();
 cueList=cues[track]?.[page]||[];
 const story=$('story');
 if(!cueList.length){const span=document.createElement('span');span.textContent=pages[page].text;story.replaceChildren(span);}
 else{
  const flat=value=>value.trim().replace(/\s+/g,' ');
  let paragraphOffset=0;const paragraphStarts=new Set();
  for(const chunk of pages[page].text.split(/\n\s*\n/)){
   paragraphStarts.add(paragraphOffset);paragraphOffset+=flat(chunk).length+1;
  }
  let charOffset=0;
  const parts=cueList.map(([,text])=>{
   const part=document.createElement('span');part.textContent=text;
   if(charOffset>0&&paragraphStarts.has(charOffset))part.classList.add('paragraph-start');
   charOffset+=flat(text).length+1;
   return part;
  });
  story.replaceChildren();
  parts.forEach((s,i)=>{if(i)story.append(' ');story.append(s);});
 }
 markPhrase(story,pages[page]);
 loadTrack();
}
function show(i,focus=true){
 if(!pages.length){$('cover-status').textContent='النص ما اتحمّلش. حاول تحدّث الصفحة.';return;}
 page=Math.max(0,Math.min(pages.length-1,Math.trunc(i)));view='reader';$('cover').hidden=true;$('reader').hidden=false;layout();
 saved=page;
 try{localStorage.setItem('naddaha-page-v1',String(page));}catch{}
 if(focus){$('page-title').focus({preventScroll:true}); $('reader').scrollIntoView({block:'start',behavior:'instant'});}
}
function cover(){
 continuousStarted=null;
 view='cover';closeWord();stopPaint();clearHighlight();pauseScene(true);clearPending();mediaId++;n.removeAttribute('src');n.load();window.dispatchEvent(new Event('foliocover'));$('reader').hidden=true;$('cover').hidden=false;
 $('start').textContent=page>0?'كمّل الاستماع من صفحة '+ar(page+1):'افتح واستمع';
 window.scrollTo({top:0,behavior:'instant'});
}
$('start').onclick=()=>{show(saved||page);playTrack();};
$('read-only-start').onclick=()=>show(saved||page);
if(saved)$('start').textContent='كمّل الاستماع من صفحة '+ar(saved+1);
$('coverBtn').onclick=cover;document.querySelector('.mark').onclick=e=>{e.preventDefault();cover()};
$('tocBtn').onclick=()=>{toc.hidden=!toc.hidden;$('tocBtn').setAttribute('aria-expanded',String(!toc.hidden));if(!toc.hidden)chapterButtons[page].focus()};
$('prev').onclick=()=>turnPage(page-1);
$('next').onclick=()=>page===pages.length-1?cover():turnPage(page+1);
const trackKeys=['dry','cinema'], trackKey='naddaha-audio-v1', modeButtons=[...document.querySelectorAll('[data-track]')];
const trackNames={dry:'صوت بس',cinema:'سينمائي'};
let track='cinema', job=null, loadTimer=0, mediaId=0, currentUrl='';
try{const prior=localStorage.getItem(trackKey);if(trackKeys.includes(prior))track=prior}catch{}
const newCast=new URLSearchParams(location.search).get('cast')!=='old';
const originalTrack=()=>track+'-'+String(page+1).padStart(2,'0')+'.mp3?v='+(track==='cinema'&&page===2?'steps2':'naddaha1');
const expectedUrl=()=>new URL('audio/'+(newCast&&[6,7,9,11].includes(page)?'fantine-'+track+'-'+String(page+1).padStart(2,'0')+'.mp3?v=1':originalTrack()),document.baseURI).href;
function markTrack(){
 for(const b of modeButtons)b.setAttribute('aria-pressed',String(b.dataset.track===track));
}
function playerLabel(){
 const b=$('read');
 b.textContent=job?(job.resume?'أوقف التحميل':'تشغيل'):!n.paused?'وقّف':n.ended?'إعادة':n.currentTime>0?'كمّل':'تشغيل';
}
function clearPending(){
 if(loadTimer)clearTimeout(loadTimer);
 loadTimer=0;job=null;
}
function playTrack(autoNext=false){
 const id=mediaId;
 setMode(true);n.playbackRate=Number($('rate').value);
 if(n.ended)n.currentTime=0;
 Promise.resolve(n.play()).catch(error=>{
  if(id!==mediaId||view!=='reader')return;
  playerLabel();
  continuousStarted=null;
  $('status').textContent=autoNext?'الصفحة الجديدة مفتوحة. اضغط «تشغيل» عشان تكمل.':error?.name==='NotAllowedError'?(n.currentTime>0?'اضغط «كمّل» عشان تبدأ من نفس المكان.':'الصوت جاهز. اضغط «تشغيل» عشان يبدأ.'):n.currentTime>0?'الصوت مستني ضغطة. اضغط «كمّل» عشان تبدأ من نفس المكان.':'الصوت ما اشتغلش دلوقتي. جرّب تاني أو كمّل قراءة.';
 });
}
function trackFailure(request){
 if(job!==request||request.id!==mediaId)return;
 clearPending();n.pause();
 const previous=request.fallback;
 if(previous&&previous!==track){
  track=previous;markTrack();cueList=cues[track]?.[page]||cueList;
  loadTrack(request.time,false,null,'الصوت اللي اخترته مش متاح دلوقتي. رجّعناك للوضع اللي كنت عليه؛ اضغط «كمّل».');
  return;
 }
 playerLabel();$('seek').disabled=true;
 $('status').textContent='ملف الصوت ما اتحمّلش. جرّب تشغيله تاني أو كمّل قراءة.';
}
function loadTrack(time=0,resume=false,fallback=null,notice=''){
 continuousStarted=null;clearPending();++mediaId;n.pause();currentUrl=expectedUrl();
 const request={id:mediaId,url:currentUrl,time:Math.max(0,time),resume:!!resume,fallback,notice};
 job=request;
 $('seek').disabled=true;
 if(!time){$('seek').value=0;$('time').textContent='0:00 / 0:00';}
 $('status').textContent=notice||(time>0?'بنبدّل الصوت عند نفس الثانية…':'');
 playerLabel();
 loadTimer=setTimeout(()=>trackFailure(request),12000);
 n.src=request.url;
 n.load();
}
function loadSettled(){
 const request=job;
 if(!request||request.id!==mediaId||n.currentSrc!==request.url||!Number.isFinite(n.duration)||n.duration<=0)return;
 clearPending();
 try{n.currentTime=Math.min(request.time,Math.max(0,n.duration-.05));}catch{}
 n.playbackRate=Number($('rate').value);
 $('status').textContent=request.notice;
 try{localStorage.setItem(trackKey,track)}catch{}
 updateTime();playerLabel();
 if(n.currentTime>0)paintWords();
 if(request.resume&&view==='reader'&&(!request.autoNext||autoBox.checked))playTrack(request.autoNext);
}
function chooseTrack(next){
 if(!trackKeys.includes(next)||next===track)return;
 const prev=job?.fallback||track;
 const time=job?.time??n.currentTime;
 const resume=job?.resume??(!n.paused&&!n.ended);
 track=next;markTrack();cueList=cues[track]?.[page]||cueList;
 if(view==='reader')loadTrack(time,resume,prev);
}
for(const b of modeButtons)b.onclick=()=>chooseTrack(b.dataset.track);
markTrack();
$('rate').onchange=()=>{n.playbackRate=Number($('rate').value)};
$('read').onclick=()=>{
 if(job){
  job.autoNext=false;job.resume=!job.resume;
  if(job.resume)setMode(true);
  playerLabel();
  return;
 }
 if(!n.paused){continuousStarted=null;n.pause();return}
 if(n.error||n.readyState===0){
  loadTrack(n.currentTime,true);
  setMode(true);
  return;
 }
 $('status').textContent='';
 playTrack();
};
n.onplay=()=>{if(!job){playerLabel();paintWords();runPaint()}};
n.onpause=()=>{stopPaint();playerLabel()};
n.onended=()=>{stopPaint();playerLabel();clearHighlight();updateTime();advanceAfterNarration()};

const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function updateTime(){
 if(job||n.currentSrc!==currentUrl||!Number.isFinite(n.duration)||n.duration<=0)return;
 const seek=$('seek');seek.disabled=false;seek.max=n.duration;seek.value=n.currentTime;
 $('time').textContent=stamp(n.currentTime)+' / '+stamp(n.duration);
}
n.onloadedmetadata=loadSettled;
n.addEventListener('error',()=>{
 if(job&&n.error&&(n.currentSrc===job.url||(!n.currentSrc&&n.src===job.url)))trackFailure(job);
 else if(n.error&&n.currentSrc===currentUrl){$('seek').disabled=true;$('status').textContent='الصوت وقف. اضغط تشغيل للمحاولة من نفس المكان.'}
});
$('seek').oninput=e=>{if(Number.isFinite(n.duration)){const t=Number(e.target.value);if(t>=n.duration-.30)continuousStarted=null;n.currentTime=t}};
function paintWords(){
 if(!cueList.length||job||n.ended||view!=='reader'){clearHighlight();return}
 const time=n.currentTime||0;
 let i=cueList.length-1;while(i>0&&cueList[i][0]>time)i--;
 const row=$('story').children[i];if(!row)return;
 if(i!==sentence){clearHighlight();sentence=i;row.setAttribute('data-speaking-line','')}
 const parts=row.children;if(!parts.length)return;
 const start=cueList[i][0],end=cueList[i+1]?.[0]??n.duration;
 const progress=end>start?Math.max(0,Math.min(.999,(time-start)/(end-start))):0;
 const limit=Number(row.dataset.weight)||parts.length;
 const position=progress*limit;
 let index=0;while(index<parts.length-1&&Number(parts[index].dataset.end)<position)index++;
 const word=parts[index];
 if(currentWord!==word){currentWord?.removeAttribute('data-speaking');currentWord=word;word.setAttribute('data-speaking','');}
}
n.ontimeupdate=()=>{updateTime();if(!n.paused||n.seeking)paintWords()};
n.onseeked=()=>{if(n.currentTime>0)paintWords();else clearHighlight()};
n.addEventListener('playing',runPaint);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPaint();else if(!n.paused)runPaint()});
window.addEventListener('pagehide',()=>{continuousStarted=null;pauseScene(false)});

if(new URLSearchParams(location.search).get('from')==='shelf'){document.getElementById('back-to-shelf').hidden=false;const badge=document.getElementById('private-label');if(badge)badge.hidden=true;}

const vocabulary=pages.flatMap((p,i)=>[...(p.phrase?[{id:i,phrase:p.phrase,meaning:p.meaning,page:i}]:[]),...(window.EXTRA_VOCAB?.[i]||[]).map(([phrase,meaning],j)=>({id:100+i*10+j,phrase,meaning,page:i}))]);
const glossary=new Map(vocabulary.map(v=>[v.id,v]));
for(const exp of window.StudyPack?.expressions||[]){
 const id='exp:'+exp.phrase.toLowerCase().replaceAll('’',"'");
 glossary.set(id,{id,phrase:exp.phrase,meaning:exp.ar,page:exp.page-1});
}
for(const [word,[meaning,ipa]] of Object.entries(window.BookWordGlossary||{})){glossary.set(word,{id:word,phrase:word,meaning,ipa})}
for(const [word,meaning] of Object.entries(window.HorrorWordArabic||{})){const existing=glossary.get(word);glossary.set(word,{id:word,phrase:word,meaning,ipa:existing?.ipa})}


for(const [index,entries] of Object.entries(window.NaddahaContext||{})){for(const [phrase,meaning] of Object.entries(entries)){const id='ctx:'+index+':'+phrase;glossary.set(id,{id,phrase,meaning})}}
let words=[];
try{const a=JSON.parse(localStorage.getItem('naddaha-words-v1'));if(Array.isArray(a)) words=a.filter(v=>glossary.has(v))}catch{}
const counter=()=>{$('saved-count').textContent=ar(words.length)};
counter();
function setMode(listen){
 $('mode-read').setAttribute('aria-pressed',String(!listen));
 $('mode-listen').setAttribute('aria-pressed',String(listen));
 if(!listen)pauseScene();
}
$('mode-read').onclick=()=>setMode(false);
$('mode-listen').onclick=()=>{setMode(true);if(n.paused)$('read').click()};
$('translate').onclick=()=>{
 const show=$('translation').hidden;$('translate').setAttribute('aria-pressed',String(show));$('translation').hidden=!show;
};
function theme(light){
 const b=$('theme'),label=light?'ورق غامق':'ورق فاتح';
 document.documentElement.classList.toggle('light',light);b.setAttribute('aria-pressed',String(light));b.setAttribute('aria-label',label);b.title=label;b.firstElementChild.textContent=light?'☾':'☀'
}
let font=0;
try{theme(localStorage.getItem('naddaha-light-v1')==='1');font=Number(localStorage.getItem('naddaha-type-v1'))||0}catch{}
function resize(delta=0){font=Math.min(4,Math.max(-1,font+delta));$('reader').style.setProperty('--type-step',font*.115+'rem');$('font-smaller').disabled=font===-1;$('font-larger').disabled=font===4;try{localStorage.setItem('naddaha-type-v1',font)}catch{}}
resize();$('font-smaller').onclick=()=>resize(-1);$('font-larger').onclick=()=>resize(1);
$('theme').onclick=()=>{const next=!document.documentElement.classList.contains('light');theme(next);try{localStorage.setItem('naddaha-light-v1',Number(next))}catch{}};
function openStudy(title){
 $('study-title').textContent=title;$('study-body').replaceChildren();const d=$('study-dialog');if(!d.open)d.showModal();return $('study-body');
}
function toggleSaved(id){
 if(!glossary.has(id))return false;
 const next=words.includes(id)?words.filter(k=>k!==id):[...words,id];
 try{localStorage.setItem('naddaha-words-v1',JSON.stringify(next));words=next;counter();return true}catch{return false}
}
function localMeaning(item){
 const L=window.BookLang;if(!L)return item.meaning;
 const id=String(item.id),ctx=id.startsWith('ctx:')?'naddaha:'+id.slice(4):'';
 return L.meaning(ctx?id.slice(id.indexOf(':',4)+1):item.phrase,item.meaning,ctx)||item.meaning;
}
function gloss(parent,i,withSave=false){
 const p=glossary.get(i),row=document.createElement('section'),name=document.createElement('strong'),definition=document.createElement('p');
 row.className='gloss';name.dir='ltr';name.lang='en';name.textContent=p.phrase;definition.textContent=localMeaning(p);window.BookLang?.mark(definition);
 row.append(name);
 if(p.ipa){const ipa=document.createElement('small');ipa.dir='ltr';ipa.textContent=' /'+p.ipa+'/';row.append(ipa)}
 row.append(definition);
 if(withSave){
  // Browser voices are optional: only offer a device-local English voice.
  const pronounce=document.createElement('button');pronounce.textContent='اسمع التعبير';
  const localVoice=()=>window.speechSynthesis?.getVoices?.().find(v=>v.localService&&/^en(?:[-_]|$)/i.test(v.lang));
  pronounce.hidden=!localVoice();
  pronounce.onclick=()=>{const voice=localVoice();if(!voice)return;pauseScene();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(p.phrase);u.voice=voice;u.lang=voice.lang;u.rate=.85;speechSynthesis.speak(u)};
  const save=document.createElement('button');save.textContent=words.includes(i)?'احذف من مراجعتي':'احفظ في مراجعتي';
  save.onclick=()=>{
   save.textContent=toggleSaved(i)?(words.includes(i)?'احذف من مراجعتي':'احفظ في مراجعتي'):'الحفظ مش متاح في المتصفح ده';
  };
  row.append(pronounce,save)
 }
 parent.append(row);
}
let wordAnchor=null;
function closeWord(restore=false){
 $('word-tip').hidden=true;
 if(wordAnchor){
  wordAnchor.setAttribute('aria-expanded','false');
  if(restore&&wordAnchor.isConnected)wordAnchor.focus({preventScroll:true});
 }
 wordAnchor=null;
}
function positionWord(){
 const panel=$('word-tip');if(panel.hidden||!wordAnchor)return;
 const word=wordAnchor.getBoundingClientRect(), vw=document.documentElement.clientWidth, vh=window.visualViewport?.height||window.innerHeight;
 if(word.bottom<4||word.top>vh-4){closeWord();return}
 const w=panel.offsetWidth,h=panel.offsetHeight, player=$('player').getBoundingClientRect();
 const bottom=Math.max(120,Math.min(vh-8,player.top>word.bottom?player.top-8:vh-8));
 panel.style.left=Math.round(Math.max(8,Math.min(vw-w-8,(word.left+word.right-w)/2)))+'px';
 panel.style.top=Math.round(Math.max(8,Math.min(vh-h-8,word.bottom+h+8<=bottom?word.bottom+7:word.top-h-7)))+'px';
}
function openWord(anchor,key,related,keyboard){
 if(wordAnchor===anchor){closeWord(keyboard);return}
 closeWord();const panel=$('word-tip'), body=$('word-tip-body');
 const value=window.NaddahaContext?.[page]?.[key];const item=value?{id:'ctx:'+page+':'+key,phrase:anchor.textContent,meaning:value}:glossary.get(key)||related;if(value)glossary.set(item.id,item);
 $('word-tip-title').textContent=anchor.textContent;body.replaceChildren();
 wordAnchor=anchor;anchor.setAttribute('aria-expanded','true');
 if(item)gloss(body,item.id,true);
 else body.textContent='المعنى مش متاح هنا. افتح ترجمة الصفحة علشان تشوف سياق الكلمة.';
 if(related&&related.id!==item?.id){
  const context=document.createElement('details'),summary=document.createElement('summary'),note=document.createElement('p');
  summary.textContent='معناها جوّه التعبير';note.textContent=related.phrase+' · '+localMeaning(related);note.dir='auto';
  context.append(summary,note);context.addEventListener('toggle',positionWord);body.append(context);
 }
 panel.hidden=false;positionWord();if(keyboard)$('word-tip-close').focus({preventScroll:true});
}
$('word-tip-close').onclick=()=>closeWord(true);
document.addEventListener('pointerdown',e=>{if(wordAnchor&&!e.target.closest('#word-tip')&&!e.target.closest('#story .word'))closeWord()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&wordAnchor){e.preventDefault();closeWord(true)}});
window.addEventListener('scroll',positionWord,{passive:true});
window.addEventListener('resize',positionWord);
window.visualViewport?.addEventListener('resize',positionWord);
function markPhrase(story,p){
 const parts=[...story.children], selected=vocabulary.filter(w=>pages[w.page]===p);
 for(const part of parts){
  const text=part.textContent, lower=text.toLowerCase().replaceAll('’',"'");
  const phrases=selected.flatMap(w=>{const i=lower.indexOf(w.phrase.toLowerCase().replaceAll('’',"'"));return i<0?[]:[{i,end:i+w.phrase.length,value:w}]});
  const matches=[...text.matchAll(/[a-z]+(?:[’'][a-z]+)*/gi)];
  if(!matches.length)continue;
  part.replaceChildren();let start=0,weight=0;
  for(const m of matches){
   const key=m[0].toLowerCase().replaceAll('’',"'"), rel=phrases.find(x=>m.index>=x.i&&m.index<x.end)?.value;
   const term=document.createElement('button');term.type='button';term.className='word'+(rel?' key-word':'');term.textContent=m[0];
   weight+=Math.max(2,Math.pow(m[0].length,.8));term.dataset.end=weight;
   term.setAttribute('aria-haspopup','dialog');term.setAttribute('aria-expanded','false');
   term.onclick=e=>openWord(term,key,rel,e.detail===0);
   part.append(text.slice(start,m.index),term);start=m.index+m[0].length;
  }
  part.append(text.slice(start));part.dataset.weight=weight;
 }
}
$('review').onclick=()=>{const b=openStudy('مراجعتي'); if(!words.length)b.textContent='لسه ما حفظتش تعبيرات من الكتاب ده.';else words.forEach(i=>gloss(b,i,true))};

function turnPage(i,autoNext=false){
 const resume=autoNext||(job?.resume??(!n.paused&&!n.ended));
 show(i);if(job){job.resume=resume;job.autoNext=autoNext;}
 playerLabel();
}
for(const button of document.querySelectorAll('[data-scene-page]')){
 button.onclick=()=>show(Number(button.dataset.scenePage)-1);
}
$('jump-guide').onclick=()=>{
 if(!pages.length){show(0);return;}
 show(saved,false);
 const note=document.querySelector('.scene-guide');
 note.open=true;note.querySelector('summary').focus({preventScroll:true});note.scrollIntoView({block:'start',behavior:'instant'});
};
