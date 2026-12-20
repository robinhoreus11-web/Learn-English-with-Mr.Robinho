const voices = new Set(['af_heart', 'am_michael', 'am_santa']);
let enginePromise;
function engine(){
  if (!enginePromise) enginePromise=import('./rb-diary-kokoro.mjs')
    .then(({KokoroTTS,env})=>{env.wasmPaths=new URL('./',import.meta.url).href;return KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{
      device:'wasm',dtype:'q8'
    });}).catch(error=>{enginePromise=null;throw error;});
  return enginePromise;
}
function wav(samples,rate){
  const n=samples.reduce((n,x)=>n+x.length,0),buf=new ArrayBuffer(44+n*2),v=new DataView(buf);
  const ascii=(offset,s)=>{for(let i=0;i<s.length;i++)v.setUint8(offset+i,s.charCodeAt(i));};
  ascii(0,'RIFF');v.setUint32(4,36+n*2,true);ascii(8,'WAVE');ascii(12,'fmt ');
  v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);ascii(36,'data');v.setUint32(40,n*2,true);
  let i=44;for(const a of samples)for(const x of a){const y=Math.max(-1,Math.min(1,x));v.setInt16(i,y<0?y*32768:y*32767,true);i+=2;}
  return buf;
}
self.onmessage=async ({data})=>{
  const {id,parts,voice}=data||{};
  if(!voices.has(voice)||!Array.isArray(parts)||parts.length<1||parts.length>70||parts.some(s=>typeof s!=='string'||s.length>230)||parts.join(' ').length>6000)return postMessage({id,error:true});
  try{
    const tts=await engine(), audio=[];let rate=24000;
    postMessage({id,current:0,total:parts.length});
    for(let i=0;i<parts.length;i++){
      const out=await tts.generate(parts[i],{voice,speed:voice==='am_santa'?.91:.94});
      if(!out?.audio?.length)throw Error('Empty recording');
      rate=out.sampling_rate||rate;
      if(i)audio.push(new Float32Array(Math.round(rate*.13)));
      audio.push(out.audio);
      postMessage({id,current:i+1,total:parts.length});
    }
    const output=wav(audio,rate);postMessage({id,output},[output]);
  }catch(_){postMessage({id,error:true});}
};
