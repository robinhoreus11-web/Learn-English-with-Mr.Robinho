# C2 lessons (original content): unit 6 (fluency and personal voice).
from advanced_kit import L2, mc, gap

C2f = []
add = C2f.append

add(L2('C2.6.1', 'التنغيم يغيّر المعنى', 'স্বরভঙ্গি অর্থ বদলে দেয়', 'Intonation for meaning',
"""## هدف الدرس
أغيّر معنى الجملة بمكان الضغط ونغمة الصوت، وأفهم المعنى الخفي في نغمة غيري.

## مكان الضغط (Contrastive stress)
نفس الجملة، معاني مختلفة:
- **I** didn't book this room. (حد تاني حجزها)
- I didn't **book** this room. (أنا اخترتها بس ما حجزتهاش)
- I didn't book **this** room. (حجزت أوضة تانية)

## نغمة الصوت
- **نازلة ↘** = متأكد / خبر: **It's on the third floor.**
- **طالعة ↗** = سؤال بنعم أو لأ / مش متأكد: **The third floor?**
- **طالعة نازلة ↗↘** = تحفّظ / فيه «بس»: **Well, it's ↗clean↘…** (بس فيه مشكلة تانية)

## الأسئلة الذيلية (Question tags)
- **↘** = متأكد ومستني موافقة: **It's lovely, ↘isn't it?**
- **↗** = سؤال حقيقي: **You've checked out, ↗haven't you?**

## نغمة مهذبة
- **Sorry?** بنغمة طالعة = «ممكن تعيد؟»
- **Sorry.** بنغمة نازلة = اعتذار.

💡 «Thank you» بنغمة مستوية تمامًا بتبان باردة أو متضايقة. خلّي صوتك يطلع وينزل.""",
"""## পাঠের লক্ষ্য
জোর আর স্বরের ওঠানামা দিয়ে বাক্যের অর্থ বদলাতে পারব, এবং অন্যের স্বরে লুকানো অর্থ বুঝতে পারব।

## জোরের জায়গা (Contrastive stress)
একই বাক্য, ভিন্ন অর্থ:
- **I** didn't book this room. (অন্য কেউ বুক করেছে)
- I didn't **book** this room. (বেছে নিয়েছি, কিন্তু বুক করিনি)
- I didn't book **this** room. (অন্য একটা রুম বুক করেছিলাম)

## স্বরের দিক
- **নামা ↘** = নিশ্চিত / খবর: **It's on the third floor.**
- **ওঠা ↗** = হ্যাঁ/না প্রশ্ন বা অনিশ্চয়তা: **The third floor?**
- **ওঠা-নামা ↗↘** = সংকোচ / একটা «কিন্তু» আছে: **Well, it's ↗clean↘…** (তবে অন্য সমস্যা আছে)

## Question tag
- **↘** = নিশ্চিত, সম্মতি চাইছি: **It's lovely, ↘isn't it?**
- **↗** = সত্যিকারের প্রশ্ন: **You've checked out, ↗haven't you?**

## ভদ্র স্বর
- ওঠা স্বরে **Sorry?** = «আবার বলবেন?»
- নামা স্বরে **Sorry.** = ক্ষমা চাওয়া।

💡 বাংলা কথার স্বর তুলনামূলক সমান, তাই অনেকের ইংরেজি একঘেয়ে শোনায়। পুরো সমান স্বরে «Thank you» ঠান্ডা বা বিরক্ত শোনায় — কণ্ঠকে ওঠানামা করতে দিন।""",
[('intonation', 'تنغيم', 'স্বরভঙ্গি'), ('stress', 'ضغط / تشديد', 'জোর'), ('rising', 'طالع', 'ওঠা'), ('falling', 'نازل', 'নামা'), ('question tag', 'سؤال ذيلي', 'question tag'), ('flat', 'مستوي / باهت', 'একঘেয়ে'), ('contrast', 'تباين', 'বৈপরীত্য'), ('reservation (doubt)', 'تحفّظ', 'সংকোচ'), ('emphasise', 'يؤكد', 'জোর দেওয়া'), ('tone of voice', 'نبرة الصوت', 'কণ্ঠের সুর')],
[('Guest', "I didn't book THIS room. I booked a sea view."), ('Reception', "I'm so sorry. You booked a sea view, ↘didn't you? Let me check."), ('Guest', 'Yes. This one is ↗clean↘… but it faces the car park.'), ('Reception', "I understand. The sea-view rooms are on the ↘fifth floor."), ('Guest', 'The ↗fifth floor? Is one available?'), ('Reception', "Yes, ↘one is. I'll move you right away.")],
["I didn't book THIS room.", "It's lovely, isn't it?", "You've checked out, haven't you?", 'Sorry? Could you repeat that?', "It's on the third floor.", 'Well, it\'s clean…'],
[mc('"I didn\'t book THIS room" means…', 'I booked a different room', 'someone else booked it', 'I didn\'t pay', why=('الضغط على this.', 'this-এ জোর।')),
 mc('A falling tone at the end usually shows…', 'certainty', 'a real question', 'confusion', why=('نازلة = متأكد.', 'নামা = নিশ্চিত।')),
 mc('"Sorry?" with a rising tone means…', 'Can you repeat that?', 'I apologise.', 'Goodbye.', why=('طالعة = عيد تاني.', 'ওঠা = আবার বলুন।')),
 gap('It\'s a beautiful day, ___ it? (tag)', ["isn't", 'is not'], why=('question tag: isn\'t it.', "question tag: isn't it।")),
 mc('A completely flat "Thank you" can sound…', 'cold or annoyed', 'very warm', 'like a question', why=('باردة.', 'ঠান্ডা।'))],
('speak', 'Say "I didn\'t say she took the key" five times, stressing a different word each time, and explain the meaning of each. Then say "Sorry" as an apology and as a request to repeat.',
 'قول "I didn\'t say she took the key" 5 مرات، وشدّد على كلمة مختلفة كل مرة، واشرح المعنى. وبعدين قول "Sorry" كاعتذار وكطلب للتكرار.',
 '"I didn\'t say she took the key" পাঁচবার বলুন, প্রতিবার আলাদা শব্দে জোর দিয়ে, আর প্রতিটির অর্থ ব্যাখ্যা করুন। তারপর "Sorry" একবার ক্ষমা হিসেবে আর একবার আবার-বলার অনুরোধ হিসেবে বলুন।')))

add(L2('C2.6.2', 'قصة شخصية مؤثرة', 'প্রভাবশালী ব্যক্তিগত গল্প', 'Storytelling with impact',
"""## هدف الدرس
أحكي قصة شخصية حقيقية تأثر في المستمع وتوصل رسالة.

## هيكل القصة المؤثرة
1. **ابدأ في نص الحدث (in medias res):** **The phone rang at 3 a.m. It was my mother.**
2. **التفاصيل الحسية:** صوت، ريحة، إحساس: **I remember the cold tiles under my feet.**
3. **الصراع:** **I had two choices, and both felt wrong.**
4. **لحظة التحوّل:** **And then something unexpected happened.**
5. **الرسالة (من غير محاضرة):** **That night taught me that…**

## أدوات الحكّاء
- **Show, don't tell:** بدل **I was nervous** → **My hands were shaking as I held the passport.**
- **الحوار المباشر:** **She looked at me and said, "You can do this."**
- **الصمت:** وقفة قبل اللحظة المهمة.
- **الحاضر الدرامي:** **So I'm standing at the gate, and suddenly…** (بيقرّب المستمع)

💡 أقوى القصص مش اللي فيها أحداث ضخمة، اللي فيها **صدق** وتفصيلة صغيرة حقيقية.""",
"""## পাঠের লক্ষ্য
এমন একটি সত্যিকারের ব্যক্তিগত গল্প বলতে পারব যা শ্রোতাকে নাড়া দেয় আর একটি বার্তা পৌঁছায়।

## প্রভাবশালী গল্পের কাঠামো
1. **ঘটনার মাঝখান থেকে শুরু (in medias res):** **The phone rang at 3 a.m. It was my mother.**
2. **ইন্দ্রিয়ের বিবরণ:** শব্দ, গন্ধ, অনুভূতি: **I remember the cold tiles under my feet.**
3. **দ্বন্দ্ব:** **I had two choices, and both felt wrong.**
4. **মোড় ঘোরানো মুহূর্ত:** **And then something unexpected happened.**
5. **বার্তা (উপদেশ না দিয়ে):** **That night taught me that…**

## গল্পকারের কৌশল
- **Show, don't tell:** **I was nervous**-এর বদলে → **My hands were shaking as I held the passport.**
- **সরাসরি সংলাপ:** **She looked at me and said, "You can do this."**
- **নীরবতা:** জরুরি মুহূর্তের আগে বিরতি।
- **নাটকীয় বর্তমান কাল:** **So I'm standing at the gate, and suddenly…** (শ্রোতাকে কাছে টানে)

💡 সবচেয়ে শক্তিশালী গল্পে বড় ঘটনা নয়, থাকে **সততা** আর একটি সত্যিকারের ছোট বিবরণ — যেমন প্রথমবার বিদেশে যাওয়ার দিন মায়ের হাতে দেওয়া পিঠার কৌটা।""",
[('storytelling', 'فن الحكي', 'গল্প বলা'), ('in medias res', 'البدء من منتصف الحدث', 'ঘটনার মাঝখান থেকে'), ('sensory detail', 'تفصيلة حسية', 'ইন্দ্রিয়ের বিবরণ'), ('conflict', 'صراع', 'দ্বন্দ্ব'), ('turning point', 'نقطة تحوّل', 'মোড় ঘোরানো মুহূর্ত'), ('show, don\'t tell', 'اعرض ولا تخبر', 'দেখান, বলবেন না'), ('authentic', 'صادق / حقيقي', 'খাঁটি'), ('moving', 'مؤثر', 'হৃদয়স্পর্শী'), ('shaking', 'بيرتعش', 'কাঁপছিল'), ('lesson', 'درس / عبرة', 'শিক্ষা')],
[('Host', 'Tell us a moment that changed you.'), ('Rina', 'The phone rang at three in the morning. It was my mother.'), ('Rina', "I remember the cold tiles under my feet. She said, \"Your father's in hospital. Can you come home?\""), ('Rina', 'I had two choices: lose my new job in Dubai, or not be there for my father. Both felt wrong.'), ('Rina', "So I'm standing in my manager's office, hands shaking, and before I can speak, he says: \"Go. Your job will be here.\""), ('Rina', 'That night taught me that kindness at work is not a weakness. It is the reason I stay.')],
['The phone rang at 3 a.m.', 'I remember the cold tiles under my feet.', 'I had two choices, and both felt wrong.', 'My hands were shaking.', "So I'm standing there, and suddenly…", 'That night taught me that…'],
[mc('Which sentence shows rather than tells?', 'My hands were shaking as I held the ticket.', 'I was very nervous.', 'It was a nervous moment.', why=('اعرض.', 'দেখান।')),
 mc('Starting "The phone rang at 3 a.m." is called…', 'starting in the middle of the action', 'a conclusion', 'a summary', why=('in medias res.', 'in medias res।')),
 gap('That experience ___ me that kindness matters.', ['taught'], why=('taught me that.', 'taught me that।')),
 mc('"So I\'m standing at the gate, and suddenly…" uses the present tense to…', 'make the story feel close and dramatic', 'talk about the future', 'make a mistake', why=('الحاضر الدرامي.', 'নাটকীয় বর্তমান।')),
 mc('What makes a story most powerful?', 'honesty and a small real detail', 'very big events only', 'many difficult words', why=('الصدق والتفصيلة.', 'সততা ও ছোট বিবরণ।'))],
('speak', 'Tell a true personal story (2–3 minutes) that taught you something. Start in the middle of the action, include a sensory detail, a conflict, direct speech and a message at the end.',
 'احكِ قصة شخصية حقيقية (2–3 دقايق) علّمتك حاجة. ابدأ من نص الحدث، وحط تفصيلة حسية، وصراع، وحوار مباشر، ورسالة في الآخر.',
 'আপনাকে কিছু শিখিয়েছে এমন একটি সত্যিকারের ব্যক্তিগত গল্প বলুন (২–৩ মিনিট)। ঘটনার মাঝখান থেকে শুরু করুন, একটি ইন্দ্রিয়ের বিবরণ, একটি দ্বন্দ্ব, সরাসরি সংলাপ আর শেষে একটি বার্তা রাখুন।')))

add(L2('C2.6.3', 'الكلام الطويل المنظم بدون ورقة', 'কাগজ ছাড়া গুছিয়ে দীর্ঘক্ষণ বলা', 'Extended talk',
"""## هدف الدرس
أتكلم 5–10 دقايق بتنظيم واضح من غير ما أقرأ من ورقة.

## خريطة في دماغك (مش نص محفوظ)
احفظ **هيكل** مش جمل:
1. **مقدمة:** خطاف + **I'd like to talk about… I'll cover three areas.**
2. **3 أجزاء**، كل جزء: فكرة + مثال + ربط.
3. **خاتمة:** تلخيص + رسالة.

## تقنية الكلمات المفتاحية
اكتب 3–5 كلمات بس على كارت صغير: **BEGINNINGS – MISTAKES – TEAM – FUTURE**. الكلمة بتفكّرك بالفقرة كلها.

## علامات الطريق للمستمع
- **Let me start with… / That brings me to my second point… / Finally…**
- **To put it another way… / Let me give you an example…**
- **Going back to what I said earlier…**

## لو نسيت أو اتلخبطت
- **Let me rephrase that.** / **Where was I? Ah yes…**
- رجّع لآخر علامة طريق قلتها.

💡 الكلام الطويل الناجح = **هيكل بسيط + أمثلة حية + علامات طريق كتير**. المستمع ما معاهوش ورقة، فساعده يعرف إنت فين.""",
"""## পাঠের লক্ষ্য
কাগজ থেকে না পড়ে স্পষ্ট গোছানোভাবে ৫–১০ মিনিট কথা বলতে পারব।

## মাথায় মানচিত্র (মুখস্থ লেখা নয়)
বাক্য নয়, **কাঠামো** মনে রাখুন:
1. **ভূমিকা:** হুক + **I'd like to talk about… I'll cover three areas.**
2. **৩টি অংশ**, প্রতিটিতে: ধারণা + উদাহরণ + সংযোগ।
3. **সমাপ্তি:** সারসংক্ষেপ + বার্তা।

## মূল-শব্দ কৌশল
ছোট একটি কার্ডে মাত্র ৩–৫টি শব্দ লিখুন: **BEGINNINGS – MISTAKES – TEAM – FUTURE**। একটি শব্দই পুরো অনুচ্ছেদ মনে করিয়ে দেবে।

## শ্রোতার জন্য পথনির্দেশক
- **Let me start with… / That brings me to my second point… / Finally…**
- **To put it another way… / Let me give you an example…**
- **Going back to what I said earlier…**

## ভুলে গেলে বা গুলিয়ে গেলে
- **Let me rephrase that.** (অন্যভাবে বলি) / **Where was I? Ah yes…**
- শেষ যে পথনির্দেশক বলেছিলেন সেখানে ফিরে যান।

💡 সফল দীর্ঘ বক্তব্য = **সহজ কাঠামো + জীবন্ত উদাহরণ + প্রচুর পথনির্দেশক**। শ্রোতার হাতে কাগজ নেই, তাই আপনি কোথায় আছেন তা তাকে বুঝতে সাহায্য করুন।""",
[('extended', 'مطوّل', 'দীর্ঘ'), ('structure', 'هيكل', 'কাঠামো'), ('key word', 'كلمة مفتاحية', 'মূল শব্দ'), ('cue card', 'كارت تذكير', 'স্মারক কার্ড'), ('signpost', 'علامة طريق', 'পথনির্দেশক'), ('rephrase', 'يعيد الصياغة', 'অন্যভাবে বলা'), ('memorise', 'يحفظ', 'মুখস্থ করা'), ('vivid', 'حي', 'জীবন্ত'), ('cover', 'يغطي', 'আলোচনা করা'), ('recap', 'تلخيص سريع', 'সংক্ষেপে আবার বলা')],
[('Speaker', "I'd like to talk about my ten years in hospitality. I'll cover three areas: beginnings, mistakes and the team."), ('Speaker', 'Let me start with beginnings. My first job was carrying bags at a small hotel in Chittagong.'), ('Speaker', 'That brings me to my second point: mistakes. Let me give you an example. In my first week, I gave the wrong key to a VIP.'), ('Speaker', "Where was I? Ah yes — what I learned from that is to check twice and apologise once, clearly."), ('Speaker', "Finally, the team. To put it another way: no one succeeds in a hotel alone."), ('Speaker', 'So, to recap: start humble, learn from mistakes, and trust your team. Thank you.')],
["I'd like to talk about… I'll cover three areas.", 'Let me start with…', 'That brings me to my second point…', 'Let me give you an example.', 'Where was I? Ah yes…', 'So, to recap…'],
[mc('For a long talk without notes, you should memorise…', 'the structure and key words', 'every sentence', 'nothing at all', why=('الهيكل والكلمات المفتاحية.', 'কাঠামো ও মূল শব্দ।')),
 mc('"That brings me to my second point" is a…', 'signpost', 'conclusion', 'question', why=('علامة طريق.', 'পথনির্দেশক।')),
 gap('Sorry, that wasn\'t clear. Let me ___ that.', ['rephrase'], why=('rephrase = أعيد الصياغة.', 'rephrase = অন্যভাবে বলা।')),
 mc('If you lose your place, you can say…', 'Where was I? Ah yes…', 'I give up.', 'The end.', why=('ترجع بهدوء.', 'শান্তভাবে ফেরা।')),
 mc('"So, to recap" introduces…', 'a short summary', 'a new topic', 'a joke', why=('تلخيص.', 'সারসংক্ষেপ।'))],
('speak', 'Prepare a cue card with only four key words, then talk for 5 minutes about your career or education without reading. Use signposts between every part and recap at the end.',
 'جهّز كارت فيه 4 كلمات مفتاحية بس، واتكلم 5 دقايق عن شغلك أو تعليمك من غير ما تقرأ. استخدم علامات طريق بين كل جزء ولخّص في الآخر.',
 'মাত্র চারটি মূল শব্দ দিয়ে একটি কার্ড তৈরি করুন, তারপর না পড়ে ৫ মিনিট আপনার কর্মজীবন বা শিক্ষা নিয়ে বলুন। প্রতিটি অংশের মাঝে পথনির্দেশক ব্যবহার করুন আর শেষে সংক্ষেপে আবার বলুন।')))

add(L2('C2.6.4', 'صوتك الشخصي في الكتابة', 'লেখায় নিজস্ব কণ্ঠ', 'Your own voice in writing',
"""## هدف الدرس
أكتب وأحرّر نص بأسلوبي الشخصي، مش بأسلوب «الكتاب المدرسي».

## إيه هو «الصوت»؟
الطريقة اللي بتخلي القارئ يعرف إن **إنت** اللي كاتب: اختيار الكلمات، وطول الجمل، والنبرة، والتفاصيل اللي بتلاحظها.

## من عام لشخصي
- ✗ **Working in a hotel is a very interesting and challenging job.**
- ✓ **Every morning at six, before the first guest wakes, the lobby belongs to me and the smell of fresh bread.**

## أدوات الصوت
- **التحديد:** بدل **food** → **my grandmother's mustard-oil fish curry**.
- **أفعال قوية:** بدل **walk quickly** → **hurry / dash**.
- **إيقاع متنوع:** جملة طويلة… وبعدين قصيرة.
- **صدق:** اكتب اللي فعلًا بتفكر فيه، حتى لو فيه تردد.

## التحرير (Editing) — القراءة التانية
1. احذف الكلمات اللي ما بتضيفش: **very, really, basically, in order to**.
2. اقرأ بصوت عالي: اللي بيتلعثم فيه لسانك، صلّحه.
3. اسأل: هل الجملة دي **أنا** ولا أي حد؟

💡 الأسلوب الشخصي مش معناه كلمات صعبة. أصدق الكتابة غالبًا أبسطها.""",
"""## পাঠের লক্ষ্য
«পাঠ্যবইয়ের» ভঙ্গিতে নয়, নিজের শৈলীতে লেখা লিখে সম্পাদনা করতে পারব।

## «কণ্ঠ» কী?
যে কারণে পাঠক বুঝতে পারে লেখাটা **আপনার**: শব্দ বাছাই, বাক্যের দৈর্ঘ্য, সুর আর আপনি যে খুঁটিনাটি লক্ষ করেন।

## সাধারণ থেকে ব্যক্তিগত
- ✗ **Working in a hotel is a very interesting and challenging job.**
- ✓ **Every morning at six, before the first guest wakes, the lobby belongs to me and the smell of fresh bread.**

## কণ্ঠের কৌশল
- **নির্দিষ্টতা:** **food**-এর বদলে → **my grandmother's mustard-oil fish curry** (নানুর সর্ষে-ইলিশ)।
- **জোরালো ক্রিয়া:** **walk quickly**-এর বদলে → **hurry / dash**।
- **বৈচিত্র্যময় ছন্দ:** একটি লম্বা বাক্য… তারপর ছোট।
- **সততা:** যা সত্যিই ভাবেন তা-ই লিখুন, দ্বিধা থাকলেও।

## সম্পাদনা — দ্বিতীয় পাঠ
1. যে শব্দ কিছু যোগ করে না তা বাদ দিন: **very, really, basically, in order to**।
2. জোরে পড়ুন: যেখানে জিভ আটকায়, সেখানে ঠিক করুন।
3. নিজেকে জিজ্ঞেস করুন: এই বাক্যটা কি **আমি**, নাকি যে কেউ?

💡 ব্যক্তিগত শৈলী মানে কঠিন শব্দ নয়। সবচেয়ে সৎ লেখা প্রায়ই সবচেয়ে সহজ।""",
[('voice (writing)', 'الصوت / الأسلوب الشخصي', 'লেখার নিজস্ব কণ্ঠ'), ('specific', 'محدد', 'নির্দিষ্ট'), ('generic', 'عام', 'সাধারণ'), ('edit', 'يحرّر', 'সম্পাদনা করা'), ('cut', 'يحذف', 'বাদ দেওয়া'), ('strong verb', 'فعل قوي', 'জোরালো ক্রিয়া'), ('dash', 'يندفع', 'ছুটে যাওয়া'), ('honest', 'صادق', 'সৎ'), ('draft', 'مسودة', 'খসড়া'), ('read aloud', 'يقرأ بصوت عالٍ', 'জোরে পড়া')],
[('Editor', 'Read me your first sentence.'), ('Writer', '"Working in a hotel is a very interesting and challenging job."'), ('Editor', 'Anyone could write that. What do you notice that nobody else does?'), ('Writer', 'At six in the morning, the lobby is empty and smells of fresh bread from the kitchen.'), ('Editor', "That's you. Now cut \"very\" and \"basically\" everywhere."), ('Writer', 'Done. It\'s shorter — and it finally sounds like me.')],
['Anyone could write that.', 'What do you notice that nobody else does?', 'Cut words that add nothing.', 'Read it aloud.', 'It finally sounds like me.', 'Simple writing is often the most honest.'],
[mc('Which sentence has more personal voice?', 'At six, the lobby smells of fresh bread.', 'A hotel is a very interesting place.', 'Hotels are buildings for guests.', why=('تفصيلة محددة.', 'নির্দিষ্ট বিবরণ।')),
 mc('Which word is usually safe to cut when editing?', 'basically', 'guest', 'kitchen', why=('حشو.', 'ফাঁকা শব্দ।')),
 gap('Instead of "walked very quickly", write "___". (strong verb)', ['hurried', 'dashed', 'rushed', 'raced'], why=('فعل قوي.', 'জোরালো ক্রিয়া।')),
 mc('Reading your text aloud helps you…', 'find sentences that don\'t flow', 'make it longer', 'add difficult words', why=('تلاقي الجمل الثقيلة.', 'আটকে যাওয়া বাক্য খোঁজা।')),
 mc('A personal writing style means…', 'honest, specific writing that sounds like you', 'using the most difficult words', 'copying famous writers', why=('صادق ومحدد.', 'সৎ ও নির্দিষ্ট।'))],
('write', 'Write 150 words about an ordinary moment in your day (making tea, the bus ride, opening the hotel). Make it specific and personal. Then edit: cut empty words and read it aloud once.',
 'اكتب 150 كلمة عن لحظة عادية في يومك (عمل الشاي، مشوار الأتوبيس، فتح الفندق). خليها محددة وشخصية. وبعدين حرّر: احذف الكلمات الفاضية واقرأها بصوت عالي مرة.',
 'দিনের একটি সাধারণ মুহূর্ত নিয়ে ১৫০ শব্দ লিখুন (চা বানানো, বাসে যাত্রা, হোটেল খোলা)। নির্দিষ্ট ও ব্যক্তিগত রাখুন। তারপর সম্পাদনা করুন: ফাঁকা শব্দ বাদ দিন আর একবার জোরে পড়ুন।')))

add(L2('C2.6.5', 'مراجعة الوحدة 6 + تحدّث: حديث 10 دقائق بدون ورقة', 'ইউনিট ৬ রিভিউ + কথা বলা: কাগজ ছাড়া ১০ মিনিট', 'Review: a 10-minute talk without notes',
"""## مراجعة سريعة للوحدة والمسار كله
- التنغيم / القصة المؤثرة / الكلام الطويل المنظم / الصوت الشخصي

## مهمة التخرج: حديث 10 دقايق
**الموضوع: "What English has given me — and what I will do with it."**

**الخريطة (اكتب 5 كلمات بس على كارت):**
1. **الخطاف (دقيقة):** ابدأ بقصة صغيرة في نص الحدث.
2. **البداية (دقيقتين):** إزاي كان الإنجليزي بالنسبة لك زمان.
3. **التحوّل (3 دقايق):** موقف أو اتنين غيّروا كل حاجة — show, don't tell.
4. **الدروس (دقيقتين):** 3 حاجات اتعلمتها (ثلاثية).
5. **المستقبل والختام (دقيقتين):** خطتك + جملة قوية فيها تضاد أو صدى للبداية.

## قائمة الفحص قبل ما تبدأ
- [ ] علامات طريق بين كل جزء
- [ ] تفصيلة حسية واحدة على الأقل
- [ ] حوار مباشر مرة
- [ ] تنغيم حي (مش مستوي)
- [ ] وقفة قبل أهم جملة

💡 إنت وصلت لـ C2. المستوى ده مش معناه إن الإنجليزي بتاعك مثالي — معناه إنك بقيت حر تقول اللي إنت عايزه، بالطريقة اللي إنت عايزها. مبروك! 🎓""",
"""## ইউনিট ও পুরো পথের দ্রুত রিভিউ
- স্বরভঙ্গি / প্রভাবশালী গল্প / গোছানো দীর্ঘ বক্তব্য / নিজস্ব কণ্ঠ

## সমাপনী কাজ: ১০ মিনিটের বক্তব্য
**বিষয়: "What English has given me — and what I will do with it."** (ইংরেজি আমাকে কী দিয়েছে — আর আমি এটা দিয়ে কী করব।)

**মানচিত্র (কার্ডে শুধু ৫টি শব্দ লিখুন):**
1. **হুক (১ মিনিট):** ঘটনার মাঝখান থেকে ছোট একটি গল্প দিয়ে শুরু।
2. **শুরুর দিন (২ মিনিট):** আগে ইংরেজি আপনার কাছে কেমন ছিল।
3. **পরিবর্তন (৩ মিনিট):** সব বদলে দেওয়া এক-দুটি ঘটনা — show, don't tell।
4. **শিক্ষা (২ মিনিট):** যে ৩টি জিনিস শিখেছেন (tricolon)।
5. **ভবিষ্যৎ ও সমাপ্তি (২ মিনিট):** আপনার পরিকল্পনা + বৈপরীত্য বা শুরুর প্রতিধ্বনিসহ একটি জোরালো বাক্য।

## শুরুর আগে যাচাই তালিকা
- [ ] প্রতিটি অংশের মাঝে পথনির্দেশক
- [ ] অন্তত একটি ইন্দ্রিয়ের বিবরণ
- [ ] একবার সরাসরি সংলাপ
- [ ] জীবন্ত স্বরভঙ্গি (একঘেয়ে নয়)
- [ ] সবচেয়ে জরুরি বাক্যের আগে বিরতি

💡 আপনি C2-তে পৌঁছেছেন। এর মানে আপনার ইংরেজি নিখুঁত নয় — মানে আপনি এখন যা চান, যেভাবে চান, তা বলতে স্বাধীন। অভিনন্দন! 🎓""",
[('graduation', 'تخرج', 'সমাপনী / স্নাতক'), ('cue card', 'كارت تذكير', 'স্মারক কার্ড'), ('transformation', 'تحوّل', 'রূপান্তর'), ('checklist', 'قائمة فحص', 'যাচাই তালিকা'), ('echo', 'صدى', 'প্রতিধ্বনি'), ('confidence', 'ثقة', 'আত্মবিশ্বাস'), ('journey', 'رحلة', 'যাত্রা'), ('freedom', 'حرية', 'স্বাধীনতা'), ('milestone', 'محطة مهمة', 'মাইলফলক'), ('reflect', 'يتأمل', 'ভেবে দেখা')],
[('Speaker', 'Seven years ago, a guest asked me for "a towel", and I brought him a glass of water.'), ('Speaker', 'Back then, English felt like a locked door. I could read it, but I couldn\'t open my mouth.'), ('Speaker', "Then one night, a guest said to me, \"Your English is better than you think. Just speak.\" So I did."), ('Speaker', 'English has given me three things: a career, friends from forty countries, and the courage to be heard.'), ('Speaker', "Next year, I want to train new staff, so that no one feels locked out the way I did."), ('Speaker', 'Seven years ago, I brought a glass of water. Today, I bring the whole conversation. Thank you.')],
['Seven years ago, …', 'Back then, English felt like a locked door.', 'Then one night, a guest said to me…', 'English has given me three things: …', 'Next year, I want to…', 'Today, I bring the whole conversation.'],
[mc('The final line "Today, I bring the whole conversation" echoes…', 'the opening story', 'the weather', 'a grammar rule', why=('صدى للبداية.', 'শুরুর প্রতিধ্বনি।')),
 mc('"a career, friends from forty countries, and the courage to be heard" is…', 'a tricolon', 'a pun', 'reported speech', why=('ثلاثية.', 'tricolon।')),
 gap('Back ___, English felt like a locked door.', ['then'], why=('Back then = زمان.', 'Back then = তখন।')),
 mc('What should you write on your cue card?', 'about five key words', 'the full talk', 'nothing — memorise every word', why=('كلمات مفتاحية بس.', 'শুধু মূল শব্দ।')),
 mc('According to the lesson, C2 means…', 'being free to say what you want, how you want', 'never making a mistake', 'knowing every word in English', why=('حرية التعبير.', 'প্রকাশের স্বাধীনতা।'))],
('speak', 'Give your 10-minute graduation talk "What English has given me — and what I will do with it" using only a five-word cue card. Follow the map and the checklist, and record yourself.',
 'قدّم حديث التخرج 10 دقايق «What English has given me — and what I will do with it» بكارت فيه 5 كلمات بس. امشِ على الخريطة وقائمة الفحص، وسجّل نفسك.',
 'শুধু পাঁচ শব্দের একটি কার্ড নিয়ে ১০ মিনিটের সমাপনী বক্তব্য দিন: «What English has given me — and what I will do with it»। মানচিত্র ও যাচাই তালিকা মেনে চলুন, আর নিজের কথা রেকর্ড করুন।')))
