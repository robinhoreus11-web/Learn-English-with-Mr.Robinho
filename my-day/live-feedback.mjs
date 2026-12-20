const str=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
export function normalize(v){
 const corrected=str(v?.corrected,8500);
 if(!corrected||!Array.isArray(v?.changes))return null;
 const changes=v.changes.slice(0,8).flatMap(c=>{
  const from=str(c?.from,400),to=str(c?.to,400),why=str(c?.why,650);
  return from&&to?[{from,to,why}]:[];
 }).slice(0,2);
 const phrases=(Array.isArray(v.phrases)?v.phrases:[]).slice(0,3).flatMap(p=>{
  const phrase=str(p?.phrase,250),meaning=str(p?.meaning,600),example=str(p?.example,650);
  return phrase?[{phrase,meaning,example}]:[];
 });
 return {corrected,natural:str(v.natural,8500)||corrected,changes,phrases};
}
export async function correct(text,locale,signal){
 const url=new URL(window.RB_DIARY_AI_ENDPOINT);
 if(url.protocol!=='https:'||url.username||url.password)throw Error('unavailable');
 const response=await fetch(new URL('/feedback',url),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,locale}),signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
 if(!response.ok)throw Error('unavailable');
 const result=normalize(await response.json());
 if(!result)throw Error('unavailable');
 return result;
}
