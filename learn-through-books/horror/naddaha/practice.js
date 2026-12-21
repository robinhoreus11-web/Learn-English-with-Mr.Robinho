'use strict';
(()=>{
 const models=window.NaddahaModels||window.PAGES.map((p,i)=>p.model||window.StudyPack?.guide?.sections?.find(x=>x.pages?.[0]===i+1)?.text?.en||'Describe one event from this page and support it with a short quote.');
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
 $('compare').onclick=()=>{
  if(!write.value.trim()&&!hasClip){status.textContent='جرّب تحكي الأول، كتابة أو بصوتك.';return}
  out.textContent=models[pageId];out.hidden=false;status.textContent='قارن محاولتك: هل وصّلت الحدث الأساسي؟ مش لازم تقول نفس الجمل.';
 };
 $('question-form').onsubmit=e=>{
  e.preventDefault();const asked=$('question').value.trim().toLowerCase(), exact=asked.replace(/[?!؟.,]/g,'').replace(/^(?:what does |what is |meaning of |ما معنى |معنى )/,'').replace(/ mean$/,'');
  const local=vocabulary.find(v=>v.page===pageId&&v.phrase.toLowerCase()===exact)??glossary.get(exact);
  let answer=local?.meaning??'السؤال ده ملوش إجابة جاهزة هنا. جرّب اسم كلمة من الصفحة أو «إيه اللي حصل؟».';
  if(!local&&/^(?:إيه اللي حصل|ايه اللي حصل|ماذا حدث|what happened|summarize|ملخص الصفحة)[؟?!]*$/.test(asked))answer=models[pageId];
  qa.textContent=answer;qa.dir='auto';qa.hidden=false;
 };
})();
