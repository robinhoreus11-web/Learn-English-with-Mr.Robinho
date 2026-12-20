import {attachDiaryMic} from './bridge.mjs?v=flow1';
const ui={
ar:['بروفة بكرة','احفظ للبروفة','مفيش بروفة مستحقة دلوقتي.','احفظ تعبيرًا من التصحيح، وارجع بكرة تستخدمه في موقف جديد.','الموقف الجديد: ابعت رسالة لزميل جديد عن موقف مختلف عن يومياتك. وضّح اللي حصل أو الخطوة الجاية في جملتين.','اكتب محاولتك بالإنجليزي أو قولها بصوتك.','خلصت المحاولة، ورّيني التعبير','قارن: هل الرسالة واضحة؟ وهل التعبير مناسب للموقف الجديد؟','تمت المحاولة','محفوظ لبكرة','التقدم ده على جهازك، ومش بيتبعت.','محاولات مكتملة','ما اتسجلتش المحاولة. جرّب تاني.','جرّب من غير ما تبص'],
en:['Tomorrow’s rehearsal','Save for rehearsal','No rehearsal is due.','Save a phrase from your feedback and come back tomorrow to use it in a new setting.','New situation: message a new colleague about something different from your diary. In two sentences, explain what happened or what to do next.','Write your attempt in English or say it aloud.','I tried. Show the phrase','Compare: Is your message clear? Does the phrase fit the new situation?','Attempt complete','Saved for tomorrow','Your progress stays on this device.','Completed attempts','The attempt was not saved. Try again.','Try without looking'],
bn:['আগামীকালের অনুশীলন','অনুশীলনের জন্য রাখুন','এখন কোনো অনুশীলন বাকি নেই।','সংশোধন থেকে একটি বাক্যাংশ রেখে আগামীকাল নতুন পরিস্থিতিতে ব্যবহার করুন।','নতুন পরিস্থিতি: ডায়েরির থেকে আলাদা একটি ঘটনা নিয়ে নতুন সহকর্মীকে বার্তা দিন। কী ঘটেছে বা এরপর কী করবেন, দুই বাক্যে বলুন।','ইংরেজিতে লিখুন বা মুখে বলুন।','চেষ্টা করেছি। বাক্যাংশ দেখান','মিলিয়ে দেখুন: বার্তাটি কি স্পষ্ট? নতুন পরিস্থিতিতে বাক্যাংশটি কি মানায়?','চেষ্টা সম্পন্ন','আগামীকালের জন্য রাখা হয়েছে','অগ্রগতি এই ডিভাইসেই থাকে।','সম্পন্ন চেষ্টা','চেষ্টা সংরক্ষণ হয়নি। আবার চেষ্টা করুন।','না দেখে চেষ্টা করুন'],
hi:['कल का अभ्यास','अभ्यास के लिए सहेजें','अभी कोई अभ्यास बाकी नहीं है।','सुधार में से एक वाक्यांश सहेजें और कल नई स्थिति में उसका इस्तेमाल करें।','नई स्थिति: किसी नए सहकर्मी को डायरी से अलग घटना के बारे में संदेश दें। क्या हुआ या आगे क्या करना है, दो वाक्यों में बताएँ।','अंग्रेज़ी में लिखें या बोलकर कोशिश करें।','कोशिश की। वाक्यांश दिखाएँ','तुलना करें: क्या संदेश साफ़ है? क्या वाक्यांश नई स्थिति के लिए ठीक है?','कोशिश पूरी','कल के लिए सहेजा गया','प्रगति इसी डिवाइस पर रहती है।','पूरी की गई कोशिशें','कोशिश सहेजी नहीं गई। फिर कोशिश करें।','बिना देखे कोशिश करें']
};
const key='rb_myday_transfer_v1';
export function dateStamp(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
export function nextDay(d=new Date()){return dateStamp(new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,12));}
export function attachRehearsal(root,locale){
 const t=ui[locale]??ui.en;
 const extra={ar:['قول أو اكتب محاولتك الأول.','ضيف تعبيرًا مناسبًا في موقف جديد، مش لازم تقول نفس الجملة.'],en:['Say or write your attempt first.','Use a suitable expression in the new situation; your wording can be different.'],bn:['আগে মুখে বলুন বা লিখে চেষ্টা করুন।','নতুন পরিস্থিতিতে মানানসই অভিব্যক্তি ব্যবহার করুন; একই বাক্য বলার দরকার নেই।'],hi:['पहले बोलकर या लिखकर कोशिश करें।','नई स्थिति के लिए सही वाक्यांश चुनें; वही वाक्य दोहराना ज़रूरी नहीं।']}[locale]||[];
 let mic=null;

 const mk=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const button=(label,fn)=>{const b=mk('button',label);b.type='button';b.className='btn ghost';b.onclick=fn;return b;};
 const read=()=>{try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v.filter(x=>typeof x?.phrase==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.due)):[];}catch{return [];}};
 const write=v=>{try{localStorage.setItem(key,JSON.stringify(v));return true;}catch{return false;}};
 function refresh(){
  mic?.();mic=null;
  const list=read(), card=list.find(x=>!x.done&&x.due<=dateStamp());
  root.replaceChildren(mk('h2',t[0]),mk('p',t[10]));
  if(!card){root.append(mk('p',t[2]),mk('p',t[3]));}
  else{
   const details=mk('details'), attempt=mk('textarea'), reveal=mk('div'), s=mk('p');
   details.append(mk('summary',t[13]),mk('p',t[4]));attempt.rows=3;attempt.maxLength=1600;attempt.dir='auto';attempt.setAttribute('aria-label',t[5]);attempt.placeholder=t[5];
   s.setAttribute('role','status');reveal.hidden=true;
   const phrase=mk('p',card.phrase);phrase.dir='ltr';phrase.lang='en';
   const compare=mk('p',t[7]);reveal.append(phrase,compare);
   const done=button(t[6],()=>{
    if(!attempt.value.trim()){s.textContent=extra[0];attempt.focus();return;}
    const fresh=read(), item=fresh.find(x=>x.phrase===card.phrase&&x.due===card.due&&!x.done);
    if(!item)return refresh();
    item.done=dateStamp();item.answer=attempt.value.trim();
    if(!write(fresh)){s.textContent=t[12];return;}
    mic?.();mic=null;reveal.hidden=false;s.textContent=t[8];done.disabled=true;attempt.readOnly=true;
   });
   details.append(mk('p',extra[1]),attempt,done,s,reveal);root.append(details);
   mic=attachDiaryMic({field:attempt,locale,purpose:'rehearsal',addLocal(text){
     const joined=[attempt.value.trim(),text].filter(Boolean).join(' ');
     if(joined.length>attempt.maxLength)return 'limit';
     attempt.value=joined;return 'saved';
   }});
  }
  root.append(mk('small',t[11]+': '+list.filter(x=>x.done).length));
 }
 function buttons(){
  for(const row of root.closest('.ds').querySelectorAll('#ds-chunks .ds-chunk')){
   const phrase=row.querySelector('strong')?.textContent?.trim();
   if(!phrase||phrase.length>140||row.querySelector('[data-rehearsal]'))continue;
   const add=button(t[1],()=>{
    const list=read();
    if(!list.some(x=>!x.done&&x.phrase.toLowerCase()===phrase.toLowerCase())){
     if(list.length>=240||!write([...list,{phrase,due:nextDay()}])){add.textContent=t[12];return;}
    }
    add.textContent=t[9];add.disabled=true;refresh();
   });
   add.dataset.rehearsal='';row.append(add);
  }
 }
 const chunks=root.closest('.ds').querySelector('#ds-chunks');
 const observer=new MutationObserver(buttons);
 if(chunks)observer.observe(chunks,{childList:true});
 buttons();refresh();
 const close=()=>{mic?.();mic=null;observer.disconnect();};
 close.pause=()=>mic?.pause?.();close.visibility=()=>mic?.visibility?.();
 return close;
}
