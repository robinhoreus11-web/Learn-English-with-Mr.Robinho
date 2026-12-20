let worker, idle, running;
function release(){clearTimeout(idle);worker?.terminate();worker=null;}
export async function toMono(blob,context){
 if(!context)throw Error('Browser audio unavailable');
 let decoded;
 try{decoded=await context.decodeAudioData(await blob.arrayBuffer());}
 finally{await context.close().catch(()=>{});}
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
export function transcribe(samples,language,progress){
 if(running)return Promise.reject(Error('Busy'));
 clearTimeout(idle);
 worker??=new Worker(new URL('./voice-worker.mjs?v=flow1',import.meta.url),{type:'module'});
 const w=worker;
 return new Promise((resolve,reject)=>{
 const finish=(error,text)=>{running=null;clearTimeout(timer);w.onmessage=null;w.onerror=null;if(error){release();reject(error)}else{idle=setTimeout(release,120000);resolve(text)}};
 running=()=>finish(Error('Cancelled'));
 const timer=setTimeout(()=>finish(Error('Took too long')),210000);
 w.onmessage=({data})=>{if(data.status==='done')finish(null,{text:data.text,incomplete:data.incomplete===true});else if(data.status==='error')finish(Error(data.detail));else progress(data)};
 w.onerror=e=>finish(Error(e.message||'Model failed'));
 w.postMessage({samples,language},[samples.buffer]);
 });
}

export function cancelTranscription(){if(running)running();else release()}
