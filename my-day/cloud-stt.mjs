import {encodeMonoWav} from './wav-capture.mjs?v=mic2';
const endpoint='https://robinho-ai.robinhoreus11.workers.dev/stt-diary';

export async function cloudTranscript(pcm,lang,signal){
 const ctrl=new AbortController();
 const abort=()=>ctrl.abort();
 if(signal?.aborted)throw new DOMException('Cancelled','AbortError');
 const timer=setTimeout(abort,37000);
 signal?.addEventListener('abort',abort,{once:true});
 try{
  const wav=new Uint8Array(await encodeMonoWav([pcm],16000).arrayBuffer());
  let binary='';
  for(let i=0;i<wav.length;i+=16384)binary+=String.fromCharCode(...wav.subarray(i,i+16384));
  const response=await fetch(endpoint,{
   method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({audio:btoa(binary),lang}),signal:ctrl.signal,
   credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'
  });
  if(!response.ok)throw Object.assign(Error('Transcription unavailable'),{status:response.status});
  const data=await response.json();
  if(typeof data?.text!=='string')throw Error('Invalid server response');
  const text=data.text.trim();
  return {text,incomplete:lang==='mixed'&&!!text&&!( /\p{Script=Arabic}/u.test(text)&&/[a-z]/i.test(text))};
 }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}
