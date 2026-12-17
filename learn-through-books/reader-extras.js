'use strict';
/* Books season 2: a shelf of the books on the first screen (level, minutes, progress, last book),
   reading progress saved per book, a 🔊 button that says the tapped word, and text size buttons. */
(()=>{
 const $=id=>document.getElementById(id), ready=window.PilotBooks||{}, active=window.ActiveReadingEdition;
 const current=active?String(active.id):'harbor', KEY='rb.books.progress.v1', LAST='rb.books.last.v1', SIZE='rb.books.textsize.v1';
 const load=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
 const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const minutes=list=>Math.max(1,Math.round((list||[]).reduce((a,p)=>a+(p.length||0),0)/60));
 const books=[{id:'harbor',title:'A Light at the Harbor',level:'A2–B1',art:'cover.svg',min:minutes(window.bookNarrators?.santa),pages:(window.bookNarrators?.santa||[]).length}]
  .concat((window.FreeBookCatalog||[]).filter(x=>Object.hasOwn(ready,String(x.id))).map(x=>{const b=ready[String(x.id)];
   return {id:String(x.id),title:b.title,level:b.level,art:'book-art/'+x.id+'.webp',min:minutes(b.narrators?.santa),pages:b.pages.length}}));

 /* progress: the furthest page reached in each book */
 const progress=load(KEY)||{};
 const digits=s=>s.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[০-৯]/g,d=>d.charCodeAt(0)-2534).replace(/[०-९]/g,d=>d.charCodeAt(0)-2406);
 const status=$('pageStatus');
 if(status)new MutationObserver(()=>{
  const n=(digits(status.textContent).match(/\d+/g)||[]).map(Number);if(n.length<2)return;
  const [page,total]=n, old=progress[current]||{max:0,total};
  progress[current]={max:Math.max(old.max||0,page),total,at:Date.now()};save(KEY,progress);save(LAST,current);paintShelf();
 }).observe(status,{childList:true,characterData:true,subtree:true});

 /* the shelf */
 const intro=document.querySelector('.intro');
 const shelf=document.createElement('section');shelf.id='rb-shelf';shelf.className='rb-shelf';shelf.setAttribute('aria-label','رف الكتب');
 function paintShelf(){
  const last=load(LAST);
  shelf.replaceChildren();
  const h=document.createElement('h2');h.textContent='رف الكتب';shelf.append(h);
  const row=document.createElement('div');row.className='rb-shelf-row';
  for(const b of books){
   const a=document.createElement('a');a.className='rb-shelf-book'+(b.id===current?' on':'');
   a.href=b.id==='harbor'?'./':'./?book='+encodeURIComponent(b.id);if(b.id===current)a.setAttribute('aria-current','true');
   const img=document.createElement('img');img.src=b.art;img.alt='';img.loading='lazy';img.width=120;img.height=b.id==='harbor'?150:120;
   const t=document.createElement('strong');t.textContent=b.title;t.lang='en';t.dir='ltr';
   const meta=document.createElement('small');meta.textContent=b.level+' · '+b.min+' دقيقة';
   const p=progress[b.id], bar=document.createElement('span');bar.className='rb-shelf-bar';
   const fill=document.createElement('i');fill.style.width=p?Math.round(100*Math.min(1,p.max/(p.total||b.pages||1)))+'%':'0';bar.append(fill);
   a.append(img,t,meta,bar);
   if(p&&p.max>=(p.total||b.pages)){const d=document.createElement('em');d.className='rb-shelf-done';d.textContent='✓ خلصته';a.append(d)}
   else if(last===b.id&&p){const d=document.createElement('em');d.className='rb-shelf-last';d.textContent='كمّل';a.append(d)}
   row.append(a);
  }
  shelf.append(row);
 }
 if(intro){intro.after(shelf);paintShelf();const on=shelf.querySelector('.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'})}

 /* 🔊 say the tapped word (the phone's own English voice) */
 const pop=$('popover'), word=$('word');
 if(pop&&word&&'speechSynthesis' in window){
  const b=document.createElement('button');b.type='button';b.className='rb-say';b.textContent='🔊';b.setAttribute('aria-label','اسمع النطق');
  b.addEventListener('click',()=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word.textContent.trim());u.lang='en-US';u.rate=.85;
   const v=speechSynthesis.getVoices().find(x=>/^en(-|_)US/i.test(x.lang))||speechSynthesis.getVoices().find(x=>/^en/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch{}});
  word.after(b);
 }

 /* text size for the book pages */
 const top=document.querySelector('.reader-top');
 if(top){
  let size=Number(load(SIZE))||1;const apply=()=>{document.documentElement.style.setProperty('--rb-book-scale',String(size));document.documentElement.classList.toggle('rb-scaled',size!==1)};apply();
  const box=document.createElement('span');box.className='rb-size';
  for(const [label,step,aria] of [['A−',-.1,'تصغير الخط'],['A+',.1,'تكبير الخط']]){
   const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-label',aria);
   b.addEventListener('click',()=>{size=Math.min(1.25,Math.max(.85,Math.round((size+step)*10)/10));save(SIZE,size);apply()});box.append(b);
  }
  top.append(box);
 }
})();
