'use strict';
const params=new URLSearchParams(location.search);
const ed=window.ActiveReadingEdition;
const b=ed?{...ed.study,en:ed.title,ar:ed.ar,author:ed.author,level:ed.level,tag:'دليل الكتاب',id:ed.id}:window.BookStudies[0];
const isExpr=params.get('view')==='expressions';
const lex={
 ar:{summary:'ملخّص الكتاب',ex:'الشرح والتعبيرات',back:'الرجوع للكتاب',characters:'الشخصيات ودورها في الحكاية',theme:'إيه المغزى؟',lessons:'الدروس المستفادة',spoiler:'الملخّص بيحكي الأحداث للنهاية. لو لسه بتقرأ، ارجع له بعد آخر صفحة.',exintro:'١٦ تعبير كامل، مش كلمات منفصلة. لكل تعبير شرح إنجليزي، معنى بالعربي، وجملتين بسيطتين.',search:'دوّر على تعبير',example:'مثال: hold it up أو يرفعه',empty:'مفيش نتيجة للكلمة دي.',count:(n)=>n.toLocaleString('ar-EG')+' من ١٦ تعبير',credit:'الملخّص والأمثلة مكتوبة خصيصًا لقصة «ضوء عند المرفأ».',footer:'بعد القراءة',language:'لغة الشرح'},
 bn:{summary:'বইয়ের সারাংশ',ex:'ব্যাখ্যা ও ইংরেজি অভিব্যক্তি',back:'বইয়ে ফিরে যান',characters:'চরিত্র ও গল্পে তাদের ভূমিকা',theme:'গল্পের মূল কথা কী?',lessons:'গল্প থেকে যা শিখি',spoiler:'সারাংশে গল্পের শেষটাও বলা হয়েছে। আপনি এখনও পড়লে, শেষ পাতা পড়ে এখানে ফিরুন।',exintro:'১৬টি পূর্ণ অভিব্যক্তি। প্রতিটির সহজ ইংরেজি ব্যাখ্যা, বাংলা অর্থ ও দুটি সহজ উদাহরণ আছে।',search:'অভিব্যক্তি খুঁজুন',example:'যেমন: hold it up',empty:'কোনো মিল পাওয়া যায়নি।',count:(n)=>n.toLocaleString('bn-BD')+' / ১৬টি অভিব্যক্তি',credit:'সারাংশ ও উদাহরণগুলো এই গল্পের জন্য লেখা।',footer:'পড়ার পরে',language:'ব্যাখ্যার ভাষা'},
 hi:{summary:'कहानी का सारांश',ex:'व्याख्या और अंग्रेज़ी अभिव्यक्तियाँ',back:'किताब पर वापस जाएँ',characters:'पात्र और कहानी में उनकी भूमिका',theme:'कहानी का संदेश क्या है?',lessons:'कहानी से सीख',spoiler:'सारांश में कहानी का अंत भी बताया गया है। अगर आप अभी पढ़ रहे हैं, तो आख़िरी पन्ने के बाद यहाँ लौटें।',exintro:'१६ पूरे भाव या वाक्यांश। हर एक के साथ सरल अंग्रेज़ी व्याख्या, हिंदी अर्थ और दो आसान उदाहरण हैं।',search:'कोई अभिव्यक्ति खोजें',example:'जैसे: hold it up',empty:'कोई मिलती-जुलती अभिव्यक्ति नहीं मिली।',count:(n)=>n.toLocaleString('hi-IN-u-nu-deva')+' / १६ अभिव्यक्तियाँ',credit:'सारांश और उदाहरण इसी कहानी के लिए लिखे गए हैं।',footer:'पढ़ने के बाद',language:'व्याख्या की भाषा'}
};
lex.en={summary:'Book summary',ex:'Explanations and expressions',back:'Back to the book',characters:'The characters and their roles',theme:'What is the message?',lessons:'Lessons to take away',spoiler:'The summary tells the story to the end. If you are still reading, come back after the last page.',exintro:'16 full expressions, not single words. Each one has a simple English explanation and two short examples.',search:'Search for an expression',example:'Example: hold it up',empty:'No results for this word.',count:(n)=>n+' of 16 expressions',credit:'The summary and examples were written especially for “A Light at the Harbor”.',footer:'After reading',language:'Explanation language'};
const langs=ed?.locales??window.StudyTranslations??{};
const key='rb.books.preview.explanation-language.v1';
let wanted=params.get('lang');if(!wanted){try{const site=JSON.parse(localStorage.getItem('rb_lang')||'null');if(['ar','en','bn','hi'].includes(site))wanted=site}catch{}}if(!wanted){try{wanted=localStorage.getItem(key)}catch{}}
const locale=wanted==='en'||Object.hasOwn(langs,wanted)?wanted:'ar';
const numbers=locale==='ar'?'ar-EG':locale==='bn'?'bn-BD':locale==='hi'?'hi-IN-u-nu-deva':'en';
const l=lex[locale], translate=langs[locale];
const $=s=>document.getElementById(s);
const e=(tag,t,c)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(c)n.className=c;return n};
const lang=n=>{n.lang='en';n.dir='ltr';return n};
const url=(expr=false,code=locale)=>'study.html?view='+(expr?'expressions':'summary')+'&lang='+code+(ed?'&book='+encodeURIComponent(ed.id):'');
const a=(name,href)=>{const x=e('a',name);x.href=href;return x};
const pair=(en,tr)=>{const x=e('div',undefined,'s-pair');if(locale==='en'){x.append(lang(e('p',en)));return x}const localized=e('p',tr,'s-ar');localized.lang=locale;localized.dir=locale==='ar'?'rtl':'ltr';x.append(lang(e('p',en)),localized);return x};
document.documentElement.lang=locale;document.documentElement.dir=locale==='ar'?'rtl':'ltr';
document.title=b.en+' | '+(isExpr?l.ex:l.summary)+' | Mr. Robinho';
$('study-hero').classList.add(b.id);$('study-label').textContent=b.level+' · '+(locale==='en'?(ed?'Book guide':'Story guide'):translate?.tag??b.tag);
$('study-name').textContent=b.en;$('study-ar').textContent=translate?.ar??b.ar;$('study-ar').hidden=locale==='en';$('study-author').textContent=b.author;
$('study-back').textContent=l.back;$('study-footer').textContent=l.footer;$('study-credit').textContent=ed?({ar:'نسخة تعليمية قصيرة مكتوبة للمنصة؛ ليست النص الأصلي كاملًا.',bn:'এই সংক্ষিপ্ত শিক্ষামূলক সংস্করণটি মূল বইয়ের পূর্ণ পাঠ নয়।',hi:'यह संक्षिप्त शिक्षण संस्करण मूल पुस्तक का पूरा पाठ नहीं है।',en:'A short learning edition written for the platform; not the full original text.'}[locale]):l.credit;
if(ed){$('study-back').href='./?book='+encodeURIComponent(ed.id);$('edition-source-box').hidden=false;const source=$('edition-source');source.href=ed.source;source.textContent={ar:'المصدر: النص التاريخي الأصلي',bn:'উৎস: মূল ঐতিহাসিক লেখা',hi:'स्रोत: मूल ऐतिहासिक पाठ',en:'Source: the original historical text'}[locale]}
document.querySelectorAll('#language-choices a').forEach(a=>a.hidden=!['ar','en'].includes(a.dataset.locale)&&!Object.hasOwn(langs,a.dataset.locale));
$('language-choices').setAttribute('aria-label',l.language);
document.querySelectorAll('#language-choices a').forEach(link=>{link.href=url(isExpr,link.dataset.locale);if(link.dataset.locale===locale)link.setAttribute('aria-current','true');link.onclick=()=>{try{localStorage.setItem(key,link.dataset.locale);localStorage.setItem('rb_lang',JSON.stringify(link.dataset.locale))}catch{}}});
$('tab-summary').href=url();$('tab-summary').textContent=l.summary;
$('tab-expression').href=url(true);$('tab-expression').textContent=l.ex;
$(isExpr?'tab-expression':'tab-summary').setAttribute('aria-current','page');
const c=$('study-content');
if(isExpr){
 const count=b.chunks.length; const n=count.toLocaleString(numbers);const intro=l.exintro.replace(/^[0-9١٦১৬१६]+/,n);c.append(e('h2',l.ex),e('p',intro));
 const search=e('input');search.type='search';search.placeholder=l.example;search.id='study-search';
 const label=e('label',l.search,'s-search');label.htmlFor=search.id;label.append(search);c.append(label);
 const results=e('p',undefined,'s-results');results.setAttribute('role','status');c.append(results);
 function expressionCard([phrase,definition,meaning,x,y,note],local, target){
  const li=e('li',undefined,'s-panel');li.append(lang(e('h3',phrase)),pair(definition,local?.[0]??meaning));
  const ex=lang(e('ul',undefined,target==='extra'?'s-extra-examples':'s-examples'));ex.append(e('li',x),e('li',y));li.append(ex);
  const localNote=local?.[1]??note;if(localNote&&!(locale==='en'&&/[\u0600-\u06FF]/.test(localNote)))li.append(e('p',localNote,'s-note'));return li;
 }
 const list=e('ol',undefined,'s-chunks');const cards=b.chunks.map((chunk,i)=>expressionCard(chunk,translate?.chunks[i]));
 list.append(...cards);c.append(list);
 const norm=x=>x.toLocaleLowerCase(locale).normalize('NFC').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').trim();
 function filter(){const q=norm(search.value);let n=0;for(const card of cards){card.hidden=!norm(card.textContent).includes(q);if(!card.hidden)n++}results.textContent=n?l.count(n).replace(/(من |\/ |of )(?:١٦|১৬|१६|16)/,(_,prefix)=>prefix+count.toLocaleString(numbers)):l.empty}
 search.oninput=filter;filter();
 if(b.earlierExpressions?.length){
  const backup=e('details',undefined,'s-panel');backup.id='earlier-expressions';
  backup.append(e('summary',{ar:'٨ تعبيرات إضافية من الصفحات الأولى',en:'8 extra expressions from the earlier pages',bn:'প্রথম দিকের পাতা থেকে আরও ৮টি অভিব্যক্তি',hi:'शुरुआती पन्नों की ८ अतिरिक्त अभिव्यक्तियाँ'}[locale]));
  const earlier=e('ol',undefined,'s-extra-chunks');earlier.append(...b.earlierExpressions.map((chunk,i)=>expressionCard(chunk,translate?.earlierExpressions?.[i],'extra')));
  backup.append(earlier);c.append(backup);
 }
 c.append(a(l.summary,url()));
}else{
 c.append(e('h2',l.summary),e('p',l.spoiler,'s-note'));
 const chapters=e('ol',undefined,'s-timeline');
 b.summary.forEach(([title,en,ar],i)=>{const li=e('li',undefined,'s-panel');const h=lang(e('h3',title));h.prepend(e('span',String(i+1).padStart(2,'0'),'s-num'));li.append(h,pair(en,translate?.summary[i]??ar));chapters.append(li)});
 c.append(chapters,e('h2',l.characters));
 const characters=e('div',undefined,'s-characters');
 b.chars.forEach(([name,en,ar],i)=>{const box=e('article',undefined,'s-panel');box.append(lang(e('h3',name)),pair(en,translate?.chars[i]??ar));characters.append(box)});c.append(characters);
 const meaning=e('section',undefined,'s-theme');meaning.append(e('h2',l.theme),pair(b.meaning[0],translate?.meaning??b.meaning[1]));c.append(meaning);
 const lessons=e('ul',undefined,'s-lessons');b.lessons.forEach(([en,ar],i)=>{const li=e('li');li.append(pair(en,translate?.lessons[i]??ar));lessons.append(li)});
 c.append(e('h2',l.lessons),lessons,a(l.ex,url(true)));
}
