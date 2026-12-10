# C1 lessons (original content): units 6–7 gaps.
from advanced_kit import L2, mc, gap

C1b = []
add = C1b.append

add(L2('C1.6.1', 'التفاوض للوصول إلى اتفاق', 'চুক্তিতে পৌঁছাতে দর-কষাকষি', 'Negotiating',
"""## هدف الدرس
أفاوض باحتراف: أقدّم عرض، وأتنازل بذكاء، وأوصل لاتفاق يرضي الطرفين.

## مراحل التفاوض
1. **الافتتاح:** **We're keen to find a solution that works for both of us.**
2. **العرض:** **We're prepared to offer… / Our proposal is…**
3. **الاستكشاف:** **What would it take to…? / How flexible are you on…?**
4. **التنازل المشروط:** **If you could commit to 50 rooms, we could lower the rate to…**
5. **الإغلاق:** **So, to confirm, we've agreed on… / Shall we put that in writing?**

## الرفض بلطف
- **I'm afraid that's not something we can agree to.**
- **That's a little higher than we expected.**
- **I'd need to check with my manager.**

## قاعدة ذهبية
ما تتنازلش من غير مقابل: **If…, then…** = «لو انتوا عملتوا كذا، احنا نعمل كذا».

💡 الأسئلة المفتوحة بتكشف الأولويات: **What's most important to you in this deal?**""",
"""## পাঠের লক্ষ্য
পেশাদারভাবে দর-কষাকষি করতে পারব: প্রস্তাব দেওয়া, বুদ্ধি করে ছাড় দেওয়া আর দুই পক্ষের সন্তুষ্টির চুক্তিতে পৌঁছানো।

## দর-কষাকষির ধাপ
1. **শুরু:** **We're keen to find a solution that works for both of us.** = আমরা দুই পক্ষের জন্য কাজ করে এমন সমাধান চাই।
2. **প্রস্তাব:** **We're prepared to offer… / Our proposal is…**
3. **খোঁজ নেওয়া:** **What would it take to…? / How flexible are you on…?** = … নিয়ে আপনারা কতটা নমনীয়?
4. **শর্তসাপেক্ষ ছাড়:** **If you could commit to 50 rooms, we could lower the rate to…**
5. **সমাপ্তি:** **So, to confirm, we've agreed on… / Shall we put that in writing?**

## ভদ্রভাবে না বলা
- **I'm afraid that's not something we can agree to.**
- **That's a little higher than we expected.** = এটা আমাদের প্রত্যাশার চেয়ে একটু বেশি।
- **I'd need to check with my manager.**

## সোনালি নিয়ম
বিনিময়ে কিছু না পেয়ে ছাড় দেবেন না: **If…, then…** = «আপনারা এটা করলে, আমরা ওটা করব»।

💡 খোলা প্রশ্ন অগ্রাধিকার বের করে আনে: **What's most important to you in this deal?** বাজারে দামাদামির অভ্যাস কাজে লাগবে, শুধু ভাষাটা ভদ্র রাখুন।""",
[('negotiate', 'يتفاوض', 'দর-কষাকষি করা'), ('keen', 'حريص', 'আগ্রহী'), ('proposal', 'عرض', 'প্রস্তাব'), ('flexible', 'مرن', 'নমনীয়'), ('commit to', 'يلتزم بـ', 'প্রতিশ্রুতি দেওয়া'), ('rate', 'سعر / تعرفة', 'দর / রেট'), ('concession', 'تنازل', 'ছাড়'), ('win-win', 'مكسب للطرفين', 'দুই পক্ষেরই লাভ'), ('put in writing', 'يكتب رسميًا', 'লিখিতভাবে রাখা'), ('terms', 'شروط', 'শর্তাবলি')],
[('Agent', "We'd like 40 rooms for our tour groups next season, but your rate is too high."), ('Sales', "We're keen to find a solution that works for both of us. How flexible are you on dates?"), ('Agent', 'We could avoid the peak weeks in December.'), ('Sales', 'In that case, if you could commit to 40 rooms for six months, we could lower the rate by 12%.'), ('Agent', "That's still a little higher than we expected. What about breakfast?"), ('Sales', "If we include breakfast, we'd need payment 30 days in advance. Shall we put that in writing?")],
["We're keen to find a solution that works for both of us.", 'How flexible are you on dates?', 'If you could commit to…, we could…', "That's a little higher than we expected.", "I'm afraid that's not something we can agree to.", 'Shall we put that in writing?'],
[mc('The golden rule of negotiation is…', 'never give something without getting something', 'always say yes quickly', 'never ask questions', why=('تنازل مقابل تنازل.', 'ছাড়ের বিনিময়ে ছাড়।')),
 mc('"How ___ are you on the price?" (open to change)', 'flexible', 'flexibility', 'flex', why=('صفة: flexible.', 'বিশেষণ: flexible।')),
 gap('If you could ___ to 50 rooms, we could lower the rate.', ['commit'], why=('commit to = يلتزم.', 'commit to = প্রতিশ্রুতি দেওয়া।')),
 mc('Which is the most polite way to refuse?', "I'm afraid that's not something we can agree to.", 'No. Never.', "That's a stupid offer.", why=('رفض مهذب.', 'ভদ্র অস্বীকৃতি।')),
 mc('"Let\'s put it in writing" means…', 'make it an official written agreement', 'write a story', 'send a text message to a friend', why=('اتفاق مكتوب رسمي.', 'আনুষ্ঠানিক লিখিত চুক্তি।'))],
('speak', 'Role-play a negotiation with a travel agent who wants a lower room rate. Open positively, ask an open question, make one conditional concession, refuse one request politely and close the deal.',
 'مثّل تفاوض مع وكيل سفر عايز سعر أقل للأوض. افتح بإيجابية، واسأل سؤال مفتوح، واعمل تنازل مشروط، وارفض طلب بأدب، واقفل الاتفاق.',
 'কম রুম রেট চাওয়া একজন ট্রাভেল এজেন্টের সাথে দর-কষাকষির রোল-প্লে করুন। ইতিবাচকভাবে শুরু করুন, একটি খোলা প্রশ্ন করুন, শর্তসাপেক্ষে একটি ছাড় দিন, একটি অনুরোধ ভদ্রভাবে না করুন আর চুক্তি চূড়ান্ত করুন।')))

add(L2('C1.6.2', 'إدارة الاجتماع وتوزيع الكلام', 'মিটিং পরিচালনা ও সবাইকে কথা বলার সুযোগ', 'Leading meetings',
"""## هدف الدرس
أدير اجتماع بكفاءة: أفتح، وأوزّع الكلام، وأرجّع النقاش لمساره، وأقفل بقرارات.

## الافتتاح
- **Thanks for coming. The aim of today's meeting is to…**
- **We've got three items on the agenda.**

## توزيع الكلام
- **Sara, what's your view on this?**
- **Let's hear from someone who hasn't spoken yet.**
- **Hold that thought, Omar. We'll come back to it.**

## إرجاع النقاش لمساره
- **That's a good point, but it's slightly off topic. Could we park it for now?**
- **Let's get back to the main issue.**

## التلخيص والقرارات
- **So, to sum up, we've agreed that…**
- **Who's going to take care of…? / By when?**
- **Let's follow up next Tuesday.**

💡 الاجتماع الناجح بيخلص بـ **مين هيعمل إيه وإمتى** (action points)، مش بس كلام.""",
"""## পাঠের লক্ষ্য
দক্ষতার সাথে মিটিং পরিচালনা করতে পারব: শুরু করা, সবাইকে কথার সুযোগ দেওয়া, আলোচনা পথে ফেরানো আর সিদ্ধান্ত দিয়ে শেষ করা।

## শুরু
- **Thanks for coming. The aim of today's meeting is to…** = আসার জন্য ধন্যবাদ। আজকের মিটিংয়ের উদ্দেশ্য…
- **We've got three items on the agenda.** = আলোচ্যসূচিতে তিনটি বিষয় আছে।

## কথা বলার সুযোগ ভাগ করা
- **Sara, what's your view on this?**
- **Let's hear from someone who hasn't spoken yet.** = যিনি এখনো বলেননি, তাঁর কথা শুনি।
- **Hold that thought, Omar. We'll come back to it.** = ওমর, কথাটা মনে রাখুন, পরে আসছি।

## আলোচনা পথে ফেরানো
- **That's a good point, but it's slightly off topic. Could we park it for now?** = ভালো কথা, তবে একটু প্রসঙ্গের বাইরে; আপাতত তুলে রাখি?
- **Let's get back to the main issue.**

## সারসংক্ষেপ ও সিদ্ধান্ত
- **So, to sum up, we've agreed that…**
- **Who's going to take care of…? / By when?**
- **Let's follow up next Tuesday.**

💡 সফল মিটিং শেষ হয় **কে কী করবে আর কবে** (action points) দিয়ে, শুধু কথা দিয়ে নয়।""",
[('agenda', 'جدول الأعمال', 'আলোচ্যসূচি'), ('item', 'بند', 'বিষয় / দফা'), ('aim', 'هدف', 'উদ্দেশ্য'), ('view', 'رأي', 'মত'), ('off topic', 'خارج الموضوع', 'প্রসঙ্গের বাইরে'), ('park (an idea)', 'يؤجل فكرة', 'আপাতত তুলে রাখা'), ('action point', 'مهمة مطلوبة', 'করণীয় কাজ'), ('follow up', 'يتابع', 'পরে খোঁজ নেওয়া'), ('deadline', 'موعد نهائي', 'শেষ সময়সীমা'), ('chair', 'يرأس', 'সভাপতিত্ব করা')],
[('Chair', "Thanks for coming. The aim of today's meeting is to plan the Eid weekend. We've got three items on the agenda."), ('Omar', 'Before we start, can we talk about the new uniforms?'), ('Chair', "That's a good point, but it's slightly off topic. Could we park it for now?"), ('Chair', "Let's hear from someone who hasn't spoken yet. Priya, what's your view on staffing?"), ('Priya', 'We need four extra waiters on Friday and Saturday.'), ('Chair', "So, to sum up: four extra waiters. Who's going to arrange that, and by when? Priya, by Thursday? Great. Let's follow up next Tuesday.")],
["The aim of today's meeting is to…", "We've got three items on the agenda.", "What's your view on this?", "It's slightly off topic. Could we park it?", "Let's get back to the main issue.", "Who's going to take care of it, and by when?"],
[mc('A colleague starts talking about something unrelated. You say:', 'Could we park that for now?', 'Be quiet.', 'I don\'t care.', why=('إرجاع النقاش بلطف.', 'ভদ্রভাবে আলোচনা পথে ফেরানো।')),
 mc('The list of topics for a meeting is the…', 'agenda', 'minutes', 'deadline', why=('agenda = جدول الأعمال.', 'agenda = আলোচ্যসূচি।')),
 gap("Let's ___ from someone who hasn't spoken yet.", ['hear'], why=("Let's hear from…", "Let's hear from…")),
 mc('A good meeting ends with…', 'action points: who, what and when', 'a long silence', 'no decisions', why=('مين هيعمل إيه وإمتى.', 'কে, কী আর কবে।')),
 mc('"Hold that thought" means…', 'remember your idea, we will return to it', 'forget your idea', 'stop working', why=('خليها في بالك، هنرجعلها.', 'মনে রাখুন, পরে ফিরব।'))],
('speak', 'Chair a five-minute meeting (with colleagues or alone, playing all roles) about planning a busy weekend: open, give the floor to others, park one off-topic point, and close with clear action points.',
 'أدِر اجتماع 5 دقايق (مع زملاء أو لوحدك وإنت بتمثل الكل) عن التخطيط لويك إند زحمة: افتح، وادّي الكلمة لغيرك، وأجّل نقطة خارج الموضوع، واقفل بمهام واضحة.',
 'ব্যস্ত একটি সপ্তাহান্তের পরিকল্পনা নিয়ে পাঁচ মিনিটের মিটিং পরিচালনা করুন (সহকর্মীদের সাথে, বা একা সব চরিত্রে): শুরু করুন, অন্যদের বলার সুযোগ দিন, প্রসঙ্গের বাইরের একটি বিষয় তুলে রাখুন, আর স্পষ্ট করণীয় দিয়ে শেষ করুন।')))

add(L2('C1.6.5', 'مراجعة الوحدة 6 + تحدّث: عرض 5 دقائق مع أسئلة', 'ইউনিট ৬ রিভিউ + কথা বলা: প্রশ্নোত্তরসহ ৫ মিনিটের প্রেজেন্টেশন', 'Review: a 5-minute presentation with Q&A',
"""## مراجعة سريعة للوحدة
- التفاوض: If you…, we could… / How flexible are you on…?
- إدارة الاجتماع: agenda, park it, action points
- تعابير الأعمال: touch base, ballpark figure, think outside the box
- العرض المؤثر: hook, signposting, strong close

## مهمة اليوم: عرض 5 دقايق + أسئلة
**موضوع مقترح:** "A new idea to improve guest experience in our hotel"

1. **Hook (30 ثانية):** سؤال أو رقم صادم: **Did you know that 70% of guests never return because of one bad experience?**
2. **الخريطة:** **I'll cover three points: the problem, my idea and the cost.**
3. **النقاط بعلامات طريق:** **Moving on to… / This brings me to…**
4. **الخاتمة:** **To wrap up… / The key message is…**
5. **الأسئلة:** **I'd be happy to take any questions.**

## الرد على الأسئلة الصعبة
- **That's a great question. The short answer is…**
- **I don't have the exact figure, but I'll get back to you.**
- **If I understand correctly, you're asking…**

💡 كرر رسالتك الرئيسية في البداية والنهاية. الجمهور بيفتكر أول حاجة وآخر حاجة.""",
"""## ইউনিটের দ্রুত রিভিউ
- দর-কষাকষি: If you…, we could… / How flexible are you on…?
- মিটিং পরিচালনা: agenda, park it, action points
- ব্যবসার বাগধারা: touch base, ballpark figure, think outside the box
- প্রভাবশালী প্রেজেন্টেশন: hook, signposting, জোরালো সমাপ্তি

## আজকের কাজ: ৫ মিনিটের প্রেজেন্টেশন + প্রশ্নোত্তর
**প্রস্তাবিত বিষয়:** "A new idea to improve guest experience in our hotel"

1. **হুক (৩০ সেকেন্ড):** একটি প্রশ্ন বা চমকে দেওয়া সংখ্যা: **Did you know that 70% of guests never return because of one bad experience?**
2. **মানচিত্র:** **I'll cover three points: the problem, my idea and the cost.**
3. **সাইনপোস্ট দিয়ে বিষয়গুলো:** **Moving on to… / This brings me to…**
4. **সমাপ্তি:** **To wrap up… / The key message is…**
5. **প্রশ্ন:** **I'd be happy to take any questions.**

## কঠিন প্রশ্নের জবাব
- **That's a great question. The short answer is…**
- **I don't have the exact figure, but I'll get back to you.** = সঠিক সংখ্যাটা এখন নেই, পরে জানাব।
- **If I understand correctly, you're asking…**

💡 মূল বার্তাটা শুরুতে আর শেষে দুবার বলুন। দর্শক প্রথম আর শেষ কথাটাই মনে রাখে।""",
[('hook', 'بداية جذابة', 'আকর্ষণীয় শুরু'), ('signpost', 'علامة انتقال', 'পথনির্দেশক শব্দ'), ('to wrap up', 'للختام', 'শেষ করতে গেলে'), ('key message', 'الرسالة الرئيسية', 'মূল বার্তা'), ('get back to you', 'يرد عليك لاحقًا', 'পরে জানানো'), ('Q&A', 'أسئلة وأجوبة', 'প্রশ্নোত্তর'), ('audience', 'الجمهور', 'দর্শক / শ্রোতা'), ('cover', 'يغطي (نقاط)', '(বিষয়) আলোচনা করা'), ('figure', 'رقم', 'সংখ্যা'), ('guest experience', 'تجربة الضيف', 'অতিথির অভিজ্ঞতা')],
[('Presenter', 'Did you know that 70% of guests never return because of one bad experience?'), ('Presenter', "Today I'll cover three points: the problem, my idea and the cost."), ('Presenter', 'This brings me to my idea: a two-minute welcome call on the first evening of every stay.'), ('Presenter', "To wrap up, the key message is simple: small attention, big loyalty. I'd be happy to take any questions."), ('Manager', 'How much would the extra calls cost us?'), ('Presenter', "That's a great question. The short answer is almost nothing, because reception already has quiet time after 8 p.m. I don't have the exact figure, but I'll get back to you tomorrow.")],
['Did you know that…?', "I'll cover three points.", 'This brings me to…', 'To wrap up, the key message is…', "I'd be happy to take any questions.", "I don't have the exact figure, but I'll get back to you."],
[mc('Which is a good hook?', 'Did you know that 70% of guests never return?', 'Hello, my name is Ali.', 'I am a bit nervous today.', why=('سؤال برقم صادم.', 'চমকে দেওয়া সংখ্যার প্রশ্ন।')),
 mc('"Moving on to my second point" is a…', 'signpost', 'conclusion', 'question', why=('علامة انتقال.', 'পথনির্দেশক বাক্য।')),
 gap("I don't know right now, but I'll get ___ to you.", ['back'], why=('get back to you = أرد عليك.', 'get back to you = পরে জানানো।')),
 mc('Where should you repeat your key message?', 'at the beginning and the end', 'only in the middle', 'never', why=('الأول والآخر.', 'শুরু ও শেষে।')),
 mc('"To wrap up" means…', 'to finish', 'to start', 'to give a present', why=('للختام.', 'শেষ করতে।'))],
('speak', 'Give a five-minute presentation of one idea to improve your workplace: a hook, a map of three points, signposts, a strong close, then answer two difficult questions.',
 'قدّم عرض 5 دقايق عن فكرة لتحسين مكان شغلك: خطاف، وخريطة 3 نقاط، وعلامات انتقال، وخاتمة قوية، وبعدين جاوب سؤالين صعبين.',
 'আপনার কর্মস্থল উন্নত করার একটি ধারণা নিয়ে ৫ মিনিটের প্রেজেন্টেশন দিন: হুক, তিন বিষয়ের মানচিত্র, সাইনপোস্ট, জোরালো সমাপ্তি, তারপর দুটি কঠিন প্রশ্নের উত্তর দিন।')))

add(L2('C1.7.5', 'مراجعة الوحدة 7 + تحدّث: ندوة نقاش', 'ইউনিট ৭ রিভিউ + কথা বলা: আলোচনা সভা', 'Review: a panel discussion',
"""## مراجعة سريعة للوحدة
- مناقشة القضايا المعقدة من زوايا متعددة
- فهم الأخبار وتقييمها
- كشف نقاط ضعف الحجة (مغالطات): تعميم متسرع، رجل القش، إما أبيض أو أسود
- ضبط الأسلوب والسجل اللغوي

## مهمة اليوم: ندوة
**القضية: "Will artificial intelligence replace hotel staff?"**
إنت عضو في ندوة. هتتكلم 2–3 دقايق وترد على عضو تاني.

**عرض الزوايا:**
- **From an economic perspective, …** / **From the guests' point of view, …** / **Ethically speaking, …**

**تقييم حجة غيرك:**
- **That's a sweeping generalisation.** = تعميم متسرع.
- **I'm not sure the evidence supports that.**
- **It's not a simple either/or choice.**

**موقف متوازن:**
- **On balance, I'd argue that…** / **The reality is somewhere in between.**

💡 في الندوة، ابني على كلام غيرك: **Building on what Sara said, …** ده بيبيّن إنك بتسمع وبتفكر.""",
"""## ইউনিটের দ্রুত রিভিউ
- নানা দিক থেকে জটিল বিষয়ের আলোচনা
- খবর বোঝা ও মূল্যায়ন
- যুক্তির দুর্বলতা খোঁজা (ভ্রান্তি): তাড়াহুড়ো সাধারণীকরণ, খড়ের মানুষ, হয়-এটা-নয়-ওটা
- শৈলী ও ভাষার স্তর ঠিক করা

## আজকের কাজ: আলোচনা সভা
**বিষয়: "Will artificial intelligence replace hotel staff?"** (কৃত্রিম বুদ্ধিমত্তা কি হোটেলকর্মীদের জায়গা নিয়ে নেবে?)
আপনি একটি প্যানেলের সদস্য। ২–৩ মিনিট বলবেন এবং আরেক সদস্যের জবাব দেবেন।

**বিভিন্ন দিক তুলে ধরা:**
- **From an economic perspective, …** / **From the guests' point of view, …** / **Ethically speaking, …**

**অন্যের যুক্তির মূল্যায়ন:**
- **That's a sweeping generalisation.** = এটা তাড়াহুড়ো সাধারণীকরণ।
- **I'm not sure the evidence supports that.**
- **It's not a simple either/or choice.** = বিষয়টা শুধু এটা-নয়-ওটা নয়।

**ভারসাম্যপূর্ণ অবস্থান:**
- **On balance, I'd argue that…** / **The reality is somewhere in between.**

💡 প্যানেলে অন্যের কথার উপর ভিত্তি করে বলুন: **Building on what Sara said, …** এতে বোঝা যায় আপনি শুনছেন ও ভাবছেন।""",
[('panel', 'لجنة نقاش', 'প্যানেল'), ('perspective', 'منظور', 'দৃষ্টিকোণ'), ('sweeping generalisation', 'تعميم متسرع', 'ঢালাও সাধারণীকরণ'), ('on balance', 'بعد الموازنة', 'সব দিক বিবেচনায়'), ('ethically', 'أخلاقيًا', 'নৈতিকভাবে'), ('replace', 'يحل محل', 'জায়গা নেওয়া'), ('build on', 'يبني على', '-এর উপর ভিত্তি করে'), ('either/or', 'إما… أو', 'হয় এটা নয় ওটা'), ('automation', 'الأتمتة', 'স্বয়ংক্রিয়করণ'), ('human touch', 'اللمسة الإنسانية', 'মানবিক স্পর্শ')],
[('Moderator', 'Will AI replace hotel staff? Let\'s start with you, Daniel.'), ('Daniel', 'Absolutely. Machines are cheaper, so all hotels will be fully automated in ten years.'), ('Moderator', 'Rania, do you agree?'), ('Rania', "That's a sweeping generalisation. From an economic perspective, yes, some tasks like check-in will be automated."), ('Rania', "But from the guests' point of view, the human touch is the whole point of luxury hospitality."), ('Rania', "So it's not a simple either/or choice. On balance, I'd argue that AI will change jobs rather than replace them.")],
['From an economic perspective, …', "From the guests' point of view, …", "That's a sweeping generalisation.", "It's not a simple either/or choice.", "On balance, I'd argue that…", 'Building on what Sara said, …'],
[mc('"All hotels will be automated" is an example of…', 'a sweeping generalisation', 'a careful conclusion', 'a statistic', why=('تعميم متسرع.', 'ঢালাও সাধারণীকরণ।')),
 mc('"___ balance, I think AI will help staff."', 'On', 'In', 'At', why=('On balance.', 'On balance।')),
 gap('Building ___ what Omar said, I would add that…', ['on'], why=('build on = يبني على.', 'build on = -এর উপর ভিত্তি করে।')),
 mc('Which phrase introduces a different angle?', 'From an ethical perspective, …', 'I totally agree.', 'Thank you very much.', why=('منظور جديد.', 'নতুন দৃষ্টিকোণ।')),
 mc('"It\'s not an either/or choice" means…', 'both options can exist together', 'there is only one answer', 'nobody knows', why=('الاتنين ممكن مع بعض.', 'দুটোই একসাথে থাকতে পারে।'))],
('speak', 'Take part in a panel on "Will AI replace hotel staff?": speak for 2–3 minutes from two perspectives, challenge one weak argument politely, and give a balanced conclusion.',
 'شارك في ندوة عن «هل الذكاء الاصطناعي هيحل محل موظفي الفنادق؟»: اتكلم 2–3 دقايق من منظورين، وانقد حجة ضعيفة بأدب، واختم بموقف متوازن.',
 '«কৃত্রিম বুদ্ধিমত্তা কি হোটেলকর্মীদের জায়গা নেবে?» প্যানেলে অংশ নিন: দুটি দৃষ্টিকোণ থেকে ২–৩ মিনিট বলুন, একটি দুর্বল যুক্তিকে ভদ্রভাবে চ্যালেঞ্জ করুন, আর ভারসাম্যপূর্ণ উপসংহার দিন।')))
