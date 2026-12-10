# B2 lessons (original content): units 1–2 gaps.
from advanced_kit import L2, mc, gap

B2a = []
add = B2a.append

add(L2('B2.1.1', 'أزمنة الحكي: أحكي قصة بدقة', 'গল্প বলার কাল: নির্ভুলভাবে গল্প বলা', 'Narrative tenses',
"""## هدف الدرس
أحكي قصة فيها خلفية وأحداث وترتيب زمني واضح، بأربعة أزمنة.

## الأزمنة الأربعة في الحكاية
| الزمن | وظيفته | مثال |
| --- | --- | --- |
| Past simple | الأحداث الرئيسية بالترتيب | I **opened** the door. |
| Past continuous | الخلفية والجو | It **was raining** and people **were rushing** home. |
| Past perfect | حدث قبل نقطة الحكاية | I **had forgotten** my key. |
| Past perfect continuous | مدة قبل نقطة الحكاية | I **had been waiting** for an hour. |

## قصة نموذجية
**It was late and it was raining hard. I had been working for twelve hours and I was exhausted. When I got to my car, I realised I had left my keys in the office. As I was walking back, a stranger called my name…**

## أدوات الربط الزمني
as soon as، by the time، just as، meanwhile، eventually

💡 ابدأ بالخلفية (continuous)، ارجع لورا بالـ perfect، وكمّل بالـ simple. ده اللي بيخلّي الحكاية «حيّة».""",
"""## পাঠের লক্ষ্য
পটভূমি, ঘটনা আর পরিষ্কার সময়ক্রম সহ চারটি কাল ব্যবহার করে গল্প বলতে পারব।

## গল্পের চারটি কাল
| কাল | কাজ | উদাহরণ |
| --- | --- | --- |
| Past simple | মূল ঘটনাগুলো ক্রমানুসারে | I **opened** the door. |
| Past continuous | পটভূমি ও পরিবেশ | It **was raining** and people **were rushing** home. |
| Past perfect | গল্পের মুহূর্তের আগের ঘটনা | I **had forgotten** my key. |
| Past perfect continuous | গল্পের মুহূর্তের আগে চলা সময় | I **had been waiting** for an hour. |

## নমুনা গল্প
**It was late and it was raining hard. I had been working for twelve hours and I was exhausted. When I got to my car, I realised I had left my keys in the office. As I was walking back, a stranger called my name…**

(রাত হয়ে গিয়েছিল, জোরে বৃষ্টি হচ্ছিল। বারো ঘণ্টা ধরে কাজ করছিলাম, খুব ক্লান্ত ছিলাম। গাড়ির কাছে গিয়ে বুঝলাম চাবি অফিসে ফেলে এসেছি। ফিরে যাওয়ার সময় একজন অপরিচিত লোক আমার নাম ধরে ডাকল…)

## সময় জোড়ার শব্দ
as soon as (যেই মাত্র), by the time (ততক্ষণে), just as (ঠিক তখনই), meanwhile (এর মধ্যে), eventually (শেষ পর্যন্ত)

💡 পটভূমি দিয়ে শুরু করুন (continuous), perfect দিয়ে পেছনে যান, simple দিয়ে এগিয়ে চলুন — এভাবেই গল্প «জীবন্ত» হয়।""",
[('exhausted', 'منهك', 'ক্লান্ত-বিধ্বস্ত'), ('as soon as', 'بمجرد أن', 'যেই মাত্র'), ('just as', 'في اللحظة التي', 'ঠিক যখন'), ('meanwhile', 'في الأثناء', 'এর মধ্যে'), ('eventually', 'في النهاية', 'শেষ পর্যন্ত'), ('stranger', 'شخص غريب', 'অপরিচিত লোক'), ('rush', 'يُسرع', 'তাড়াহুড়া করা'), ('realise', 'يدرك', 'বুঝতে পারা'), ('scene', 'مشهد', 'দৃশ্য'), ('twist', 'مفاجأة في الحكاية', 'গল্পের মোড়')],
[('Friend', 'So what happened at the airport?'), ('Laila', 'I had been waiting at the gate for three hours when they finally announced the flight.'), ('Friend', 'Three hours? Why?'), ('Laila', "A storm had closed the runway. Meanwhile, everyone was getting angry."), ('Friend', 'And then?'), ('Laila', 'Just as we were boarding, I realised I had left my passport at the café. Eventually, a waiter ran over with it!')],
['It was raining and people were rushing home.', 'I had been waiting for an hour.', 'I realised I had left my keys inside.', 'Just as I was leaving, the phone rang.', 'Meanwhile, everyone was getting angry.', 'Eventually, we got home safely.'],
[mc('When I arrived, they ___ for two hours.', 'had been waiting', 'were waited', 'have been waiting', why=('مدة قبل نقطة في الماضي: had been + ing.', 'অতীতের মুহূর্তের আগে চলা সময়: had been + ing।')),
 mc('Which tense gives the background of a story?', 'past continuous', 'past perfect', 'present simple', why=('الخلفية: الماضي المستمر.', 'পটভূমি: past continuous।')),
 mc('I couldn\'t pay because I ___ my wallet at home.', 'had left', 'was leaving', 'leave', why=('حدث قبل: had left.', 'আগের ঘটনা: had left।')),
 gap('___ as I was leaving, it started to rain. (at that exact moment)', ['Just', 'just'], why=('Just as = في نفس اللحظة.', 'Just as = ঠিক তখনই।')),
 mc('"After many problems, we ___ found the hotel."', 'eventually', 'meanwhile', 'as soon as', why=('eventually = في الآخر بعد مجهود.', 'eventually = অনেক চেষ্টার পরে শেষে।'))],
('write', 'Write a short story (120–150 words) that begins "It was late and…". Use all four narrative tenses and at least two time linkers.',
 'اكتب قصة قصيرة (120–150 كلمة) تبدأ بـ "It was late and…". استخدم الأزمنة الأربعة وأداتين ربط زمني على الأقل.',
 '"It was late and…" দিয়ে শুরু করে একটি ছোট গল্প লিখুন (১২০–১৫০ শব্দ)। চারটি কালই আর অন্তত দুটি সময়-সংযোগ শব্দ ব্যবহার করুন।')))

add(L2('B2.1.2', 'كنت مستني بقالي ساعات: الماضي التام المستمر', 'ঘণ্টার পর ঘণ্টা অপেক্ষা করছিলাম: past perfect continuous', "I'd been waiting for hours",
"""## هدف الدرس
أعبّر عن مدة حدث استمر لحد ما حصل حدث تاني في الماضي.

## الشكل
had been + الفعل + ing
- **I'd been waiting for two hours when the bus finally came.** = كنت مستني بقالي ساعتين لما الأتوبيس جه أخيرًا.
- **She was tired because she had been working all night.** = كانت تعبانة عشان كانت شغالة طول الليل.

## بنستخدمه إمتى؟
1. **المدة لحد نقطة في الماضي:** for two hours / since 6 a.m.
2. **سبب لنتيجة ظاهرة:** His eyes were red. He **had been crying**.

## مقارنة
- **I had read the report.** (خلّصته — النتيجة)
- **I had been reading the report.** (كنت في نصه — المدة والنشاط)

💡 أفعال الحالة (know, own, believe) ما بتجيش مستمرة: **I had known him for years**، مش «had been knowing».""",
"""## পাঠের লক্ষ্য
অতীতে অন্য একটি ঘটনা ঘটা পর্যন্ত কোনো কাজ কতক্ষণ চলছিল, তা বলতে পারব।

## গঠন
had been + ক্রিয়া + ing
- **I'd been waiting for two hours when the bus finally came.** = দুই ঘণ্টা ধরে অপেক্ষা করছিলাম, তারপর অবশেষে বাস এল।
- **She was tired because she had been working all night.** = সারা রাত কাজ করছিল বলে সে ক্লান্ত ছিল।

## কখন ব্যবহার করি?
1. **অতীতের একটি মুহূর্ত পর্যন্ত সময়কাল:** for two hours / since 6 a.m.
2. **দৃশ্যমান ফলের কারণ:** His eyes were red. He **had been crying**. (সে কাঁদছিল)

## তুলনা
- **I had read the report.** = রিপোর্টটা পড়া শেষ করেছিলাম (ফল)।
- **I had been reading the report.** = রিপোর্টটা পড়ছিলাম (চলমান কাজ ও সময়)।

💡 অবস্থা বোঝানো ক্রিয়া (know, own, believe) continuous হয় না: **I had known him for years**, «had been knowing» নয়।""",
[('for (+ period)', 'لمدة', 'ধরে (সময়)'), ('since', 'منذ', 'থেকে'), ('all night', 'طول الليل', 'সারা রাত'), ('finally', 'أخيرًا', 'অবশেষে'), ('soaked', 'مبلول تمامًا', 'ভিজে চুপচুপে'), ('queue', 'طابور', 'লাইন / সারি'), ('delay', 'تأخير', 'দেরি'), ('exhausted', 'منهك', 'অত্যন্ত ক্লান্ত'), ('patient', 'صبور', 'ধৈর্যশীল'), ('complain', 'يشتكي', 'অভিযোগ করা')],
[('Manager', 'Why was the guest so upset at check-in?'), ('Rami', "He'd been travelling for twenty hours and his flight had been delayed twice."), ('Manager', 'Had he been waiting long in the lobby?'), ('Rami', 'Yes, he had been standing in the queue for forty minutes.'), ('Manager', 'And he was soaked?'), ('Rami', "It had been raining all afternoon. I upgraded his room and he finally smiled.")],
["I'd been waiting for two hours.", 'She had been working all night.', 'It had been raining all day.', 'How long had you been waiting?', 'His eyes were red. He had been crying.', 'We had been driving since six.'],
[mc('By the time help arrived, we ___ for three hours.', 'had been waiting', 'were waiting', 'have waited', why=('مدة لحد نقطة في الماضي.', 'অতীতের একটি মুহূর্ত পর্যন্ত সময়কাল।')),
 mc('The ground was wet. It ___.', 'had been raining', 'has rained', 'was rain', why=('سبب لنتيجة ظاهرة.', 'দৃশ্যমান ফলের কারণ।')),
 gap('How long had you ___ working there before you left?', ['been'], why=('had + been + ing.', 'had + been + ing।')),
 mc('Choose the correct sentence.', 'I had known her for years.', 'I had been knowing her for years.', 'I have been know her for years.', why=('know فعل حالة.', 'know অবস্থা বোঝায়।')),
 mc('"I had read the book" focuses on…', 'the finished result', 'the duration of reading', 'a future plan', why=('الماضي التام البسيط = النتيجة.', 'past perfect simple = ফল।'))],
('speak', 'Describe a time you were very tired or angry. Explain why using had been + -ing (what had been happening before), and say for how long.',
 'وصف مرة كنت فيها تعبان جدًا أو متضايق. اشرح السبب بـ had been + ing (إيه اللي كان بيحصل قبلها)، وقول لمدة قد إيه.',
 'এমন একটি সময়ের কথা বলুন যখন খুব ক্লান্ত বা রেগে ছিলেন। had been + ing দিয়ে কারণ বোঝান (আগে কী চলছিল), আর কতক্ষণ ধরে চলছিল তাও বলুন।')))

add(L2('B2.1.3', 'would ولا used to؟ عادات الماضي', 'would নাকি used to? অতীতের অভ্যাস', 'Would or used to?',
"""## هدف الدرس
أوصف عادات الماضي بأسلوب طبيعي وحكائي.

## would للأفعال المتكررة
- **Every summer, we would go to my grandmother's village.** = كل صيف كنا بنروح بلد جدتي.
- **My father would wake us up at five.**

## used to للأفعال والحالات
- **I used to have long hair.** (حالة ✓)
- **I used to play football.** (فعل ✓)
- **I would have long hair.** ✗ — would ما ينفعش مع الحالات.

## الأسلوب الطبيعي
بنبدأ بـ used to عشان نحدد الزمن، وبعدين نكمّل بـ would:
**When I was a child, we used to live near the sea. Every evening, my brother and I would run to the beach and we would play until it got dark.**

## ملاحظة
- would ما بنستخدمهاش مع عدد مرات محدد: «I would visit Paris three times» ✗ → **I visited Paris three times.**

💡 would هنا معناها «كان بيـ…» مش «هـ…». السياق بيوضح.""",
"""## পাঠের লক্ষ্য
স্বাভাবিক ও গল্পের ভঙ্গিতে অতীতের অভ্যাস বর্ণনা করতে পারব।

## বারবার করা কাজে would
- **Every summer, we would go to my grandmother's village.** = প্রতি গ্রীষ্মে আমরা নানুর গ্রামে যেতাম।
- **My father would wake us up at five.** = বাবা আমাদের ভোর পাঁচটায় ডেকে তুলতেন।

## কাজ ও অবস্থা দুটোতেই used to
- **I used to have long hair.** (অবস্থা ✓) = আমার লম্বা চুল ছিল।
- **I used to play football.** (কাজ ✓)
- **I would have long hair.** ✗ — অবস্থার সাথে would চলে না।

## স্বাভাবিক ভঙ্গি
শুরুতে used to দিয়ে সময়টা ঠিক করি, তারপর would দিয়ে চালিয়ে যাই:
**When I was a child, we used to live near the sea. Every evening, my brother and I would run to the beach and we would play until it got dark.**

## খেয়াল করুন
- নির্দিষ্ট কতবার বললে would নয়: «I would visit Paris three times» ✗ → **I visited Paris three times.**

💡 এখানে would মানে «করব» নয়, মানে «করতাম»। বাংলার «-তাম» (যেতাম, খেলতাম) প্রায়ই would বা used to।""",
[('would (past habit)', 'كان يفعل (عادة)', 'করতাম (অভ্যাস)'), ('used to', 'اعتاد', 'আগে করতাম'), ('childhood', 'الطفولة', 'শৈশব'), ('memory', 'ذكرى', 'স্মৃতি'), ('grandparents', 'الجدود', 'দাদা-দাদি / নানা-নানি'), ('village', 'قرية', 'গ্রাম'), ('until it got dark', 'لحد ما الدنيا ضلمت', 'অন্ধকার হওয়া পর্যন্ত'), ('tradition', 'تقليد', 'ঐতিহ্য / রীতি'), ('remind', 'يذكّر', 'মনে করিয়ে দেওয়া'), ('nostalgic', 'حنين للماضي', 'স্মৃতিকাতর')],
[('Sami', 'What was Ramadan like when you were a child?'), ('Amal', 'We used to live with my grandparents, so the house was always full.'), ('Sami', 'What did you do every night?'), ('Amal', 'After iftar, my grandmother would tell us stories and we would listen for hours.'), ('Sami', 'That sounds lovely.'), ('Amal', 'It was. The smell of cardamom coffee still reminds me of those nights. I feel nostalgic.')],
['We used to live near the sea.', 'Every summer we would go to the village.', 'My grandmother would tell us stories.', 'I used to have long hair.', 'It still reminds me of my childhood.', 'Those were the days.'],
[mc('I ___ have a bicycle when I was ten. (state)', 'used to', 'would', 'was used', why=('حالة: used to بس.', 'অবস্থা: শুধু used to।')),
 mc('Every Friday, my uncle ___ bring us sweets.', 'would', 'was', 'had', why=('فعل متكرر: would.', 'বারবার করা কাজ: would।')),
 mc('Choose the correct sentence.', 'I visited Cairo three times.', 'I would visit Cairo three times.', 'I used to visit Cairo three times.', why=('عدد مرات محدد: ماضي بسيط.', 'নির্দিষ্ট সংখ্যা: past simple।')),
 gap('When I was young, we used to live in a village and we ___ swim in the river every day.', ['would', 'used to'], why=('فعل متكرر: would أو used to.', 'বারবার করা কাজ: would বা used to।')),
 mc('In "We would play outside", would means…', 'a past habit', 'a future plan', 'a polite request', why=('عادة في الماضي.', 'অতীতের অভ্যাস।'))],
('write', 'Write a paragraph (80–100 words) about a happy childhood memory (a holiday, Eid, Ramadan or school). Start with used to, then continue with would.',
 'اكتب فقرة (80–100 كلمة) عن ذكرى حلوة من طفولتك (إجازة، عيد، رمضان، مدرسة). ابدأ بـ used to وكمّل بـ would.',
 'শৈশবের একটি আনন্দের স্মৃতি নিয়ে একটি অনুচ্ছেদ লিখুন (৮০–১০০ শব্দ) — ছুটি, ঈদ, রমজান বা স্কুল। used to দিয়ে শুরু করুন, তারপর would দিয়ে চালিয়ে যান।')))

add(L2('B2.1.5', 'مراجعة الوحدة 1 + تحدّث: قصة فيها تشويق', 'ইউনিট ১ রিভিউ + কথা বলা: টানটান একটি গল্প', 'Review: a story with suspense',
"""## مراجعة سريعة للوحدة
- الأزمنة الأربعة: was doing / did / had done / had been doing
- عادات الماضي: used to / would
- متابعة حديث طويل: signposts وتدوين الأهم

## مهمة اليوم: قصة دقيقتين فيها تشويق
**هيكل القصة:**
1. **الخطاف (Hook):** **I'll never forget the night when…**
2. **الخلفية:** It was… and people were…
3. **التصاعد:** I had been… for hours when suddenly…
4. **الذروة:** **Just as** I was about to…, **out of nowhere**…
5. **النهاية والمفاجأة:** **It turned out that…**

## أدوات التشويق
- **To my surprise…** / **Little did I know…** / **It turned out that…**
- غيّر سرعة صوتك ووقّف ثانية قبل المفاجأة.

💡 القصة الحلوة فيها تفاصيل حسية: صوت، ريحة، إحساس. **The lobby smelled of coffee and rain.**""",
"""## ইউনিটের দ্রুত রিভিউ
- চারটি কাল: was doing / did / had done / had been doing
- অতীতের অভ্যাস: used to / would
- লম্বা বক্তৃতা অনুসরণ: signpost আর মূল কথা লিখে রাখা

## আজকের কাজ: দুই মিনিটের টানটান একটি গল্প
**গল্পের কাঠামো:**
1. **হুক (আকর্ষণ):** **I'll never forget the night when…** = সেই রাতটা কখনো ভুলব না যখন…
2. **পটভূমি:** It was… and people were…
3. **উত্তেজনা বাড়ানো:** I had been… for hours when suddenly…
4. **চূড়ান্ত মুহূর্ত:** **Just as** I was about to…, **out of nowhere**… (কোথা থেকে যেন)
5. **শেষ ও চমক:** **It turned out that…** = পরে দেখা গেল যে…

## টান তৈরির কৌশল
- **To my surprise…** (অবাক হয়ে দেখলাম) / **Little did I know…** (তখনো জানতাম না) / **It turned out that…**
- কণ্ঠের গতি বদলান, চমকের আগে এক সেকেন্ড থামুন।

💡 ভালো গল্পে ইন্দ্রিয়ের বিবরণ থাকে: শব্দ, গন্ধ, অনুভূতি। **The lobby smelled of coffee and rain.**""",
[('suspense', 'تشويق', 'উত্তেজনা / টান'), ('hook', 'بداية جذابة', 'আকর্ষণীয় শুরু'), ('out of nowhere', 'فجأة من العدم', 'কোথা থেকে যেন'), ('it turned out', 'اتضح أن', 'পরে দেখা গেল'), ('to my surprise', 'لدهشتي', 'অবাক হয়ে দেখলাম'), ('be about to', 'على وشك', 'ঠিক করতে যাচ্ছিলাম'), ('pause', 'يتوقف لحظة', 'থামা'), ('detail', 'تفصيلة', 'বিবরণ'), ('mysterious', 'غامض', 'রহস্যময়'), ('relief', 'ارتياح', 'স্বস্তি')],
[('Host', 'Tell us a story you will never forget.'), ('Tariq', "I'll never forget the night when the whole hotel lost power."), ('Host', 'What were you doing?'), ('Tariq', "I'd been working for ten hours and I was just about to go home when, out of nowhere, everything went black."), ('Host', 'Were the guests scared?'), ('Tariq', 'At first, yes. But it turned out that a wedding party had planned a surprise: the lights came back with fireworks!')],
["I'll never forget the night when…", 'I was just about to leave when…', 'Out of nowhere, everything went black.', 'To my surprise, …', 'It turned out that…', 'What a relief!'],
[mc('"I was ___ to leave when the phone rang." (very soon)', 'about', 'going', 'ready to', why=('be about to = على وشك.', 'be about to = ঠিক করতে যাচ্ছিলাম।')),
 mc('Which phrase gives the surprise ending?', 'It turned out that…', 'Firstly…', 'In my opinion…', why=('It turned out = اتضح.', 'It turned out = পরে দেখা গেল।')),
 gap('Out of ___, a dog ran into the lobby.', ['nowhere'], why=('out of nowhere = فجأة.', 'out of nowhere = কোথা থেকে যেন।')),
 mc('Which detail uses the senses?', 'The room smelled of smoke.', 'It was Tuesday.', 'There were five people.', why=('تفصيلة حسية: ريحة.', 'ইন্দ্রিয়ের বিবরণ: গন্ধ।')),
 mc('I had been driving for hours ___ suddenly the car stopped.', 'when', 'while', 'during', why=('had been + ing … when + حدث مفاجئ.', 'had been + ing … when + হঠাৎ ঘটনা।'))],
('speak', 'Tell a two-minute story with suspense: a hook, background, rising tension, a climax with "just as…" and a surprise ending with "it turned out that…".',
 'احكِ قصة دقيقتين فيها تشويق: خطاف، وخلفية، وتصاعد، وذروة بـ "just as…"، ونهاية مفاجئة بـ "it turned out that…".',
 'দুই মিনিটের একটি টানটান গল্প বলুন: হুক, পটভূমি, বাড়তে থাকা উত্তেজনা, "just as…" দিয়ে চূড়ান্ত মুহূর্ত, আর "it turned out that…" দিয়ে চমকপ্রদ শেষ।')))

add(L2('B2.2.5', 'مراجعة الوحدة 2 + تحدّث: مناظرة قصيرة', 'ইউনিট ২ রিভিউ + কথা বলা: ছোট বিতর্ক', 'Review: a short debate',
"""## مراجعة سريعة للوحدة
- الدفاع عن رأي: reasons + examples + evidence
- الاختلاف المهذب: I see your point, but…
- الحقيقة والرأي: Studies show… / I believe…
- مقال الرأي: مقدمة، فقرتين، خلاصة

## مهمة اليوم: مناظرة
**الموضوع: "Tourism does more good than harm to a city."**

**الافتتاح:** **I'd like to argue that…**
**الحجج:** **The main reason is… / On top of that… / Research suggests that…**
**الرد على الخصم:** **My opponent claims that…, but in fact…**
**التنازل الذكي:** **Admittedly, … However, …**
**الختام:** **To sum up, …**

## قواعد المناظرة الحلوة
- اسمع كويس ورد على النقطة نفسها.
- حجة واحدة قوية أحسن من 3 ضعاف.
- ما تهاجمش الشخص، هاجم الفكرة.

💡 **Admittedly** سلاح قوي: تعترف بنقطة صغيرة عشان حجتك الكبيرة تبان أصدق.""",
"""## ইউনিটের দ্রুত রিভিউ
- মত সমর্থন: কারণ + উদাহরণ + প্রমাণ
- ভদ্র দ্বিমত: I see your point, but…
- তথ্য ও মত: Studies show… / I believe…
- মতামত-প্রবন্ধ: ভূমিকা, দুটি অনুচ্ছেদ, উপসংহার

## আজকের কাজ: বিতর্ক
**বিষয়: "Tourism does more good than harm to a city."** (পর্যটন একটি শহরের ক্ষতির চেয়ে উপকার বেশি করে।)

**শুরু:** **I'd like to argue that…** = আমি যুক্তি দিতে চাই যে…
**যুক্তি:** **The main reason is… / On top of that… / Research suggests that…**
**প্রতিপক্ষের জবাব:** **My opponent claims that…, but in fact…**
**বুদ্ধিমান ছাড়:** **Admittedly, … However, …** = মানছি যে… তবে…
**সমাপ্তি:** **To sum up, …**

## ভালো বিতর্কের নিয়ম
- মন দিয়ে শুনুন আর ঠিক সেই বিষয়েরই জবাব দিন।
- তিনটি দুর্বল যুক্তির চেয়ে একটি শক্ত যুক্তি ভালো।
- মানুষকে নয়, ধারণাকে আক্রমণ করুন।

💡 **Admittedly** শক্তিশালী অস্ত্র: ছোট একটি বিষয় মেনে নিলে আপনার বড় যুক্তি আরও বিশ্বাসযোগ্য শোনায়। যেমন কক্সবাজারের উদাহরণ দিতে পারেন: পর্যটন চাকরি আনে, কিন্তু সৈকতে আবর্জনাও বাড়ায়।""",
[('debate', 'مناظرة', 'বিতর্ক'), ('argue', 'يجادل / يحتج', 'যুক্তি দেওয়া'), ('opponent', 'الخصم', 'প্রতিপক্ষ'), ('claim', 'يزعم', 'দাবি করা'), ('admittedly', 'لا شك أن / باعتراف', 'মানছি যে'), ('evidence', 'دليل', 'প্রমাণ'), ('harm', 'ضرر', 'ক্ষতি'), ('on top of that', 'فوق ذلك', 'তার উপর'), ('to sum up', 'للتلخيص', 'সংক্ষেপে'), ('in fact', 'في الحقيقة', 'আসলে')],
[('Chair', 'The motion is: tourism does more good than harm. You have one minute.'), ('Dina', "I'd like to argue that tourism helps a city. The main reason is jobs: hotels, taxis and shops all need staff."), ('Chair', 'Thank you. Now the other side.'), ('Kareem', 'My opponent claims tourism creates jobs, but in fact many of these jobs are low-paid and seasonal.'), ('Dina', 'Admittedly, some jobs are seasonal. However, research suggests tourism also protects heritage sites.'), ('Kareem', 'To sum up, we need tourism, but only with strict limits.')],
["I'd like to argue that…", 'The main reason is…', 'On top of that, …', 'My opponent claims that…, but in fact…', 'Admittedly, … However, …', 'To sum up, …'],
[mc('Which phrase opens your argument?', "I'd like to argue that…", 'To sum up…', 'Admittedly…', why=('الافتتاح.', 'শুরু।')),
 mc('"___, tourism brings some problems. However, the benefits are bigger."', 'Admittedly', 'On top of that', 'For instance', why=('اعتراف بنقطة صغيرة.', 'ছোট একটি বিষয় মেনে নেওয়া।')),
 gap('My opponent ___ that hotels pay badly, but in fact many pay well.', ['claims', 'says'], why=('claim = يزعم.', 'claim = দাবি করা।')),
 mc('Which is a good debate rule?', 'Attack the idea, not the person.', 'Speak louder than your opponent.', 'Use as many weak points as possible.', why=('هاجم الفكرة.', 'ধারণাকে আক্রমণ করুন।')),
 mc('"___ that, prices go up in tourist areas." (adding a point)', 'On top of', 'In spite of', 'Instead of', why=('On top of that = فوق ده.', 'On top of that = তার উপর।'))],
('speak', 'Debate for 1–2 minutes: "Tourism does more good than harm to a city." Choose a side, give your main reason, answer one opposing point with "admittedly…however", and sum up.',
 'ناظر دقيقة لدقيقتين: «السياحة بتفيد المدينة أكتر ما بتضرها». اختار جانب، وقول أهم سبب، ورد على نقطة معارضة بـ "admittedly…however"، ولخّص.',
 '১–২ মিনিট বিতর্ক করুন: «পর্যটন শহরের ক্ষতির চেয়ে উপকার বেশি করে।» একটি পক্ষ বেছে নিন, প্রধান কারণ বলুন, "admittedly…however" দিয়ে বিপক্ষের একটি যুক্তির জবাব দিন, আর সংক্ষেপে শেষ করুন।')))
