/* Audio clean-up, copied from src/build/voice.js: low-cut, silence trim, level, 16 kHz WAV. */
const VOX={rate:16000};
const dbOf=x=>20*Math.log10(Math.max(x,1e-9));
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
