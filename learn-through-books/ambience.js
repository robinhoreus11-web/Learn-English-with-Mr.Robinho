'use strict';
(()=>{
 const panel=document.getElementById('ambient-tools'),audio=document.getElementById('ambient-audio');
 const buttons=[...panel.querySelectorAll('[data-ambient]')];
 const message=document.getElementById('ambient-message'), reader=document.getElementById('reader');
 const tracks={waves:'ambience/waves-long.mp3',rain:'ambience/rain-long.mp3',fire:'ambience/fire.mp3'};
 /* volume through Web Audio, because iPhones ignore audio.volume */
 const slider=document.getElementById('ambient-volume'), vkey='rb.books.ambient.volume.v1';
 let vol=1, ctx=null, gain=null;
 try{const v=parseFloat(localStorage.getItem(vkey));if(v>=0.2&&v<=2)vol=v}catch{}
 if(slider)slider.value=String(vol);
 function graph(){if(ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;ctx=new C();gain=ctx.createGain();gain.gain.value=vol;ctx.createMediaElementSource(audio).connect(gain).connect(ctx.destination)}catch{ctx=null;gain=null;try{audio.volume=Math.min(1,vol)}catch{}}}
 slider?.addEventListener('input',()=>{vol=parseFloat(slider.value)||1;try{localStorage.setItem(vkey,String(vol))}catch{}if(gain)gain.gain.setTargetAtTime(vol,ctx.currentTime,0.05);else{try{audio.volume=Math.min(1,vol)}catch{}}});
 let mode='off',rev=0;
 const draw=()=>buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.ambient===mode)));
 function start(next){
  const request=++rev;message.textContent='';
  if(next==='off'){mode='off';audio.pause();draw();return}
  if(next!==mode||!audio.getAttribute('src')){audio.pause();audio.src=tracks[next];}
  mode=next;draw();graph();if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});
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
