import {cloudTranscript} from './cloud-stt.mjs?v=cloud-stt1';
import {startWavCapture} from './wav-capture.mjs?v=mic2';
import {correct,normalize} from './live-feedback.mjs';
import {captureUsable,audioFileAllowed,waitCaptureVisible,microphoneIssue,startAudioRecorder} from './capture-safety.mjs?v=mic2';
import {copy,samples,reviews,dayKey,dayAfter,empty,merge,validDate,validFeedback} from './data.mjs?v=audit1';
import {voiceStrings} from './voice-copy.mjs?v=cloud-stt1';
import {toMono,transcribe,cancelTranscription} from './voice.mjs?v=stt2';
import {narrationCopy,narrators,englishParts} from './narration.mjs';
const $=id=>document.getElementById(id), K='rb-myday-journal-standalone-v1';
const safeGet=k=>{try{return localStorage.getItem(k)}catch{return null}};
let lang=new URLSearchParams(location.search).get('lang')||safeGet(K+'-lang')||'ar';if(!Object.hasOwn(copy,lang))lang='ar';
let db;try{const s=JSON.parse(safeGet(K));db=s?.schemaVersion===1&&Array.isArray(s.entries)?s:empty()}catch{db=empty()}
let journalDB=db, exampleDB=empty(), practiceDemo=false, offset=0,view='day',statusTimer;
const now=()=>{const d=new Date();d.setDate(d.getDate()+offset);return dayKey(d)};
const plus={
ar:{tools:'أمثلة المعاينة ومحاكاة بكرة',santaNote:'سانتا وMichael وHeart بيقروا الإنجليزي فقط. «اسمع تسجيلك» يشغّل صوتك الأصلي.',incomplete:'راجع التفريغ: ممكن جزء من التسجيل يكون ناقص.',voiceTry:'سجّلت إجابتي، ورّيني مثال',voiceDone:'عملت محاولة بالصوت. التسجيل مش بيتحفظ بعد القفل.',busyMic:'وقّف التسجيل أو التحويل الأول.',demoExit:'ارجع ليومياتي',demoOn:'وضع المثال: مفيش حاجة هنا هتتحفظ في يومياتك الشخصية.',demoOnly:'زر محاكاة بكرة للأمثلة بس. اختار مثال الأول.',audioRoot:'اسمع الإنجليزي من يومي',audioDraft:'اسمع الإنجليزي من التفريغ',audioFix:'اسمع الجملة المصححة'},
en:{tools:'Preview examples and next-day simulation',santaNote:'Santa, Michael and Heart read English only. Your recording plays back in your own voice.',incomplete:'Review the transcript: audio may be missing from it.',voiceTry:'I recorded an attempt. Show an example',voiceDone:'You tried by voice. Audio is not kept after closing.',busyMic:'Finish recording or transcription first.',demoExit:'Return to my journal',demoOn:'Example mode: nothing here is added to your personal journal.',demoOnly:'Next-day simulation is for examples only. Choose an example first.',audioRoot:'Hear the English from my day',audioDraft:'Hear the English from the transcript',audioFix:'Hear the corrected sentence'},
bn:{tools:'প্রিভিউর নমুনা ও পরের দিনের অনুশীলন',santaNote:'কণ্ঠগুলো শুধু ইংরেজি পড়ে। রেকর্ডে আপনার নিজের কণ্ঠ শোনা যাবে।',incomplete:'লেখাটি যাচাই করুন; অডিওর কিছু অংশ বাদ পড়তে পারে।',voiceTry:'রেকর্ড করেছি, নমুনা দেখান',voiceDone:'কণ্ঠে চেষ্টা করেছেন। বন্ধ করার পরে অডিও থাকবে না।',busyMic:'আগে রেকর্ড বা লেখা তৈরি শেষ করুন।',demoExit:'আমার ডায়েরিতে ফিরুন',demoOn:'নমুনা মোড: ব্যক্তিগত ডায়েরিতে কিছু যোগ হবে না।',demoOnly:'আগে একটি নমুনা বেছে নিন।',audioRoot:'আমার দিনের ইংরেজি শুনুন',audioDraft:'রেকর্ড থেকে তৈরি ইংরেজি শুনুন',audioFix:'সংশোধিত বাক্য শুনুন'},
hi:{tools:'नमूने और अगले दिन का अभ्यास',santaNote:'ये आवाज़ें सिर्फ अंग्रेज़ी पढ़ती हैं। रिकॉर्डिंग में आपकी आवाज़ रहेगी।',incomplete:'पाठ जाँचें। कुछ ऑडियो छूट सकता है।',voiceTry:'मैंने जवाब रिकॉर्ड किया, उदाहरण दिखाएँ',voiceDone:'आपने बोलकर कोशिश की। बंद करने पर रिकॉर्डिंग नहीं रहेगी।',busyMic:'पहले रिकॉर्डिंग या पाठ बनाना पूरा करें।',demoExit:'अपनी डायरी पर लौटें',demoOn:'उदाहरण मोड: आपकी निजी डायरी में कुछ नहीं जुड़ेगा।',demoOnly:'पहले एक उदाहरण चुनें।',audioRoot:'अपनी डायरी का अंग्रेज़ी भाग सुनें',audioDraft:'लिखी रिकॉर्डिंग का अंग्रेज़ी भाग सुनें',audioFix:'सुधारा गया वाक्य सुनें'}
};
const extras={
 ar:{preview:'مذكرتك اليومية',tools:'أمثلة ومحاكاة بكرة',back:'‹ المكتبة الحرة',old:'المذكرات السابقة والمراجعات المحفوظة',privacy:'التسجيل يفضل على جهازك. النص الحالي بس بيتبعت لما تدوس «صحّح النص».',analyse:'صحّح النص',loadingAI:'براجع كلامك…',failedAI:'التصحيح مش متاح دلوقتي. كلامك لسه موجود.',prompt:'احكي النص بصوتك، وبعدها جرّب استخدام التعبير في موقف جديد من حياتك.',loaded:'التصحيح جاهز.'},
 en:{preview:'Your daily journal',tools:'Examples and next-day practice',back:'‹ Free Library',old:'Previous notes and saved practice',privacy:'Audio stays on your device. Only the current text is sent when you request correction.',analyse:'Correct my text',loadingAI:'Reviewing your text…',failedAI:'Correction is unavailable. Your draft is still here.',prompt:'Retell this in your own voice, then use the phrase in a new situation from your life.',loaded:'Correction ready.'},
 bn:{preview:'তোমার ডায়েরি',tools:'নমুনা ও পরের দিনের অনুশীলন',back:'‹ ফ্রি লাইব্রেরি',old:'পুরোনো লেখা ও সংরক্ষিত অনুশীলন',privacy:'অডিও এই ডিভাইসেই থাকে। সংশোধনের অনুরোধে শুধু বর্তমান লেখাটি পাঠানো হয়।',analyse:'লেখা সংশোধন করুন',loadingAI:'লেখা যাচাই হচ্ছে…',failedAI:'সংশোধন এখন সম্ভব নয়। খসড়া এখানেই আছে।',prompt:'নিজের ভাষায় বলুন, তারপর নতুন পরিস্থিতিতে বাক্যাংশটি ব্যবহার করুন।',loaded:'সংশোধন প্রস্তুত।'},
 hi:{preview:'आपकी डायरी',tools:'उदाहरण और अगले दिन का अभ्यास',back:'‹ फ़्री लाइब्रेरी',old:'पुरानी डायरी और सहेजे गए अभ्यास',privacy:'ऑडियो इसी डिवाइस पर रहता है। सुधार माँगने पर केवल मौजूदा पाठ भेजा जाता है।',analyse:'मेरा पाठ सुधारें',loadingAI:'पाठ की जाँच हो रही है…',failedAI:'सुधार अभी उपलब्ध नहीं है। मसौदा यहीं है।',prompt:'इसे अपने शब्दों में बोलें, फिर नए संदर्भ में वाक्यांश इस्तेमाल करें।',loaded:'सुधार तैयार है।'}
};
const T=k=>(k==='prompt'&&extras[lang][k])||extras[lang][k]||copy[lang][k]||voiceStrings[lang][k]||plus[lang][k]||copy.en[k]||k;
let request;
function oldState(){
 try{return JSON.parse(safeGet('rb_my_day_journal_v1'))||{}}catch{return {}}
}
function migrateHint(){
 const stored=oldState(),today=dayKey();
 if(active())return;
 const draft=stored.draft?.date===today?stored.draft:null;
 const text=draft?.value||stored.entries?.[today]?.text;
 if(typeof text==='string'&&text.trim()&&text.length<=5500){ensure().text=text;persist();}
}
const active=()=>db.entries.find(e=>e.date===now()&&!e.conflict);
function ensure(){let e=active();if(!e){e={id:crypto.randomUUID(),date:now(),text:'',sample:null,review:null,follow:'',followDone:false};db.entries.push(e)}return e}
function el(tag,text,classes){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(classes)n.className=classes;return n}
function textEn(tag,text){const n=el(tag,text,'english');n.lang='en';n.dir='ltr';return n}
function note(str){$('status').textContent=str;clearTimeout(statusTimer);statusTimer=setTimeout(()=>$('status').textContent='',4500)}
function persistJournal(state){try{const payload=JSON.stringify(state);if(new Blob([payload]).size>4000000)throw Error('storage cap');localStorage.setItem(K,payload);return true}catch{note(storageMessage[lang]);return false}}
function persist(){return practiceDemo||persistJournal(db)}
function backupState(){
 const source=practiceDemo?journalDB:db;
 const rows=Object.entries(oldState().entries||{}).filter(([date,value])=>validDate(date)&&typeof value?.text==='string'&&value.text.trim()&&value.text.length<=5500&&!source.entries.some(e=>e.date===date&&e.text===value.text)).map(([date,value])=>({id:'classic-'+date,date,text:value.text,sample:null,review:null,conflict:source.entries.some(e=>e.date===date)}));
 return {schemaVersion:1,entries:[...source.entries,...rows]};
}
const storageMessage={ar:'الحفظ على الجهاز مش متاح أو الذاكرة ممتلئة. صدّر نسخة قبل ما تقفل.',en:'Device storage is unavailable or full. Export a backup before closing.',bn:'ডিভাইসে জায়গা নেই বা সংরক্ষণ বন্ধ। বন্ধ করার আগে ব্যাকআপ নিন।',hi:'डिवाइस पर जगह नहीं है या सहेजना उपलब्ध नहीं है। बंद करने से पहले बैकअप लें।'};
function button(label,action,primary=false){const b=el('button',T(label),primary?'primary':null);b.type='button';b.onclick=action;return b}
function select(v){request?.abort();stopVoice();stopRecording();view=v;render()}
const narration={voice:safeGet(K+'-narrator')||safeGet('rb_diary_narrator')||'am_santa',seq:0};
if(!narrators[narration.voice])narration.voice='am_santa';
const NV=()=>narrationCopy[lang]||narrationCopy.en;
function stopVoice(){
 clearTimeout(narration.timer);narration.seq++;
 if(narration.pending){narration.worker?.terminate();narration.worker=null;}
 narration.pending=false;narration.audio?.pause();narration.controls?.sync?.();
}
function narrateControl(parent,getText,section=false,kind='audioFix'){
 const wrap=el('div',undefined,'narrator');
 if(section)wrap.append(el('h3',T('audioRoot')),el('p',NV().local,'note'),el('small',T('santaNote')));
 const bar=el('div',undefined,'row'),lab=el('label',NV().select+' '),picker=el('select');
 for(const [id,name] of Object.entries(narrators)){const option=el('option',name);option.value=id;picker.append(option);}
 picker.className='narrator-select';picker.value=narration.voice;
 picker.onchange=()=>{stopVoice();narration.voice=picker.value;try{localStorage.setItem(K+'-narrator',picker.value)}catch{}document.querySelectorAll('.narrator-select').forEach(x=>x.value=picker.value);};
 lab.append(picker);
 const player=el('audio');player.controls=true;player.hidden=true;player.preload='none';player.setAttribute('aria-label',NV().title);
 const status=el('p',undefined,'muted');status.setAttribute('role','status');
 const act=el('button',T(kind));act.type='button';
 const sync=()=>{act.textContent=narration.pending&&narration.controls?.player===player?NV().pause:T(kind)};
 const controls={player,sync};
 act.onclick=()=>{
   if(narration.pending&&narration.controls===controls){stopVoice();status.textContent='';return;}
   if([...recordings.values()].some(o=>o.busy||o.rec?.state==='recording'||o.converting)){note(T('busyMic'));return;}
   cancelTranscription();
   const text=String(getText()||'').trim();
   const parts=englishParts(text);
   if(!parts.length){status.textContent=NV().empty;return;}
   if(parts.length>65){status.textContent=T('overload');return;}
   stopVoice();
   document.querySelectorAll('audio').forEach(x=>{if(x!==player)x.pause()});
   if(narration.url){URL.revokeObjectURL(narration.url);narration.url=null;}
   document.querySelectorAll('.narrator audio').forEach(x=>{x.hidden=true;x.removeAttribute('src');});
   const id=++narration.seq;
   narration.controls=controls;narration.audio=player;narration.pending=true;sync();
   const mixed=/\p{Script=Arabic}/u.test(text);
   const show=m=>{status.textContent=m+(mixed?' '+NV().mixed:'')};
   const fail=e=>{if(id!==narration.seq)return;console.warn('Natural voice:',e?.message||e);stopVoice();show(NV().fail);};
   show(NV().loading);
   try{
    narration.timer=setTimeout(()=>fail('voice timeout'),180000);
    narration.worker??=new Worker(new URL('./narration-worker.mjs',import.meta.url),{type:'module'});
    narration.worker.onerror=fail;
    narration.worker.onmessage=({data:d})=>{
      if(id!==narration.seq||!wrap.isConnected)return;
      if(d.progress!==undefined){show(NV().loading+' '+d.progress+'%');return;}
      if(d.id!==id)return;
      if(d.error){fail(d.error);return;}
      if(d.step){show(NV().reading+' '+d.step+'/'+d.count);return;}
      if(!d.buffer?.byteLength)return;
      clearTimeout(narration.timer);narration.pending=false;sync();
      narration.url=URL.createObjectURL(new Blob([d.buffer],{type:'audio/wav'}));player.src=narration.url;player.hidden=false;
      show(NV().done);
      player.play().catch(()=>{});
    };
    narration.worker.postMessage({id,parts,voice:narration.voice});
   }catch(e){fail(e);}
 };
 player.addEventListener('play',()=>document.querySelectorAll('audio').forEach(x=>{if(x!==player)x.pause()}));
 bar.append(lab,act);wrap.append(bar,status,player);parent.append(wrap);
}
const recordings=new Map();
const dayRecorderKey=()=>`day-${practiceDemo?'demo':'personal'}-${now()}`;
function recordingFilename(blob){
 const ext=({'audio/wav':'wav','audio/x-wav':'wav','audio/mp4':'m4a','audio/x-m4a':'m4a','video/mp4':'mp4','audio/webm':'webm','video/webm':'webm','audio/ogg':'ogg','application/ogg':'ogg','audio/mpeg':'mp3','audio/aac':'aac','audio/flac':'flac'})[blob.type?.split(';')[0]]||/\.(m4a|aac|mp3|wav|ogg|webm|mp4|flac)$/i.exec(blob.name||'')?.[1]?.toLowerCase()||'audio';
 return 'robinho-myday-'+dayKey()+'.'+ext;
}
let voiceBusy=false;
const stageKey=K+'-audio-stage';
let interrupted='';
try{interrupted=sessionStorage.getItem(stageKey)||'';sessionStorage.removeItem(stageKey);}catch{}
function audioStage(next){try{if(next)sessionStorage.setItem(stageKey,next);else sessionStorage.removeItem(stageKey);}catch{}}
function stopRecording(remove=false,visibilityOnly=false){
 for(const o of recordings.values()){
  if(visibilityOnly&&o.busy&&!o.rec)continue; // A temporary iOS permission sheet can hide the page.
  if(remove)o.drop=true;
  if(remove&&o.abortTake)o.abortTake();
  else if(o.stopTake)o.stopTake();
  else{
   o.ticket=(o.ticket||0)+1;o.busy=false;clearTimeout(o.permissionTimer);
   if(o.ctx){o.ctx.close().catch(()=>{});o.ctx=null;}
   o.stream?.getTracks().forEach(t=>t.stop());o.stream=null;
  }
  if(remove){o.conversion?.abort();o.drop=true;if(o.url)URL.revokeObjectURL(o.url);o.url='';o.blob=null;}
 }
 if(remove){cancelTranscription();recordings.clear();}
}
window.addEventListener('pagehide',()=>{request?.abort();stopRecording(true);stopVoice();narration.worker?.terminate();narration.worker=null;if(narration.url)URL.revokeObjectURL(narration.url);narration.url=null;});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopRecording(false,true);stopVoice();}});
window.addEventListener('pageshow',event=>{if(event.persisted)render();});
function recorder(parent,key,voiceAttempt){
 let o=recordings.get(key);if(!o){o={busy:false,rec:null,url:'',stream:null,error:false};recordings.set(key,o)}
 const box=el('div',undefined,'record');
 const primary=key.startsWith('day-');
 if(primary)box.append(el('h3',T('narrate')),el('p',T('note'),'note'),el('small',(lang==='ar'?'العربي والإنجليزي ينفع يتسجلوا مع بعض. ابدأ بتسجيل قصير.':T('missed'))));
 else box.append(el('p',T('voice'),'note'));
 const Ctx=window.AudioContext||window.webkitAudioContext;
 const mobileApple=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
 const extra=({
  ar:['افتح تسجيل من الملفات','لو المايك ما فتحش، افتح الصفحة في تطبيق Safari مباشرة أو سجّل في «المذكرات الصوتية» واختار الملف هنا. المايك أو فتح ملف ما بيبعتش حاجة لوحده.','التسجيل اتقطع قبل ما يخلص. جرّب المايك تاني أو اختار ملف صوت.','الصفحة اتفتحت من جديد وقت التحويل. جرّب تسجيل أقصر أو اختار نفس الملف تاني.','مستني إذن المايك…','اختار ملف صوت أصغر من ٢٠ ميجا.'],
  en:['Open a recording from Files','If the microphone doesn’t open, open this page directly in Safari, or record in Voice Memos and pick the file here. Recording or choosing a file alone does not send it.','Recording was interrupted. Try the microphone again or choose an audio file.','The page reopened during transcription. Try a shorter recording or choose the same file again.','Waiting for microphone permission…','Choose an audio file under 20 MB.'],
  bn:['ফাইল থেকে অডিও খুলুন','মাইক্রোফোনে সমস্যা হলে সরাসরি Safari-তে খুলুন বা Voice Memos থেকে অডিও বাছুন। শুধু রেকর্ড করলে বা ফাইল বাছলে তা পাঠানো হয় না।','রেকর্ডিং থেমে গেছে। আবার চেষ্টা করুন বা একটি অডিও ফাইল বাছুন।','লেখা তৈরির সময় পাতা আবার খুলেছে। ছোট অডিও চেষ্টা করুন।','মাইক্রোফোনের অনুমতির অপেক্ষায়…','২০ এমবির কম অডিও ফাইল বাছুন।'],
  hi:['फ़ाइलों से रिकॉर्डिंग खोलें','माइक में दिक्कत हो तो सीधे Safari में खोलें या Voice Memos से रिकॉर्डिंग चुनें। सिर्फ़ रिकॉर्ड करने या फ़ाइल चुनने से ऑडियो नहीं भेजा जाता।','रिकॉर्डिंग रुक गई। फिर कोशिश करें या ऑडियो फ़ाइल चुनें।','लिखते समय पेज फिर खुला। छोटी रिकॉर्डिंग आज़माएँ।','माइक्रोफ़ोन की अनुमति का इंतज़ार…','20 एमबी से कम की ऑडियो फ़ाइल चुनें।']
 })[lang];
 const testLabel={ar:'جرّب التسجيل المختلط الجاهز',en:'Try the mixed-language audio sample',bn:'মিশ্র ভাষার অডিও নমুনাটি চেষ্টা করুন',hi:'मिश्र भाषा वाला ऑडियो नमूना आज़माएँ'}[lang];
 const copySTT=({
  ar:{decode:'بيفتح ملف الصوت…',loading:'بيجهّز نموذج التحويل. أول مرة بتحتاج تنزيل…',detect:'بيميّز العربي من الإنجليزي…',writing:'بيكتب الكلام دلوقتي…',cancel:'أوقف التحويل',fast:'حوّل بطريقة أسرع',timeout:'التحويل وقف لأن مفيش تقدّم. التسجيل لسه موجود، وتقدر تجرّب الطريقة الأسرع.',badAudio:'الصفحة ما قدرتش تفتح الصوت للتحويل. التسجيل الأصلي لسه موجود.',cancelled:'التحويل اتوقف. التسجيل لسه موجود.'},
  en:{decode:'Opening the audio…',loading:'Preparing speech recognition. First use needs a download…',detect:'Detecting Arabic and English…',writing:'Transcribing speech…',cancel:'Cancel transcription',fast:'Try faster transcription',timeout:'Transcription stopped after a stall. Your recording is still here; try the faster mode.',badAudio:'This audio could not be decoded for transcription. The recording remains available.',cancelled:'Transcription stopped. Your recording is still here.'},
  bn:{decode:'অডিও খোলা হচ্ছে…',loading:'কথা শনাক্ত করার মডেল প্রস্তুত হচ্ছে…',detect:'আরবি ও ইংরেজি শনাক্ত করা হচ্ছে…',writing:'কথা লেখা হচ্ছে…',cancel:'লেখা তৈরি বন্ধ করুন',fast:'দ্রুত লেখা তৈরি করুন',timeout:'লেখা তৈরি থেমেছে। রেকর্ড রাখা আছে।',badAudio:'লেখা তৈরির জন্য অডিও খোলা যায়নি।',cancelled:'বন্ধ হয়েছে। রেকর্ড রাখা আছে।'},
  hi:{decode:'ऑडियो खोला जा रहा है…',loading:'बोल पहचानने का मॉडल तैयार हो रहा है…',detect:'अरबी और अंग्रेज़ी पहचानी जा रही हैं…',writing:'बोली लिखी जा रही है…',cancel:'लिखना रोकें',fast:'तेज़ तरीके से लिखें',timeout:'लिखना रुक गया। रिकॉर्डिंग अभी भी है।',badAudio:'लिखने के लिए ऑडियो नहीं खुला।',cancelled:'रोक दिया गया। रिकॉर्डिंग अभी भी है।'}
 })[lang];
 const status=el('div');box.append(status);
 let progressNode;
 function paintProgress(){if(progressNode)progressNode.textContent=o.progress||'';}
 const cloudCopy=({
  ar:['حوّل التسجيل لنص بالذكاء','تحويل على جهازك من غير إرسال','الزر الأول هيبعت التسجيل الحالي بس لـ Groq أو Cloudflare للتفريغ. المذكرات القديمة مش بتتبعت. التحويل على جهازك ممكن يحتاج تنزيل أول مرة.','بيحوّل التسجيل بالذكاء…','التحويل أونلاين مش متاح دلوقتي. التسجيل موجود؛ جرّب على جهازك.','التحويل أونلاين مشغول أو الرصيد خلص. التسجيل موجود؛ جرّب على جهازك.'],
  en:['Transcribe with platform AI','Transcribe on this device instead','The first button sends only this recording to Groq or Cloudflare for transcription. Past journal entries are not sent. On-device transcription may need a first-time download.','Transcribing with platform AI…','Online transcription is unavailable. Your recording is still here; try on-device transcription.','Online transcription is busy or out of quota. Your recording is still here; try on-device transcription.'],
  bn:['প্ল্যাটফর্ম AI দিয়ে লিখুন','ডিভাইসেই লিখুন','প্রথম বোতামে শুধু এই রেকর্ডিং Groq বা Cloudflare-এ যাবে। আগের ডায়েরি পাঠানো হবে না। ডিভাইসে প্রথমবার ডাউনলোড লাগতে পারে।','প্ল্যাটফর্ম AI দিয়ে লেখা হচ্ছে…','অনলাইন রূপান্তর এখন চলছে না। রেকর্ড আছে; ডিভাইসে চেষ্টা করুন।','সেবা ব্যস্ত বা কোটা শেষ। রেকর্ড আছে; ডিভাইসে চেষ্টা করুন।'],
  hi:['प्लैटफ़ॉर्म AI से लिखें','डिवाइस पर ही लिखें','पहला बटन केवल यह रिकॉर्डिंग Groq या Cloudflare को भेजता है। पुरानी डायरी नहीं भेजी जाती। डिवाइस पर पहली बार डाउनलोड लग सकता है।','प्लैटफ़ॉर्म AI से लिखा जा रहा है…','ऑनलाइन सेवा अभी उपलब्ध नहीं। रिकॉर्डिंग मौजूद है; डिवाइस पर कोशिश करें।','सेवा व्यस्त है या कोटा खत्म है। रिकॉर्डिंग मौजूद है; डिवाइस पर कोशिश करें।']
 })[lang];
 function processBlob(blob,mode,cloud=false){
  if(voiceBusy||o.converting||o.busy||o.rec||!blob)return;
  let ctx;
  try{ctx=new Ctx();ctx.resume().catch(()=>{});}catch{o.sttNotice='badAudio';refresh();return;}
  const ctrl=new AbortController();o.conversion=ctrl;o.message='';o.transcriptStale=!!o.transcript?.trim();
  stopVoice();narration.worker?.terminate();narration.worker=null;
  audioStage('conversion');voiceBusy=true;o.converting=true;o.sttNotice='';o.progress=copySTT.decode;refresh();
  let decoded=false;
  void (async()=>{
   try {
    const pcm=await toMono(blob,ctx,ctrl.signal);decoded=true;
    const language=mode||o.language||'mixed';
    if(cloud){o.progress=cloudCopy[3];o.paintSTT?.();}
    const result=await (cloud ? cloudTranscript(pcm,language,ctrl.signal) : transcribe(pcm,language,d=>{
      const phase=d.status==='download'||d.status==='loading'?'loading':d.status==='detecting'?'detect':'writing';
      const detail=phase==='loading'&&d.file?.endsWith('.onnx')?' '+d.percent+'%':phase==='detect'?' · '+d.count:'';
      o.progress=copySTT[phase]+detail;
      o.paintSTT?.();
    },ctrl.signal));
    if(ctrl.signal.aborted)return;
    if(result.text){o.transcript=result.text;o.transcriptStale=false;}
    else o.transcriptStale=!!o.transcript?.trim();
    o.message=result.text?'update':'noWords';o.incomplete=result.incomplete;
   }catch(err){
    if(ctrl.signal.aborted)o.sttNotice='cancelled';
    else if(!decoded)o.sttNotice='badAudio';
    else if(cloud)o.sttNotice=err?.status===429?'cloudQuota':'cloudFailed';
    else if(/No progress|Took too long/.test(err?.message||''))o.sttNotice='timeout';
    else {console.warn('Local transcription:',err?.message);o.message='failed';}
   }finally{
    audioStage('');voiceBusy=false;o.converting=false;o.conversion=null;o.progress='';o.refreshSTT?.();
   }
  })();
 }
 const redraw=()=>o.refreshSTT?.();
 const refresh=()=>{
 status.replaceChildren();progressNode=null;
 if(o.error){
  const help={
   ar:{browser:'المتصفح ده ما فتحش المايك. افتح الصفحة في تطبيق Safari نفسه وجرب تاني.',permission:'المايك ماخدش إذن. في Safari: قائمة الصفحة ← إعدادات الموقع ← الميكروفون ← سماح، وحدّث الصفحة.',busy:'المايك ما قدرش يفتح دلوقتي. اقفل أي مكالمة أو تسجيل شغّال وجرب تاني.',device:'المتصفح مش لاقي مايك. جرّب تاني من Safari.',record:'التسجيل ما بدأش أو ما حفظش صوت. جرّب تاني من Safari.',timeout:'طلب إذن المايك ما اكتملش. ارجع للصفحة وجرب تاني.'},
   en:{browser:'This browser did not open the microphone. Open this page in Safari and try again.',permission:'Microphone permission was not granted. In Safari, open the Page Menu → Website Settings → Microphone → Allow, then reload.',busy:'The microphone could not start. End other calls or recordings and try again.',device:'No microphone was found. Try in Safari.',record:'Recording did not start or no audio was captured. Try again in Safari.',timeout:'The microphone request did not finish. Return to the page and try again.'}
  };
  status.append(el('p',help[lang]?.[o.error]||T('micfail')));
 }
 if(o.busy&&!o.rec)status.append(el('p',extra[4]));
 if(primary&&interrupted)status.append(el('p',interrupted==='conversion'?extra[3]:extra[2],'note'));
 if(primary&&mobileApple&&!o.rec&&!o.busy&&!o.converting)status.append(el('p',extra[1],'note'));
 if(o.finishing)status.append(el('p',({ar:'بيحفظ التسجيل…',en:'Saving recording…',bn:'রেকর্ডিং সংরক্ষণ হচ্ছে…',hi:'रिकॉर्डिंग सहेजी जा रही है…'})[lang]));
 const startOrStop=async(useWav=false)=>{
 if(o.finishing||o.busy||o.converting)return;
 if(o.rec?.state==='recording'){if(!useWav)o.stopTake?.();return}
 if(o.rec||[...recordings.values()].some(x=>x!==o&&(x.busy||x.rec||x.finishing))||voiceBusy){note(T('busyMic'));return;}
 const ticket=o.ticket=(o.ticket||0)+1;o.error=false;o.busy=true;interrupted='';audioStage('permission');refresh();
 const current=()=>ticket===o.ticket;
 const fallback=!!Ctx&&(!globalThis.MediaRecorder||useWav);
 let stage='support';
 const release=stream=>stream?.getTracks().forEach(t=>t.stop());
 const closeContext=()=>{if(o.ctx){o.ctx.close().catch(()=>{});o.ctx=null;}};
 try{
  if(!navigator.mediaDevices?.getUserMedia||(!globalThis.MediaRecorder&&!fallback))throw Error('Recorder unavailable');
  stopVoice();
  cancelTranscription();
  if(fallback){o.ctx=new Ctx();o.ctx.resume().catch(()=>{});}
  stage='permission';
  o.permissionTimer=setTimeout(()=>{
   if(!current()||!o.busy)return;
   o.ticket++;o.busy=false;release(o.stream);o.stream=null;closeContext();
   audioStage('');o.error='timeout';redraw();
  },30000);
  const stream=await navigator.mediaDevices.getUserMedia({audio:true});
  if(!current()){release(stream);return;}
  o.stream=stream;
  await waitCaptureVisible(document,current);
  if(!captureUsable({ticket,current:o.ticket,connected:o.mounted?.()===true,hidden:document.hidden})){
   release(stream);
   if(current()){clearTimeout(o.permissionTimer);o.stream=null;o.busy=false;closeContext();audioStage('');o.error='timeout';redraw();}
   return;
  }
  clearTimeout(o.permissionTimer);
  stage='record';
  if(fallback&&o.ctx.state!=='running'){
   const ctx=o.ctx;let resumeTimer;
   try{
    await Promise.race([ctx.resume(),new Promise((_,reject)=>{resumeTimer=setTimeout(()=>reject(Error('Audio is suspended')),2000);})]);
   }finally{clearTimeout(resumeTimer);}
   if(!current()){release(stream);return;}
   if(ctx.state!=='running'||document.hidden||!o.mounted?.())throw Error('Audio is suspended');
  }
  const configure=rec=>{
   const parts=[],ownedContext=o.ctx;let cleaned=false;
   rec.ondataavailable=e=>{if(e.data?.size)parts.push(e.data)};
   const clean=()=>{
    if(cleaned)return false;cleaned=true;release(stream);
    if(ownedContext&&ownedContext.state!=='closed')ownedContext.close().catch(()=>{});
    if(o.rec!==rec)return false;
    audioStage('');clearTimeout(o.timer);clearTimeout(o.finishTimer);o.stream=null;o.ctx=null;
    o.rec=null;o.busy=false;o.finishing=false;o.stopTake=null;o.abortTake=null;return true;
   };
   rec.onerror=()=>{if(clean()&&!o.drop){o.error='record';redraw();}};
   rec.onstop=()=>{if(!clean()||o.drop)return;if(parts.length){if(o.url)URL.revokeObjectURL(o.url);o.blob=new Blob(parts,{type:rec.mimeType||parts[0].type});o.sampleClip=false;o.url=URL.createObjectURL(o.blob);o.transcript='';o.transcriptStale=false;o.message='';o.sttNotice='';o.lastInserted='';o.incomplete=false;}else{o.error='record';}redraw();};
  };
  const r=fallback?startWavCapture(o.ctx,stream,configure):startAudioRecorder(stream,MediaRecorder,mobileApple,configure);
  o.rec=r;audioStage('recording');o.busy=false;
  o.stopTake=()=>{
   if(o.rec!==r||o.finishing||r.state!=='recording')return;
   o.finishing=true;clearTimeout(o.timer);
   o.finishTimer=setTimeout(()=>{if(o.rec===r)r.onerror?.();},3000);
   try{r.stop();}catch{r.onerror?.();}
   redraw();
  };
  o.abortTake=()=>{if(r.state==='recording'){try{r.stop()}catch{}}r.onerror?.();};
  o.timer=setTimeout(o.stopTake,40000);
 }catch(error){
  if(!current())return;
  clearTimeout(o.permissionTimer);audioStage('');release(o.stream);o.stream=null;o.rec=null;o.busy=false;closeContext();o.error=microphoneIssue(error,stage);
 }
 redraw();
 };
 const toggle=button(o.rec?.state==='recording'?'stop':'record',()=>startOrStop(false));
 toggle.disabled=o.busy||o.converting||o.finishing;status.append(toggle);
 if(primary&&Ctx&&globalThis.MediaRecorder&&!o.rec&&!o.busy&&!o.converting){
  const alternate=el('button',({ar:'جرّب طريقة تسجيل تانية',en:'Try another way to record',bn:'অন্য পদ্ধতিতে রেকর্ড করুন',hi:'दूसरे तरीके से रिकॉर्ड करें'})[lang],'btn');
  alternate.type='button';alternate.onclick=()=>startOrStop(true);status.append(alternate);
 }
 if(primary&&(!o.blob||o.sampleClip)&&!o.rec&&!o.busy&&!o.converting&&!o.samplePending){
  const sample=el('button',testLabel,'btn');sample.type='button';
  sample.onclick=async()=>{
   if(voiceBusy||o.busy||o.rec||(o.blob&&!o.sampleClip))return;
   o.samplePending=true;refresh();
   try{
    const r=await fetch(new URL('./mixed-example.wav',import.meta.url));
    if(!r.ok)throw Error('Unavailable');
    const blob=await r.blob();
    if(!box.isConnected||document.hidden||o.rec||o.busy||voiceBusy||(o.blob&&!o.sampleClip))return;
    if(o.url)URL.revokeObjectURL(o.url);
    o.blob=blob;o.sampleClip=true;o.url=URL.createObjectURL(blob);o.language='mixed';o.lastInserted='';o.transcript='';o.transcriptStale=false;o.incomplete=false;o.sttNotice='';processBlob(blob,'mixed');
   }catch{note(T('failed'))}finally{o.samplePending=false;refresh();}
  };
  status.append(sample);
 }
 if(o.rec?.state==='recording')status.append(el('p',T('recording')));
 if(o.url){const a=el('audio');a.addEventListener('play',()=>{stopVoice();document.querySelectorAll('audio').forEach(x=>{if(x!==a)x.pause()})});a.controls=true;a.src=o.url;a.preload='none';a.setAttribute('aria-label',T('listenBack'));status.append(el('p',T('captured')),a);if(voiceAttempt)status.append(button('voiceTry',voiceAttempt,true));}
 if(primary&&o.blob&&o.url&&!o.sampleClip){
  const download=el('a',({ar:'نزّل التسجيل على جهازك',en:'Download the recording',bn:'রেকর্ডটি ডাউনলোড করুন',hi:'रिकॉर्डिंग डाउनलोड करें'})[lang],'button');
  download.href=o.url;download.download=recordingFilename(o.blob);status.append(download);
 }
 if(primary&&!o.rec&&!o.busy&&!o.converting){
  const picker=el('input');picker.type='file';picker.accept='audio/*,.m4a,.aac,.mp3,.wav,.ogg,.webm,.mp4';picker.id='voice-test-file';picker.hidden=true;
  const load=el('button',extra[0]);load.type='button';load.onclick=()=>picker.click();
  picker.onchange=()=>{
   const file=picker.files?.[0];if(!file)return;
   if(!audioFileAllowed(file)){note(extra[5]);return;}
   if(o.url)URL.revokeObjectURL(o.url);
   o.blob=file;o.sampleClip=false;o.sttNotice='';o.url=URL.createObjectURL(file);o.transcript='';o.transcriptStale=false;o.lastInserted='';o.message='';o.incomplete=false;interrupted='';
   refresh(); // Let the learner tap Convert explicitly; keeps the iOS audio gesture valid.
  };
  status.append(load,picker);
 }
 if(primary&&o.blob){
  const label=el('label',T('mode')+' ');
  const modes=el('select');modes.setAttribute('aria-label',T('mode'));modes.disabled=o.converting;
  for(const [id,msg] of [['mixed','mix'],['arabic','ar'],['english','en']]){
   const op=el('option',T(msg));op.value=id;modes.append(op);
  }
  let fastButton;
  modes.value=o.language||'mixed';modes.onchange=()=>{o.language=modes.value;if(fastButton)fastButton.hidden=modes.value!=='mixed'};label.append(modes);
  status.append(label);
  if(!practiceDemo&&!o.sampleClip){
   const disclosure=el('p',cloudCopy[2],'note');disclosure.id='cloud-stt-disclosure';
   const convert=el('button',cloudCopy[0],'btn primary');convert.type='button';
   convert.setAttribute('aria-describedby',disclosure.id);
   convert.disabled=o.converting||!!o.rec||o.busy;convert.onclick=()=>processBlob(o.blob,undefined,true);
   const local=el('button',cloudCopy[1],'btn');local.type='button';local.disabled=convert.disabled;
   local.onclick=()=>processBlob(o.blob);status.append(disclosure,convert,local);
  }else{
   const convert=button('convert',()=>processBlob(o.blob),true);convert.disabled=o.converting||!!o.rec||o.busy;status.append(convert);
  }
  if(o.converting){
   progressNode=el('p',o.progress);progressNode.setAttribute('role','status');
   const cancel=el('button',copySTT.cancel,'btn');cancel.type='button';cancel.onclick=()=>o.conversion?.abort();
   status.append(progressNode,cancel);
  }else if(!o.rec&&!o.busy){
   fastButton=el('button',copySTT.fast,'btn');fastButton.type='button';fastButton.hidden=modes.value!=='mixed';
   fastButton.onclick=()=>{if((o.language||'mixed')==='mixed')processBlob(o.blob,'mixed-fast')};status.append(fastButton);
  }
  if(o.sttNotice)status.append(el('p',o.sttNotice==='cloudQuota'?cloudCopy[5]:o.sttNotice==='cloudFailed'?cloudCopy[4]:copySTT[o.sttNotice]));
  if(o.message)status.append(el('p',T(o.message)+(o.progress?' '+o.progress:'')));if(o.incomplete)status.append(el('p',T('incomplete'),'note'));
  if(o.transcript){
   if(o.transcriptStale&&!o.converting)status.append(el('p',({
    ar:'ده آخر نص من محاولة سابقة، وممكن تعدّله أو تنسخه. مفيش نتيجة جديدة من آخر محاولة، فالإضافة لليوميات متوقفة لحد ما ينجح تحويل جديد.',
    en:'This draft is from an earlier attempt. You can edit or copy it. The latest attempt did not return a new transcript, so adding it to your journal is disabled until a new transcription succeeds.',
    bn:'এই খসড়াটি আগের চেষ্টার। আপনি এটি সম্পাদনা বা কপি করতে পারেন। নতুন লেখা তৈরি না হওয়া পর্যন্ত এটি ডায়েরিতে যোগ করা যাবে না।',
    hi:'यह मसौदा पिछली कोशिश का है। आप इसे संपादित या कॉपी कर सकते हैं। नया पाठ बनने तक इसे डायरी में नहीं जोड़ सकते।'
   })[lang],'note'));
   const edit=el('textarea');const editLabel=el('label',T('update'),'note');edit.id='voice-transcript';editLabel.htmlFor=edit.id;edit.dir='auto';edit.maxLength=5500;edit.setAttribute('aria-label',T('update'));edit.value=o.transcript;edit.oninput=()=>{o.transcript=edit.value;use.disabled=o.converting||o.transcriptStale||edit.value.trim()===o.lastInserted;};
   const use=button('use',()=>{
    if(o.converting||o.transcriptStale||!o.transcript.trim()||o.lastInserted===o.transcript.trim()||key!==dayRecorderKey()||view!=='day')return;
    const next=[$('entry').value.trim(),o.transcript.trim()].filter(Boolean).join('\n');
    if(next.length>5500){note(T('overload'));return}
    $('entry').value=next;const e=ensure();e.text=next;e.sample=null;feedback();if(persist()){o.lastInserted=o.transcript.trim();use.disabled=true;note(T('copied'));}$('entry').focus();
   });use.disabled=o.converting||o.transcriptStale||o.lastInserted===o.transcript.trim();status.append(editLabel,edit,use);
   narrateControl(status,()=>edit.value,false,'audioDraft');
  }
 }

 };o.mounted=()=>box.isConnected;o.paintSTT=()=>{if(box.isConnected)paintProgress()};o.refreshSTT=()=>{if(box.isConnected)refresh()};refresh();parent.append(box);
}
function coach(){
 const box=$('coach');box.replaceChildren();
 const e=active();
 if(!e?.text.trim())return;
 box.append(el('h3',T('coach')));
 const a=el('a','Mr. Robinho AI');a.href='https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/ai/';a.target='_blank';a.rel='noopener noreferrer';
 const ready=el('textarea');ready.hidden=true;ready.dir='auto';ready.rows=5;ready.setAttribute('aria-label',T('coachCopy'));ready.readOnly=true;
 const copy=button('coachCopy',async()=>{
  const msg='Help me talk about my day in natural spoken English. My diary may mix Arabic and English. Keep the original meaning, don’t add details. Give me a simple English version I can say, explain up to two English corrections in '+({ar:'simple Egyptian Arabic',en:'plain English',bn:'Bengali',hi:'Hindi'}[lang])+', give one reusable phrase, and ask me one follow-up question. Here is my draft:\n\n'+e.text;
  ready.value=msg;
  try{await navigator.clipboard.writeText(msg);}catch{ready.hidden=false;ready.focus();ready.select();}
  note(T('coachready'));
 });
 const bar=el('div',undefined,'row');bar.append(copy,a);box.append(bar,ready);
}
function feedback(){
 const surface=$('feedback');surface.replaceChildren();coach();
 const e=active(),f=samples[e?.sample];
 if(!practiceDemo&&e?.ai&&e.ai.source===e.text.trim()&&e.ai.locale===lang){
   const r=normalize(e.ai.result);if(!r)return;
   const a=el('article',undefined,'card');
   a.append(el('h2',T('correction')),textEn('p',r.corrected));narrateControl(a,()=>r.corrected);
   if(r.natural!==r.corrected){const n=el('details');n.append(el('summary',T('natural')),textEn('p',r.natural));a.append(n);}
   if(r.changes.length){const list=el('ul');for(const c of r.changes)list.append(el('li',c.from+' → '+c.to+(c.why?' · '+c.why:'')));a.append(el('h3',T('why')),list);}
   if(r.phrases.length){const g=el('details');g.open=true;g.append(el('summary',T('chunks')));
    r.phrases.forEach((c,i)=>{const n=el('div',undefined,'chunk');n.append(textEn('strong',c.phrase));if(c.meaning)n.append(el('p',c.meaning));if(c.example)n.append(textEn('p',c.example));
    const save=button('pick',()=>{if(e.review)return;e.review={due:dayAfter(e.date),attempt:'',chunk:i,sample:null,done:false,phrase:c.phrase,model:c.example||r.corrected};if(persist())note(T('savedChunk'));feedback()});
    if(e.review){save.disabled=true;if(e.review.chunk===i)save.textContent=T('savedChunk');}n.append(save);g.append(n);});a.append(g);}
   a.append(el('p',T('prompt'),'muted'));surface.append(a);return;
 }
 if(!e||!validFeedback(f)||f.source!==e.text.trim())return;
 const a=el('article',undefined,'card');
 a.append(el('small',T('example')),el('h2',T(f.translation?'translation':'correction')),textEn('p',f.corrected));narrateControl(a,()=>f.corrected);
 const natural=el('details');natural.append(el('summary',T('natural')),textEn('p',f.natural));
 const why=el('ul');for(const x of f.explanations[lang])why.append(el('li',x));
 natural.append(el('h3',T('why')),why);a.append(natural);
 const group=el('details');group.open=true;group.append(el('summary',T('chunks')));
 f.chunks.forEach(({phrase,example},i)=>{
 const c=el('div',undefined,'chunk');c.append(textEn('strong',phrase),textEn('p',example));
 const save=button('pick',()=>{if(e.review&&e.review.chunk!==i)return;e.review??={due:dayAfter(e.date),attempt:'',chunk:i,sample:e.sample,done:false};if(persist())note(T('savedChunk'));feedback()});
 if(e.review){save.disabled=true;if(e.review.chunk===i)save.textContent=T('savedChunk')}
 c.append(save);group.append(c);
 });a.append(group);
 const speak=el('details');speak.append(el('summary',T('follow')),textEn('p',f.followUp));
 const practice=el('textarea');practice.placeholder=T('attempt');practice.setAttribute('aria-label',T('attempt'));practice.dir='auto';practice.maxLength=2000;practice.value=e.follow||'';
 const self=el('p',T('self'),'muted');self.hidden=!e.followDone;
 const done=button('save',()=>{if(practice.value.trim()){e.follow=practice.value;e.followDone=true;if(persist())note(T('saved'));self.hidden=false;}});
 speak.append(practice,done,self);recorder(speak,'follow-'+e.id);a.append(speak);surface.append(a);
}
function review(){
 const host=$('due');host.replaceChildren();const dates=db.entries.filter(e=>e.review&&e.review.due<=now());
 if(!dates.length){
 host.append(el('p',T(db.entries.some(e=>e.review&&e.review.due>now())?'pending':'none'),'muted'));return
 }
 for(const [i,e] of dates.entries()){
 const r=e.review, pair=reviews[r.sample]?.[r.chunk]||(r.sample==null&&r.model?[T('prompt'),r.model]:null);if(!pair)continue;
 const row=el('article',undefined,'inset');
 const transfer=({ar:'اختار شخص أو مكان غير اللي حكيت عنه امبارح. قول أو اكتب جملة للموقف الجديد بالتعبير المحفوظ.',en:'Choose a different person or place from yesterday. Say or write a sentence for that new situation using the saved phrase.',bn:'গতকালের থেকে অন্য একজন বা অন্য একটি জায়গা বেছে নাও। শেখা বাক্যাংশটি দিয়ে নতুন পরিস্থিতির জন্য একটি বাক্য বলো বা লেখো।',hi:'कल से अलग किसी व्यक्ति या जगह को चुनो। सहेजे गए वाक्यांश से नए संदर्भ में एक वाक्य बोलो या लिखो।'})[lang];
 row.append(el('small',e.date),r.sample==null?el('p',r.phrase?transfer:pair[0]):textEn('p',pair[0]));
 if(r.sample==null&&r.phrase){
  const hint=el('details');hint.append(el('summary',({ar:'محتاج تفتكر التعبير؟',en:'Need the phrase as a hint?',bn:'বাক্যাংশটি মনে করিয়ে দেব?',hi:'वाक्यांश का संकेत चाहिए?'})[lang]),textEn('p',r.phrase));row.append(hint);
 }
 const input=el('textarea');input.dir='auto';input.placeholder=T('attempt');input.setAttribute('aria-label',T('attempt'));input.maxLength=2000;input.value=r.attempt;
 const btn=button('check',()=>{if(!input.value.trim())return;r.attempt=input.value;r.done=true;if(persist())note(T('saved'));review()},true);
 btn.disabled=!input.value.trim()||r.done;
 input.readOnly=r.done;
 input.oninput=()=>{r.attempt=input.value;btn.disabled=!input.value.trim();persist()};
 row.append(input,btn);
 if(r.done){const result=el('div');if(r.voiceAttempt)result.append(el('p',T('voiceDone'),'note'));result.append(el('h3',T('model')),textEn('p',pair[1]),el('p',T('self'),'muted'));row.append(result)}
 recorder(row,'review-'+e.id+'-'+i,r.done?null:()=>{r.voiceAttempt=true;r.done=true;if(persist())note(T('saved'));review()});host.append(row)
 }
}
function archive(){
 const s=$('history');s.replaceChildren();
 const docs=Object.entries(oldState().entries||{}).filter(([date,value])=>/^\d{4}-\d{2}-\d{2}$/.test(date)&&typeof value?.text==='string'&&!db.entries.some(e=>e.date===date&&e.text===value.text)).map(([date,value])=>({date,text:value.text}));
 const entries=[...db.entries,...(practiceDemo?[]:docs)].filter(e=>typeof e?.text==='string'&&e.text.trim()).sort((a,b)=>b.date.localeCompare(a.date));
 for(const e of entries){
 const d=el('details',undefined,'inset');
 d.append(el('summary',e.date+(e.conflict?' · '+T('conflict'):'')));const p=el('p',e.text,'original');p.dir='auto';d.append(p);s.append(d)
 }
}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(n=>n.textContent=T(n.dataset.t));
 $('back').href='../?lang='+encodeURIComponent(lang)+'#library';$('originalJournal').href='../?journalLayout=classic&lang='+encodeURIComponent(lang)+'#myday';$('lang').value=lang;$('clock').setAttribute('aria-pressed',String(offset>0));$('demoExit').hidden=!practiceDemo;$('demoState').hidden=!practiceDemo;$('demoState').textContent=T('demoOn');
 $('clock').textContent=offset?{ar:'ارجع لليوم الحقيقي',en:'Back to actual day',bn:'আসল দিনে ফিরুন',hi:'वर्तमान दिन पर वापस जाएँ'}[lang]:T('tomorrow');
 $('today').textContent=new Intl.DateTimeFormat(lang,{dateStyle:'long'}).format(new Date(now()+'T12:00:00'));
 for(const k of ['day','review','archive']){$(k).hidden=view!==k;$('tab-'+k).setAttribute('aria-pressed',String(view===k));}
 if(view==='day'){$('entry').value=active()?.text||'';$('record-day').replaceChildren();recorder($('record-day'),dayRecorderKey());$('narrate-day').replaceChildren();narrateControl($('narrate-day'),()=>$('entry').value,true,'audioRoot');feedback();}
 if(view==='review')review();if(view==='archive')archive();
}
$('entry').addEventListener('input',()=>{request?.abort();stopVoice();const e=ensure();e.text=$('entry').value;e.sample=samples[e.sample]?.source===e.text.trim()?e.sample:null;persist();feedback()});
$('analyse').onclick=async()=>{
 const val=$('entry').value, id=Object.keys(samples).find(k=>samples[k].source===val.trim());
 if(!val.trim()){$('entry').focus();return}
 const e=ensure();e.text=val;
 if(practiceDemo){e.sample=id||null;feedback();note(T(id?'example':'offline'));return;}
 if(request)return;
 e.sample=null;persist();
 const ctrl=new AbortController(), locale=lang;request=ctrl;
 $('analyse').disabled=true;note(T('loadingAI'));
 const timeout=setTimeout(()=>ctrl.abort('timeout'),50000);
 try{
   const result=await correct(val.trim(),locale,ctrl.signal);
   if(!ctrl.signal.aborted&&view==='day'&&active()===e&&e.text===val&&locale===lang&&!practiceDemo){e.ai={locale,source:val.trim(),result};if(persist())note(T('loaded'));feedback();}
 }catch{if((!ctrl.signal.aborted||ctrl.signal.reason==='timeout')&&view==='day'&&active()===e&&e.text===val&&locale===lang&&!practiceDemo)note(T('failedAI'));}
 finally{clearTimeout(timeout);if(request===ctrl){request=null;$('analyse').disabled=false;}}
};
$('seed').onclick=()=>{
 const sample=samples[$('sample').value];if(!sample)return;
 if(!practiceDemo){for(const o of recordings.values())o.conversion?.abort();journalDB=db;db=exampleDB;practiceDemo=true;}offset=0;
 const e=ensure();e.text=sample.source;e.sample=$('sample').value;e.review=null;e.follow='';e.followDone=false;
 select('day');$('entry').focus();
};
$('demoExit').onclick=()=>{if(practiceDemo){for(const o of recordings.values())o.conversion?.abort();exampleDB=db;db=journalDB;practiceDemo=false;}offset=0;select('day');};
$('clock').onclick=()=>{if(!practiceDemo){note(T('demoOnly'));return;}offset=offset?0:1;select(offset?'review':'day')};
$('lang').onchange=()=>{request?.abort();lang=$('lang').value;try{localStorage.setItem(K+'-lang',lang)}catch{}stopVoice();stopRecording();render()};
for(const k of ['day','review','archive'])$('tab-'+k).onclick=()=>select(k);
$('export').onclick=()=>{
 const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(backupState())],{type:'application/json'}));a.download='robinho-myday.json';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
};
$('importButton').onclick=()=>{if(practiceDemo)$('demoExit').click();$('importFile').click()};
$('importFile').onchange=async()=>{
 const f=$('importFile').files[0];$('importFile').value='';if(!f)return;
 try{if(f.size>4000000)throw Error('size');const incoming=JSON.parse(await f.text());const result=merge(practiceDemo?journalDB:db,incoming);if(!persistJournal(result.state))return;journalDB=result.state;if(!practiceDemo){request?.abort();db=journalDB;render();}
 const {added,duplicates,conflicts}=result;
 note({ar:'اتضاف: '+added+' · مكرر: '+duplicates+' · تعارض محفوظ: '+conflicts,en:'Added: '+added+' · Duplicate: '+duplicates+' · Conflict kept: '+conflicts,bn:'যোগ: '+added+' · পুনরাবৃত্তি: '+duplicates+' · ভিন্ন সংস্করণ রাখা: '+conflicts,hi:'जोड़े: '+added+' · दोहराए: '+duplicates+' · अलग संस्करण रखे: '+conflicts}[lang]);
 }catch{note(T('invalid'))}
};
let realDay=dayKey();window.addEventListener('focus',()=>{const day=dayKey();if(day!==realDay){realDay=day;render()}});
migrateHint();if(!location.hash)history.replaceState(null,'','#myday');render();
