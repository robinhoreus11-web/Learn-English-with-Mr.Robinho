# B1 lessons (original content): units 3–4 gaps.
from advanced_kit import L2, mc, gap

B1b = []
add = B1b.append

add(L2('B1.3.2', 'يمكن، ربما، غالبًا: درجة الاحتمال', 'হয়তো, সম্ভবত: সম্ভাবনার মাত্রা', 'Might, may, probably',
"""## هدف الدرس
أعبّر عن درجة احتمال حدوث حاجة في المستقبل.

## من الأكيد للمستحيل
- **will definitely** = أكيد 100%: The bus will definitely be late.
- **will probably** = غالبًا 80%: It will probably rain.
- **may / might** = ممكن 50%: I **might** go out tonight. / She **may** call later.
- **probably won't** = غالبًا لأ: He probably won't come.
- **definitely won't** = مستحيل: I definitely won't forget.

## ترتيب الكلمات
- **probably / definitely** بعد will: It **will probably** rain.
- لكن قبل won't: It **probably won't** rain.
- **might / may** + الفعل الأساسي: I might **go** (مش might to go).

## عبارات تانية
- **I'm not sure. Maybe.** = مش متأكد. يمكن.
- **It depends on the weather.** = حسب الجو.

💡 **maybe** في أول الجملة، و**may be** (فعل) جوّاها: **Maybe** he's busy. = He **may be** busy.""",
"""## পাঠের লক্ষ্য
ভবিষ্যতে কিছু ঘটার সম্ভাবনা কতটা, তা প্রকাশ করতে পারব।

## নিশ্চিত থেকে অসম্ভব পর্যন্ত
- **will definitely** = নিশ্চিত ১০০%: The bus will definitely be late.
- **will probably** = সম্ভবত ৮০%: It will probably rain.
- **may / might** = হয়তো ৫০%: I **might** go out tonight. / She **may** call later.
- **probably won't** = সম্ভবত না: He probably won't come.
- **definitely won't** = কিছুতেই না: I definitely won't forget.

## শব্দের ক্রম
- **probably / definitely** বসে will-এর পরে: It **will probably** rain.
- কিন্তু won't-এর আগে: It **probably won't** rain.
- **might / may** + ক্রিয়ার মূল রূপ: I might **go** (might to go নয়)।

## অন্য বাক্যাংশ
- **I'm not sure. Maybe.** = নিশ্চিত না। হয়তো।
- **It depends on the weather.** = আবহাওয়ার উপর নির্ভর করে।

💡 **maybe** (হয়তো) বাক্যের শুরুতে, আর **may be** (ক্রিয়া) বাক্যের ভেতরে: **Maybe** he's busy. = He **may be** busy.""",
[('might', 'ربما', 'হয়তো'), ('may', 'قد / ممكن', 'হতে পারে'), ('probably', 'على الأرجح', 'সম্ভবত'), ('definitely', 'بالتأكيد', 'নিশ্চিতভাবে'), ('maybe', 'يمكن', 'হয়তো'), ('depend on', 'يعتمد على', 'নির্ভর করা'), ('forecast', 'توقعات الطقس', 'পূর্বাভাস'), ('chance', 'فرصة / احتمال', 'সম্ভাবনা'), ('likely', 'محتمل', 'সম্ভাব্য'), ('sure', 'متأكد', 'নিশ্চিত')],
[('Guest', 'Will the beach be busy tomorrow?'), ('Reception', "It's a holiday, so it will probably be very busy."), ('Guest', 'And the weather?'), ('Reception', "The forecast says it might rain in the afternoon."), ('Guest', 'So maybe we should go in the morning.'), ('Reception', "Good idea. You definitely won't find a parking space after twelve.")],
['It will probably rain tomorrow.', 'I might be late.', 'She may call you later.', "He probably won't come.", "I'm not sure. Maybe.", 'It depends on the weather.'],
[mc('It ___ rain tonight. Take an umbrella. (50%)', 'might', 'will definitely', "definitely won't", why=('50% = might.', '৫০% = might।')),
 mc('Choose the correct word order.', 'It will probably be hot.', 'It probably will be hot.', 'It will be probably hot.', why=('probably بعد will.', 'will-এর পরে probably।')),
 mc('Choose the correct sentence.', "He probably won't come.", "He won't probably come.", "He won't come probably.", why=('probably قبل won\'t.', "won't-এর আগে probably।")),
 gap('I might ___ (go) to the gym later.', ['go'], why=('might + الفعل الأساسي.', 'might + ক্রিয়ার মূল রূপ।')),
 mc('"___ he is busy." (at the start)', 'Maybe', 'May be', 'Might', why=('في أول الجملة: Maybe.', 'বাক্যের শুরুতে: Maybe।'))],
('speak', 'Talk about next week: say two things you will definitely do, two things you might do, and one thing you probably won\'t do.',
 'اتكلم عن الأسبوع الجاي: حاجتين أكيد هتعملهم، وحاجتين ممكن تعملهم، وحاجة غالبًا مش هتعملها.',
 'আগামী সপ্তাহ নিয়ে বলুন: দুটি কাজ যা নিশ্চিতভাবে করবেন, দুটি যা হয়তো করবেন, আর একটি যা সম্ভবত করবেন না।')))

add(L2('B1.3.5', 'مراجعة الوحدة 3 + تحدّث: أتفاوض على خطة مع زميل', 'ইউনিট ৩ রিভিউ + কথা বলা: সহকর্মীর সাথে পরিকল্পনা নিয়ে আলোচনা', 'Review: agreeing a plan',
"""## مراجعة سريعة للوحدة
- المستقبل: I'm going to… / I'm meeting… / I'll…
- الاحتمال: might / probably / definitely
- الشرط: If it rains, we'll stay inside.

## مهمة اليوم: إنت وزميلك بتنظموا حفلة للموظفين
لازم تتفقوا على: اليوم، والمكان، والأكل، والميزانية.
- **اقتراح:** **How about** Thursday? / **Why don't we** book the garden?
- **موافقة:** **That sounds good.** / **Fair enough.**
- **اعتراض بلطف:** **I see your point, but** Thursday might be busy.
- **حل وسط:** **What if we** compromise and do it on Wednesday?
- **شرط:** **If** the weather is bad, **we'll** move inside.

💡 الاتفاق النهائي: **OK, so we've agreed: Wednesday, in the garden, and a buffet.**""",
"""## ইউনিটের দ্রুত রিভিউ
- ভবিষ্যৎ: I'm going to… / I'm meeting… / I'll…
- সম্ভাবনা: might / probably / definitely
- শর্ত: If it rains, we'll stay inside.

## আজকের কাজ: আপনি ও সহকর্মী কর্মীদের জন্য একটি পার্টির আয়োজন করছেন
দিন, জায়গা, খাবার আর বাজেট নিয়ে একমত হতে হবে।
- **প্রস্তাব:** **How about** Thursday? / **Why don't we** book the garden?
- **রাজি হওয়া:** **That sounds good.** / **Fair enough.** (ঠিক আছে, যুক্তি আছে)
- **ভদ্রভাবে আপত্তি:** **I see your point, but** Thursday might be busy.
- **মাঝামাঝি সমাধান:** **What if we** compromise and do it on Wednesday?
- **শর্ত:** **If** the weather is bad, **we'll** move inside.

💡 শেষে চূড়ান্ত সিদ্ধান্ত বলুন: **OK, so we've agreed: Wednesday, in the garden, and a buffet.**""",
[('suggest', 'يقترح', 'প্রস্তাব করা'), ('agree', 'يوافق', 'একমত হওয়া'), ('compromise', 'حل وسط', 'আপস / মাঝামাঝি সমাধান'), ('budget', 'ميزانية', 'বাজেট'), ('fair enough', 'معقول / ماشي', 'ঠিক আছে, যুক্তিসঙ্গত'), ('point', 'وجهة نظر', 'যুক্তি / মত'), ('instead', 'بدلًا من', 'তার বদলে'), ('decide', 'يقرر', 'সিদ্ধান্ত নেওয়া'), ('option', 'خيار', 'বিকল্প'), ('in that case', 'في هذه الحالة', 'সেক্ষেত্রে')],
[('Mona', 'How about Thursday evening for the staff party?'), ('Adel', "I see your point, but Thursday might be busy with the wedding."), ('Mona', 'What if we do it on Wednesday instead?'), ('Adel', "That sounds good. If the weather is nice, we'll use the garden."), ('Mona', 'And if it rains?'), ('Adel', "In that case, we'll move to the small hall. So we've agreed: Wednesday.")],
['How about Thursday?', "Why don't we book the garden?", 'I see your point, but…', 'What if we do it on Wednesday instead?', "If it rains, we'll move inside.", "OK, so we've agreed."],
[mc('"___ Thursday?" (suggestion)', 'How about', 'What about to', 'Why not to', why=('How about + اسم/ing = اقتراح.', 'How about + বিশেষ্য/ing = প্রস্তাব।')),
 mc('If the weather ___ bad, we will move inside.', 'is', 'will be', 'was', why=('بعد if في الشرط الأول: مضارع بسيط.', 'প্রথম শর্তে if-এর পরে present simple।')),
 gap("I see your ___, but it's too expensive.", ['point'], why=('I see your point = فاهم وجهة نظرك.', 'I see your point = আপনার যুক্তি বুঝি।')),
 mc('Which phrase means you accept a compromise?', 'Fair enough.', 'No way.', 'I disagree completely.', why=('Fair enough = ماشي، معقول.', 'Fair enough = ঠিক আছে।')),
 mc("Why don't we ___ a buffet?", 'order', 'to order', 'ordering', why=("Why don't we + الفعل الأساسي.", "Why don't we + ক্রিয়ার মূল রূপ।"))],
('speak', 'Role-play with a colleague: plan a staff event. Suggest, disagree politely, find a compromise, add one "if" sentence and finish by repeating what you agreed.',
 'مثّل مع زميل: خططوا لحدث للموظفين. اقترح، واعترض بلطف، ولاقي حل وسط، وقول جملة بـ if، واختم بتكرار اللي اتفقتوا عليه.',
 'সহকর্মীর সাথে রোল-প্লে: কর্মীদের একটি অনুষ্ঠানের পরিকল্পনা করুন। প্রস্তাব দিন, ভদ্রভাবে আপত্তি করুন, মাঝামাঝি সমাধান খুঁজুন, একটি if-বাক্য বলুন, আর শেষে যা ঠিক হলো তা আবার বলুন।')))

add(L2('B1.4.1', 'في رأيي…: أعطي رأيي وأبرّره', 'আমার মতে…: মত দেওয়া ও যুক্তি দেখানো', 'In my opinion…',
"""## هدف الدرس
أقول رأيي بوضوح وأدعمه بسبب ومثال.

## تقول رأيك إزاي
- **In my opinion, …** / **I think (that)…** / **Personally, I believe…**
- **I'm sure that…** (متأكد) / **I'm not sure, but I feel…** (مش متأكد)

## السبب والمثال
- **because** + جملة: …because it saves time.
- **because of** + اسم: …because of the traffic.
- **For example, …** / **such as …**

## نموذج قصير
**In my opinion, working from home is better for many people. Firstly, it saves time because you don't travel. For example, I spend two hours a day in traffic. However, some people feel lonely at home.**

## تسأل عن رأي غيرك
- **What do you think about…?** / **How do you feel about…?**

💡 بلاش «According to me» — مش طبيعية. قول **In my opinion** أو **I think**.""",
"""## পাঠের লক্ষ্য
স্পষ্টভাবে নিজের মত বলতে পারব আর কারণ ও উদাহরণ দিয়ে সমর্থন করতে পারব।

## মত কীভাবে বলবেন
- **In my opinion, …** (আমার মতে) / **I think (that)…** / **Personally, I believe…**
- **I'm sure that…** (নিশ্চিত) / **I'm not sure, but I feel…** (নিশ্চিত নই)

## কারণ ও উদাহরণ
- **because** + বাক্য: …because it saves time.
- **because of** + বিশেষ্য: …because of the traffic.
- **For example, …** / **such as …**

## ছোট নমুনা
**In my opinion, working from home is better for many people. Firstly, it saves time because you don't travel. For example, I spend two hours a day in traffic. However, some people feel lonely at home.**

(আমার মতে অনেকের জন্য বাসা থেকে কাজ করা ভালো। প্রথমত, যাতায়াত লাগে না বলে সময় বাঁচে। যেমন, আমি দিনে দুই ঘণ্টা যানজটে কাটাই। তবে কেউ কেউ বাসায় একা লাগে।)

## অন্যের মত জানতে চাওয়া
- **What do you think about…?** / **How do you feel about…?**

💡 «According to me» বলবেন না — এটা স্বাভাবিক শোনায় না (বাংলার «আমার মতে» থেকে অনেকে এভাবে অনুবাদ করেন)। বলুন **In my opinion** বা **I think**।""",
[('opinion', 'رأي', 'মত'), ('personally', 'شخصيًا', 'ব্যক্তিগতভাবে'), ('believe', 'يعتقد', 'বিশ্বাস করা'), ('reason', 'سبب', 'কারণ'), ('because of', 'بسبب', '-এর কারণে'), ('for example', 'على سبيل المثال', 'যেমন / উদাহরণস্বরূপ'), ('however', 'ومع ذلك', 'তবে / তবুও'), ('firstly', 'أولًا', 'প্রথমত'), ('save time', 'يوفر الوقت', 'সময় বাঁচানো'), ('lonely', 'وحيد', 'একাকী')],
[('Host', 'What do you think about working from home?'), ('Huda', 'In my opinion, it is great for many jobs.'), ('Host', 'Why do you think so?'), ('Huda', "Because it saves time. For example, I don't sit in traffic for two hours."), ('Host', 'Are there any problems?'), ('Huda', "Personally, I believe some people feel lonely. However, it's still better for me.")],
['In my opinion, …', 'I think that…', 'Because it saves time.', 'For example, …', 'However, some people disagree.', 'What do you think about…?'],
[mc('Which is the most natural way to give an opinion?', 'In my opinion, …', 'According to me, …', 'As my opinion, …', why=('In my opinion هي الطبيعية.', 'In my opinion স্বাভাবিক।')),
 mc("We stayed at home ___ the rain.", 'because of', 'because', 'so', why=('because of + اسم.', 'because of + বিশেষ্য।')),
 mc("I like this job ___ the people are friendly.", 'because', 'because of', 'for example', why=('because + جملة.', 'because + বাক্য।')),
 gap('Many cities are expensive, ___ example, London and Dubai.', ['for'], why=('for example = مثلًا.', 'for example = যেমন।')),
 mc('"It is cheap. ___, it is very slow." (contrast)', 'However', 'For example', 'Because', why=('However للتضاد.', 'বৈপরীত্য বোঝাতে However।'))],
('speak', 'Give your opinion in one minute: "Is it better to live in a big city or a small town?" Use in my opinion, because, for example and however.',
 'قول رأيك في دقيقة: «الأحسن تعيش في مدينة كبيرة ولا بلد صغيرة؟» استخدم in my opinion وbecause وfor example وhowever.',
 'এক মিনিটে মত দিন: «বড় শহরে থাকা ভালো, নাকি ছোট শহরে?» in my opinion, because, for example আর however ব্যবহার করুন।')))

add(L2('B1.4.2', 'مش حلو زي…: مقارنة أدق', 'ততটা ভালো নয়…: আরও নির্ভুল তুলনা', 'Not as good as…',
"""## هدف الدرس
أقارن بدقة: فرق كبير، فرق صغير، أو نفس الشيء.

## فرق كبير أو صغير
- **much / far / a lot** + مقارنة: This hotel is **much** cheaper. (فرق كبير)
- **a bit / slightly / a little** + مقارنة: The room is **a bit** smaller. (فرق صغير)

## نفس الشيء أو أقل
- **as … as** = زي: The new phone is **as fast as** the old one.
- **not as … as** = مش زي: The bus is **not as fast as** the train.
- **not quite as … as** = أقل بشوية.

## عبارات مفيدة
- **the same as** = نفس: My job is **the same as** yours.
- **similar to** = شبه: Omani food is **similar to** Emirati food.
- **different from** = مختلف عن.
- **the more…, the more…**: **The more** you practise, **the better** you speak.

💡 «very cheaper» غلط. قبل المقارنة نقول **much / a lot / a bit**، مش very.""",
"""## পাঠের লক্ষ্য
নির্ভুলভাবে তুলনা করতে পারব: বড় পার্থক্য, ছোট পার্থক্য, বা একই রকম।

## বড় বা ছোট পার্থক্য
- **much / far / a lot** + তুলনা: This hotel is **much** cheaper. (অনেক বেশি সস্তা)
- **a bit / slightly / a little** + তুলনা: The room is **a bit** smaller. (একটু ছোট)

## একই রকম বা কম
- **as … as** = সমান: The new phone is **as fast as** the old one.
- **not as … as** = ততটা নয়: The bus is **not as fast as** the train.
- **not quite as … as** = একটু কম।

## কাজের বাক্যাংশ
- **the same as** = একই: My job is **the same as** yours.
- **similar to** = মিল আছে: Omani food is **similar to** Emirati food.
- **different from** = থেকে আলাদা।
- **the more…, the more…**: **The more** you practise, **the better** you speak. = যত বেশি অনুশীলন, তত ভালো বলা।

💡 «very cheaper» ভুল। তুলনার আগে **much / a lot / a bit** বসে, very নয়। বাংলার «অনেক বেশি সস্তা» = **much cheaper**।""",
[('much (+ comparative)', 'أكثر بكثير', 'অনেক বেশি'), ('slightly', 'قليلًا', 'সামান্য'), ('a bit', 'شوية', 'একটু'), ('as … as', 'مثل', 'সমান / মতো'), ('similar to', 'مشابه لـ', '-এর মতো / মিল আছে'), ('different from', 'مختلف عن', '-থেকে আলাদা'), ('the same as', 'نفس', '-এর মতোই একই'), ('quality', 'جودة', 'মান'), ('value', 'قيمة', 'মূল্য'), ('noisy', 'مزعج / صاخب', 'কোলাহলপূর্ণ')],
[('Guest', 'Which room do you recommend, the standard or the deluxe?'), ('Reception', 'The deluxe is much bigger, but it is a lot more expensive.'), ('Guest', 'Is the standard room noisy?'), ('Reception', "It's slightly noisier, but it isn't as noisy as the rooms near the pool."), ('Guest', 'And the view?'), ('Reception', 'The view is the same as the deluxe. Many guests think the standard is better value.')],
['It is much cheaper.', 'The room is a bit smaller.', 'The bus is not as fast as the train.', 'It is similar to Emirati food.', 'My job is the same as yours.', 'The more you practise, the better you speak.'],
[mc('This hotel is ___ cheaper than the other one. (big difference)', 'much', 'very', 'more', why=('فرق كبير: much + مقارنة.', 'বড় পার্থক্য: much + তুলনা।')),
 mc('The train is fast. The bus is slower. → The bus is ___ the train.', 'not as fast as', 'as fast as', 'faster than', why=('مش زي = not as … as.', 'ততটা নয় = not as … as।')),
 gap('Her phone is the same ___ mine.', ['as'], why=('the same as.', 'the same as।')),
 gap('Omani food is similar ___ Emirati food.', ['to'], why=('similar to.', 'similar to।')),
 mc('The ___ you read, the more words you learn.', 'more', 'most', 'much', why=('the more…, the more…', 'the more…, the more…'))],
('speak', 'Compare two places you know (two hotels, two cities or two jobs). Use much, a bit, not as … as and the same as.',
 'قارن بين مكانين تعرفهم (فندقين أو مدينتين أو شغلانتين). استخدم much وa bit وnot as … as وthe same as.',
 'আপনার চেনা দুটি জায়গার তুলনা করুন (দুটি হোটেল, দুটি শহর বা দুটি চাকরি)। much, a bit, not as … as আর the same as ব্যবহার করুন।')))

add(L2('B1.4.5', 'مراجعة الوحدة 4 + تحدّث: أناقش وأدافع عن رأيي', 'ইউনিট ৪ রিভিউ + কথা বলা: আলোচনা ও নিজের মত সমর্থন', 'Review: discuss and defend',
"""## مراجعة سريعة للوحدة
- الرأي: In my opinion… / I think… / Personally…
- السبب والمثال: because / because of / for example
- المقارنة الدقيقة: much better / not as … as
- الربط: however / although / also / so

## مهمة اليوم: نقاش قصير
الموضوع: **"Should hotels ban phones at the swimming pool?"**
1. **رأيك:** In my opinion, …
2. **سببين ومثال:** Firstly… Secondly… For example…
3. **رأي الطرف التاني:** Some people say… However, …
4. **رد على اعتراض:** That's true, but…
5. **الخلاصة:** So, all in all, I think…

## الاتفاق والاختلاف
- **I totally agree.** / **You have a point.**
- **I'm not sure about that.** / **I see it differently.**

💡 الاختلاف المهذب أقوى من الصوت العالي: **I see what you mean, but…**""",
"""## ইউনিটের দ্রুত রিভিউ
- মত: In my opinion… / I think… / Personally…
- কারণ ও উদাহরণ: because / because of / for example
- নির্ভুল তুলনা: much better / not as … as
- সংযোগ: however / although / also / so

## আজকের কাজ: ছোট একটি আলোচনা
বিষয়: **"Should hotels ban phones at the swimming pool?"** (হোটেলের সুইমিং পুলে কি ফোন নিষিদ্ধ করা উচিত?)
1. **আপনার মত:** In my opinion, …
2. **দুটি কারণ ও একটি উদাহরণ:** Firstly… Secondly… For example…
3. **অন্য পক্ষের মত:** Some people say… However, …
4. **আপত্তির জবাব:** That's true, but…
5. **উপসংহার:** So, all in all, I think…

## একমত ও দ্বিমত
- **I totally agree.** / **You have a point.** (আপনার কথায় যুক্তি আছে)
- **I'm not sure about that.** / **I see it differently.** (আমি অন্যভাবে দেখি)

💡 গলা চড়ানোর চেয়ে ভদ্র দ্বিমত বেশি শক্তিশালী: **I see what you mean, but…**""",
[('discuss', 'يناقش', 'আলোচনা করা'), ('ban', 'يمنع', 'নিষিদ্ধ করা'), ('argument', 'حجة', 'যুক্তি'), ('secondly', 'ثانيًا', 'দ্বিতীয়ত'), ('although', 'بالرغم من أن', 'যদিও'), ('all in all', 'بشكل عام / خلاصة القول', 'সব মিলিয়ে'), ('you have a point', 'عندك حق في ده', 'আপনার কথায় যুক্তি আছে'), ('totally', 'تمامًا', 'পুরোপুরি'), ('privacy', 'الخصوصية', 'গোপনীয়তা'), ('relax', 'يسترخي', 'বিশ্রাম নেওয়া')],
[('Nadia', 'Should hotels ban phones at the pool?'), ('Yusuf', 'In my opinion, yes. Firstly, people come to relax.'), ('Nadia', 'You have a point, but some guests need their phones for work.'), ('Yusuf', "That's true. However, loud calls are annoying for everyone."), ('Nadia', 'What about photos? Privacy is important too.'), ('Yusuf', 'Exactly. So, all in all, I think a quiet zone without phones is a good idea.')],
['In my opinion, yes.', 'Firstly, … Secondly, …', 'You have a point, but…', "That's true. However, …", 'I see what you mean, but…', 'So, all in all, I think…'],
[mc('Which phrase introduces the other side?', 'Some people say…', 'All in all…', 'Firstly…', why=('Some people say = رأي الطرف التاني.', 'Some people say = অন্য পক্ষের মত।')),
 mc('"I see what you mean, ___ I disagree."', 'but', 'so', 'because', why=('but للاختلاف المهذب.', 'ভদ্র দ্বিমতে but।')),
 gap('___ in all, I think it is a good idea.', ['All', 'all'], why=('All in all = الخلاصة.', 'All in all = সব মিলিয়ে।')),
 mc('___ it was expensive, we enjoyed it.', 'Although', 'However', 'Because', why=('Although + جملة في نفس الجملة.', 'একই বাক্যে Although + বাক্য।')),
 mc('Which reply agrees politely but partly?', 'You have a point, but…', 'You are wrong.', 'No, never.', why=('موافقة جزئية بأدب.', 'আংশিক ভদ্র সম্মতি।'))],
('speak', 'Give a 1–2 minute talk on "Should hotels ban phones at the pool?": your opinion, two reasons, an example, the other side, and a conclusion.',
 'اتكلم دقيقة لدقيقتين عن «هل الفنادق لازم تمنع الموبايلات عند المسبح؟»: رأيك، وسببين، ومثال، والرأي التاني، والخلاصة.',
 '«হোটেলের পুলে কি ফোন নিষিদ্ধ করা উচিত?» বিষয়ে ১–২ মিনিট বলুন: আপনার মত, দুটি কারণ, একটি উদাহরণ, অন্য পক্ষের মত আর উপসংহার।')))
