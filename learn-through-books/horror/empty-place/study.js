'use strict';
(()=>{
 const data=window.StudyPack;
 if(!data){return;}
 const locale={en:'English',ar:'Arabic (Egyptian Arabic)',bn:'Bengali',hi:'Hindi'};
 const names={en:'English → English',ar:'English → العربية',bn:'English → বাংলা',hi:'English → हिन्दी'};
 let lang='ar';
 try{const saved=localStorage.getItem('empty-place-study-lang-v1');if(Object.hasOwn(locale,saved))lang=saved}catch{}
 const node=(tag,value,cls='')=>{const e=document.createElement(tag);if(value!==undefined)e.textContent=value;if(cls)e.className=cls;return e;};
 const english=e=>{e.lang='en';e.dir='ltr';return e;};
 const translated=(e,value)=>{e.textContent=value;e.lang=lang;e.dir=lang==='ar'?'rtl':'ltr';return e};
 const tabLabels={summary:'شرح القصة',characters:'الشخصيات',expressions:'التعبيرات'};
 function showStudy(section){
  const base=openStudy('دليل الجاثوم: مكان فاضي');
  const bar=node('div',undefined,'guide-bar'), tabs=node('nav',undefined,'guide-tabs');
  tabs.setAttribute('aria-label','أقسام دليل القصة');
  const label=node('label','لغة الشرح');label.htmlFor='guide-lang';
  const select=node('select');select.id='guide-lang';
  for(const [k,v] of Object.entries(names)){const opt=node('option',v);opt.value=k;select.append(opt)}
  select.value=lang;
  for(const [k,v] of Object.entries(tabLabels)){
   const b=node('button',v);b.type='button';if(k===section)b.setAttribute('aria-current','page');
   b.onclick=()=>showStudy(k);tabs.append(b);
  }
  bar.append(label,select);base.append(bar,tabs);
  const panel=node('div');base.append(panel);
  select.onchange=()=>{lang=select.value;try{localStorage.setItem('empty-place-study-lang-v1',lang)}catch{};paint()};
  function paint(){panel.replaceChildren(); if(section==='expressions')renderExpressions(panel);else renderGuide(panel,section)}
  paint();
 }
 function pageLink(i){
  const b=node('button','صفحة '+ar(i),'guide-page'); b.type='button';
  b.onclick=()=>{$('study-dialog').close();show(i-1)};return b;
 }
 const clean=v=>v.normalize('NFKC').trim().toLowerCase().replaceAll('’',"'");
 function renderExpressions(parent){
  const controls=node('div',undefined,'expr-controls');
  const search=node('input');search.setAttribute('aria-label','ابحث عن تعبير أو معنى');search.placeholder='ابحث عن تعبير أو معنى…';search.type='search';search.dir='auto';
  const pagesFilter=node('select');pagesFilter.setAttribute('aria-label','فلتر حسب الصفحة');
  for(const i of [0,...pages.map((_,index)=>index+1)]){const option=node('option',i?'صفحة '+ar(i):'الصفحات كلها');option.value=i;pagesFilter.append(option)}
  controls.append(search,pagesFilter);const stats=node('p',undefined,'note'), grid=node('div');stats.setAttribute('role','status');parent.append(controls,stats,grid);
  const filtered=()=>{
   const term=clean(search.value), pageNum=Number(pagesFilter.value);
   const exps=data.expressions.filter(e=>(!pageNum||e.page===pageNum)&&(!term||[e.phrase,e[lang],e.en,e.example].some(t=>clean(t).includes(term))));
   stats.textContent=ar(exps.length)+(exps.length===1?' تعبير':' تعبير')+' من نص الكتاب. الأمثلة الجديدة للتدريب.';
   grid.replaceChildren();
   if(!exps.length){grid.append(node('p','مفيش نتيجة. جرّب جزء من التعبير أو غيّر الصفحة.'));return;}
   for(const e of exps){
    const row=node('article',undefined,'guide-card'), heading=english(node('h3',e.phrase)), def=english(node('p',e.en,'guide-explain'));
    row.append(heading,def);if(lang!=='en')row.append(translated(node('p',undefined,'guide-translation'),e[lang]));
    const example=english(node('p',e.example,'guide-example'));example.setAttribute('aria-label','Example: '+e.example);row.append(example);
    const actions=node('div',undefined,'guide-actions'),save=node('button'),id='exp:'+e.phrase.toLowerCase().replaceAll('’',"'");
    save.type='button';const update=()=>{const set=words.includes(id);save.textContent=set?'اتحفظ في مراجعتي':'احفظ';save.setAttribute('aria-pressed',set)};
    save.onclick=()=>{if(toggleSaved(id))update();else save.textContent='الحفظ مش متاح'};
    update();actions.append(pageLink(e.page),save);row.append(actions);grid.append(row);
   }
  };
  search.oninput=filtered;pagesFilter.onchange=filtered;filtered();
 }
 function renderGuide(parent,section){
  const groups=section==='characters'?data.guide.characters:data.guide.sections;
  parent.append(node('p',section==='characters'?'مين الشخصيات، وإيه دور كل واحد في القصة؟':'إيه اللي حصل، وليه التفاصيل الصغيرة مهمة؟','note'));
  for(const entry of groups){
   const key=section==='characters'?'name':'heading';
   const card=node('article',undefined,'guide-card');
   card.append(english(node('h3',entry[key].en)));if(lang!=='en')card.append(translated(node('p',undefined,'guide-local-title'),entry[key][lang]));
   let content=card;
   if(entry.spoiler){const details=node('details',undefined,'guide-spoiler');details.append(node('summary','اظهر الشرح · فيه حرق'));card.append(details);content=details}
   content.append(english(node('p',entry.text.en,'guide-explain')));
   if(lang!=='en')content.append(translated(node('p',undefined,'guide-translation'),entry.text[lang]));
   const refs=node('div',undefined,'guide-actions');refs.append(...entry.pages.map(pageLink));content.append(refs);parent.append(card);
  }
 }
 document.querySelectorAll('[data-study],[data-open-guide]').forEach(b=>b.onclick=()=>showStudy(b.dataset.study||'summary'));
 const initial=new URLSearchParams(location.search).get('study');
 if(Object.hasOwn(tabLabels,initial))showStudy(initial);

 const status=$('ai-status'), draft=$('ai-draft'), block=$('ai-preview');
 function clear(){draft.value='';block.hidden=true;status.textContent=''}
 $('ai-action').onchange=clear;
 window.addEventListener('foliochange',clear);window.addEventListener('foliocover',clear);
 $('ai-build').onclick=()=>{
  const action=$('ai-action').value,question=$('question').value.trim(), retell=$('retell').value.trim();
  if(action==='ask'&&!question){status.textContent='اكتب سؤالك في خانة «اسأل عن كلمة أو أحداث الصفحة» الأول.';$('question').focus();return}
  if(action==='review'&&!retell){status.textContent='اكتب ملخّصك الأول. التسجيل الصوتي ما بيتبعتش.';$('retell').focus();return}
  const task=action==='quiz'?'Ask me one B1–B2 comprehension question based ONLY on this page and wait for my answer. Do not reveal the answer yet.':
    action==='role'?'Choose a human character explicitly present on this page (no impersonation of the jinn), introduce the character by name, and start a short B1–B2 English role-play in this scene. I will ask what happened. Stay within details the character knows from this page. Clearly label the conversation as invented practice, not a quotation. Ask one short open question and wait. After I answer, improve at most one sentence without changing my meaning.':
    action==='review'?'Give one note on accuracy against this page and one on the English. Correct only actual mistakes, preserve meaning, and label any suggested rewrite separately. My retelling is: '+JSON.stringify(retell.slice(0,900)):
    'Answer this question, based only on the passage: '+JSON.stringify(question.slice(0,150));
  draft.value='You are my B1–B2 English reading coach. We are reading The Empty Place, page '+(page+1)+'. Explain in '+locale[lang]+'. Only use the passage below. Do not guess or reveal later pages. If the answer is not in the passage, say so. Separate textual facts from interpretation. When answering or giving feedback, cite a short exact line and the page; never invent a quote.\n\nPASSAGE (page '+(page+1)+'):\n'+pages[page].text+'\n\nTASK:\n'+task;
  block.hidden=false;status.textContent='راجع الرسالة. النسخ واللصق باختيارك؛ مش هنرسل تسجيلك.';
 };
 $('ai-copy').onclick=async()=>{
  if(!draft.value)return;
  try{await navigator.clipboard.writeText(draft.value);status.textContent='اتنسخت. افتح المدرّب والصقها هناك.'}
  catch{draft.focus();draft.select();status.textContent='النسخ التلقائي مش متاح هنا. ظلّل الرسالة وانسخها يدويًا.'}
 };
})();
