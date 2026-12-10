# C1 lessons (original content): review units 1–5.
from advanced_kit import L2, mc, gap

C1a = []
add = C1a.append

add(L2('C1.1.5', 'مراجعة الوحدة 1 + تحدّث: أحلّل حالة عمل', 'ইউনিট ১ রিভিউ + কথা বলা: একটি কেস বিশ্লেষণ', 'Review: analysing a case',
"""## مراجعة سريعة للوحدة
- الاستنتاج عن الماضي: must have / might have / can't have + done
- الشرط المختلط: If I had…, I would be…
- المعنى الضمني والقراءة بين السطور

## مهمة اليوم: لغز في الفندق
**الحالة:** صباح يوم الجمعة، ضيف في الجناح 901 اشتكى إن ساعة غالية اختفت. الباب ما اتكسرش، والخزنة مفتوحة، وعامل الغرف دخل الساعة 10، والضيف رجع من الجيم الساعة 11، وكان فيه حفلة في الجناح بالليل.

**حلّل بصوت عالي:**
- **The thief can't have broken in — the door is fine.**
- **Someone must have known the safe code.**
- **The watch might have been taken during the party.**
- **If the guest had locked the safe, this wouldn't have happened.**

## لغة التحليل
- **The evidence suggests that…** / **It's highly unlikely that…**
- **That would explain why…** / **On the other hand, we can't rule out…**

💡 المحلل الجيد يقيس كل احتمال: must (شبه أكيد)، might (وارد)، can't (مستبعد تمامًا).""",
"""## ইউনিটের দ্রুত রিভিউ
- অতীত নিয়ে অনুমান: must have / might have / can't have + তৃতীয় রূপ
- mixed conditional: If I had…, I would be…
- অন্তর্নিহিত অর্থ ও লাইনের ফাঁকে পড়া

## আজকের কাজ: হোটেলের একটি রহস্য
**ঘটনা:** শুক্রবার সকালে ৯০১ নম্বর স্যুইটের এক অতিথি অভিযোগ করলেন একটি দামি ঘড়ি উধাও। দরজা ভাঙা হয়নি, লকার খোলা ছিল, হাউসকিপার ১০টায় ঢুকেছিলেন, অতিথি ১১টায় জিম থেকে ফিরেছেন, আর আগের রাতে স্যুইটে পার্টি হয়েছিল।

**জোরে জোরে বিশ্লেষণ করুন:**
- **The thief can't have broken in — the door is fine.** = চোর জোর করে ঢুকতে পারে না, দরজা ঠিক আছে।
- **Someone must have known the safe code.** = কেউ নিশ্চয়ই লকারের কোড জানত।
- **The watch might have been taken during the party.** = হয়তো পার্টির সময় ঘড়িটা নেওয়া হয়েছে।
- **If the guest had locked the safe, this wouldn't have happened.**

## বিশ্লেষণের ভাষা
- **The evidence suggests that…** = প্রমাণ বলছে যে… / **It's highly unlikely that…** = খুবই অসম্ভাব্য যে…
- **That would explain why…** / **On the other hand, we can't rule out…** = আবার… বাদ দেওয়া যায় না।

💡 ভালো বিশ্লেষক প্রতিটি সম্ভাবনা মাপেন: must (প্রায় নিশ্চিত), might (সম্ভব), can't (পুরোপুরি বাদ)।""",
[('evidence', 'دليل', 'প্রমাণ'), ('suspect', 'مشتبه به / يشك', 'সন্দেহভাজন / সন্দেহ করা'), ('rule out', 'يستبعد', 'বাদ দেওয়া'), ('unlikely', 'غير محتمل', 'অসম্ভাব্য'), ('break in', 'يقتحم', 'জোর করে ঢোকা'), ('clue', 'مفتاح لغز', 'সূত্র'), ('explain', 'يفسّر', 'ব্যাখ্যা করা'), ('assume', 'يفترض', 'ধরে নেওয়া'), ('conclude', 'يستنتج', 'সিদ্ধান্তে পৌঁছানো'), ('investigate', 'يحقق', 'তদন্ত করা')],
[('Manager', "So, what's your theory about the missing watch?"), ('Security', "The door wasn't forced, so nobody can have broken in."), ('Manager', 'Then someone must have opened the safe.'), ('Security', 'Exactly. The guest might have told the code to a friend at the party.'), ('Manager', "We can't rule out the staff, though."), ('Security', "True, but the evidence suggests the safe was opened at night. The housekeeper only came at ten. That would explain why there's no record.")],
["Someone must have known the code.", "Nobody can have broken in.", 'It might have been taken during the party.', 'The evidence suggests that…', "We can't rule out…", 'That would explain why…'],
[mc('The door is not damaged. The thief ___ broken in.', "can't have", 'must have', 'might have', why=('مستبعد تمامًا: can\'t have.', "পুরো বাদ: can't have।")),
 mc('Only the guest knew the code. Someone ___ told the code to the thief.', 'must have', "can't have", 'should', why=('شبه أكيد: must have.', 'প্রায় নিশ্চিত: must have।')),
 gap("We can't ___ out the possibility that it was lost.", ['rule'], why=('rule out = يستبعد.', 'rule out = বাদ দেওয়া।')),
 mc('If he had locked the safe, the watch ___ stolen.', "wouldn't have been", "won't be", "wasn't", why=('الشرط التالت مبني للمجهول.', 'তৃতীয় শর্ত, passive।')),
 mc('"It\'s highly unlikely" means…', 'it probably did not happen', 'it definitely happened', 'it is very easy', why=('غير محتمل.', 'সম্ভবত ঘটেনি।'))],
('speak', 'Analyse the missing-watch case aloud for 1–2 minutes. Use must have, might have and can\'t have, one conditional sentence, and give your final conclusion.',
 'حلّل لغز الساعة بصوت عالي دقيقة لدقيقتين. استخدم must have وmight have وcan\'t have، وجملة شرطية، وقول استنتاجك النهائي.',
 '১–২ মিনিট জোরে জোরে ঘড়ি হারানোর ঘটনাটি বিশ্লেষণ করুন। must have, might have আর can\'t have, একটি শর্তবাক্য ব্যবহার করুন, এবং চূড়ান্ত সিদ্ধান্ত বলুন।')))

add(L2('C1.2.5', 'مراجعة الوحدة 2 + تحدّث: أقدّم رأيًا بقوة وتأثير', 'ইউনিট ২ রিভিউ + কথা বলা: জোরালো ও প্রভাবশালী মত', 'Review: giving an opinion with impact',
"""## مراجعة سريعة للوحدة
- التركيز (Cleft): **What I need is…** / **It was the staff who…**
- التقديم (Inversion): **Never have I…** / **Not only… but also…**
- تنويع الجمل
- فهم السخرية والدعابة

## مهمة اليوم: رأي في دقيقة واحدة بأقصى تأثير
**الموضوع: "Should every hotel employee learn a second foreign language?"**
1. **افتح بجملة تركيز:** **What really matters in hospitality is communication.**
2. **قوّي بالتقديم:** **Not only does it help guests, but it also opens doors for staff.**
3. **مثال شخصي قصير.**
4. **جملة قصيرة قوية بعد جملة طويلة:** **It changed everything.**
5. **اختم بتركيز:** **What I'm asking for is simple: training for everyone.**

## أدوات التأثير
- القاعدة التلاتية: **clear, kind and confident.**
- السؤال البلاغي: **Who wouldn't want that?**

💡 الجملة القصيرة بعد الطويلة زي الخبطة على الطاولة. استخدمها مرة أو مرتين بس.""",
"""## ইউনিটের দ্রুত রিভিউ
- জোর দেওয়া (cleft): **What I need is…** / **It was the staff who…**
- উল্টো ক্রম (inversion): **Never have I…** / **Not only… but also…**
- বাক্যের বৈচিত্র্য
- ব্যঙ্গ ও রসিকতা বোঝা

## আজকের কাজ: সর্বোচ্চ প্রভাব নিয়ে এক মিনিটে মত
**বিষয়: "Should every hotel employee learn a second foreign language?"** (প্রত্যেক হোটেলকর্মীর কি দ্বিতীয় একটি বিদেশি ভাষা শেখা উচিত?)
1. **জোর দেওয়া বাক্যে শুরু:** **What really matters in hospitality is communication.**
2. **উল্টো ক্রমে জোর:** **Not only does it help guests, but it also opens doors for staff.**
3. **ছোট একটি ব্যক্তিগত উদাহরণ।**
4. **লম্বা বাক্যের পরে ছোট জোরালো বাক্য:** **It changed everything.**
5. **জোর দিয়ে শেষ:** **What I'm asking for is simple: training for everyone.**

## প্রভাব তৈরির কৌশল
- তিনের নিয়ম: **clear, kind and confident.**
- অলংকারিক প্রশ্ন: **Who wouldn't want that?** = কে না এটা চাইবে?

💡 লম্বা বাক্যের পরে ছোট বাক্য যেন টেবিলে হাত চাপড়ানো। এক-দুবারই যথেষ্ট।""",
[('what matters', 'اللي يهم', 'যা আসল'), ('not only… but also', 'ليس فقط… بل أيضًا', 'শুধু… নয়, …ও'), ('never have I', 'عمري ما', 'কখনো আমি… নি'), ('rhetorical question', 'سؤال بلاغي', 'অলংকারিক প্রশ্ন'), ('emphasis', 'تأكيد', 'জোর'), ('impact', 'تأثير', 'প্রভাব'), ('hospitality', 'الضيافة', 'আতিথেয়তা'), ('confident', 'واثق', 'আত্মবিশ্বাসী'), ('open doors', 'يفتح أبواب', 'সুযোগ তৈরি করা'), ('convince', 'يقنع', 'বোঝানো / রাজি করানো')],
[('Chair', 'You have one minute. Should every hotel employee learn a second foreign language?'), ('Nour', 'What really matters in hospitality is communication.'), ('Nour', 'Not only does a second language help guests, but it also opens doors for staff.'), ('Nour', 'When I learned basic Russian, my tips doubled and a guest offered me a job in Moscow. It changed everything.'), ('Nour', "Who wouldn't want happier guests and better careers?"), ('Nour', "So what I'm asking for is simple: free training for everyone.")],
['What really matters is communication.', 'Not only does it help guests, but it also helps staff.', 'Never have I seen such a change.', 'It changed everything.', "Who wouldn't want that?", "What I'm asking for is simple."],
[mc('"Not only ___ it save time, but it also saves money."', 'does', 'it does', 'is', why=('تقديم: Not only + does + فاعل.', 'উল্টো ক্রম: Not only + does + কর্তা।')),
 mc('Which sentence uses a cleft for emphasis?', 'What I need is more time.', 'I need more time.', 'More time I need.', why=('What I need is… = تركيز.', 'What I need is… = জোর।')),
 gap('Never ___ I seen such a beautiful hotel.', ['have'], why=('Never have I + التصريف التالت.', 'Never have I + তৃতীয় রূপ।')),
 mc('"Who wouldn\'t want that?" is…', 'a rhetorical question', 'a real question for information', 'a complaint', why=('سؤال بلاغي مش مستني إجابة.', 'উত্তরের অপেক্ষা ছাড়া অলংকারিক প্রশ্ন।')),
 mc('Why use a very short sentence after a long one?', 'for impact', 'to save paper', 'because grammar requires it', why=('للتأثير.', 'প্রভাবের জন্য।'))],
('speak', 'Give a one-minute opinion with maximum impact on "Should every hotel employee learn a second foreign language?" Use a cleft, an inversion, a short powerful sentence and a rhetorical question.',
 'قول رأيك في دقيقة بأقصى تأثير: «هل كل موظف فندق لازم يتعلم لغة أجنبية تانية؟» استخدم جملة تركيز، وتقديم، وجملة قصيرة قوية، وسؤال بلاغي.',
 '«প্রত্যেক হোটেলকর্মীর কি দ্বিতীয় বিদেশি ভাষা শেখা উচিত?» বিষয়ে এক মিনিটে সর্বোচ্চ প্রভাব নিয়ে মত দিন। cleft, inversion, ছোট জোরালো বাক্য আর একটি অলংকারিক প্রশ্ন ব্যবহার করুন।')))

add(L2('C1.3.5', 'مراجعة الوحدة 3 + تحدّث: أقنع عميلًا بخدمة', 'ইউনিট ৩ রিভিউ + কথা বলা: গ্রাহককে সেবা নিতে রাজি করানো', 'Review: persuading a client',
"""## مراجعة سريعة للوحدة
- أدوات الإقناع: المنطق (logos)، والعاطفة (pathos)، والمصداقية (ethos)
- التخفيف: It might be worth… / I'd suggest that…
- هدف الكاتب وموقفه
- الكتابة الإقناعية

## مهمة اليوم: شركة عايزة تعمل مؤتمرها السنوي، وإنت هتقنعها بفندقك
1. **افهم احتياجهم بسؤال:** **What matters most to you for this event?**
2. **المصداقية:** **We've hosted over 200 conferences, including…**
3. **المنطق:** **Our package includes…, which would save you about 15%.**
4. **العاطفة:** **Imagine your team relaxing by the sea after the sessions.**
5. **الرد على الاعتراض بنعومة:** **I understand budget is a concern. What if we…?**
6. **الخطوة الجاية:** **Shall I send you a tailored proposal by Thursday?**

💡 الإقناع مش ضغط. اسمع أكتر ما تتكلم في الأول، وخلّي العرض يناسب اللي قالوه.""",
"""## ইউনিটের দ্রুত রিভিউ
- রাজি করানোর হাতিয়ার: যুক্তি (logos), আবেগ (pathos), বিশ্বাসযোগ্যতা (ethos)
- নরম করে বলা: It might be worth… / I'd suggest that…
- লেখকের উদ্দেশ্য ও অবস্থান
- প্ররোচনামূলক লেখা

## আজকের কাজ: একটি কোম্পানি তাদের বার্ষিক সম্মেলন করতে চায়, আপনি আপনার হোটেলের জন্য তাদের রাজি করাবেন
1. **প্রশ্ন করে তাদের প্রয়োজন বুঝুন:** **What matters most to you for this event?**
2. **বিশ্বাসযোগ্যতা:** **We've hosted over 200 conferences, including…**
3. **যুক্তি:** **Our package includes…, which would save you about 15%.**
4. **আবেগ:** **Imagine your team relaxing by the sea after the sessions.** = ভাবুন, সেশনের পর আপনার দল সমুদ্রের ধারে বিশ্রাম নিচ্ছে।
5. **নরমভাবে আপত্তির জবাব:** **I understand budget is a concern. What if we…?**
6. **পরের ধাপ:** **Shall I send you a tailored proposal by Thursday?**

💡 রাজি করানো মানে চাপ দেওয়া নয়। শুরুতে বলার চেয়ে বেশি শুনুন, আর তারা যা বলেছে সেই অনুযায়ী প্রস্তাব সাজান।""",
[('persuade', 'يقنع', 'রাজি করানো'), ('package', 'باقة', 'প্যাকেজ'), ('tailored', 'مصمم خصيصًا', 'বিশেষভাবে তৈরি'), ('proposal', 'عرض / مقترح', 'প্রস্তাব'), ('concern', 'قلق / مخاوف', 'চিন্তা / উদ্বেগ'), ('host', 'يستضيف', 'আয়োজন করা'), ('credibility', 'مصداقية', 'বিশ্বাসযোগ্যতা'), ('objection', 'اعتراض', 'আপত্তি'), ('worth', 'يستحق', 'মূল্যবান'), ('deal', 'صفقة', 'চুক্তি')],
[('Client', "We're looking for a venue for our annual conference, about 120 people."), ('Sales', 'Wonderful. What matters most to you for this event?'), ('Client', 'Good technology and a reasonable price.'), ('Sales', "We've hosted over 200 conferences, and our package includes full AV support, which would save you about 15% compared to hiring it separately."), ('Client', "It's still above our budget."), ('Sales', "I understand budget is a concern. What if we included a free sunset dinner? Shall I send you a tailored proposal by Thursday?")],
['What matters most to you?', "We've hosted over 200 conferences.", 'This would save you about 15%.', 'Imagine your team relaxing by the sea.', 'I understand budget is a concern.', 'Shall I send you a tailored proposal?'],
[mc('"We\'ve hosted over 200 events" builds…', 'credibility (ethos)', 'emotion (pathos)', 'a complaint', why=('المصداقية.', 'বিশ্বাসযোগ্যতা।')),
 mc('"Imagine your team relaxing by the sea" uses…', 'emotion (pathos)', 'logic (logos)', 'statistics', why=('العاطفة.', 'আবেগ।')),
 gap('I understand budget is a ___. What if we offer a discount?', ['concern'], why=('concern = قلق.', 'concern = উদ্বেগ।')),
 mc('What should you do first with a new client?', 'ask questions and listen', 'talk about prices immediately', 'show every room', why=('اسمع الأول.', 'আগে শুনুন।')),
 mc('"A proposal designed especially for you" is a ___ proposal.', 'tailored', 'general', 'free', why=('tailored = مخصص.', 'tailored = বিশেষভাবে তৈরি।'))],
('speak', 'Role-play a sales meeting: persuade a company to hold its conference at your hotel. Ask about needs, use ethos, logos and pathos, answer one objection and propose the next step.',
 'مثّل اجتماع مبيعات: أقنع شركة تعمل مؤتمرها في فندقك. اسأل عن احتياجاتهم، واستخدم المصداقية والمنطق والعاطفة، ورد على اعتراض، واقترح الخطوة الجاية.',
 'বিক্রয় মিটিংয়ের রোল-প্লে: একটি কোম্পানিকে আপনার হোটেলে সম্মেলন করতে রাজি করান। প্রয়োজন জানতে চান, ethos, logos ও pathos ব্যবহার করুন, একটি আপত্তির জবাব দিন আর পরের ধাপ প্রস্তাব করুন।')))

add(L2('C1.4.5', 'مراجعة الوحدة 4 + تحدّث: محادثة حرة بلا تحضير', 'ইউনিট ৪ রিভিউ + কথা বলা: প্রস্তুতি ছাড়া মুক্ত আলাপ', 'Review: unprepared conversation',
"""## مراجعة سريعة للوحدة
- التعابير الاصطلاحية في مكانها: a piece of cake, on the same page
- الكلام الطبيعي: you know, I mean, kind of, to be honest
- الفروق بين المترادفات: look/see/watch، big/huge/vast
- لكنات العالم

## مهمة اليوم: 3 دقايق كلام عفوي
السؤال بييجي فجأة، وإنت لازم تتكلم من غير تحضير.

**كسب الوقت بطبيعية:**
- **That's a good question. Let me think…**
- **Well, it's hard to say, but…**
- **How can I put it?**

**توسيع الكلام:**
- **What I mean is…** / **For instance, …** / **The thing is, …**

**إصلاح الغلط من غير ما توقف:**
- **…sorry, I mean…** / **or rather…**

**أمثلة على أسئلة مفاجئة:**
- **What's something most people don't know about you?**
- **If you could change one thing in your job, what would it be?**

💡 الطلاقة مش إنك ما تغلطش. الطلاقة إنك تكمّل الكلام حتى لو غلطت.""",
"""## ইউনিটের দ্রুত রিভিউ
- জায়গামতো বাগধারা: a piece of cake, on the same page
- স্বাভাবিক কথ্য ভঙ্গি: you know, I mean, kind of, to be honest
- সমার্থক শব্দের পার্থক্য: look/see/watch, big/huge/vast
- বিশ্বের নানা উচ্চারণ

## আজকের কাজ: ৩ মিনিট স্বতঃস্ফূর্ত কথা
প্রশ্ন হঠাৎ আসবে, আর প্রস্তুতি ছাড়াই আপনাকে বলতে হবে।

**স্বাভাবিকভাবে সময় নেওয়া:**
- **That's a good question. Let me think…** = ভালো প্রশ্ন, একটু ভাবি…
- **Well, it's hard to say, but…**
- **How can I put it?** = কীভাবে বলি?

**কথা বাড়ানো:**
- **What I mean is…** / **For instance, …** / **The thing is, …** (আসল ব্যাপার হলো…)

**না থেমে ভুল শুধরে নেওয়া:**
- **…sorry, I mean…** / **or rather…** (বরং…)

**হঠাৎ প্রশ্নের উদাহরণ:**
- **What's something most people don't know about you?**
- **If you could change one thing in your job, what would it be?**

💡 সাবলীলতা মানে ভুল না করা নয়। ভুল হলেও কথা চালিয়ে যাওয়াই সাবলীলতা।""",
[('spontaneous', 'عفوي', 'স্বতঃস্ফূর্ত'), ('fluency', 'طلاقة', 'সাবলীলতা'), ('the thing is', 'المشكلة إن / الحكاية إن', 'আসল ব্যাপার হলো'), ('how can I put it', 'إزاي أقولها', 'কীভাবে বলি'), ('or rather', 'أو بالأحرى', 'বরং'), ('to be honest', 'بصراحة', 'সত্যি বলতে'), ('hesitate', 'يتردد', 'দ্বিধা করা'), ('filler', 'كلمة حشو', 'ফাঁকা-ভরাট শব্দ'), ('keep going', 'يكمّل', 'চালিয়ে যাওয়া'), ('on the spot', 'فورًا بدون تحضير', 'তাৎক্ষণিকভাবে')],
[('Partner', "What's something most people don't know about you?"), ('Karim', "That's a good question. Let me think… Well, I used to sing in a band."), ('Partner', 'Really? What kind of music?'), ('Karim', 'Kind of rock, or rather pop-rock. The thing is, we were terrible!'), ('Partner', 'Ha! Would you do it again?'), ('Karim', "To be honest, maybe. How can I put it? It wasn't about the music, it was about the friends.")],
["That's a good question. Let me think…", "Well, it's hard to say, but…", 'How can I put it?', 'The thing is, …', '…or rather…', "To be honest, …"],
[mc('You need a few seconds to think. You say:', "That's a good question. Let me think…", 'Stop.', 'I don\'t speak.', why=('كسب وقت بطبيعية.', 'স্বাভাবিকভাবে সময় নেওয়া।')),
 mc('You want to correct yourself: "It was blue, ___ green."', 'or rather', 'for instance', 'by the way', why=('or rather = أو بالأحرى.', 'or rather = বরং।')),
 gap('The ___ is, I don\'t have enough time.', ['thing'], why=('The thing is = الحكاية إن.', 'The thing is = আসল ব্যাপার হলো।')),
 mc('What is fluency?', 'continuing to speak even after small mistakes', 'never making mistakes', 'speaking very fast', why=('الطلاقة = الاستمرار.', 'সাবলীলতা = চালিয়ে যাওয়া।')),
 mc('"To be honest" means…', 'I am telling you what I really think', 'I am lying', 'I am not sure of the facts', why=('بصراحة.', 'সত্যি বলতে।'))],
('speak', 'Ask a partner (or yourself) three surprise questions and answer each for one minute without preparation. Use at least two time-gaining phrases and one self-correction.',
 'اسأل زميلك (أو نفسك) 3 أسئلة مفاجئة وجاوب على كل واحد دقيقة من غير تحضير. استخدم عبارتين لكسب الوقت وتصحيح لنفسك مرة.',
 'একজন সঙ্গীকে (বা নিজেকে) তিনটি হঠাৎ প্রশ্ন করুন এবং প্রস্তুতি ছাড়া প্রতিটির উত্তর এক মিনিট দিন। অন্তত দুটি সময়-নেওয়ার বাক্যাংশ আর একবার নিজেকে শুধরে নেওয়া ব্যবহার করুন।')))

add(L2('C1.5.5', 'مراجعة الوحدة 5 + تحدّث: نقاش أكاديمي (الآيلتس الجزء 3)', 'ইউনিট ৫ রিভিউ + কথা বলা: একাডেমিক আলোচনা (IELTS পার্ট ৩)', 'Review: academic discussion (IELTS Part 3)',
"""## مراجعة سريعة للوحدة
- التسمية (Nominalisation): **The growth of tourism** بدل **Tourism grew**
- المفردات الأكاديمية: significant, factor, impact, approach
- الحجة في النص الأكاديمي
- المقال المتوازن

## مهمة اليوم: أسئلة الجزء 3 من الآيلتس
أسئلة عامة ومجردة، والإجابة المثالية 3–5 جمل:
1. **جاوب مباشرة:** **I'd say that technology has largely improved education.**
2. **السبب:** **This is mainly because…**
3. **مثال أو مقارنة:** **In my country, for example, … whereas in the past…**
4. **الجانب التاني (اختياري):** **That said, there are some drawbacks…**

**أسئلة للتدريب:**
- **Why do you think people travel more today than in the past?**
- **Should governments limit the number of tourists in historic cities?**
- **How might work change in the next 20 years?**

💡 في الجزء 3 الممتحن عايز **تحليل** مش قصة شخصية. استخدم it depends on… / to a large extent / in the long run.""",
"""## ইউনিটের দ্রুত রিভিউ
- nominalisation: **The growth of tourism** (Tourism grew-এর বদলে)
- একাডেমিক শব্দভান্ডার: significant, factor, impact, approach
- একাডেমিক লেখায় যুক্তি
- ভারসাম্যপূর্ণ প্রবন্ধ

## আজকের কাজ: IELTS পার্ট ৩-এর প্রশ্ন
সাধারণ ও বিমূর্ত প্রশ্ন; আদর্শ উত্তর ৩–৫ বাক্যে:
1. **সরাসরি উত্তর:** **I'd say that technology has largely improved education.**
2. **কারণ:** **This is mainly because…**
3. **উদাহরণ বা তুলনা:** **In my country, for example, … whereas in the past…**
4. **অন্য দিক (ইচ্ছাধীন):** **That said, there are some drawbacks…** = তবে কিছু অসুবিধাও আছে…

**অনুশীলনের প্রশ্ন:**
- **Why do you think people travel more today than in the past?**
- **Should governments limit the number of tourists in historic cities?**
- **How might work change in the next 20 years?**

💡 পার্ট ৩-এ পরীক্ষক ব্যক্তিগত গল্প নয়, **বিশ্লেষণ** চান। ব্যবহার করুন: it depends on… / to a large extent / in the long run। উদাহরণ হিসেবে বাংলাদেশের প্রসঙ্গ আনতে পারেন: **In Bangladesh, for example, mobile banking has changed how people…**""",
[('to a large extent', 'إلى حد كبير', 'অনেকাংশে'), ('in the long run', 'على المدى الطويل', 'দীর্ঘমেয়াদে'), ('factor', 'عامل', 'কারণ / উপাদান'), ('significant', 'كبير / ملحوظ', 'উল্লেখযোগ্য'), ('drawback', 'عيب', 'অসুবিধা'), ('that said', 'ومع ذلك', 'তবে'), ('mainly', 'أساسًا', 'প্রধানত'), ('it depends on', 'يعتمد على', 'নির্ভর করে'), ('trend', 'اتجاه', 'প্রবণতা'), ('generation', 'جيل', 'প্রজন্ম')],
[('Examiner', 'Why do you think people travel more today than in the past?'), ('Candidate', "I'd say it's mainly because flights have become far more affordable."), ('Candidate', 'In my country, for example, my parents\' generation rarely left the region, whereas young people now travel abroad regularly.'), ('Examiner', 'Is that a positive trend?'), ('Candidate', 'To a large extent, yes, because it broadens people\'s minds. That said, mass tourism can damage historic sites.'), ('Candidate', 'So in the long run, I think it depends on how well it is managed.')],
["I'd say that…", 'This is mainly because…', 'In my country, for example, …', 'That said, there are some drawbacks.', 'To a large extent, yes.', 'In the long run, it depends on…'],
[mc('In IELTS Part 3, the examiner mainly wants…', 'analysis and reasons', 'a long personal story', 'one-word answers', why=('تحليل وأسباب.', 'বিশ্লেষণ ও কারণ।')),
 mc('"The growth of tourism" is an example of…', 'nominalisation', 'a phrasal verb', 'reported speech', why=('تسمية.', 'nominalisation।')),
 gap('That ___, there are some disadvantages.', ['said'], why=('That said = ومع ذلك.', 'That said = তবে।')),
 mc('"In the ___ run, prices will probably fall."', 'long', 'far', 'big', why=('in the long run.', 'in the long run।')),
 mc('A good Part 3 answer is usually…', '3–5 sentences with a reason and an example', 'one word', 'two minutes about your childhood', why=('3–5 جمل.', '৩–৫ বাক্য।'))],
('speak', 'Answer the three practice questions in IELTS Part 3 style (3–5 sentences each): a direct answer, a reason, an example or comparison, and the other side.',
 'جاوب على الـ 3 أسئلة بأسلوب الجزء 3 من الآيلتس (3–5 جمل لكل سؤال): إجابة مباشرة، وسبب، ومثال أو مقارنة، والجانب التاني.',
 'IELTS পার্ট ৩-এর ভঙ্গিতে তিনটি অনুশীলনী প্রশ্নের উত্তর দিন (প্রতিটি ৩–৫ বাক্য): সরাসরি উত্তর, একটি কারণ, একটি উদাহরণ বা তুলনা, আর অন্য দিক।')))
