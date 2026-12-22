'use strict';
(() => {
 const by=id=>document.getElementById(id);
 const lex=window.AtlasWords||{}, meanings=lex.words||{};
 const keyOf=x=>x.toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,'');
 const expressions=Object.entries(lex.phrases||{}).map(([phrase,meaning])=>({phrase,meaning,keys:phrase.split(' ')})).sort((a,b)=>b.keys.length-a.keys.length);
 const book_lang=window.BookLang;
 const number=n=>Number(n).toLocaleString('ar-EG');
 const book=window.ATLAS || {};
 const pages=Array.isArray(book.pages)?book.pages:[];
 const key='rb-atlas-wedding-reader-v1-page';
 const reviewKey='rb-atlas-wedding-reader-v1-review';
 const voicePrefKey='rb-atlas-wedding-reader-v1-cinema';
 const hasData=pages.length===15 && pages.every(p=>p&&p.title&&Array.isArray(p.paragraphs));
 const cover=by('cover'), reader=by('reader'), start=by('start'), home=by('home'), toc=by('contents');
 const article=by('text'), translation=by('translation'), arabic=by('arabic'), translate=by('translate'), translationLanguage=by('translation-language');
 const audio=by('fx'), fx=by('fx-play'), volume=by('volume'), status=by('fx-status');
 const demo=by('demo-audio');
 const reviewPanel=by('review-panel'), reviewList=by('review-list'), savePhrase=by('save-phrase');
 const reviewButton=by('review'), modeRead=by('mode-read'), modeListen=by('mode-listen');
 let savedPhrases=new Set();
 try {
  const cache=JSON.parse(localStorage.getItem(reviewKey)||'[]');
  if(Array.isArray(cache))savedPhrases=new Set(cache.filter(i=>Number.isInteger(i)&&pages[i]?.phrase&&pages[i]?.gloss));
 }catch{}
 const wordPanel=by('word-panel'), wordClose=by('word-close');
 let wordButtons=[],tabWord=null,wordReturn=null;
 function moveWordFocus(next,focus=false){
  if(!next)return;
  if(tabWord&&tabWord!==next)tabWord.tabIndex=-1;
  next.tabIndex=0;tabWord=next;
  if(focus)next.focus();
 }
 function restoreWordFocus(){
  if(wordPanel.open)return;
  const prev=wordReturn;wordReturn=null;
  if(prev?.isConnected)prev.focus({preventScroll:true});
 }
 function closeWord(restore=true){
  if(!restore)wordReturn=null;
  if(!wordPanel.open)return;
  if(typeof wordPanel.close==='function')wordPanel.close();
  else{wordPanel.removeAttribute('open');restoreWordFocus();}
 }
 function showWord(button,key,context){
  wordReturn=button;moveWordFocus(button);
  by('word-selected').textContent=key;
  const own=Object.prototype.hasOwnProperty.call(meanings,key)?meanings[key]:'';
  const meaning=book_lang?book_lang.meaning(key,own):own, box=by('word-meaning');
  box.textContent=meaning||'معنى الكلمة دي مش مضاف لسه.';if(meaning)book_lang?.mark(box);else{box.removeAttribute('lang');box.removeAttribute('dir')}
  const inPhrase=context?(book_lang?book_lang.meaning(context.phrase,context.meaning):context.meaning):'';
  by('word-context').hidden=!inPhrase;
  by('word-expression').textContent=context?.phrase||'';
  by('word-context-meaning').textContent=inPhrase;book_lang?.mark(by('word-context-meaning'));
  if(!wordPanel.open){
   if(typeof wordPanel.showModal==='function')wordPanel.showModal();
   else wordPanel.setAttribute('open','');
  }
  wordClose.focus({preventScroll:true});
 }
 wordClose.onclick=()=>closeWord();
 wordPanel.addEventListener('close',restoreWordFocus);
 wordPanel.addEventListener('click',e=>{
  if(e.target!==wordPanel)return;
  const r=wordPanel.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeWord();
 });
 wordPanel.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&typeof wordPanel.showModal!=='function'){e.preventDefault();closeWord();}
 });
 by('reader').addEventListener('keydown',e=>{
  if(!e.target.classList?.contains('read-word')||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  const index=wordButtons.indexOf(e.target);if(index<0)return;
  const i=e.key==='Home'?0:e.key==='End'?wordButtons.length-1:Math.max(0,Math.min(wordButtons.length-1,index+(e.key==='ArrowRight'?1:-1)));
  e.preventDefault();moveWordFocus(wordButtons[i],true);
 });
 const voice=by('voice'), mix=by('voice-mixed'), dry=by('voice-dry'), auto=by('auto-voice');
 const clipPath=v=>typeof v==='string'&&/^audio\/[A-Za-z0-9_-]+\.mp3$/.test(v);
 const voices=pages.map((_,i)=>{
  const a=book.audioPages?.[i+1];
  if(!a||!clipPath(a.mixed)||!clipPath(a.dry)||!Number.isFinite(a.duration)||a.duration<=0)return null;
  const cues=Array.isArray(a.cues)?a.cues.map(c=>Array.isArray(c)?c:[c?.start,c?.text])
   .filter(([time,label])=>Number.isFinite(time)&&time>=0&&time<a.duration&&typeof label==='string'&&label.trim())
   .sort((x,y)=>x[0]-y[0]):[];
  return {...a,cues};
 });
 const cinemaVolume=by('cinema-level'), cinemaControls=by('cinema-controls');
 const cinemaFailed=new Set();
 let cinemaLevel=50, cinemaPage=-1;
 const cinema=typeof window.CinemaFX==='function'&&(window.AudioContext||window.webkitAudioContext)
  ?new window.CinemaFX(voice,{onState:cinemaState}):null;
 function stemReady(data){return !!data&&clipPath(data.effects)&&Number.isFinite(data.maxGain)&&data.maxGain>0&&data.maxGain<=2;}
 function usesStems(data,i){return !!cinema&&stemReady(data)&&!cinemaFailed.has(i);}
 function cinemaText(value=''){text('cinema-status',value);}
 function cinemaState(state){
  if(cinemaPage!==index||voiceMode!=='mixed'||cinemaControls.hidden)return;
  if(state==='loading'){cinemaText('المؤثرات بتتحمّل، والراوي مكمل.');return;}
  if(state==='ready'){cinemaText();return;}
  if(state!=='unavailable')return;
  const i=cinemaPage;
  cinemaFailed.add(i);
  if(cinemaLevel===50)configureVoice(i,voice.currentTime||0,!voice.paused&&!voice.ended,continuation);
  else {cinemaPage=-1;cinema.reset();cinemaText('التحكّم المنفصل في المؤثرات مش متاح هنا. رجّع المؤشر لـ٥٠٪ لتسمع النسخة السينمائية.');}
 }
 // At the authored 50% setting, play the native pre-mix; do not rely on a second audio engine.
 function customEffects(){return cinemaLevel!==50&&cinemaLevel>0;}
 function unlockCinema(){if(!cinemaControls.hidden&&voiceMode==='mixed'&&customEffects()&&usesStems(voices[index],index))cinema?.unlock();}
 const voiceSettings=by('voice-settings');
 by('narration').addEventListener('pointerdown',unlockCinema,true);
 by('narration').addEventListener('pointerup',unlockCinema,true);
 document.addEventListener('click',e=>{
  if(voiceSettings.open&&!by('narration').contains(e.target))voiceSettings.open=false;
 });
 voiceSettings.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&voiceSettings.open){
   e.preventDefault();e.stopPropagation();voiceSettings.open=false;
   voiceSettings.querySelector('summary').focus();
  }
 });
 by('narration').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')unlockCinema();},true);
 cinemaVolume.addEventListener('input',()=>{
  cinemaLevel=Number(cinemaVolume.value);
  text('cinema-meter',number(cinemaLevel)+'٪');
  cinema?.setLevel(cinemaLevel);
 });
 cinemaVolume.addEventListener('change',()=>{
  const data=voices[index];
  if(voiceMode!=='mixed'||!stemReady(data))return;
  const wantSeparate=customEffects()&&usesStems(data,index);
  const desired=new URL(cinemaLevel===50?data.mixed:data.dry,document.baseURI).href;
  if(voiceConfigured!==desired||(cinemaPage===index)!==wantSeparate){
   configureVoice(index,voice.currentTime||0,!voice.paused&&!voice.ended,continuation);
  }
  if(wantSeparate)unlockCinema();
 });
 const fullyVoiced=voices.length===15&&voices.every(Boolean);
 by('auto-voice-row').hidden=!fullyVoiced;
 let voiceMode='mixed', voiceJob=0, voiceConfigured='', voiceReadAlong=[], continuation=false, activeLine=-1, activeWord=null, wordRuns=[], followFrame=0;
 try{if(localStorage.getItem(voicePrefKey)==='dry')voiceMode='dry';}catch{}
 function voiceMessage(value=''){by('voice-status').textContent=value;}
 function setVoiceCue(line=-1,word=null){
  if(line!==activeLine){
   if(activeLine>=0)article.children[activeLine]?.classList.remove('reading-line');
   if(line>=0)article.children[line]?.classList.add('reading-line');
   activeLine=line;
  }
  if(word!==activeWord){
   activeWord?.classList.remove('reading-word');
   word?.classList.add('reading-word');
   activeWord=word;
  }
 }
 function appendWordTokens(node,value,track=false){
  const parts=value.match(/\s+|\S+/gu)||[];
  const keys=parts.map(keyOf).filter(Boolean),contexts=[];
  for(const exp of expressions){
   for(let i=0;i+exp.keys.length<=keys.length;i++)if(exp.keys.every((k,j)=>k===keys[i+j])){
    exp.keys.forEach((_,j)=>{if(!contexts[i+j])contexts[i+j]=exp;});
   }
  }
  const words=[],ends=[];
  let total=0,i=0;
  for(const part of parts){
   const key=keyOf(part);
   if(!key){node.append(document.createTextNode(part));continue;}
   const context=contexts[i++];
   const word=make('button',part,'read-word');
   word.type='button';word.tabIndex=-1;word.setAttribute('aria-haspopup','dialog');
   word.onclick=()=>showWord(word,key,context);
   node.append(word);wordButtons.push(word);
   if(!track)continue;
   words.push(word);
   const letters=part.replace(/[^a-z]/gi,'').length;
   total+=1+Math.sqrt(letters)*.46+(/[.!?]["'”’)]*$/.test(part)?.85:/[,;:]["'”’)]*$/.test(part)?.32:0);
   ends.push(total);
  }
  if(track)wordRuns.push({words,ends,total,text:value});
 }
 function followVoice(){
  if(!reading||!voiceConfigured||voice.currentSrc!==voiceConfigured)return;
  if(voice.ended){setVoiceCue();return;}
  const time=voice.currentTime;
  let line=voiceReadAlong.length-1;
  while(line>=0&&voiceReadAlong[line][0]>time)line--;
  const cue=voiceReadAlong[line], run=wordRuns[line];
  if(!cue||!run||run.text!==cue[1]||!run.total){setVoiceCue(line);return;}
  const end=voiceReadAlong[line+1]?.[0]??voices[index]?.duration;
  const span=end-cue[0];
  if(!(span>0)){setVoiceCue(line);return;}
  const target=(time-cue[0])/span*run.total;
  let low=0,high=run.ends.length-1;
  while(low<high){
   const mid=(low+high)>>1;
   if(run.ends[mid]<=target)low=mid+1;else high=mid;
  }
  setVoiceCue(line,run.words[low]);
 }
 function stopFollowing(){if(followFrame)cancelAnimationFrame(followFrame);followFrame=0;}
 function followTick(){
  followFrame=0;followVoice();
  if(!voice.paused&&!voice.ended&&!document.hidden)followFrame=requestAnimationFrame(followTick);
 }
 function stopVoice(reset=false){
  voiceJob++;
  continuation=false;
  voice.pause();stopFollowing();
  if(reset){cinemaPage=-1;cinema?.reset();cinemaText();}
  if(reset&&voice.getAttribute('src')){
   voiceConfigured='';
   voice.removeAttribute('src');
   voice.load();
   voiceReadAlong=[];
   setVoiceCue();
  }
 }
 function configureVoice(n,position=0,resume=false,continueAfter=false){
  const data=voices[n];
  by('narration').hidden=!data;
  modeListen.disabled=!data;
  setMode('read');
  mix.setAttribute('aria-pressed',String(voiceMode==='mixed'));
  dry.setAttribute('aria-pressed',String(voiceMode==='dry'));
  voiceMessage();setVoiceCue();
  const hasStem=voiceMode==='mixed'&&stemReady(data), separate=hasStem&&customEffects()&&usesStems(data,n);
  cinemaControls.hidden=!hasStem;
  cinemaPage=separate?n:-1;
  if(!separate)cinema?.reset();
  cinemaText(hasStem&&!separate&&customEffects()?'التحكّم المنفصل في المؤثرات مش متاح هنا. رجّع المؤشر لـ٥٠٪ لتسمع النسخة السينمائية.':'');
  if(!data){stopVoice(true);return;}
  const id=++voiceJob;
  continuation=continueAfter;
  voice.pause();
  voiceReadAlong=data.cues;
  const useDry=voiceMode==='dry'||separate||(hasStem&&cinemaLevel!==50);
  voiceConfigured=new URL(useDry?data.dry:data.mixed,document.baseURI).href;
  if(separate){
   cinema.setLevel(cinemaLevel);
   cinema.setScene(new URL(data.effects,document.baseURI).href,{maxGain:data.maxGain,expectedSrc:voiceConfigured});
  }
  function settled(){
   if(id!==voiceJob||voice.currentSrc!==voiceConfigured||!reading||document.hidden)return;
   if(position&&Number.isFinite(voice.duration))voice.currentTime=Math.min(position,Math.max(0,voice.duration-.08));
   if(resume)Promise.resolve(voice.play()).catch(()=>{
    if(id!==voiceJob)return;
    continuation=false;
    voiceMessage('القراءة جاهزة. اضغط تشغيل عشان تكمّل.');
   });
  }
  if(position||resume)voice.addEventListener('loadedmetadata',settled,{once:true});
  voice.src=voiceConfigured;
  voice.load();
 }
 function setMode(mode){
  modeRead.setAttribute('aria-pressed',String(mode==='read'));
  modeListen.setAttribute('aria-pressed',String(mode==='listen'));
 }
 modeRead.onclick=()=>{stopVoice();setMode('read');by('page-title').focus({preventScroll:true});};
 modeListen.onclick=()=>{
  if(!reading||!voices[index]||document.hidden)return;
  setMode('listen');unlockCinema();
  if(voice.paused)Promise.resolve(voice.play()).catch(()=>voiceMessage('القراءة جاهزة. اضغط تشغيل في المشغّل عشان تكمّل.'));

 };
 function chooseVoice(mode){
  if(!reading||!voices[index]||mode===voiceMode)return;
  const keep=voice.currentTime||0,playing=!voice.paused&&!voice.ended, autoRun=continuation;
  voiceMode=mode;try{localStorage.setItem(voicePrefKey,mode);}catch{}
  configureVoice(index,keep,playing,autoRun);if(mode==='mixed')unlockCinema();
 }
 mix.onclick=()=>chooseVoice('mixed');
 dry.onclick=()=>chooseVoice('dry');
 auto.onchange=()=>{continuation=fullyVoiced&&auto.checked&&!voice.paused&&!document.hidden;};
 voice.addEventListener('play',()=>{
  if(voice.paused||!reading||document.hidden||voice.src!==voiceConfigured){voice.pause();return;}
  stopFx();demo.pause();setMode('listen');voiceMessage();
  continuation=fullyVoiced&&auto.checked;
 });
 voice.addEventListener('error',()=>{
  if(!voiceConfigured||!voice.error||!reading)return;
  continuation=false;voiceMessage('ملف القراءة ما اشتغلش. جرّب النسخة التانية أو كمّل قراءة.');
 });
 for(const event of ['timeupdate','seeked'])voice.addEventListener(event,followVoice);
 voice.addEventListener('playing',()=>{if(!followFrame)followTick();});
 for(const event of ['pause','ended','emptied','error'])voice.addEventListener(event,stopFollowing);
 voice.addEventListener('ended',()=>{
  if(voice.ended&&voice.currentSrc===voiceConfigured)setVoiceCue();
  if(!reading||document.hidden||!fullyVoiced||!continuation||!auto.checked||index>=pages.length-1||voice.currentSrc!==voiceConfigured||!voice.ended)return;
  showPage(index+1,true,true);
 });
 let index=0, reading=false, ticket=0, expected='', intent=false, timer;
 let context, gain, nativeVolume=false;
 try { index=Math.max(0,Math.min(14,parseInt(localStorage.getItem(key),10)||0)); } catch {}
 function make(tag,txt,cls){const node=document.createElement(tag);if(txt!==undefined)node.textContent=txt;if(cls)node.className=cls;return node;}
 function text(id,value){by(id).textContent=value||'';}
 function message(txt=''){status.textContent=txt;}
 function setVolume(){
  const level=Number(volume.value)/100;
  text('level',number(volume.value)+'٪');
  if(gain){ gain.gain.setTargetAtTime(level,context.currentTime,.025); }
  else if(nativeVolume){audio.volume=level;}
 }
 function enableVolume(){
  if(!context&&!nativeVolume){
   const AudioEngine=window.AudioContext||window.webkitAudioContext;
   if(AudioEngine){
    try {
     context=new AudioEngine();
     gain=context.createGain();
     gain.gain.value=Number(volume.value)/100;
     context.createMediaElementSource(audio).connect(gain);
     gain.connect(context.destination);
    } catch {
     const failedContext=context;
     context=null;
     gain=null;
     failedContext?.close().catch(()=>{});
     nativeVolume=true;
    }
   } else nativeVolume=true;
   if(nativeVolume){
    setVolume();
    if(audio.volume!==Number(volume.value)/100){
     volume.disabled=true;
     text('level','من أزرار الجهاز');
    }
   }
  }
  if(context?.state!=='running')context?.resume().catch(()=>{});
 }
 function clearTimer(){clearTimeout(timer);timer=0;}
 function stopFx(reset=true, msg=''){
  ticket++;
  clearTimer();
  intent=false;
  expected='';
  audio.pause();
  if(reset&&audio.getAttribute('src')){
   audio.removeAttribute('src');
   audio.load();
  }
  fx.textContent='شغّل المؤثرات';
  message(msg);
 }
 function failure(token,msg){
  if(token===ticket&&intent)stopFx(true,msg);
 }
 fx.addEventListener('click',()=>{
  if(!reading)return;
  if(intent){stopFx();return;}
  demo.pause();stopVoice();
  const token=++ticket;
  const url=new URL('audio/fx-'+String(index+1).padStart(2,'0')+'.mp3',document.baseURI).href;
  expected=url;
  intent=true;
  fx.textContent='أوقف المؤثرات';
  message('بنحمّل مؤثرات الصفحة…');
  enableVolume();
  audio.src=url;
  timer=setTimeout(()=>failure(token,'تحميل المؤثرات اتأخر. جرّب تاني أو كمّل قراءة.'),12000);
  try {
   Promise.resolve(audio.play()).catch(error=>{
    if(error?.name==='AbortError'&&token!==ticket)return;
    failure(token,error?.name==='NotAllowedError'?'المتصفح ما سمحش بالصوت. اضغط تشغيل تاني.':'المؤثرات مش متاحة دلوقتي. تقدر تكمّل قراءة.');
   });
  } catch { failure(token,'المؤثرات مش متاحة دلوقتي. تقدر تكمّل قراءة.'); }
 });
 function current(){return reading&&intent&&audio.currentSrc===expected;}
 audio.addEventListener('playing',()=>{
  if(!current()||audio.paused)return;
  clearTimer();
  message(volume.disabled?'المؤثرات شغّالة. اضبط الصوت من أزرار الجهاز.':'المؤثرات شغّالة.');
 });
 audio.addEventListener('ended',()=>{if(current()&&audio.ended)stopFx(true,'مؤثرات الصفحة خلصت.');});
 audio.addEventListener('error',()=>{if(current()&&audio.error)failure(ticket,'ملف المؤثرات ما اشتغلش. تقدر تكمّل قراءة.');});
 volume.addEventListener('input',setVolume);
 demo.addEventListener('play',()=>{stopFx();stopVoice();});
 function stopMedia(){stopFx();stopVoice();demo.pause();}
 window.addEventListener('pagehide',stopMedia);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMedia();});
 function splitArabic(a){
  if(Array.isArray(a))return a.map(v=>typeof v==='string'?v:String(v?.text||'')).filter(Boolean);
  return typeof a==='string'?a.split(/\n+/).map(t=>t.trim()).filter(Boolean):[];
 }
 const translationLabels={ar:'الترجمة العربية',en:'English original',hi:'हिन्दी अनुवाद',bn:'বাংলা অনুবাদ'};
 function showTranslationPage(){
  const page=pages[index], lang=translationLanguage.value in translationLabels?translationLanguage.value:'ar';
  const value=page?.translations?.[lang] ?? (lang==='ar'?page?.translation:lang==='en'?page?.paragraphs?.map(item=>{
   if(typeof item==='string')return item;
   return item?.role?item.role+': '+item.text:item?.text;
  }):undefined);
  const defs=splitArabic(value);
  by('translation-title').textContent=translationLabels[lang];
  by('translation-title').lang=lang;by('translation-title').dir=lang==='ar'?'rtl':'ltr';
  arabic.lang=lang;arabic.dir=lang==='ar'?'rtl':'ltr';
  arabic.replaceChildren(...(defs.length?defs.map(t=>make('p',t,'translation-paragraph')):[make('p','النص باللغة دي مش متاح للصفحة دي.','translation-paragraph')]));
  if(!defs.length){arabic.lang='ar';arabic.dir='rtl';}
 }
 if(book_lang)translationLanguage.value=book_lang.lang;
 translationLanguage.onchange=()=>{book_lang?.set(translationLanguage.value);if(reading)showTranslationPage();};
 function setTranslation(expanded){
  translation.hidden=!expanded;
  translate.setAttribute('aria-expanded',String(expanded));
  translate.setAttribute('aria-label',expanded?'اخفِ النص المترجم':'اعرض النص باللغة المختارة');
 }
 translate.onclick=()=>{
  const expand=translation.hidden;
  setTranslation(expand);
  if(expand)translation.scrollIntoView({behavior:'auto',block:'nearest'});
 };
 function reviewUpdate(){
  const has=savedPhrases.has(index);
  savePhrase.setAttribute('aria-pressed',String(has));
  savePhrase.textContent=has?'احذف من مراجعتي':'احفظ في مراجعتي';
  text('review-count',number(savedPhrases.size));
 }
 function closeReview(){
  if(reviewPanel.open&&typeof reviewPanel.close==='function')reviewPanel.close();
  else reviewPanel.removeAttribute('open');
  reviewButton.focus({preventScroll:true});
 }
 savePhrase.onclick=()=>{
  if(!pages[index]?.phrase||!pages[index]?.gloss)return;
  if(savedPhrases.has(index))savedPhrases.delete(index);
  else savedPhrases.add(index);
  try{localStorage.setItem(reviewKey,JSON.stringify([...savedPhrases]));text('review-storage','');}
  catch{text('review-storage','الحفظ في المتصفح مش متاح؛ المراجعة لسه موجودة في الصفحة المفتوحة.');}
  reviewUpdate();
 };
 reviewButton.onclick=()=>{
  if(!reading)return;
  reviewList.replaceChildren();
  const order=pages.map((p,i)=>({p,i})).filter(({p})=>p.phrase&&p.gloss)
    .sort((a,b)=>Number(savedPhrases.has(b.i))-Number(savedPhrases.has(a.i))||a.i-b.i);
  for(const {p,i} of order){
   const item=make('li'), go=make('button',p.phrase);
   go.type='button';go.lang='en';go.dir='ltr';
   go.setAttribute('aria-label',p.phrase+' · صفحة '+number(i+1));
   go.onclick=()=>{closeReview();showPage(i);};
   const meaning=make('p',(savedPhrases.has(i)?'✓ ':'')+p.gloss+' · صفحة '+number(i+1));
   item.append(go,meaning);reviewList.append(item);
  }
  if(typeof reviewPanel.showModal==='function')reviewPanel.showModal();
  else reviewPanel.setAttribute('open','');
  by('review-close').focus({preventScroll:true});
 };
 by('review-close').onclick=closeReview;
 function showPage(i,focus=true,autoPlay=false){
  if(!hasData)return;
  stopMedia();
  index=Math.max(0,Math.min(pages.length-1,i));
  reading=true;
  cover.hidden=true;reader.hidden=false;home.hidden=false;
  try{localStorage.setItem(key,String(index));}catch{}
  const page=pages[index];
  toc.value=String(index);
  text('folio',number(index+1)+' / '+number(pages.length));
  closeWord(false);wordButtons=[];tabWord=null;
  const heading=by('page-title');heading.replaceChildren();appendWordTokens(heading,page.title);
  text('title-ar',page.ar);
  configureVoice(index,0,autoPlay,autoPlay);
  article.replaceChildren();wordRuns=[];
  for(const item of page.paragraphs){
   const value=typeof item==='string'?item:item?.text;
   if(!value)continue;
   const p=make('p');
   const role=typeof item?.role==='string'?item.role.trim():'';
   if(role){
    const speaker=make('span',undefined,'speaker');appendWordTokens(speaker,role+': ');
    p.append(speaker);
   }
   appendWordTokens(p,value,true);article.append(p);
  }
  moveWordFocus(wordButtons[0]);
  showTranslationPage();
  setTranslation(false);
  by('cue-card').hidden=!(page.phrase&&page.gloss);
  text('phrase',page.phrase);text('gloss',page.gloss);reviewUpdate();
  by('prev').disabled=index===0;by('next').disabled=index===pages.length-1;
  if(focus){
   by('page-title').focus({preventScroll:true});
   reader.scrollIntoView({behavior:'auto',block:'start'});
  }
 }
 function showCover(){
  closeWord(false);stopMedia();stopVoice(true);reading=false;reader.hidden=true;cover.hidden=false;home.hidden=true;
  start.textContent=index?'كمّل من صفحة '+number(index+1):'افتح الكتاب';
  start.focus({preventScroll:true});window.scrollTo(0,0);
 }
 const available=voices.filter(Boolean).length;
 text('audio-coverage',available===15?'الكتاب الصوتي كامل مع المؤثرات.':available===1?'الصفحة الأولى مسجّلة بصوت الشخصيات. باقي الصفحات للقراءة ومعاها مؤثرات.':available>1?'فيه صفحات مسجّلة بصوت الشخصيات. باقي الصفحات للقراءة ومعاها مؤثرات.':'الكتاب دلوقتي للقراءة ومعاه مؤثرات من غير سرد.');
 if(book.titleAr){text('cover-title',book.titleAr);text('paper-book',book.titleAr);}
 if(book.title)text('cover-en',book.title);
 if(book.hook)text('cover-hook',book.hook);
 if(book.titleAr)document.title=book.titleAr+' | Mr. Robinho';
 if(typeof book.narratorLabel==='string'&&book.narratorLabel.trim()){
  text('narrator-label',book.narratorLabel);
  if(fullyVoiced){text('cover-narrator','صوت الراوي: '+book.narratorLabel);by('cover-narrator').hidden=false;}
 }
 const credits=Array.isArray(book.credits)?book.credits:typeof book.credits==='string'?[book.credits]:[];
 for(const line of credits){if(typeof line==='string')by('credits-extra').append(make('p',line));}
 if(book.castDemo===true){demo.src='audio/cast-demo.mp3';by('demo').hidden=false;}
 if(hasData){
  pages.forEach((p,i)=>{const opt=make('option',number(i+1)+' · '+(p.ar||p.title));opt.value=String(i);toc.append(opt);});
  start.disabled=false;
  start.textContent=index?'كمّل من صفحة '+number(index+1):'افتح الكتاب';
  start.onclick=()=>{
   showPage(index);
   if(!fullyVoiced||document.hidden)return;
   unlockCinema();
   // Start in the click itself: Safari can reject delayed or gesture-free play().
   Promise.resolve(voice.play()).catch(()=>voiceMessage('القراءة جاهزة. اضغط تشغيل عشان تسمعها.'));
  };
 }else text('boot-status','صفحات القصة مش جاهزة في النسخة دي.');
 toc.onchange=()=>showPage(Number(toc.value));
 by('prev').onclick=()=>showPage(index-1);
 by('next').onclick=()=>showPage(index+1);
 home.onclick=showCover;
})();
