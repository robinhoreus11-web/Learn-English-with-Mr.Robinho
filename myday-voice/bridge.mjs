import {toMono,transcribe,cancelTranscription} from './voice.mjs?v=flow1';
import {voiceStrings} from './voice-copy.mjs';
import {englishParts,narrationCopy} from './narration.mjs';
import {createAudioRecorder,audioFileAllowed} from './capture-safety.mjs';

const ui={
 ar:['احكي بالمايك','وقّف التسجيل','اسمع الإنجليزي من التفريغ بصوت Santa','افتح تسجيل من الملفات','مستني إذن المايك…','اختار ملف صوت أقل من ٢٠ ميجا، ومدته لحد ٤٥ ثانية.','بدّل بين العربي والإنجليزي في نفس التسجيل. بعد التحويل راجع النص قبل التصحيح. أول مرة النموذج بيتحمّل على جهازك بحوالي ٩٠ ميجا؛ تسجيلك ما بيتبعتش.','التفريغ ممكن يفوّت كلمة عند تبديل اللغة. راجع النص قبل إضافته.','إلغاء طلب المايك','سجّل محاولة للبروفة','ما قدرتش أفتح المايك. تقدر تختار تسجيل أو تكمّل كتابة.','تسجيلك جاهز. اسمعه أو حوّله لنص.','الذكاء بيحدد مقاطع العربي والإنجليزي…','إذن المايك اتلغى.'],
 en:['Tell your day with the mic','Stop recording','Hear the English transcript with Santa','Open a recording from Files','Waiting for microphone permission…','Choose an audio file under 20 MB and up to 45 seconds.','Use Arabic and English in one recording. Review the transcript before correction. First use downloads about 90 MB to this device; your audio is not uploaded.','A word may be missed when languages switch. Review the text before adding it.','Cancel microphone request','Record your rehearsal attempt','Could not open the microphone. Choose a recording or keep typing.','Your recording is ready. Play it or turn it into text.','Finding Arabic and English parts…','Microphone request cancelled.'],
 bn:['মাইক্রোফোনে বলুন','রেকর্ডিং বন্ধ করুন','ইংরেজি লেখা Santa-র কণ্ঠে শুনুন','ফাইল থেকে রেকর্ডিং খুলুন','মাইক্রোফোনের অনুমতির অপেক্ষায়…','২০ এমবির কম এবং সর্বোচ্চ ৪৫ সেকেন্ডের অডিও বাছুন।','এক রেকর্ডিংয়ে আরবি ও ইংরেজি বলুন। সংশোধনের আগে লেখা দেখুন। প্রথমবার প্রায় ৯০ এমবি ডাউনলোড হবে। অডিও পাঠানো হয় না।','ভাষা বদলালে শব্দ বাদ যেতে পারে। যোগ করার আগে লেখা যাচাই করুন।','মাইক্রোফোনের অনুরোধ বাতিল করুন','অনুশীলনের চেষ্টা রেকর্ড করুন','মাইক্রোফোন খোলেনি। একটি রেকর্ডিং বাছুন অথবা লিখুন।','রেকর্ডিং প্রস্তুত। শুনুন বা লেখায় বদলান।','আরবি ও ইংরেজি অংশ চেনা হচ্ছে…','মাইক্রোফোনের অনুরোধ বাতিল হয়েছে।'],
 hi:['माइक में बोलें','रिकॉर्डिंग रोकें','अंग्रेज़ी पाठ Santa की आवाज़ में सुनें','फ़ाइलों से रिकॉर्डिंग खोलें','माइक की अनुमति का इंतज़ार…','२० एमबी से कम और अधिकतम ४५ सेकंड की ऑडियो फ़ाइल चुनें।','एक रिकॉर्डिंग में अरबी और अंग्रेज़ी बोलें। सुधार से पहले लिखा पाठ देखें। पहली बार करीब ९० एमबी डाउनलोड होगा। ऑडियो नहीं भेजा जाता।','भाषा बदलने पर कोई शब्द छूट सकता है। जोड़ने से पहले पाठ देखें।','माइक का अनुरोध रद्द करें','अपने अभ्यास का उत्तर रिकॉर्ड करें','माइक नहीं खुला। फ़ाइल चुनें या लिखना जारी रखें।','रिकॉर्डिंग तैयार है। इसे सुनें या पाठ में बदलें।','अरबी और अंग्रेज़ी हिस्से पहचाने जा रहे हैं…','माइक का अनुरोध रद्द हुआ।']
};
export function attachDiaryMic({field,locale,addLocal,purpose='day',beforeRecord=()=>{}}){
 const t=ui[locale]??ui.en,s=voiceStrings[locale]??voiceStrings.en,v=narrationCopy[locale]??narrationCopy.en,day=purpose==='day';
 const mk=(tag,txt)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;return n;};
 const button=(txt)=>{const b=mk('button',txt);b.type='button';b.className='btn ghost';return b;};
 const panel=mk('section');panel.className='ds-mixed-mic';panel.style.cssText='margin:.6rem 0;display:grid;gap:.4rem';
 const title=mk('h3',day?t[0]:t[9]),record=button(day?t[0]:t[9]),stop=button(t[1]),cancel=button(t[8]),convert=button(s.convert),apply=button(s.use),narrate=button(t[2]);
 const help=mk('details'),file=mk('input'),fileLabel=mk('label',t[5]);help.append(mk('summary',t[3]),fileLabel);fileLabel.append(file);file.type='file';file.accept='audio/*,.m4a,.wav,.mp3,.aac,.ogg,.webm,.mp4';
 const status=mk('p');status.setAttribute('role','status');
 const language=mk('select'),langLabel=mk('label',s.mode+' ');langLabel.className='ds-voice-language';langLabel.append(language);
 for(const [value,label] of [['mixed',s.mix],['arabic',s.ar],['english',s.en]]){
  const option=mk('option',label);option.value=value;language.append(option);
 }
 langLabel.hidden=true;

 const replay=mk('audio'),natural=mk('audio'),edit=mk('textarea');
 replay.controls=natural.controls=true;replay.preload=natural.preload='metadata';
 edit.dir='auto';edit.rows=3;edit.maxLength=5500;edit.setAttribute('aria-label',s.update);
 for(const n of [stop,cancel,convert,apply,narrate,replay,natural,edit])n.hidden=true;
 apply.className='btn pri';
 let gone=false,opening=false,asr=false,seq=0,stream,rec,clip,clipUrl='',clock,permissionTimer,santa,spoken='',deadline,lastInserted='';
 const st=txt=>{status.textContent=txt;};
 const apple=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
 function release(){clearTimeout(clock);stream?.getTracks().forEach(x=>x.stop());stream=null;}
 function stopSanta(){clearTimeout(deadline);santa?.terminate();santa=null;natural.pause();if(spoken)URL.revokeObjectURL(spoken);spoken='';natural.removeAttribute('src');natural.hidden=true;narrate.disabled=false;}
 function clearRecording(){replay.pause();if(clipUrl)URL.revokeObjectURL(clipUrl);clipUrl='';clip=null;replay.removeAttribute('src');replay.hidden=true;}
 function controls(){
  const live=!!rec;
  cancel.hidden=!opening;record.disabled=opening||live||asr;stop.hidden=!live;convert.hidden=!clip||live||opening;
  convert.disabled=asr;file.disabled=opening||live||asr;
  langLabel.hidden=!day||convert.hidden;language.disabled=asr;
 }
 function setClip(blob){
  clearRecording();stopSanta();clip=blob;clipUrl=URL.createObjectURL(clip);replay.src=clipUrl;replay.hidden=false;
  edit.value='';lastInserted='';edit.hidden=apply.hidden=narrate.hidden=true;controls();st(t[11]);
 }
 function cancelPermission(message){
  if(!opening)return;
  opening=false;seq++;clearTimeout(permissionTimer);controls();if(message)st(message);
 }
 function pause(visibilityOnly=false){
  if(!visibilityOnly)cancelPermission(t[13]);
  try{if(rec?.state==='recording')rec.stop();}catch{}
  release();replay.pause();if(santa||!natural.hidden)stopSanta();
 }
 function close(){
  if(gone)return;
  gone=true;pause();seq++;clearRecording();stopSanta();if(asr)cancelTranscription();panel.remove();
 }
 close.pause=()=>pause();close.visibility=()=>pause(true);
 cancel.onclick=()=>cancelPermission(t[13]);
 record.onclick=async()=>{
  if(gone||opening||asr||rec)return;
  beforeRecord();panel.closest('.ds')?.querySelectorAll('audio').forEach(a=>a.pause());
  stopSanta();cancelTranscription();
  const id=++seq;opening=true;controls();st(t[4]);
  permissionTimer=setTimeout(()=>cancelPermission(t[10]),20000);
  try{
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('Unavailable');
   const next=await navigator.mediaDevices.getUserMedia({audio:true});
   if(gone||id!==seq||!field.isConnected||document.hidden){
    next.getTracks().forEach(x=>x.stop());
    if(!gone&&id===seq)cancelPermission(t[10]);
    return;
   }
   clearTimeout(permissionTimer);opening=false;stream=next;rec=createAudioRecorder(stream,MediaRecorder,apple);
   const take=rec,parts=[];
   take.ondataavailable=ev=>{if(ev.data?.size)parts.push(ev.data);};
   take.onerror=()=>{if(rec!==take)return;release();rec=null;controls();st(s.failed);};
   take.onstop=()=>{
    if(rec!==take)return;
    release();rec=null;
    if(gone||id!==seq)return;
    if(parts.length)setClip(new Blob(parts,{type:take.mimeType||parts[0].type}));else{controls();st(s.failed);}
   };
   take.start();controls();st('');clock=setTimeout(()=>{if(take.state==='recording')take.stop();},40000);
  }catch{if(gone||id!==seq)return;clearTimeout(permissionTimer);opening=false;release();rec=null;controls();st(t[10]);}
 };
 stop.onclick=()=>{if(rec?.state==='recording')rec.stop();};
 file.onchange=()=>{
  const f=file.files?.[0];file.value='';
  if(f&&!opening&&!rec&&!asr&&!gone){if(audioFileAllowed(f))setClip(f);else st(t[5]);}
 };
 convert.onclick=async()=>{
  if(!clip||gone||asr||opening||rec)return;
  beforeRecord();stopSanta();replay.pause();
  let ctx;
  try{const Context=window.AudioContext||window.webkitAudioContext;ctx=new Context();ctx.resume().catch(()=>{});}
  catch{st(s.failed);return;}
  const id=seq;asr=true;controls();st(s.sending);
  try{
   const pcm=await toMono(clip,ctx);if(gone||id!==seq)return;
   const result=await transcribe(pcm,day?language.value:'english',d=>{
    if(gone||id!==seq)return;
    if(d.status==='download'&&d.file?.endsWith('.onnx'))st(s.sending+' '+d.percent+'%');
    if(d.status==='running'||d.status==='detecting')st(day&&language.value==='mixed'?t[12]:s.sending);
   });
   if(gone||id!==seq)return;
   edit.value=result.text;edit.hidden=apply.hidden=!result.text;narrate.hidden=!day||!result.text;
   apply.disabled=!!lastInserted&&result.text.trim()===lastInserted;
   st(result.text?s.update+(day?' '+t[7]:''):s.noWords);
  }catch{if(!gone)st(s.failed);}finally{asr=false;if(!gone)controls();}
 };
 edit.oninput=()=>{apply.disabled=edit.value.trim()===lastInserted;stopSanta();};
 apply.onclick=()=>{
  const text=edit.value.trim();if(!text||gone||!field.isConnected||text===lastInserted)return;
  const ok=addLocal(text);
  if(ok==='saved'){lastInserted=text;apply.disabled=true;st(s.copied);field.focus();}
  else st(ok==='limit'?s.overload:s.failed);
 };
 narrate.onclick=()=>{
  if(!day||gone||asr||rec||opening)return;
  const parts=englishParts(edit.value);if(!parts.length||parts.length>65){st(v.empty);return;}
  stopSanta();replay.pause();cancelTranscription();panel.closest('.ds')?.querySelectorAll('audio').forEach(a=>a.pause());
  narrate.disabled=true;st(v.loading);
  try{
   const voice=santa=new Worker(new URL('./narration-worker.mjs',import.meta.url),{type:'module'});
   const fail=()=>{if(santa===voice){stopSanta();st(v.fail);}};
   deadline=setTimeout(fail,180000);voice.onerror=fail;
   voice.onmessage=({data:d})=>{
    if(gone||santa!==voice)return;
    if(d.error){fail();return;}
    if(d.progress!==undefined){st(v.loading+' '+d.progress+'%');return;}
    if(d.step){st(v.reading+' '+d.step+'/'+d.count);return;}
    if(!d.buffer)return;
    clearTimeout(deadline);spoken=URL.createObjectURL(new Blob([d.buffer],{type:'audio/wav'}));natural.src=spoken;natural.hidden=false;narrate.disabled=false;
    voice.terminate();santa=null;st(v.done+(/\p{Script=Arabic}/u.test(edit.value)?' '+v.mixed:''));natural.play().catch(()=>{});
   };
   voice.postMessage({id:1,voice:'am_santa',parts});
  }catch{stopSanta();st(v.fail);}
 };
 replay.addEventListener('play',()=>natural.pause());natural.addEventListener('play',()=>replay.pause());
 panel.append(title,...(day?[mk('small',t[6])]:[]),record,cancel,stop,help,replay,langLabel,convert,status,edit,apply,narrate,natural);
 const hint=day&&field.parentElement?.querySelector('#ds-hint');(hint||field).before(panel);return close;
}
export {englishParts};
