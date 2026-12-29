'use strict';
window.CaseSceneAudio=(audio,select,status,retry,page,book)=>{
 let controller=null,objectURL=null,closed=false,job=0;
 const ua=navigator.userAgent;
 const staged=/AppleWebKit/.test(ua)&&(/iPhone|iPad|iPod/.test(ua)||(!/Chrome|Chromium|Edg|OPR|Android/.test(ua)&&/Safari/.test(ua)));
 function reset(){
  controller?.abort();controller=null;audio.pause();
  audio.removeAttribute('src');audio.load();
  if(objectURL)URL.revokeObjectURL(objectURL);objectURL=null;
 }
 function prefix(v){
  if(book==='third')return v==='cinema'?(page===10?'nicole-drama-cast':'nicole-drama-cinema'):v==='dry'?'nicole-drama-cast':'cast';
  return v==='cinema'?'cinema':v==='dry'?'recast':v==='original-nicole'?'nicole':'empty-place';
 }
 function load(){
  if(closed)return;
  const version=++job;
  reset();retry.hidden=true;
  const src='audio/'+prefix(select.value)+'-'+String(page+1).padStart(2,'0')+'.mp3?v=case-audio-21';
  if(!staged){audio.hidden=false;audio.src=src;status.textContent='';return}
  audio.hidden=true;status.textContent='بيجهّز صوت المشهد…';
  controller=new AbortController();const mine=controller;
  const timer=setTimeout(()=>mine.abort(),12000);
  fetch(src,{signal:mine.signal,credentials:'same-origin'}).then(async r=>{
   if(!r.ok||!String(r.headers.get('Content-Type')||'').toLowerCase().startsWith('audio/'))throw Error('Audio unavailable');
   const b=await r.blob();if(b.size<1024)throw Error('Audio unavailable');
   if(version!==job||closed)return;
   objectURL=URL.createObjectURL(b);audio.src=objectURL;
   audio.hidden=false;status.textContent='';
  }).catch(()=>{
   if(version!==job||closed)return;
   status.textContent='المشهد ما اتحمّلش. جرّب تاني أو اختار «صوت بس».';
   retry.hidden=false;
  }).finally(()=>clearTimeout(timer));
 }
 const onError=()=>{if(!closed&&!audio.hidden&&audio.getAttribute('src')&&audio.error){status.textContent='المشهد ما اشتغلش. جرّب تاني أو اختار «صوت بس».';retry.hidden=false;}};
 audio.addEventListener('error',onError);
 select.addEventListener('change',load);
 retry.addEventListener('click',load);
 load();
 return ()=>{closed=true;++job;audio.removeEventListener('error',onError);select.removeEventListener('change',load);retry.removeEventListener('click',load);reset()};
};
