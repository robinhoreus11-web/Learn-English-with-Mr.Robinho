# C2 lessons (original content): unit 3 (idiomatic language).
from advanced_kit import L2, mc, gap

C2c = []
add = C2c.append

add(L2('C2.3.1', 'الأفعال المركبة متعددة المعاني', 'বহু-অর্থের phrasal verb', 'Advanced phrasal verbs',
"""## هدف الدرس
أفهم وأستخدم أفعال مركبة ليها أكتر من معنى حسب السياق.

## فعل واحد… معاني كتير
| الفعل | المعنى 1 | المعنى 2 | المعنى 3 |
| --- | --- | --- | --- |
| **pick up** | يرفع من الأرض | يوصّل حد بالعربية | يتعلم بسهولة: **I picked up some Hindi at work.** |
| **put up** | يعلّق (لافتة) | يستضيف: **They put us up for the night.** | **put up with** = يتحمل |
| **take off** | تقلع (طيارة) | يخلع (هدوم) | ينجح فجأة: **Her business took off.** |
| **turn down** | يوطي الصوت | يرفض: **He turned down the offer.** | |
| **come up** | يطلع (موضوع): **Your name came up in the meeting.** | يحصل فجأة: **Something has come up.** | |
| **run into** | يقابل صدفة | يواجه (مشكلة): **We ran into problems.** | |

## نصائح
- السياق هو المفتاح: **The plane took off** ≠ **The product took off**.
- اتعلم الفعل المركب في جملة كاملة، مش لوحده.

💡 **Something has come up** جملة ذهبية للاعتذار المهذب عن موعد من غير تفاصيل.""",
"""## পাঠের লক্ষ্য
প্রসঙ্গ অনুযায়ী একাধিক অর্থের phrasal verb বুঝতে ও ব্যবহার করতে পারব।

## এক ক্রিয়া… অনেক অর্থ
| ক্রিয়া | অর্থ ১ | অর্থ ২ | অর্থ ৩ |
| --- | --- | --- | --- |
| **pick up** | মাটি থেকে তোলা | গাড়িতে কাউকে তুলে নেওয়া | সহজে শিখে ফেলা: **I picked up some Hindi at work.** |
| **put up** | টাঙানো (নোটিশ) | থাকতে দেওয়া: **They put us up for the night.** | **put up with** = সহ্য করা |
| **take off** | (বিমান) উড়াল দেওয়া | (কাপড়) খোলা | হঠাৎ সফল হওয়া: **Her business took off.** |
| **turn down** | আওয়াজ কমানো | প্রত্যাখ্যান করা: **He turned down the offer.** | |
| **come up** | (প্রসঙ্গ) ওঠা: **Your name came up in the meeting.** | হঠাৎ ঘটা: **Something has come up.** | |
| **run into** | হঠাৎ দেখা হওয়া | (সমস্যায়) পড়া: **We ran into problems.** | |

## টিপস
- প্রসঙ্গই চাবি: **The plane took off** ≠ **The product took off**।
- phrasal verb একা নয়, পুরো বাক্যে শিখুন।

💡 **Something has come up** = «একটা জরুরি কাজ পড়ে গেছে» — বিস্তারিত না বলে ভদ্রভাবে অ্যাপয়েন্টমেন্ট বাতিলের সোনালি বাক্য।""",
[('pick up', 'يتعلم بسهولة / يوصّل', 'শিখে ফেলা / তুলে নেওয়া'), ('put up', 'يستضيف / يعلّق', 'থাকতে দেওয়া / টাঙানো'), ('put up with', 'يتحمل', 'সহ্য করা'), ('take off', 'يقلع / ينجح فجأة', 'উড়াল দেওয়া / সফল হওয়া'), ('turn down', 'يرفض / يوطي', 'প্রত্যাখ্যান করা / কমানো'), ('come up', 'يطرأ', 'হঠাৎ ঘটা / ওঠা'), ('run into', 'يقابل صدفة / يواجه', 'দেখা হওয়া / সমস্যায় পড়া'), ('bring up', 'يطرح موضوع / يربّي', 'প্রসঙ্গ তোলা / লালন করা'), ('work out', 'يحل / يتمرن', 'সমাধান করা / ব্যায়াম করা'), ('set off', 'ينطلق / يشغّل (إنذار)', 'রওনা দেওয়া / বাজিয়ে দেওয়া')],
[('Lina', "Sorry, I can't make dinner tonight. Something has come up."), ('Sam', "No problem. By the way, I ran into your old manager yesterday."), ('Lina', 'Really? Did my name come up?'), ('Sam', 'Yes! He said you turned down his job offer and your new project really took off.'), ('Lina', "It did. I've even picked up some Korean from our clients."), ('Sam', "Impressive. Let's work out another date for dinner.")],
['Something has come up.', 'I ran into an old friend.', 'Her business really took off.', 'He turned down the offer.', 'I picked up some Hindi at work.', "I can't put up with the noise."],
[mc('"Our new menu really took off" means…', 'it became very successful', 'it flew away', 'it was removed', why=('ينجح فجأة.', 'হঠাৎ সফল হওয়া।')),
 mc('"I picked up some Spanish on holiday" means…', 'I learned it easily', 'I lifted it from the floor', 'I bought it', why=('اتعلم بسهولة.', 'সহজে শিখে ফেলা।')),
 gap("I'm sorry, I can't come. Something has ___ up.", ['come'], why=('Something has come up.', 'Something has come up।')),
 mc('He ___ the job offer because the salary was too low.', 'turned down', 'turned up', 'turned on', why=('turn down = يرفض.', 'turn down = প্রত্যাখ্যান করা।')),
 mc('"I can\'t put up with his rudeness" means…', 'I can\'t tolerate it', 'I can\'t hang it on the wall', 'I can\'t see it', why=('put up with = يتحمل.', 'put up with = সহ্য করা।'))],
('speak', 'Tell a short story about your week using at least six phrasal verbs from the lesson, using some of them with their second or third meaning.',
 'احكِ قصة قصيرة عن أسبوعك مستخدمًا 6 أفعال مركبة على الأقل من الدرس، وبعضها بالمعنى التاني أو التالت.',
 'এই সপ্তাহ নিয়ে একটি ছোট গল্প বলুন, পাঠের অন্তত ছয়টি phrasal verb ব্যবহার করে — কয়েকটি তাদের দ্বিতীয় বা তৃতীয় অর্থে।')))

add(L2('C2.3.2', 'التعابير في الصحافة والبرامج', 'সংবাদমাধ্যম ও অনুষ্ঠানের বাগধারা', 'Idioms in media and culture',
"""## هدف الدرس
أفهم التعابير الاصطلاحية اللي بتتكرر في الأخبار والبرامج والكلام الثقافي.

## تعابير الأخبار والاقتصاد
- **to hit the headlines** = يتصدر الأخبار
- **a U-turn** = تراجع كامل عن قرار: **The government made a U-turn on taxes.**
- **to tighten one's belt** = يقشّف / يقلل المصاريف
- **the tip of the iceberg** = جزء صغير من مشكلة أكبر
- **to be in hot water** = في ورطة
- **a level playing field** = فرص متساوية للكل

## تعابير من الرياضة دخلت كل حاجة
- **to move the goalposts** = يغيّر القواعد في النص
- **to drop the ball** = يقصّر / يغلط في مهمة
- **a whole new ball game** = موقف مختلف تمامًا
- **to throw in the towel** = يستسلم

## قراءة عنوان
**"Airline in hot water after U-turn on refunds"** = شركة الطيران في ورطة بعد ما تراجعت عن قرار استرداد الفلوس.

💡 العناوين بتحذف كلمات كتير (a, the, is). اقرأها كأنها «تلغراف».""",
"""## পাঠের লক্ষ্য
খবর, অনুষ্ঠান আর সাংস্কৃতিক আলোচনায় বারবার আসা বাগধারা বুঝতে পারব।

## খবর ও অর্থনীতির বাগধারা
- **to hit the headlines** = শিরোনামে আসা
- **a U-turn** = সিদ্ধান্ত থেকে পুরো উল্টো ঘোরা: **The government made a U-turn on taxes.**
- **to tighten one's belt** = খরচ কমানো, কোমর বাঁধা
- **the tip of the iceberg** = বড় সমস্যার ছোট্ট দৃশ্যমান অংশ
- **to be in hot water** = বিপদে / ঝামেলায় পড়া
- **a level playing field** = সবার জন্য সমান সুযোগ

## খেলা থেকে আসা বাগধারা
- **to move the goalposts** = মাঝপথে নিয়ম বদলে ফেলা
- **to drop the ball** = দায়িত্বে গাফিলতি / ভুল করা
- **a whole new ball game** = সম্পূর্ণ ভিন্ন পরিস্থিতি
- **to throw in the towel** = হাল ছেড়ে দেওয়া

## একটি শিরোনাম পড়া
**"Airline in hot water after U-turn on refunds"** = টাকা ফেরতের সিদ্ধান্ত থেকে সরে আসার পর এয়ারলাইন বিপদে।

💡 শিরোনামে অনেক শব্দ বাদ যায় (a, the, is)। একে «টেলিগ্রাম» ভেবে পড়ুন। ক্রিকেটের দেশ হিসেবে খেলার বাগধারাগুলো সহজে মনে থাকবে!""",
[('hit the headlines', 'يتصدر الأخبار', 'শিরোনামে আসা'), ('U-turn', 'تراجع كامل', 'উল্টো ঘোরা'), ('tighten one\'s belt', 'يقلل المصاريف', 'খরচ কমানো'), ('tip of the iceberg', 'قمة جبل الجليد', 'বড় সমস্যার ছোট অংশ'), ('in hot water', 'في ورطة', 'ঝামেলায়'), ('level playing field', 'فرص متساوية', 'সমান সুযোগ'), ('move the goalposts', 'يغيّر القواعد', 'নিয়ম বদলানো'), ('drop the ball', 'يقصّر', 'গাফিলতি করা'), ('a whole new ball game', 'موقف مختلف تمامًا', 'সম্পূর্ণ ভিন্ন পরিস্থিতি'), ('throw in the towel', 'يستسلم', 'হাল ছেড়ে দেওয়া')],
[('Anchor', 'Good evening. Tonight a budget airline is in hot water after a U-turn on its refund policy.'), ('Reporter', 'Passengers say the company moved the goalposts: first it promised full refunds, then it offered vouchers only.'), ('Anchor', 'Is this just one company?'), ('Reporter', 'Experts say this is only the tip of the iceberg. Many airlines are tightening their belts.'), ('Anchor', 'What do consumer groups want?'), ('Reporter', 'A level playing field — the same rules for every airline. They say they will not throw in the towel.')],
['The airline is in hot water.', 'The government made a U-turn.', 'This is only the tip of the iceberg.', 'Families are tightening their belts.', 'They keep moving the goalposts.', "It's a whole new ball game."],
[mc('"The minister is in hot water" means he is…', 'in trouble', 'in a spa', 'very happy', why=('في ورطة.', 'ঝামেলায়।')),
 mc('"The company made a U-turn" means it…', 'completely changed its decision', 'drove back home', 'grew quickly', why=('تراجع كامل.', 'পুরো উল্টো সিদ্ধান্ত।')),
 gap('Many families are tightening their ___ because prices are rising.', ['belts'], why=('tighten their belts.', 'tighten their belts।')),
 mc('"This is just the tip of the iceberg" suggests…', 'the real problem is much bigger', 'the problem is very small', 'the weather is cold', why=('المشكلة أكبر بكتير.', 'আসল সমস্যা অনেক বড়।')),
 mc('"I dropped the ball on that project" means…', 'I made a mistake / failed to do my part', 'I played football', 'I finished early', why=('قصّرت.', 'গাফিলতি করেছি।'))],
('speak', 'Read or listen to a short news story today (in English) and retell it in one minute using at least four idioms from the lesson.',
 'اقرأ أو اسمع خبر قصير النهارده (بالإنجليزي) وأعد حكايته في دقيقة مستخدمًا 4 تعابير على الأقل من الدرس.',
 'আজকের একটি ছোট খবর পড়ুন বা শুনুন (ইংরেজিতে) এবং পাঠের অন্তত চারটি বাগধারা ব্যবহার করে এক মিনিটে আবার বলুন।')))

add(L2('C2.3.3', 'التلاعب بالألفاظ والدعابة', 'শব্দের খেলা ও রসিকতা', 'Wordplay and humour',
"""## هدف الدرس
أفهم التلاعب بالألفاظ (puns) والدعابة الإنجليزية، وأعرف إمتى الضحك مناسب.

## التلاعب بالألفاظ (Puns)
كلمة ليها معنيين أو بتتنطق زي كلمة تانية:
- **"I used to be a baker, but I couldn't make enough dough."** (dough = عجين / فلوس بالعامية)
- **"Time flies like an arrow; fruit flies like a banana."** (flies = يطير / ذباب)
- إعلان فندق: **"Our beds are so comfortable, you'll want to stay in for a while — or a while longer."**

## الدعابة البريطانية
- **Understatement (التهوين):** بعد عاصفة رهيبة: **"Bit windy today."**
- **Irony (السخرية):** في يوم ممطر: **"Lovely weather for a picnic!"**
- **Self-deprecation (الضحك على النفس):** **"I'm not saying I'm bad at directions, but I once got lost in a lift."**

## إمتى بلاش هزار؟
- مع ضيف غاضب، أو في موضوع حساس، أو مع ثقافة ما تعرفهاش.

💡 لو ما فهمتش النكتة، عادي تقول: **"I think I missed the joke — what does … mean here?"**""",
"""## পাঠের লক্ষ্য
শব্দের খেলা (pun) আর ইংরেজি রসিকতা বুঝতে পারব, আর কখন হাসি-ঠাট্টা মানানসই তা জানব।

## শব্দের খেলা (Puns)
যে শব্দের দুই অর্থ, বা যা অন্য শব্দের মতো শোনায়:
- **"I used to be a baker, but I couldn't make enough dough."** (dough = ময়দার তাল / ঘরোয়া ভাষায় টাকা)
- **"Time flies like an arrow; fruit flies like a banana."** (flies = ওড়ে / মাছি)
- হোটেলের বিজ্ঞাপন: **"Our beds are so comfortable, you'll want to stay in for a while — or a while longer."**

## ব্রিটিশ রসিকতা
- **Understatement (কমিয়ে বলা):** ভয়ংকর ঝড়ের পরে: **"Bit windy today."** = আজ একটু বাতাস।
- **Irony (ব্যঙ্গ):** বৃষ্টির দিনে: **"Lovely weather for a picnic!"**
- **Self-deprecation (নিজেকে নিয়ে মজা):** **"I'm not saying I'm bad at directions, but I once got lost in a lift."**

## কখন ঠাট্টা নয়?
- রাগান্বিত অতিথির সাথে, স্পর্শকাতর বিষয়ে, বা অচেনা সংস্কৃতির মানুষের সাথে।

💡 রসিকতা না বুঝলে বলাই যায়: **"I think I missed the joke — what does … mean here?"** বাংলায়ও শব্দের খেলা আছে (যেমন ধাঁধায়), তাই নীতিটা চেনা।""",
[('pun', 'تلاعب بالألفاظ', 'শব্দের খেলা'), ('dough', 'عجين / فلوس (عامية)', 'ময়দা / টাকা (ঘরোয়া)'), ('understatement', 'تهوين', 'কমিয়ে বলা'), ('irony', 'سخرية', 'ব্যঙ্গ'), ('self-deprecating', 'يضحك على نفسه', 'নিজেকে নিয়ে মজা করা'), ('miss the joke', 'ما يفهمش النكتة', 'রসিকতা না বোঝা'), ('witty', 'ظريف / سريع البديهة', 'রসিক'), ('punchline', 'قفلة النكتة', 'রসিকতার মূল অংশ'), ('inappropriate', 'غير لائق', 'অনুপযুক্ত'), ('double meaning', 'معنى مزدوج', 'দ্বৈত অর্থ')],
[('Guest', 'How was your day?'), ('Concierge', 'Oh, a bit busy. Only three weddings, a lost parrot and a fire alarm.'), ('Guest', "Ha! That's what I call an understatement."), ('Concierge', 'And the chef quit. He said he couldn\'t make enough dough.'), ('Guest', "Wait — I think I missed the joke. What does 'dough' mean here?"), ('Concierge', "It's a pun: dough is what you make bread with, and it's also slang for money.")],
['I think I missed the joke.', 'Bit windy today.', 'Lovely weather for a picnic!', "That's what I call an understatement.", "It's a pun.", 'It has a double meaning.'],
[mc('After a terrible storm, someone says "Bit windy today." This is…', 'understatement', 'exaggeration', 'a complaint letter', why=('تهوين.', 'কমিয়ে বলা।')),
 mc('"Lovely weather for a picnic!" on a rainy day is…', 'irony', 'a weather forecast', 'a real invitation', why=('سخرية.', 'ব্যঙ্গ।')),
 gap("Sorry, I think I ___ the joke.", ['missed'], why=('missed the joke.', 'missed the joke।')),
 mc('A pun usually depends on…', 'a word with two meanings', 'a long story', 'a sad ending', why=('معنى مزدوج.', 'দ্বৈত অর্থ।')),
 mc('When is humour usually a bad idea?', 'with an angry guest', 'with a relaxed friend', 'at a comedy show', why=('مع ضيف غاضب.', 'রাগান্বিত অতিথির সাথে।'))],
('speak', 'Explain one pun, one example of understatement and one example of irony in your own words. Then tell a short, self-deprecating story about yourself.',
 'اشرح بكلماتك تلاعب بالألفاظ واحد، ومثال تهوين، ومثال سخرية. وبعدين احكِ قصة قصيرة بتضحك فيها على نفسك.',
 'নিজের ভাষায় একটি pun, একটি understatement আর একটি irony-র উদাহরণ ব্যাখ্যা করুন। তারপর নিজেকে নিয়ে মজা করে একটি ছোট গল্প বলুন।')))

add(L2('C2.3.4', 'متابعة محادثة سريعة بين متحدثين أصليين', 'মাতৃভাষীদের দ্রুত কথোপকথন অনুসরণ', 'Fast native conversation',
"""## هدف الدرس
أتابع محادثة سريعة بين متحدثين أصليين: الكلام المتصل، والمقاطعة، والإشارات الخفية.

## ظواهر الكلام السريع
- **ربط الكلمات:** **What are you doing?** ← «Whatcha doin'?»
- **حذف الأصوات:** **I don't know** ← «I dunno» / **going to** ← «gonna»
- **الأصوات الضعيفة:** **for, to, and, of** ← «fə, tə, n, ə»
- **المقاطعة والتداخل:** **Sorry, go on.** / **No, you first.** / **Hang on—**

## إشارات تساعدك تفهم
- **Anyway, …** = نرجع للموضوع / بيقفل حكاية.
- **The thing is…** = جاي الكلام المهم.
- **So basically…** = جاي تلخيص.
- **Long story short…** = هيختصر.

## استراتيجيات للاستماع
1. ركّز على الكلمات المشددة (المهمة بتتقال بقوة).
2. ما توقفش عند كلمة مش فاهمها.
3. استخدم السياق: مين بيتكلم؟ عن إيه؟ إحساسهم إيه؟

💡 لو ضيعت الخيط: **Sorry, I lost you there — what was that about…?**""",
"""## পাঠের লক্ষ্য
মাতৃভাষীদের দ্রুত কথোপকথন অনুসরণ করতে পারব: জোড়া লাগানো কথা, মাঝপথে বাধা, আর সূক্ষ্ম সংকেত।

## দ্রুত কথার বৈশিষ্ট্য
- **শব্দ জুড়ে যাওয়া:** **What are you doing?** ← «Whatcha doin'?»
- **ধ্বনি বাদ পড়া:** **I don't know** ← «I dunno» / **going to** ← «gonna»
- **দুর্বল ধ্বনি:** **for, to, and, of** ← «fə, tə, n, ə»
- **বাধা ও একসাথে কথা:** **Sorry, go on.** / **No, you first.** / **Hang on—**

## বুঝতে সাহায্যকারী সংকেত
- **Anyway, …** = মূল কথায় ফেরা / গল্প শেষ করা।
- **The thing is…** = এবার জরুরি কথা আসছে।
- **So basically…** = সারসংক্ষেপ আসছে।
- **Long story short…** = সংক্ষেপে বলছি।

## শোনার কৌশল
1. জোর দিয়ে বলা শব্দে মন দিন (জরুরি শব্দ জোরে বলা হয়)।
2. না-বোঝা একটা শব্দে আটকে যাবেন না।
3. প্রসঙ্গ কাজে লাগান: কে বলছে? কী নিয়ে? মনোভাব কী?

💡 সূত্র হারিয়ে ফেললে: **Sorry, I lost you there — what was that about…?** = দুঃখিত, ওখানে ধরতে পারিনি…""",
[('connected speech', 'الكلام المتصل', 'জোড়া লাগানো কথা'), ('gonna', 'هيـ (going to)', 'যাচ্ছি (going to)'), ('dunno', 'معرفش', 'জানি না'), ('interrupt', 'يقاطع', 'বাধা দেওয়া'), ('hang on', 'استنى', 'একটু দাঁড়াও'), ('anyway', 'على كل حال', 'যাই হোক'), ('long story short', 'من الآخر', 'সংক্ষেপে'), ('stressed word', 'كلمة مشددة', 'জোর দেওয়া শব্দ'), ('lose the thread', 'يتوه من الكلام', 'সূত্র হারানো'), ('overlap', 'تداخل', 'একসাথে কথা বলা')],
[('Jake', "So I'm at the airport, right, and I dunno, the gate's just — gone."), ('Mia', "Gone? Whaddaya mean, gone?"), ('Jake', "Like, they moved it. Long story short, I'm running through Terminal 3 with—"), ('Mia', 'Hang on, hang on — Terminal 3? I thought you were flying from 2.'), ('Jake', "Exactly! The thing is, nobody told us. Anyway, I made it. Just."), ('Mia', "Classic. So basically you're gonna be early next time?")],
["I dunno.", "Whaddaya mean?", 'Long story short, …', 'Hang on, hang on.', 'The thing is, …', "Sorry, I lost you there."],
[mc('"Gonna" is the fast form of…', 'going to', 'go on', 'gone now', why=('gonna = going to.', 'gonna = going to।')),
 mc('"Long story short" means the speaker will…', 'summarise quickly', 'tell a very long story', 'stop talking', why=('هيختصر.', 'সংক্ষেপে বলবে।')),
 gap('Sorry, I ___ you there. What did you say about the gate?', ['lost'], why=('I lost you = تهت منك.', 'I lost you = আপনাকে ধরতে পারিনি।')),
 mc('"Hang on" means…', 'wait a moment', 'go away', 'hang up the phone', why=('استنى.', 'একটু দাঁড়াও।')),
 mc('Which listening strategy helps most?', 'focus on stressed words and context', 'stop at every unknown word', 'translate every word', why=('الكلمات المشددة والسياق.', 'জোর দেওয়া শব্দ ও প্রসঙ্গ।'))],
('speak', 'Listen to the dialogue twice with the text hidden. Then retell what happened in your own words and say which fast forms (gonna, dunno, whaddaya) you heard.',
 'اسمع الحوار مرتين والنص مخفي. وبعدين احكِ اللي حصل بكلماتك وقول أنهي صيغ سريعة سمعتها (gonna، dunno، whaddaya).',
 'লেখা লুকিয়ে সংলাপটি দুবার শুনুন। তারপর নিজের ভাষায় কী ঘটেছিল বলুন, আর কোন দ্রুত রূপগুলো (gonna, dunno, whaddaya) শুনেছেন তা বলুন।')))

add(L2('C2.3.5', 'مراجعة الوحدة 3 + تحدّث: محادثة عفوية بطبيعية المتحدث الأصلي', 'ইউনিট ৩ রিভিউ + কথা বলা: মাতৃভাষীর মতো স্বতঃস্ফূর্ত আলাপ', 'Review: spontaneous native-like conversation',
"""## مراجعة سريعة للوحدة
- الأفعال المركبة متعددة المعاني / تعابير الإعلام / الدعابة / الكلام السريع

## مهمة اليوم: دردشة 3–4 دقايق مع زميل في البريك
الموضوع حر، بس حاول تستخدم أدوات المتحدث الأصلي بطبيعية:

**ردود الفعل السريعة (backchannelling):**
- **No way!** / **You're kidding!** / **Tell me about it.** (= أنا عارف، حصل لي) / **Fair enough.**

**تغيير الموضوع بنعومة:**
- **That reminds me…** / **Speaking of…** / **Anyway, how's…?**

**التعابير في مكانها:**
- **It was a whole new ball game.** / **Something came up.** / **I'm in hot water with my boss.**

**الدعابة الخفيفة:**
- **Well, that went well.** (سخرية بعد موقف وحش)

💡 المحادثة الطبيعية مش أسئلة وأجوبة. اسمع، وعلّق، واحكِ تجربة شبه بتاعتهم، واسأل سؤال متابعة.""",
"""## ইউনিটের দ্রুত রিভিউ
- বহু-অর্থের phrasal verb / সংবাদমাধ্যমের বাগধারা / রসিকতা / দ্রুত কথা

## আজকের কাজ: বিরতিতে সহকর্মীর সাথে ৩–৪ মিনিটের আড্ডা
বিষয় যা খুশি, কিন্তু মাতৃভাষীদের কৌশলগুলো স্বাভাবিকভাবে ব্যবহারের চেষ্টা করুন:

**দ্রুত প্রতিক্রিয়া (backchannelling):**
- **No way!** / **You're kidding!** / **Tell me about it.** (= জানি, আমার সাথেও হয়েছে) / **Fair enough.**

**নরমভাবে প্রসঙ্গ বদল:**
- **That reminds me…** (এটা শুনে মনে পড়ল…) / **Speaking of…** / **Anyway, how's…?**

**জায়গামতো বাগধারা:**
- **It was a whole new ball game.** / **Something came up.** / **I'm in hot water with my boss.**

**হালকা রসিকতা:**
- **Well, that went well.** (খারাপ ঘটনার পর ব্যঙ্গ করে)

💡 স্বাভাবিক আলাপ মানে প্রশ্ন-উত্তর নয়। শুনুন, মন্তব্য করুন, তাদের মতো নিজের অভিজ্ঞতা বলুন, আর পরের প্রশ্ন করুন। আমাদের «চায়ের আড্ডা»র মতোই!""",
[('backchannel', 'ردود فعل قصيرة أثناء الاستماع', 'শুনতে শুনতে ছোট প্রতিক্রিয়া'), ('no way', 'مستحيل! (اندهاش)', 'অসম্ভব! (বিস্ময়)'), ("you're kidding", 'بتهزر!', 'মজা করছ!'), ('tell me about it', 'قول لي عنها (أنا عارف)', 'আর বোলো না (জানি)'), ('that reminds me', 'ده فكرني', 'এটা শুনে মনে পড়ল'), ('speaking of', 'بمناسبة', 'কথা যখন উঠলই'), ('follow-up question', 'سؤال متابعة', 'পরের প্রশ্ন'), ('chat', 'دردشة', 'আড্ডা'), ('relate to', 'يتعاطف / يحس بـ', 'নিজের সাথে মেলানো'), ('small talk', 'كلام خفيف', 'হালকা আলাপ')],
[('Priya', "How was your weekend?"), ('Tom', "Don't ask. I got locked out of my flat at midnight."), ('Priya', "No way! What did you do?"), ('Tom', "Waited two hours for a locksmith. Well, that went well."), ('Priya', 'Tell me about it — the same thing happened to me last year. Speaking of flats, did you find a new one?'), ('Tom', "Not yet. Something came up with the landlord. Anyway, how's your new job going?")],
['No way!', "You're kidding!", 'Tell me about it.', 'That reminds me…', 'Speaking of…', 'Anyway, how\'s…?'],
[mc('Your friend says the bus was late again. You reply (I know, it happens to me too):', 'Tell me about it.', 'Tell me everything about it in detail.', 'No, it wasn\'t.', why=('Tell me about it = أنا عارف.', 'Tell me about it = জানি।')),
 mc('Which phrase changes the topic smoothly?', 'Speaking of…', 'Stop talking.', 'In conclusion…', why=('Speaking of = بمناسبة.', 'Speaking of = কথা যখন উঠলই।')),
 gap('That ___ me — I need to call my sister!', ['reminds'], why=('That reminds me.', 'That reminds me।')),
 mc('After everything goes wrong, "Well, that went well" is…', 'ironic', 'a real compliment', 'a question', why=('سخرية.', 'ব্যঙ্গ।')),
 mc('A natural conversation includes…', 'listening, reacting, sharing and follow-up questions', 'only questions', 'only answers', why=('تفاعل كامل.', 'পূর্ণ আদান-প্রদান।'))],
('speak', 'Have a 3–4 minute spontaneous chat with a partner about a recent weekend or problem. Use at least three backchannel reactions, one smooth topic change and two idioms.',
 'اعمل دردشة عفوية 3–4 دقايق مع زميل عن ويك إند أو مشكلة حصلت قريب. استخدم 3 ردود فعل سريعة على الأقل، وتغيير موضوع ناعم، وتعبيرين.',
 'একজন সঙ্গীর সাথে সাম্প্রতিক কোনো সপ্তাহান্ত বা সমস্যা নিয়ে ৩–৪ মিনিট স্বতঃস্ফূর্ত আড্ডা দিন। অন্তত তিনটি দ্রুত প্রতিক্রিয়া, একটি নরম প্রসঙ্গ বদল আর দুটি বাগধারা ব্যবহার করুন।')))
