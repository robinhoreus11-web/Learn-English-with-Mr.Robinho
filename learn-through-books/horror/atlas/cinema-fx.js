/* Optional synchronized Foley. The narration element is only observed, never routed or modified. */
(function (host) {
 'use strict';
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 class CinemaFX {
  constructor(narration,{onState=()=>{},cacheSize=2,timeout=16000}={}) {
   this.n=narration;this.onState=onState;this.cacheSize=clamp(Math.round(cacheSize)||1,1,4);
   this.timeout=timeout;this.cache=new Map();this.level=50;this.scene=null;
   this.ctx=null;this.gain=null;this.source=null;this.pending=null;this.status='idle';
   this.playing=false;this.dead=false;this.hidden=false;
   this.handlers={
    playing:()=>{this.playing=true;this.sync();},
    seeking:()=>{this.playing=false;this.stop();},
    seeked:()=>{this.playing=!this.n.paused&&this.n.readyState>=3;this.sync();},
    ratechange:()=>this.sync(),
    waiting:()=>this.disarm(),
    pause:()=>this.disarm(),
    ended:()=>this.disarm(),
    emptied:()=>this.disarm(),
    loadstart:()=>this.disarm(),
    error:()=>this.disarm()
   };
   for(const [type,fn] of Object.entries(this.handlers))narration.addEventListener(type,fn);
   this.leave=()=>{this.hidden=true;this.playing=false;this.clear();if(this.status==='loading')this.report('idle');};
   this.enter=()=>{this.hidden=false;};
   host.addEventListener?.('pagehide',this.leave);
   host.addEventListener?.('pageshow',this.enter);
  }
  report(status){
   if(this.status===status)return;
   this.status=status;
   try{this.onState(status);}catch{}
  }
  disarm(){this.playing=false;this.stop();}
  setScene(url,{maxGain=1.25,expectedSrc}={}){
   if(this.dead)return;
   if(!url){this.reset();return;}
   const limit=Number(maxGain);
   maxGain=Number.isFinite(limit)?clamp(limit,0,2):1;
   if(this.scene?.url===url&&this.scene.expectedSrc===expectedSrc){
    this.scene.maxGain=maxGain;this.applyGain();return;
   }
   this.clear();
   this.scene={url,maxGain,expectedSrc,buffer:null};
   this.report('idle');
   this.applyGain();
   this.sync();
  }
  setLevel(value){
   if(this.dead||!Number.isFinite(Number(value)))return;
   this.level=clamp(Number(value),0,100);this.applyGain();
  }
  applyGain(){
   if(!this.gain)return;
   const limit=this.scene?.maxGain??1;
   // Half travel is authored mix. Never exceed the measured room available on this page.
   const level=this.level<=50?Math.min(this.level/50,limit):Math.min(1,limit)+(limit-Math.min(1,limit))*((this.level-50)/50);
   const p=this.gain.gain,t=this.ctx.currentTime;
   p.cancelScheduledValues(t);
   if(level===0)p.setValueAtTime(0,t);
   else p.setTargetAtTime(level,t,.012);
  }
  unlock(){
   if(this.dead||this.hidden)return;
   try{
    if(!this.ctx){
     const Engine=host.AudioContext||host.webkitAudioContext;
     if(!Engine){this.report('unavailable');return;}
     this.ctx=new Engine();
     this.gain=this.ctx.createGain();
     this.gain.gain.value=0;
     this.gain.connect(this.ctx.destination);
     this.applyGain();
     this.ctx.onstatechange=()=>{
      if(this.dead)return;
      if(this.ctx.state==='running')this.sync();
      else this.stop();
     };
    }
    if(this.ctx.state==='running'){if(!this.source)this.sync();return;}
    // Invoke resume before yielding; iOS requires the initiating gesture.
    Promise.resolve(this.ctx.resume()).then(()=>this.sync(),()=>{
     if(this.scene&&this.ctx.state!=='running')this.report('unavailable');
    });
   }catch{this.report('unavailable');}
  }
  matches(){
   const expected=this.scene?.expectedSrc;
   if(!expected)return true;
   const src=this.n.currentSrc||this.n.src;
   if(typeof expected==='function')return expected(src)===true;
   try{return new URL(expected,host.document?.baseURI).href===src;}
   catch{return expected===src;}
  }
  eligible(){
   return !this.dead&&!this.hidden&&this.scene&&this.playing&&this.matches()&&
    !this.n.paused&&!this.n.seeking&&!this.n.ended&&this.n.readyState>=3;
  }
  sync(){
   this.stop();
   if(!this.eligible())return;
   if(!this.ctx){if(!host.AudioContext&&!host.webkitAudioContext)this.report('unavailable');return;}
   if(this.ctx.state!=='running')return;
   const scene=this.scene;
   if(!scene.buffer){this.load(scene);return;}
   const at=this.n.currentTime,rate=this.n.playbackRate;
   if(!Number.isFinite(at)||at<0||at>=scene.buffer.duration||!Number.isFinite(rate)||rate<=0)return;
   try{
    const source=this.ctx.createBufferSource();
    source.buffer=scene.buffer;
    source.playbackRate.value=rate;
    source.connect(this.gain);
    source.onended=()=>{if(this.source===source)this.stop();};
    this.source=source;source.start(0,at);
   }catch{this.stop();this.report('unavailable');}
  }
  load(scene){
   if(this.pending?.scene===scene||scene.failed)return;
   if(this.cache.has(scene.url)){
    scene.buffer=this.cache.get(scene.url);this.cache.delete(scene.url);this.cache.set(scene.url,scene.buffer);
    this.report('ready');this.sync();return;
   }
   const job={scene,controller:new AbortController(),timer:null};
   this.pending=job;
   this.report('loading');
   job.timer=setTimeout(()=>{
    if(this.pending!==job)return;
    job.controller.abort();this.pending=null;scene.failed=true;this.report('unavailable');
   },this.timeout);
   Promise.resolve().then(()=>this.pending===job?host.fetch(scene.url,{signal:job.controller.signal,credentials:'same-origin'}):null).then(response=>{
    if(this.pending!==job)return null;
    if(!response.ok)throw new Error('FX HTTP '+response.status);
    return response.arrayBuffer();
   }).then(bytes=>{
    if(this.pending!==job||!bytes)return null;
    return new Promise((resolve,reject)=>{
     const result=this.ctx.decodeAudioData(bytes,resolve,reject);
     if(result?.then)result.then(resolve,reject);
    });
   }).then(buffer=>{
    if(this.pending!==job||this.scene!==scene||!buffer)return;
    clearTimeout(job.timer);this.pending=null;
    scene.buffer=buffer;this.cache.set(scene.url,buffer);
    while(this.cache.size>this.cacheSize)this.cache.delete(this.cache.keys().next().value);
    this.report('ready');this.sync();
   }).catch(()=>{
    if(this.pending!==job)return;
    clearTimeout(job.timer);this.pending=null;
    scene.failed=true;this.report('unavailable');
   });
  }
  stop(){
   const source=this.source;
   if(!source)return;
   this.source=null;source.onended=null;
   try{source.stop();}catch{}
   try{source.disconnect();}catch{}
  }
  clear(){
   this.stop();
   if(this.pending){
    const job=this.pending;this.pending=null;
    clearTimeout(job.timer);job.controller.abort();
   }
  }
  reset(){this.clear();this.scene=null;this.report('idle');}
  destroy(){
   if(this.dead)return;
   this.dead=true;this.reset();this.cache.clear();
   for(const [type,fn] of Object.entries(this.handlers))this.n.removeEventListener(type,fn);
   host.removeEventListener?.('pagehide',this.leave);
   host.removeEventListener?.('pageshow',this.enter);
   if(this.ctx){
    this.ctx.onstatechange=null;this.gain?.disconnect();
    try{Promise.resolve(this.ctx.close()).catch(()=>{});}catch{}
   }
  }
 }
 if(typeof module!=='undefined'&&module.exports)module.exports=CinemaFX;
 else host.CinemaFX=CinemaFX;
})(globalThis);
