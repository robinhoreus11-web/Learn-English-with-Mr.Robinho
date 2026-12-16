'use strict';
const q=s=>document.querySelector(s);
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const en=s=>'<p class="en small" lang="en" dir="ltr">'+e(s)+'</p>';
const stageLabels=[
 ['القصة الأساسية','القصة','Main Story'],
 ['شرح التعبيرات','العبارات','Vocabulary Lesson'],
 ['القصة والأسئلة','الأسئلة','Mini-Story'],
 ['وجهات النظر','الزوايا','Point of View']
];
const vLabels={story:'الماضي · Past',present:'الحاضر · Present',perfect:'المضارع التام · Present Perfect',future:'المستقبل · Future',first:'أنا · First person'};
const resp=await fetch(new URL('data.json?v=2',import.meta.url));
if(!resp.ok){q('#audio-status').textContent='مش قادر أفتح ملفات القصص. جرّب تحديث الصفحة.';q('#lesson').hidden=false;throw new Error('lesson data missing');}
const all=await resp.json(), audio=q('#audio'), status=q('#audio-status'), phase=q('#phase'), btn=q('#start-audio');
let story=all[0], stage=0, variant='story', pause=story.level==='A2'?'roomy':'rapid', track=null, cues=[], token=0, fullMode=false;
const saved=new Map();
function memo(){const time=audio.currentTime;if(track&&Number.isFinite(time))saved.set(story.id+'/'+track,time);}
function loadTrack(key){
 if(key===track)return;
 memo();audio.pause();phase.textContent='';status.textContent='';btn.textContent='▶ شغّل';
 track=key;cues=[];const wanted=++token;const dir=story.id+'--';
 audio.src=dir+key+'.mp3';audio.currentTime=0;
 const savedTime=saved.get(story.id+'/'+key)||0;
 if(savedTime>0)audio.addEventListener('loadedmetadata',()=>{if(wanted===token&&Number.isFinite(audio.duration)&&savedTime<audio.duration-0.7)audio.currentTime=savedTime;},{once:true});
 if(['rapid','roomy'].includes(key)){fetch(dir+'timing.json').then(r=>r.json()).then(m=>{if(wanted===token){cues=m[key]||[];updateCue();}}).catch(()=>{});}
}
function updateCue(){
 if(audio.paused||!cues.length){phase.textContent='';return;}
 const time=audio.currentTime;
 const hit=cues.find(m=>time>=m.start&&time<m.end);
 phase.textContent=!hit?'الراوي بيحكي':time>=hit.answer?'الراوي بيجاوب':time>=hit.pause_start?'لحظة قبل إجابة الراوي':'اسمع السؤال';
}
function showStage(idx,focus=false) {
 fullMode=false;stage=idx;const label=stageLabels[idx];
 q('#stages').innerHTML=stageLabels.map(([s,m],i)=>'<button type="button" data-stage="'+i+'" '+(i===idx?'aria-current="step"':'')+'><span class="long">'+(i+1)+'. '+s+'</span><span class="short">'+(i+1)+'. '+m+'</span></button>').join('');
 let hint,key, trackName, html, support='عرض النص عند الحاجة';
 if(idx===0){hint='اسمع الحكاية كاملة الأول. لو فهمت الأحداث، عيدها وحاول تفتكر آخرها قبل الراوي.';key='story';trackName='القصة كاملة بالماضي';html=story.beats.map(([s,a])=>'<blockquote>'+en(s)+'<p>'+e(a)+'</p></blockquote>').join('');}
 if(idx===1){hint='اسمع معنى كل عبارة بإنجليزي بسيط، في سياقها ومع أمثلة. العربي موجود داخل النص لو احتجته.';key='vocab';trackName='الراوي يشرح العبارات بالإنجليزي';html=story.vocab.map(([w,def,ar,x,y])=>'<blockquote><strong lang="en" dir="ltr">'+e(w)+'</strong>'+en(def)+'<p>'+e(ar)+'</p>'+en(x)+en(y)+'</blockquote>').join('');support='العبارات والمعاني والأمثلة';}
 if(idx===2){
  hint='الراوي يحكي جملة، ويسألك عنها بأكتر من طريقة، ويسيب وقفة، وبعدها يقول الإجابة بنفسه. جاوب في سرّك لو حبيت، أو اسمع بس.';key=pause;trackName='قصة وأسئلة وإجابات في تسجيل واحد';support='نص الأسئلة والأجوبة عند الحاجة';
  html=story.beats.map(([s,a,p])=>'<blockquote>'+en(s)+'<p>'+e(a)+'</p>'+p.map(([x,y])=>en(x)+'<div class="source-answer">'+en(y)+'</div>').join('')+'</blockquote>').join('');
 }
 if(idx===3){
  hint='الأحداث هي نفسها؛ اللي بيتغيّر هو وقت الحكاية أو مين بيحكي. اسمع، وبعدين جرّب تحكيها بنفسك.';key=variant;trackName=vLabels[variant];
  html=variant==='story'?story.beats.map(([s,a])=>'<blockquote>'+en(s)+'<p>'+e(a)+'</p></blockquote>').join(''):en(story[variant][0])+'<p>'+e(story[variant][1])+'</p>';
 }
 const buttons=idx===2?'<div class="variants" aria-label="مهلة الإجابة">'+[['rapid','وقفة سريعة · ٢٫٤ ثانية'],['roomy','وقفة أطول · ٤٫٢ ثانية']].map(([k,n])=>'<button type="button" aria-pressed="'+String(pause===k)+'" data-pause="'+k+'">'+n+'</button>').join('')+'</div>':idx===3?'<div class="variants" aria-label="طريقة حكي القصة">'+Object.entries(vLabels).map(([k,n])=>'<button type="button" aria-pressed="'+String(variant===k)+'" data-variant="'+k+'">'+n+'</button>').join('')+'</div>':'';
 q('#stage-copy').innerHTML='<p class="label" lang="en" dir="ltr">'+label[2]+'</p><h2 id="stage-title" tabindex="-1">'+label[0]+'</h2><p>'+hint+'</p>'+buttons;
 q('#track-title').textContent=trackName;q('#support-title').textContent=support;q('#support-body').innerHTML=html;q('#support').open=false;
 q('#stage-next').innerHTML=idx<3?'<button type="button" data-stage="'+(idx+1)+'">التالي: '+stageLabels[idx+1][0]+' ←</button>':'<button type="button" data-stage="0">ارجع لأول القصة</button><button type="button" data-action="catalog">اختار قصة تانية ←</button>';
 loadTrack(key);
 if(focus)q('#stage-title').focus();
}
const ordinal=l=>String(all.indexOf(l)+1).padStart(2,'0');
function renderCatalog(){
 audio.pause();q('#lesson').hidden=true;q('#catalog').hidden=false;
 const shelves=[['A2','ابدأ هنا · قصص أسهل',all.filter(l=>l.level==='A2')],['B1 / B2','كمّل بالقصص اللي بعدها',all.filter(l=>l.level!=='A2')]];
 const tile=l=>'<button class="tile" data-story="'+e(l.id)+'"><span class="meta" dir="ltr" lang="en">'+e(l.level)+' • '+ordinal(l)+'</span><b>'+e(l.ar)+'</b><span class="tile-en" lang="en" dir="ltr">'+e(l.title)+'</span><small>'+e(l.goal)+'</small></button>';
 q('#catalog').innerHTML='<div class="catalog-head"><h2 id="catalog-title" tabindex="-1">القصص الصوتية</h2><button data-story="'+e(story.id)+'">ارجع لقصتك</button></div><p class="sub">١٣ قصة. ابدأ بالقصص الأسهل، أو اختار مستواك. الراوي يحكي ويشرح ويسأل ويجاوب بنفسه.</p>'+shelves.map(([level,name,list],i)=>'<section class="catalog-level" aria-labelledby="level-'+i+'"><h3 id="level-'+i+'"><span dir="ltr" lang="en">'+level+'</span> '+name+'</h3><div class="grid">'+list.map(tile).join('')+'</div></section>').join('');
}
function route(focus=false){
 const h=location.hash.slice(1);
 if(h==='stories'||h==='lessons'){renderCatalog();if(focus)q('#catalog-title').focus();return;}
 const selected=h==='read'?story:all.find(s=>h==='story/'+s.id)||all[0];
 if(selected!==story){memo();audio.pause();track=null;story=selected;stage=0;variant='story';pause=story.level==='A2'?'roomy':'rapid';}
 q('#catalog').hidden=true;q('#lesson').hidden=false;
 q('#lessonbar').innerHTML='<div><p class="label" lang="en" dir="ltr">'+story.level+' · '+ordinal(story)+' / '+String(all.length).padStart(2,'0')+'</p><h2>'+e(story.ar)+'</h2>'+en(story.title)+'</div><button type="button" data-action="catalog">كل القصص · '+all.length+'</button>';
 q('#week-body').innerHTML='<ol><li><b>١ و٢:</b> اسمع القصة والعبارات وعدّل فهمك من النص لو احتجت.</li><li><b>٣ و٤:</b> اسمع الأسئلة وإجابات الراوي. لو حبيت جاوب في سرّك قبل ما تسمع إجابته.</li><li><b>٥ و٦:</b> بدّل بين الماضي والحاضر والمضارع التام والمستقبل؛ جرّب تحكيها بضمير «أنا».</li><li><b>٧:</b> احكي الأحداث من ذاكرتك، بعدين اسمع النسخة الأصلية وقارن.</li></ol><div class="week-links">'+stageLabels.map(([n],i)=>'<button type="button" data-stage="'+i+'">'+n+'</button>').join('')+'</div><p class="week-note">خطة مرنة. كرّر المقطع لو محتاج أو استخدم زر إعادة التشغيل؛ مفيش عدد إجباري ولا وقت موحّد للجميع.</p>';
 showStage(stage,focus);
}
function go(h){if(location.hash!=='#'+h)history.pushState(null,'','#'+h);route(true);}
function showFull(){
 fullMode=true;q('#stages').querySelectorAll('[aria-current]').forEach(x=>x.removeAttribute('aria-current'));
 q('#stage-copy').innerHTML='<p class="label" lang="en" dir="ltr">FULL LISTENING SET</p><h2 id="stage-title" tabindex="-1">الدرس كامل من غير ما تقطع السماع</h2><p>هتسمع القصة مرتين، وبعدها شرح العبارات، والقصة مع الأسئلة والإجابات، ثم الحاضر والمستقبل وضمير «أنا».</p><div class="variants" aria-label="مهلة السكوت قبل إجابة الراوي"><button type="button" data-pause="rapid" aria-pressed="'+(pause==='rapid')+'">الوقفة القصيرة</button><button type="button" data-pause="roomy" aria-pressed="'+(pause==='roomy')+'">الوقفة الأطول</button></div>';
 q('#track-title').textContent=story.ar+' · الدرس كامل';q('#support-title').textContent='نص القصة عند الحاجة';q('#support-body').innerHTML=story.beats.map(([s,a])=>'<blockquote>'+en(s)+'<p>'+e(a)+'</p></blockquote>').join('');q('#support').open=false;q('#stage-next').innerHTML='<button type="button" data-action="catalog">كل القصص ←</button>';
 loadTrack('full-'+pause);q('#stage-title').focus();play();
}
function play(){return audio.play().catch(()=>{status.textContent='الصوت ما بدأش. اضغط تشغيل تاني أو جرّب الصوت من مشغّل الدرس.';});}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.story){stage=0;variant='story';go('story/'+d.story);}
 else if(d.stage!==undefined)showStage(Number(d.stage),true);
 else if(d.pause){if(pause===d.pause)return;pause=d.pause;if(fullMode)showFull();else{showStage(2);q('[data-pause="'+pause+'"]').focus();}}
 else if(d.variant){if(variant===d.variant)return;variant=d.variant;showStage(3);q('[data-variant="'+variant+'"]').focus();}
 else if(d.action==='catalog')go('stories');
 else if(d.action==='full')showFull();
 else if(d.action==='play'){if(audio.paused)play();else audio.pause();}
 else if(d.action==='restart'){audio.currentTime=0;play();}
});
q('#repeat').addEventListener('change',()=>{audio.loop=q('#repeat').checked;});
audio.addEventListener('playing',()=>{btn.textContent='⏸ وقّف مؤقتًا';status.textContent='';updateCue();});
audio.addEventListener('pause',()=>{btn.textContent='▶ كمّل';memo();updateCue();});
audio.addEventListener('ended',()=>{btn.textContent='▶ أعد المقطع';status.textContent='المقطع خلص. تقدر تعيده أو تكمل للجزء اللي بعده.';phase.textContent='';});
audio.addEventListener('timeupdate',updateCue);
audio.addEventListener('error',()=>{status.textContent='المقطع ما اشتغلش. جرّب تاني أو افتح النص.';});
window.addEventListener('hashchange',()=>route(true));
window.addEventListener('popstate',()=>route(true));
window.addEventListener('pagehide',()=>audio.pause());
route();
