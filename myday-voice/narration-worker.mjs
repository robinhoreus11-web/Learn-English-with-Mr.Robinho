const base='https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/';
const voices={am_santa:.91,am_michael:.94,af_heart:.94};
let engine;
function load(){
 return engine??=(async()=>{
  const {KokoroTTS,env}=await import(base+'rb-diary-kokoro.mjs');
  env.wasmPaths=base;
  return KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{device:'wasm',dtype:'q8',progress_callback:x=>{
   if(x.status==='progress'&&/\.onnx$/.test(x.file||''))postMessage({progress:Math.round(x.progress||0)});
  }});
 })().catch(e=>{engine=null;throw e;});
}
function wav(parts,rate){
 const n=parts.reduce((sum,a)=>sum+a.length,0),buf=new ArrayBuffer(44+n*2),v=new DataView(buf),ascii=(o,s)=>Array.from(s,(c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 ascii(0,'RIFF');v.setUint32(4,36+n*2,true);ascii(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);ascii(36,'data');v.setUint32(40,n*2,true);
 let i=44;for(const part of parts)for(const x of part){v.setInt16(i,Math.round(Math.max(-1,Math.min(1,x))*32767),true);i+=2;}
 return buf;
}
onmessage=async({data:d})=>{
 if(!Object.hasOwn(voices,d.voice)||!Array.isArray(d.parts)||!d.parts.length||d.parts.length>65||d.parts.some(t=>typeof t!=='string'||t.length>215))return;
 try{
  const tts=await load(), clips=[];let rate=24000;
  for(const [i,part] of d.parts.entries()){
   postMessage({id:d.id,step:i+1,count:d.parts.length});
   const result=await tts.generate(part,{voice:d.voice,speed:voices[d.voice]});
   if(!result?.audio?.length||!result.audio.some(x=>Math.abs(x)>.0001))throw Error('empty voice');
   rate=result.sampling_rate||rate;
   if(i)clips.push(new Float32Array(Math.round(rate*.18)));
   clips.push(result.audio);
  }
  const buffer=wav(clips,rate);postMessage({id:d.id,buffer},[buffer]);
 }catch(e){postMessage({id:d.id,error:String(e?.message||e).slice(0,220)});}
};
