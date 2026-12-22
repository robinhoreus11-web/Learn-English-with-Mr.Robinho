/* One place that decides which language a horror book explains itself in.
   Default: the site language (Arabic, English, Bengali, Hindi). A reader can pick another one; that choice
   is dropped when he changes the site language, so a Bengali site never keeps showing Arabic by itself. */
(()=>{'use strict';
const ALL=['ar','en','bn','hi'],COL={en:0,bn:1,hi:2};
function site(){
 let l=window.RBI18N&&window.RBI18N.lang;
 if(!l)try{const r=localStorage.getItem('rb_lang')||'';l=r.replace(/"/g,'')}catch{}
 return ALL.includes(l)?l:'ar';
}
function load(key,fallback){
 try{const o=JSON.parse(localStorage.getItem(key+'-v2')||'null');if(o&&o.site===site()&&ALL.includes(o.lang))return o.lang;if(o)localStorage.removeItem(key+'-v2')}catch{}
 return fallback||site();
}
function save(key,lang){try{localStorage.setItem(key+'-v2',JSON.stringify({site:site(),lang}))}catch{}}
const TEXT='rb-horror-tr-lang';
let chosen=load(TEXT);
const norm=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,'').replace(/\s+/g,' ');
const own=(o,k)=>o&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:null;
function row(text,ctx){
 const M=window.HorrorMeanings;if(!M)return null;
 const k=norm(text);let r=(ctx&&own(M.ctx,ctx))||own(M.phrases,k)||own(M.words,k);
 if(!r){const e=window.StudyPack?.expressions?.find(x=>norm(x.phrase)===k);if(e)r=[e.en,e.bn,e.hi]}
 if(!r&&/'s$/.test(k)){const b=own(M.words,k.slice(0,-2));if(b)r=[b[0]+" (+ 's)",b[1]+" (+ 's)",b[2]+" (+ 's)"]}
 return r;
}
/* meaning of a word or phrase in the chosen language; the book's own Arabic when that is the language */
function meaning(text,arabic,ctx){
 if(chosen==='ar')return arabic||own(window.HorrorMeanings?.ar,norm(text))||'';
 const r=row(text,ctx);return (r&&r[COL[chosen]])||'';
}
function mark(el){el.lang=chosen;el.dir=chosen==='ar'?'rtl':'ltr';return el}
window.BookLang={site,load,save,meaning,mark,get lang(){return chosen},set(l){if(ALL.includes(l)){chosen=l;save(TEXT,l)}},
 coach:()=>({ar:'Arabic',en:'English',bn:'Bengali',hi:'Hindi'})[site()]};
})();
