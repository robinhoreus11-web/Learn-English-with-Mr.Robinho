'use strict';
/* Private recast transport: one audio element, one current URL, no initial play. */
window.RecastTransport=function RecastTransport(cfg){
 const a=cfg.audio, buttons=cfg.buttons, note=cfg.note, root=cfg.root;
 let staged=null, objectURL=null, fetchJob=null;
 const ua=window.navigator?.userAgent||'';
 const stagedMedia=cfg.stageMedia??(/AppleWebKit/.test(ua)&&(/iPhone|iPad|iPod/.test(ua)||(!/Chrome|Chromium|Edg|OPR|Android/.test(ua)&&/Safari/.test(ua))));
 let desired='cinema', loaded=null, pending=null, serial=0, intentEpoch=0, unavailable=false;
 try{if(localStorage.getItem(cfg.key)==='dry')desired='dry';}catch{}
 const isScene=voice=>cfg.isScene?cfg.isScene(voice):voice==='recast';
 const recast=()=>isScene(cfg.voice());
 const prohibited=()=>cfg.noEffects?.()===true;
 const matched=r=>!!r&&r.id===serial&&r.page===cfg.page()&&r.voice===cfg.voice()&&a.src===r.url;
 const status=x=>{note.textContent=x};
 function controls(){
  root.hidden=!recast();
  const fx=desired==='cinema'&&!unavailable&&!prohibited();
  for(const b of buttons){b.disabled=prohibited();b.setAttribute('aria-pressed',String((b.dataset.recastTrack==='cinema')===fx));}
  if(!recast())status('');
  else if(prohibited())status('المؤثرات مقفولة في صفحة آية الكرسي. التلاوة اختيارية بضغطة منك.');
  else if(unavailable)status('النسخة السينمائية مش متاحة للصفحة دي دلوقتي؛ الصفحة دلوقتي على «صوت بس».');
  else status('');
 }
 function clearStage(){
  if(staged)staged.controller.abort();staged=null;fetchJob=null;
  if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null;}
 }
 function resetPending(){clearStage();pending=null;++serial;return serial;}
 function load(time=0,resume=false,skipFx=false){
  cfg.onTrack?.(null);
  const id=resetPending(), page=cfg.page(), voice=cfg.voice();
  const cinema=isScene(voice)&&desired==='cinema'&&!skipFx&&!prohibited();
  const url=new URL(cfg.mediaURL(page,voice,cinema),document.baseURI).href;
  if(stagedMedia&&isScene(voice)){
   const controller=new AbortController();
   const r=staged={id,page,voice,url,cinema,time,resume,controller};
   loaded=null;a.removeAttribute('src');a.load();
   status('بيجهّز '+(cinema?'الصوت السينمائي':'صوت الصفحة')+'…');
   const timeout=setTimeout(()=>controller.abort(),12000);
   fetchJob=fetch(url,{credentials:'same-origin',signal:controller.signal}).then(async response=>{
    if(!response.ok||!/^audio\//i.test(response.headers.get('Content-Type')||''))throw Error('Audio unavailable');
    const blob=await response.blob();if(blob.size<1024)throw Error('Audio is empty');
    if(staged!==r||r.id!==serial||!cfg.active())return false;
    objectURL=URL.createObjectURL(blob);staged=null;fetchJob=null;
    loaded={id,page,voice,url:objectURL,originURL:url,cinema};
    if(r.time>0||r.resume)pending={...loaded,time:r.time,resume:r.resume};
    a.src=objectURL;cfg.onTrack?.(loaded);controls();return true;
   }).catch(()=>{
    if(staged!==r||r.id!==serial||!cfg.active())return false;
    staged=null;fetchJob=null;
    if(cinema){
     unavailable=true;controls();load(r.time,r.resume,true);
     return awaitSource();
    }
    status('الصوت مش متاح دلوقتي. اختار «سينمائي» أو «صوت بس» عشان تعيد المحاولة.');
    return false;
   }).finally(()=>clearTimeout(timeout));
   return url;
  }
  loaded={id,page,voice,url,originURL:url,cinema};
  if(time>0||resume)pending={...loaded,time,resume};
  if(a.src!==url)a.src=url;
  else if(a.src===a.currentSrc&&a.readyState>=1&&!pending){try{a.currentTime=0}catch{}}
  cfg.onTrack?.(loaded);
  if(a.src===a.currentSrc&&a.readyState>=1&&pending)ready();
  return url;
 }
 function awaitSource(){return fetchJob||Promise.resolve(!!loaded);}
 function cancelResume(){++intentEpoch;if(pending)pending.resume=false;if(staged)staged.resume=false;}
 function stopPendingPlay(){if((matched(pending)&&pending.resume)||staged?.resume){cancelResume();return true}return false}
 function reset(){resetPending();loaded=null;cfg.onTrack?.(null);}
 function metadataReady(){
  return matched(loaded)&&a.currentSrc===loaded.url;
 }
 function ready(){
  if(!metadataReady())return false;
  if(!matched(pending))return true;
  const r=pending;pending=null;
  if(Number.isFinite(a.duration)&&a.duration>0&&r.time>0){
   const end=Math.max(0,a.duration-.045);
   try{a.currentTime=Math.min(end,r.time);}catch{}
  }
  if(r.resume&&a.paused&&cfg.active()){
   const id=loaded.id, intent=intentEpoch;
   Promise.resolve().then(()=>{
    if(!matched(loaded)||loaded.id!==id||intent!==intentEpoch||!cfg.active()||a.currentSrc!==loaded.url||!a.paused)return;
    cfg.resume().catch(()=>{
     if(matched(loaded)&&loaded.id===id&&intent===intentEpoch&&cfg.active())cfg.playRejected();
    });
   });
  }
  return true;
 }
 function choose(next){
  if(!recast()||prohibited()||!cfg.active()||!['dry','cinema'].includes(next))return;
  if(next===desired&&(loaded||staged)&&!(unavailable&&next==='cinema')){
   if(next==='cinema')cfg.onGesture?.();
   return;
  }
  if(!unavailable&&!staged&&!pending&&matched(loaded)&&!a.error){
   const selectedCinema=next==='cinema';
   const target=new URL(cfg.mediaURL(loaded.page,loaded.voice,selectedCinema),document.baseURI).href;
   if(target===loaded.originURL){
    desired=next;loaded.cinema=selectedCinema;
    try{localStorage.setItem(cfg.key,next);}catch{}
    controls();cfg.onTrack?.(loaded);if(selectedCinema)cfg.onGesture?.();return;
   }
  }
  const r=staged??(matched(pending)?pending:null);
  const time=r?.time??(Number.isFinite(a.currentTime)?a.currentTime:0);
  const resume=r?.resume??(!a.paused&&!a.ended);
  cfg.beforeSwitch();a.pause();desired=next;unavailable=false;
  try{localStorage.setItem(cfg.key,next);}catch{}
  controls();load(time,resume);if(next==='cinema')cfg.onGesture?.();
 }
 function restoreBaked(){
  if(!matched(loaded)||!loaded.cinema||!cfg.active())return;
  const r=matched(pending)?pending:null;
  const time=r?.time??(Number.isFinite(a.currentTime)?a.currentTime:0);
  const resume=r?.resume??(!a.paused&&!a.ended);
  cfg.beforeSwitch();a.pause();load(time,resume);
 }
 function error(){
  if(!a.error||!matched(loaded)||(a.currentSrc&&a.currentSrc!==loaded.url)||!cfg.active())return false;
  if(!loaded.cinema)return false;
  const r=matched(pending)?pending:null;
  const time=r?.time??a.currentTime;
  const resume=r?.resume??cfg.wasPlaying();
  cfg.beforeSwitch();a.pause();unavailable=true;controls();load(time,resume,true);
  return true;
 }
 for(const b of buttons)b.addEventListener('click',()=>choose(b.dataset.recastTrack));
 return {recast, cinematic:()=>recast()&&desired==='cinema'&&!prohibited(), restoreBaked, awaitSource, sourcePending:()=>!!fetchJob, metadataReady, cancelResume, stopPendingPlay, reset, ready, error, controls, begin(){unavailable=false;controls();return load()}, choose};
};
