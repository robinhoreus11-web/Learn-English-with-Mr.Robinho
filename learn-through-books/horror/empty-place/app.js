'use strict';
const $=id=>document.getElementById(id);
const pages=window.PAGES,cues=window.CUES||{};
const n=$('narration'), ambient=$('ambient-audio');
const ar=x=>Number(x).toLocaleString('ar-EG');
let page=0,sentence=-1,cueList=[],view='cover',currentWord=null,paintFrame=0;
let saved=0;
try{saved=Number(localStorage.getItem('empty-place-page-v1'))||0;}catch{}
saved=Math.max(0,Math.min(14,saved));
const autoKey='empty-place-auto-advance-v1', autoBox=$('auto-advance');
let continuousStarted=null, playRequest=0, waitingPlay=0;
function cancelReadRequest(){
 ++playRequest;
 if(waitingPlay){waitingPlay=0;$('read').textContent=n.currentTime>0?'كمّل':'تشغيل';}
}
try{if(localStorage.getItem(autoKey)==='off')autoBox.checked=false;}catch{}
autoBox.onchange=()=>{
 try{localStorage.setItem(autoKey,autoBox.checked?'on':'off');}catch{}

};
n.addEventListener('playing',()=>{
 if(view==='reader'&&!n.paused&&n.currentSrc===n.src)continuousStarted={page,url:n.currentSrc};
});
function advanceAfterNarration(){
 const ended=continuousStarted;continuousStarted=null;
 if(!autoBox.checked||document.hidden||view!=='reader'||!n.ended||n.seeking||
    !ended||ended.page!==page||ended.url!==n.currentSrc||n.currentSrc!==n.src||
    page+1>=pages.length)return;

 turnPage(page+1,true);
}
const toc=$('toc');
const chapterButtons=pages.map((p,i)=>{
 const b=document.createElement('button');b.type='button';b.textContent=ar(i+1)+' · '+p.ar;b.onclick=()=>{toc.hidden=true;$('tocBtn').setAttribute('aria-expanded','false');turnPage(i)};toc.append(b);return b;
});
function pauseScene(full=false){
 cancelReadRequest();recastTransport.cancelResume();
 n.pause();stopAmbient();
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
 refreshAmbient();$('translation').textContent=window.TRANSLATIONS[page];
 $('status').textContent='';
 $('prev').disabled=page===0;$('next').textContent=page===14?'ارجع للغلاف':'الصفحة التالية';
 for(const [i,b] of chapterButtons.entries()){if(i===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 loadVoice();
}
const fxRow=$('cinema-level-wrap'),fxLevel=$('cinema-level'),fxNumber=$('cinema-level-value'),fxInfo=$('cinema-level-info');
const canMixFx=typeof window.CinemaFX==='function'&&!!(window.AudioContext||window.webkitAudioContext);
let fxBinding=null;
const failedFx=new Set(), fxKey=(idx,voice)=>idx+':'+voice;
function fxPath(idx){return 'audio/fx-'+String(idx+1).padStart(2,'0')+'.mp3?v=effects1';}
function hasFxStem(idx,voice){
 return canMixFx&&voice==='recast'&&true&&!failedFx.has(fxKey(idx,voice));
}
function useBakedFx(idx,voice){return !hasFxStem(idx,voice)&&Number(fxLevel.value)===50;}
function showFxUnavailable(idx,voice){
 const baked=useBakedFx(idx,voice);
 fxLevel.disabled=true;fxNumber.textContent=baked?'٥٠٪':'٠٪';
 fxLevel.setAttribute('aria-valuetext',baked?'٥٠٪':'٠٪');
 fxInfo.textContent=baked?'المؤثرات على المستوى الوسطي. التحكم المستقل مش متاح هنا دلوقتي.':'المؤثرات ما اتحمّلتش. صوت الراوية لسه شغّال.';
}
const fx=canMixFx?new window.CinemaFX(n,{onState:state=>{
 if(!fxBinding||view!=='reader')return;
 if(state==='ready'){fxInfo.textContent='';fxLevel.disabled=false;return;}
 if(state==='loading'){fxInfo.textContent='بيحمّل المؤثرات…';return;}
 if(state==='unavailable'){
  const binding=fxBinding;
  Promise.resolve().then(()=>{
   if(fxBinding!==binding||view!=='reader'||failedFx.has(binding.key))return;
   failedFx.add(binding.key);
   if(useBakedFx(page,$('voice').value))recastTransport.restoreBaked();
   else{fxBinding=null;fx.reset();showFxUnavailable(page,$('voice').value);}
  });
 }
}}):null;
function updateFxValue(){
 const v=Number(fxLevel.value), label=ar(v)+'٪';
 fxNumber.textContent=label;fxLevel.setAttribute('aria-valuetext',label);fx?.setLevel(v);
}
fxLevel.addEventListener('input',()=>{fx?.unlock();updateFxValue();});
function fxTrack(info){
 const display=!!info&&info.cinema&&info.voice==='recast';
 fxBinding=null;fx?.reset();fxRow.hidden=!display;fxInfo.textContent='';
 if(!display){fxLevel.disabled=true;return;}
 const available=hasFxStem(info.page,info.voice);
 fxLevel.disabled=!available;
 if(!available){showFxUnavailable(info.page,info.voice);return;}
 fxBinding={key:fxKey(info.page,info.voice)};
 updateFxValue();
 fx.setScene(fxPath(info.page),{maxGain:2,expectedSrc:info.url});
}
const recastTransport=window.RecastTransport({
 onTrack:fxTrack,onGesture:()=>{if(hasFxStem(page,$('voice').value))fx?.unlock();},
 stageMedia:location.hostname==='robinhoreus11-web.github.io'?false:undefined,
 audio:n, root:$('recast-controls'), note:$('recast-note'), buttons:[...document.querySelectorAll('[data-recast-track]')],
 key:'empty-place-cinema-v1', page:()=>page, voice:()=>$('voice').value, noEffects:()=>false,
 active:()=>view==='reader', wasPlaying:()=>continuousStarted?.page===page&&continuousStarted?.url===n.src,
 mediaURL:(idx,voice,cinema)=>'audio/'+(cinema&&useBakedFx(idx,voice)?'cinema':voice)+'-'+String(idx+1).padStart(2,'0')+'.mp3'+(voice==='recast'?'?v=private-cast-02101bf74e2c':'?v=cast2'),
 beforeSwitch:()=>{cancelReadRequest();continuousStarted=null;$('seek').disabled=true;stopAmbient()},
 resume:async()=>{n.playbackRate=Number($('rate').value);await n.play()},
 playRejected:()=>{$('status').textContent='اضغط «تشغيل» عشان تكمل الاستماع.';}
});
function loadVoice(){
 continuousStarted=null;
 closeWord();stopPaint();pauseScene(true);clearHighlight();breathDuck=false;setLevel();
 const voice=$('voice').value;
 cueList=cues[voice]?.[page]||[];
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
 $('seek').value=0;$('seek').disabled=true; $('time').textContent='0:00 / 0:00';
 recastTransport.begin();if(recastTransport.metadataReady())updateTime();refreshAmbient();
 n.playbackRate=Number($('rate').value);
 $('read').textContent='تشغيل';
}
function show(i,focus=true){
 page=Math.max(0,Math.min(14,i));view='reader';$('cover').hidden=true;$('reader').hidden=false;layout();
 saved=page;
 try{localStorage.setItem('empty-place-page-v1',String(page));}catch{}
 if(focus){$('page-title').focus({preventScroll:true}); $('reader').scrollIntoView({block:'start',behavior:'instant'});}
}
function cover(){
 continuousStarted=null;
 recastTransport.reset();
 view='cover';closeWord();stopPaint();clearHighlight();pauseScene(true);window.dispatchEvent(new Event('foliocover'));$('reader').hidden=true;$('cover').hidden=false;
 $('start').textContent=page>0?'كمّل الاستماع من صفحة '+ar(page+1):'افتح واستمع';
 window.scrollTo({top:0,behavior:'instant'});
}
$('start').onclick=()=>{show(saved||page);playNarration();};
$('read-only-start').onclick=()=>show(saved||page);
if(saved)$('start').textContent='كمّل الاستماع من صفحة '+ar(saved+1);
$('coverBtn').onclick=cover;document.querySelector('.mark').onclick=e=>{e.preventDefault();cover()};
$('tocBtn').onclick=()=>{toc.hidden=!toc.hidden;$('tocBtn').setAttribute('aria-expanded',String(!toc.hidden));if(!toc.hidden)chapterButtons[page].focus()};
$('prev').onclick=()=>turnPage(page-1);
$('next').onclick=()=>page===14?cover():turnPage(page+1);
const narratorKey='empty-place-narrator-v2';
try{const prior=localStorage.getItem(narratorKey);if(['recast','nicole','empty-place'].includes(prior))$('voice').value=prior;}catch{}
$('voice').onchange=()=>{
 try{localStorage.setItem(narratorKey,$('voice').value)}catch{}
 const playing=!n.paused;loadVoice();
 if(playing)$('read').click();
};
$('rate').onchange=()=>{n.playbackRate=Number($('rate').value)};
async function playNarration(autoNext=false){
 const requestedPage=page;
 if(waitingPlay){cancelReadRequest();recastTransport.cancelResume();return}
 if(recastTransport.stopPendingPlay()){continuousStarted=null;$('read').textContent='كمّل';return}
 if(!n.paused){recastTransport.cancelResume();continuousStarted=null;n.pause();return}
 setMode(true);
 if(recastTransport.cinematic()&&hasFxStem(page,$('voice').value))fx?.unlock();
 if(recastTransport.sourcePending()){
  const request=++playRequest; waitingPlay=request;$('read').textContent='إلغاء التشغيل';
  const ready=await recastTransport.awaitSource();
  if(request!==playRequest||waitingPlay!==request)return;
  waitingPlay=0;$('read').textContent='تشغيل';
  if(!ready||requestedPage!==page||view!=='reader')return;
 }
 if(!n.getAttribute('src'))return;
 const requestedSource=n.src;
 if(!recastTransport.recast()&&selectedBackground!=='off')enableMix();if(n.ended){n.currentTime=0}
 n.playbackRate=Number($('rate').value);
 try{await n.play();}catch(error){if(requestedPage!==page||requestedSource!==n.src||view!=='reader')return;continuousStarted=null;
  $('status').textContent=autoNext?'الصفحة الجديدة مفتوحة. اضغط «تشغيل» عشان تكمل.':error?.name==='NotAllowedError'?'الصوت جاهز. اضغط «تشغيل» عشان يبدأ.':'الصوت ما اشتغلش دلوقتي. جرّب تاني أو كمّل قراءة.';}
}
$('read').onclick=()=>playNarration();
n.onplay=()=>{$('read').textContent='وقّف';paintWords();runPaint()};
n.onpause=()=>{stopPaint();$('read').textContent=n.currentTime>0&&!n.ended?'كمّل':'تشغيل';stopAmbient()};
n.onended=()=>{stopPaint();$('read').textContent='إعادة';clearHighlight();updateTime();stopAmbient();advanceAfterNarration()};
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function updateTime(){
 if(!Number.isFinite(n.duration)||n.duration<=0)return;
 const seek=$('seek');seek.disabled=false;seek.max=n.duration;seek.value=n.currentTime;
 $('time').textContent=stamp(n.currentTime)+' / '+stamp(n.duration);
}
n.onloadedmetadata=()=>{if(recastTransport.ready())updateTime()};
n.addEventListener('error',()=>{
 if(recastTransport.error())return;
 if(view==='reader'&&n.error&&n.currentSrc===n.src)$('status').textContent='الصوت مش متاح دلوقتي. جرّب صوت تاني أو كمّل قراءة.';
});
n.addEventListener('error',stopAmbient);
$('seek').oninput=e=>{if(Number.isFinite(n.duration)){const t=Number(e.target.value);if(t>=n.duration-.30)continuousStarted=null;n.currentTime=t}};
function paintWords(){
 if(!cueList.length||n.ended||view!=='reader'){clearHighlight();return}
 const time=n.currentTime||0;
 const nextDuck=page===12&&time>=(window.emptyPlaceBreathFade?.[$('voice').value]??36.95);if(nextDuck!==breathDuck){breathDuck=nextDuck;setLevel()}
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
n.addEventListener('playing',()=>{runPaint();startAmbient()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPaint();else if(!n.paused)runPaint()});
window.addEventListener('pagehide',()=>{continuousStarted=null;pauseScene(false)});

if(new URLSearchParams(location.search).get('from')==='shelf'){document.getElementById('back-to-shelf').hidden=false;const badge=document.getElementById('private-label');if(badge)badge.hidden=true;}

const vocabulary=pages.flatMap((p,i)=>[{id:i,phrase:p.phrase,meaning:p.meaning,page:i},...window.EXTRA_VOCAB[i].map(([phrase,meaning],j)=>({id:100+i*10+j,phrase,meaning,page:i}))]);
const glossary=new Map(vocabulary.map(v=>[v.id,v]));
for(const exp of window.StudyPack?.expressions||[]){
 const id='exp:'+exp.phrase.toLowerCase().replaceAll('’',"'");
 glossary.set(id,{id,phrase:exp.phrase,meaning:exp.ar,page:exp.page-1});
}
for(const [word,[meaning,ipa]] of Object.entries(window.BookWordGlossary||{})){glossary.set(word,{id:word,phrase:word,meaning,ipa})}
for(const [word,meaning] of Object.entries(window.HorrorWordArabic||{})){const existing=glossary.get(word);glossary.set(word,{id:word,phrase:word,meaning,ipa:existing?.ipa})}


for(const [index,entries] of Object.entries(window.EPContext||{})){for(const [phrase,meaning] of Object.entries(entries)){const id='ctx:'+index+':'+phrase;glossary.set(id,{id,phrase,meaning})}}
let words=[];
try{const a=JSON.parse(localStorage.getItem('empty-place-words-v1'));if(Array.isArray(a)) words=a.filter(v=>glossary.has(v))}catch{}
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
try{theme(localStorage.getItem('empty-place-light-v1')==='1');font=Number(localStorage.getItem('empty-place-type-v1'))||0}catch{}
function resize(delta=0){font=Math.min(4,Math.max(-1,font+delta));$('reader').style.setProperty('--type-step',font*.115+'rem');$('font-smaller').disabled=font===-1;$('font-larger').disabled=font===4;try{localStorage.setItem('empty-place-type-v1',font)}catch{}}
resize();$('font-smaller').onclick=()=>resize(-1);$('font-larger').onclick=()=>resize(1);
$('theme').onclick=()=>{const next=!document.documentElement.classList.contains('light');theme(next);try{localStorage.setItem('empty-place-light-v1',Number(next))}catch{}};
function openStudy(title){
 $('study-title').textContent=title;$('study-body').replaceChildren();const d=$('study-dialog');if(!d.open)d.showModal();return $('study-body');
}
function toggleSaved(id){
 if(!glossary.has(id))return false;
 const next=words.includes(id)?words.filter(k=>k!==id):[...words,id];
 try{localStorage.setItem('empty-place-words-v1',JSON.stringify(next));words=next;counter();return true}catch{return false}
}
function localMeaning(item){
 const L=window.BookLang;if(!L)return item.meaning;
 const id=String(item.id),ctx=id.startsWith('ctx:')?'empty:'+id.slice(4):'';
 return L.meaning(ctx?id.slice(id.indexOf(':',4)+1):item.phrase,item.meaning,ctx)||item.meaning;
}
function gloss(parent,i,withSave=false){
 const p=glossary.get(i),row=document.createElement('section'),name=document.createElement('strong'),definition=document.createElement('p');
 row.className='gloss';name.dir='ltr';name.lang='en';name.textContent=p.phrase;definition.textContent=localMeaning(p);window.BookLang?.mark(definition);
 row.append(name);
 if(p.ipa){const ipa=document.createElement('small');ipa.dir='ltr';ipa.textContent=' /'+p.ipa+'/';row.append(ipa)}
 row.append(definition);
 if(withSave){
  const pronounce=document.createElement('button');pronounce.textContent='اسمع التعبير';pronounce.hidden=!('speechSynthesis' in window);
  pronounce.onclick=()=>{pauseScene();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(p.phrase);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)};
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
 const value=window.EPContext?.[page]?.[key];const item=value?{id:'ctx:'+page+':'+key,phrase:anchor.textContent,meaning:value}:glossary.get(key)||related;if(value)glossary.set(item.id,item);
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
let breathDuck=false;
let selectedBackground='horror', paperOn=false, gain=null, mix=null, bed=null, bedChoice='', pending=null, stampMix=0;
const bufferCache=new Map();
const backgroundKey='empty-place-background-v1';
try{const prior=localStorage.getItem(backgroundKey);if(['off','horror','storm'].includes(prior))selectedBackground=prior;}catch{}
const ambientButtons=[...document.querySelectorAll('[data-background]')],paperAudio=$('paper-audio'), slider=$('ambient-volume');
const ambientStatus=$('ambient-status');
function setLevel(){
 const value=Number(slider.value),level=breathDuck?0:value/100;
 $('volume-text').textContent=ar(value)+'٪';
 if(gain)gain.gain.setTargetAtTime(level,mix.currentTime,.045);
 ambient.volume=level;
}
function enableMix(){
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!mix&&AC){try{
  const ctx=new AC(),node=ctx.createGain();node.connect(ctx.destination);mix=ctx;gain=node;setLevel();
 }catch{}}
 if(mix&&mix.state!=='running')mix.resume().catch(()=>{});
}
function stopAmbient(){
 stampMix++;pending=null;bedChoice='';
 if(bed){try{bed.stop()}catch{};bed.disconnect();bed=null}
 ambient.pause();
 if(ambientStatus.textContent==='شغّالة مع السرد.'||ambientStatus.textContent==='الخلفية بتتحمّل…')ambientStatus.textContent=selectedBackground==='off'?'':'الخلفية هتبدأ مع السرد.';
}
function refreshAmbient(){
 $('legacy-background').hidden=recastTransport.recast();
 recastTransport.controls();

 ambientButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.background===selectedBackground)));
 slider.disabled=selectedBackground==='off';
 ambientStatus.textContent=recastTransport.recast()||selectedBackground==='off'?'':'الخلفية هتبدأ مع السرد.';
}
async function startAmbient(){
 const choice=selectedBackground;
 if(recastTransport.recast()){stopAmbient();return}
 if(choice==='off'||view!=='reader'||n.paused||n.ended)return;
 if(bedChoice===choice||pending===choice)return;
 const current=++stampMix;pending=choice;
 const src='audio/ambience-'+choice+'-v3.mp3';
 const still=()=>current===stampMix&&choice===selectedBackground&&!n.paused&&!n.ended&&view==='reader';
 ambientStatus.textContent='الخلفية بتتحمّل…';
 try{
  if(!mix||mix.state!=='running')throw new Error('audio output unavailable');
  if(!bufferCache.has(choice)){
   const request=fetch(src,{signal:AbortSignal.timeout?.(12000)}).then(response=>{
    if(!response.ok)throw new Error('background unavailable');
    return response.arrayBuffer();
   }).then(bytes=>mix.decodeAudioData(bytes));
   bufferCache.set(choice,request);
   request.catch(()=>{if(bufferCache.get(choice)===request)bufferCache.delete(choice)});
  }
  const sound=await bufferCache.get(choice);
  if(!still())return;
  if(mix.state!=='running')throw new Error('audio output interrupted');
  bed=mix.createBufferSource();bed.buffer=sound;bed.loop=true;
  bed.connect(gain);setLevel();bed.start(0,n.currentTime%sound.duration);
  bedChoice=choice;ambientStatus.textContent='شغّالة مع السرد.';
 }catch{
  if(!still())return;
  if(bed){bed.disconnect();bed=null}
  try{
   if(ambient.getAttribute('src')!==src)ambient.src=src;
   setLevel();await ambient.play();
   if(still()){bedChoice=choice;ambientStatus.textContent='شغّالة مع السرد.'}
  }catch{if(still())ambientStatus.textContent='الخلفية ما اشتغلتش. السرد شغّال لوحده.'}
 }finally{if(current===stampMix)pending=null}
}
ambientButtons.forEach(btn=>btn.onclick=()=>{
 stopAmbient();selectedBackground=btn.dataset.background;try{localStorage.setItem(backgroundKey,selectedBackground)}catch{}
 if(selectedBackground!=='off')enableMix();
 refreshAmbient();startAmbient();
});
slider.oninput=setLevel;setLevel();refreshAmbient();
$('paper-sound').onclick=()=>{
 paperOn=!paperOn;if(!paperOn)paperAudio.pause();
 $('paper-sound').setAttribute('aria-pressed',String(paperOn));$('paper-sound').textContent='صوت الورق: '+(paperOn?'شغّال':'مقفول');
};
function turnPage(i,autoNext=false){
 const playing=autoNext||!n.paused;
 show(i);if(paperOn){
  if(!paperAudio.src)paperAudio.src='audio/paper-v2.mp3';
  paperAudio.volume=.6;paperAudio.currentTime=0;paperAudio.play().catch(()=>{});
 }
 if(playing)playNarration(autoNext);
}
window.addEventListener('pagehide',()=>paperAudio.pause());
