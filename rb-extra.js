(()=>{
'use strict';
const all=()=>Array.isArray(window.RB_EXTRA_COURSES)?window.RB_EXTRA_COURSES:[];
const ui={
 ar:['كورسات إضافية','مهارات عملية من B1 إلى C2','المكتبة الحرة','افتح الكورس','الدروس','المشروع النهائي','بعد الدرس تقدر','اسمع النص','التعبيرات','اختبر فهمك','اختار إجابة','الإجابة النموذجية','معيار التقييم','علّم الدرس كمكتمل','الدرس مكتمل','الدرس التالي','ارجع للكورس','اتحلّ','جرّب تاني','احفظ مسودتك','المسودة اتحفظت على الجهاز','اكتب إجابتك هنا أو اتدرّب بصوتك بعيدًا عن الميكروفون','عدد الدروس المكتملة','مجانًا · بدون حساب','الاستماع غير متاح حاليًا','تدريب عملي','الإجابة الصحيحة','المهارات','المصادر والتراخيص','التسجيل بصوت مولّد من المنصة','المشروع مكتمل','علّم المشروع كمكتمل','لم تُحفظ المسودة؛ راجع مساحة المتصفح'],
 en:['Extra courses','Practical skills from B1 to C2','Free library','Open course','Lessons','Final project','After this lesson you can','Listen to the text','Useful expressions','Check your understanding','Choose an answer','Model answer','Assessment criteria','Mark lesson complete','Lesson complete','Next lesson','Back to the course','Correct','Try again','Save draft','Draft saved on this device','Write your answer here or practise aloud','Completed lessons','Free · No account','Audio is currently unavailable','Practical task','Correct answer','Skills','Sources and licences','Generated narration from the platform','Project complete','Mark project complete','Draft not saved; check your browser storage'],
 bn:['অতিরিক্ত কোর্স','B1 থেকে C2: ব্যবহারিক দক্ষতা','বিনামূল্যের গ্রন্থাগার','কোর্স খুলুন','পাঠ','চূড়ান্ত প্রকল্প','এই পাঠের পরে পারবেন','পাঠটি শুনুন','দরকারি অভিব্যক্তি','বোঝাপড়া যাচাই করুন','উত্তর বেছে নিন','নমুনা উত্তর','মূল্যায়নের মানদণ্ড','পাঠ সম্পূর্ণ করুন','পাঠ সম্পূর্ণ','পরের পাঠ','কোর্সে ফিরুন','সঠিক','আবার চেষ্টা করুন','খসড়া সংরক্ষণ করুন','এই ডিভাইসে খসড়া সংরক্ষিত','এখানে উত্তর লিখুন অথবা মুখে অনুশীলন করুন','সম্পূর্ণ পাঠ','বিনামূল্যে · অ্যাকাউন্ট ছাড়া','অডিও এখন অনুপলব্ধ','ব্যবহারিক কাজ','সঠিক উত্তর','দক্ষতা','উৎস ও লাইসেন্স','প্ল্যাটফর্মের তৈরি কণ্ঠ','প্রকল্প সম্পূর্ণ','প্রকল্প সম্পূর্ণ করুন','খসড়া সংরক্ষণ হয়নি'],
 hi:['अतिरिक्त कोर्स','B1 से C2: व्यावहारिक कौशल','मुफ़्त लाइब्रेरी','कोर्स खोलें','पाठ','अंतिम प्रोजेक्ट','इस पाठ के बाद आप कर सकेंगे','पाठ सुनें','उपयोगी अभिव्यक्तियाँ','अपनी समझ जाँचें','जवाब चुनें','नमूना जवाब','मूल्यांकन मानदंड','पाठ पूरा करें','पाठ पूरा हुआ','अगला पाठ','कोर्स पर लौटें','सही','फिर कोशिश करें','ड्राफ्ट सहेजें','ड्राफ्ट इस डिवाइस पर सहेजा गया','जवाब यहाँ लिखें या बोलने का अभ्यास करें','पूरे हुए पाठ','मुफ़्त · बिना खाते के','ऑडियो अभी उपलब्ध नहीं है','व्यावहारिक कार्य','सही जवाब','कौशल','स्रोत और लाइसेंस','प्लैटफ़ॉर्म की बनाई आवाज़','प्रोजेक्ट पूरा','प्रोजेक्ट पूरा करें','ड्राफ्ट नहीं सहेजा गया']
};
const w=()=>ui[LANG]||ui.en;
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const title=o=>LANG==='ar'&&o.titleAr?o.titleAr:o.title;
const goal=o=>LANG==='ar'&&o.goalAr?o.goalAr:o.goal;
const cover=c=>'rb-extra-course-'+c.level.toLowerCase()+'.webp';
const key='rb_extra_courses_progress_v1';
const memory={};
const storage=()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(_){return {};}};
function put(id,patch){const state=storage();const current={...state[id],...memory[id],...patch};try{state[id]=current;localStorage.setItem(key,JSON.stringify(state));memory[id]=current;return true;}catch(_){return false;}}
const status=id=>({...storage()[id],...memory[id]});
const main=html=>set('<div class="xc">'+html+'</div>');
const home=()=>'<a class="xc-back" href="#library">‹ '+w()[2]+'</a>';
const route=(c,lesson='')=>'#extra/'+encodeURIComponent(c.id)+(lesson?'/'+encodeURIComponent(lesson):'');
const ck=(c,l)=>c.id+'/'+l;
const paragraph=v=>String(v||'').split(/\n+/).filter(Boolean).map(p=>'<p>'+e(p)+'</p>').join('');
const enText=(v,cls='')=>'<div class="xc-en '+cls+'" dir="ltr" lang="en">'+paragraph(v)+'</div>';
const list=(arr,format=e)=>Array.isArray(arr)&&arr.length?'<ul>'+arr.map(x=>'<li>'+format(x)+'</li>').join('')+'</ul>':'';
const coverImg=(c,lazy=true)=>'<img width="760" height="475" '+(lazy?'loading="lazy" ':'')+'decoding="async" src="'+e(cover(c))+'" alt="">';
function courseCards(){
 const x=w();main(home()+'<header class="xc-intro"><p class="xc-note">'+x[23]+'</p><h1>'+x[0]+'</h1><p>'+x[1]+'</p></header><div class="xc-grid">'+all().map(c=>{
 const n=c.lessons.filter(l=>status(ck(c,l.id)).done).length;
 return '<a class="xc-card" href="'+route(c)+'">'+coverImg(c)+'<div><span class="xc-level">'+e(c.level)+'</span><h2>'+e(title(c))+'</h2><p>'+e(goal(c))+'</p><small>'+n+'/'+c.lessons.length+' · '+x[22]+'</small></div></a>';
 }).join('')+'</div><p class="xc-credit"><a href="rb-extra-sources.txt">'+x[28]+'</a> · <a href="rb-extra-review.html">'+({ar:'الأغلفة قبل وبعد',en:'Before and after',bn:'আগে ও পরে',hi:'पहले और बाद में'}[LANG]||'Before and after')+'</a></p>');
}
function coursePage(c){
 const x=w();main('<a class="xc-back" href="#extra">‹ '+x[0]+'</a><header class="xc-hero"><div><span class="xc-level">'+e(c.level)+'</span><h1>'+e(title(c))+'</h1><p>'+e(goal(c))+'</p></div>'+coverImg(c,false)+'</header><section class="card xc-stack"><h2>'+x[4]+'</h2><ol class="xc-lessons">'+c.lessons.map(l=>'<li><a href="'+route(c,l.id)+'"><b>'+e(title(l))+'</b><small>'+e(goal(l))+'</small>'+(status(ck(c,l.id)).done?'<span class="xc-done">✓ '+x[14]+'</span>':'')+'</a></li>').join('')+'</ol>'+(c.project?'<a class="btn pri" href="'+route(c,'project')+'">'+x[5]+(status(ck(c,'project')).done?' ✓':'')+'</a>':'')+'</section>');
}
function lessonPage(c,l,isProject){
 const x=w(),id=ck(c,isProject?'project':l.id),saved=status(id),next=c.lessons[c.lessons.findIndex(a=>a.id===l.id)+1],media=window.RB_EXTRA_MEDIA?.[id];
 const heading=isProject?x[5]:title(l);
 const qtext=q=>LANG==='ar'?q.whyAr||q.why:q.why;
 const quiz=(l.questions||[]).map((q,i)=>'<fieldset class="xc-question"><legend lang="en" dir="ltr">'+(i+1)+'. '+e(q.question)+'</legend>'+
 q.options.map((o,j)=>'<label class="xc-option" lang="en" dir="ltr"><input type="radio" name="xc-q-'+i+'" value="'+j+'"> <span>'+e(o)+'</span></label>').join('')+
 '<button type="button" class="btn ghost" data-xc-check="'+i+'">'+x[10]+'</button><p role="status" class="xc-q-result" data-xc-result="'+i+'"></p></fieldset>').join('');
 main('<a class="xc-back" href="'+route(c)+'">‹ '+x[16]+'</a><header class="xc-intro"><span class="xc-level">'+e(c.level)+'</span><h1>'+e(heading)+'</h1>'+(!isProject?'<p><b>'+x[6]+':</b> '+e(goal(l))+'</p>':'')+'</header>'+
 (!isProject?'<section class="card xc-stack">'+(media?'<div><h2>'+x[7]+'</h2><button type="button" class="btn ghost" id="xc-start-audio">'+x[7]+'</button><audio id="xc-audio" controls preload="none" src="'+e(media)+'" aria-label="'+x[7]+'"></audio><small class="mut">'+x[29]+'</small><p id="xc-audio-status" role="status"></p></div>':'<p class="mut">'+x[24]+'</p>')+enText(l.text)+(LANG==='ar'&&l.noteAr?'<p class="xc-tip">'+e(l.noteAr)+'</p>':'')+'</section>':'')+
 (l.expressions?.length?'<section class="card xc-stack"><h2>'+x[8]+'</h2><dl class="xc-terms">'+l.expressions.map(a=>'<div><dt dir="ltr" lang="en">'+e(a.term)+'</dt>'+(LANG==='ar'?'<dd>'+e(a.meaning)+'</dd>':'')+'<dd dir="ltr" lang="en">'+e(a.example)+'</dd></div>').join('')+'</dl></section>':'')+
 (quiz?'<section class="card xc-stack"><h2>'+x[9]+'</h2>'+quiz+'</section>':'')+
 '<section class="card xc-stack"><h2>'+x[25]+'</h2>'+enText(l.task)+(LANG==='ar'&&l.taskAr?'<p>'+e(l.taskAr)+'</p>':'')+'<textarea id="xc-draft" class="inp" rows="5" dir="auto" aria-label="'+x[21]+'" placeholder="'+x[21]+'">'+e(saved.draft||'')+'</textarea><div><button id="xc-save" type="button" class="btn ghost">'+x[19]+'</button><p id="xc-status" role="status" class="mut"></p></div><details><summary>'+x[11]+'</summary>'+enText(l.model)+'</details><details><summary>'+x[12]+'</summary><div class="xc-en" dir="ltr" lang="en">'+list(l.rubric)+'</div></details><div class="xc-controls"><button id="xc-complete" class="btn pri" type="button" '+(saved.done?'disabled':'')+'>'+(isProject?saved.done?x[30]:x[31]:saved.done?x[14]:x[13])+'</button>'+(!isProject?'<a class="btn ghost" href="'+route(c,next?.id||'project')+'">'+(next?x[15]:x[5])+'</a>':'')+'</div></section>');
 const s=document.querySelector('.xc');
 const msg=s.querySelector('#xc-status');
 const audio=s.querySelector('#xc-audio');
 if(audio){
   const result=s.querySelector('#xc-audio-status');
   audio.onerror=()=>{result.textContent=x[24];};
   const button=s.querySelector('#xc-start-audio');
   const pause={ar:'أوقف الاستماع',en:'Pause listening',bn:'শোনা থামান',hi:'सुनना रोकें'}[LANG]||'Pause listening';
   audio.onplaying=()=>{result.textContent='';button.textContent=pause;};
   audio.onpause=audio.onended=()=>{button.textContent=x[7];};
   button.onclick=()=>{if(!audio.paused){audio.pause();return;}audio.play().catch(()=>{result.textContent=x[24];});};
 }
 s.querySelectorAll('[data-xc-check]').forEach(btn=>btn.onclick=()=>{
   const i=Number(btn.dataset.xcCheck),q=l.questions[i],result=s.querySelector('[data-xc-result="'+i+'"]'),chosen=s.querySelector('input[name="xc-q-'+i+'"]:checked');
   if(!chosen){result.textContent=x[10];return;}
   if(Number(chosen.value)===q.answer){result.textContent=x[17]+'. '+(qtext(q)||'');}
   else {result.textContent=x[18]+'. '+x[26]+': '+q.options[q.answer]+'. '+(qtext(q)||'');}
 });
 const draft=()=>s.querySelector('#xc-draft').value.slice(0,16000);
 s.querySelector('#xc-save').onclick=()=>{msg.textContent=put(id,{draft:draft()})?x[20]:x[32];};
 const complete=s.querySelector('#xc-complete');
 complete.onclick=()=>{if(!put(id,{done:true,draft:draft()})){msg.textContent=x[32];return;}complete.disabled=true;complete.textContent=isProject?x[30]:x[14];msg.textContent=complete.textContent;};
}
V.extra=(course,lesson)=>{
 const c=all().find(x=>x.id===course);
 if(!c){courseCards();return;}
 if(lesson==='project'&&c.project){lessonPage(c,c.project,true);return;}
 const l=c.lessons.find(o=>o.id===lesson);
 if(l){lessonPage(c,l,false);return;}
 coursePage(c);
};
if(location.hash.startsWith('#extra'))window.setTimeout(()=>{if(location.hash.startsWith('#extra')&&S.ready&&!document.querySelector('.xc'))render();},0);
})();
