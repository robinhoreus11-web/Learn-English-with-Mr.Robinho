import {detectLanguage,languageSpans} from './language-spans.mjs?v=stt2';
// Multilingual Whisper. Audio and its text stay in this worker on the device.
const runtime = new URL('../myday-voice/vendor/', import.meta.url).href;
const model='Xenova/whisper-base',revision='64da57285918e20ea79ea5c88eed7197933abaa8';
const wasmUrl='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0-dev.20250409-89f8206ba4/dist/ort-wasm-simd-threaded.wasm';
const wasmDigest='f061472c6e77d6d50d079aacdc0ff9b63fee287ddd2cbf46cf62438d3891de2b';
async function loadRuntime(){
 const response=await fetch(wasmUrl,{credentials:'omit',referrerPolicy:'no-referrer',cache:'force-cache'});
 if(!response.ok)throw Error('Speech runtime download failed');
 const bytes=await response.arrayBuffer();
 if(bytes.byteLength!==11133407)throw Error('Invalid speech runtime size');
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
 if(digest!==wasmDigest)throw Error('Invalid speech runtime integrity');
 return new Uint8Array(bytes);
}
let recognizer;
const progress=x=>{if(x.status==='progress'&&Number.isFinite(x.progress))postMessage({status:'download',file:x.file,percent:Math.round(x.progress)});};
async function ready(){
 if(!recognizer)recognizer=(async()=>{
   const {pipeline,env}=await import(runtime+'transformers-asr.mjs');
   env.allowLocalModels=false;env.useBrowserCache=true;
   env.backends.onnx.wasm.numThreads=1;
   env.backends.onnx.wasm.wasmPaths=runtime;
   env.backends.onnx.wasm.wasmBinary=await loadRuntime();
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
  postMessage({status:'loading'});
  const run=await ready();postMessage({status:'running'});
  const options={task:'transcribe',max_new_tokens:72,chunk_length_s:14,stride_length_s:2};
  const parts=(data.language==='mixed'||data.language==='mixed-fast')
   ?await languageSpans(data.samples,a=>detectLanguage(run,a),count=>postMessage({status:'detecting',count}),data.language==='mixed-fast')
   :[{samples:data.samples,language:data.language==='arabic'?'arabic':'english'}];
  const transcribed=[];let incomplete=false;
  for(const part of parts){
    postMessage({status:'writing',count:transcribed.length+1});
    const r=await run(part.samples,{...options,language:part.language});
    const text=String(r?.text||'').trim();
    const expected=part.language==='arabic'?/\p{Script=Arabic}/u:/\p{Script=Latin}/u;
    if(text&&expected.test(text)&&!repetitive(text)&&!text.startsWith('['))transcribed.push(text);
    else incomplete=true;
  }
  const text=transcribed.join(' ').slice(0,5500);
  postMessage({status:'done',text,incomplete});
 }catch(e){postMessage({status:'error',detail:String(e?.message||e).slice(0,300)});}
};
