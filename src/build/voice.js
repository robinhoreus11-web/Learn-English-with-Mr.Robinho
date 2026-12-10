/* ===== Voice engine: clean recording for speech recognition on every phone =====
   The microphone is captured as raw audio (no MediaRecorder codecs, so iPhone and Android behave the same).
   While recording: a live level meter on the button, automatic stop after the learner finishes (voice activity
   detection), a time limit. After recording: low-cut filter, silence trim, level normalisation, resampling to
   16 kHz mono WAV. Recognition: Whisper on the academy server first, Gemini as a backup. */
const VOX={rate:16000};
const VOX_WORKLET=`class RbCap extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}
process(i){const c=i[0]&&i[0][0];if(c){for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice(0));this.n=0}}}return true}}
registerProcessor('rb-cap',RbCap)`;
const dbOf=x=>20*Math.log10(Math.max(x,1e-9));

/* start capturing; returns {stop(reason), done:Promise<{pcm,sr,reason,speechMs}>} */
async function voxStart(opt={}){
 const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}});
 const AC=window.AudioContext||window.webkitAudioContext;let ctx;
 try{ctx=new AC();if(ctx.state==='suspended')await ctx.resume().catch(()=>{})}catch(e){stream.getTracks().forEach(t=>t.stop());throw e}
 const src=ctx.createMediaStreamSource(stream);const mute=ctx.createGain();mute.gain.value=0;mute.connect(ctx.destination);
 const chunks=[];let node,stopped=false,resolve;const done=new Promise(r=>resolve=r);
 const sr=ctx.sampleRate,t0=Date.now();
 // voice activity: adaptive noise floor, speech = clearly above it
 let floor=null,started=false,above=0,silentMs=0,speechMs=0,lastT=Date.now(),peakSeen=0;
 const maxMs=(opt.max||60)*1000,waitMs=opt.wait||7000,quietMs=opt.silence||(opt.auto?1300:0);
 const onData=f=>{if(stopped)return;chunks.push(f);let s=0,p=0;for(let k=0;k<f.length;k++){const v=f[k];s+=v*v;if(v>p)p=v;else if(-v>p)p=-v}
  const db=dbOf(Math.sqrt(s/f.length));const now=Date.now(),dt=now-lastT;lastT=now;peakSeen=Math.max(peakSeen,p);
  const el0=now-t0;if(el0<260){floor=floor===null?db:Math.min(floor,db)}                // calibrate on the room before the learner speaks
  const thr=Math.max((floor===null?-60:floor)+11,-52),sp=db>thr;
  if(el0>=260){if(db<floor)floor=floor*0.7+db*0.3;else floor=Math.min(floor+dt*(sp?0.0004:0.003),-25)}   // falls fast, rises slowly, almost never while speaking
  if(sp){above+=dt;if(above>90){if(!started)started=true;silentMs=0}speechMs+=started?dt:0}else{above=0;if(started)silentMs+=dt}
  opt.onLevel&&opt.onLevel(Math.max(0,Math.min(1,(db+60)/45)));
  const el=now-t0;opt.onTick&&opt.onTick(el);
  if(el>maxMs)stop('max');else if(!started&&el>waitMs&&opt.auto)stop('nospeech');else if(quietMs&&started&&silentMs>quietMs)stop('auto')};
 try{const url=URL.createObjectURL(new Blob([VOX_WORKLET],{type:'application/javascript'}));await ctx.audioWorklet.addModule(url);URL.revokeObjectURL(url);
  node=new AudioWorkletNode(ctx,'rb-cap');node.port.onmessage=e=>onData(e.data)}
 catch(e){node=ctx.createScriptProcessor(4096,1,1);node.onaudioprocess=e=>onData(new Float32Array(e.inputBuffer.getChannelData(0)))}
 src.connect(node);node.connect(mute);
 function stop(reason){if(stopped)return;stopped=true;try{src.disconnect();node.disconnect()}catch(e){}
  stream.getTracks().forEach(t=>t.stop());try{ctx.close()}catch(e){}   // releasing the mic returns phone audio to the loudspeaker
  let n=0;chunks.forEach(c=>n+=c.length);const pcm=new Float32Array(n);let o=0;chunks.forEach(c=>{pcm.set(c,o);o+=c.length});
  resolve({pcm,sr,reason:reason||'user',speechMs,started})}
 return {stop,done}}

/* low-cut 80 Hz, trim silence, normalise, resample to 16 kHz */
function voxClean(pcm,sr){if(!pcm.length)return null;
 const x=new Float32Array(pcm.length);const a=1/(1+2*Math.PI*80/sr);let py=0,px=0;            // one-pole high-pass
 for(let i=0;i<pcm.length;i++){const y=a*(py+pcm[i]-px);px=pcm[i];py=y;x[i]=y}
 const fr=Math.round(sr*0.02),nf=Math.floor(x.length/fr);if(nf<5)return null;const db=new Float32Array(nf);
 for(let f=0;f<nf;f++){let s=0;for(let k=f*fr;k<(f+1)*fr;k++)s+=x[k]*x[k];db[f]=dbOf(Math.sqrt(s/fr))}
 const sorted=[...db].sort((p,q)=>p-q);const floor=sorted[Math.floor(nf*0.15)],top=sorted[Math.floor(nf*0.97)];
 const thr=Math.max(floor+8,top-35,-55);let f0=-1,f1=-1;for(let f=0;f<nf;f++)if(db[f]>thr){if(f0<0)f0=f;f1=f}
 if(f0<0)return null;const s0=Math.max(0,(f0-10)*fr),s1=Math.min(x.length,(f1+15)*fr);let y=x.subarray(s0,s1);
 let pk=0,act=0,na=0;for(let i=0;i<y.length;i++){const v=Math.abs(y[i]);if(v>pk)pk=v}
 for(let f=f0;f<=f1;f++)if(db[f]>thr){act+=Math.pow(10,db[f]/10);na++}
 const speechDb=10*Math.log10(act/Math.max(1,na)),g=Math.min(10,Math.max(1,0.89/Math.max(pk,1e-6)));   // peak to -1 dBFS, at most +20 dB
 const out=new Float32Array(y.length);for(let i=0;i<y.length;i++)out[i]=y[i]*g;
 return {pcm:voxResample(out,sr,VOX.rate),sr:VOX.rate,speechMs:(f1-f0+1)*20,quiet:speechDb<-42,clipped:pk>0.985}}

/* anti-alias low-pass (windowed sinc) then linear interpolation */
function voxResample(x,from,to){if(from===to)return x;const ratio=from/to;
 const fc=0.45*to/from,N=31,M=(N-1)/2,h=new Float32Array(N);let sum=0;
 for(let i=0;i<N;i++){const t=i-M;const w=0.42-0.5*Math.cos(2*Math.PI*i/(N-1))+0.08*Math.cos(4*Math.PI*i/(N-1));h[i]=(t===0?2*fc:Math.sin(2*Math.PI*fc*t)/(Math.PI*t))*w;sum+=h[i]}
 for(let i=0;i<N;i++)h[i]/=sum;
 const n=Math.floor(x.length/ratio),out=new Float32Array(n);
 const lp=k=>{let s=0;for(let j=0;j<N;j++){const q=k+j-M;if(q>=0&&q<x.length)s+=x[q]*h[j]}return s};
 for(let i=0;i<n;i++){const p=i*ratio,k=Math.floor(p),fr=p-k;out[i]=lp(k)*(1-fr)+lp(k+1)*fr}
 return out}

function voxWav(pcm,sr){const b=new ArrayBuffer(44+pcm.length*2),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+pcm.length*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,pcm.length*2,true);
 for(let i=0;i<pcm.length;i++){const s=Math.max(-1,Math.min(1,pcm[i]));v.setInt16(44+i*2,s<0?s*0x8000:s*0x7fff,true)}
 return new Blob([b],{type:'audio/wav'})}

const blobB64=b=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]||'');fr.onerror=rej;fr.readAsDataURL(b)});
const STT={off:false,until:0,last:null};
/* recognition: free Whisper on the academy server first, Gemini as a backup; both write exactly what was said */
async function transcribe(blob){const d=await blobB64(blob);STT.last=null;
 // Whisper answers in 1–3 s; a stuck request is dropped after 9 s and tried once more before the slower Gemini backup
 const once=async()=>{const ac=new AbortController();const tm=setTimeout(()=>ac.abort(),9000);
  try{const r=await fetch(AI_PROXY+'/stt',{method:'POST',signal:ac.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({audio:d})});
   if(r.ok){const j=await r.json();if(typeof j.text==='string'){STT.last=j;return cleanHeard(j.text)}return null}
   if(r.status===501||r.status===404)STT.off=true;else if(r.status===429){let s=120;try{const j=await r.json();if(j&&+j.retry>0)s=Math.min(+j.retry,6*3600)}catch(e){}STT.until=Date.now()+s*1000}
   return r.status>=500?undefined:null}catch(e){return undefined}finally{clearTimeout(tm)}};
 if(!STT.off&&Date.now()>=STT.until){let t=await once();if(t===undefined&&!STT.off&&Date.now()>=STT.until)t=await once();if(typeof t==='string')return t}
 const tx=await ai([{role:'user',parts:[{text:'Write down exactly the English words spoken in this recording, word for word, including any grammar mistakes or wrong words. Do not correct anything, do not translate, do not add anything. If nothing is spoken, reply with an empty line.'},{inline_data:{mime_type:(blob.type||'audio/wav').split(';')[0],data:d}}]}],0);
 return cleanHeard(tx)}
// Whisper sometimes "hears" a stock phrase in near-silence; drop those
const cleanHeard=t=>{t=String(t||'').replace(/\s+/g,' ').trim();return /^(thank you\.?|thanks for watching!?|you\.?|bye\.?|\[.*\]|\(.*\))$/i.test(t)?'':t};

const MIC={rec:null};
/* micToggle keeps its old contract: onText(text, wavBlob). opt: keep (button keeps its label), onState(rec|busy|idle),
   auto (stop by itself after the learner finishes), max (seconds), silence (ms of quiet that ends the recording) */
async function micToggle(btn,onText,opt={}){
 if(MIC.rec){MIC.rec.stop('user');return}
 stopSpeech();
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast(pick('المتصفح ده لا يدعم الميكروفون. جرّب Chrome أو Safari.','This browser cannot use the microphone. Try Chrome or Safari.','এই ব্রাউজারে মাইক্রোফোন চলে না। Chrome বা Safari ব্যবহার করুন।'));return}
 const lbl=btn.innerHTML;let r;
 btn.classList.add('rec','arm');
 try{r=await voxStart({auto:opt.auto,max:opt.max||60,silence:opt.silence,wait:opt.wait,
  onLevel:v=>btn.style.setProperty('--lv',v.toFixed(2)),
  onTick:ms=>{if(!opt.keep&&ms>4000){const s=Math.floor(ms/1000);btn.textContent=`⏹ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}}})}
 catch(e){btn.classList.remove('rec','arm');btn.style.removeProperty('--lv');
  const denied=e&&/NotAllowed|Permission|Security/i.test(e.name+e.message);
  toast(denied?pick('اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح','Allow microphone access in your browser settings','ব্রাউজারের সেটিংসে মাইক্রোফোনের অনুমতি দিন'):pick('مش قادر أفتح الميكروفون. اقفل أي تطبيق تاني بيستخدمه وجرّب تاني.','Could not open the microphone. Close other apps using it and try again.','মাইক্রোফোন চালু করা যায়নি। অন্য অ্যাপ বন্ধ করে আবার চেষ্টা করুন।'));return}
 btn.classList.remove('arm');MIC.rec=r;MIC.btn=btn;if(!opt.keep)btn.textContent='⏹ '+t('stop');opt.onState&&opt.onState('rec');
 const res=await r.done;MIC.rec=null;btn.classList.remove('rec');btn.style.removeProperty('--lv');if(!opt.keep)btn.innerHTML=lbl;
 const c=res.started||res.reason==='user'?voxClean(res.pcm,res.sr):null;
 if(!c||c.speechMs<250){opt.onState&&opt.onState('idle');toast(pick('ما سمعتش صوتك. اضغط الزر وبعدين اتكلم بوضوح.','I did not hear you. Tap the button, then speak clearly.','আপনার কণ্ঠ শোনা যায়নি। বোতাম চেপে স্পষ্ট করে বলুন।'));return}
 if(c.quiet)toast(pick('صوتك واطي شوية، قرّب الموبايل من بُقّك.','Your voice is quiet; hold the phone closer.','আপনার কণ্ঠ একটু নিচু; ফোনটা মুখের কাছে ধরুন।'));
 const wav=voxWav(c.pcm,c.sr);wav.speechMs=c.speechMs;
 btn.disabled=true;opt.onState&&opt.onState('busy');
 try{await onText(await transcribe(wav),wav)}catch(e){toast(errMsg(e))}
 btn.disabled=false;opt.onState&&opt.onState('idle')}

/* ---------- word matching for speaking practice ---------- */
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function numWords(n){n=+n;if(n<20)return NUMW[n];if(n<100)return TENS[Math.floor(n/10)]+(n%10?' '+NUMW[n%10]:'');if(n<1000)return NUMW[Math.floor(n/100)]+' hundred'+(n%100?' '+numWords(n%100):'');if(n<10000)return numWords(Math.floor(n/1000))+' thousand'+(n%1000?' '+numWords(n%1000):'');return String(n)}
const CONTR=[[/\bcan't\b/g,'can not'],[/\bcannot\b/g,'can not'],[/\bwon't\b/g,'will not'],[/\bshan't\b/g,'shall not'],[/n't\b/g,' not'],[/'re\b/g,' are'],[/'ve\b/g,' have'],[/'ll\b/g,' will'],[/'d\b/g,' would'],[/'m\b/g,' am'],[/\blet's\b/g,'let us'],[/'s\b/g,' s']];
function spokenWords(s){let t=String(s).toLowerCase().replace(/[’‘`]/g,"'");CONTR.forEach(([a,b])=>t=t.replace(a,b));
 t=t.replace(/(\d+):(\d+)/g,'$1 $2').replace(/(\d+)%/g,'$1 percent').replace(/\d+/g,m=>numWords(m)).replace(/-/g,' ');
 return t.replace(/[^a-z' ]+/g,' ').replace(/'/g,'').split(/\s+/).filter(Boolean)}
const near=(a,b)=>{if(a===b)return true;if(a.length<4||b.length<4)return false;
 // forgive only spelling differences between British and American English: one letter more or less (colour/color,
 // travelled/traveled) or s/c, s/z (practise/practice, organise/organize). A different sound (Amar/Omar) stays wrong.
 let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;let j=0;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;
 const ra=a.slice(i,a.length-j),rb=b.slice(i,b.length-j);
 if((ra.length===1&&rb.length===0)||(ra.length===0&&rb.length===1))return !(j===0&&/^[sd]$/.test(ra+rb));   // a dropped final s / d (brothers, liked) is a real mistake
 return ra.length===1&&rb.length===1&&['sc','cs','sz','zs'].includes(ra+rb)};
/* compare the target sentence with what was heard: per word ok / missed, a score, and the words to practise */
/* names (a capital letter inside the sentence: Sara, Omar, Cairo) are spelled many ways by speech recognition
   (Sara/Sarah, Lina/Lena, Mohamed/Mohammed): one or two letters may differ, so a learner is not marked wrong for that */
function editDist(a,b){const d=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;
 for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
const nearName=(a,b)=>a===b||(a.length>=3&&b.length>=3&&editDist(a,b)<=(Math.max(a.length,b.length)>5?2:1));
/* compare the target sentence with what was heard: per word ok / missed, a score, and the words to practise */
function pronCompare(target,said){const words=String(target).split(/\s+/).filter(Boolean);const T=[],P=[];
 words.forEach((w,wi)=>{const prev=wi?words[wi-1]:'.';const name=wi>0&&/^["'“(]*[A-Z][a-z]/.test(w)&&!/[.!?:]["'”)]*$/.test(prev)&&!/^["'“(]*I\b/.test(w);
  spokenWords(w).forEach(x=>{T.push(x);P.push(name)})});
 const H=spokenWords(said);const n=T.length,m=H.length;const eq=(i,j)=>P[i]?nearName(T[i],H[j]):near(T[i],H[j]);
 const dp=Array.from({length:n+1},()=>new Array(m+1).fill(0));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=eq(i,j)?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 const ok=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(eq(i,j)){ok[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
 let k=0;const marked=words.map(w=>{const c=spokenWords(w);if(!c.length)return {w,ok:true};const good=c.every(()=>ok[k++]);return {w,ok:good}});
 const hit=ok.filter(Boolean).length;const extra=Math.max(0,m-hit-(n-hit));
 return {score:n?Math.round(hit/n*100):0,marked,extra}}
/* speaking pace compared with the recorded model voice */
async function paceOf(target,speechMs){try{const idx=await nrecLoad();const s=idx.m[nrecKey(target)];if(!s||!speechMs)return null;const r=speechMs/(s[2]-s[1]);return r>1.8?'slow':r<0.6?'fast':'ok'}catch(e){return null}}
