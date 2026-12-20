export const narrationCopy={
 ar:{title:'اسمع النص بصوت طبيعي',select:'اختار الراوي',play:'جهّز القراءة',pause:'ألغِ التجهيز',loading:'جاري تجهيز الصوت. أول مرة بينزّل نموذج الأصوات.',reading:'جاري توليد القراءة',done:'الصوت جاهز. دوس تشغيل لو ما بدأش.',fail:'الصوت الطبيعي ما اشتغلش دلوقتي. جرّب تاني. مش هنشغّل صوت آلي بداله.',empty:'مفيش جزء إنجليزي يتقري. الأصوات دي للإنجليزي فقط.',mixed:'الراوي هيقرا الإنجليزي فقط. النص العربي والتسجيل الأصلي مش هيتغيّروا.',local:'القراءة بتتولّد على جهازك؛ النص مش بيتبعت للخادم.'},
 en:{title:'Hear the text in a natural voice',select:'Choose a narrator',play:'Prepare reading',pause:'Cancel preparation',loading:'Preparing the voice. First use downloads the voice model.',reading:'Generating narration',done:'Audio ready. Press play if it did not start.',fail:'The natural voice is unavailable. Please retry. No device voice will be substituted.',empty:'No English text to read. These voices read English.',mixed:'The narrator reads only the English parts. Your Arabic and original recording remain unchanged.',local:'Speech is generated on your device; your text is not sent to a server.'},
 bn:{title:'স্বাভাবিক কণ্ঠে শুনুন',select:'কণ্ঠ বাছুন',play:'পড়া প্রস্তুত করুন',pause:'বাতিল করুন',loading:'কণ্ঠ প্রস্তুত হচ্ছে। প্রথমবার মডেল ডাউনলোড হবে।',reading:'পড়া তৈরি হচ্ছে',done:'অডিও প্রস্তুত। চালু না হলে প্লে চাপুন।',fail:'কণ্ঠ পাওয়া যাচ্ছে না। আবার চেষ্টা করুন। স্বয়ংক্রিয়ভাবে অন্য কণ্ঠ চলবে না।',empty:'পড়ার মতো ইংরেজি নেই। এই কণ্ঠ শুধু ইংরেজি পড়ে।',mixed:'শুধু ইংরেজি অংশ পড়া হবে। আসল লেখা ও রেকর্ড অপরিবর্তিত।',local:'কণ্ঠ এই ডিভাইসেই তৈরি হয়; লেখা সার্ভারে যায় না।'},
 hi:{title:'स्वाभाविक आवाज़ में सुनें',select:'आवाज़ चुनें',play:'पाठ तैयार करें',pause:'तैयारी रद्द करें',loading:'आवाज़ तैयार हो रही है। पहली बार मॉडल डाउनलोड होगा।',reading:'पाठ की आवाज़ बन रही है',done:'ऑडियो तैयार है। अगर शुरू न हो तो प्ले दबाएँ।',fail:'स्वाभाविक आवाज़ अभी नहीं चली। फिर कोशिश करें। दूसरी आवाज़ अपने-आप नहीं चलेगी।',empty:'पढ़ने के लिए अंग्रेज़ी पाठ नहीं है।',mixed:'केवल अंग्रेज़ी भाग पढ़ा जाएगा। मूल पाठ और रिकॉर्डिंग नहीं बदलेंगे।',local:'आवाज़ इसी डिवाइस पर बनती है; पाठ सर्वर पर नहीं जाता।'}
};
export const narrators={am_santa:'Santa',am_michael:'Michael',af_heart:'Heart'};
export function englishParts(text){
 const clean=text.normalize('NFC').replace(/[^\p{Script=Latin}0-9\s.,!?;:'’"“”()–—-]+/gu,'\u0000');
 const segments=clean.split(/\u0000|\n|(?<=[.!?])\s+/u).map(p=>p.trim()).filter(p=>/[A-Za-z]/.test(p));
 const out=[];
 for(const p of segments){
  let line='';
  for(const word of p.split(/\s+/)){
   if(line.length+word.length>210){if(line)out.push(line);line='';}
   if(word.length>210){out.push(...word.match(/.{1,210}/gu));}
   else line+=(line?' ':'')+word;
  }
  if(line)out.push(line);
 }
 return out;
}
