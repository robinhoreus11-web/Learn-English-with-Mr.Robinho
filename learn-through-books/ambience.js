'use strict';
(()=>{
 const panel=document.getElementById('ambient-tools'),audio=document.getElementById('ambient-audio');
 const buttons=[...panel.querySelectorAll('[data-ambient]')];
 const message=document.getElementById('ambient-message'), reader=document.getElementById('reader');
 const tracks={waves:'ambience/waves.mp3',rain:'ambience/rain.mp3'};
 let mode='off',rev=0;
 const draw=()=>buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.ambient===mode)));
 function start(next){
  const request=++rev;message.textContent='';
  if(next==='off'){mode='off';audio.pause();draw();return}
  if(next!==mode||!audio.getAttribute('src')){audio.pause();audio.src=tracks[next];}
  mode=next;draw();
  audio.play().catch(err=>{if(request!==rev||err.name==='AbortError')return;mode='off';draw();message.textContent='الخلفية ما اشتغلتش. اضغط على الصوت مرة تانية.'});
 }
 for(const b of buttons)b.addEventListener('click',()=>start(b.dataset.ambient));
 function silence(){++rev;audio.pause()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
 window.addEventListener('pagehide',silence);
 for(const id of ['openCover','openBook','read','listen']){
  document.getElementById(id).addEventListener('click',()=>{if(!reader.hidden&&mode!=='off'&&audio.paused)start(mode)});
 }
 document.getElementById('closeBook').addEventListener('click',silence);
 audio.addEventListener('error',()=>{if(mode==='off'||reader.hidden)return;mode='off';draw();message.textContent='ملف الخلفية لم يُحمّل. جرّب الصوت تاني.'});
 draw();
})();
