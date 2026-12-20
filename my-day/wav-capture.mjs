export function encodeMonoWav(blocks,sampleRate){
 const count=blocks.reduce((n,b)=>n+b.length,0),buf=new ArrayBuffer(44+count*2),v=new DataView(buf);
 const word=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};
 word(0,'RIFF');v.setUint32(4,36+count*2,true);word(8,'WAVE');word(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sampleRate,true);v.setUint32(28,sampleRate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);word(36,'data');v.setUint32(40,count*2,true);
 let at=44;for(const b of blocks)for(const raw of b){const x=Math.min(1,Math.max(-1,raw));v.setInt16(at,x<0?x*32768:x*32767,true);at+=2;}
 return new Blob([buf],{type:'audio/wav'});
}

export function startWavCapture(ctx,stream,configure){
 const chunks=[];let size=0,node,source,mute;
 const close=()=>{if(node)node.onaudioprocess=null;for(const n of [source,node,mute])try{n?.disconnect()}catch{}ctx.close().catch(()=>{});};
 const rec={state:'inactive',mimeType:'audio/wav',stop(){
  if(this.state!=='recording')return;
  this.state='inactive';close();
  queueMicrotask(()=>{
   if(size)this.ondataavailable?.({data:encodeMonoWav(chunks,ctx.sampleRate)});
   this.onstop?.();
  });
 }};
 try{
  source=ctx.createMediaStreamSource(stream);node=ctx.createScriptProcessor(2048,1,1);mute=ctx.createGain();mute.gain.value=0;
  configure(rec);
  node.onaudioprocess=({inputBuffer})=>{
   if(rec.state!=='recording')return;
   const left=ctx.sampleRate*40-size;if(left<=0)return;
   const pcm=inputBuffer.getChannelData(0).subarray(0,left);
   chunks.push(new Float32Array(pcm));size+=pcm.length;
  };
  rec.state='recording';source.connect(node);node.connect(mute);mute.connect(ctx.destination);
  return rec;
 }catch(error){close();throw error;}
}
