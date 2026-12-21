/* Story guide for books that use the Atlas reader: summary, characters, expressions; English with a chosen translation. Needs window.StudyPack and <body data-guide-title> */
(()=>{'use strict';
const data=window.StudyPack;if(!data)return;
const title=document.body.dataset.guideTitle||'دليل القصة',KEY='rb-guide-lang-'+(document.body.dataset.guideKey||'book');
const names={en:'English → English',ar:'English → العربية',bn:'English → বাংলা',hi:'English → हिन्दी'};
let lang='ar';try{const s=localStorage.getItem(KEY);if(names[s])lang=s}catch{}
const css=`#rb-guide{max-width:640px;width:calc(100% - 24px);max-height:88vh;border:1px solid #5a454a;border-radius:20px;background:#1e191a;color:#f3ece6;padding:18px;box-shadow:0 20px 60px #000a}
#rb-guide::backdrop{background:#000b}#rb-guide h2{margin:.2em 0 .6em;font-size:26px}
#rb-guide button,#rb-guide select{font:inherit;color:#f3ece6;background:#2a2224;border:1px solid #5a454a;border-radius:14px;min-height:46px;padding:6px 16px;cursor:pointer}
#rb-guide .x{float:left}#rb-guide .tabs{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
#rb-guide .tabs [aria-current]{background:#6e2733;border-color:#c56b77}
#rb-guide .bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
#rb-guide .item{border:1px solid #4a3a3d;border-radius:16px;padding:14px;margin:12px 0;background:#2a2124}
#rb-guide .en{direction:ltr;text-align:left}#rb-guide h3{margin:0 0 .3em;color:#f2c46b}
#rb-guide .tr{border-inline-start:3px solid #b86b74;padding-inline-start:12px;margin-top:8px;color:#eadbd4}
#rb-guide .ex{font-style:italic;color:#c9b9b2}#rb-guide .pg{font-size:13px;color:#c9b9b2}
.rb-guide-open{font:inherit;min-height:46px;padding:8px 18px;border-radius:14px;border:1px solid #5a454a;background:#2a2224;color:#f3ece6;cursor:pointer;margin:6px 4px}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const n=(t,v,c)=>{const e=document.createElement(t);if(v!=null)e.textContent=v;if(c)e.className=c;return e};
const en=e=>{e.lang='en';e.dir='ltr';e.classList.add('en');return e};
const tr=(v)=>{const e=n('p',v,'tr');e.lang=lang;e.dir=lang==='ar'?'rtl':'ltr';return e};
const dlg=n('dialog');dlg.id='rb-guide';dlg.setAttribute('aria-labelledby','rb-guide-h');document.body.append(dlg);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
let tab='summary';
function render(){
 dlg.replaceChildren();
 const x=n('button','إغلاق','x');x.type='button';x.onclick=()=>dlg.close();
 const h=n('h2',title);h.id='rb-guide-h';
 const bar=n('div',null,'bar'),lab=n('label','لغة الشرح'),sel=n('select');sel.id='rb-guide-lang';lab.htmlFor=sel.id;
 for(const[k,v]of Object.entries(names)){const o=n('option',v);o.value=k;sel.append(o)}sel.value=lang;
 sel.onchange=()=>{lang=sel.value;try{localStorage.setItem(KEY,lang)}catch{};render()};bar.append(lab,sel);
 const tabs=n('nav',null,'tabs');tabs.setAttribute('aria-label','أقسام دليل القصة');
 for(const[k,v]of Object.entries({summary:'شرح القصة',characters:'الشخصيات',expressions:'التعبيرات'})){
  const b=n('button',v);b.type='button';if(k===tab)b.setAttribute('aria-current','page');b.onclick=()=>{tab=k;render()};tabs.append(b)}
 dlg.append(x,h,bar,tabs);
 const body=n('div');
 if(tab==='summary'){body.append(n('p','إيه اللي حصل، وليه التفاصيل الصغيرة مهمة؟','pg'));
  for(const s of data.guide.sections){const it=n('div',null,'item');it.append(en(n('h3',s.heading.en)));
   if(lang!=='en')it.append(n('h3',s.heading[lang]));it.append(en(n('p',s.text.en)));if(lang!=='en')it.append(tr(s.text[lang]));body.append(it)}}
 if(tab==='characters'){for(const c of data.guide.characters){const it=n('div',null,'item');it.append(en(n('h3',c.name.en)));
   if(lang!=='en')it.append(n('h3',c.name[lang]));it.append(en(n('p',c.text.en)));if(lang!=='en')it.append(tr(c.text[lang]));body.append(it)}}
 if(tab==='expressions'){for(const e of data.expressions){const it=n('div',null,'item');it.append(en(n('h3',e.phrase)),n('p','صفحة '+e.page,'pg'));
   it.append(en(n('p',e.en)));if(lang!=='en')it.append(tr(e[lang]));it.append(en(n('p',e.example,'ex')));body.append(it)}}
 dlg.append(body);
}
function open(){render();if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}
const b=n('button','دليل القصة','rb-guide-open');b.type='button';b.onclick=open;
const at=document.querySelector('#start');if(at)at.after(b);
const tools=document.querySelector('.modes');if(tools){const b2=n('button','📖 الدليل');b2.type='button';b2.onclick=open;tools.append(b2)}
})();
