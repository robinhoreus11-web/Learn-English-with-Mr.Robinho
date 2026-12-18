'use strict';
const $=id=>document.getElementById(id), edition=window.ActiveReadingEdition, base=window.bookData, data={pages:edition?.narrators.santa??base.pages,dictionary:{...(window.BookWordGlossary??{}),...(edition?Object.fromEntries(Object.entries(base.dictionary).filter(([,v])=>!/هنا:/.test(v[0]))):base.dictionary),...(edition?.dictionary??{})}}, pages=data.pages, audio=$('voice'), seek=$('seek'), spread=$('spread');
const vocabulary=new Set(edition?edition.vocabulary:['lighthouse','sunset','harbor','lantern','flashed','dock','fisherman','guided']);
const key='rb.books.preview.saved.v1'+(edition?'.'+edition.id:'');
const voiceKey='rb.books.preview.narrator.v1', narrators=edition?.narrators??window.bookNarrators;
let narrator='santa', pendingSeek=null, audioRevision=0;
try{const stored=localStorage.getItem(voiceKey);if(Object.hasOwn(narrators,stored))narrator=stored}catch{}
$('narrator').value=narrator;
const chapter=()=>narrators[narrator][page];
const wordNodes=[];
// Resume a page, not the furthest point reached. Older saved progress only has max.
function resumePage(){
 try{
  const bookId=edition?String(edition.id):'harbor';
  const entry=JSON.parse(localStorage.getItem('rb.books.progress.v1')||'null')?.[bookId];
  const last=entry?.lastPage, max=entry?.max;
  if(Number.isInteger(last)&&last>=1&&last<=pages.length)return last-1;
  if(Number.isInteger(max)&&max>=1)return Math.min(max,pages.length)-1;
 }catch{}
 return 0;
}
let saved=new Set(), page=resumePage(), isOpen=false, translation=true, selected='', anchor=null, anim=0, seeking=false;
try{const previous=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(previous))saved=new Set(previous.filter(w=>Object.hasOwn(data.dictionary,w)))}catch{}
const ar=n=>n.toLocaleString('ar-EG');
const sec=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
const clean=w=>w.toLowerCase().replace(/[’‘]/g,"'").replace(/^\W+|[^a-z0-9']+$/g,'').replace(/'s$/,'');
function updateSaved(){ $('count').textContent=ar(saved.size); if(selected){$('save').textContent=saved.has(selected)?'✓ محفوظة':'أتعلم · احفظ الكلمة';$('save').disabled=saved.has(selected)} }
function persist(){try{localStorage.setItem(key,JSON.stringify([...saved]));return true}catch{return false}}
function closeTip(focus=false){const el=anchor;$('popover').hidden=true;anchor=null;selected='';if(focus)el?.focus()}
function positionTip(){
 if(!anchor)return;
 const a=anchor.getBoundingClientRect(), pop=$('popover'), w=pop.offsetWidth,h=pop.offsetHeight;
 pop.style.left=Math.max(8,Math.min(window.innerWidth-w-8,a.left+a.width/2-w/2))+'px';
 pop.style.top=Math.max(8,Math.min(window.innerHeight-h-8,a.top>h+15?a.top-h-9:a.bottom+9))+'px';
}
function showTip(el,w,pi){
 if(!translation)return;
 if(anchor===el){closeTip();return}
 const entry=data.dictionary[w];
 const usage=w==='told'?(/\btold the story\b/i.test(el.parentElement.textContent)?['حكى','told the story = حكى القصة']:['قال؛ أخبر','الماضي من tell']):null;
 const lookup=usage?[usage[0],entry?.[1]??'toʊld']:entry;selected=lookup?w:'';anchor=el;const [meaning,ipa]=lookup??['المعنى غير متاح للكلمة دي.',''];
 $('word-usage').hidden=!usage;$('word-usage').textContent=usage?.[1]??'';$('save').hidden=!lookup;$('ipa').hidden=!ipa;
 $('word').textContent=w;$('ipa').textContent='/'+ipa+'/';
 let shown=!edition&&w==='it'&&pi===1?'هي؛ هنا: المنارة':meaning;
 // Season-two contextual notes can end in punctuation carried over by the interface translator.
 if(edition&&pi>=6&&window.RBI18N&&window.RBI18N.lang!=='ar'){
  const localized=window.RBI18N.t(shown);
  if(localized!==shown){let depth=0;shown=localized.replace(/[()]/g,mark=>{if(mark==='('){depth++;return mark}if(depth){depth--;return mark}return ''})}
 }
 $('meaning').textContent=shown;
 $('popover').hidden=false;positionTip();updateSaved();$('announce').textContent=w+'، '+$('meaning').textContent;
}
function makePages(){
 const titles=edition?.pages.map(p=>p.en)??['Before sunset','A signal in the dark'];
 pages.forEach((p,num)=>{
  const el=document.createElement('article');el.className='paper';el.lang='en';el.hidden=num>1;if(num%2===0)el.classList.add('leaf-left');
  const mast=document.createElement('div');mast.className='paper-head';
  const by=document.createElement('span');by.textContent=edition?.author??'Mr. Robinho';
  const arTitle=document.createElement('span');arTitle.lang='ar';arTitle.dir='rtl';arTitle.textContent=edition?.ar??'ضوء عند المرفأ';
  const heading=document.createElement('h2');heading.textContent=titles[num];mast.append(by,arTitle);el.append(mast,heading);
  p.sentences.forEach(line=>{
   const para=document.createElement('p');
   line.forEach(([word,start,end],j)=>{
    if(j)para.append(' ');
    const w=clean(word), b=document.createElement('button');b.type='button';b.textContent=word;
    b.className='token'+(vocabulary.has(w)?' key':'');b.dataset.start=start;b.dataset.end=end;
    b.onclick=()=>showTip(b,w,num);para.append(b);
   });el.append(para);
  });const folio=document.createElement('div');folio.className='folio';folio.textContent=num+1;el.append(folio);spread.append(el);wordNodes.push([...el.querySelectorAll('.token')]);
 });
}
function paint(){
 const when=audio.currentTime||0; const length=Number.isFinite(audio.duration)?audio.duration:chapter().length;
 if(!seeking){seek.max=length;seek.value=when}
 $('time').textContent=sec(when)+' / '+sec(length);
 const papers=[...spread.children];
 papers.forEach((p,i)=>{
  const follow=i===page&&(when>0||!audio.paused);
  const wasFollowing=p.classList.contains('follow');
  if(!follow&&!wasFollowing)return;
  p.classList.toggle('follow',follow);
  for(const el of wordNodes[i]){
   el.classList.toggle('unread',follow&&when<Number(el.dataset.start));
   el.classList.toggle('current',follow&&when>=Number(el.dataset.start)&&when<Number(el.dataset.end));
  }
 });
}
function drawControls(){const playing=!audio.paused&&!audio.ended;$('play').textContent=playing?'إيقاف مؤقت':'تشغيل';$('listen').setAttribute('aria-pressed',String(playing));$('read').setAttribute('aria-pressed',String(!playing));}
function frame(){paint();if(!audio.paused)anim=requestAnimationFrame(frame)}
function selectPage(i,continuePlaying=false,manual=false){
 if(i<0||i>=pages.length)return;
 if(manual&&i!==page)window.playBookPaperTurn?.(continuePlaying);
 closeTip();pendingSeek=null;++audioRevision;audio.pause();page=i;syncCues();audio.src=chapter().audio;audio.load();seeking=false;seek.value=0;
 [...spread.children].forEach((el,j)=>{el.hidden=Math.floor(j/2)!==Math.floor(page/2);el.classList.toggle('active',j===page);el.classList.remove('turn');if(j===page){void el.offsetWidth;el.classList.add('turn')}});
 spread.classList.toggle('end-single',pages.length%2===1&&page===pages.length-1);
 $('pageStatus').textContent='الصفحة '+ar(page+1)+' من '+ar(pages.length);
 $('prev').disabled=page===0;$('next').disabled=page===pages.length-1;
 document.dispatchEvent(new CustomEvent('rb:book-page',{detail:{page:page+1,total:pages.length}}));
 drawControls();paint();if(continuePlaying)playNow();
}
let opening;
function openBook(){if(isOpen)return;isOpen=true;$('cover').hidden=true;$('reader').hidden=false;selectPage(page);const f=spread.parentElement;clearTimeout(opening);f.classList.remove('opening');void f.offsetWidth;f.classList.add('opening');opening=setTimeout(()=>f.classList.remove('opening'),1150)}
function playNow(){
 openBook();
 if(audio.ended)audio.currentTime=0;
 $('hint').textContent='اضغط على أي كلمة لمعناها ونطقها. الكلمات المهمة مظللة، وتتبّع الصوت تقريبي.';
 const rev=audioRevision;
 audio.play().catch(e=>{if(rev!==audioRevision||e.name==='AbortError')return;$('hint').textContent='الصوت ما اشتغلش في المتصفح ده. جرّب زر «تشغيل» مرة تانية.';drawControls()});
}
$('openCover').onclick=$('openBook').onclick=()=>{openBook();$('closeBook').focus()};
$('closeBook').onclick=()=>{audio.pause();closeTip();isOpen=false;$('reader').hidden=true;$('cover').hidden=false;$('openBook').focus()};
$('read').onclick=()=>{openBook();audio.pause();closeTip()};
$('listen').onclick=playNow;$('play').onclick=()=>audio.paused?playNow():audio.pause();
$('translate').onclick=()=>{
 translation=!translation;$('translate').setAttribute('aria-pressed',String(translation));
 if(!translation)closeTip();
 spread.querySelectorAll('.token').forEach(el=>el.tabIndex=translation?0:-1);
 $('announce').textContent=translation?'الترجمة مفعّلة':'الترجمة متوقفة';
};
$('prev').onclick=()=>selectPage(page-1,!audio.paused,true);$('next').onclick=()=>selectPage(page+1,!audio.paused,true);
audio.onplay=()=>{drawControls();cancelAnimationFrame(anim);frame()};
audio.onpause=()=>{cancelAnimationFrame(anim);drawControls();paint()};
audio.onended=()=>{if(page+1<pages.length)selectPage(page+1,true);else{drawControls();paint()}};
function syncCues(){
 const words=chapter().sentences.flat();
 wordNodes[page].forEach((el,i)=>{el.dataset.start=words[i][1];el.dataset.end=words[i][2]});
}
$('narrator').onchange=()=>{
 const next=$('narrator').value;
 if(next===narrator||!Object.hasOwn(narrators,next))return;
 const prev=chapter().sentences.flat(), t=pendingSeek??audio.currentTime, resume=!audio.paused&&!audio.ended;
 let mark=prev.findIndex(w=>w[2]>t);if(mark<0)mark=prev.length-1;
 const cue=prev[mark], frac=Math.max(0,Math.min(.98,(t-cue[1])/Math.max(.01,cue[2]-cue[1])));
 ++audioRevision;audio.pause();narrator=next;
 try{localStorage.setItem(voiceKey,narrator)}catch{}
 const target=chapter().sentences.flat()[mark];
 pendingSeek=t>0?target[1]+frac*(target[2]-target[1]):null;
 syncCues();audio.src=chapter().audio;audio.load();if(resume)playNow();else{drawControls();paint()}
 $('announce').textContent='صوت الراوي: '+$('narrator').selectedOptions[0].textContent;
};
audio.onloadedmetadata=()=>{
 if(pendingSeek!==null){audio.currentTime=Math.min(pendingSeek,Math.max(0,audio.duration-.02));pendingSeek=null}
 paint();
};
audio.ontimeupdate=audio.onseeked=paint;
seek.oninput=()=>{seeking=true;if(Number.isFinite(audio.duration))audio.currentTime=Number(seek.value);paint()};seek.onchange=()=>{seeking=false;paint()};
let sx=0,sy=0;
spread.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY},{passive:true});
spread.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6)selectPage(page+(dx<0?1:-1),!audio.paused,true)},{passive:true});
document.addEventListener('click',e=>{if(anchor&&!$('popover').contains(e.target)&&!e.target.closest('.token'))closeTip()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&anchor)closeTip(true)});
window.addEventListener('resize',()=>closeTip());window.addEventListener('scroll',()=>closeTip(),{passive:true});
$('dismiss').onclick=()=>closeTip(true);
$('save').onclick=()=>{if(!selected)return;saved.add(selected);const ok=persist();updateSaved();$('announce').textContent=ok?'اتحفظت في قائمة المراجعة':'اتضافت للجلسة دي فقط؛ المتصفح لا يسمح بالحفظ'};
function showSaved(){
 const ul=$('savedList');ul.replaceChildren();
 if(!saved.size){const li=document.createElement('li');li.textContent='لسه مفيش كلمات. اضغط على كلمة في الكتاب واحفظها.';ul.append(li);return}
 for(const w of saved){
  const li=document.createElement('li'),label=document.createElement('span'),b=document.createElement('button');
  const en=document.createElement('b');en.dir='ltr';en.lang='en';en.textContent=w;label.append(en,' · '+data.dictionary[w][0]);
  b.textContent='حذف';b.setAttribute('aria-label','حذف '+w);b.onclick=()=>{saved.delete(w);persist();updateSaved();showSaved()};li.append(label,b);ul.append(li);
 }
}
$('review').onclick=()=>{closeTip();showSaved();$('savedDialog').showModal()};
makePages();updateSaved();drawControls();
