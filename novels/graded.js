'use strict';
const $=id=>document.getElementById(id);
const make=(tag,txt,cl)=>{const n=document.createElement(tag);if(typeof txt==='string')n.textContent=txt;if(cl)n.className=cl;return n;};
const langEn=n=>{n.lang='en';n.dir='ltr';return n;};
const fetchJSON=async url=>{const r=await fetch(url);if(!r.ok)throw Error('http '+r.status);return r.json();};
const k='rb_graded_novels_v1:';
const read=n=>{try{return localStorage.getItem(k+n)}catch{return null}};
const write=(n,v)=>{try{localStorage.setItem(k+n,String(v));}catch{}};
const novelId=new URLSearchParams(location.search).get('book');
const readerLink=id=>'./?book='+encodeURIComponent(id);
const bookLink=(id,txt)=>{const a=make('a',txt);a.href=readerLink(id);return a;};
const flatAssets=document.documentElement.dataset.assets==='flat';
const coverCache=new Map();
const coverPattern=/^(?:covers\/)?[a-z0-9][a-z0-9-]*\.(?:webp|png|jpe?g|avif)$/;
const legacy=['treasure-island','baskervilles','anne-of-green-gables','little-women','robinson-crusoe',
 'secret-garden','black-beauty','railway-children','little-princess','around-the-world'];
const palette=['#604840','#43604b','#425674','#754d47','#5c5a3e','#3c6a50','#575673','#6b4a3d','#4f685c','#655339'];
/* on the shelf the covers are small copies (thumbs/), and each one is downloaded when it is about to be seen */
const nearShelf='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){nearShelf.unobserve(e.target);e.target.drawCover()}},{rootMargin:'500px'}):null;
function shelfCover(n,book,index){n.drawCover=()=>decorateCover(n,book,index,true);n.style.setProperty('--book-fallback',palette[index%palette.length]);if(nearShelf)nearShelf.observe(n);else n.drawCover()}
function decorateCover(n,book,index,small=false){
 const old=legacy.indexOf(book.id),explicit=typeof book.coverAsset==='string'&&coverPattern.test(book.coverAsset);
 const file=explicit?book.coverAsset:old===0?'treasure.webp':old>0?'covers.webp':null;
 const cell=explicit?book.coverIndex:old>0?old:null;
 if(file){
  const local=flatAssets?(small?'thumbs/':'')+file.replace(/^covers\//,'cover-'):file;
  if(Number.isInteger(cell)&&cell>=0&&cell<=9){
   n.classList.add('sprite-art');
   n.style.setProperty('--x',String(cell%5*25)+'%');n.style.setProperty('--y',String(Math.floor(cell/5)*100)+'%');
  }else n.classList.add('single-art');
  n.style.setProperty('--cover-image','url("'+local+'")');
  if(!coverCache.has(local)){
   coverCache.set(local,new Promise(resolve=>{
    const im=new Image();im.onload=()=>resolve(true);im.onerror=()=>resolve(false);im.src=local;
   }));
  }
  coverCache.get(local).then(loaded=>{if(loaded)n.classList.add('has-art');});
 }
 n.style.setProperty('--book-fallback',palette[index%palette.length]);n.setAttribute('aria-hidden','true');
 n.replaceChildren(make('span',book.level));
}
function shelfListing(catalog){
 $('shelf-status').hidden=true;
 const first=catalog[0];
 if(first){
  const f=$('shelf-feature'),cover=make('span',null,'graded-cover'),content=make('div'),h=langEn(make('h2',first.title)),by=langEn(make('p',first.author+' · '+first.level)),cta=bookLink(first.id,'افتح الرواية الأولى');
  cta.className='button gold';shelfCover(cover,first,0);content.append(h,by,cta);f.append(cover,content);f.hidden=false;
 }
 const groups=$('shelf-groups');
 for(const level of ['B2','B1']){
  const section=make('section',null,'shelf-group'),heading=make('h2','روايات '+level),list=make('ul',null,'cards');
  for(const [i,book] of catalog.entries())if(book.level===level){
   const li=make('li',null,'graded-card'),cover=make('span',null,'graded-cover'),meta=make('div'),a=bookLink(book.id,'ابدأ القراءة');
   a.setAttribute('aria-label','ابدأ القراءة: '+book.title);shelfCover(cover,book,i);
   meta.append(langEn(make('h3',book.title)),langEn(make('p',book.author)),make('bdi',book.level,'level'));li.append(cover,meta,a);list.append(li);
  }
  section.append(heading,list);groups.append(section);
 }
}
const glossDialog=$('gloss-pop');
function pair(en,ar){
 const n=make('div',null,'bilingual-copy');
 if(typeof en==='string'&&en.trim())n.append(langEn(make('p',en)));
 if(typeof ar==='string'&&ar.trim()){const a=make('p',ar);a.lang='ar';a.dir='rtl';n.append(a);}
 return n;
}
function glossDetails(entry,n){
 if(entry.pos||entry.lemma)n.append(langEn(make('p',[entry.lemma,entry.pos].filter(Boolean).join(' · '))));
 n.append(pair(entry.en,entry.ar));
 if(Array.isArray(entry.examples)){
  const list=make('ul');for(const [i,e] of entry.examples.entries()){
   const en=typeof e==='string'?e:e?.en,ar=typeof e==='object'?e?.ar:entry.examplesAr?.[i];if(en){const li=make('li');li.append(pair(en,ar));list.append(li);}
  }
  n.append(list);
 }
}
const dictionaryStore='rb_novel_dictionary_v1';
const chapterText=$('chapter-text'), voiceButton=$('dict-say'), saveButton=$('dict-save');
const listButton=$('dict-list'), savedStatus=$('dict-status');
const dictionaryCache=new Map();
let dictionaryEpoch=0, dictionaryAnchor=null, dictionaryRequest=null, dictionaryClip=null;
let dictionaryArabicRequest=null;
let dictionaryKey='', dictionaryEntry=null, wordSound=null;
const dictionaryText=value=>typeof value==='string'?value.trim().slice(0,350):'';
const conservativeWord=value=>/^[a-z][a-z'-]{0,39}$/i.test(value);
function savedWords(){
 try { const v=JSON.parse(localStorage.getItem(dictionaryStore)||'[]');return Array.isArray(v)?v.filter(e=>e&&typeof e.word==='string').slice(0,200):[]; } catch { return []; }
}
function renderSaved(){
 const list=$('dict-saved-items');list.replaceChildren();
 for(const entry of savedWords()){
  const row=make('li',null,'dict-saved-row'),title=langEn(make('strong',entry.word)),remove=make('button','حذف','dict-soft');
  remove.type='button';remove.setAttribute('aria-label','احذف '+entry.word);
  remove.onclick=()=>{try{localStorage.setItem(dictionaryStore,JSON.stringify(savedWords().filter(x=>x.word!==entry.word)));renderSaved();updateSavedButton();}catch{savedStatus.textContent='ما قدرناش نحذف الكلمة من الجهاز.';}};
  row.append(title,pair(entry.en,entry.ar),remove);list.append(row);
 }
 $('dict-empty').hidden=!!list.childElementCount;
}
if(listButton)listButton.addEventListener('toggle',()=>{if(listButton.open)renderSaved();});
function updateSavedButton(){
 const isSaved=savedWords().some(x=>x.word===dictionaryKey);
 saveButton.disabled=(!dictionaryEntry?.ar&&!dictionaryEntry?.en)||isSaved;
 saveButton.textContent=isSaved?'✓ محفوظة':'+ أضف لكلماتي';
}
function stopWordSound(){
 if(wordSound){wordSound.pause();wordSound=null;}
 if(dictionaryClip){try{window.speechSynthesis?.cancel();}catch{}dictionaryClip=null;}
}
function closeDictionary(restore=false){
 if(!glossDialog.open)return;
 const old=dictionaryAnchor;
 dictionaryEpoch++;
 dictionaryArabicRequest?.abort();
 dictionaryRequest?.abort();
 dictionaryRequest=null;
 if(typeof glossDialog.close==='function')glossDialog.close();
 else glossDialog.removeAttribute('open');
 dictionaryAnchor=null;
 stopWordSound();
 if(restore&&old?.isConnected)old.focus({preventScroll:true});
}
function positionDictionary(){
 if(!dictionaryAnchor?.isConnected||!glossDialog.open)return;
 const r=dictionaryAnchor.getBoundingClientRect(),v=window.visualViewport;
 const leftEdge=v?.offsetLeft||0,topEdge=v?.offsetTop||0,w=v?.width||innerWidth,h=v?.height||innerHeight;
 if(r.bottom<topEdge||r.top>topEdge+h){closeDictionary();return;}
 const box=glossDialog.getBoundingClientRect();
 const margin=10,gap=8,maxLeft=leftEdge+w-box.width-margin;
 const left=Math.max(leftEdge+margin,Math.min(maxLeft,r.left+(r.width-box.width)/2));
 const roomBelow=topEdge+h-r.bottom,roomAbove=r.top-topEdge;
 const top=roomBelow>=box.height+gap+margin||roomBelow>=roomAbove
  ?Math.min(topEdge+h-box.height-margin,r.bottom+gap)
  :r.top-box.height-gap;
 glossDialog.style.left=left+'px';
 glossDialog.style.top=Math.max(topEdge+margin,top)+'px';
}
let dictionaryFrame=0;
function schedulePosition(){if(!dictionaryFrame)dictionaryFrame=requestAnimationFrame(()=>{dictionaryFrame=0;positionDictionary();});}
addEventListener('scroll',schedulePosition,{passive:true});
addEventListener('resize',schedulePosition,{passive:true});
window.visualViewport?.addEventListener('resize',schedulePosition);
window.visualViewport?.addEventListener('scroll',schedulePosition);
document.addEventListener('pointerdown',e=>{
 if(glossDialog.open&&!glossDialog.contains(e.target)&&!e.target.closest('#chapter-text button.word'))closeDictionary();
},true);
document.addEventListener('keydown',e=>{
 if(glossDialog.open&&e.key==='Escape'){e.preventDefault();closeDictionary(true);}
});
$('gloss-close').onclick=()=>closeDictionary(true);
function soundURL(value){
 try{
  const u=new URL(value.startsWith('//')?'https:'+value:value);
  return u.protocol==='https:'&&['api.dictionaryapi.dev','ssl.gstatic.com','upload.wikimedia.org'].includes(u.hostname)?u.href:'';
 }catch{return '';}
}
function dictionaryCandidates(raw){
 const p=raw.replace(/[’]/g,"'");
 const aliases={went:'go',gone:'go',took:'take',taken:'take',saw:'see',seen:'see',gave:'give',given:'give',found:'find',sat:'sit',stood:'stand',said:'say',wrote:'write',written:'write',heard:'hear',thought:'think',held:'hold',broke:'break',lost:'lose',brought:'bring',bought:'buy',drew:'draw',caught:'catch',left:'leave',felt:'feel',sought:'seek',ran:'run',drove:'drive',was:'be',were:'be'};
 const suggested=aliases[p];
 const candidates=[p,suggested];
 if(p.endsWith('ies'))candidates.push(p.slice(0,-3)+'y');
 else if(p.endsWith('s')&&p.length>3)candidates.push(p.slice(0,-1));
 if(p.endsWith('ed')&&p.length>4){candidates.push(p.slice(0,-1),p.slice(0,-2));}
 return [...new Set(candidates.filter(x=>x&&conservativeWord(x)))].slice(0,3);
}
async function lookupWord(raw,signal){
 for(const key of dictionaryCandidates(raw)){
  if(dictionaryCache.has(key)){const item=dictionaryCache.get(key);if(item)return item;continue;}
  const r=await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(key),{signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(r.status===404){if(dictionaryCache.size<250)dictionaryCache.set(key,null);continue;}
  if(!r.ok)throw Error('dictionary unavailable');
  const data=await r.json(); const entries=Array.isArray(data)?data.slice(0,4):[], sounds=entries.flatMap(x=>Array.isArray(x.phonetics)?x.phonetics.slice(0,12):[]);
  const chosen=sounds.find(p=>typeof p.audio==='string'&&/_uk_?\.|-uk(?:\.|-)|_gb_/i.test(p.audio)&&soundURL(p.audio))||sounds.find(p=>typeof p.audio==='string'&&soundURL(p.audio));
  const ipa=dictionaryText(chosen?.text)||dictionaryText(entries[0]?.phonetic)||dictionaryText(sounds.find(p=>p.text)?.text);
  const meanings=entries.flatMap(e=>(Array.isArray(e.meanings)?e.meanings:[])).filter(e=>e.definitions?.[0]?.definition).slice(0,10).map(m=>({pos:dictionaryText(m.partOfSpeech),en:dictionaryText(m.definitions[0].definition),example:dictionaryText(m.definitions[0].example)}));
  if(!meanings.length)continue;
  const result={lemma:dictionaryText(entries[0]?.word)||key,ipa,clip:chosen?soundURL(chosen.audio):'',meanings};
  if(dictionaryCache.size<250)dictionaryCache.set(key,result);
  return result;
 }
 return null;
}
const inlineDictionary={
 'doctor':{word:'doctor',pos:'noun',ipa:'/ˈdɒk.tə/',en:'a person trained to treat illness or injury',ar:'طبيب، شخص بيعالج المرض أو الإصابة'},
 'door':{word:'door',pos:'noun',ipa:'/dɔː/',en:'the part that opens and closes an entrance',ar:'باب، الجزء اللي بنفتحه ونقفله عشان ندخل أو نخرج'},
 'angry':{word:'angry',pos:'adjective',ipa:'/ˈæŋ.ɡri/',en:'feeling strong displeasure',ar:'غاضب، حاسس بغضب'}
};
const translatedMeanings=new Map();
async function arabicMeaning(english,signal){
 if(translatedMeanings.has(english))return translatedMeanings.get(english);
 const u=new URL('https://api.mymemory.translated.net/get');
 u.searchParams.set('q',english);
 u.searchParams.set('langpair','en|'+((window.RBI18N&&['bn','hi'].indexOf(window.RBI18N.lang)>=0)?window.RBI18N.lang:'ar'));
 const res=await fetch(u.href,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
 if(!res.ok)throw Error('translation unavailable');
 const obj=await res.json();
 if(Number(obj.responseStatus)!==200||obj.quotaFinished)throw Error('translation unavailable');
 let value=dictionaryText(obj.responseData?.translatedText);
 value=value.replace(/&#(?:39|x27);/gi,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&');
 if(!/[\u0621-\u064A]/.test(value)||value.length<3)throw Error('no Arabic result');
 if(translatedMeanings.size<250)translatedMeanings.set(english,value);
 return value;
}
function renderOnlineMeanings(body,result,raw,query,anchor,epoch){
 body.replaceChildren();
 if(query!==result.lemma)body.append(langEn(make('p','Base form: '+result.lemma,'dict-source')));
 const around=anchor.closest('p')?.textContent.toLowerCase()||'';
 const words=around.match(/[a-z'-]+/g)||[];
 const guessed=around.includes(query+' ones')?'adjective':words.some((w,i)=>w===query&&['a','an','the','another','this','that'].includes(words[i-1]))?'noun':'';
 const ordered=[...result.meanings].sort((a,b)=>Number(b.pos===guessed)-Number(a.pos===guessed));
 const distinct=ordered.filter((m,i)=>ordered.findIndex(x=>x.pos===m.pos)===i).slice(0,3);
 const main=make('div'), credit=langEn(make('small','Source: Free Dictionary API','dict-source'));
 if(distinct.length>1){
  const label=make('label','معنى القاموس: '), choices=make('select');
  choices.className='dict-sense';
  distinct.forEach((m,i)=>{const o=langEn(make('option',(i+1)+' · '+(m.pos||'meaning')));o.value=String(i);choices.append(o);});
  choices.addEventListener('change',()=>select(Number(choices.value)));label.append(choices);body.append(label);
 }
 body.append(main,credit);
 function select(i){
  const chosen=distinct[i];if(!chosen)return;
  dictionaryArabicRequest?.abort();const req=new AbortController();dictionaryArabicRequest=req;
  const cap=setTimeout(()=>req.abort(),5500);
  const en=langEn(make('p',chosen.en)), ar=make('p','بنجيب المعنى بالعربي…','dict-translation');
  ar.lang='ar';ar.dir='rtl';
  main.replaceChildren(en,ar);
  if(chosen.example)main.append(langEn(make('p',chosen.example,'dict-example')));
  dictionaryEntry={en:chosen.en};updateSavedButton();schedulePosition();
  const isCurrent=()=>epoch===dictionaryEpoch&&glossDialog.open&&dictionaryArabicRequest===req;
  arabicMeaning(chosen.en,req.signal).then(value=>{
   if(!isCurrent())return;
   ar.textContent=value;const creditAr=make('small','ترجمة تقريبية','dict-source');ar.append(document.createTextNode(' · '),creditAr);
   dictionaryEntry={en:chosen.en,ar:value};
   const items=savedWords(), pos=items.findIndex(e=>e.word===dictionaryKey&&e.en===chosen.en&&!e.ar);
   if(pos>=0){try{items[pos].ar=value;localStorage.setItem(dictionaryStore,JSON.stringify(items));if(listButton.open)renderSaved();}catch{}}
   updateSavedButton();schedulePosition();
  }).catch(()=>{
   if(!isCurrent())return;
   const retry=make('button','جرّب العربي تاني','dict-soft');retry.type='button';retry.onclick=()=>select(i);
   ar.replaceChildren(document.createTextNode('المعنى بالعربي مش متاح دلوقتي. '),retry);schedulePosition();
  }).finally(()=>clearTimeout(cap));
 }
 select(0);
}

function openDictionary(raw,anchor,local){
 dictionaryArabicRequest?.abort();
 dictionaryRequest?.abort();stopWordSound();const epoch=++dictionaryEpoch;
 const body=$('gloss-body'), tag=$('dict-ipa');
 dictionaryAnchor=anchor;
 dictionaryKey=norm(local?.word||raw);dictionaryEntry=local||null;
 $('gloss-title').textContent=local?.word||raw;tag.textContent=local?.ipa||'';
 savedStatus.textContent='';
 body.replaceChildren();
 voiceButton.disabled=!('speechSynthesis' in window);
 voiceButton.dataset.audio='';
 if(local)glossDetails(local,body);
 else body.append(make('p','بنجيب المعنى…','dict-loading'));
 updateSavedButton();
 if(!glossDialog.open){if(typeof glossDialog.show==='function')glossDialog.show();else glossDialog.setAttribute('open','');}
 positionDictionary();$('gloss-close').focus({preventScroll:true});
 const query=norm(local?.lemma||local?.word||raw);
 if(!conservativeWord(query)){if(!local)body.replaceChildren(make('p','المعنى مش متاح للكلمة دي حاليًا.'));return;}
 const req=new AbortController();dictionaryRequest=req;
 const timeout=setTimeout(()=>req.abort(),5500);
 lookupWord(query,req.signal).then(result=>{
  if(epoch!==dictionaryEpoch||!glossDialog.open)return;
  if(!result){if(!local)body.replaceChildren(make('p','ما لقيناش معنى للكلمة دي في القاموس.'));schedulePosition();return;}
  if(result.ipa&&!local?.ipa&&norm(result.lemma)===query)tag.textContent=result.ipa;
  if(result.clip&&norm(result.lemma)===query){voiceButton.disabled=false;voiceButton.dataset.audio=result.clip;}
  if(!local)renderOnlineMeanings(body,result,raw,query,anchor,epoch);
  updateSavedButton();schedulePosition();
 }).catch(()=>{
  if(epoch!==dictionaryEpoch||!glossDialog.open)return;
  if(!local)body.replaceChildren(make('p','القاموس أونلاين ما ردّش. جرّب الكلمة تاني بعد شوية.'));
  schedulePosition();
 }).finally(()=>clearTimeout(timeout));
}
voiceButton.onclick=()=>{
 stopWordSound();const pronounce=()=>{
  if(!('speechSynthesis' in window)){savedStatus.textContent='النطق مش متاح للكلمة دي.';return;}
  const u=new SpeechSynthesisUtterance($('gloss-title').textContent);u.lang='en-GB';u.rate=.92;dictionaryClip=u;
  u.onerror=()=>{if(dictionaryClip===u)savedStatus.textContent='النطق مش متاح على الجهاز حاليًا.';};
  u.onend=()=>{if(dictionaryClip===u)dictionaryClip=null;};window.speechSynthesis.speak(u);
 };
 if(voiceButton.dataset.audio){const a=new Audio(voiceButton.dataset.audio);wordSound=a;a.play().catch(()=>{if(wordSound===a)pronounce();});}else pronounce();
};
saveButton.onclick=()=>{
 if(saveButton.disabled||!dictionaryEntry)return;
 const list=savedWords();
 if(list.length>=200){savedStatus.textContent='القائمة ممتلئة. احذف كلمة قديمة الأول.';return;}
 try{
  localStorage.setItem(dictionaryStore,JSON.stringify([{word:dictionaryKey,en:dictionaryEntry.en||'',ar:dictionaryEntry.ar||''},...list]));
  savedStatus.textContent='اتحفظت في «كلماتي من الروايات» على الجهاز ده.';updateSavedButton();if(listButton.open)renderSaved();
 }catch{savedStatus.textContent='الحفظ مش متاح في المتصفح ده.';}
};
chapterText.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||!e.target.matches('button.word'))return;
 const p=e.target.closest('.sentence-copy'),nodes=[...p.querySelectorAll('button.word')],i=nodes.indexOf(e.target);
 const next=nodes[i+(e.key==='ArrowRight'?1:-1)];if(next){e.preventDefault();next.focus();}
});
const audio=$('chapter-voice'), speeds=new Set([.75,.9,1,1.25]), playButtons=new Set();
const wordRE=()=>/[A-Za-z0-9]+(?:[’'\-][A-Za-z0-9]+)*/g;
const norm=t=>String(t||'').replace(/[’]/g,"'").toLowerCase().trim();
let book=null, index=-1, generation=0, rows=[], cues=null, cueDuration=null, flattened=[], wordNodes=[], currentWord=-1, currentLine=-1;
let reading=read('reading')==='on', highlighting=read('highlight')!=='off';
let seekPending=null, maxLineMedia=null, frame=0, voiceReady=false, started=false, lastSave=-25;
let bgWanted=false, ctx=null, bgGain=null, bgSource=null, bgBufferPromise=null, bgEpoch=0;
const speed=$('speed'), chChoice=$('chapter-choice');
let rate=Number(read('speed'));if(!speeds.has(rate))rate=1;speed.value=String(rate);
speed.onchange=()=>{rate=Number(speed.value);if(speeds.has(rate)){audio.playbackRate=rate;write('speed',rate);}};
const status=msg=>$('chapter-status').textContent=msg;
const setPressed=(b,v)=>b.setAttribute('aria-pressed',String(v));

function saveAt(force=false){
 if(!book||index<0||seekPending!==null)return;
 const t=voiceReady&&Number.isFinite(audio.currentTime)?audio.currentTime:0;
 if(force||Math.abs(t-lastSave)>=1.7){write('bookmark:'+book.id,JSON.stringify({index,time:t}));lastSave=t;}
}
function removeMusic(){
 bgEpoch++;
 if(bgSource){try{bgSource.stop();bgSource.disconnect();}catch{}bgSource=null;}
}
async function playMusic(){
 if(!bgWanted||audio.paused||audio.ended||reading||!ctx||bgSource)return;
 const e=++bgEpoch;
 try{
  const buffer=await bgBufferPromise;
  if(e!==bgEpoch||!bgWanted||audio.paused||audio.ended||reading)return;
  const n=ctx.createBufferSource();n.buffer=buffer;n.loop=true;n.connect(bgGain);n.start();bgSource=n;
 }catch{if(e===bgEpoch&&bgWanted)status('الخلفية مش متاحة دلوقتي. صوت القراءة مستقل.');}
}
$('music').onclick=async()=>{
 bgWanted=!bgWanted;setPressed($('music'),bgWanted);
 if(!bgWanted){removeMusic();return;}
 try{
  if(!ctx){
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('AudioContext');
   ctx=new AC();bgGain=ctx.createGain();bgGain.gain.value=.90;bgGain.connect(ctx.destination);
  }
  // Resume and prime only from the learner’s deliberate click; never autoplay narration or music.
  const resuming=ctx.resume();
  if(!bgBufferPromise){bgBufferPromise=fetch(flatAssets?'treasure-rain.mp3':'music/treasure-rain.mp3').then(r=>{if(!r.ok)throw Error('track');return r.arrayBuffer();}).then(x=>ctx.decodeAudioData(x));}
  await Promise.all([resuming,bgBufferPromise]);
  if(!bgWanted)return;
  if(audio.paused)status('الخلفية هتشتغل مع بداية القراءة الصوتية.');
  else playMusic();
 }catch{removeMusic();bgBufferPromise=null;bgWanted=false;setPressed($('music'),false);status('الخلفية مش متاحة هنا. تقدر تكمّل بالسماع من غيرها.');}
};

$('listen-with-music').onclick=()=>{
 if(!voiceReady||reading)return;
 if(!bgWanted)$('music').click();
 audio.play().catch(()=>status('اضغط تشغيل من المشغّل عشان تسمع الفصل.'));
};
function updateUI(){
 $('listen-with-music').disabled=!voiceReady||reading;
 setPressed($('read-only'),reading);setPressed($('highlight'),highlighting);
 $('chapter-player').hidden=reading;
 if(reading){audio.pause();removeMusic();}
 for(const b of playButtons)b.disabled=!voiceReady||!cues||reading;
 for(const id of ['previous-line','repeat-line','next-line'])$(id).disabled=!voiceReady||!cues||reading;
 $('music').hidden=!voiceReady||reading;
 paint();
}
$('read-only').onclick=()=>{reading=!reading;write('reading',reading?'on':'off');updateUI();if(reading)status('قراءة فقط. تقدر تسأل عن معنى الكلمات المعلّمة.');else reportAudio();};
$('highlight').onclick=()=>{highlighting=!highlighting;write('highlight',highlighting?'on':'off');updateUI();};
function atOrBefore(seq,t){
 let lo=0,hi=seq.length;
 while(lo<hi){const mid=lo+((hi-lo)>>1);if(seq[mid].start<=t)lo=mid+1;else hi=mid;}
 return lo-1;
}
function paint(){
 const t=audio.currentTime, ni=cues?atOrBefore(cues,t):-1;
 const line=ni>=0&&t<cues[ni].end&&!reading?ni:-1;
 if(line!==currentLine){
  if(currentLine>=0)rows[currentLine]?.classList.remove('is-current');
  currentLine=line;
  if(line>=0)rows[line]?.classList.add('is-current');
 }
 const wi=highlighting&&!reading?atOrBefore(flattened,t):-1;
 const word=wi>=0&&t<flattened[wi].end?wi:-1;
 if(word!==currentWord){
  if(currentWord>=0)flattened[currentWord]?.node.classList.remove('is-current');
  currentWord=word;
  if(word>=0)flattened[word]?.node.classList.add('is-current');
 }
}
function tick(){
 frame=0;paint();
 if(maxLineMedia!==null&&audio.currentTime>=maxLineMedia){maxLineMedia=null;audio.pause();}
 if(!audio.paused&&!audio.ended)frame=requestAnimationFrame(tick);
}
function sayLine(i){
 if(!voiceReady||!cues||reading)return;
 const line=cues[i];if(!line)return;
 try{
  audio.currentTime=line.start;maxLineMedia=line.end;paint();
  audio.play().catch(()=>{maxLineMedia=null;status('اضغط تشغيل داخل المشغّل عشان يبدأ الصوت.');});
 }catch{status('الصوت بيحمّل، جرّب تاني.');}
}
function anchoredLine(){return cues?Math.max(0,atOrBefore(cues,audio.currentTime)):0;}
$('previous-line').onclick=()=>sayLine(Math.max(0,anchoredLine()-1));
$('repeat-line').onclick=()=>sayLine(anchoredLine());
$('next-line').onclick=()=>sayLine(Math.min((cues?.length||1)-1,anchoredLine()+1));

function validCueSet(data,lines){
 return !!data&&Number.isFinite(data.duration)&&data.duration>0&&Array.isArray(data.cues)&&data.cues.length===lines.length&&data.cues.every((r,i,a)=>{
  const text=lines[i].text,count=[...text.matchAll(wordRE())].length;
  if(typeof r.text!=='string'||r.text!==text.trim()||r.speaker!==(lines[i].speaker||'Narrator').trim()||!Number.isFinite(r.start)||!Number.isFinite(r.end)||r.start<0||r.end<=r.start||r.end>data.duration+.35||(i&&r.start<a[i-1].end-.015)||!Array.isArray(r.words)||r.words.length!==count)return false;
  let before=r.start;
  for(const w of r.words){
   if(Array.isArray(w)&&w.length===2&&w[0]===null&&w[1]===null)continue;
   if(!Array.isArray(w)||w.length!==2||!Number.isFinite(w[0])||!Number.isFinite(w[1])||w[0]<r.start-.025||w[1]>r.end+.025||w[1]<=w[0]||w[0]<before-.025)return false;
   before=w[1];
  }
  return true;
 });
}
function reportAudio(){
 if(reading){status('وضع القراءة فقط شغّال.');return;}
 if(!voiceReady){status('الفصل متاح للقراءة؛ الصوت مش متاح هنا دلوقتي.');return;}
 if(!cues){status('الصوت متاح، لكن توقيت الكلمات مش متاح؛ استخدم المشغّل العادي.');return;}
 if(flattened.length===0){status('يمكن تشغيل الجمل. توقيت الكلمات مش متاح في الفصل ده.');return;}
 const count=wordNodes.reduce((n,r)=>n+r.length,0);
 status(flattened.length<count?'التحديد بيظهر بس للكلمات اللي لها توقيت مؤكّد.':'جاهز للقراءة والاستماع.');
}
function buildText(lines){
 closeDictionary();
 rows=[];wordNodes=[];playButtons.clear();currentWord=currentLine=-1;
 const frag=document.createDocumentFragment(), usedFocus=new Set(), glossMap=new Map();
 for(const x of book.glossary||[]){
  for(const name of [x.word,x.lemma,...(x.aliases||[])]){
   const tokens=norm(name).match(wordRE());if(!tokens?.length)continue;
   const entries=glossMap.get(tokens[0])||[];
   if(!entries.some(e=>e.tokens.join(' ')===tokens.join(' ')))entries.push({tokens,entry:x});
   entries.sort((a,b)=>b.tokens.length-a.tokens.length);glossMap.set(tokens[0],entries);
  }
 }
 for(const [i,line] of lines.entries()){
  const row=make('section',null,'sentence'),p=make('p',null,'sentence-copy'),listen=make('button','▶','listen-line');
  listen.type='button';listen.lang='ar';listen.disabled=true;listen.setAttribute('aria-label','اسمع الجملة '+(i+1));listen.onclick=()=>sayLine(i);
  if(line.speaker)p.append(make('span',line.speaker,'speaker'));
  const nodes=[];let cursor=0,text=line.text;
  const matches=[...text.matchAll(wordRE())], normalized=matches.map(m=>norm(m[0]));
  for(const [position,m] of matches.entries()){
   if(m.index>cursor)p.append(document.createTextNode(text.slice(cursor,m.index)));
   const w=norm(m[0]),matched=glossMap.get(w)?.find(g=>g.tokens.every((t,j)=>t===normalized[position+j])),g=matched?.entry;let n;
   if(g){
    n=make('button',m[0],'word as-gloss');n.type='button';n.setAttribute('aria-haspopup','dialog');
    if(matched.tokens.length>1)n.setAttribute('aria-label',m[0]+' · معنى '+g.word);
    n.setAttribute('title','المعنى: '+(g.ar||g.word));n.onclick=()=>openDictionary(m[0],n,g);
    const label=norm(g.word);
    if(usedFocus.has(label))n.tabIndex=-1;else usedFocus.add(label);
   }else if(conservativeWord(w)){
    n=make('button',m[0],'word dict-word');n.type='button';n.tabIndex=position===0?0:-1;n.setAttribute('aria-haspopup','dialog');
    const contextual=w==='rough'&&/rough ones/i.test(text)
      ?{word:'rough',ipa:'/rʌf/',pos:'adjective',en:'with strong wind or large waves; not calm',ar:'مضطرب، فيه موج عالي أو رياح قوية',examples:['The sea was rough last night.','We stayed home in the rough weather.']}
      :null;
    n.onclick=()=>openDictionary(m[0],n,contextual||(Object.hasOwn(inlineDictionary,w)?inlineDictionary[w]:null));
   }else n=make('span',m[0],'word');
   p.append(n);nodes.push(n);cursor=m.index+m[0].length;
  }
  if(cursor<text.length)p.append(document.createTextNode(text.slice(cursor)));
  playButtons.add(listen);wordNodes.push(nodes);rows.push(row);row.append(p,listen);frag.append(row);
 }
 $('chapter-text').replaceChildren(frag);
}
function buildTimedWords(data,lines){
 flattened=[];if(!validCueSet(data,lines))return;
 cues=data.cues;cueDuration=data.duration;data.cues.forEach((c,i)=>c.words.forEach((w,j)=>{
  if(Number.isFinite(w[0])&&Number.isFinite(w[1]))flattened.push({start:w[0],end:w[1],node:wordNodes[i][j]});
 }));
 flattened.sort((a,b)=>a.start-b.start);
}
function verifyMediaDuration(){
 if(voiceReady&&cues&&Math.abs(cueDuration-audio.duration)>.65){cues=null;cueDuration=null;flattened=[];}
}
function showChapterNotes(ch){
 const body=$('chapter-pairs'),details=$('chapter-reflection');body.replaceChildren();
 for(const x of book.reflections||[]){
  if(x.chapter!=null&&Number(x.chapter)!==index+1)continue;
  if(![x.titleEn,x.titleAr,x.questionEn,x.questionAr,x.answerEn,x.answerAr].every(v=>typeof v==='string'&&v.trim()))continue;
  const item=make('details',null,'bilingual-reflection'),head=make('summary');
  head.append(langEn(make('span',x.titleEn)),make('span',x.titleAr));
  if(x.chapter==null)head.append(langEn(make('small','Whole-book spoilers')),make('small','حرق لأحداث الرواية'));
  const answer=make('details'),label=make('summary');label.append(langEn(make('span','Show answer')),make('span','اعرض الإجابة'));
  answer.append(label,pair(x.answerEn,x.answerAr));item.append(head,pair(x.questionEn,x.questionAr),answer);body.append(item);
 }
 for(const [en,ar] of [[ch.reflectionEn,ch.reflectionAr],[ch.promptEn,ch.promptAr],...[ch.reflection,ch.prompts].flat().filter(Boolean).map(x=>[x.en,x.ar])]){
  if(typeof en==='string'&&en.trim()&&typeof ar==='string'&&ar.trim())body.append(pair(en,ar));
 }
 details.hidden=!body.childElementCount;
}
function loadChapter(i,t=0,focus=false){
 if(!book||i<0||i>=book.chapters.length)return;
 const g=++generation;
 audio.pause();removeMusic();maxLineMedia=null;started=false;
 index=i;voiceReady=false;cues=null;cueDuration=null;flattened=[];seekPending=t>.2?t:null;lastSave=-5;
 const ch=book.chapters[i];chChoice.value=String(i);$('chapter-title').textContent=ch.title||('Chapter '+(i+1));
 $('previous-chapter').disabled=i===0;$('next-chapter').disabled=i===book.chapters.length-1;
 buildText(ch.lines);showChapterNotes(ch);updateUI();status(reading?'وضع القراءة فقط شغّال.':'بنحمّل صوت وتوقيت الفصل…');
 if(focus)$('chapter-title').focus({preventScroll:false});
 const url=flatAssets?'audio-'+book.id+'-'+(i+1):'audio/'+book.id+'/'+(i+1);
 audio.src=url+'.mp3';audio.playbackRate=rate;
 fetchJSON(url+'.json').then(data=>{
  if(g!==generation)return;buildTimedWords(data,ch.lines);verifyMediaDuration();updateUI();reportAudio();
 }).catch(()=>{if(g===generation){updateUI();reportAudio();}});
 if(seekPending===null)saveAt(true);
}
audio.addEventListener('loadedmetadata',()=>{
 voiceReady=Number.isFinite(audio.duration)&&audio.duration>0;audio.playbackRate=rate;verifyMediaDuration();
 if(seekPending!==null&&voiceReady){
  const t=seekPending;seekPending=null;
  if(t>0&&t<audio.duration-.25)audio.currentTime=t;
 }
 updateUI();reportAudio();
});
audio.addEventListener('error',()=>{voiceReady=false;updateUI();reportAudio();});
audio.addEventListener('playing',()=>{started=true;if(!frame)frame=requestAnimationFrame(tick);playMusic();});
for(const e of ['pause','ended'])audio.addEventListener(e,()=>{removeMusic();if(started)saveAt(true);paint();});
audio.addEventListener('seeking',()=>{if(maxLineMedia!==null&&audio.currentTime>=maxLineMedia)maxLineMedia=null;paint();});
audio.addEventListener('timeupdate',()=>{paint();if(started)saveAt();});
window.addEventListener('pagehide',()=>{if(started)saveAt(true);removeMusic();});
chChoice.onchange=()=>loadChapter(Number(chChoice.value),0,true);
$('previous-chapter').onclick=()=>loadChapter(index-1,0,true);
$('next-chapter').onclick=()=>loadChapter(index+1,0,true);

function loadBookChunks(data) {
 const section=$('book-chunks'), list=$('chunks-list');
 fetchJSON('chunks.json?v=1').then(all=>{
  const items=Object.hasOwn(all,data.id)?all[data.id]:null;
  if(!Array.isArray(items)||!items.length)return;
  const frag=document.createDocumentFragment();
  items.forEach((entry,i)=>{
   if(typeof entry.word!=='string'||!data.chapters[entry.chapter-1]||!Array.isArray(entry.examples)||entry.examples.length!==2)return;
   const item=make('li',null,'chunk-card');
   item.append(make('span',String(i+1),'chunk-number'),langEn(make('h3',entry.word)));
   item.append(pair(entry.en,entry.ar));
   const examples=make('ul',null,'chunk-examples');
   for(const sentence of entry.examples)examples.append(langEn(make('li',sentence)));
   item.append(examples,pair('From Chapter '+entry.chapter,'من الفصل '+entry.chapter));
   frag.append(item);
  });
  if(frag.childElementCount){list.replaceChildren(frag);section.hidden=false;}
 }).catch(()=>{ /* Reading and narration remain available if the extra notes cannot load. */ });
}
function bookInfo(data,entry){
 book=data;loadBookChunks(data);document.title=data.title+' | Mr. Robinho';
 $('book-title').textContent=data.title;$('book-level').textContent='إعادة سرد متدرّجة · '+data.level;
 $('book-by').textContent=entry.author;
 $('book-summary').replaceChildren(pair(data.summaryEn,data.summaryAr));
 const cast=$('book-cast');
 for(const c of data.characters||[]){const li=make('li');li.append(langEn(make('bdi',c.name)),pair(c.descriptionEn,c.descriptionAr));cast.append(li);}
 if(!cast.children.length)cast.append(make('li','الأسماء غير متاحة دلوقتي.'));
 const credits=$('book-credits');credits.replaceChildren(pair('Original author: '+entry.author+'. This edition is a graded retelling. Chapter narration uses synthetic British voices where available. Optional rain ambience has its own control.','العمل الأدبي الأصلي: '+entry.author+'. النص الموجود هنا إعادة سرد متدرّجة. صوت الفصل اصطناعي بريطاني إذا كان متاحًا. خلفية المطر اختيارية ولها زر مستقل.'));
 const source=$('book-source');
 const official=typeof data.source==='string'?data.source:data.source?.url||data.source?.textUrl||data.source?.text||data.source?.href;
 if(typeof official==='string'&&/^https:\/\/(?:www\.)?gutenberg\.org\//i.test(official)){
  const a=make('a','اقرأ مصدر النسخة الأصلية · Project Gutenberg');a.href=official;source.append(a);
 }else if(typeof official==='string'&&official)source.textContent='المصدر: '+official;
 if(typeof data.source==='object'&&data.source?.edition)source.append(make('span',' · '+String(data.source.edition)));
 if(data.sourceCredit)source.append(make('p',String(data.sourceCredit),'hint'));
 else if(data.translator)source.append(make('p','مترجم النسخة المرجعية: '+String(data.translator),'hint'));
 const glossary=$('glossary');
 for(const entry of data.glossary||[]){const n=make('article',null,'gloss-item');n.append(langEn(make('h3',entry.word||entry.lemma)));glossDetails(entry,n);glossary.append(n);}
 if(!glossary.children.length)glossary.append(make('p','القاموس غير متاح دلوقتي.'));
 data.chapters.forEach((ch,i)=>{const n=make('option',String(i+1)+' · '+ch.title);n.value=String(i);chChoice.append(n);});
 $('book-state').hidden=true;$('book-layout').hidden=false;
 let saved={};try{saved=JSON.parse(read('bookmark:'+data.id)||'{}')||{};}catch{}
 const requestedChapter=Number(new URLSearchParams(location.search).get('chapter'));
 if(Number.isInteger(requestedChapter)&&requestedChapter>=1&&requestedChapter<=data.chapters.length){loadChapter(requestedChapter-1);return;}
 loadChapter(Number.isInteger(saved.index)&&saved.index>=0&&saved.index<data.chapters.length?saved.index:0,Number.isFinite(saved.time)?saved.time:0);
}
if(novelId){$('book').hidden=false;}else{$('shelf').hidden=false;}
fetchJSON('catalog.json').then(async catalog=>{
 if(!Array.isArray(catalog)||catalog.length<10||catalog.length>30||new Set(catalog.map(x=>x?.id)).size!==catalog.length||
   catalog.some(x=>!x||typeof x.id!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x.id)||
    !['B1','B2'].includes(x.level)||typeof x.title!=='string'||!x.title.trim()||typeof x.author!=='string'||!x.author.trim()))throw Error('catalog');
 if(!novelId){shelfListing(catalog);return;}
 const i=catalog.findIndex(x=>x.id===novelId);
 if(i<0)throw Error('unknown');
 const entry=catalog[i];if(entry.id==='treasure-island')$('book').classList.add('is-treasure');decorateCover($('book-cover'),entry,i);$('book-title').textContent=entry.title;
 const data=await fetchJSON((flatAssets?'book-':'content/')+entry.id+'.json');
 if(data.id!==entry.id||typeof data.title!=='string'||!Array.isArray(data.chapters)||!data.chapters.length||!data.chapters.every(ch=>Array.isArray(ch.lines)&&ch.lines.length&&ch.lines.every(l=>typeof l.text==='string'&&l.text.trim())))throw Error('data');
 bookInfo(data,entry);
}).catch(()=>{
 if(novelId){$('book-state').textContent='الرواية مش متاحة هنا دلوقتي. تقدر ترجع للرفّ وتجرب رواية تانية.';}
 else{$('shelf-status').textContent='الرفّ ما اتحمّلش. جرّب تحديث الصفحة.';}
});
