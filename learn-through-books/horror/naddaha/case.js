'use strict';
(() => {
 const scenes = [
  {page:1,title:'صوتين عند الترعة',question:'Which clue suggests that the call did not come from the real Mariam?',
   choices:['The voice came from the field while Mariam silently held his hand.','Mariam ran into the maize and then shouted.','The evening wind carried Mariam’s words from the village.'],correct:0,
   quote:'Beside him, the real Mariam took his hand. She didn’t say a word.',
   why:'سمع صوت شبهها من الغيط، لكنها كانت جنبه وساكتة. الشبه في الصوت لوحده مش دليل على صاحبه.'},
  {page:3,title:'النور بين الزرع',question:'What did the light do each time Youssef took a step?',
   choices:['It stayed in the same place.','It moved back.','It went out.'],correct:1,
   quote:'He took another step. The light moved back again.',
   why:'النور رجع لورا مرتين لما يوسف قرّب. ده دليل على حركة متكررة، مش إثبات لوحده لنية اللي شايل النور.'},
  {page:5,title:'تحت التراب',question:'What was strange about the blue cloth on the lamp?',
   choices:['It was tied to the handle in a tight knot.','The girl used it to clean the lamp.','It went through the metal and into the ground.'],correct:2,
   quote:'Its blue cloth was not tied to the handle. It passed straight through the metal and into the earth.',
   why:'القماش كان معدّي من المعدن نفسه وللأرض، مش مربوط بالمقبض.'},
  {page:12,title:'وسط اندفاع الميّة',question:'Which action helped Hana trust the instruction to hold on?',
   choices:['She felt Youssef’s hand under her foot.','She heard the voice at the end of the tunnel.','She let go and waited for the water to stop.'],correct:0,
   quote:'Youssef put his open hand under her bare foot. She felt it and held on.',
   why:'هنا سمعت تعليمات عكس بعض. اللي لمسَته وفّر لها دليل أقوى من الصوت اللي كانت سامعاه.'}
 ];
 const byId = id => document.getElementById(id);
 const sceneSelect = byId('scene'), mix = byId('mix'), player = byId('scene-audio');
 const report = byId('report'), transfer = byId('transfer'), replay = byId('replay');
 const record = byId('record'), recordStatus = byId('record-status');
 const key = 'robinho-naddaha-case-v1';
 const initial = {page:1,reveal:false,mix:'cinema',answers:{},drafts:{},transfer:''};
 let state = initial, storage = true;
 try {
  const v = JSON.parse(localStorage.getItem(key) || 'null');
  if (v && typeof v === 'object') {
   const reveal = v.reveal === true, answers = {}, drafts = {};
   scenes.forEach(s => {
    if (Number.isInteger(v.answers?.[s.page]) && v.answers[s.page] >= 0 && v.answers[s.page] < s.choices.length) answers[s.page]=v.answers[s.page];
    if (typeof v.drafts?.[s.page] === 'string') drafts[s.page]=v.drafts[s.page].slice(0,1200);
   });
   state = {reveal, page:scenes.some(s => s.page === v.page && (reveal || s.page <= 3))? v.page : 1, mix:v.mix === 'dry' ? 'dry' : 'cinema',
    answers, drafts, transfer:typeof v.transfer === 'string'? v.transfer.slice(0,500):''};
  }
 } catch { storage = false; }
 const active = () => scenes.find(s => s.page === state.page);
 const n = x => x.toLocaleString('ar-EG');
 function showProgress(){
  const earned = scenes.filter(s => state.answers[s.page] === s.correct).length;
  byId('progress').textContent = 'لقيت '+n(earned)+' من '+n(scenes.length)+' أدلة'+(storage?' · تقدّمك على الجهاز ده':' · الحفظ مش متاح هنا');
 }
 function save(){
  try { localStorage.setItem(key, JSON.stringify(state)); storage=true; }
  catch { storage=false; }
  showProgress();
 }
 function sceneOptions(){
  sceneSelect.replaceChildren();
  scenes.forEach(s => {
   const opt = document.createElement('option'), locked = s.page > 3 && !state.reveal;
   opt.value = String(s.page);
   opt.textContent = n(s.page)+' · '+(locked ? 'مشهد مقفول' : s.title);
   opt.disabled = locked;
   sceneSelect.append(opt);
  });
  sceneSelect.value = String(state.page);
  byId('unlock').hidden = state.reveal;
  byId('lock-note').textContent = state.reveal?'المشاهد المتقدمة فيها تفاصيل من القصة.':'المشاهد المتأخرة مقفولة لحد ما تختار تظهرها، عشان ما نحرقش القصة.';
 }
 let request=0;
 function loadAudio(keepTime=false){
  const position=keepTime && Number.isFinite(player.currentTime) ? player.currentTime : 0;
  const resume=keepTime && !player.paused;
  const id=++request, cue = byId('sound-notice');
  player.pause();
  const currentCast=new URLSearchParams(location.search).get('cast')!=='old';
  const stage=currentCast&&[7,8,10,12].includes(state.page);
  player.src='audio/'+(stage?'fantine-':'')+state.mix+'-'+String(state.page).padStart(2,'0')+'.mp3'+(state.mix==='cinema'&&state.page===3?'?v=steps2':stage?'?v=fantine-1':'');
  // Restore the same timeline position after the replacement file has loaded.
  if (position>0) player.addEventListener('loadedmetadata', () => {
   if (id!==request) return;
   try { player.currentTime=Math.min(position, Number.isFinite(player.duration)? Math.max(0,player.duration-.05) : position); }
   catch { cue.textContent='الملف اتغيّر، لكن موضع الاستماع ما اتحفظش هنا.'; }
  }, {once:true});
  cue.textContent=state.mix==='dry'?'صوت الحكاية فقط، من غير مؤثرات.':'صوت الحكاية والموسيقى والمؤثرات.';
  if (resume) player.play().catch(() => {if(id===request)cue.textContent='اضغط تشغيل عشان تكمّل من نفس الموضع.';});
 }
 player.addEventListener('error',() => {if(player.getAttribute('src'))byId('sound-notice').textContent='صوت المشهد ما اتحمّلش. جرّب تبدّل نسخة الصوت أو حدّث الصفحة.';});
 function showQuestion(){
  const s=active(), answer=state.answers[s.page], row=byId('choices'), proof=byId('proof');
  byId('question').textContent=s.question;
  row.replaceChildren();
  s.choices.forEach((copy,i) => {
   const button=document.createElement('button');
   button.type='button'; button.lang='en'; button.dir='ltr'; button.textContent=copy;
   button.setAttribute('aria-pressed', String(answer===i));
   button.addEventListener('click',()=>{
    state.answers[s.page]=i;save();
    [...row.children].forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
    updateProof(s, i);
   });
   row.append(button);
  });
  proof.open=false;
  updateProof(s,answer);
 }
 function updateProof(s, answer){
  const tried=answer!==undefined;
  byId('proof').hidden=!tried;
  byId('quote').textContent=tried?s.quote:'';
  byId('why').textContent=tried?s.why:'';
  byId('feedback').textContent=tried?(answer===s.correct?'صح، لقيت الدليل.':'مش أقوى إجابة. جرّب تاني أو افتح الدليل.'):'';
 }
 function render(){
  sceneOptions(); mix.value=state.mix; loadAudio(); showQuestion();
  report.value=state.drafts[state.page] || ''; showDraft(); showProgress();
 }
 byId('unlock').addEventListener('click',()=>{
  state.reveal=true;save();sceneOptions();sceneSelect.focus();
 });
 sceneSelect.addEventListener('change',()=>{
  const next=Number(sceneSelect.value);
  if(!scenes.some(s=>s.page===next && (state.reveal || next<=3)))return;
  cleanRecording();state.page=next;save();render();
 });
 mix.addEventListener('change',()=>{state.mix=mix.value==='dry'?'dry':'cinema';save();loadAudio(true);});
 function showDraft(){byId('draft-note').textContent=report.value.trim()?(storage?'مسودة المشهد محفوظة على الجهاز ده.':'المسودة مش بتتحفظ هنا.') : '';}
 report.addEventListener('input',()=>{state.drafts[state.page]=report.value;save();showDraft();});
 transfer.value=state.transfer;
 transfer.addEventListener('input',()=>{state.transfer=transfer.value;save();});
 byId('transfer-reveal').addEventListener('click',()=>{
  if(!transfer.value.trim()){byId('transfer-feedback').textContent='اكتب ردّك الأول، وبعدين قارنه بالمثال.';transfer.focus();return;}
  byId('transfer-example').hidden=false;
  byId('transfer-feedback').textContent='الهدف: قول إنك مش متأكد، واقترح خطوة بسيطة تتأكد بيها. مش لازم تقول نفس الكلمات.';
 });

 // Microphone recording stays in memory; no upload or durable audio storage.
 let epoch=0, media=null, stream=null, timer=0, blobUrl=null, busy=false;
 const stopTracks = tracks => {if(tracks)tracks.getTracks().forEach(t=>t.stop());};
 const revokeReplay = () => {
  replay.pause();replay.removeAttribute('src');replay.hidden=true;
  if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=null;
 };
 function resetButton(){record.disabled=false;record.textContent='سجّل تقريرك';busy=false;}
 function cleanRecording(){
  epoch++; clearTimeout(timer);
  if(media?.state==='recording')try{media.stop();}catch{}
  stopTracks(stream);media=null;stream=null;
  revokeReplay();resetButton();
  recordStatus.textContent='التسجيل على الصفحة دي فقط، مش بيتبعت ولا بيتحفظ بعد ما تقفلها. الحد الأقصى دقيقة.';
 }
 async function begin(){
  if(media?.state==='recording'){
   try{media.stop();}catch{cleanRecording();recordStatus.textContent='التسجيل وقف. تقدر تكمل كتابة.';}
   return;
  }
  if (busy) return;
  if(!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder!=='function'){
   recordStatus.textContent='الميكروفون مش متاح في المتصفح ده. تقدر تكمل كتابة.';return;
  }
  player.pause();revokeReplay();busy=true;record.disabled=true;
  recordStatus.textContent='مستني إذن المايك…';
  const id=++epoch;
  try{
   const got=await navigator.mediaDevices.getUserMedia({audio:true});
   if(epoch!==id){stopTracks(got);return;}
   stream=got;
   const m=new MediaRecorder(got),parts=[];
   media=m;
   m.addEventListener('dataavailable', e=>{if(e.data.size)parts.push(e.data);});
   m.addEventListener('stop',()=>{
    stopTracks(got);
    if(epoch!==id)return;
    clearTimeout(timer);media=null;stream=null;resetButton();
    if(!parts.length){recordStatus.textContent='مفيش صوت اتحفِظ. جرّب تاني أو اكتب.';return;}
    blobUrl=URL.createObjectURL(new Blob(parts,{type:m.mimeType||parts[0].type}));
    replay.src=blobUrl;replay.hidden=false;
    recordStatus.textContent='التسجيل جاهز تسمعه هنا، ولسه ما اتبعتش في أي مكان.';
   });
   m.addEventListener('error',()=>{if(epoch===id){cleanRecording();recordStatus.textContent='حصلت مشكلة في التسجيل. تقدر تكمل كتابة.';}});
   m.start();record.disabled=false;record.textContent='وقّف التسجيل';recordStatus.textContent='بيسجّل دلوقتي…';
   timer=setTimeout(()=>{if(epoch===id&&m.state==='recording')m.stop();},60000);
  }catch{
   if(epoch===id){stopTracks(stream);stream=null;media=null;resetButton();recordStatus.textContent='المايك ما اشتغلش. كمّل كتابة من نفس المكان.';}
  }
 }
 record.addEventListener('click',begin);
 replay.addEventListener('play',()=>player.pause());
 player.addEventListener('play',()=>{replay.pause();if(media?.state==='recording')media.stop();});
 window.addEventListener('pagehide',()=>{player.pause();cleanRecording();});
 render();
})();
