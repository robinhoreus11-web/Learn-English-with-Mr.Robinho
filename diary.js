(()=>{
'use strict';
const langs={
ar:{name:'يومي بالإنجليزي',lead:'احكي، راجع، واحفظ.',back:'المكتبة الحرة',history:'الأيام المحفوظة',day:'اليوم',src:'كلامك',hint:'احكي يومك بميكروفون الكيبورد أو اكتب. بدّل بين العربي والإنجليزي وقت ما تحتاج. راجع التصحيح تحت كلامك، وبعدها احفظ اليوم.',placeholder:'احكي إيه اللي حصل النهارده…',fix:'التصحيح',waiting:'النسخة المصحّحة هتظهر هنا.',edits:'إيه اللي اتغيّر؟',editsBlank:'التعديلات هتظهر هنا بعد التصحيح.',none:'مفيش تعديلات على النص.',go:'صحّح النص',automatic:'تلقائي',privacy:'لما تطلب التصحيح أو تشغّل «تلقائي»، النص الحالي بس بيتبعت لـ Cloudflare. مفيش صوت بيتبعت من الصفحة.',on:'التصحيح التلقائي شغّال للصفحة دي.',off:'التصحيح التلقائي اتوقف.',pause:'بيتصحّح…',ready:'التصحيح جاهز.',retry:'التصحيح ما كملش. كلامك موجود، جرّب تاني.',quota:'الخدمة وصلت للحد مؤقتًا. احفظ يومك وجرّب بعدين.',empty:'اكتب أو املي كلامك الأول.',long:'النص طويل على التصحيح مرة واحدة. اختصره أو صحّحه على أجزاء؛ تقدر تحفظه كله.',save:'احفظ اليوم',saved:'اتحفظ بتاريخ',local:'الحفظ في المتصفح ده',error:'ما قدرتش أحفظ في المتصفح ده. انسخ نصك قبل ما تقفل.',previous:'رجوع للنهارده',notYet:'لسه مفيش أيام محفوظة.',grammar:'قواعد',translation:'ترجمة',style:'صياغة',resume:'استرجع جمل من المسودة القديمة',copied:'الجمل اتحطّت في كلامك.',updating:'النص اتغيّر. التصحيح هيظهر بعد المراجعة.'},
en:{name:'My Day in English',lead:'Tell it, review it, save it.',back:'Free Library',history:'Saved days',day:'Today',src:'What you said',hint:'Tell your story by typing or using your keyboard microphone. Switch keyboard language as needed, review the correction below, then save today.',placeholder:'Tell me what happened today…',fix:'Corrected English',waiting:'Your corrected text appears here.',edits:'What changed',editsBlank:'Changes appear here after correction.',none:'No changes were needed.',go:'Correct my text',automatic:'Auto',privacy:'When you ask for feedback or turn on Auto, only the current text is sent to Cloudflare. This page sends no audio.',on:'Auto-correction is on for this page.',off:'Auto-correction is off.',pause:'Correcting…',ready:'Your correction is ready.',retry:'The correction did not finish. Your text is still here; try again.',quota:'The service limit was reached. Save today and try later.',empty:'Type or dictate your text first.',long:'This is too long to correct in one go. You can save the full text or correct it in sections.',save:'Save today',saved:'Saved for',local:'Saved in this browser',error:'Could not save in this browser. Copy your text before closing.',previous:'Back to today',notYet:'No days saved yet.',grammar:'Grammar',translation:'Translation',style:'Wording',resume:'Recover sentences from your older draft',copied:'The sentences were added to your text.',updating:'The text changed. Feedback will update after review.'},
bn:{name:'ইংরেজিতে আমার দিন',lead:'বলুন, মিলিয়ে নিন, সংরক্ষণ করুন।',back:'ফ্রি লাইব্রেরি',history:'সংরক্ষিত দিন',day:'আজ',src:'আপনার কথা',hint:'লিখে বা কিবোর্ডের মাইক্রোফোনে আপনার দিনের কথা বলুন। প্রয়োজনে আরবি ও ইংরেজি কিবোর্ড বদলান। নিচে সংশোধন দেখে দিনটি সংরক্ষণ করুন।',placeholder:'আজ কী ঘটেছে বলুন…',fix:'সংশোধিত ইংরেজি',waiting:'সংশোধিত লেখা এখানে দেখা যাবে।',edits:'যা বদলেছে',editsBlank:'সংশোধনের পর পরিবর্তনগুলো এখানে দেখা যাবে।',none:'কোনো পরিবর্তন দরকার হয়নি।',go:'লেখা সংশোধন করুন',automatic:'স্বয়ংক্রিয়',privacy:'সংশোধন চাইলে বা স্বয়ংক্রিয় মোড চালু করলে শুধু বর্তমান লেখা Cloudflare-এ যায়। এই পেজ থেকে অডিও পাঠানো হয় না।',on:'এই পেজে স্বয়ংক্রিয় সংশোধন চালু আছে।',off:'স্বয়ংক্রিয় সংশোধন বন্ধ।',pause:'সংশোধন চলছে…',ready:'সংশোধন তৈরি হয়েছে।',retry:'সংশোধন শেষ হয়নি। আপনার লেখা আছে; আবার চেষ্টা করুন।',quota:'সেবার সীমা পূর্ণ হয়েছে। আজকের লেখা সংরক্ষণ করে পরে আবার চেষ্টা করুন।',empty:'আগে লিখুন বা বলুন।',long:'একবারে সংশোধনের জন্য লেখা বেশি দীর্ঘ। পুরো লেখা সংরক্ষণ করতে বা ভাগে ভাগে সংশোধন করতে পারেন।',save:'আজকের লেখা সংরক্ষণ করুন',saved:'সংরক্ষণের তারিখ',local:'এই ব্রাউজারে সংরক্ষিত',error:'ব্রাউজারে সংরক্ষণ করা যায়নি। বন্ধ করার আগে লেখাটি কপি করুন।',previous:'আজকের লেখায় ফিরুন',notYet:'এখনও কোনো দিন সংরক্ষিত নেই।',grammar:'ব্যাকরণ',translation:'অনুবাদ',style:'শব্দচয়ন',resume:'পুরনো খসড়ার বাক্যগুলো ফেরত আনুন',copied:'বাক্যগুলো লেখায় যোগ হয়েছে।',updating:'লেখা বদলেছে। সংশোধনের পরে ফল আপডেট হবে।'},
hi:{name:'अंग्रेज़ी में मेरा दिन',lead:'बताएँ, जाँचें और सहेजें।',back:'मुफ़्त लाइब्रेरी',history:'सहेजे गए दिन',day:'आज',src:'आपकी बात',hint:'लिखकर या कीबोर्ड के माइक्रोफ़ोन से अपना दिन बताइए। ज़रूरत पड़ने पर अरबी और अंग्रेज़ी कीबोर्ड बदलें। नीचे सुधार देखकर आज का पाठ सहेजें।',placeholder:'बताएँ कि आज क्या हुआ…',fix:'सुधरी हुई अंग्रेज़ी',waiting:'सुधरा हुआ पाठ यहाँ दिखेगा।',edits:'क्या बदला',editsBlank:'सुधार के बाद बदलाव यहाँ दिखेंगे।',none:'कोई बदलाव ज़रूरी नहीं था।',go:'पाठ सुधारें',automatic:'स्वचालित',privacy:'सुधार माँगने या स्वचालित मोड चालू करने पर सिर्फ़ वर्तमान पाठ Cloudflare को भेजा जाता है। यह पेज ऑडियो नहीं भेजता।',on:'इस पेज पर स्वचालित सुधार चालू है।',off:'स्वचालित सुधार बंद है।',pause:'सुधार हो रहा है…',ready:'सुधार तैयार है।',retry:'सुधार पूरा नहीं हुआ। आपका पाठ यहीं है; दोबारा कोशिश करें।',quota:'सेवा की सीमा पूरी हुई। आज का पाठ सहेजें और बाद में कोशिश करें।',empty:'पहले अपना पाठ लिखें या बोलें।',long:'पाठ एक बार में सुधारने के लिए लंबा है। पूरा पाठ सहेजें या हिस्सों में सुधारें।',save:'आज का पाठ सहेजें',saved:'इस तारीख के लिए सहेजा गया:',local:'इसी ब्राउज़र में सहेजा गया',error:'इस ब्राउज़र में सहेज नहीं सके। बंद करने से पहले पाठ कॉपी करें।',previous:'आज पर वापस जाएँ',notYet:'अभी कोई दिन सहेजा नहीं गया।',grammar:'व्याकरण',translation:'अनुवाद',style:'भाषा-शैली',resume:'पुराने मसौदे से वाक्य वापस लाएँ',copied:'वाक्य आपके पाठ में जोड़ दिए गए।',updating:'पाठ बदला है। सुधार के बाद नतीजा फिर दिखेगा।'}
};
const w=()=>langs[LANG]||langs.en;
const chunkTitle=()=>({ar:'تعبيرات من يومك',en:'Phrases from your day',bn:'আপনার দিনের দরকারি অভিব্যক্তি',hi:'आपके दिन के उपयोगी वाक्यांश'}[LANG]||'Phrases from your day');
const windowsGuide={
 ar:{intro:'اكتب كلامك في الخانة دي، أو استخدم إملاء ويندوز. راجع التصحيح تحتها واحفظ اليوم.',title:'إزاي تستخدم الإملاء على ويندوز؟',start:'اضغط جوّه خانة «كلامك»، وبعدها اضغط',shortcut:'عشان يبدأ الإملاء. اسمح للميكروفون لو ويندوز طلب الإذن، واتأكد إنك متصل بالإنترنت.',switcher:'اختار كيبورد إنجليزي للإملاء؛ تقدر تبدّل لغة الكتابة بـ',arabic:'لو الإملاء بالعربي مش متاح، اكتب الجزء العربي في نفس الخانة. لما تخلص، اضغط «صحّح النص».'},
 en:{intro:'Type in this box or use Windows voice typing. Review the correction below, then save today.',title:'How to use Windows voice typing',start:'Click inside “What you said”, then press',shortcut:'to start dictating. Allow microphone access if Windows asks, and make sure you are online.',switcher:'Choose an English keyboard for dictation. Switch keyboard languages with',arabic:'If Arabic dictation is unavailable, type the Arabic part into the same box. When you are done, click “Correct my text”.'},
 bn:{intro:'এই ঘরে লিখুন বা উইন্ডোজের ভয়েস টাইপিং ব্যবহার করুন। নিচে সংশোধন দেখে দিনটি সংরক্ষণ করুন।',title:'উইন্ডোজে ভয়েস টাইপিং কীভাবে করবেন?',start:'“আপনার কথা” ঘরে ক্লিক করুন, তারপর চাপুন',shortcut:'বলতে শুরু করুন। উইন্ডোজ চাইলে মাইক্রোফোনের অনুমতি দিন এবং ইন্টারনেট সংযোগ দেখুন।',switcher:'ইংরেজিতে বলার জন্য ইংরেজি কিবোর্ড বেছে নিন। কিবোর্ডের ভাষা বদলাতে চাপুন',arabic:'আরবিতে বলা সম্ভব না হলে ওই অংশটি একই ঘরে টাইপ করুন। শেষ হলে “লেখা সংশোধন করুন” চাপুন।'},
 hi:{intro:'इस बॉक्स में लिखें या Windows वॉइस टाइपिंग इस्तेमाल करें। नीचे सुधार देखकर आज का पाठ सहेजें।',title:'Windows वॉइस टाइपिंग कैसे इस्तेमाल करें?',start:'“आपकी बात” बॉक्स में क्लिक करें, फिर दबाएँ',shortcut:'और बोलना शुरू करें। Windows माँगे तो माइक्रोफ़ोन की अनुमति दें और इंटरनेट कनेक्शन जाँचें।',switcher:'अंग्रेज़ी में बोलने के लिए अंग्रेज़ी कीबोर्ड चुनें। कीबोर्ड की भाषा बदलने के लिए दबाएँ',arabic:'अरबी में बोलकर लिखना उपलब्ध न हो तो अरबी अंश उसी बॉक्स में टाइप करें। अंत में “पाठ सुधारें” दबाएँ।'}
};
const typingHint={
 ar:'اكتب كلامك هنا بالعربي أو الإنجليزي. راجع التصحيح تحتها واحفظ اليوم.',
 en:'Type here in Arabic or English. Review the correction below and save today.',
 bn:'আরবি বা ইংরেজিতে এখানে লিখুন। নিচে সংশোধন দেখে দিনটি সংরক্ষণ করুন।',
 hi:'यहाँ अरबी या अंग्रेज़ी में लिखें। नीचे सुधार देखकर आज का पाठ सहेजें।'
};
function guideDevice(n=typeof navigator==='undefined'?{}:navigator){
 const u=n.userAgent||'', p=n.userAgentData?.platform||n.platform||'';
 if(/^Win/i.test(p)||/Windows NT/i.test(u))return 'windows';
 if(/iPhone|iPad|iPod|Android/i.test(u)||(/^Mac/i.test(p)&&Number(n.maxTouchPoints)>1))return 'mobile';
 return 'typing';
}
function guideMarkup(){
 const d=guideDevice();
 if(d!=='windows')return '<p id="ds-hint" class="ds-hint">'+(d==='mobile'?w().hint:(typingHint[LANG]||typingHint.en))+'</p>';
 const t=windowsGuide[LANG]||windowsGuide.en;
 return '<p id="ds-hint" class="ds-hint">'+t.intro+'</p><details class="ds-win"><summary>'+t.title+'</summary><ol><li>'+t.start+' <kbd dir="ltr">Win + H</kbd>. '+t.shortcut+'</li><li>'+t.switcher+' <kbd dir="ltr">Win + Space</kbd>.</li><li>'+t.arabic+'</li></ol></details>';
}
const key='rb_my_day_journal_v1', limit=5500, delay=3200, gap=12500;
let releaseMixedMic=null,mountCurrentMixed=null,releaseRehearsal=null;
let state={}, automatic=false, composing=false, active=null, timer=0, lastSent=0, viewDay=null;
const isRecord=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
try { const stored=JSON.parse(localStorage.getItem(key)||'{}');if(isRecord(stored))state=stored; } catch (_) {}
if(!isRecord(state.entries))state.entries={};
const dateKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const localDate=d=>new Intl.DateTimeFormat(LOC(),{dateStyle:'long'}).format(new Date(d+'T12:00:00'));
const legacyDays=(()=>{
 const out={};
 try{
  const data=JSON.parse(localStorage.getItem('mrRobinho_myDay_v1_days')||'{}');
  for(const [slot,e] of Object.entries(data||{})){
   if(!/^([1-9]|[12]\d|30)$/.test(slot)||typeof e?.input!=='string'||!e.input.trim())continue;
   const stamp=new Date(typeof e.ts==='number'?e.ts:NaN);
   const date=Number.isFinite(stamp.getTime())?dateKey(stamp):null;
   const corrected=typeof e.corrected==='string'?e.corrected:typeof e.natural==='string'?e.natural:'';
   const changes=(Array.isArray(e.mistakes)?e.mistakes:[]).filter(x=>typeof x?.wrong==='string'&&typeof x?.right==='string').slice(0,8).map(x=>({kind:'grammar',from:x.wrong,to:x.right}));
   const phrases=(Array.isArray(e.chunks)?e.chunks:[]).filter(x=>typeof x?.en==='string'&&typeof x?.mean==='string').slice(0,3).map(x=>({phrase:x.en,meaning:x.mean}));
   out['legacy-'+slot]={text:e.input,date,slot,feedback:corrected?{corrected,changes,phrases}:null};
  }
 }catch(_){}
 return out;
})();
const legacyLabel=(entry)=>({ar:'الأرشيف السابق',en:'Previous journal',bn:'আগের ডায়েরি',hi:'पुरानी डायरी'}[LANG]||'Previous journal')+' · '+entry.slot+(entry.date?' · '+localDate(entry.date):'');
const isDiary=()=>/^#(?:diary|myday)(?:$|[/?])/.test(location.hash);
const el=id=>document.getElementById('ds-'+id);
function persist(){try{localStorage.setItem(key,JSON.stringify(state));return true;}catch(_){return false;}}
function announce(text){const node=el('status');if(node)node.textContent=text;}
const practiceText={
 ar:{title:'جرّب تقولها بصوتك',hint:'اضغط «سجّل صوتك»، ولما تخلص اضغط «انتهيت» وبعدها «اسمع صوتك». التسجيل مش بيتبعت ولا بيتحفظ مع يومك.',listen:'اسمع التصحيح',quiet:'أوقف القراءة',record:'سجّل صوتك',stop:'انتهيت',replay:'اسمع صوتك',discard:'امسح التسجيل',waiting:'صحّح كلامك الأول عشان تتدرّب على النسخة الأخيرة.',opening:'مستني إذن الميكروفون…',recording:'التسجيل شغّال…',saved:'تسجيلك جاهز للسماع.',old:'التسجيل ده لنسخة أقدم. تقدر تسمعه أو تسجّل النسخة الحالية.',noVoice:'مفيش صوت إنجليزي محلي متاح هنا. تقدر تقرأ وتسجّل صوتك.',mic:'ما قدرتش أشغّل الميكروفون. جرّب تسمح له من إعدادات المتصفح، أو افتح الصفحة في Safari أو Chrome.',failed:'التسجيل الجديد ما اتعملش. جرّب تاني.',playError:'ما قدرتش أشغّل التسجيل. جرّب زر التشغيل في المشغّل.',deleted:'اتمسح التسجيل.'},
 en:{title:'Say it in your own voice',hint:'Tap Record, then Finish and Hear my recording. Your audio is not uploaded or saved with your day.',listen:'Hear the correction',quiet:'Stop reading',record:'Record my voice',stop:'Finish',replay:'Hear my recording',discard:'Delete recording',waiting:'Correct your text first to practise the latest version.',opening:'Waiting for microphone permission…',recording:'Recording…',saved:'Your recording is ready to play.',old:'This recording is for an earlier version. Play it or record the current text.',noVoice:'No local English voice is available here. You can still read and record yourself.',mic:'Could not open the microphone. Check browser permissions or open the page in Safari or Chrome.',failed:'The new recording was not captured. Try again.',playError:'Could not play the recording. Try Play in the audio player.',deleted:'Recording deleted.'},
 bn:{title:'নিজের কণ্ঠে বলুন',hint:'রেকর্ড করুন, শেষে শেষ করুন চাপুন, তারপর নিজের কণ্ঠ শুনুন। রেকর্ডিং পাঠানো বা দিনের লেখার সঙ্গে সংরক্ষণ করা হয় না।',listen:'সংশোধিত লেখা শুনুন',quiet:'পড়া বন্ধ করুন',record:'নিজের কণ্ঠ রেকর্ড করুন',stop:'শেষ করুন',replay:'নিজের রেকর্ডিং শুনুন',discard:'রেকর্ডিং মুছুন',waiting:'সাম্প্রতিক সংস্করণ অনুশীলন করতে আগে লেখা সংশোধন করুন।',opening:'মাইক্রোফোনের অনুমতির অপেক্ষা…',recording:'রেকর্ড হচ্ছে…',saved:'রেকর্ডিং শোনার জন্য প্রস্তুত।',old:'এটি আগের লেখার রেকর্ডিং। শুনতে পারেন বা বর্তমান লেখাটি রেকর্ড করতে পারেন।',noVoice:'এখানে ডিভাইসে চালিত ইংরেজি কণ্ঠ নেই। নিজে পড়ে রেকর্ড করতে পারেন।',mic:'মাইক্রোফোন চালু করা যায়নি। ব্রাউজারের অনুমতি দেখুন, অথবা Safari বা Chrome-এ খুলুন।',failed:'নতুন রেকর্ডিং হয়নি। আবার চেষ্টা করুন।',playError:'চালানো যায়নি। অডিও প্লেয়ারের চালানোর বোতামটি চেষ্টা করুন।',deleted:'রেকর্ডিং মুছে ফেলা হয়েছে।'},
 hi:{title:'अपनी आवाज़ में बोलकर देखें',hint:'रिकॉर्ड करें, फिर समाप्त करें दबाकर अपनी रिकॉर्डिंग सुनें। यह अपलोड नहीं होती और डायरी के साथ नहीं सहेजी जाती।',listen:'सुधरा पाठ सुनें',quiet:'पढ़ना रोकें',record:'अपनी आवाज़ रिकॉर्ड करें',stop:'समाप्त करें',replay:'अपनी रिकॉर्डिंग सुनें',discard:'रिकॉर्डिंग हटाएँ',waiting:'नए संस्करण का अभ्यास करने से पहले पाठ सुधारें।',opening:'माइक्रोफ़ोन की अनुमति का इंतज़ार…',recording:'रिकॉर्डिंग चल रही है…',saved:'रिकॉर्डिंग सुनने के लिए तैयार है।',old:'यह पहले वाले पाठ की रिकॉर्डिंग है। इसे सुनें या मौजूदा पाठ फिर से रिकॉर्ड करें।',noVoice:'यहाँ डिवाइस पर चलने वाली अंग्रेज़ी आवाज़ नहीं है। आप खुद पढ़कर रिकॉर्ड कर सकते हैं।',mic:'माइक्रोफ़ोन नहीं खुला। ब्राउज़र की अनुमति जाँचें या Safari या Chrome में खोलें।',failed:'नई रिकॉर्डिंग नहीं हो पाई। फिर कोशिश करें।',playError:'रिकॉर्डिंग नहीं चली। ऑडियो प्लेयर में Play आज़माएँ।',deleted:'रिकॉर्डिंग हटा दी गई।'}
};
const pw=()=>practiceText[LANG]||practiceText.en;
const practice={target:'',take:null,capture:null,saying:null};
const captureCopy={
 ar:{cancel:'إلغاء فتح الميكروفون',cancelled:'اتلغى طلب الميكروفون.',timeout:'المتصفح ما ردّش على طلب الميكروفون. لو فاتح من جوّه تطبيق، افتح الرابط في Safari وجرّب تاني.',denied:'المتصفح منع الميكروفون. اسمح له في إعدادات الموقع أو افتح الرابط في Safari.'},
 en:{cancel:'Cancel microphone request',cancelled:'Microphone request cancelled.',timeout:'The browser did not respond to the microphone request. If you opened the link inside an app, try opening it directly in Safari or Chrome.',denied:'The browser blocked the microphone. Allow it in site settings or open the link directly in your browser.'},
 bn:{cancel:'মাইক্রোফোনের অনুরোধ বাতিল করুন',cancelled:'মাইক্রোফোনের অনুরোধ বাতিল হয়েছে।',timeout:'ব্রাউজার মাইক্রোফোনের অনুরোধে সাড়া দেয়নি। লিঙ্কটি সরাসরি Safari বা Chrome-এ খুলুন।',denied:'ব্রাউজার মাইক্রোফোন আটকে দিয়েছে। সাইটের সেটিংসে অনুমতি দিন।'},
 hi:{cancel:'माइक्रोफ़ोन अनुरोध रद्द करें',cancelled:'माइक्रोफ़ोन अनुरोध रद्द हुआ।',timeout:'ब्राउज़र ने माइक्रोफ़ोन अनुरोध का जवाब नहीं दिया। लिंक सीधे Safari या Chrome में खोलें।',denied:'ब्राउज़र ने माइक्रोफ़ोन रोक दिया। साइट सेटिंग में अनुमति दें।'}
};
const cw=()=>captureCopy[LANG]||captureCopy.en;
const audioHelp={
 ar:['لو الميكروفون مش متاح هنا','لو فاتح من فيسبوك، اضغط ⋯ واختار «فتح في المتصفح الخارجي» لو موجود. أو انسخ الرابط وافتحه في Safari. النص المحفوظ هنا ممكن ما يظهرش هناك؛ انسخ نصك لو محتاجه.','انسخ رابط القسم','اتنسخ الرابط.','اختار تسجيلًا من جهازك','على الآيفون: سجّل في «المذكرات الصوتية»، ثم مشاركة ← حفظ في «الملفات»، واختاره هنا. الموقع ما بيرفعش الملف.','اختار ملف صوت صالح حجمه أقل من ٣٠ ميجابايت.','القراءة جاهزة. اضغط «شغّل القراءة» لسماعها.','خلّي التطبيق يفتح الميكروفون أو استخدم تسجيلًا من جهازك.'],
 en:['If the microphone is unavailable here','In Facebook, tap ⋯ and choose the external browser if offered, or copy the link and open it in Safari. Saved text may not carry over; copy what you need.','Copy this section’s link','Link copied.','Choose a recording from your device','On iPhone, record in Voice Memos, then Share → Save to Files and choose it here. This site does not upload it.','Choose a valid audio file under 30 MB.','Your reading is ready. Tap “Play my reading” to hear it.','Allow microphone access in the app or choose a recording from your device.'],
 bn:['এখানে মাইক্রোফোন না চললে','ফেসবুকের ⋯ মেনু থেকে বাইরের ব্রাউজারে খুলুন, অথবা লিঙ্ক কপি করে Safari-তে খুলুন। প্রয়োজন হলে লেখাটিও কপি করুন।','লিঙ্ক কপি করুন','লিঙ্ক কপি হয়েছে।','ডিভাইস থেকে রেকর্ডিং বাছুন','আইফোনে Voice Memos-এ রেকর্ড করে Share → Save to Files করুন, তারপর এখানে বাছুন। সাইটটি ফাইল আপলোড করে না।','৩০ এমবির কম আকারের অডিও ফাইল বাছুন।','পাঠ প্রস্তুত। শুনতে চালানোর বোতাম চাপুন।','অ্যাপে মাইক্রোফোনের অনুমতি দিন অথবা ডিভাইস থেকে রেকর্ডিং বাছুন।'],
 hi:['अगर यहाँ माइक्रोफ़ोन उपलब्ध न हो','Facebook में ⋯ से बाहरी ब्राउज़र चुनें या लिंक कॉपी करके Safari में खोलें। ज़रूरत हो तो अपना पाठ भी कॉपी करें।','लिंक कॉपी करें','लिंक कॉपी हो गया।','डिवाइस से रिकॉर्डिंग चुनें','iPhone पर Voice Memos में रिकॉर्ड करें, Share → Save to Files चुनें और यहाँ फ़ाइल चुनें। साइट फ़ाइल अपलोड नहीं करती।','३० एमबी से छोटी ऑडियो फ़ाइल चुनें।','पाठ तैयार है। सुनने के लिए चलाएँ दबाएँ।','ऐप में माइक्रोफ़ोन की अनुमति दें या डिवाइस से रिकॉर्डिंग चुनें।']
};
const ah=()=>audioHelp[LANG]||audioHelp.en;
const inFacebook=()=>/FBAN|FBAV|FB_IAB|FBIOS/i.test(navigator.userAgent||'');
function micHelp(message,code=''){if(code)audioStep(code);
 practiceStatus(code?message+' ['+code+']':message);
 const help=el('mic-help');if(help){help.hidden=false;help.open=true;}
}
const practicePrompt='Tell me about your day.';
const practiceIcon=shape=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+({
 mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3"/>',
 sound:'<path d="M3 9v6h4l5 4V5L7 9H3zm12 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="1"/>',
 play:'<path d="m8 5 12 7-12 7z"/>'
}[shape]||'')+'</svg>';
const narrCopy={
 ar:{listen:'اسمع التصحيح',voice:'صوت القارئ',note:'نفس أصوات البودكاست (أصوات مولّدة). أول مرة بيحمّل حوالي ١١٠ ميجابايت؛ الأفضل على الواي فاي. النص نفسه ما بيتبعتش.',loading:'بيحمّل صوت المنصة لأول مرة…',working:'بيجهّز قراءة التصحيح…',play:'شغّل القراءة',failed:'صوت المنصة ما تحمّلش. جرّب تاني أو اختار صوت الجهاز.',fallback:'اسمع بصوت الجهاز',long:'جرّب تصحّح وتسمع النص على أجزاء.'},
 en:{listen:'Hear the correction',voice:'Narrator',note:'The same generated voices used in the podcasts. The first play downloads about 110 MB; Wi-Fi is recommended. Your text stays on your device.',loading:'Loading the platform voice…',working:'Preparing your reading…',play:'Play my reading',failed:'Could not load the platform voice. Try again or use a device voice.',fallback:'Hear device voice',long:'Try playing shorter parts of the correction.'},
 bn:{listen:'সংশোধিত লেখা শুনুন',voice:'পাঠকের কণ্ঠ',note:'পডকাস্টের একই কৃত্রিম কণ্ঠ। প্রথমবার কণ্ঠের ফাইল ডাউনলোড হবে; লেখা ডিভাইসেই থাকবে।',loading:'কণ্ঠ লোড হচ্ছে…',working:'পাঠ প্রস্তুত হচ্ছে…',play:'শুনুন',failed:'কণ্ঠ লোড হয়নি। আবার চেষ্টা করুন বা ডিভাইসের কণ্ঠ ব্যবহার করুন।',fallback:'ডিভাইসের কণ্ঠ শুনুন',long:'লেখাটি ছোট অংশে শুনুন।'},
 hi:{listen:'सुधरा पाठ सुनें',voice:'वाचक',note:'पॉडकास्ट वाली कृत्रिम आवाज़ें। पहली बार आवाज़ की फ़ाइलें डाउनलोड होंगी; पाठ डिवाइस पर रहेगा।',loading:'आवाज़ लोड हो रही है…',working:'पाठ की आवाज़ तैयार हो रही है…',play:'पाठ की आवाज़ चलाएँ',failed:'आवाज़ लोड नहीं हुई। फिर कोशिश करें या डिवाइस की आवाज़ चुनें।',fallback:'डिवाइस की आवाज़ सुनें',long:'पाठ के छोटे हिस्से चलाएँ।'}
};
const nw=()=>narrCopy[LANG]||narrCopy.en;
const narration={voice:'am_santa',worker:null,id:0,pending:false,clip:null,failed:false,warmed:false};
try{const savedVoice=localStorage.getItem('rb_diary_narrator');if(['af_heart','am_michael','am_santa'].includes(savedVoice))narration.voice=savedVoice;}catch(_){}
function pauseHuman(reset=false){
 const player=el('narration-player');player?.pause();
 if(narration.pending){
   clearTimeout(narration.deadline);narration.id++;narration.pending=false;
   narration.worker?.terminate();narration.worker=null;narration.warmed=false;
 }
 if(reset&&narration.clip){URL.revokeObjectURL(narration.clip.url);narration.clip=null;player?.removeAttribute('src');}
}
function runNarration(){
 const player=el('narration-player'),text=practice.target;
 if(!player||!text||practice.capture)return;
 if(narration.pending||!player.paused){pauseHuman();readStatus('');syncPractice();return;}
 stopGuideVoice();el('practice-player')?.pause();narration.failed=false;
 if(narration.clip?.text===text&&narration.clip.voice===narration.voice){
   player.src=narration.clip.url;
   player.play().catch(()=>readStatus(nw().play));syncPractice();return;
 }
 pauseHuman(true);
 if(text.length>5500){readStatus(nw().long);return;}
 const id=++narration.id,voice=narration.voice;
 narration.pending=true;syncPractice();readStatus(narration.warmed?nw().working:nw().loading);
 const fail=()=>{
   if(id!==narration.id)return;
   pauseHuman();narration.failed=true;readStatus(nw().failed);syncPractice();
 };
 const renew=()=>{clearTimeout(narration.deadline);narration.deadline=setTimeout(fail,narration.warmed?120000:300000);};
 renew();
 try{
   if(!narration.worker)narration.worker=new Worker(new URL('diary-narrator.mjs?v=14',document.baseURI),{type:'module'});
   narration.worker.onerror=fail;
   narration.worker.onmessage=({data:d})=>{
    if(d?.id!==id||id!==narration.id||!narration.pending||practice.target!==text)return;
    if(d.error){fail();return;}
    if(!d.output){narration.warmed=true;renew();readStatus(nw().working+(d.current?' '+d.current+'/'+d.total:''));return;}
    clearTimeout(narration.deadline);narration.pending=false;
    const blob=new Blob([d.output],{type:'audio/wav'});
    if(blob.size<44){narration.failed=true;readStatus(nw().failed);syncPractice();return;}
    narration.clip={text,voice,url:URL.createObjectURL(blob)};
    player.src=narration.clip.url;syncPractice();
    player.play().then(()=>{if(id===narration.id){readStatus('');syncPractice();}}).catch(()=>{if(id===narration.id){readStatus(ah()[7]);syncPractice();}});
   };
   narration.worker.postMessage({id,parts:hearingParts(text),voice});
 }catch(_){fail();}
}
function practiceHTML(){
 const l=pw(), h=ah(), diagnostic={
   ar:['جرّب تسجيل WAV على الجهاز','نتيجة فحص الصوت على الجهاز'],en:['Try local WAV recording','Local audio diagnostic'],
   bn:['ডিভাইসে WAV রেকর্ড করে দেখুন','ডিভাইসের অডিও পরীক্ষার ফল'],hi:['डिवाइस पर WAV रिकॉर्डिंग आज़माएँ','डिवाइस पर ऑडियो जाँच']
 }[LANG]||['Try local WAV recording','Local audio diagnostic'];
 return '<section class="card daily ds-practice" id="ds-practice" aria-labelledby="ds-practice-title">'
 +'<div class="row"><h3 id="ds-practice-title">'+practiceIcon('mic')+l.title+'</h3></div>'
 +'<div class="row ds-practice-line"><button class="ib" type="button" id="ds-hear-final" aria-label="'+nw().listen+'" title="'+nw().listen+'" hidden>'+practiceIcon('sound')+'</button>'
 +'<div class="en ds-practice-prompt" id="ds-practice-prompt" lang="en" dir="ltr">'+practicePrompt+'</div></div>'
 +'<div id="ds-voice-kind" class="ds-narrator" hidden><label>'+nw().voice+' <select class="inp" id="ds-narration-voice" dir="ltr"><option value="am_santa">Santa</option><option value="af_heart">Heart</option><option value="am_michael">Michael</option></select></label><small class="mut">'+nw().note+'</small><div role="status" id="ds-read-status" class="ds-practice-status"></div><button type="button" class="btn ghost" id="ds-play-ready" hidden>'+nw().play+'</button><button type="button" class="btn ghost" id="ds-narration-fallback">'+nw().fallback+'</button><audio id="ds-narration-player" controls preload="none" hidden></audio></div>'
 +'<div role="status" id="ds-practice-status" class="ds-practice-status"></div>'
 +'<div class="row ds-practice-buttons">'
 +'<button class="btn pri" type="button" id="ds-start-rec">'+practiceIcon('mic')+l.record+'</button>'
 +'<button class="btn pri" type="button" id="ds-stop-rec" hidden>'+practiceIcon('stop')+l.stop+'</button>'
 +'<button class="btn ghost" type="button" id="ds-play-self" hidden>'+practiceIcon('play')+l.replay+'</button>'
 +'<button class="btn ghost" type="button" id="ds-drop-rec" hidden>'+l.discard+'</button></div>'
 +'<p class="xs mut">'+l.hint+'</p>'
 +'<details id="ds-mic-help"><summary>'+h[0]+'</summary><p class="xs">'+h[1]+'</p><button type="button" class="btn ghost" id="ds-copy-diary">'+h[2]+'</button><input id="ds-share-diary" class="inp" type="url" dir="ltr" readonly hidden aria-label="'+h[2]+'"><p class="xs">'+h[5]+'</p><label class="xs">'+h[4]+' <input type="file" id="ds-load-take" accept="audio/*,.m4a,.wav,.mp3,.aac,.ogg,.webm,.mp4"></label></details>'
 +'<details><summary>'+diagnostic[1]+'</summary><output id="ds-audio-diag" dir="ltr"></output><p><button type="button" class="btn ghost" id="ds-record-wav">'+diagnostic[0]+'</button></p></details>'
 +'<audio id="ds-practice-player" controls preload="metadata" hidden aria-label="'+l.replay+'"></audio></section>';
}
function readStatus(message){const node=el('read-status');if(node)node.textContent=message;}
function practiceStatus(message){const node=el('practice-status');if(node)node.textContent=message;}
function syncPractice(){
 const listen=el('hear-final'), start=el('start-rec');
 if(!listen||!start)return;
 const l=pw(), clip=practice.take, rec=practice.capture, player=el('practice-player');
 listen.hidden=!practice.target;listen.disabled=!!rec;
 const read=el('narration-player'),reading=read&&!read.paused;
 const label=narration.pending||reading||practice.saying?l.quiet:nw().listen;
 listen.setAttribute('aria-label',label);listen.setAttribute('title',label);
 listen.innerHTML=practiceIcon(narration.pending||reading||practice.saying?'stop':'sound');
 const voiceLabel=el('voice-kind');if(voiceLabel)voiceLabel.hidden=!practice.target;
 const fallback=el('narration-fallback');if(fallback){fallback.hidden=!window.speechSynthesis||!window.SpeechSynthesisUtterance;fallback.disabled=!!rec;}
 const ready=el('play-ready');if(ready){ready.hidden=!narration.clip||!!reading;ready.disabled=!!rec;}
 const load=el('load-take');if(load)load.disabled=!!rec;
 const wav=el('record-wav');if(wav){wav.disabled=!!rec;wav.hidden=!(window.AudioContext||window.webkitAudioContext)?.prototype?.createScriptProcessor;}
 if(read)read.hidden=!narration.clip;
 const prompt=el('practice-prompt');
 if(prompt)prompt.textContent=practice.target||practicePrompt;
 start.hidden=!!rec?.capture;start.disabled=false;
 start.innerHTML=practiceIcon(rec?'stop':'mic')+(rec?cw().cancel:l.record);
 const stop=el('stop-rec');stop.hidden=!rec?.capture;stop.disabled=!rec?.capture||rec.stopping;
 for(const id of ['play-self','drop-rec']){
   const b=el(id);b.hidden=!clip;b.disabled=!!rec;
 }
 player.hidden=!clip;
 if(clip&&player.getAttribute('src')!==clip.url){player.src=clip.url;}
 if(!clip&&player.hasAttribute('src')){player.pause();player.removeAttribute('src');}
}
function stopGuideVoice(){
 if(!practice.saying)return;
 practice.saying=null;
 try{window.speechSynthesis?.cancel();}catch(_){}
 syncPractice();
}
function hearingParts(text){
 const chunks=[]; let rest=text.trim();
 while(rest.length>225){
   const prefix=rest.slice(0,225);
   const best=Math.max(prefix.lastIndexOf('. '),prefix.lastIndexOf('? '),prefix.lastIndexOf('! '),prefix.lastIndexOf('\n'));
   const end=best>65?best+1:Math.max(100,prefix.lastIndexOf(' '));
   chunks.push(rest.slice(0,end).trim());rest=rest.slice(end).trim();
 }
 if(rest)chunks.push(rest);
 return chunks;
}
function hearFinal(){
 if(practice.saying){stopGuideVoice();return;}
 if(!practice.target||practice.capture)return;
 pauseHuman();
 const s=window.speechSynthesis, say=window.SpeechSynthesisUtterance;
 const voices=(s?.getVoices?.()||[]).filter(v=>v.localService===true&&/^en(?:-|$)/i.test(v.lang||''));
 const voice=voices.find(v=>/^en-GB$/i.test(v.lang))||voices.find(v=>/^en-US$/i.test(v.lang))||voices[0];
 if(!s||!say||!voice){readStatus(pw().noVoice);return;}
 el('practice-player')?.pause();
 const token={parts:hearingParts(practice.target),utterance:null};practice.saying=token;syncPractice();readStatus('');
 const next=()=>{
   if(practice.saying!==token)return;
   const text=token.parts.shift();
   if(!text){practice.saying=null;syncPractice();return;}
   try{
     const u=new say(text);token.utterance=u;u.lang=voice.lang;u.voice=voice;u.rate=.87;
     u.onend=next;
     u.onerror=()=>{if(practice.saying===token){stopGuideVoice();readStatus(pw().noVoice);}};
     s.speak(u);
   }catch(_){stopGuideVoice();readStatus(pw().noVoice);}
 };
 next();
}
const audioTrail=[];
function audioStep(code){
 audioTrail.push(code);if(audioTrail.length>12)audioTrail.shift();
 const trace=el('audio-diag');if(trace)trace.textContent=audioTrail.join(' → ');
}
const audioError=name=>Object.assign(new Error(name),{name});
const routeAbort=()=>new DOMException('Recording cancelled','AbortError');
const readableTracks=s=>s.getAudioTracks?.()||s.getTracks();
async function acquirePractice(opt){
 const stream=await navigator.mediaDevices.getUserMedia({audio:true});
 const tracks=stream.getTracks(),audio=readableTracks(stream);
 let released=false;
 const release=()=>{if(released)return;released=true;for(const track of tracks)try{track.stop();}catch(_){}};
 if(!opt.active()||opt.signal.aborted){release();throw routeAbort();}
 if(!audio.length||audio.every(t=>t.readyState==='ended')){release();throw audioError('NotReadableError');}
 opt.step(audio.every(t=>t.muted===true)?'STREAM-MUTED':'STREAM-LIVE');
 return {stream,release,audio};
}
function fallbackWav(chunks,rate){
 const n=chunks.reduce((n,c)=>n+c.length,0);
 if(!n)return null;
 const buf=new ArrayBuffer(44+n*2),v=new DataView(buf),ascii=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
 ascii(0,'RIFF');v.setUint32(4,36+n*2,true);ascii(8,'WAVE');ascii(12,'fmt ');v.setUint32(16,16,true);
 v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);
 v.setUint16(32,2,true);v.setUint16(34,16,true);ascii(36,'data');v.setUint32(40,n*2,true);
 let o=44;for(const chunk of chunks)for(const v0 of chunk){const x=Math.min(1,Math.max(-1,v0));v.setInt16(o,x<0?x*32768:x*32767,true);o+=2;}
 return new Blob([buf],{type:'audio/wav'});
}
// Independent of the legacy speaking/ASR engine. Keeps intentional pauses and only writes a local WAV.
async function capturePracticeWav(opt){
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC)throw audioError('NotSupportedError');
 let ctx,input,processor,gain,release=()=>{},timer,ended=false,settle,reject;
 const chunks=[],done=new Promise((r,j)=>{settle=r;reject=j});done.catch(()=>{});
 const clean=err=>{
   if(ended)return;ended=true;clearTimeout(timer);opt.signal.removeEventListener('abort',abort);
   if(processor)processor.onaudioprocess=null;
   for(const n of [input,processor,gain])try{n?.disconnect();}catch(_){}
   release();
   if(ctx&&ctx.state!=='closed')try{ctx.close()?.catch(()=>{});}catch(_){}
   err?reject(err):settle({blob:fallbackWav(chunks,ctx.sampleRate)});
 };
 const abort=()=>clean(routeAbort());opt.signal.addEventListener('abort',abort,{once:true});
 try{
   // Start resume from the trusted click, but do not wait on it before asking the browser for input.
   ctx=new AC(); const resumed=ctx.state==='suspended'?Promise.resolve(ctx.resume()).then(()=>true,()=>false):Promise.resolve(true);
   const got=await acquirePractice(opt);release=got.release;
   if(ended||!opt.active()){release();throw routeAbort();}
   opt.step('REC-PCM-SETUP');
   input=ctx.createMediaStreamSource(got.stream);processor=ctx.createScriptProcessor(2048,1,1);gain=ctx.createGain();gain.gain.value=0;
   processor.onaudioprocess=e=>{if(!ended)chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));};
   input.connect(processor);processor.connect(gain);gain.connect(ctx.destination);
   if(!await resumed)throw audioError('AudioContextError');
   if(ended||!opt.active())throw routeAbort();
   timer=setTimeout(()=>clean(),opt.max*1000);
   return {stop:reason=>clean(reason==='route'?routeAbort():null),done};
 }catch(e){clean(e);throw e;}
}
function forgetTake(){
 if(!practice.take)return;
 URL.revokeObjectURL(practice.take.url);practice.take=null;
 syncPractice();
}
async function captureNative(opt){
 const {stream,release,audio}=await acquirePractice(opt);
 let recorder,settle,reject,timer,watchdog,muteTimer,ended=false,stopping=false;
 const failMute=()=>{if(!stopping&&audio.every(t=>t.muted===true))stop('muted');};
 const mute=()=>{clearTimeout(muteTimer);muteTimer=setTimeout(failMute,2500);};
 const unmute=()=>{clearTimeout(muteTimer);opt.step('STREAM-LIVE');};
 const abort=()=>stop('route');
 const chunks=[],done=new Promise((r,j)=>{settle=r;reject=j});done.catch(()=>{});
 function finish(error){
   if(ended)return;
   ended=true;clearTimeout(timer);clearTimeout(watchdog);clearTimeout(muteTimer);
   opt.signal.removeEventListener('abort',abort);
   audio.forEach(t=>{t.removeEventListener?.('mute',mute);t.removeEventListener?.('unmute',unmute);});
   if(recorder){recorder.ondataavailable=null;recorder.onstop=null;recorder.onerror=null;}
   release();
   if(error){reject(error);return;}
   settle({blob:new Blob(chunks,{type:recorder?.mimeType||chunks[0]?.type||'application/octet-stream'})});
 }
 const stop=(reason)=>{
   if(ended)return;
   if(reason==='muted'){
     const shouldStop=recorder.state!=='inactive';finish(audioError('MicrophoneMutedError'));
     if(shouldStop)try{recorder.stop();}catch(_){}
     return;
   }
   if(reason==='route'){
     const shouldStop=recorder.state!=='inactive';
     finish(new DOMException('Recording cancelled','AbortError'));
     if(shouldStop)try{recorder.stop();}catch(_){}
     return;
   }
   if(stopping)return;
   stopping=true;opt.step?.('stop');
   watchdog=setTimeout(()=>{
     const error=new Error('Recorder stop event did not arrive');error.name='RecorderStopTimeout';
     finish(chunks.length?undefined:error);
   },2500);
   if(recorder.state!=='inactive')try{recorder.stop();}catch(e){finish(e);}
 };
 try{
   recorder=new window.MediaRecorder(stream);
   recorder.ondataavailable=e=>{if(!ended&&e.data?.size)chunks.push(e.data);};
   recorder.onstop=()=>finish();
   recorder.onerror=e=>finish(e.error||new Error('Audio recording failed'));
   opt.signal.addEventListener('abort',abort,{once:true});
   audio.forEach(t=>{t.addEventListener?.('mute',mute);t.addEventListener?.('unmute',unmute);});
   recorder.start();
   if(audio.every(t=>t.muted===true))mute();
   if(!ended)timer=setTimeout(stop,opt.max*1000);
   return {stop,done};
 }catch(e){finish(e);throw e;}
}
function stopCapture(discard=false){
 const p=practice.capture;if(!p)return;
 if(discard||!p.capture){clearTimeout(p.deadline);practice.capture=null;p.controller.abort();p.capture?.stop('route');syncPractice();return;}
 if(p.stopping)return;
 p.stopping=true;p.capture.stop('user');syncPractice();
}
async function recordPractice(wav=false){
 if(practice.capture)return;
 const policy=document.permissionsPolicy||document.featurePolicy;
 const canNative=typeof window.MediaRecorder==='function', canWav=!!(window.AudioContext||window.webkitAudioContext)?.prototype?.createScriptProcessor;
 if(policy?.allowsFeature?.('microphone')===false){micHelp(inFacebook()?ah()[8]:cw().denied,'MIC-POLICY');return;}
 if(!navigator.mediaDevices?.getUserMedia||(!canNative&&!canWav)){micHelp(inFacebook()?ah()[8]:pw().mic,'MIC-API');return;}
 pauseHuman();stopGuideVoice();el('practice-player')?.pause();
 const p={target:practice.target,capture:null,stopping:false,deadline:0,phase:'request',controller:new AbortController(),releaseAudio:window.rbRecordingAudioSession?.()||(()=>{})};
 p.controller.signal.addEventListener('abort',()=>Promise.resolve().then(p.releaseAudio),{once:true});
 const here=()=>practice.capture===p&&isDiary()&&!!el('practice')?.isConnected;
 practice.capture=p;audioTrail.length=0;audioStep('MIC-REQUEST');syncPractice();practiceStatus(pw().opening);
 p.deadline=setTimeout(()=>{if(!here()||p.capture)return;stopCapture(true);micHelp(cw().timeout,p.phase==='request'?'MIC-REQUEST-TIMEOUT':'REC-SETUP-TIMEOUT');},14000);
 try{
   const opts={max:120,active:here,signal:p.controller.signal,step:code=>{p.phase=code;audioStep(code.toUpperCase());}};
   const capture=wav||!canNative?await capturePracticeWav(opts):await captureNative(opts);
   clearTimeout(p.deadline);
   if(!here()||!capture){capture?.stop('route');if(practice.capture===p)practice.capture=null;syncPractice();return;}
   p.capture=capture;p.phase='record';audioStep('REC-START');syncPractice();practiceStatus(pw().recording);
   const raw=await capture.done;
   p.releaseAudio();if(!here())return;
   const audio=raw.blob;
   if(!audio?.size){practice.capture=null;micHelp(pw().failed,'REC-EMPTY');syncPractice();return;}
   audioStep('REC-DATA');const url=URL.createObjectURL(audio);
   practice.capture=null;
   forgetTake();practice.take={url,target:p.target};syncPractice();
   practiceStatus(!p.target||p.target===practice.target?pw().saved:pw().old);
 }catch(e){
   clearTimeout(p.deadline);p.releaseAudio();
   if(practice.capture===p){
     practice.capture=null;
     p.capture?.stop('route');syncPractice();
     const permission=/^(NotAllowedError|SecurityError|PermissionDeniedError)$/.test(e?.name||'');
     const device=/^(NotReadableError|TrackStartError|NotFoundError|DevicesNotFoundError)$/.test(e?.name||'');
     const code=e?.name==='MicrophoneMutedError'?'MIC-MUTED':e?.name==='RecorderStopTimeout'?'REC-STOP-TIMEOUT':p.phase==='request'?(permission?'MIC-DENIED':device?'MIC-DEVICE':'MIC-REQUEST'):p.capture?'REC-ERROR':'REC-SETUP';
     p.controller.abort();micHelp(!p.capture&&p.phase==='request'&&permission?(inFacebook()?ah()[8]:cw().denied):p.capture?pw().failed:pw().mic,code);
   }
 }
}
function updatePractice(corrected){
 if(corrected!==practice.target){stopGuideVoice();pauseHuman(true);narration.failed=false;readStatus('');}
 practice.target=corrected;syncPractice();
 if(!practice.capture)practiceStatus(practice.take?(!practice.take.target||practice.take.target===corrected?pw().saved:pw().old):'');
}
function wirePractice(){
 if(!el('practice'))return;
 const voice=el('narration-voice'),read=el('narration-player');
 voice.value=narration.voice;
 voice.onchange=()=>{pauseHuman(true);stopGuideVoice();narration.voice=voice.value;narration.failed=false;try{localStorage.setItem('rb_diary_narrator',voice.value);}catch(_){}readStatus('');syncPractice();};
 read.onplay=()=>{if(practice.capture)read.pause();else{stopGuideVoice();el('practice-player')?.pause();}syncPractice();};
 read.onpause=read.onended=syncPractice;
 el('hear-final').onclick=()=>{if(practice.saying){stopGuideVoice();return;}runNarration();};
 el('narration-fallback').onclick=hearFinal;
 el('play-ready').onclick=()=>{if(narration.clip&&read.paused)runNarration();};
 el('copy-diary').onclick=async()=>{
   const link=new URL(location.pathname,location.origin);link.hash='myday';
   try{await navigator.clipboard.writeText(link.href);practiceStatus(ah()[3]);}
   catch(_){const input=el('share-diary');if(input){input.value=link.href;input.hidden=false;input.focus();input.select();}}
 };
 const takeInput=el('load-take');
 function importTake(file){
   if(!file||practice.capture)return false;
   if(!file.size||file.size>=30000000||(!file.type.startsWith('audio/')&&!/\.(m4a|wav|mp3|aac|ogg|webm|mp4)$/i.test(file.name))){micHelp(ah()[6]);return false;}
   pauseHuman();stopGuideVoice();forgetTake();
   practice.take={url:URL.createObjectURL(file),target:practice.target};
   syncPractice();practiceStatus(pw().saved);return true;
 }
 takeInput.onchange=()=>{const file=takeInput.files?.[0];takeInput.value='';importTake(file);};
 takeInput.addEventListener('robinho-iphone-take',e=>{if(importTake(e.detail))e.preventDefault();});
 const wav=el('record-wav');if(wav)wav.onclick=()=>recordPractice(true);
 const diag=el('audio-diag');if(diag)diag.textContent=audioTrail.join(' → ');
 el('start-rec').onclick=()=>{if(practice.capture&&!practice.capture.capture){stopCapture(true);practiceStatus(cw().cancelled);}else recordPractice();};
 el('stop-rec').onclick=()=>stopCapture();
 el('drop-rec').onclick=()=>{forgetTake();practiceStatus(pw().deleted);};
 el('play-self').onclick=()=>{
   if(!practice.take||practice.capture)return;
   pauseHuman();stopGuideVoice();const player=el('practice-player');
   try{player.currentTime=0;const promise=player.play();if(promise?.catch)promise.catch(()=>micHelp(pw().playError,'PLAY-BLOCKED'));}
   catch(_){micHelp(pw().playError,'PLAY-BLOCKED');}
 };
 const player=el('practice-player');
 player.onplay=()=>{if(practice.capture)player.pause();else{stopGuideVoice();audioStep('PLAY-START');}};
 player.onerror=()=>{if(practice.take)micHelp(pw().playError,'PLAY-BLOCKED');};
 syncPractice();
}
function endpoint(){
 try{const u=new URL(String(window.RB_DIARY_AI_ENDPOINT||''));return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash?u.href.replace(/\/+$/,''):'';}catch(_){return '';}
}
function clearWork(){
 clearTimeout(timer);timer=0;
 if(active){active.ctrl.abort();active=null;}
}
function initial(day){
 if(legacyDays[day])return legacyDays[day];
 const d=state.draft, saved=state.entries[day];
 if(d?.date===day&&typeof d.value==='string') return {text:d.value,feedback:d.feedback||((d.value.trim()===saved?.text)?saved?.feedback:null)};
 if(saved&&typeof saved.text==='string')return {text:saved.text,feedback:saved.feedback};
 if(day===dateKey()&&typeof d?.value==='string'&&d.value.trim()&&d.value.trim()!==state.entries[d.date]?.text) return {text:d.value,feedback:d.feedback};
 return {text:'',feedback:null};
}
function currentFeedback(text) {
 const d=state.draft, v=state.entries[dateKey()];
 if(d?.date===dateKey()&&typeof d.value==='string'&&d.value.trim()===text&&d.feedback)return d.feedback;
 if(v?.text===text)return v.feedback||null;
 return null;
}
function compactPhrases(values){
 const seen=new Set(), result=[];
 for(const v of Array.isArray(values)?values:[]){
   const phrase=typeof v?.phrase==='string'?v.phrase.trim().slice(0,140):'';
   const meaning=typeof v?.meaning==='string'?v.meaning.trim().slice(0,215):'';
   const k=phrase.toLowerCase().replace(/[.!?…]+$/,'').trim();
   if(!k||!meaning||seen.has(k))continue;
   const example=typeof v?.example==='string'?v.example.trim().slice(0,340):'';
   seen.add(k);result.push({phrase,meaning,example});
   if(result.length===3)break;
 }
 return result;
}
function cleanResult(raw){
 if(!raw||typeof raw!=='object')throw Error('invalid result');
 const str=(x,n=700)=>typeof x==='string'?x.trim().slice(0,n):'';
 const corrected=str(raw.corrected,8500)||str(raw.natural,8500);
 if(!corrected||!Array.isArray(raw.changes))throw Error('invalid result');
 const changes=raw.changes.slice(0,24).flatMap(c=>{
   const from=str(c?.from),to=str(c?.to);
   return ['grammar','translation','style'].includes(c?.kind)&&from&&to?[{kind:c.kind,from,to,why:str(c.why,650)}]:[];
 });
 return {schemaVersion:2,corrected,natural:str(raw.natural,8500)||corrected,changes,phrases:compactPhrases(raw.phrases)};
}
function display(f){
 const p=el('corrected'), list=el('changes'), l=w();if(!p||!list)return;
 const corrected=typeof f?.corrected==='string'?f.corrected:typeof f?.natural==='string'?f.natural:'';
 const changes=Array.isArray(f?.changes)?f.changes.filter(x=>x&&typeof x.from==='string'&&typeof x.to==='string'):[];
 p.textContent=corrected||l.waiting;p.classList.toggle('ds-placeholder',!corrected);
 el('natural')?.remove();
 if(corrected&&typeof f?.natural==='string'&&f.natural.trim()&&f.natural.trim()!==corrected.trim()){
  const detail=document.createElement('details'),heading=document.createElement('summary'),value=document.createElement('p');
  detail.id='ds-natural';heading.textContent=({ar:'طريقة طبيعية تقولها',en:'A natural way to say it',bn:'স্বাভাবিকভাবে বলার একটি উপায়',hi:'कहने का एक स्वाभाविक तरीका'}[LANG]||'A natural way to say it');
  value.textContent=f.natural;value.dir='ltr';value.lang='en';detail.append(heading,value);p.after(detail);
 }
 const note=el('limited');if(note){note.hidden=!f?.offline;note.textContent=f?.offline?offlineCopy():'';}
 p.dir=corrected&&!f?.offline?'ltr':'auto';
 if(corrected)p.lang='en';else p.removeAttribute('lang');updatePractice(f?.offline?'':corrected);
 const box=el('chunks');
 if(box){
   box.replaceChildren();
   const phrases=corrected?compactPhrases(f?.phrases):[];
   box.hidden=!phrases.length;
   if(phrases.length){
     const label=document.createElement('h3');label.textContent=chunkTitle();box.append(label);
     for(const {phrase,meaning,example} of phrases){
       const r=document.createElement('div'),word=document.createElement('strong'),gloss=document.createElement('span');
       r.className='ds-chunk';word.dir='ltr';word.lang='en';word.textContent=phrase;gloss.dir='auto';gloss.textContent=meaning;
       r.append(word,gloss);
       if(example){const ex=document.createElement('p');ex.className='ds-phrase-example';ex.dir='ltr';ex.lang='en';ex.textContent=example;r.append(ex);}
       box.append(r);
     }
   }
 }
 list.replaceChildren();
 if(!corrected||!changes.length){
   const t=document.createElement('p');t.className='ds-placeholder';
   t.textContent=corrected?l.none:l.editsBlank;list.append(t);return;
 }
 let explained=0;
 for(const entry of changes){
   const row=document.createElement('div');row.className='ds-change';
   const tag=document.createElement('span');tag.className='ds-type';tag.textContent=l[entry.kind]||'';
   const a=document.createElement('span'),b=document.createElement('strong'),arrow=document.createElement('span');
   a.dir='auto';a.className='ds-from';a.textContent=entry.from;
   b.dir='auto';b.textContent=entry.to;
   arrow.textContent='→';arrow.setAttribute('aria-hidden','true');
   const detail=document.createElement('div');detail.className='ds-pair';detail.dir='ltr';
   detail.append(a,arrow,b);row.append(tag,detail);
   if(typeof entry.why==='string'&&entry.why.trim()&&explained<2){
    explained++;const why=document.createElement('p');why.className='ds-why';why.dir='auto';why.textContent=entry.why;row.append(why);
   }
   list.append(row);
 }
}
function busy(isBusy){
 const b=el('go'),c=el('corrected');
 if(b)b.disabled=isBusy;
 if(c)c.setAttribute('aria-busy',String(isBusy));
}
function storeDraft(){
 const field=el('source');if(!field||viewDay!==dateKey())return;
 const original=field.value, feedback=currentFeedback(original.trim());
 state.draft={value:original,date:dateKey(),feedback};
 if(!persist())announce(w().error);
}
function schedule(){
 clearTimeout(timer);
 if(!automatic||composing||!el('source')||viewDay!==dateKey()||document.hidden)return;
 const text=el('source').value.trim();
 if(text.length<12||text.length>limit||currentFeedback(text))return;
 timer=setTimeout(()=>correct(false),Math.max(delay,gap-(Date.now()-lastSent)));
}
const geminiWords={
    'أصحى':'wake up','بصحى':'wake up','استيقظ':'wake up','اصحى':'wake up','أروح':'go','بروح':'go','اروح':'go','ذهبت':'went','رحت':'went',
    'الشغل':'work','العمل':'work','البيت':'home','أشرب':'drink','شربت':'drank','قهوة':'coffee','شاي':'tea','فطور':'breakfast','فطار':'breakfast',
    'غداء':'lunch','عشاء':'dinner','أكلت':'ate','باكل':'eat','متأخر':'late','بدري':'early','تعبان':'tired','سعيد':'happy','زعلان':'upset',
    'مبسوط':'happy','صاحبي':'my friend','أصحابي':'my friends','أهلي':'my family','أنام':'sleep','نمت':'slept','المطار':'the airport',
    'الفندق':'the hotel','الشارع':'the street','المكتب':'the office','سيارة':'car','عربية':'car','باص':'bus','أتوبيس':'bus','تليفون':'phone',
    'موبايل':'phone','مشكلة':'problem','اجتماع':'meeting','المدير':'the manager','الزبون':'the customer','السوق':'the market','الجامعة':'university',
    'المدرسة':'school','بذاكر':'study','ذاكرت':'studied','بقرأ':'read','قرأت':'read','بكتب':'write','كتبت':'wrote','أطبخ':'cook','طبخت':'cooked',
    'الجو':'the weather','حر':'hot','برد':'cold','جميل':'nice','زحمة':'crowded','كتير':'a lot','شوية':'a little','إمبارح':'yesterday','النهارده':'today',
    'بكرة':'tomorrow','دايما':'always','أحيانا':'sometimes','بسرعة':'quickly','بعدين':'then','عشان':'because','بس':'but','مع':'with',
    'অফিসে যাই':'go to the office','কাজ':'work','বাড়ি':'home','চা':'tea','কফি':'coffee','সকালের নাস্তা':'breakfast','ঘুমাই':'sleep','বন্ধু':'friend',
    'ऑफिस जाता हूँ':'go to the office','काम':'work','घर':'home','चाय':'tea','कॉफ़ी':'coffee','नाश्ता':'breakfast','सोता हूँ':'sleep','दोस्त':'friend'
};
function offlineHints(text){
 if(!/[A-Za-z]/.test(text))return null;
 const changes=[];
 // Keep the offline mode conservative: translate familiar nouns only; don't force tenses or rewrite intent.
 const supported=new Set(['قهوة','شاي','فطور','فطار','غداء','عشاء','البيت','الشغل','صاحبي','أهلي','المطار','الفندق','المكتب','اجتماع','الجامعة','المدرسة','কাজ','চা','কফি','काम','चाय','कॉफ़ी']);
 const corrected=text.replace(/[\p{Script=Arabic}\p{Script=Bengali}\p{Script=Devanagari}\p{M}]+/gu,word=>{
   if(!supported.has(word)||!Object.hasOwn(geminiWords,word))return word;
   const to=geminiWords[word]; if(!changes.some(x=>x.from===word))changes.push({kind:'translation',from:word,to});
   return to;
 });
 return changes.length?{corrected,changes:changes.slice(0,8),phrases:[],offline:true}:null;
}
const offlineCopy=()=>({ar:'التصحيح الكامل مش متاح دلوقتي. دي مساعدة جزئية للكلمات المعروفة، مش تصحيح للنص كله.',en:'Full correction is unavailable. These are partial word suggestions, not a full correction.',bn:'সম্পূর্ণ সংশোধন এখন সম্ভব নয়। এগুলো শুধু কিছু শব্দের পরামর্শ।',hi:'पूरा सुधार अभी उपलब्ध नहीं है। ये सिर्फ़ कुछ शब्दों के सुझाव हैं।'}[LANG]||'Partial word suggestions only.');

async function correct(manual=true){
 if(!manual&&(!automatic||document.hidden||composing))return;
 const field=el('source');if(!field||viewDay!==dateKey())return;
 const text=field.value.trim(), l=w(), lang=LANG in langs?LANG:'en';
 if(!text){if(manual)announce(l.empty);return;}
 if(text.length>limit){if(manual)announce(l.long);return;}
 const existing=currentFeedback(text);
 if(existing&&!existing.offline&&(!manual||existing.schemaVersion===2)){display(existing);announce(l.ready);return;}
 const base=endpoint();if(!base){if(manual)announce(l.retry);return;}
 if(active?.text===text)return;
 clearWork();
 const request={ctrl:new AbortController(),text};
 active=request;lastSent=Date.now();
 busy(true);announce(l.pause);storeDraft();
 const timeout=setTimeout(()=>request.ctrl.abort(),50000);
 try{
   const response=await fetch(base+'/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,locale:lang}),signal:request.ctrl.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'});
   if(!response.ok)throw Object.assign(Error('request'),{status:response.status});
   const output=cleanResult(await response.json());
   if(active!==request||el('source')!==field||field.value.trim()!==text)return;
   state.draft={date:dateKey(),value:field.value,feedback:output};
   const ok=persist();display(output);announce(ok?l.ready:l.error);
 }catch(e){
   if(active!==request)return;
   if(e.status===429){automatic=false;const toggle=el('auto');if(toggle)toggle.checked=false;}
   const partial=manual&&field.value.trim()===text?offlineHints(text):null;
   if(partial){state.draft={date:dateKey(),value:field.value,feedback:partial};persist();display(partial);announce(offlineCopy());}
   else announce(e.status===429?l.quota:l.retry);
 }finally{
   clearTimeout(timeout);
   if(active===request){active=null;busy(false);}
 }
}
function previousGuided(){
 const g=state.guided;if(!Array.isArray(g?.rows))return '';
 const value=g.rows.filter(x=>typeof x==='string').map(x=>x.trim()).filter(Boolean).join('\n');
 return value&&value!==g.applied?value:'';
}
function savedMarkup(today,open=false){
 const l=w(),old=Object.values(legacyDays),dates=Object.keys(state.entries).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)).sort().reverse();
 return '<details class="ds-history"'+(open?' open':'')+'><summary>'+l.history+' <span>'+new Intl.NumberFormat(LOC()).format(dates.length)+' / 30</span></summary><div class="ds-dates">'+((dates.length||old.length)?dates.map(d=>'<button type="button" data-ds-day="'+d+'">'+esc(localDate(d))+(d===today?' · '+l.day:'')+'</button>').join('')+old.map(e=>'<button type="button" data-ds-day="legacy-'+e.slot+'">'+esc(legacyLabel(e))+'</button>').join(''):'<p>'+l.notYet+'</p>')+'</div></details>';
}
const journalDesign={
 ar:['يومك النهارده يبقى تدريب الكلام بكرة.','يومي','بروفة بكرة','مذكراتي','احكي عن يومك','أمثلة للتدريب','جرّب توصف يومك في جملتين، وبعد التصحيح اختار تعبيرًا للبروفة.','مكالمة شغل','موقف يومي','لغة الشرح','المذكرة اليومية','تحميل البروفة…','البروفة ما فتحتش. جرّب تعيد فتح القسم.'],
 en:['Turn today’s journal into tomorrow’s speaking practice.','My day','Tomorrow’s rehearsal','My journal','Tell me about your day','Practice examples','Try describing your day in two sentences, then choose a phrase for rehearsal after feedback.','A call at work','An everyday moment','Explanation language','Daily journal','Loading rehearsal…','Could not open rehearsal. Try reopening the journal.'],
 bn:['আজকের ডায়েরি হোক আগামীকালের বলার অনুশীলন।','আমার দিন','আগামীকালের অনুশীলন','আমার ডায়েরি','আপনার দিনের কথা বলুন','অনুশীলনের উদাহরণ','দুই বাক্যে আপনার দিনের কথা বলুন, তারপর সংশোধন দেখে অনুশীলনের জন্য একটি বাক্যাংশ বাছুন।','কাজের ফোনকল','দৈনন্দিন ঘটনা','ব্যাখ্যার ভাষা','দৈনিক ডায়েরি','অনুশীলন লোড হচ্ছে…','অনুশীলন খোলেনি। আবার ডায়েরি খুলে দেখুন।'],
 hi:['आज की डायरी से कल बोलने का अभ्यास करें।','मेरा दिन','कल का अभ्यास','मेरी डायरी','अपने दिन के बारे में बताइए','अभ्यास के उदाहरण','दो वाक्यों में अपने दिन के बारे में बताइए, फिर सुधार देखकर अभ्यास के लिए एक वाक्यांश चुनिए।','काम की फ़ोन कॉल','रोज़मर्रा का एक पल','समझाने की भाषा','दैनिक डायरी','अभ्यास लोड हो रहा है…','अभ्यास नहीं खुला। डायरी दोबारा खोलें।']
};
function render(day=dateKey()){
 releaseRehearsal?.();releaseRehearsal=null;
 releaseMixedMic?.();releaseMixedMic=null;mountCurrentMixed=null;
 clearWork();pauseHuman();stopGuideVoice();if(practice.capture)stopCapture(!practice.capture.capture);composing=false;
 const today=dateKey(), l=w(), past=day!==today, old=legacyDays[day];
 viewDay=day;
 const found=initial(day), number=new Intl.NumberFormat(LOC()), ui=journalDesign[LANG]||journalDesign.en;
 const badge=(i)=>'<span class="ds-step" aria-hidden="true">'+number.format(i)+'</span>';
 const head=(i,key,id='')=>'<div class="ds-label">'+badge(i)+'<h2'+(id?' id="'+id+'"':'')+'>'+l[key]+'</h2></div>';
 const status='<span role="status" class="ds-status" id="ds-status"></span>';
 const tabs=['day','review','archive'];
 const opts=[['ar','العربية'],['en','English'],['bn','বাংলা'],['hi','हिन्दी']].map(([code,label])=>'<option value="'+code+'"'+(LANG===code?' selected':'')+'>'+label+'</option>').join('');
 set('<article class="ds ds-journal" dir="'+(LANG==='ar'?'rtl':'ltr')+'"><div class="ds-journal-top"><div class="ds-journal-logo" dir="ltr"><span aria-hidden="true">R</span><b>Mr. Robinho<small>MY ENGLISH JOURNAL</small></b></div><select id="ds-lang" aria-label="'+ui[9]+'">'+opts+'</select></div>'
  +'<header class="card ds-hero"><div class="ds-hero-copy"><div class="ds-date"><time datetime="'+(old?.date||(past&&!old?day:today))+'">'+esc(old?legacyLabel(old):localDate(day))+'</time></div><h1>'+l.name+'</h1><p>'+ui[0]+'</p></div><img src="rb-journal-cover.webp" class="ds-cover" alt="" width="1050" height="700"></header>'
  +'<details class="ds-examples"><summary>'+ui[5]+'</summary><p>'+ui[6]+'</p><small>'+ui[7]+'</small><p lang="en" dir="ltr">I called a guest about their room. I said I would check and call back.</p><small>'+ui[8]+'</small><p lang="en" dir="ltr">I missed the bus. I told my friend I was running late.</p></details>'
  +'<nav class="ds-journal-tabs" aria-label="'+ui[10]+'">'+tabs.map((tab,i)=>'<button type="button" id="ds-tab-'+tab+'" aria-controls="ds-'+tab+'-pane" aria-pressed="'+String(i===0)+'">'+ui[i+1]+'</button>').join('')+'</nav>'
  +'<div class="ds-journal-pane" id="ds-day-pane"><section class="card ds-panel" aria-labelledby="ds-title-src">'+(past?head(1,'src','ds-title-src'):'<h2 id="ds-title-src">'+ui[4]+'</h2>')
  +(past?'':guideMarkup())
  +'<textarea id="ds-source" dir="auto" aria-labelledby="ds-title-src"'+(past?' readonly':' aria-describedby="ds-hint" placeholder="'+esc(l.placeholder)+'"')+' rows="4"></textarea>'
  +(past?'':'<div class="ds-actions"><button class="btn pri ds-primary" type="button" id="ds-go">'+l.go+'</button><label class="ds-toggle"><input type="checkbox" id="ds-auto"> '+l.automatic+'</label></div><p class="ds-privacy">'+l.privacy+'</p>'+status+(previousGuided()?'<button class="ds-text-button" type="button" id="ds-resume">'+l.resume+'</button>':''))
  +'</section><section class="card ds-panel ds-answer">'+head(2,'fix')+'<p id="ds-limited" class="ds-hint" hidden></p><div id="ds-corrected" aria-live="polite"></div><div id="ds-chunks" class="ds-chunks" hidden></div></section>'
  +'<section class="card ds-panel">'+head(3,'edits')+'<div id="ds-changes"></div></section>'
  +'<footer class="ds-foot">'+(past?'<button class="btn pri ds-primary" id="ds-today" type="button">'+l.previous+'</button>':'<span id="ds-save-note">'+l.local+'</span><button class="btn pri ds-primary" id="ds-save" type="button">'+l.save+'</button>')+'</footer>'+(past?'':practiceHTML())
  +'</div><div class="ds-journal-pane" id="ds-review-pane" hidden><section id="ds-rehearsal" class="card ds-panel"><h2>'+ui[2]+'</h2><p role="status" id="ds-review-status">'+ui[11]+'</p></section></div>'
  +'<div class="ds-journal-pane" id="ds-archive-pane" hidden><section class="card ds-panel"><h2>'+ui[3]+'</h2><p class="ds-hint">'+l.local+'</p>'+savedMarkup(today,true)+'</section></div>'
  +'<div class="ds-journal-back"><a href="#library">'+l.back+'</a></div></article>');
 el('lang').onchange=({target})=>{
   if(!['ar','en','bn','hi'].includes(target.value)||target.value===LANG)return;
   const url=new URL(location.href);url.searchParams.set('lang',target.value);location.assign(url.href);
 };
 let activeTab='day';
 for(const tab of tabs)el('tab-'+tab).onclick=()=>{
   if(activeTab===tab)return;
   if(activeTab==='day'){
     releaseMixedMic?.pause?.();pauseHuman();stopGuideVoice();
     if(practice.capture)stopCapture(!practice.capture.capture);
     el('day-pane').querySelectorAll('audio').forEach(audio=>audio.pause());
   }
   if(activeTab==='review')releaseRehearsal?.pause?.();
   activeTab=tab;
   for(const name of tabs){
     el(name+'-pane').hidden=name!==tab;
     el('tab-'+name).setAttribute('aria-pressed',String(name===tab));
   }
 };
 const field=el('source');field.value=found.text;
 const mountMixed=()=>{if(past||document.hidden||releaseMixedMic)return;import(new URL('myday-voice/bridge.mjs?v=hear1',document.baseURI).href).then(({attachDiaryMic})=>{
   if(!isDiary()||document.hidden||releaseMixedMic||!field.isConnected||field!==el('source')||viewDay!==day)return;
   releaseMixedMic?.();releaseMixedMic=attachDiaryMic({field,locale:LANG,beforeRecord(){pauseHuman();stopGuideVoice();if(practice.capture)stopCapture(!practice.capture.capture);},
   addLocal(text){
     const value=[field.value.trim(),text].filter(Boolean).join('\n');
     if(viewDay!==dateKey()||!field.isConnected)return 'day';
     if(value.length>limit)return 'limit';
     // The existing Input listener schedules network correction. A voice insert is local-only.
     field.value=value;automatic=false;el('auto').checked=false;clearWork();busy(false);
     const feedback=currentFeedback(value.trim());
     state.draft={value,date:dateKey(),feedback};
     display(feedback);return persist()?'saved':'storage';
   }});
 }).catch(()=>{});};
 mountCurrentMixed=past?null:mountMixed;mountCurrentMixed?.();
 wirePractice();display(found.feedback);
 const rehearsal=el('rehearsal');
 if(rehearsal)import(new URL('myday-voice/rehearsal.mjs?v=hear1',document.baseURI).href).then(({attachRehearsal})=>{
   if(!isDiary()||!rehearsal.isConnected||rehearsal!==el('rehearsal'))return;
   releaseRehearsal=attachRehearsal(rehearsal,LANG);
 }).catch(()=>{const notice=el('review-status');if(notice&&rehearsal.isConnected)notice.textContent=ui[12];});
 document.querySelectorAll('[data-ds-day]').forEach(b=>b.onclick=()=>render(b.dataset.dsDay));
 if(past){el('today').onclick=()=>render();return;}
 if(field.value.trim()&&field.value.trim()===state.entries[today]?.text)el('save-note').textContent=l.saved+' '+localDate(today);
 el('auto').checked=automatic;
 el('auto').onchange=()=>{
   automatic=el('auto').checked;
   if(automatic){announce(l.on);schedule();}
   else{clearWork();busy(false);announce(l.off);}
 };
 field.oncompositionstart=()=>{composing=true;clearTimeout(timer);};
 field.oncompositionend=()=>{composing=false;storeDraft();schedule();};
 field.oninput=()=>{
   const value=field.value.trim(), had=!!active;
   if(active&&active.text!==value){clearWork();busy(false);}
   storeDraft();display(currentFeedback(value));
   if(had&&!active)announce(l.updating);
   schedule();
 };
 el('go').onclick=()=>correct(true);
 el('save').onclick=()=>{
   const text=field.value.trim();if(!text){announce(l.empty);field.focus();return;}
   const feedback=currentFeedback(text);
   state.entries[today]={text,feedback};
   state.draft={date:today,value:field.value,feedback};
   if(!persist()){announce(l.error);return;}
   const pane=document.querySelector('.ds-history');if(pane){
      pane.outerHTML=savedMarkup(today,true);
      document.querySelectorAll('[data-ds-day]').forEach(b=>b.onclick=()=>render(b.dataset.dsDay));
   }
   el('save-note').textContent=l.saved+' '+localDate(today);
   announce(l.saved+' '+localDate(today));
 };
 const res=el('resume');if(res)res.onclick=()=>{
   const value=previousGuided();if(!value)return;
   const old=field.value.trim();
   if(!old.includes(value))field.value=old?old+'\n'+value:value;
   state.guided.applied=value;
   storeDraft();display(currentFeedback(field.value.trim()));res.hidden=true;announce(l.copied);schedule();
 };
}
const style=document.createElement('style');
style.textContent=
'.ds{--ds-accent:#b9f5dc;--ds-ink:#172b25;--ds-border:rgba(117,144,139,.27);--ds-calm:#32896c;max-width:720px;margin:0 auto;padding:clamp(6px,2.4vw,22px) 0 28px;display:grid;gap:12px;font-size:1rem}.ds *{box-sizing:border-box}.ds [hidden]{display:none!important}.ds-top{display:flex;align-items:start;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:.87rem}.ds-top a{text-decoration:none;font-weight:600}.ds-hero{padding:clamp(12px,3.7vw,30px) 2px 16px;border-bottom:1px solid var(--ds-border);margin-bottom:2px}.ds-hero h1{font-size:clamp(2.05rem,7.7vw,3.35rem);line-height:1.12;letter-spacing:-.035em;margin:9px 0 6px}.ds-hero p{margin:0;opacity:.78}.ds-date{display:flex;align-items:center;gap:8px;flex-wrap:wrap;opacity:.9;font-size:.87rem}.ds-date span,.ds-step,.ds-type{border:1px solid var(--ds-border);background:rgba(85,155,133,.10);border-radius:999px;padding:.15rem .6rem;white-space:nowrap;font-size:.78rem}.ds-panel{border:1px solid var(--ds-border);border-radius:19px;padding:clamp(14px,3.6vw,22px);min-width:0;background:rgba(117,144,139,.055)}.ds-label{display:flex;gap:9px;align-items:center;margin-bottom:10px}.ds-step{display:grid;place-items:center;width:28px;height:28px;padding:0;font-weight:700}.ds-label h2{font-size:1.12rem;line-height:1.35;margin:0}.ds-hint,.ds-privacy{font-size:.82rem;line-height:1.6;opacity:.76;margin:7px 0 10px}.ds textarea{display:block;width:100%;min-height:126px;border-radius:13px;border:1px solid var(--ds-border);padding:12px;background:rgba(117,144,139,.07);color:inherit;font:inherit;line-height:1.65;resize:vertical}.ds textarea:focus{outline:2px solid var(--ds-calm);outline-offset:2px}.ds-actions,.ds-foot{display:flex;align-items:center;gap:9px 15px;flex-wrap:wrap}.ds-actions{margin-top:11px}.ds button:not(.ds-primary){font:inherit;color:inherit}.ds-primary{border:0;border-radius:11px;background:var(--ds-accent);color:var(--ds-ink);font:inherit;font-weight:700;padding:9px 14px;min-height:43px;cursor:pointer}.ds-primary:disabled{opacity:.55;cursor:progress}.ds-toggle{display:flex;gap:7px;align-items:center;min-height:43px;font-size:.88rem;cursor:pointer}.ds-toggle input{inline-size:1.13rem;block-size:1.13rem;accent-color:var(--ds-calm)}.ds-privacy{margin-bottom:0}.ds-status{font-size:.83rem;display:block;margin-top:6px;color:inherit}.ds-status:empty{display:none}.ds-answer{border-inline-start:3px solid var(--ds-calm)}.ds #ds-corrected{white-space:pre-wrap;overflow-wrap:anywhere;font-size:1.03rem;line-height:1.72;min-height:25px}.ds-placeholder{opacity:.7;font-size:.94rem;margin:0}.ds-change{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start;padding:9px 0;border-top:1px solid var(--ds-border)}.ds-pair{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px;overflow-wrap:anywhere}.ds-from{opacity:.73}.ds-foot{justify-content:space-between;padding-top:5px;color:inherit}.ds-foot span{font-size:.83rem;opacity:.8}.ds-history{max-width:100%;margin-inline-start:auto}.ds-history summary{cursor:pointer;white-space:nowrap}.ds-history summary span{opacity:.7;margin-inline-start:6px}.ds-dates{display:grid;gap:5px;margin-top:7px}.ds-dates button,.ds-text-button{padding:6px 9px;border:1px solid var(--ds-border);background:transparent;border-radius:9px;cursor:pointer;text-align:start}.ds .ds-text-button{margin-top:9px}.ds button:focus-visible,.ds summary:focus-visible,.ds a:focus-visible{outline:2px solid var(--ds-calm);outline-offset:3px}@media(max-width:360px){.ds-change{grid-template-columns:1fr}.ds-primary{padding-inline:11px}.ds-hero h1{font-size:1.9rem}}';
style.textContent+='.ds-chunks{margin-top:.8rem;padding-top:.7rem;border-top:1px solid var(--ds-border);display:grid;gap:5px}.ds-chunks h3{font-size:.85rem;margin:0 0 2px;opacity:.8}.ds-chunk{display:flex;flex-wrap:wrap;gap:3px 9px;font-size:.87rem;align-items:baseline}.ds-chunk strong{font-weight:650}.ds-chunk span{opacity:.8}';
style.textContent+='.ds-win{padding:0 0 .65rem;font-size:.86rem;line-height:1.6}.ds-win summary{cursor:pointer;font-weight:650}.ds-win ol{padding-inline-start:1.3rem;margin:.3rem 0 .2rem}.ds-win kbd{white-space:nowrap;display:inline-block;padding:0 .34rem;border-radius:.3rem;border:1px solid var(--ds-border);font-size:.81rem}';
style.textContent+='.ds-practice.card.daily{margin-top:8px;background:var(--sunbg);border:0;border-radius:22px;padding:clamp(16px,4vw,22px);line-height:1.55}.ds-practice [hidden]{display:none!important}.ds-practice h3{display:flex;gap:.45rem;align-items:center;margin:0;font-size:1.05rem;font-weight:700}.ds-practice .ds-practice-line{margin-top:12px;flex-wrap:nowrap;align-items:center}.ds-practice-prompt{flex:1;min-width:0;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;font-size:1.125rem;font-weight:600}.ds-practice .ib{width:44px;height:44px}.ds-practice-buttons{margin-top:12px}.ds-practice-buttons .btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:44px}.ds-practice-buttons .btn.pri{border-radius:999px;color:#24150e}.ds-practice p{margin:10px 0 0}.ds-practice audio{width:min(100%,380px);display:block;margin-top:8px}.ds-practice-status{font-size:.87rem;margin-top:9px}.ds-practice-status:empty{display:none}';
style.textContent+='.ds{--ds-accent:var(--pri);--ds-ink:var(--ink);--ds-border:var(--line);--ds-calm:var(--pri);max-width:760px}.ds .ds-hero{padding:clamp(16px,5vw,30px);background:var(--soft);border:1px solid var(--line);border-radius:var(--r)}.ds .ds-panel{background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:none}.ds .ds-answer{border-inline-start:3px solid var(--pri)}.ds textarea{background:var(--bg);border-color:var(--line);font-size:16px}.ds .ds-date span,.ds .ds-step,.ds .ds-type{background:var(--soft);border-color:var(--line)}.ds .ds-primary{border-radius:999px}.ds .ds-top{align-items:center}.ds .ds-top a{font-size:.87rem}.ds .ds-hint,.ds .ds-privacy{color:var(--mut);opacity:1}.robinho-store .md-entry{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:0 0 16px;background:var(--soft)}.robinho-store .md-entry h2,.robinho-store .md-entry p{margin:0}.ds #ds-voice-kind{display:block;margin-top:5px;font-size:.74rem}';
style.textContent+='.ds-human{margin-top:12px;border-top:1px solid var(--line);padding-top:10px}.ds-human summary{cursor:pointer;font-weight:700;font-size:.9rem}.ds-human-list{display:grid;gap:6px;margin:8px 0}.ds-human-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.ds-human-row span{text-align:left}.ds-human small{font-size:.72rem}';
style.textContent+='.ds .ds-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:0;padding:0;overflow:hidden}.ds .ds-hero-copy{min-width:0;padding:clamp(17px,4vw,30px)}.ds .ds-hero h1{letter-spacing:normal;font-size:clamp(1.85rem,4.7vw,2.7rem)}.ds .ds-cover{width:100%;height:100%;min-height:190px;max-height:255px;object-fit:cover;display:block}.robinho-store .md-entry-art{width:118px;height:78px;object-fit:cover;border-radius:12px}.robinho-store .md-entry>div{flex:1 1 130px}.robinho-store .md-entry a{flex:none}@media(max-width:500px){.ds .ds-hero{grid-template-columns:1fr}.ds .ds-cover{min-height:0;height:144px;object-position:50% 44%}.robinho-store .md-entry-art{width:88px;height:64px}}';
style.textContent+='.ds #ds-mic-help{margin:.55rem 0}.ds #ds-mic-help summary{cursor:pointer}.ds #ds-load-take{display:block;max-width:100%;margin-top:.35rem}.ds-narrator{display:grid;gap:6px;margin-top:8px}.ds-narrator label{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:.86rem}.ds-narrator select{width:auto;min-height:42px;font-size:16px}.ds-narrator small{font-size:.76rem}.ds-narrator .btn{justify-self:start}';
style.textContent+=`.ds.ds-journal{--d-bg:#102725;--d-paper:#193632;--d-text:#f8f1e2;--d-muted:#bed4cc;--d-gold:#ffd29a;--d-edge:#52766d;--d-deep:#122c27;--ds-accent:var(--d-gold);--ds-ink:var(--d-deep);--ds-border:var(--d-edge);--ds-calm:var(--d-gold);max-width:940px;background:var(--d-bg);color:var(--d-text);color-scheme:dark;padding:clamp(12px,3.5vw,22px);border-radius:24px;gap:10px;line-height:1.65}
.ds-journal .ds-journal-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 5px;min-width:0}
.ds-journal .ds-journal-logo{display:flex;align-items:center;gap:10px;white-space:nowrap;min-width:0}
.ds-journal-logo span{display:grid;place-items:center;inline-size:39px;block-size:39px;border-radius:50%;background:var(--d-gold);color:var(--d-deep);font:700 25px Georgia}
.ds-journal-logo b{font-size:16px;line-height:1.18}.ds-journal-logo small{display:block;font-size:10px;letter-spacing:.13em;color:var(--d-muted)}
.ds-journal .ds-hero{grid-template-columns:1.3fr 1fr;gap:22px;padding:24px;background:linear-gradient(135deg,#21504a,#142c2b);color:var(--d-text);border:1px solid var(--d-edge);border-radius:24px;box-shadow:none;margin:0}
.ds-journal .ds-hero-copy{padding:0}
.ds-journal .ds-hero h1{font-size:clamp(2rem,7vw,3.6rem);line-height:1.18;margin:.24em 0;letter-spacing:normal}
.ds-journal .ds-hero p{opacity:1;font-size:1rem}.ds-journal .ds-date{display:inline-flex;background:#122e28;color:#ffe0b5;border-radius:2em;padding:5px 11px;font-size:.83rem;opacity:1}
.ds-journal .ds-cover{display:block;width:100%;height:auto;min-height:0;max-height:245px;object-fit:cover;object-position:center 44%;border-radius:15px}
.ds-journal .ds-panel,.ds-journal .ds-examples,.ds-journal .ds-practice.card.daily{border:1px solid var(--d-edge);background:var(--d-paper);color:var(--d-text);border-radius:17px;box-shadow:none;padding:17px;margin:0;min-width:0}
.ds-journal .ds-examples{padding-block:5px}.ds-journal summary{cursor:pointer;color:var(--d-muted);padding-block:5px;font-weight:700}
.ds-journal .ds-examples p{margin:.35rem 0 .6rem}.ds-journal .ds-examples p[lang=en]{background:#102825;border-radius:10px;padding:8px 11px}
.ds-journal .ds-journal-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.ds-journal .ds-journal-pane{display:grid;gap:10px;min-width:0}.ds-journal .ds-journal-pane h2{font-size:1.35rem;margin:0 0 .45rem;color:inherit}
.ds-journal .ds-journal-tabs button,.ds-journal #ds-lang,.ds-journal .btn.ghost,.ds-journal .ds-dates button{min-height:44px;font:inherit;color:var(--d-text);background:var(--d-deep);border:1px solid var(--d-edge);border-radius:11px;padding:7px 11px;white-space:normal;line-height:1.4}
.ds-journal .ds-journal-tabs button[aria-pressed=true],.ds-journal .btn.pri{background:var(--d-gold);color:var(--d-deep);border-color:var(--d-gold);font-weight:740;border-radius:11px}
.ds-journal .ds-hint,.ds-journal .ds-privacy,.ds-journal small{color:var(--d-muted)}.ds-journal textarea{background:#102825;color:var(--d-text);border-color:var(--d-edge);font-size:16px}
.ds-journal .ds-mixed-mic h3{color:var(--d-gold);margin:0 0 .16rem;font-size:1.08rem}.ds-journal .ds-mixed-mic button{justify-self:start}.ds-journal audio{max-width:100%}
.ds-journal .ds-history{margin:0}.ds-journal .ds-history summary{white-space:normal}.ds-journal .ds-journal-back a{color:var(--d-gold);text-decoration:underline;text-underline-offset:.2rem}
.ds-journal :focus-visible{outline:2px solid var(--d-gold);outline-offset:3px}
@media(max-width:595px){.ds.ds-journal{padding:12px 0 24px}.ds-journal .ds-hero{grid-template-columns:1fr;gap:11px;padding:15px}.ds-journal .ds-cover{height:clamp(132px,39vw,205px);max-height:205px}.ds-journal .ds-panel,.ds-journal .ds-practice.card.daily{padding:13px}.ds-journal .ds-journal-tabs button{padding-inline:6px}.ds-journal .ds-journal-logo b{font-size:15px}.ds-journal-logo small{font-size:9px}}`;
style.textContent+='.ds-journal .ds-voice-language{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}.ds-journal .ds-voice-language select{font:inherit;color:inherit;background:var(--d-deep);border:1px solid var(--d-edge);border-radius:8px;padding:.35rem;min-height:44px}.ds-journal .ds-why,.ds-journal .ds-phrase-example{color:var(--d-muted);margin:0;font-size:.86rem;overflow-wrap:anywhere}.ds-journal .ds-why{grid-column:1/-1}.ds-journal .ds-phrase-example{flex:1 0 100%;text-align:left}';
document.head.append(style);
V.diary=V.myday=()=>{
 const params=new URL(location.href).searchParams;
 if(params.get('journalLayout')==='classic'){render();return;}
 const journal=new URL('my-day/',document.baseURI);
 if(['ar','en','bn','hi'].includes(LANG))journal.searchParams.set('lang',LANG);
 location.replace(journal.href);
};
if(!document.currentScript?.hasAttribute('data-omit-library-mini')){
const lib=V.library;
V.library=async(...args)=>{
 await lib(...args);
 const title=document.querySelector('#main .store-intro')||document.querySelector('#main h1');
 if(!location.hash.startsWith('#library')||!title||document.querySelector('.md-entry'))return;
 const l=w();title.insertAdjacentHTML('afterend','<section class="card md-entry"><img src="rb-journal-cover.webp" class="md-entry-art" alt="" loading="lazy" width="1050" height="700"><div><h2>'+l.name+'</h2><p class="mut">'+l.lead+'</p></div><a class="btn pri" href="#myday">'+({ar:'افتح المذكرة',en:'Open journal',bn:'ডায়েরি খুলুন',hi:'डायरी खोलें'}[LANG]||'Open journal')+'</a></section>');
};
}
window.addEventListener('hashchange',()=>{if(!isDiary()){releaseRehearsal?.();releaseRehearsal=null;releaseMixedMic?.();releaseMixedMic=null;mountCurrentMixed=null;clearWork();automatic=false;pauseHuman(true);stopGuideVoice();stopCapture(true);forgetTake();practice.target='';}});
window.addEventListener('pagehide',()=>{releaseRehearsal?.pause?.();releaseMixedMic?.();releaseMixedMic=null;clearWork();automatic=false;pauseHuman(true);stopGuideVoice();stopCapture(true);forgetTake();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseMixedMic?.visibility?.();releaseRehearsal?.visibility?.();clearTimeout(timer);timer=0;pauseHuman();stopGuideVoice();if(practice.capture)stopCapture(!practice.capture.capture);}else if(isDiary())mountCurrentMixed?.();});
window.addEventListener('pageshow',()=>{if(isDiary())mountCurrentMixed?.();});
/* index.html brings this file before it opens #library or #diary (rbNeeds): then there is nothing to draw again */
if(typeof rbNeeds==='undefined'&&(isDiary()||location.hash.startsWith('#library')))window.setTimeout(()=>{if(isDiary()||location.hash.startsWith('#library')){const route=isDiary()?V.diary:V.library;route();}},0);
})();

