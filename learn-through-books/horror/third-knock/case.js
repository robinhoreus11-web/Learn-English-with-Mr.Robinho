'use strict';
(()=>{
 const qs=s=>document.querySelector(s), el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
 const container=qs('#case-panel'), tabs=qs('#case-tabs'), select=qs('#case-page'), stories=window.PAGES, data=window.CasePack;
 if(!data){container.textContent='تمارين الملف ما اتحمّلتش دلوقتي. جرّب تحدّث الصفحة أو افتح النسخة العادية.';return;}
 const modes=['ملف التحقيق','استجواب شاهد','التقرير الصوتي','اسمع من غير نص','قرار عند الباب','بعين شخصيتين','اسأل النص','استخدم التعبير','غرفة الكاتب','لغز بعد يومين'];
 const a=n=>Number(n).toLocaleString('ar-EG'), stamp=()=>Date.now();
 const fresh=()=>({page:0,max:0,done:{},clues:{},drafts:{},due:{}});
 const bounded=n=>Number.isInteger(n)?Math.max(0,Math.min(stories.length-1,n)):0;
 let state=fresh(),persist=true;
 try{
  const old=JSON.parse(localStorage.getItem('third-knock-case-v1')||'null');
  if(old&&typeof old==='object'){
   for(const k of ['done','clues','drafts','due'])if(old[k]&&typeof old[k]==='object'&&!Array.isArray(old[k]))state[k]=old[k];
   state.max=bounded(old.max);state.page=Math.min(bounded(old.page),state.max);
  }
 }catch{}
 let mode=0, tip=null, promptBuilder=null, skipTest=false, cleanup=()=>{};
 function write(){try{localStorage.setItem('third-knock-case-v1',JSON.stringify(state));}catch{persist=false}refreshProgress()}
 const page=()=>state.page, caseData=()=>data.investigation[page()], transfer=()=>data.transfer[page()], passage=()=>stories[page()].text;
 const English=(text,tag='p')=>{const x=el(tag,text,'case-en');x.dir='ltr';x.lang='en';return x};
 function btn(text,action,kind=''){const x=el('button',text,kind);x.type='button';x.onclick=action;return x}
 function field(parent,id,label,textOnly=false){
  const index=page(),key=index+':'+id,l=el('label',label,'case-field');l.htmlFor=id;
  const x=el(textOnly?'input':'textarea');x.id=id;x.dir='ltr';x.lang='en';x.maxLength=textOnly?200:1200;
  if(textOnly)x.type='text';else x.rows=3;
  x.value=typeof state.drafts[key]==='string'?state.drafts[key]:'';
  x.addEventListener('input',()=>{state.drafts[key]=x.value;write();resetDraft();});
  parent.append(l,x);return x;
 }
 const feedback=parent=>{const p=el('p','','case-feedback');p.setAttribute('role','status');parent.append(p);return p};
 function done(){state.done[page()+':'+mode]=true;write()}
 function refreshProgress(){
  const steps=Object.keys(state.done).filter(k=>state.done[k]===true).length, clues=Object.keys(state.clues).filter(k=>state.clues[k]===true).length;
  qs('#case-progress').textContent=a(clues)+' قرينة محفوظة · '+a(steps)+' محاولة'+(persist?' · على الجهاز ده':' · الحفظ مش متاح هنا');
 }
 function setPage(i){if(i<0||i>=stories.length||i>state.max)return;state.page=i;skipTest=false;write();render()}
 function unlocked(){
  const i=page();
  if(i<stories.length-1){state.max=Math.max(state.max,i+1);write();setPage(i+1);qs('#case-page').focus()}
 }
 function accordion(title,text,parent){
  const d=el('details');d.append(el('summary',title),English(text));parent.append(d);return d;
 }
 function decodeKey(s){return String(s).toLowerCase().replace(/[’]/g,"'").trim();}
 function choiceBox(value,options,callback){
  const p=el('div',undefined,'case-options');
  for(const [i,label] of options.entries()){
   const b=btn(label,()=>{p.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');callback(i)});b.dir='ltr';b.lang='en';b.setAttribute('aria-pressed',String(i===value));p.append(b);
  }
  return p;
 }
 function resetDraft(){qs('#case-prompt').value='';qs('#case-prompt-wrap').hidden=true;qs('#case-ai-status').textContent='';}
 function setAI(f){promptBuilder=f;qs('#case-ai').hidden=!f;}
 function render(){
  cleanup();cleanup=()=>{};promptBuilder=null;resetDraft();
  container.replaceChildren();tabs.replaceChildren();select.replaceChildren();
  stories.forEach((s,i)=>{const o=el('option',a(i+1)+' · '+(i<=state.max?s.ar:'مشهد لسه ما اتفتحش')+(i>state.max?' 🔒':''));o.value=i;o.disabled=i>state.max;select.append(o)});select.value=page();
  for(let i=0;i<modes.length;i++){const b=btn('',()=>{mode=i;skipTest=false;render();qs('#mode-title').focus()});b.append(el('b',a(i+1)),el('span',modes[i]));b.setAttribute('aria-pressed',String(mode===i));tabs.append(b);}
  const title=el('h2',modes[mode]);title.id='mode-title';title.tabIndex=-1; container.append(title);
  [detective,witness,report,listen,decision,viewpoints,ask,expression,writer,recall][mode](container);
  qs('#case-ai').hidden=!promptBuilder;refreshProgress();
 }
 function detective(p){
  const d=caseData(),i=page();
  p.append(el('p','اقرأ المشهد، واختار السطر اللي يدعم استنتاجك. مش كل سطر مخيف يعتبر دليل.'),English(d.question));
  const reading=accordion('اقرأ نص المشهد',passage(),p);reading.open=true;
  const reverse=i%2===1, correct=reverse?1:0, choices=reverse?[d.distractor,d.clue]:[d.clue,d.distractor];
  const result=feedback(el('div'));let attempt='';
  p.append(choiceBox(state.clues[i]?correct:-1,choices,ix=>{
   if(ix===correct){state.clues[i]=true;done();result.textContent='قرينة محفوظة. الدليل يقوّي استنتاجك، لكنه مش إثبات لكل حاجة.';why.hidden=false}
   else{result.textContent='السطر موجود فعلًا، بس مش أقوى دليل على السؤال ده. جرّب تاني.';why.hidden=true}
  }));
  p.append(result);
  const why=English(d.reason);why.hidden=!state.clues[i];p.append(why);
  const theory=field(p,'case-theory','قول استنتاجك بالإنجليزي (اختياري)');
  if(i<stories.length-1)p.append(btn('خلصت المشهد · افتح اللي بعده',unlocked,'primary'));
  else p.append(btn('افتح تقرير المحقّق النهائي',()=>{mode=2;render()} ,'primary'));
  setAI(()=>state.clues[i]||theory.value.trim()?'Challenge my inference in one follow-up, distinguish evidence from a guess. My theory: '+JSON.stringify(theory.value.trim())+'. Verified clue if relevant: '+JSON.stringify(state.clues[i]?d.clue:'No clue selected.')+'\nCASE QUESTION: '+d.question:'اختار قرينة أو اكتب استنتاج الأول.');
  tip='استخدم دليلًا من الصفحة اللي قدامك، مش من المشاهد اللي لسه مقفولة.';
 }
 function witness(p){
  const d=caseData();
  p.append(el('p','استجواب تجريبي. كلام الشاهد هنا محاكاة تعليمية، مش جمل جديدة في القصة.'),English(d.witness,'h3'));
  const q=field(p,'witness-question','اسأل الشاهد بالإنجليزي',true);q.placeholder='What did you see?';
  const r=English('');r.hidden=true;
  const actions=el('div',undefined,'case-actions');actions.append(btn('اقرأ إفادة الشاهد',()=>{
   if(!q.value.trim())q.value='What do you remember from this moment?';
   r.textContent=d.witnessReply;r.hidden=false;done()
  },'primary'),btn('قارن الإفادة بالنص',()=>{e.open=!e.open}));
  p.append(actions,r);const e=accordion('نص المشهد للمقارنة',passage(),p);
  setAI(()=>q.value.trim()?'Role-play the following witness, '+d.witness+', only using the passage. Answer this question without claiming unseen events: '+JSON.stringify(q.value.trim())+'. Mark your dialogue as practice, not a real quote. Ask me one short follow-up and correct at most one sentence after I answer.':'اكتب أول سؤال للشاهد.');
 }
 function report(p){
  const index=page(), instructions=el('p','سجّل تقريرًا في دقيقة أو اكتبه: إيه اللي حصل، أقوى دليلين عندك، وإيه اللي مش متأكد منه؟ التسجيل يفضل في الصفحة، مش بيتبعت.');p.append(instructions);
  const reportText=field(p,'report-text','تقريرك أو الكلام اللي عايز المدرب يراجعه');
  const timer=el('p','٦٠ ثانية','case-pill'); const actions=el('div',undefined,'case-actions');const replay=el('audio');replay.controls=true;replay.hidden=true;
  let current=null, stream=null, ticker=0, token=0, url=null, end=0, busy=false;
  const reset=()=>{token++;clearInterval(ticker);ticker=0;const r=current;current=null;if(r?.state==='recording')r.stop();stream?.getTracks().forEach(t=>t.stop());stream=null;busy=false;replay.pause();if(url){URL.revokeObjectURL(url);url=null}replay.removeAttribute('src')};
  cleanup=reset;
  const rbtn=btn('ابدأ تسجيل التقرير',async()=>{
   if(current?.state==='recording'){current.stop();return}
   if(busy)return;
   if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia){res.textContent='المايك مش متاح هنا. التقرير المكتوب بديل كامل.';return}
   busy=true;const id=++token;
   try{
    const incoming=await navigator.mediaDevices.getUserMedia({audio:true});
    if(id!==token){incoming.getTracks().forEach(t=>t.stop());return}
    stream=incoming;const r=current=new MediaRecorder(stream), chunks=[];
    r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    r.onstop=()=>{
     incoming.getTracks().forEach(t=>t.stop());if(id!==token)return;
     clearInterval(ticker);current=null;stream=null;busy=false;rbtn.textContent='سجّل من جديد';
     if(!chunks.length){res.textContent='مفيش صوت واضح اتحفظ. جرّب كتابة التقرير.';return}
     if(url)URL.revokeObjectURL(url);
     url=URL.createObjectURL(new Blob(chunks,{type:r.mimeType||chunks[0].type}));replay.src=url;replay.hidden=false;res.textContent='اسمع تقريرك. التسجيل نفسه ما اترفعش.';done();
    };
    r.start();rbtn.textContent='وقّف التسجيل';end=stamp()+60000;timer.textContent='٦٠ ثانية';ticker=setInterval(()=>{const s=Math.max(0,Math.ceil((end-stamp())/1000));timer.textContent=a(s)+' ثانية';if(s===0&&r.state==='recording')r.stop()},240);
   }catch{if(id===token){reset();res.textContent='المايك ما فتحش. كمّل كتابة.'}}
  });
  const compare=btn('راجع تقريرك',()=>{
   if(!reportText.value.trim()&&replay.hidden){res.textContent='سجّل أو اكتب محاولتك الأول.';return}
   res.textContent='راجع ٣ حاجات: حدث واضح، دليل من السطر، وفرق واضح بين «شفت» و«أعتقد». بعد كده جرّب تقولها تاني.';refsBtn.hidden=false;done();
  },'primary');
  actions.append(rbtn,compare,timer);p.append(actions,replay);const res=feedback(p);
  const collected=Object.keys(state.clues).map(Number).filter(i=>i<=index&&state.clues[i]===true);
  const refsBtn=accordion('الدلائل اللي جمعتها حتى هنا',collected.length?collected.map(i=>'Page '+(i+1)+': '+data.investigation[i].clue).join(' / '):caseData().clue,p);refsBtn.hidden=true;
  setAI(()=>reportText.value.trim()?'Review my detective report: '+JSON.stringify(reportText.value.trim())+'. Separate my accuracy and English. Check any factual statements only against the provided passage or collected clues. Quote the supporting words, and fix at most one English sentence without changing my intended meaning. Previously collected clues: '+JSON.stringify(collected.map(i=>({page:i+1,clue:data.investigation[i].clue}))):'اكتب التقرير أو تفريغه الأول؛ الصوت نفسه لن يُرسل.');
 }
 function listen(p){
  const d=caseData();p.append(el('p','اسمع تسجيل المشهد بصوت نيكول والشخصيات. النص مخفي لحد أول محاولة.'));
  const audio=el('audio');audio.controls=true;audio.preload='none';
  const voices=el('select');voices.setAttribute('aria-label','صوت الراوي');
  for(const [id,label] of [['cinema','نيكول والشخصيات · سينمائي'],['dry','نيكول والشخصيات · صوت بس'],['legacy','جورج والشخصيات · التسجيل السابق']]){
   const o=el('option',label);o.value=id;voices.append(o);
  }
  if(page()===10){voices.querySelector('[value="cinema"]').disabled=true;voices.value='dry';}
  const audioStatus=el('p','','case-muted');audioStatus.setAttribute('role','status');
  const retry=el('button','جرّب تاني');retry.type='button';retry.hidden=true;
  p.append(voices,audio,audioStatus,retry,English(d.listenQuestion));
  const closeAudio=window.CaseSceneAudio?.(audio,voices,audioStatus,retry,page(),'third')||(()=>audio.pause());
  const res=feedback(el('div')),source=accordion('راجع النص من المشهد',passage(),el('div'));source.hidden=true;
  p.append(choiceBox(-1,d.listenOptions,ix=>{
   if(audio.currentTime<.3&&audio.paused){res.textContent='شغّل المقطع الأول قبل الإجابة.';return}
   source.hidden=false;res.textContent=ix===d.listenCorrect?'صح. تقدر ترجع للنص وتتأكد.':'مش دي التفصيلة المقصودة. اسمع تاني أو ارجع للنص.';if(ix===d.listenCorrect)done();
  }),res,source);
  cleanup=closeAudio;
  setAI(()=>'Use only this page, ask one new B1–B2 listening-detail question. Wait for my answer. If I miss it, give me a short exact line from the page and one hint. Avoid reusing '+JSON.stringify(d.listenQuestion)+'.');
 }
 function decision(p){
  const d=caseData();p.append(English(d.decision),el('p','اختار هتعمل إيه لو كنت هناك، وقول السبب. اختيارك تدريب؛ القصة الأصلية ما بتتغيّرش.'));
  let selected='';
  p.append(choiceBox(-1,['I would act now.','I would wait or look for more information.'],i=>{selected=i===0?'act now':'wait or find more information';res.textContent='اتحدد اختيارك. اكتب ليه.'}));
  const x=field(p,'decision-reason','قول السبب بالإنجليزي');
  const res=feedback(p),reveal=accordion('اقرأ الموقف الأصلي وقارنه بإجابتك',passage(),p);reveal.hidden=true;
  p.append(btn('قارن اختياري بالقصة',()=>{if(!selected||!x.value.trim()){res.textContent='اختار واكتب السبب الأول.';return}done();res.textContent='اتسجلت محاولتك. افتح المشهد وشوف أي تفصيلة فرّقت بين اختيارك واللي حصل.';reveal.hidden=false;reveal.open=true},'primary'));
  if(page()<stories.length-1)p.append(btn('كمّل للقصة الأصلية',()=>{if(!reveal.hidden)unlocked();else res.textContent='قارن اختيارك بالمشهد الأول.'}));
  setAI(()=>selected&&x.value.trim()?'Discuss my alternate choice (“'+selected+'”) without writing the next chapter. Prompt: '+d.decision+'. My reason: '+JSON.stringify(x.value.trim())+'. Give one strength and one English improvement.':'اختار واكتب السبب الأول.');
 }
 function viewpoints(p){
  const d=caseData();
  p.append(el('p','احكي نفس اللحظة مرة بلسان حَد عاشها، ومرة بلسان شخص ما شافش غير اللي قدامه. ما تضيفش معلومة الشخصية ما تعرفهاش.'),English('Perspective A: '+d.witness+'. Perspective B: an observer who reports only what can be seen or heard.'));
  const x=field(p,'viewpoint-a','المشهد بلسان الشاهد'), y=field(p,'viewpoint-b','المشهد بلسان شخص بيراقب');
  const res=feedback(p),text=accordion('خد الدليل من نص المشهد',passage(),p);
  p.append(btn('راجع الفرق',()=>{if(!x.value.trim()||!y.value.trim()){res.textContent='اكتب المحاولتين الأول.';return}text.open=true;res.textContent='لو المراقب وصف شعور حد من غير دليل، خلّيها “I think…” أو اذكر بدلها حاجة شافها. هل النسختين فعلًا مختلفتين؟';done()},'primary'));
  setAI(()=>x.value.trim()&&y.value.trim()?'Compare my two versions: '+JSON.stringify({witness:x.value.trim(),observer:y.value.trim()})+'. Mark one detail in each that this speaker could know. Flag any invented certainty, refer to the actual passage, and correct just one English sentence.':'اكتب المنظورين الأول.');
 }
 function ask(p){
  const d=caseData();p.append(el('p','اسأل عن كلمة أو عن القرينة في المشهد الحالي. الإجابات المحلية من النص، ومش هتخترع معلومة.'));
  const input=field(p,'ask-case','سؤالك عن النص',true);input.placeholder='What is the clue? / معنى التعبير';
  const res=feedback(p),quote=English('', 'blockquote');quote.hidden=true;
  p.append(btn('دوّر في المشهد',()=>{
   const asked=decodeKey(input.value), key=asked.replace(/[?؟.!]/g,'').replace(/^(what does |what is |meaning of |ما معنى |معنى )/,'').replace(/ mean$/,'');
   if(!asked){res.textContent='اكتب سؤال الأول.';return}
   const v=window.StudyPack.expressions.find(e=>e.page===page()+1&&decodeKey(e.phrase)===key);
   if(v){const language={'simple Egyptian Arabic':'ar','simple English':'en',Bengali:'bn',Hindi:'hi'}[qs('#case-language').value]||'ar';res.textContent=v.en+(language!=='en'?' · '+v[language]:'');quote.textContent=v.phrase+' — Page '+v.page;quote.hidden=false;done();return}
   if(/^(clue|the clue|what is the clue|إيه الدليل|ايه الدليل|الدليل)([?؟])?$/.test(asked)){res.textContent='دي القرينة من نفس الصفحة.';quote.textContent=d.clue+' — Page '+(page()+1);quote.hidden=false;done();return}
   quote.hidden=true;res.textContent='ملقتش إجابة محلية للسؤال ده. تقدر تفتح نص المشهد أو تجهّز سؤال للمدرب من نفس الصفحة.';
  },'primary'),quote);
  accordion('اقرأ النص',passage(),p);
  setAI(()=>input.value.trim()?'Answer my question using only the passage: '+JSON.stringify(input.value.trim())+'. Show the page number and a short exact quote. If the answer cannot be established, explicitly say not stated.':'اكتب سؤال عن النص الأول.');
 }
 function expression(p){
  const e=transfer();p.append(English(e.expression,'h3'),English(e.scenario));
  const x=field(p,'case-expression','اكتب جملة لموقفك الجديد');const res=feedback(p);
  const model=accordion('شوف جملة نموذجية',e.example,p);model.hidden=true;
  p.append(btn('قارن بالجملة النموذجية',()=>{if(!x.value.trim()){res.textContent='اكتب محاولتك الأول.';return}done();res.textContent='قارن المعنى، مش التطابق الحرفي. الجملة النموذجية طريقة واحدة بس.';model.hidden=false;model.open=true},'primary'));
  setAI(()=>x.value.trim()?'Judge whether my English uses '+JSON.stringify(e.expression)+' naturally in this everyday situation: '+e.scenario+'. My sentence: '+JSON.stringify(x.value.trim())+'. Give one correction only if needed. Accept natural alternatives.':'اكتب جملتك الأول.');
 }
 function writer(p){
  p.append(English('Write a four-sentence suspense scene without using “scary”. Include an ordinary sound, a short pause, and one detail that changes what the character believes.'),el('p','القصة اللي بتكتبها تمرين مستقل، مش نهاية بديلة بتغيّر الكتاب.'));
  const x=field(p,'case-writer','اكتب المشهد بالإنجليزي');const res=feedback(p);
  p.append(btn('راجع شروط المشهد',()=>{if(!x.value.trim()){res.textContent='اكتب مسودة الأول.';return}
   const count=x.value.trim().split(/[.!?]+(?:\s|$)/).filter(s=>s.trim()).length;
   res.textContent='عدد الجمل التقريبي: '+a(count)+'. '+(/\bscary\b/i.test(x.value)?'جرّب تشيل scary وتستبدلها بتفصيلة محسوسة. ':'ما استخدمتش scary. ')+'هل فيه صوت وسكتة وتفصيلة غيّرت التوقع؟';
   done();
  },'primary'));
  setAI(()=>x.value.trim()?'Workshop my new, non-canonical four-sentence scene: '+JSON.stringify(x.value.trim())+'. Point to the line that creates tension most effectively, suggest one way to show instead of tell, and refine at most one English sentence. Do not rewrite the story.':'اكتب مشهدك الأول.');
 }
 function recall(p){
  const i=page(),e=transfer(),time=Number(state.due[i])||0;
  p.append(el('p','راجع نفس الفكرة بعد ٤٨ ساعة، بس في موقف جديد. المعاينة مش هتبعت تنبيه ولا تغيّر عدّادك الحقيقي.'));
  if(!time){p.append(btn('احفظ مراجعة بعد يومين',()=>{state.due[i]=stamp()+172800000;write();render()},'primary'))}
  else if(stamp()<time){p.append(el('p','المراجعة تستحق '+new Date(time).toLocaleString('ar-OM'),'case-pill'))}
  if(!time||stamp()<time){p.append(btn(skipTest?'اقفل التجربة السريعة':'حاكي بعد يومين دلوقتي',()=>{skipTest=!skipTest;render()}))}
  if(skipTest||(time&&stamp()>=time)){
   p.append(English(e.recallClue),English(e.recallQuestion));const res=feedback(el('div'));
   p.append(choiceBox(-1,e.recallOptions,j=>{
    res.textContent=j===e.recallCorrect?'صح، عرفت تختار التعبير في موقف مختلف.':'جرّب تاني: دور على التعبير اللي يوصل المعنى في الموقف الجديد.';
    if(j===e.recallCorrect&&!skipTest)done()
   }),res);
  }
  setAI(()=> 'Give one fresh recall exercise for '+JSON.stringify(e.expression)+', in a new everyday situation. No hints or answer until I try. Then give feedback on my usage and one example.');
 }
 select.onchange=()=>setPage(Number(select.value));
 if(window.BookLang)qs('#case-language').value={ar:'simple Egyptian Arabic',en:'simple English',bn:'Bengali',hi:'Hindi'}[BookLang.site()];
 qs('#case-language').onchange=resetDraft;
 qs('#case-prepare').onclick=()=>{
  if(!promptBuilder)return;
  const task=promptBuilder();
  if(/^[\u0600-\u06ff]/.test(task)){qs('#case-ai-status').textContent=task;return;}
  qs('#case-prompt').value='You are my B1–B2 English coach. Use '+qs('#case-language').value+' for explanations, unless the exercise requests dialogue in English. No spoilers beyond this page. Separate evidence from inference. Never invent exact quotations.\nThe Third Knock, page '+(page()+1)+':\n'+passage()+'\n\nTASK: '+task;
  qs('#case-prompt-wrap').hidden=false;qs('#case-ai-status').textContent='راجع الطلب ثم انسخه لو حابب. مفيش حاجة اتبعتت.';
 };
 qs('#case-copy').onclick=async()=>{
  const input=qs('#case-prompt');if(!input.value)return;
  try{await navigator.clipboard.writeText(input.value);qs('#case-ai-status').textContent='اتنسخ. الصقه في «مساعد عام» على المنصة.'}catch{input.focus();input.select();qs('#case-ai-status').textContent='حدّد الرسالة وانسخها لو النسخ التلقائي مش متاح.'}
 };
 window.addEventListener('pagehide',()=>cleanup());
 render();
})();
