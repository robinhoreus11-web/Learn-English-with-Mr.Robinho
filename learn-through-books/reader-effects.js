'use strict';
(()=>{
 const control=document.getElementById('paper-sound');
 if(!control)return;
 const key='rb.books.paper-sound.v1';
 let enabled=true,ctx,buffer,last=null;
 try{enabled=localStorage.getItem(key)!=='off'}catch{}
 function draw(){control.setAttribute('aria-pressed',String(enabled));control.textContent=enabled?'صوت الورق: شغّال':'صوت الورق: مطفيّ'}
 draw();
 control.addEventListener('click',()=>{
  enabled=!enabled;try{localStorage.setItem(key,enabled?'on':'off')}catch{}
  if(!enabled&&last){try{last.stop()}catch{}last=null}draw();
 });
 window.playBookPaperTurn=function(narrating=false){
  if(!enabled)return;
  try{
   const AudioCtor=window.AudioContext||window.webkitAudioContext;
   if(!AudioCtor)return;
   ctx??=new AudioCtor();
   if(!buffer){
    buffer=ctx.createBuffer(1,Math.round(ctx.sampleRate*.30),ctx.sampleRate);
    const a=buffer.getChannelData(0);
    let slow=0, fast=0;
    for(let i=0;i<a.length;i++){
     const t=i/a.length, n=Math.random()*2-1;
     slow=.94*slow+.06*n;fast=.52*fast+.48*n;
     const flex=.45*Math.exp(-Math.pow((t-.17)/.08,2))+.83*Math.exp(-Math.pow((t-.39)/.17,2))+.23*Math.exp(-Math.pow((t-.79)/.11,2));
     a[i]=(fast-slow)*flex*Math.min(1,t*65,(1-t)*35)*(.9+.1*Math.sin(t*190));
    }
   }
   const play=()=>{if(!enabled||document.hidden||document.getElementById('reader').hidden)return;
    if(last){try{last.stop()}catch{}}
    const src=ctx.createBufferSource(), gain=ctx.createGain();last=src;
    gain.gain.value=narrating ? .055 : .12;
    src.buffer=buffer;src.connect(gain);gain.connect(ctx.destination);
    src.onended=()=>{src.disconnect();gain.disconnect();if(last===src)last=null};
    src.start();
   };
   if(ctx.state==='running')play();else ctx.resume().then(play).catch(()=>{});
  }catch{}
 };
})();
