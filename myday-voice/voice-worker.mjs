import {phraseSegments} from './voice-segments.mjs';
// Multilingual Whisper. Audio and its text stay in this worker on the device.
const runtime = new URL('./vendor/', import.meta.url).href;
const model='Xenova/whisper-tiny',revision='5332fcc35e32a33b86612b9a57a89be7906102b1';
let recognizer;
const progress=x=>{if(x.status==='progress'&&Number.isFinite(x.progress))postMessage({status:'download',file:x.file,percent:Math.round(x.progress)});};
async function ready(){
 if(!recognizer)recognizer=(async()=>{
   const {pipeline,env}=await import(runtime+'transformers-asr.mjs');
   env.allowLocalModels=false;env.useBrowserCache=true;
   env.backends.onnx.wasm.numThreads=1;
   env.backends.onnx.wasm.wasmPaths=runtime;
   // The browser verifies the exact package binary before using it locally.
   const binary=await fetch('https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0-dev.20250409-89f8206ba4/dist/ort-wasm-simd-threaded.wasm',{
     integrity:'sha256-8GFHLG531tUNB5qs3A/5tj/uKH3dLL9Gz2JDjTiR3is=',credentials:'omit',referrerPolicy:'no-referrer'
   });
   if(!binary.ok)throw Error('Speech runtime unavailable');
   env.backends.onnx.wasm.wasmBinary=await binary.arrayBuffer();
   return pipeline('automatic-speech-recognition',model,{device:'wasm',dtype:'q8',revision,progress_callback:progress});
 })().catch(e=>{recognizer=null;throw e});
 return recognizer;
}
function repetitive(text){
 const words=text.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
 if(words.length<10)return false;
 const parts=new Map();for(let i=0;i+2<words.length;i++){const k=words.slice(i,i+3).join(' ');const count=(parts.get(k)||0)+1;parts.set(k,count);if(count>=4)return true;}
 return false;
}
self.onmessage=async({data})=>{
 try{
  if(!(data.samples instanceof Float32Array)||!data.samples.length||data.samples.length>45*16000)throw Error('invalid audio');
  const run=await ready();postMessage({status:'running'});
  const options={task:'transcribe',max_new_tokens:72,chunk_length_s:14,stride_length_s:2};
  if(data.language==='arabic'||data.language==='english')options.language=data.language;
  // No forced single language in Mixed. Whisper still may miss mid-sentence switches.
  const parts=data.language==='mixed'?phraseSegments(data.samples):[data.samples];
  const transcribed=[];let incomplete=false;
  for(const part of parts){
    const r=await run(part,options);
    let text=String(r?.text||'').trim();
    if(data.language==='mixed' && (!text || repetitive(text))){
      const ar=await run(part,{...options,language:'arabic'});
      const candidate=String(ar?.text||'').trim();
      if(/[\u0600-\u06FF]/.test(candidate)&&!repetitive(candidate))text=candidate;
      else if(repetitive(text))text=''; 
    }
    if(text&&!repetitive(text))transcribed.push(text);else incomplete=true;
  }
  const text=transcribed.join(' ').slice(0,5500);
  postMessage({status:'done',text,incomplete});
 }catch(e){postMessage({status:'error',detail:String(e?.message||e).slice(0,300)});}
};
