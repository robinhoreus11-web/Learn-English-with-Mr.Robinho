'use strict';
(()=>{
 const models=[
  "Salma saw two pale eyes inside the old well. Her aunt told her to keep the blue door shut, but someone knocked from the other side.",
  "Youssef heard a man who sounded like his father. Salma almost opened the door, but she remembered that there was no road behind it.",
  "Mariam warned them about a jinn that could borrow a voice. They saw a wet footprint near the door, although no one had come through.",
  "Salma heard a strange cry and tried to call for help. In the window she saw the reflection of someone who shouldn't have been there.",
  "Mariam gave Salma a broken iron ring from the well. When Salma cut her thumb, their father's voice spoke from the hall.",
  "A fallen beam blocked the gate. When Salma turned for help, Youssef had already gone back to the blue door.",
  "Youssef opened the door to see, but did not invite anyone in. A hand reached through the gap and stopped before it touched the hall floor.",
  "Salma saw a familiar face between the thing's knees. It copied Youssef’s voice, even though he stood next to her in silence.",
  "Someone in the yard sounded like Uncle Nabil and lifted the beam. The voice behind them tried to stop them leaving without Youssef.",
  "Youssef stepped down because he thought his father was cold. Salma held out a scarf, but something on the stairs pulled on it.",
  "Salma recited Ayat al-Kursi and became calm enough to see what to do. She asked Youssef to take her hand instead of the scarf.",
  "Salma pulled Youssef to safety and something fell into the well. She fitted the iron ring into the door and locked it.",
  "Nabil came into the house and wrapped Youssef in his coat. The end of the scarf was still wet and smelled of the earth.",
  "The next morning, the door was shut and the ring was still there. Youssef said their father never called him by his full name.",
  "The family drove away at dawn. Salma heard two knocks, but this time she lowered her hand without answering."
 ];
 const write=$('retell'),rec=$('record'),status=$('coach-status'),replay=$('replay'),out=$('retell-model'),qa=$('question-answer');
 const drafts=new Map();let pageId=0, session=0,stream=null,recorder=null,url=null,hasClip=false,busy=false;
 function stop(){session++;if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(t=>t.stop());stream=null;recorder=null;busy=false;rec.disabled=false;rec.textContent='سجّل'}
 function reset(index){stop();pageId=index;write.value=drafts.get(pageId)||'';out.hidden=true;qa.hidden=true;$('question').value='';status.textContent='';replay.pause();replay.hidden=true;replay.removeAttribute('src');if(url)URL.revokeObjectURL(url);url=null;hasClip=false;}
 window.addEventListener('foliochange',e=>reset(e.detail));
 window.addEventListener('foliocover',()=>reset(pageId));
 window.addEventListener('pagehide',()=>reset(pageId));
 write.oninput=()=>drafts.set(pageId,write.value);
 rec.onclick=async()=>{
  if(recorder?.state==='recording'){recorder.stop();return}
  if(busy)return;
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status.textContent='التسجيل مش متاح في المتصفح ده. تقدر تكمل كتابة.';return}
  pauseScene();replay.pause();busy=true;status.textContent='مستني إذن المايك…';const token=++session;
  try{
   const acquired=await navigator.mediaDevices.getUserMedia({audio:true});
   if(token!==session){acquired.getTracks().forEach(t=>t.stop());return}
   stream=acquired;const r=new MediaRecorder(stream),chunks=[];recorder=r;
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   r.onstop=()=>{
    acquired.getTracks().forEach(t=>t.stop());if(token!==session)return;
    recorder=null;stream=null;busy=false;rec.textContent='سجّل تاني';
    if(!chunks.length){status.textContent='مفيش صوت اتحفظ. جرّب تاني أو اكتب.';return}
    if(url)URL.revokeObjectURL(url);
    url=URL.createObjectURL(new Blob(chunks,{type:r.mimeType||chunks[0].type}));replay.src=url;replay.hidden=false;hasClip=true;status.textContent='التسجيل جاهز تسمعه هنا.';
   };
   r.onerror=()=>{if(token!==session)return;stop();status.textContent='التسجيل اتوقف. تقدر تكمل كتابة.'};
   r.start();rec.textContent='وقّف التسجيل';status.textContent='بيسجّل دلوقتي…';
   setTimeout(()=>{if(token===session&&r.state==='recording')r.stop()},60000);
  }catch{if(token===session){stop();status.textContent='المايك ما فتحش. تقدر تكمل كتابة من نفس المكان.'}}
 };
 replay.onplay=()=>pauseScene();$('narration').addEventListener('play',()=>{replay.pause();if(recorder?.state==='recording')recorder.stop()});
 $('quran').addEventListener('play',()=>{replay.pause();if(recorder?.state==='recording')recorder.stop()});
 $('compare').onclick=()=>{
  if(!write.value.trim()&&!hasClip){status.textContent='جرّب تحكي الأول، كتابة أو بصوتك.';return}
  out.textContent=models[pageId];out.hidden=false;status.textContent='قارن محاولتك: هل وصّلت الحدث الأساسي؟ مش لازم تقول نفس الجمل.';
 };
 $('question-form').onsubmit=e=>{
  e.preventDefault();const asked=$('question').value.trim().toLowerCase(), exact=asked.replace(/[?!؟.,]/g,'').replace(/^(?:what does |what is |meaning of |ما معنى |معنى )/,'').replace(/ mean$/,'');
  const local=vocabulary.find(v=>v.page===pageId&&v.phrase.toLowerCase()===exact)??glossary.get(exact);
  let answer=local?.meaning??'السؤال ده ملوش إجابة جاهزة في المعاينة. جرّب اسم كلمة من الصفحة أو «إيه اللي حصل؟».';
  if(!local&&/^(?:إيه اللي حصل|ايه اللي حصل|ماذا حدث|what happened|summarize|ملخص الصفحة)[؟?!]*$/.test(asked))answer=models[pageId];
  qa.textContent=answer;qa.dir='auto';qa.hidden=false;
 };
})();
