'use strict';
const $=id=>document.getElementById(id);
const pages=window.PAGES,cues=window.CUES||{};
const n=$('narration'),q=$('quran'), ambient=$('ambient-audio');
const ar=x=>Number(x).toLocaleString('ar-EG');
let page=0,sentence=-1,cueList=[],view='cover',currentWord=null;
let saved=0;
try{saved=Number(localStorage.getItem('third-knock-page-v1'))||0;}catch{}
saved=Math.max(0,Math.min(14,saved));
const toc=$('toc');
const chapterButtons=pages.map((p,i)=>{
 const b=document.createElement('button');b.type='button';b.textContent=ar(i+1)+' · '+p.ar;b.onclick=()=>{toc.hidden=true;$('tocBtn').setAttribute('aria-expanded','false');turnPage(i)};toc.append(b);return b;
});
function pauseScene(full=false){
 n.pause();q.pause();ambient.pause();
 if(full){for(const a of [q]){try{a.currentTime=0}catch{}}}
}
function clearHighlight(){currentWord?.classList.remove('spoken');currentWord=null;if(sentence>=0)$('story').querySelector('.now')?.classList.remove('now');sentence=-1}
function layout(){
 const p=pages[page];
 $('folio-number').textContent=ar(page+1);
 $('count').textContent='الصفحة '+ar(page+1)+' من '+ar(pages.length);
 const bar=document.querySelector('.bar');bar.setAttribute('aria-valuenow',String(page+1));bar.firstElementChild.style.width=(page+1)/pages.length*100+'%';
 $('arabic-title').textContent=p.ar;$('page-title').textContent=p.title;
 window.dispatchEvent(new CustomEvent('foliochange',{detail:page}));
 $('verse').hidden=page!==10;refreshAmbient();$('translation').textContent=window.TRANSLATIONS[page];
 $('status').textContent='';
 $('prev').disabled=page===0;$('next').textContent=page===14?'ارجع للغلاف':'الصفحة التالية';
 for(const [i,b] of chapterButtons.entries()){if(i===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 loadVoice();
}
function loadVoice(){
 pauseScene(true);clearHighlight();
 const voice=$('voice').value;
 cueList=cues[voice]?.[page]||[];
 const story=$('story');
 if(!cueList.length){const span=document.createElement('span');span.textContent=pages[page].text;story.replaceChildren(span);}
 else{
  const parts=cueList.map(([,text])=>{const s=document.createElement('span');s.textContent=text;return s;});
  story.replaceChildren();
  parts.forEach((s,i)=>{if(i)story.append(' ');story.append(s);});
 }
 markPhrase(story,pages[page]);
 $('seek').value=0;$('seek').disabled=true; $('time').textContent='0:00 / 0:00';
 n.src='audio/'+voice+'-'+String(page+1).padStart(2,'0')+'.mp3';
 n.playbackRate=Number($('rate').value);
 $('read').textContent='تشغيل';
}
function show(i,focus=true){
 page=Math.max(0,Math.min(14,i));view='reader';$('cover').hidden=true;$('reader').hidden=false;layout();
 saved=page;
 try{localStorage.setItem('third-knock-page-v1',String(page));}catch{}
 if(focus){$('page-title').focus({preventScroll:true}); $('reader').scrollIntoView({block:'start',behavior:'instant'});}
}
function cover(){
 view='cover';pauseScene(true);window.dispatchEvent(new Event('foliocover'));$('reader').hidden=true;$('cover').hidden=false;
 $('start').textContent=page>0?'كمّل من صفحة '+ar(page+1):'افتح الكتاب';
 window.scrollTo({top:0,behavior:'instant'});
}
$('start').onclick=()=>show(saved||page);
if(saved)$('start').textContent='كمّل من صفحة '+ar(saved+1);
$('coverBtn').onclick=cover;document.querySelector('.mark').onclick=e=>{e.preventDefault();cover()};
$('tocBtn').onclick=()=>{toc.hidden=!toc.hidden;$('tocBtn').setAttribute('aria-expanded',String(!toc.hidden));if(!toc.hidden)chapterButtons[page].focus()};
$('prev').onclick=()=>turnPage(page-1);
$('next').onclick=()=>page===14?cover():turnPage(page+1);
$('voice').onchange=loadVoice;
$('rate').onchange=()=>{n.playbackRate=Number($('rate').value)};
$('read').onclick=async()=>{

 if(!n.paused){n.pause();return}
 setMode(true);q.pause();if(selectedBackground!=='off')enableMix();if(n.ended){n.currentTime=0}
 n.playbackRate=Number($('rate').value);
 try{const started=n.play();startAmbient();await started;}catch{$('status').textContent='الصوت ما اشتغلش دلوقتي. جرّب تاني أو كمّل قراءة.';}
};
n.onplay=()=>{$('read').textContent='وقّف';startAmbient()};
n.onpause=()=>{$('read').textContent=n.currentTime>0&&!n.ended?'كمّل':'تشغيل';ambient.pause()};
n.onended=()=>{$('read').textContent='إعادة';clearHighlight();updateTime();ambient.pause()};
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function updateTime(){
 if(!Number.isFinite(n.duration)||n.duration<=0)return;
 const seek=$('seek');seek.disabled=false;seek.max=n.duration;seek.value=n.currentTime;
 $('time').textContent=stamp(n.currentTime)+' / '+stamp(n.duration);
}
n.onloadedmetadata=updateTime;
$('seek').oninput=e=>{if(Number.isFinite(n.duration))n.currentTime=Number(e.target.value)};
n.ontimeupdate=()=>{
 updateTime();
 if(!cueList.length||n.ended||n.currentTime<cueList[0][0]){clearHighlight();return}
 let i=cueList.length-1;while(i>=0&&cueList[i][0]>n.currentTime)i--;
 if(i!==sentence){clearHighlight();sentence=i;if(i>=0)$('story').children[i]?.classList.add('now');}
 const tokens=$('story').children[i]?.children;
 if(tokens?.length){
  const start=cueList[i][0],end=cueList[i+1]?.[0]??n.duration;
  const progress=(n.currentTime-start)/(end-start);
  if(Number.isFinite(progress)&&progress>=0){
   const word=tokens[Math.min(tokens.length-1,Math.floor(progress*tokens.length))];
   if(currentWord!==word){currentWord?.classList.remove('spoken');currentWord=word;word.classList.add('spoken')}
  }
 }
};
$('recite').onclick=async()=>{
 pauseScene(false);clearHighlight();q.hidden=false;
 if(!q.getAttribute('src'))q.src='https://everyayah.com/data/Alafasy_128kbps/002255.mp3';
 try{await q.play();}catch{$('status').textContent='التلاوة ما فتحتش هنا. استخدم رابط Quran.com لقراءتها أو سماعها.';}
};
q.onplay=()=>{n.pause();ambient.pause()};
window.addEventListener('pagehide',()=>pauseScene(false));

if(new URLSearchParams(location.search).get('from')==='shelf'){document.getElementById('back-to-shelf').hidden=false;document.getElementById('private-label').hidden=true;}

const vocabulary=pages.flatMap((p,i)=>[{id:i,phrase:p.phrase,meaning:p.meaning,page:i},...window.EXTRA_VOCAB[i].map(([phrase,meaning],j)=>({id:100+i*10+j,phrase,meaning,page:i}))]);
const glossary=new Map(vocabulary.map(v=>[v.id,v]));
for(const exp of window.StudyPack?.expressions||[]){
 const id='exp:'+exp.phrase.toLowerCase().replaceAll('’',"'");
 glossary.set(id,{id,phrase:exp.phrase,meaning:exp.ar,page:exp.page-1});
}
for(const [word,[meaning,ipa]] of Object.entries(window.BookWordGlossary||{})){glossary.set(word,{id:word,phrase:word,meaning,ipa})}

let words=[];
try{const a=JSON.parse(localStorage.getItem('third-knock-words-v1'));if(Array.isArray(a)) words=a.filter(v=>glossary.has(v))}catch{}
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
try{theme(localStorage.getItem('third-knock-light-v1')==='1');font=Number(localStorage.getItem('third-knock-type-v1'))||0}catch{}
function resize(delta=0){font=Math.min(4,Math.max(-1,font+delta));$('reader').style.setProperty('--type-step',font*.115+'rem');$('font-smaller').disabled=font===-1;$('font-larger').disabled=font===4;try{localStorage.setItem('third-knock-type-v1',font)}catch{}}
resize();$('font-smaller').onclick=()=>resize(-1);$('font-larger').onclick=()=>resize(1);
$('theme').onclick=()=>{const next=!document.documentElement.classList.contains('light');theme(next);try{localStorage.setItem('third-knock-light-v1',Number(next))}catch{}};
function openStudy(title){
 $('study-title').textContent=title;$('study-body').replaceChildren();const d=$('study-dialog');if(!d.open)d.showModal();return $('study-body');
}
function toggleSaved(id){
 if(!glossary.has(id))return false;
 const next=words.includes(id)?words.filter(k=>k!==id):[...words,id];
 try{localStorage.setItem('third-knock-words-v1',JSON.stringify(next));words=next;counter();return true}catch{return false}
}
function gloss(parent,i,withSave=false){
 const p=glossary.get(i),row=document.createElement('section'),name=document.createElement('strong'),definition=document.createElement('p');
 row.className='gloss';name.dir='ltr';name.lang='en';name.textContent=p.phrase;definition.textContent=p.meaning;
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
function markPhrase(story,p){
 const parts=story.children.length?[...story.children]:[], subset=vocabulary.filter(w=>pages[w.page]===p).sort((a,b)=>b.phrase.length-a.phrase.length);
 const pattern=new RegExp('\\b(?:'+subset.map(w=>w.phrase.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')).join('|')+'|[a-z]+(?:[’\'][a-z]+)?)\\b','gi');
 for(const part of parts){
  const text=part.textContent, matches=[...text.matchAll(pattern)];
  if(!matches.length)continue;
  part.replaceChildren();let start=0;
  for(const m of matches){
   const key=m[0].toLowerCase().replaceAll('’',"'");
   const v=subset.find(w=>w.phrase.toLowerCase()===key)??glossary.get(key);
   const term=document.createElement('button');term.type='button';term.className='word'+(v&&typeof v.id==='number'?' key-word':'');term.textContent=m[0];
   term.onclick=()=>{
    const b=openStudy('معنى التعبير');
    if(v)gloss(b,v.id,true);
    else b.textContent='المعنى مش متاح للكلمة دي. تقدر تستخدم «ترجم» عشان تشوفها في سياق الصفحة.';
   };
   part.append(text.slice(start,m.index),term);start=m.index+m[0].length;
  }
  part.append(text.slice(start));
 }
}
$('review').onclick=()=>{const b=openStudy('مراجعتي'); if(!words.length)b.textContent='لسه ما حفظتش تعبيرات من الكتاب ده.';else words.forEach(i=>gloss(b,i,true))};
let selectedBackground='off',paperOn=false, gain=null, mix=null;
const ambientButtons=[...document.querySelectorAll('[data-background]')],paperAudio=$('paper-audio'), slider=$('ambient-volume');
function setLevel(){
 const value=Number(slider.value), level=value/100;
 $('volume-text').textContent=ar(value)+'٪';
 if(gain){gain.gain.setTargetAtTime(level,mix.currentTime,.08)}
 else ambient.volume=level;
}
function enableMix(){
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!mix&&AC){try{
  const ctx=new AC(),node=ctx.createGain(),source=ctx.createMediaElementSource(ambient);
  source.connect(node);node.connect(ctx.destination);mix=ctx;gain=node;ambient.volume=1;setLevel();
 }catch{}}
 if(mix?.state==='suspended')mix.resume().catch(()=>{});
}
function refreshAmbient(){
 const blocked=page===10;
 ambientButtons.forEach(b=>{b.disabled=blocked;b.setAttribute('aria-pressed',String(blocked?b.dataset.background==='off':b.dataset.background===selectedBackground))});
 slider.disabled=blocked||selectedBackground==='off';
 $('paper-sound').disabled=blocked;
 $('ambient-status').textContent=blocked?'الخلفية وصوت الورق مقفولين في صفحة آية الكرسي.':'';
 if(blocked){ambient.pause();paperAudio.pause()}
}
function startAmbient(){
 const choice=selectedBackground;
 if(choice==='off'||page===10||view!=='reader'||!q.paused||n.paused){ambient.pause();return}
 const src='audio/ambience-'+choice+'-v2.mp3';
 if(ambient.getAttribute('src')!==src){ambient.src=src}
 if(ambient.paused)ambient.play().catch(()=>{
  if(selectedBackground===choice&&page!==10&&!n.paused)$('ambient-status').textContent='الخلفية ما اشتغلتش. السرد شغّال لوحده.';
 });
}
ambientButtons.forEach(btn=>btn.onclick=()=>{ambient.pause();selectedBackground=btn.dataset.background;if(selectedBackground!=='off')enableMix();refreshAmbient();startAmbient()});
slider.oninput=setLevel;setLevel();
$('paper-sound').onclick=()=>{
 paperOn=!paperOn;if(!paperOn)paperAudio.pause();
 $('paper-sound').setAttribute('aria-pressed',String(paperOn));$('paper-sound').textContent='صوت الورق: '+(paperOn?'شغّال':'مقفول');
};
function turnPage(i){
 const before=page, playing=!n.paused;
 show(i);if(paperOn&&before!==10&&page!==10){
  if(!paperAudio.src)paperAudio.src='audio/paper-v2.mp3';
  paperAudio.volume=.6;paperAudio.currentTime=0;paperAudio.play().catch(()=>{});
 }
 if(playing&&page!==10)$('read').click();
}
q.addEventListener('play',()=>paperAudio.pause());
window.addEventListener('pagehide',()=>paperAudio.pause());
