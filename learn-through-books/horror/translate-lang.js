/* Page translation language for the first horror books: Arabic (window.TRANSLATIONS), Bengali (TRANSLATIONS_BN), Hindi (TRANSLATIONS_HI).
   The book's own app writes the Arabic text into #translation; this swaps it for the chosen language. */
(()=>{'use strict';
const box=document.getElementById('translation');if(!box)return;
const AR=()=>window.TRANSLATIONS||[],SETS={ar:AR,bn:()=>window.TRANSLATIONS_BN||[],hi:()=>window.TRANSLATIONS_HI||[]};
const KEY='rb-horror-tr-lang';
let lang='ar';try{const s=localStorage.getItem(KEY)||localStorage.getItem('rb_lang');if(SETS[s])lang=s}catch{}
const wrap=document.createElement('div');wrap.className='tr-lang';
wrap.style.cssText='display:flex;gap:8px;align-items:center;justify-content:flex-start;margin:6px 0;flex-wrap:wrap';
const lab=document.createElement('label');lab.textContent='لغة الترجمة';lab.htmlFor='tr-lang-select';
const sel=document.createElement('select');sel.id='tr-lang-select';sel.style.cssText='font:inherit;min-height:44px;border-radius:12px;padding:4px 10px';
for(const[k,v]of[['ar','العربية'],['bn','বাংলা'],['hi','हिन्दी']]){const o=document.createElement('option');o.value=k;o.textContent=v;sel.append(o)}
sel.value=lang;wrap.append(lab,sel);box.before(wrap);
const sync=()=>{wrap.hidden=box.hidden};
let busy=false;
function apply(){
 if(busy)return;const t=box.textContent,ar=AR();let i=ar.indexOf(t);
 if(i<0){for(const k of['bn','hi']){const j=SETS[k]().indexOf(t);if(j>=0){i=j;break}}}
 if(i<0)return;const want=(SETS[lang]()[i])||ar[i];
 if(want&&want!==t){busy=true;box.textContent=want;busy=false}
 box.lang=lang;box.dir=lang==='ar'?'rtl':'ltr';
}
sel.onchange=()=>{lang=sel.value;try{localStorage.setItem(KEY,lang)}catch{};apply()};
new MutationObserver(()=>{apply();sync()}).observe(box,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']});
apply();sync();
})();
