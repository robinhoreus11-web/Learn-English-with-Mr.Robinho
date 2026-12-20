import {phraseSegments} from './voice-segments.mjs';
const RATE=16000;
function rms(samples, center, radius){
 let s=0,n=0;
 for(let i=Math.max(0,center-radius);i<Math.min(samples.length,center+radius);i+=3){s+=samples[i]*samples[i];n++;}
 return Math.sqrt(s/Math.max(1,n));
}
function boundary(a,guess,from,to){
 let best=Infinity, cut=guess;
 for(let p=Math.max(from,guess-4000);p<=Math.min(to,guess+4000);p+=160){
  const value=Math.log(.003+rms(a,p,320))+.8*Math.abs(p-guess)/4000;
  if(value<best){cut=p;best=value;}
 }
 return cut;
}
export async function detectLanguage(run,pcm){
 const config=run.model.generation_config, map=config.lang_to_id;
 const {input_features}=await run.processor(pcm);
 const o=await run.model.forward({input_features,decoder_input_ids:new input_features.constructor('int64',BigInt64Array.of(BigInt(config.decoder_start_token_id)),[1,1])});
 const l=o.logits.data, w=o.logits.dims.at(-1), tail=l.length-w;
 const score=l[tail+map['<|ar|>']]-l[tail+map['<|en|>']];
 if(!Number.isFinite(score))throw Error('Language detection unavailable');
 return score;
}
export async function languageSpans(samples, detect, progress=()=>{},fast=false){
 const out=[];
 let count=0;
 for(const raw of phraseSegments(samples)){
  const portions=Math.max(1,Math.ceil(raw.length/(6*RATE)));
  for(let part=0;part<portions;part++){
   const a=raw.subarray(Math.floor(raw.length*part/portions),Math.floor(raw.length*(part+1)/portions));
   const size=Math.max(1,Math.ceil(a.length/(RATE*(fast?1.3:.65)))), marks=[];
   for(let i=0;i<size;i++){
    const p=Math.floor((i+.5)*a.length/size), radius=Math.min(Math.ceil(a.length/2),8000);
    const clip=a.subarray(Math.max(0,p-radius),Math.min(a.length,p+radius));
    const value=await detect(clip);
    marks.push({p,value,lang:value>0?'arabic':'english'});
    progress(++count);
   }
   // Smooth isolated or low-confidence flips between otherwise consistent neighbors.
   for(let i=1;i+1<marks.length;i++){
    if(marks[i-1].lang===marks[i+1].lang&&Math.abs(marks[i].value)<2.8)marks[i].lang=marks[i-1].lang;
   }
   if(marks.length>=2){
    if(Math.abs(marks[0].value)<1.6)marks[0].lang=marks[1].lang;
    if(Math.abs(marks.at(-1).value)<1.6)marks.at(-1).lang=marks.at(-2).lang;
   }
   let start=0,lang=marks[0].lang;
   for(let i=1;i<marks.length;i++){
    if(marks[i].lang===lang)continue;
    const guess=(marks[i-1].p+marks[i].p)>>1;
    const cut=boundary(a,guess,start+8000,a.length-8000);
    if(cut-start<8000||a.length-cut<8000)continue;
    out.push({samples:a.subarray(start,cut),language:lang});start=cut;lang=marks[i].lang;
   }
   out.push({samples:a.subarray(start),language:lang});
  }
 }
 const merged=[];
 for(const s of out){
  const prev=merged.at(-1);
  if(prev?.language===s.language&&prev.samples.buffer===s.samples.buffer&&prev.samples.byteOffset+prev.samples.byteLength===s.samples.byteOffset&&prev.samples.length+s.samples.length<=12*RATE){
   prev.samples=new Float32Array(s.samples.buffer,prev.samples.byteOffset,prev.samples.length+s.samples.length);
  }else merged.push(s);
 }
 return merged;
}
