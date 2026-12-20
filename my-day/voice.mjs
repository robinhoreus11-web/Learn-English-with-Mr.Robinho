let worker, idle, running;
function release(){clearTimeout(idle);worker?.terminate();worker=null;}
function bounded(promise, ms, signal){
 return new Promise((resolve,reject)=>{
  const done=(error,value)=>{clearTimeout(timer);signal?.removeEventListener('abort',abort);if(error)reject(error);else resolve(value)};
  const abort=()=>done(Error('Cancelled'));
  const timer=setTimeout(()=>done(Error('Decode timeout')),ms);
  Promise.resolve(promise).then(v=>done(null,v),e=>done(e));
  if(signal?.aborted)abort();else signal?.addEventListener('abort',abort,{once:true});
 });
}
export async function toMono(blob,context,signal){
 if(!context)throw Error('Browser audio unavailable');
 let decoded;
 try{decoded=await bounded((async()=>context.decodeAudioData(await blob.arrayBuffer()))(),12000,signal);}
 finally{void context.close().catch(()=>{});}
 if(!decoded.duration||decoded.duration>46)throw Error('Audio too long');
 const n=Math.min(45*16000,Math.ceil(decoded.duration*16000)),pcm=new Float32Array(n);
 const chans=Array.from({length:decoded.numberOfChannels},(_,i)=>decoded.getChannelData(i));
 const step=decoded.sampleRate/16000;
 for(let i=0;i<n;i++){
  const a=Math.min(decoded.length-1,Math.floor(i*step)),b=Math.min(decoded.length,Math.max(a+1,Math.floor((i+1)*step)));
  let sum=0;
  for(const channel of chans)for(let k=a;k<b;k++)sum+=channel[k];
  pcm[i]=sum/(chans.length*(b-a));
 }
 if(!pcm.some(v=>Math.abs(v)>.002))throw Error('No audible speech');
 return pcm;
}
export function transcribe(samples,language,progress,signal){
 if(signal?.aborted)return Promise.reject(Error('Cancelled'));
 if(running)return Promise.reject(Error('Busy'));
 clearTimeout(idle);
 worker??=new Worker(new URL('./voice-worker.mjs?v=stt2',import.meta.url),{type:'module'});
 const w=worker;
 return new Promise((resolve,reject)=>{
 let idleTimer,limit,finished=false;
 const abort=()=>finish(Error('Cancelled'));
 const finish=(error,text)=>{
  if(finished)return;finished=true;running=null;clearTimeout(idleTimer);clearTimeout(limit);
  signal?.removeEventListener('abort',abort);w.onmessage=null;w.onerror=null;
  if(error){release();reject(error)}else{idle=setTimeout(release,120000);resolve(text)};
 };
 const reset=()=>{clearTimeout(idleTimer);idleTimer=setTimeout(()=>finish(Error('No progress')),65000);};
 running=abort;signal?.addEventListener('abort',abort,{once:true});
 limit=setTimeout(()=>finish(Error('Took too long')),240000);reset();
 w.onmessage=({data})=>{
  if(data.status==='done')finish(null,{text:data.text,incomplete:data.incomplete===true});
  else if(data.status==='error')finish(Error(data.detail));
  else {reset();progress(data);}
 };
 w.onerror=e=>finish(Error(e.message||'Model failed'));
 try{w.postMessage({samples,language},[samples.buffer]);}catch(error){finish(error);}
 });
}

export function cancelTranscription(){if(running)running();else release()}
