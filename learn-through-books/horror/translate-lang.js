/* Page translation language for the first horror books: Arabic (window.TRANSLATIONS), Bengali (TRANSLATIONS_BN), Hindi (TRANSLATIONS_HI).
   The book's own app writes the Arabic text into #translation; this swaps it for the chosen language.
   The language comes from book-lang.js (the site language unless the reader picked another), and word meanings follow it. */
(()=>{'use strict';
const box=document.getElementById('translation'),L=window.BookLang;if(!box||!L)return;
const SETS={ar:()=>window.TRANSLATIONS||[],en:()=>(window.PAGES||[]).map(p=>p.text),bn:()=>window.TRANSLATIONS_BN||[],hi:()=>window.TRANSLATIONS_HI||[]};
box.setAttribute('data-no-i18n','');
const wrap=document.createElement('div');wrap.className='tr-lang';
wrap.style.cssText='display:flex;gap:8px;align-items:center;justify-content:flex-start;margin:6px 0;flex-wrap:wrap';
const lab=document.createElement('label');lab.textContent='لغة الترجمة';lab.htmlFor='tr-lang-select';
const sel=document.createElement('select');sel.id='tr-lang-select';sel.style.cssText='font:inherit;min-height:44px;border-radius:12px;padding:4px 10px';
for(const[k,v]of[['ar','العربية'],['en','English'],['bn','বাংলা'],['hi','हिन्दी']]){const o=document.createElement('option');o.value=k;o.textContent=v;o.lang=k;sel.append(o)}
sel.value=L.lang;wrap.append(lab,sel);box.before(wrap);
const sync=()=>{wrap.hidden=box.hidden};
let busy=false,index=-1;
function apply(){
 if(busy)return;const t=box.textContent,i=SETS.ar().indexOf(t);
 if(i>=0)index=i;                       // the app has just written a page's Arabic text
 else if(!Object.values(SETS).some(f=>f()[index]===t))return;
 const want=SETS[L.lang]()[index]||SETS.ar()[index];
 if(want&&want!==t){busy=true;box.textContent=want;busy=false}
 L.mark(box);
}
sel.onchange=()=>{L.set(sel.value);apply()};
new MutationObserver(()=>{apply();sync()}).observe(box,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']});
apply();sync();
})();
