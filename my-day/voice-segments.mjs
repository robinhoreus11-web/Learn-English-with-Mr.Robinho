// Only cut at a sustained quiet transition. Each detected phrase gets independent
// language detection, rather than imposing the first language on a whole diary.
export function phraseSegments(a){
 const hop=320;const n=Math.floor(a.length/hop);
 if(n<90)return [a];
 const levels=Array.from({length:n},(_,i)=>{
  let sum=0;for(let j=i*hop;j<(i+1)*hop;j++)sum+=a[j]*a[j];return Math.sqrt(sum/hop)
 });
 const sorted=[...levels].sort((x,y)=>x-y);
 const loud=sorted[Math.floor(n*.85)];
 const threshold=Math.min(.022,Math.max(.004,loud*.11));
 const cuts=[0]; let gap=-1;
 for(let i=0;i<n;i++){
   if(levels[i]<=threshold){if(gap<0)gap=i;continue;}
   if(gap>=0&&i-gap>=12&&cuts.length<9){
     const mid=((i+gap)>>1)*hop;
     if(mid-cuts.at(-1)>=.95*16000&&a.length-mid>=.95*16000)cuts.push(mid);
   }
   gap=-1;
 }
 cuts.push(a.length);
 return cuts.slice(0,-1).map((start,i)=>a.subarray(start,cuts[i+1]));
}
