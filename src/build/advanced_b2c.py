# B2 lessons (original content): units 5–7 gaps.
from advanced_kit import L2, mc, gap

B2c = []
add = B2c.append

add(L2('B2.5.5', 'مراجعة الوحدة 5 + تحدّث: أحل مشكلة ضيف غاضب', 'ইউনিট ৫ রিভিউ + কথা বলা: রাগান্বিত অতিথির সমস্যা সমাধান', 'Review: solving an angry guest\'s problem',
"""## مراجعة سريعة للوحدة
- الإيميل الرسمي: I am writing regarding… / Please do not hesitate to…
- الشكوى: Listen – Apologise – Solve – Thank
- الرد المكتوب: We sincerely apologise… / As a gesture of goodwill…
- المكالمات والاجتماعات: Could you clarify…? / Let's move on to…

## مهمة اليوم: موقف كامل
ضيف غاضب جدًا: الحجز اتلغى غلط، وهو وصل الساعة 2 بالليل مع عيلته.
1. **هدّيه:** **I can see you've had a very long journey. I'm truly sorry.**
2. **افهم المشكلة واسأل:** **Could you tell me the name on the booking?**
3. **اشرح من غير لوم:** **It seems there was a system error.**
4. **حل + تعويض:** **I've found you a family room. As a gesture of goodwill, tonight is free.**
5. **متابعة:** **I'll personally check on you in the morning.**

💡 الصوت الهادي والبطيء بيعدي الهدوء للضيف. وكلمة **personally** بتبيّن إنك مهتم فعلًا.""",
"""## ইউনিটের দ্রুত রিভিউ
- আনুষ্ঠানিক ইমেইল: I am writing regarding… / Please do not hesitate to…
- অভিযোগ: Listen – Apologise – Solve – Thank
- লিখিত উত্তর: We sincerely apologise… / As a gesture of goodwill…
- কল ও মিটিং: Could you clarify…? / Let's move on to…

## আজকের কাজ: একটি পূর্ণ পরিস্থিতি
একজন অতিথি খুব রেগে আছেন: ভুল করে তার বুকিং বাতিল হয়ে গেছে, আর তিনি পরিবার নিয়ে রাত ২টায় পৌঁছেছেন।
1. **শান্ত করুন:** **I can see you've had a very long journey. I'm truly sorry.**
2. **সমস্যা বুঝুন ও প্রশ্ন করুন:** **Could you tell me the name on the booking?**
3. **দোষ না চাপিয়ে ব্যাখ্যা দিন:** **It seems there was a system error.** = মনে হচ্ছে সিস্টেমে ত্রুটি হয়েছিল।
4. **সমাধান + ক্ষতিপূরণ:** **I've found you a family room. As a gesture of goodwill, tonight is free.** = সৌজন্য হিসেবে আজ রাতের ভাড়া লাগবে না।
5. **পরে খোঁজ নেওয়া:** **I'll personally check on you in the morning.**

💡 শান্ত ও ধীর কণ্ঠ অতিথিকেও শান্ত করে। **personally** শব্দটি দেখায় আপনি সত্যিই যত্ন নিচ্ছেন।""",
[('furious', 'غاضب جدًا', 'প্রচণ্ড রাগান্বিত'), ('journey', 'رحلة', 'যাত্রা'), ('cancel', 'يلغي', 'বাতিল করা'), ('system error', 'خطأ في النظام', 'সিস্টেমের ত্রুটি'), ('gesture of goodwill', 'بادرة حسن نية', 'সৌজন্যের নিদর্শন'), ('personally', 'شخصيًا', 'নিজে / ব্যক্তিগতভাবে'), ('check on', 'يطمئن على', 'খোঁজ নেওয়া'), ('sincerely', 'بصدق', 'আন্তরিকভাবে'), ('reassure', 'يطمئن', 'আশ্বস্ত করা'), ('follow up', 'يتابع', 'পরে খোঁজ নেওয়া')],
[('Guest', "It's two in the morning, my kids are exhausted and you say I have no booking?"), ('Night manager', "I can see you've had a very long journey. I'm truly sorry. Could you tell me the name on the booking?"), ('Guest', 'Ahmed Karim. I have the confirmation email right here.'), ('Night manager', 'Thank you. It seems there was a system error. That is not acceptable, and I apologise.'), ('Guest', 'So what now?'), ('Night manager', "I've found you a family room on the third floor. As a gesture of goodwill, tonight is free. I'll personally check on you in the morning.")],
["I can see you've had a very long journey.", "I'm truly sorry.", 'It seems there was a system error.', 'As a gesture of goodwill, tonight is free.', "I'll personally check on you in the morning.", 'We sincerely apologise for this.'],
[mc('Which sentence explains without blaming anyone?', 'It seems there was a system error.', 'You booked the wrong date.', 'My colleague made a mistake.', why=('اشرح من غير لوم.', 'দোষ না চাপিয়ে ব্যাখ্যা।')),
 mc('"As a ___ of goodwill, breakfast is free."', 'gesture', 'gift', 'sign up', why=('a gesture of goodwill.', 'a gesture of goodwill।')),
 gap("I'll ___ check on you in the morning. (myself)", ['personally'], why=('personally = بنفسي.', 'personally = নিজে।')),
 mc('A guest is furious. This means the guest is…', 'very angry', 'very tired', 'very happy', why=('furious = غاضب جدًا.', 'furious = প্রচণ্ড রাগান্বিত।')),
 mc('What helps to calm a guest?', 'speaking slowly and calmly', 'speaking fast and loudly', 'looking at your phone', why=('الهدوء بيعدي.', 'শান্ত ভাব অন্যকেও শান্ত করে।'))],
('speak', 'Role-play the full situation: an angry guest arrives late and the booking is missing. Calm them, ask questions, explain, solve the problem with compensation and promise to follow up.',
 'مثّل الموقف كامل: ضيف غاضب وصل متأخر والحجز مش موجود. هدّيه، واسأل، واشرح، وحل المشكلة بتعويض، ووعده بالمتابعة.',
 'পুরো পরিস্থিতির রোল-প্লে করুন: রাগান্বিত একজন অতিথি দেরিতে এসেছেন আর বুকিং পাওয়া যাচ্ছে না। তাকে শান্ত করুন, প্রশ্ন করুন, ব্যাখ্যা দিন, ক্ষতিপূরণসহ সমাধান দিন এবং পরে খোঁজ নেওয়ার কথা দিন।')))

add(L2('B2.6.5', 'مراجعة الوحدة 6 + تحدّث: أوصف منتجًا أو خدمة بدقة', 'ইউনিট ৬ রিভিউ + কথা বলা: পণ্য বা সেবার নির্ভুল বর্ণনা', 'Review: describing a product or service precisely',
"""## مراجعة سريعة للوحدة
- الجمل الموصولة: The suite, which overlooks the sea, …
- -ing أو to: We recommend booking… / We'd love to welcome…
- المتلازمات: highly recommended, fully equipped, warm welcome
- الكلمات المتشابهة: economic/economical، sensible/sensitive

## مهمة اليوم: قدّم خدمة أو منتج لعميل في دقيقة
مثال: الجناح التنفيذي في فندقك.
1. **ما هو:** **Our Executive Suite, which is on the top floor, is ideal for business travellers.**
2. **المميزات بدقة:** **It is fully equipped with a kitchenette and a spacious work area.**
3. **الفايدة للعميل:** **This means you can work comfortably and save time.**
4. **ميزة مختلفة:** **What makes it unique is the private terrace.**
5. **الدعوة للتصرف:** **I'd highly recommend booking early, as it's very popular.**

💡 الفرق بين الوصف العادي والمقنع: حوّل كل ميزة لفايدة. **free shuttle → you don't have to worry about taxis.**""",
"""## ইউনিটের দ্রুত রিভিউ
- relative clause: The suite, which overlooks the sea, …
- -ing নাকি to: We recommend booking… / We'd love to welcome…
- collocation: highly recommended, fully equipped, warm welcome
- গুলিয়ে ফেলার মতো শব্দ: economic/economical, sensible/sensitive

## আজকের কাজ: এক মিনিটে গ্রাহকের কাছে একটি সেবা বা পণ্য উপস্থাপন করুন
উদাহরণ: আপনার হোটেলের এক্সিকিউটিভ স্যুইট।
1. **এটা কী:** **Our Executive Suite, which is on the top floor, is ideal for business travellers.**
2. **নির্ভুলভাবে সুবিধা:** **It is fully equipped with a kitchenette and a spacious work area.**
3. **গ্রাহকের লাভ:** **This means you can work comfortably and save time.**
4. **আলাদা বৈশিষ্ট্য:** **What makes it unique is the private terrace.**
5. **পদক্ষেপের আহ্বান:** **I'd highly recommend booking early, as it's very popular.**

💡 সাধারণ ও আকর্ষণীয় বর্ণনার পার্থক্য: প্রতিটি বৈশিষ্ট্যকে গ্রাহকের লাভে বদলে দিন। **free shuttle → you don't have to worry about taxis.**""",
[('feature', 'ميزة', 'বৈশিষ্ট্য'), ('benefit', 'فائدة', 'সুবিধা / লাভ'), ('fully equipped', 'مجهز بالكامل', 'সম্পূর্ণ সজ্জিত'), ('spacious', 'واسع', 'প্রশস্ত'), ('unique', 'فريد', 'অনন্য'), ('ideal for', 'مثالي لـ', '-এর জন্য আদর্শ'), ('highly recommend', 'أنصح بشدة', 'জোরালোভাবে সুপারিশ করা'), ('overlook', 'يطل على', 'দিকে মুখ করে থাকা'), ('shuttle', 'نقل مجاني منتظم', 'শাটল গাড়ি'), ('value', 'قيمة', 'মূল্য')],
[('Client', 'Can you tell me about the Executive Suite?'), ('Sales', 'Of course. It is on the top floor and overlooks the whole bay.'), ('Client', "What's included?"), ('Sales', "It's fully equipped with a kitchenette and a spacious desk, so you can work comfortably."), ('Client', 'Is there anything special about it?'), ('Sales', "What makes it unique is the private terrace. I'd highly recommend booking early, as it's very popular.")],
['It is ideal for business travellers.', 'It is fully equipped with a kitchenette.', 'This means you can save time.', 'What makes it unique is…', "I'd highly recommend booking early.", 'The suite, which overlooks the sea, is very popular.'],
[mc('"Free airport shuttle" → which is the BENEFIT?', "You don't have to worry about taxis.", 'There is a shuttle.', 'The airport is big.', why=('الفايدة للعميل.', 'গ্রাহকের লাভ।')),
 mc('The room is fully ___ with a kitchen.', 'equipped', 'equipping', 'equipment', why=('fully equipped.', 'fully equipped।')),
 gap('We recommend ___ (book) early.', ['booking'], why=('recommend + ing.', 'recommend + ing।')),
 mc('The suite, ___ is on the top floor, has a terrace.', 'which', 'who', 'what', why=('جملة موصولة للأشياء: which.', 'জিনিসের relative clause: which।')),
 mc('"What makes it ___ is the view."', 'unique', 'uniquely', 'uniqueness', why=('صفة بعد makes it.', 'makes it-এর পরে বিশেষণ।'))],
('speak', 'Present a product or service you know well (a room, a tour, a phone, a restaurant dish) in one minute: what it is, three features turned into benefits, what makes it unique, and a recommendation.',
 'قدّم منتج أو خدمة تعرفها كويس (أوضة، رحلة، موبايل، طبق) في دقيقة: هو إيه، و3 مميزات متحولة لفوايد، وإيه اللي يميزه، وتوصية.',
 'এক মিনিটে আপনার চেনা একটি পণ্য বা সেবা উপস্থাপন করুন (রুম, ট্যুর, ফোন, খাবারের পদ): এটা কী, লাভে রূপান্তরিত ৩টি বৈশিষ্ট্য, কী এটাকে অনন্য করে, আর একটি সুপারিশ।')))

add(L2('B2.7.3', 'لازم يكون…: التخمين بثقة مناسبة', 'নিশ্চয়ই…: যথাযথ আত্মবিশ্বাসে অনুমান', 'It must be…',
"""## هدف الدرس
أخمّن عن الحاضر بدرجات ثقة مختلفة.

## من الأكيد للمستحيل
- **must** = متأكد إنه صح (95%): **He's been working for 14 hours. He must be tired.**
- **might / may / could** = ممكن (50%): **She isn't answering. She might be in a meeting.**
- **can't** = متأكد إنه غلط: **That can't be Ali. He's in Cairo.**

## مع ing لحاجة بتحصل دلوقتي
- **The lights are on. They must be working late.**
- **He could be driving, so he can't answer.**

## عبارات تانية للتخمين
- **I bet…** = أراهن إن… (عامية)
- **There's no way…** = مستحيل…
- **It looks like / It seems that…**

💡 عكس must في التخمين هو **can't** مش mustn't: **It can't be true!** (mustn't = ممنوع).""",
"""## পাঠের লক্ষ্য
বর্তমান নিয়ে বিভিন্ন মাত্রার আত্মবিশ্বাসে অনুমান করতে পারব।

## নিশ্চিত থেকে অসম্ভব
- **must** = প্রায় নিশ্চিত সত্য (৯৫%): **He's been working for 14 hours. He must be tired.** = ১৪ ঘণ্টা কাজ করছে, নিশ্চয়ই ক্লান্ত।
- **might / may / could** = হতে পারে (৫০%): **She isn't answering. She might be in a meeting.** = ফোন ধরছে না, হয়তো মিটিংয়ে আছে।
- **can't** = নিশ্চিত মিথ্যা: **That can't be Ali. He's in Cairo.** = ও আলী হতেই পারে না, সে কায়রোতে।

## এখন চলছে এমন কিছুর অনুমানে ing
- **The lights are on. They must be working late.** = আলো জ্বলছে, নিশ্চয়ই দেরি পর্যন্ত কাজ করছে।
- **He could be driving, so he can't answer.**

## অনুমানের অন্য বাক্যাংশ
- **I bet…** = বাজি ধরে বলতে পারি… (ঘরোয়া)
- **There's no way…** = কোনোভাবেই না…
- **It looks like / It seems that…** = মনে হচ্ছে…

💡 বাংলার «নিশ্চয়ই» = **must**, «হতেই পারে না» = **can't**। অনুমানে must-এর উল্টো **can't**, mustn't নয়: **It can't be true!** (mustn't মানে নিষেধ)।""",
[('must (guess)', 'لازم يكون (تخمين)', 'নিশ্চয়ই'), ("can't (guess)", 'مستحيل يكون', 'হতেই পারে না'), ('might', 'ممكن', 'হয়তো'), ('could', 'ممكن', 'হতে পারে'), ('I bet', 'أراهن', 'বাজি ধরে বলছি'), ('no way', 'مستحيل', 'কোনোভাবেই না'), ('seem', 'يبدو', 'মনে হওয়া'), ('evidence', 'دليل', 'প্রমাণ'), ('guess', 'يخمّن', 'অনুমান করা'), ('obvious', 'واضح', 'স্পষ্ট')],
[('Lina', "Room 610 hasn't answered the phone all day."), ('Omar', 'They must be out sightseeing. It is a beautiful day.'), ('Lina', 'But the "Do not disturb" sign is on the door.'), ('Omar', 'Hmm. They might be sleeping. They arrived late last night.'), ('Lina', "It's four in the afternoon! They can't be sleeping all day."), ('Omar', "You're right. Let's ask security to check. There's no way we should wait any longer.")],
['He must be tired.', 'She might be in a meeting.', "That can't be true.", 'They must be working late.', 'It looks like it will rain.', 'I bet he forgot.'],
[mc('He has three jobs. He ___ be very busy.', 'must', "can't", 'might not', why=('متأكد إنه صح: must.', 'প্রায় নিশ্চিত: must।')),
 mc('That ___ be Sara. She\'s in London today.', "can't", 'must', "mustn't", why=('متأكد إنه غلط: can\'t.', "নিশ্চিত মিথ্যা: can't।")),
 mc("She isn't at her desk. She ___ be at lunch. (not sure)", 'might', 'must', "can't", why=('مش متأكد: might.', 'নিশ্চিত নই: might।')),
 gap('The lights are off. They must be ___ (sleep).', ['sleeping'], why=('must be + ing لحاجة بتحصل دلوقتي.', 'এখন চলমান কিছু: must be + ing।')),
 mc('The opposite of "It must be true" is…', "It can't be true.", "It mustn't be true.", "It doesn't must be true.", why=('عكس must في التخمين: can\'t.', "অনুমানে must-এর উল্টো can't।"))],
('speak', 'Look at five situations around you (people, noises, a closed shop, a busy street, a ringing phone) and make guesses with must, might/could and can\'t.',
 'بص على 5 مواقف حواليك (ناس، أصوات، محل مقفول، شارع زحمة، تليفون بيرن) وخمّن بـ must وmight/could وcan\'t.',
 'চারপাশের পাঁচটি পরিস্থিতি দেখুন (মানুষ, শব্দ, বন্ধ দোকান, ব্যস্ত রাস্তা, বাজতে থাকা ফোন) আর must, might/could ও can\'t দিয়ে অনুমান করুন।')))

add(L2('B2.7.5', 'مراجعة الوحدة 7 + تحدّث: عرض قصير بالأرقام', 'ইউনিট ৭ রিভিউ + কথা বলা: সংখ্যা দিয়ে ছোট প্রেজেন্টেশন', 'Review: a short presentation with numbers',
"""## مراجعة سريعة للوحدة
- المقارنة: whereas, compared to, twice as many as
- الاتجاهات: rose sharply, fell slightly, remained stable, peaked at
- التخمين: must / might / can't
- التقرير: In summary, the data shows…

## مهمة اليوم: عرض دقيقتين عن نتائج الفندق
| | Q1 | Q2 | Q3 |
| --- | --- | --- | --- |
| Occupancy | 62% | 78% | 91% |
| Guest rating | 4.1 | 4.3 | 4.0 |
| Complaints | 40 | 32 | 55 |

**الهيكل:**
1. **المقدمة:** **Today I'd like to show you our results for the first three quarters.**
2. **الأهم:** **Occupancy rose sharply from 62% to 91%.**
3. **المقارنة:** **Complaints fell in Q2, whereas they increased in Q3.**
4. **التفسير:** **This must be because the hotel was nearly full.**
5. **التوصية والخاتمة:** **I recommend hiring extra staff for the summer. Thank you. Any questions?**

💡 ما تقراش كل رقم. اختار 2–3 أرقام مهمة واشرح **ليه** مهمة.""",
"""## ইউনিটের দ্রুত রিভিউ
- তুলনা: whereas, compared to, twice as many as
- প্রবণতা: rose sharply, fell slightly, remained stable, peaked at
- অনুমান: must / might / can't
- রিপোর্ট: In summary, the data shows…

## আজকের কাজ: হোটেলের ফলাফল নিয়ে দুই মিনিটের প্রেজেন্টেশন
| | Q1 | Q2 | Q3 |
| --- | --- | --- | --- |
| Occupancy | 62% | 78% | 91% |
| Guest rating | 4.1 | 4.3 | 4.0 |
| Complaints | 40 | 32 | 55 |

**কাঠামো:**
1. **ভূমিকা:** **Today I'd like to show you our results for the first three quarters.**
2. **সবচেয়ে জরুরি:** **Occupancy rose sharply from 62% to 91%.** = রুম ভর্তির হার দ্রুত বেড়ে ৬২% থেকে ৯১% হয়েছে।
3. **তুলনা:** **Complaints fell in Q2, whereas they increased in Q3.**
4. **ব্যাখ্যা:** **This must be because the hotel was nearly full.**
5. **সুপারিশ ও সমাপ্তি:** **I recommend hiring extra staff for the summer. Thank you. Any questions?**

💡 প্রতিটি সংখ্যা পড়ে শোনাবেন না। ২–৩টি জরুরি সংখ্যা বেছে নিয়ে বলুন **কেন** সেগুলো জরুরি।""",
[('occupancy', 'نسبة الإشغال', 'রুম ভর্তির হার'), ('quarter', 'ربع سنة', 'ত্রৈমাসিক'), ('rise sharply', 'يرتفع بشدة', 'দ্রুত বাড়া'), ('fall slightly', 'ينخفض قليلًا', 'সামান্য কমা'), ('remain stable', 'يظل ثابتًا', 'স্থির থাকা'), ('peak', 'يصل للذروة', 'সর্বোচ্চে পৌঁছানো'), ('whereas', 'في حين أن', 'অথচ / যেখানে'), ('recommend', 'يوصي', 'সুপারিশ করা'), ('data', 'بيانات', 'তথ্য-উপাত্ত'), ('in summary', 'باختصار', 'সংক্ষেপে')],
[('Presenter', "Good morning. Today I'd like to show you our results for the first three quarters."), ('Presenter', 'The most important point is occupancy. It rose sharply from 62% to 91%.'), ('Manager', 'And guest satisfaction?'), ('Presenter', 'The rating remained fairly stable, around 4.1, whereas complaints increased in Q3.'), ('Manager', 'Why do you think that happened?'), ('Presenter', 'It must be because we were nearly full with the same number of staff. I recommend hiring extra staff for the summer.')],
["Today I'd like to show you our results.", 'Occupancy rose sharply from 62% to 91%.', 'The rating remained stable.', 'Complaints fell in Q2, whereas they increased in Q3.', 'This must be because the hotel was nearly full.', 'Thank you. Any questions?'],
[mc('62% → 91% in three months. Occupancy ___.', 'rose sharply', 'fell slightly', 'remained stable', why=('زيادة كبيرة.', 'বড় বৃদ্ধি।')),
 mc('4.1 → 4.0. The rating ___.', 'fell slightly', 'rose sharply', 'peaked', why=('انخفاض صغير.', 'সামান্য কমা।')),
 gap('Q1 was quiet, ___ Q3 was very busy. (contrast)', ['whereas', 'while'], why=('whereas للمقارنة.', 'তুলনায় whereas।')),
 mc('Complaints increased when the hotel was full. It ___ be because staff were too busy.', 'must', "can't", 'mustn\'t', why=('تخمين واثق: must.', 'দৃঢ় অনুমান: must।')),
 mc('A good presentation with numbers…', 'chooses the key numbers and explains them', 'reads every number in the table', 'has no conclusion', why=('اختار الأهم واشرح ليه.', 'জরুরি সংখ্যা বেছে নিয়ে ব্যাখ্যা করুন।'))],
('speak', 'Give a two-minute presentation of the table: an introduction, the most important trend, one comparison with whereas, a guess about the reason, and a recommendation.',
 'قدّم عرض دقيقتين عن الجدول: مقدمة، وأهم اتجاه، ومقارنة بـ whereas، وتخمين للسبب، وتوصية.',
 'টেবিলটি নিয়ে দুই মিনিটের প্রেজেন্টেশন দিন: ভূমিকা, সবচেয়ে জরুরি প্রবণতা, whereas দিয়ে একটি তুলনা, কারণ নিয়ে একটি অনুমান আর একটি সুপারিশ।')))
