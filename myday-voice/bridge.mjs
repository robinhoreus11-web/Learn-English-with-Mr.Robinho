import {toMono,transcribe,cancelTranscription} from './voice.mjs';
import {voiceStrings} from './voice-copy.mjs';
import {englishParts,narrationCopy} from './narration.mjs';
// Add to, never replace, the existing diary. Inserting text must not request network feedback.
export function attachDiaryMic({field,locale,addLocal}) {
 const s=voiceStrings[locale]??voiceStrings.en,v=narrationCopy[locale]??narrationCopy.en, e=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n};
 const panel=e('section');panel.className='ds-mixed-mic'; panel.style.cssText='margin:.6rem 0;display:grid;gap:.4rem';
 const labels={ar:['احكي بالمايك','وقّف التسجيل','اسمع الإنجليزي من التفريغ بصوت Santa'],en:['Record with microphone','Stop recording','Hear the English transcript with Santa'],bn:['মাইক্রোফোনে বলুন','রেকর্ডিং বন্ধ করুন','ইংরেজি লেখা Santa-র কণ্ঠে শুনুন'],hi:['माइक में बोलें','रिकॉर्डिंग रोकें','अंग्रेज़ी पाठ Santa की आवाज़ में सुनें']}[locale]||['Record with microphone','Stop recording','Hear the English transcript with Santa'];
 const record=e('button',labels[0]), convert=e('button',s.convert), stop=e('button',labels[1]);
 panel.append(e('h3',labels[0]));
 for(const b of [record,convert,stop]){b.type='button';b.className='btn ghost';}
 const status=e('p');status.setAttribute('role','status');
 const replay=e('audio');replay.controls=true;replay.hidden=true;stop.hidden=true;convert.hidden=true;
 const edit=e('textarea');edit.dir='auto';edit.rows=4;edit.maxLength=5500;edit.hidden=true;edit.setAttribute('aria-label',s.update);
 const apply=e('button',s.use);apply.type='button';apply.className='btn pri';apply.hidden=true;
 const narrate=e('button',labels[2]);narrate.type='button';narrate.className='btn ghost';narrate.hidden=true;
 const natural=e('audio');natural.controls=true;natural.hidden=true;let santa,spokenUrl='',deadline;
 const stopSanta=()=>{clearTimeout(deadline);santa?.terminate();santa=null;natural.pause();if(spokenUrl)URL.revokeObjectURL(spokenUrl);spokenUrl='';natural.removeAttribute('src');natural.hidden=true;narrate.disabled=false;};
 let generation=0,stream,rec,blob,src,clock,disposed=false,asr=false,opening=false;
 const context=()=>window.AudioContext||window.webkitAudioContext;
 const release=()=>{clearTimeout(clock);stream?.getTracks().forEach(t=>t.stop());stream=null;};
 const revoke=()=>{if(src)URL.revokeObjectURL(src);src='';replay.pause();replay.removeAttribute('src');replay.hidden=true;};
 const st=text=>status.textContent=text;
 const close=()=>{
  if(disposed)return;
  disposed=true;generation++;try{if(rec?.state==='recording')rec.stop();}catch{}release();revoke();stopSanta();if(asr)cancelTranscription();panel.remove();
 };
 close.pause=()=>{
  if(opening){opening=false;generation++;record.disabled=false;convert.disabled=false;}
  try{if(rec?.state==='recording'){rec.stop();release();}}catch{}
  stopSanta();replay.pause();
 };
 record.onclick=async()=>{
  const id=++generation;opening=true;stopSanta();
  record.disabled=true;convert.disabled=true;
  panel.closest('.ds')?.querySelectorAll('audio').forEach(a=>a.pause());
  try{
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('mic');
   const fresh=await navigator.mediaDevices.getUserMedia({audio:true});
   if(id===generation)opening=false;
   if(disposed||id!==generation||document.hidden||!field.isConnected){fresh.getTracks().forEach(t=>t.stop());if(id===generation)record.disabled=false;return;}
   stream=fresh;rec=new MediaRecorder(stream);let parts=[];
   rec.ondataavailable=ev=>{if(ev.data?.size)parts.push(ev.data)};
   rec.onerror=()=>{release();st(s.failed);record.disabled=false;convert.disabled=false;stop.hidden=true;};
   rec.onstop=()=>{
    release();record.disabled=false;convert.disabled=false;stop.hidden=true;
    if(disposed||id!==generation||!parts.length)return;
    revoke();edit.hidden=true;apply.hidden=true;narrate.hidden=true;
    blob=new Blob(parts,{type:rec.mimeType||parts[0].type});src=URL.createObjectURL(blob);replay.src=src;replay.hidden=false;convert.hidden=false;st('');
   };
   rec.start();stop.hidden=false;clock=setTimeout(()=>{if(rec?.state==='recording')rec.stop();},40000);
  }catch{if(id!==generation||disposed)return;opening=false;release();record.disabled=false;convert.disabled=false;st(s.failed);}
 };
 stop.onclick=()=>{if(rec?.state==='recording')rec.stop();};
 convert.onclick=async()=>{
  if(!blob||disposed||asr)return;
  const id=generation;asr=true;record.disabled=true;convert.disabled=true;st(s.sending);
  try{
   const Context=context(),ctx=new Context();ctx.resume().catch(()=>{});
   const pcm=await toMono(blob,ctx);if(disposed||id!==generation)return;
   const result=await transcribe(pcm,'mixed',d=>{if(id===generation&&d.status==='download'&&d.file?.endsWith('.onnx'))st(s.sending+' '+d.percent+'%');});
   if(disposed||id!==generation)return;
   edit.value=result.text;edit.hidden=!result.text;apply.hidden=!result.text;narrate.hidden=!result.text;apply.disabled=false;
   st(result.text?s.update+(result.incomplete?' '+s.missed:''):s.noWords);
  }catch{if(!disposed)st(s.failed)}finally{asr=false;record.disabled=false;convert.disabled=false;}
 };
 edit.oninput=()=>{apply.disabled=false;stopSanta();};
 narrate.onclick=()=>{
  if(disposed||asr||rec?.state==='recording')return;
  const parts=englishParts(edit.value);if(!parts.length||parts.length>65){st(v.empty);return;}
  stopSanta();replay.pause();panel.closest('.ds')?.querySelectorAll('audio').forEach(a=>a.pause());narrate.disabled=true;st(v.loading);
  try{
   santa=new Worker(new URL('./narration-worker.mjs',import.meta.url),{type:'module'});
   const fail=()=>{stopSanta();st(v.fail);};deadline=setTimeout(fail,180000);santa.onerror=fail;
   santa.onmessage=({data:d})=>{
    if(disposed)return;
    if(d.error){fail();return;}
    if(d.progress!==undefined){st(v.loading+' '+d.progress+'%');return;}
    if(d.step){st(v.reading+' '+d.step+'/'+d.count);return;}
    if(!d.buffer)return;
    clearTimeout(deadline);spokenUrl=URL.createObjectURL(new Blob([d.buffer],{type:'audio/wav'}));natural.src=spokenUrl;natural.hidden=false;narrate.disabled=false;st(v.done+(/\p{Script=Arabic}/u.test(edit.value)?' '+v.mixed:''));natural.play().catch(()=>{});
   };
   santa.postMessage({id:1,voice:'am_santa',parts});
  }catch{stopSanta();st(v.fail);}
 };
 replay.addEventListener('play',()=>natural.pause());natural.addEventListener('play',()=>replay.pause());
 apply.onclick=()=>{
  if(!edit.value.trim()||disposed||!field.isConnected)return;
  const ok=addLocal(edit.value.trim());if(ok==='saved'){apply.disabled=true;st(s.copied);field.focus()}else if(ok==='limit')st(s.overload);else st(locale==='ar'?'المسودة ما اتحفظتش. خُد نسخة من النص أو افتح يوم جديد.':'Draft not saved. Copy the text or reopen the current day.');
 };
 panel.append(e('small',s.note),record,stop,replay,convert,status,edit,apply,narrate,natural);const hint=field.parentElement?.querySelector('#ds-hint');(hint||field).before(panel);return close;
}
export {englishParts};
