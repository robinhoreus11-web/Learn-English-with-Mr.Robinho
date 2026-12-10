/* ===== Bengali (বাংলা) support. Interface text comes from ui_bn.py (built into BN_UI/BN_TX);
   lesson explanations come from data_bn.js, loaded only when a learner chooses Bengali. ===== */
const BN_UI=__BN_UI__;
const BN_TX=__BN_TX__;
const BN_C={goal:{},units:{},L:{},rev:'রিভিউ + কথা বলা',loaded:false};
const REV_AR='مراجعة + تحدّث';const fixT=x=>x===REV_AR&&LANG!=='ar'?(LANG==='bn'?BN_C.rev:'Review + speaking'):x;
const unitT=k=>LANG==='bn'?(BN_C.units[k]||''):(DATA.units[k]||'');
function errBn(m){
 if(/Invalid login credentials/.test(m))return 'ইমেইল বা পাসওয়ার্ড ভুল';
 if(/Email not confirmed/.test(m))return 'ইমেইল এখনো নিশ্চিত করা হয়নি। নিশ্চিতকরণ মেইলটি খুলুন।';
 if(/already registered/.test(m))return 'এই ইমেইলে আগেই অ্যাকাউন্ট আছে। লগইন করুন।';
 if(/at least 6/.test(m))return 'পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে';
 if(/rate limit/i.test(m))return 'অনেকবার চেষ্টা করা হয়েছে, একটু অপেক্ষা করে আবার চেষ্টা করুন।';
 if(/failed to fetch|networkerror|network down|load failed|network request failed|timeout|aborted/i.test(m)||navigator.onLine===false)return 'ইন্টারনেটে সংযোগ করা যায়নি। নেটওয়ার্ক দেখে আবার চেষ্টা করুন।';
 if(/jwt|not authenticated|permission denied|row-level security/i.test(m))return 'সেশন শেষ হয়ে গেছে বা অনুমতি নেই। আবার লগইন করুন।';
 if(/[ঀ-৿]/.test(m))return m;
 return m&&!/[؀-ۿ]/.test(m)&&m.length<120&&!/^[A-Za-z_]+$/.test(m)?'একটি সমস্যা হয়েছে। একটু পরে আবার চেষ্টা করুন।':'একটি সমস্যা হয়েছে';
}
function bnFont(){if(LANG!=='bn'||document.getElementById('bnf'))return;const l=document.createElement('link');l.id='bnf';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;800&display=swap';document.head.appendChild(l)}
function loadBnContent(){if(BN_C.loaded)return Promise.resolve();if(BN_C.p)return BN_C.p;
 BN_C.p=new Promise(res=>{const s=document.createElement('script');s.src='data_bn.js?v='+BUILD;s.onload=()=>{const D=window.DATA_BN||{};Object.assign(BN_C.goal,D.goal||{});Object.assign(BN_C.L,D.L||{});Object.assign(BN_C.units,D.units||{});if(D.rev)BN_C.rev=D.rev;BN_C.loaded=true;res()};s.onerror=()=>{BN_C.p=null;res()};document.head.appendChild(s)});return BN_C.p}
/* a lesson shown to a Bengali learner: Bengali explanation when ready, otherwise the English parts only (never the Arabic text) */
function bnLesson(L,code){const b=BN_C.L[code];const AR=/[؀-ۿ]/;const x={...L};
 if(b){x.title=b.title||L.title_en;x.body=b.body||L.body;
  if(L.vocab)x.vocab=L.vocab.map((v,i)=>[v[0],(b.vocab&&b.vocab[i])||'',...v.slice(2)]);
  if(L.ex)x.ex=L.ex.map((e,i)=>({...e,why:(b.why&&b.why[i])||(AR.test(e.why||'')?'':e.why),...(b.q&&b.q[i]?{q:b.q[i]}:{}),...(b.o&&b.o[i]?{o:b.o[i]}:{})}));
  if(L.task)x.task={...L.task,ar:b.task||L.task.en,bn:b.task};return x}
 x.title=L.title_en||L.title;x.body='> '+BN_UI.__soon_body+'\n\n'+String(L.body||'').split('\n').filter(l=>!AR.test(l)).join('\n');
 if(L.vocab)x.vocab=L.vocab.map(v=>[v[0],'',...v.slice(2)]);
 if(L.ex)x.ex=L.ex.map(e=>({...e,why:AR.test(e.why||'')?'':e.why}));
 if(L.task)x.task={...L.task,ar:L.task.en};return x}
