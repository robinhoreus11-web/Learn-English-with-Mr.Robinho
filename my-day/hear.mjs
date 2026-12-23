// A recording becomes text on the site's server, in seconds. It is sent only when the learner presses the button.
// One pass hears the whole recording and gives every word with its time. Speech that got no words is in the
// other language, so only that part is heard again, on its own.
const SERVER='https://robinho-ai.robinhoreus11.workers.dev/hear', RATE=16000, HOP=320, STEP=HOP/RATE, MAX_PARTS=8;
const PHANTOM=/^(thank you( (so|very) much)?|thanks for watching|you|bye|شكرا(ً)?( لكم)?( على| لل)?( المشاهده| المشاهدة|مشاهده|مشاهدة)?|اشتركوا في القناه|اشتركوا في القناة|ترجمه نانسي قنقر|ترجمة نانسي قنقر|\[.*\]|\(.*\))$/i;
const plain=t=>String(t||'').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const phantom=t=>PHANTOM.test(String(t||'').replace(/[.!?،,…]+$/u,'').trim());

export function wav64(pcm){
 const b=new ArrayBuffer(44+pcm.length*2),v=new DataView(b),put=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};
 put(0,'RIFF');v.setUint32(4,36+pcm.length*2,true);put(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,RATE,true);v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);put(36,'data');v.setUint32(40,pcm.length*2,true);
 for(let i=0;i<pcm.length;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,pcm[i]))*32767,true);
 const u=new Uint8Array(b);let s='';
 for(let i=0;i<u.length;i+=24576)s+=btoa(String.fromCharCode.apply(null,u.subarray(i,i+24576)));
 return s;
}

// How loud every 20 ms is, and the level under which nobody speaks
function loudness(pcm){
 const n=Math.floor(pcm.length/HOP),level=new Float32Array(n);
 for(let i=0;i<n;i++){let s=0;for(let k=i*HOP;k<(i+1)*HOP;k++)s+=pcm[k]*pcm[k];level[i]=Math.sqrt(s/HOP);}
 const loud=Float32Array.from(level).sort()[Math.floor(n*.85)]||0;
 return {n,level,floor:Math.min(.022,Math.max(.004,loud*.11))};
}

// Up to five pieces, cut in the middle of the longest pauses, none shorter than a second and a half
export function pieces(pcm){
 const {n,level,floor}=loudness(pcm),rests=[],cuts=[0,n];
 for(let i=0,gap=-1;i<n;i++){
  if(level[i]<=floor){if(gap<0)gap=i;continue;}
  if(gap>0&&i-gap>=12)rests.push([i-gap,(i+gap)>>1]);
  gap=-1;
 }
 for(const [,at] of rests.sort((a,b)=>b[0]-a[0]))if(cuts.length<6&&cuts.every(c=>Math.abs(c-at)>=75))cuts.push(at);
 cuts.sort((a,b)=>a-b);
 return cuts.slice(1).map((c,i)=>pcm.subarray(cuts[i]*HOP,c===n?pcm.length:c*HOP));
}

// The parts where somebody speaks but no word came back. words: [word, start, end] in seconds.
export function unheard(pcm,words,least=.9){
 const {n,level,floor}=loudness(pcm),end=pcm.length/RATE,out=[];
 const talk=(a,b)=>{let c=0;for(let i=Math.max(0,Math.ceil(a/STEP));i<Math.min(n,Math.floor(b/STEP));i++)if(level[i]>floor)c++;return c*STEP;};
 const quiet=t=>{let best=Infinity,at=t;for(let i=Math.max(0,Math.round((t-.14)/STEP));i<=Math.min(n-1,Math.round((t+.14)/STEP));i++)if(level[i]<best){best=level[i];at=(i+.5)*STEP;}return at;};
 let from=0;
 const check=(at,to)=>{
  const spoken=to-from>=least?talk(from,to):0;
  if(spoken>=.55)out.push({at,from:from?Math.max(0,quiet(from)-.06):0,to:to<end?Math.min(end,quiet(to)+.12):end,spoken});
 };
 words.forEach(([w,a,b],i)=>{
  // the first word after a silent stretch is often reported too early: it cannot last much longer than its letters
  const start=a-from>=.3||b-a>=1.5?Math.max(a,b-(.14+.08*plain(w).length)):a;
  check(i,start);from=Math.max(from,b);
 });
 check(words.length,end);
 return out;
}

async function ask(pcm,lang,signal,get,fast=1){
 const body=JSON.stringify({audio:wav64(pcm),lang,fast});
 let last;
 for(let go=0;go<2;go++){
  const stop=new AbortController(),clock=setTimeout(()=>stop.abort(),30000),abort=()=>stop.abort();
  signal?.addEventListener('abort',abort,{once:true});
  try{
   const r=await get(SERVER,{method:'POST',signal:stop.signal,headers:{'Content-Type':'application/json'},body});
   if(r.ok){const j=await r.json();return {text:String(j.text||'').trim(),words:Array.isArray(j.words)?j.words.filter(w=>w?.[0]):[],lang:String(j.lang||''),quick:/^groq/.test(j.model),length:pcm.length,sure:Math.min(0,...(j.lines||[]).map(l=>+l[2]||0))};}
   last=Error(r.status===429?'Server busy':'Server '+r.status);
   if(r.status<500)break;
  }catch(e){last=Error('Server unreachable');}
  finally{clearTimeout(clock);signal?.removeEventListener('abort',abort);}
  if(signal?.aborted)throw Error('Cancelled');
 }
 throw last;
}

// the model writes these over silence or a language it did not expect; nobody said them
const GHOSTS=['المترجم للقناه','ترجمه نانسي قنقر','اشتركوا في القناه','شكرا علي المشاهده','شكرا للمشاهده','thanks for watching','subtitles by the amara org community'].map(g=>g.split(' '));
const bare=w=>plain(w).replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
function real(words){
 const w=words.map(x=>bare(x[0])),out=[];
 for(let i=0;i<words.length;){const g=GHOSTS.find(g=>g.every((x,k)=>w[i+k]===x));if(g)i+=g.length;else out.push(words[i++]);}
 return out;
}

// mode: 'mixed' (own language and English), 'own' or 'english'
export async function hearOnline(pcm,{own='ar',mode='mixed',signal,get=(...a)=>fetch(...a)}={}){
 // everyday Arabic is written without vowel marks
 const result=(text,incomplete=false)=>({text:text.replace(/[\u064b-\u0652]/g,'').replace(/\s+/g,' ').trim(),incomplete});
 if(mode!=='mixed'){const r=await ask(pcm,mode==='english'?'en':own,signal,get);return result(phantom(r.text)?'':r.text);}
 const known=[own,'en','ar'];let left=MAX_PARTS,incomplete=false;
 // speech with an accent can be taken for a neighbour language: then ask again in the learner's own languages
 const listen=async(part,fast)=>{
  const r=await ask(part,'',signal,get,fast);
  return !r.text||known.includes(r.lang)?r:ask(part,/\p{Script=Latin}/u.test(r.text)?'en':own,signal,get);
 };
 // one word alone between two gaps means that the times of the quick service cannot be trusted
 const alone=(words,gaps)=>gaps.some((g,i)=>g.at-(i?gaps[i-1].at:0)===1);
 // the words of one answer, with the parts that it left out heard on their own and put in their places
 const fill=async(part,r,depth)=>{
  const end=part.length/RATE;
  if(phantom(r.text))return {...r,text:''};
  if(!r.words.length)return r;
  const words=real(r.words),gaps=depth?unheard(part,words,depth>1?.9:2.4).filter(p=>!(p.from===0&&p.to>=end-.1)):[];
  if(r.quick&&alone(words,gaps))return fill(part,{...await listen(part,0),quick:false},depth);
  gaps.sort((a,b)=>b.spoken-a.spoken);
  await Promise.all(gaps.map(async p=>{
   if(left--<=0){incomplete=true;return;}
   try{
    const piece=part.subarray(Math.floor(p.from*RATE),Math.ceil(p.to*RATE)),long=p.to-p.from;
    let h=await listen(piece,2);
    // no words the first time, and now the same language: the quick service may have translated it, so the careful one hears it
    if(h.quick&&h.lang===r.lang&&long>=1.3)h=await listen(piece,0);
    h=await fill(piece,h,depth-1);
    // in the same language a short piece is only a mumbled word, and a guess would put a wrong word in the text
    const t=plain(h.text),good=h.lang===r.lang?long>=2&&t.split(' ').length>=3:long>=1.3||h.sure>=-.5;
    if(t&&good)p.text=h.text;else if(p.spoken>=1.5)incomplete=true;
   }catch(e){if(signal?.aborted)throw e;incomplete=true;}
  }));
  const line=[];
  // every word carries its own space, so "well-known" stays one word
  for(let i=0;i<=words.length;i++){for(const p of gaps)if(p.at===i&&p.text)line.push(' ',p.text,' ');if(i<words.length)line.push(words[i][0]);}
  return {...r,text:line.join('')};
 };
 const phrases=pieces(pcm);
 // Phrase by phrase: each has one language. Neighbours in the same language are then heard together, so a sentence stays whole.
 // Gives nothing when they all have the language of the whole recording
 const byPhrase=async main=>{
  const heard=await Promise.all(phrases.map(p=>listen(p,2))),runs=[];
  phrases.forEach((p,i)=>{
   const r=heard[i],last=runs.at(-1),from=(p.byteOffset-pcm.byteOffset)/4,to=from+p.length;
   if(!plain(r.text)||phantom(r.text)){if(last)last.to=to;return;}
   if(last?.lang===r.lang){last.to=to;last.list.push(r);}else runs.push({lang:r.lang,from:last?from:0,to,list:[r]});
  });
  if(main&&runs.every(r=>r.lang===main))return null;
  const texts=await Promise.all(runs.map(async run=>{
   const part=pcm.subarray(run.from,run.to),one=run.list.length===1?run.list[0]:await listen(part,2);
   if(one.text&&one.lang===run.lang&&(run.list.length>1||run.to-run.from<=one.length+HOP))return (await fill(part,one,1)).text;
   return run.list.map(r=>r.text).join(' ');
  }));
  return result(texts.join(' '),incomplete);
 };
 // Bengali and Hindi after English come back in English letters, so there each phrase is heard on its own
 if(own!=='ar'&&phrases.length>1)return byPhrase('');
 let whole=await listen(pcm,3);
 // Not sure of itself: a part may be translated instead of written. When every phrase has the same language, nothing was
 // translated, and the whole reads better. With no pause to cut at, the careful service hears it
 if(whole.text&&whole.sure<(whole.quick?-.2:-.3)){
  if(phrases.length>1){const mixed=await byPhrase(whole.lang);if(mixed)return mixed;}
  else if(whole.quick)whole=await listen(pcm,0);
 }
 const done=await fill(pcm,whole,2);
 return result(done.text,incomplete);
}
