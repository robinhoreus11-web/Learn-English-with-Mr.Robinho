# C2 lessons (original content): unit 2 (style control).
from advanced_kit import L2, mc, gap

C2b = []
add = C2b.append

add(L2('C2.2.1', 'التنقل بين الرسمي والمحايد والعامي', 'আনুষ্ঠানিক, নিরপেক্ষ ও ঘরোয়া ভঙ্গির মধ্যে বদল', 'Shifting register',
"""## هدف الدرس
أنقل نفس الرسالة بين ثلاث مستويات: رسمي، ومحايد، وعامي، حسب الشخص والموقف.

## نفس المعنى بثلاث أساليب
| رسمي | محايد | عامي |
| --- | --- | --- |
| **We regret to inform you that…** | **I'm sorry to tell you that…** | **Bad news, I'm afraid…** |
| **Please do not hesitate to contact us.** | **Feel free to get in touch.** | **Just give me a shout.** |
| **The meeting has been postponed.** | **We've moved the meeting.** | **The meeting's off for now.** |
| **purchase / commence / assist** | **buy / start / help** | **grab / kick off / give a hand** |

## إيه اللي بيتغير؟
- **المفردات:** كلمات لاتينية طويلة (رسمي) ↔ أفعال مركبة (عامي).
- **التراكيب:** المبني للمجهول والجمل الطويلة (رسمي) ↔ اختصارات وجمل قصيرة (عامي).
- **المسافة:** **Dear Mr. Harris** ↔ **Hi Tom**.

💡 الغلط الأكبر في C2 مش النحو، الغلط إنك تكلم المدير العام بـ «Hey, give me a shout» أو صاحبك بـ «We regret to inform you».""",
"""## পাঠের লক্ষ্য
মানুষ ও পরিস্থিতি অনুযায়ী একই বার্তা তিন স্তরে বলতে পারব: আনুষ্ঠানিক, নিরপেক্ষ ও ঘরোয়া।

## একই অর্থ, তিন ভঙ্গি
| আনুষ্ঠানিক | নিরপেক্ষ | ঘরোয়া |
| --- | --- | --- |
| **We regret to inform you that…** | **I'm sorry to tell you that…** | **Bad news, I'm afraid…** |
| **Please do not hesitate to contact us.** | **Feel free to get in touch.** | **Just give me a shout.** |
| **The meeting has been postponed.** | **We've moved the meeting.** | **The meeting's off for now.** |
| **purchase / commence / assist** | **buy / start / help** | **grab / kick off / give a hand** |

## কী বদলায়?
- **শব্দভান্ডার:** লম্বা ল্যাটিন-উৎসের শব্দ (আনুষ্ঠানিক) ↔ phrasal verb (ঘরোয়া)।
- **গঠন:** passive ও লম্বা বাক্য (আনুষ্ঠানিক) ↔ সংক্ষিপ্ত রূপ ও ছোট বাক্য (ঘরোয়া)।
- **দূরত্ব:** **Dear Mr. Harris** ↔ **Hi Tom**।

💡 বাংলায় যেমন «আপনি / তুমি / তুই» আলাদা, ইংরেজিতে সেই কাজটা করে শব্দ ও বাক্যের ধরন। C2-তে বড় ভুল ব্যাকরণ নয়, বরং জেনারেল ম্যানেজারকে «Hey, give me a shout» বা বন্ধুকে «We regret to inform you» বলা।""",
[('register', 'مستوى اللغة', 'ভাষার স্তর'), ('formal', 'رسمي', 'আনুষ্ঠানিক'), ('informal', 'عامي / غير رسمي', 'ঘরোয়া'), ('neutral', 'محايد', 'নিরপেক্ষ'), ('regret to inform', 'يؤسفنا إبلاغك', 'দুঃখের সাথে জানাচ্ছি'), ('postpone', 'يؤجل', 'স্থগিত করা'), ('commence', 'يبدأ (رسمي)', 'শুরু করা (আনুষ্ঠানিক)'), ('assist', 'يساعد (رسمي)', 'সহায়তা করা'), ('give me a shout', 'كلّمني (عامي)', 'একটা ডাক দিও'), ('get in touch', 'يتواصل', 'যোগাযোগ করা')],
[('Trainer', 'Tell the guest the spa is closed tomorrow. First, formally.'), ('Trainee', 'We regret to inform you that the spa will be closed tomorrow for maintenance.'), ('Trainer', 'Now neutral, for a regular guest.'), ('Trainee', "I'm sorry, but the spa is closed tomorrow. It'll open again on Thursday."), ('Trainer', 'And informally, to a colleague.'), ('Trainee', "Heads up — the spa's shut tomorrow, so don't send anyone down there.")],
['We regret to inform you that…', "I'm sorry to tell you that…", 'Bad news, I\'m afraid…', 'Please do not hesitate to contact us.', 'Feel free to get in touch.', 'Just give me a shout.'],
[mc('Which is the most formal?', 'We regret to inform you that your flight has been cancelled.', "Sorry, your flight's off.", "Bad news — no flight today.", why=('We regret to inform you = رسمي.', 'We regret to inform you = আনুষ্ঠানিক।')),
 mc('The informal version of "assist" is…', 'give a hand', 'commence', 'purchase', why=('give a hand = يساعد (عامي).', 'give a hand = সাহায্য করা (ঘরোয়া)।')),
 gap('Please do not ___ to contact us. (formal)', ['hesitate'], why=('do not hesitate = لا تتردد.', 'do not hesitate = দ্বিধা করবেন না।')),
 mc('"The meeting has been postponed" in neutral English is:', "We've moved the meeting.", 'The meeting commences later.', 'Meeting? Nah.', why=('محايد.', 'নিরপেক্ষ।')),
 mc('Who would you write "Hi Tom, just give me a shout" to?', 'a friendly colleague', 'a new VIP client', 'a government ministry', why=('عامي لزميل قريب.', 'কাছের সহকর্মীকে ঘরোয়া ভঙ্গি।'))],
('write', 'Write the same message (the hotel restaurant is fully booked tonight) three times: to a VIP guest (formal), to a regular guest (neutral) and to a colleague (informal).',
 'اكتب نفس الرسالة (المطعم محجوز بالكامل الليلة) 3 مرات: لضيف VIP (رسمي)، ولضيف عادي (محايد)، ولزميل (عامي).',
 'একই বার্তা (আজ রাতে হোটেলের রেস্টুরেন্ট পুরো বুকড) তিনবার লিখুন: একজন VIP অতিথিকে (আনুষ্ঠানিক), একজন সাধারণ অতিথিকে (নিরপেক্ষ) আর একজন সহকর্মীকে (ঘরোয়া)।')))

add(L2('C2.2.2', 'النبرة الخفية: أفهمها وأتحكم في نبرتي', 'লুকানো সুর: বোঝা ও নিজের সুর নিয়ন্ত্রণ', 'Tone markers',
"""## هدف الدرس
أفهم المعنى اللي ورا الكلام المهذب، وأتحكم في نبرتي في الكتابة والكلام.

## كلمات بتغيّر النبرة
- **just** بتلطّف: **I just wanted to check…** (مش عايز أضغط)
- **actually** ممكن تعترض بلطف: **Actually, I booked a suite.**
- **with all due respect** = غالبًا هيجي اعتراض قوي!
- **I hear what you're saying** = غالبًا مش موافق.
- **Interesting…** في الاجتماعات البريطانية = ساعات معناها «مش مقتنع».

## إشارات مكتوبة
- **As per my last email…** = إنت ما قريتش إيميلي (فيها ضيق).
- **Going forward…** = ما تكررهاش تاني.
- **Thanks in advance** = متوقع إنك هتعملها.

## التحكم في نبرتك
- قوي → ألطف: **You didn't send the report.** → **I don't seem to have received the report yet.**
- تحويل اللوم للموقف: **There seems to have been a misunderstanding.**

💡 كتير من الإنجليزي الاحترافي «مهذب من برا وحازم من جوّا». افهم الرسالة الحقيقية قبل ما ترد.""",
"""## পাঠের লক্ষ্য
ভদ্র কথার পেছনের আসল অর্থ বুঝতে পারব, আর লেখায় ও কথায় নিজের সুর নিয়ন্ত্রণ করতে পারব।

## যেসব শব্দ সুর বদলায়
- **just** নরম করে: **I just wanted to check…** (চাপ দিতে চাই না)
- **actually** দিয়ে ভদ্রভাবে আপত্তি: **Actually, I booked a suite.** = আসলে আমি স্যুইট বুক করেছিলাম।
- **with all due respect** = সাধারণত এরপর কড়া আপত্তি আসবে!
- **I hear what you're saying** = সম্ভবত একমত নন।
- **Interesting…** ব্রিটিশ মিটিংয়ে = কখনো কখনো মানে «বিশ্বাস হলো না»।

## লেখায় সংকেত
- **As per my last email…** = আপনি আমার ইমেইল পড়েননি (বিরক্তি আছে)।
- **Going forward…** = এমন যেন আর না হয়।
- **Thanks in advance** = ধরে নিচ্ছি আপনি করবেন।

## নিজের সুর নিয়ন্ত্রণ
- কড়া → নরম: **You didn't send the report.** → **I don't seem to have received the report yet.** = রিপোর্টটা এখনো পাইনি মনে হচ্ছে।
- দোষ মানুষ থেকে পরিস্থিতিতে সরানো: **There seems to have been a misunderstanding.**

💡 পেশাদার ইংরেজির অনেকটাই «বাইরে ভদ্র, ভেতরে দৃঢ়»। উত্তর দেওয়ার আগে আসল বার্তাটা বুঝুন।""",
[('tone', 'نبرة', 'সুর'), ('with all due respect', 'مع كل الاحترام', 'যথাযথ সম্মান রেখেই'), ('as per', 'حسب', 'অনুযায়ী'), ('going forward', 'من الآن فصاعدًا', 'এখন থেকে'), ('misunderstanding', 'سوء فهم', 'ভুল বোঝাবুঝি'), ('soften', 'يلطّف', 'নরম করা'), ('firm', 'حازم', 'দৃঢ়'), ('passive-aggressive', 'عدواني بشكل مستتر', 'চাপা বিরক্তিপূর্ণ'), ('in advance', 'مقدمًا', 'আগাম'), ('read between the lines', 'يقرأ ما بين السطور', 'লাইনের ফাঁকে পড়া')],
[('Colleague', 'The supplier wrote: "As per my last email, the invoice is still unpaid."'), ('Manager', "That's a polite way of saying they're annoyed. They feel ignored."), ('Colleague', 'Should I reply "You are wrong, we paid"?'), ('Manager', 'No. Try: "Thank you for the reminder. There seems to have been a misunderstanding — our records show payment on the 3rd."'), ('Colleague', 'And if they say "With all due respect…"?'), ('Manager', "Then expect a strong disagreement. Stay calm, and just stick to the facts.")],
['I just wanted to check…', "I don't seem to have received the report yet.", 'There seems to have been a misunderstanding.', 'As per my last email…', 'Going forward, …', 'With all due respect, …'],
[mc('"With all due respect" usually comes before…', 'a strong disagreement', 'a big compliment', 'a joke', why=('غالبًا اعتراض قوي.', 'সাধারণত কড়া আপত্তি।')),
 mc('"As per my last email" often shows the writer is…', 'slightly annoyed', 'very happy', 'confused about the date', why=('ضيق مستتر.', 'চাপা বিরক্তি।')),
 mc('Which is the softest way to say it?', "I don't seem to have received the report yet.", "You didn't send the report.", 'Where is the report?!', why=('نبرة ألطف.', 'সবচেয়ে নরম সুর।')),
 gap('There ___ to have been a misunderstanding.', ['seems'], why=('There seems to have been…', 'There seems to have been…')),
 mc('"Going forward, please copy me on all emails" means…', 'from now on, do this', 'go to the next room', 'you did this well', why=('من دلوقتي.', 'এখন থেকে।'))],
('write', 'You receive this email: "As per my last email, the room list is still missing. Thanks in advance." Write a calm, professional reply (60–80 words) that softens the tone and moves the blame to the situation.',
 'وصلك إيميل: «As per my last email, the room list is still missing. Thanks in advance.» اكتب رد هادي ومحترف (60–80 كلمة) يلطّف النبرة ويحوّل اللوم للموقف.',
 'আপনি এই ইমেইল পেয়েছেন: «As per my last email, the room list is still missing. Thanks in advance.» শান্ত ও পেশাদার একটি উত্তর লিখুন (৬০–৮০ শব্দ) যা সুর নরম করে আর দোষ পরিস্থিতির দিকে সরায়।')))

add(L2('C2.2.3', 'الوعي الثقافي: لباقة مع ضيوف من ثقافات مختلفة', 'সাংস্কৃতিক সচেতনতা: ভিন্ন সংস্কৃতির অতিথির সাথে সৌজন্য', 'Cultural awareness',
"""## هدف الدرس
أتعامل بلباقة مع ضيوف من ثقافات مختلفة، وأتجنب سوء الفهم الثقافي.

## الفروق اللي بتعمل سوء فهم
- **المباشرة:** الألماني والهولندي غالبًا مباشرين: «This is not acceptable.» ده مش قلة أدب.
- **«لأ» المهذبة:** في ثقافات آسيوية كتير، **«That might be difficult»** معناها غالبًا **لأ**.
- **المساحة الشخصية واللمس:** بعض الضيوف بيضايقهم القرب أو المصافحة.
- **الوقت:** **«I'll be there at 7»** = 7 بالظبط عند البعض، وتقريبًا عند غيرهم.
- **الأسئلة الشخصية:** سؤال عن العمر أو المرتب أو الجواز ممكن يبقى مضايق.

## لغة آمنة ومحترمة
- **Is there anything we should know to make your stay comfortable?**
- **Would you prefer…?** بدل ما تفترض.
- **I'm not sure I've understood correctly. Could you tell me a bit more?**

## الاعتذار عن خطأ ثقافي
- **I apologise if that came across the wrong way. That wasn't my intention.**

💡 القاعدة: **اسأل ولا تفترض**. Ask, don't assume.""",
"""## পাঠের লক্ষ্য
ভিন্ন সংস্কৃতির অতিথিদের সাথে সৌজন্যের সাথে আচরণ করতে আর সাংস্কৃতিক ভুল বোঝাবুঝি এড়াতে পারব।

## যে পার্থক্য ভুল বোঝাবুঝি তৈরি করে
- **সরাসরি কথা:** জার্মান ও ডাচরা প্রায়ই সরাসরি বলেন: «This is not acceptable.» এটা অভদ্রতা নয়।
- **ভদ্র «না»:** অনেক এশীয় সংস্কৃতিতে **«That might be difficult»** মানে সাধারণত **না**।
- **ব্যক্তিগত দূরত্ব ও স্পর্শ:** কোনো কোনো অতিথি কাছাকাছি আসা বা হাত মেলানো পছন্দ করেন না।
- **সময়:** **«I'll be there at 7»** = কারও কাছে ঠিক ৭টা, কারও কাছে মোটামুটি ৭টা।
- **ব্যক্তিগত প্রশ্ন:** বয়স, বেতন বা বিয়ে নিয়ে প্রশ্ন অস্বস্তিকর হতে পারে।

## নিরাপদ ও সম্মানজনক ভাষা
- **Is there anything we should know to make your stay comfortable?**
- ধরে না নিয়ে **Would you prefer…?** জিজ্ঞেস করুন।
- **I'm not sure I've understood correctly. Could you tell me a bit more?**

## সাংস্কৃতিক ভুলের জন্য ক্ষমা চাওয়া
- **I apologise if that came across the wrong way. That wasn't my intention.** = ভুলভাবে শোনালে দুঃখিত, এমন উদ্দেশ্য ছিল না।

💡 নিয়ম: **জিজ্ঞেস করুন, ধরে নেবেন না** — Ask, don't assume. বাংলাদেশে «বেতন কত?» বা «বিয়ে করেছেন?» স্বাভাবিক প্রশ্ন, কিন্তু অনেক বিদেশি অতিথির কাছে এগুলো খুব ব্যক্তিগত।""",
[('cultural awareness', 'وعي ثقافي', 'সাংস্কৃতিক সচেতনতা'), ('direct', 'مباشر', 'সরাসরি'), ('assume', 'يفترض', 'ধরে নেওয়া'), ('personal space', 'المساحة الشخصية', 'ব্যক্তিগত দূরত্ব'), ('come across', 'يبدو / يُفهم', 'শোনানো / মনে হওয়া'), ('intention', 'نية', 'উদ্দেশ্য'), ('custom', 'عادة', 'রীতি'), ('offend', 'يسيء', 'আঘাত দেওয়া'), ('sensitive', 'حساس', 'সংবেদনশীল'), ('respectful', 'محترم', 'সম্মানজনক')],
[('Trainee', "A Japanese guest said our airport transfer time 'might be difficult'. So it's OK?"), ('Supervisor', 'Probably not. In many Asian cultures that is a polite no. Ask: "Would you prefer a later time?"'), ('Trainee', 'And the German guest who said the room was "not acceptable"? He seemed rude.'), ('Supervisor', "He was just being direct. Don't take it personally — fix the problem clearly."), ('Trainee', 'I asked a guest if she was married and she looked upset.'), ('Supervisor', 'Some guests find that too personal. You could say: "I apologise if that came across the wrong way."')],
['Is there anything we should know to make your stay comfortable?', 'Would you prefer…?', "That might be difficult.", 'I apologise if that came across the wrong way.', "That wasn't my intention.", "Ask, don't assume."],
[mc('A guest says "That might be difficult." In many cultures this often means…', 'no', 'yes, definitely', 'it is easy', why=('غالبًا «لأ» مهذبة.', 'প্রায়ই ভদ্র «না»।')),
 mc('The golden rule of cultural awareness is…', "Ask, don't assume.", 'Treat everyone the same way as at home.', 'Avoid speaking to guests.', why=('اسأل ولا تفترض.', 'জিজ্ঞেস করুন, ধরে নেবেন না।')),
 gap('I apologise if that came ___ the wrong way.', ['across'], why=('came across = اتفهم.', 'came across = শোনানো।')),
 mc('Which question could be too personal for some guests?', 'How much do you earn?', 'How was your flight?', 'Would you prefer tea or coffee?', why=('المرتب سؤال شخصي.', 'বেতন ব্যক্তিগত প্রশ্ন।')),
 mc('A very direct guest is…', 'not necessarily rude', 'always angry', 'always joking', why=('المباشرة مش قلة أدب.', 'সরাসরি কথা মানেই অভদ্রতা নয়।'))],
('speak', 'Explain to a new colleague three cultural differences you have noticed with guests or customers, and give polite phrases to handle each one.',
 'اشرح لزميل جديد 3 فروق ثقافية لاحظتها مع الضيوف أو العملاء، واديله عبارات مهذبة للتعامل مع كل واحد.',
 'একজন নতুন সহকর্মীকে অতিথি বা গ্রাহকদের মধ্যে লক্ষ করা তিনটি সাংস্কৃতিক পার্থক্য বুঝিয়ে বলুন, আর প্রতিটি সামলানোর জন্য ভদ্র বাক্যাংশ দিন।')))

add(L2('C2.2.4', 'رسالة واحدة بثلاثة أساليب', 'এক বার্তা, তিন ভঙ্গি', 'One message, three registers',
"""## هدف الدرس
أكتب نفس الخبر بثلاث أساليب مختلفة حسب القارئ والوسيلة.

## الخبر
المسبح هيتقفل أسبوعين للتجديد، من 1 لـ 14 مارس.

## 1) إيميل رسمي لضيوف الحجز المسبق
**Dear Guest,**
**We would like to inform you that our swimming pool will be closed for renovation from 1 to 14 March. We sincerely apologise for any inconvenience. During this period, guests are welcome to use the pool at our sister hotel, free of charge. Should you have any questions, please do not hesitate to contact us.**

## 2) لافتة محايدة في اللوبي
**Pool closed for renovation: 1–14 March. Free access to the pool at Sea View Hotel (5 minutes away). Ask at reception for details.**

## 3) رسالة عامية لجروب الموظفين
**Heads up, everyone! Pool's shut 1–14 March for the makeover. Send guests over to Sea View — it's free. Shout if you've got questions!**

## قائمة الفحص
- القارئ مين؟ والوسيلة إيه؟ والطول المناسب؟
- الرسمي: كامل، مهذب، passive. اللافتة: مختصرة جدًا. العامي: قصير وودود.

💡 نفس المعلومات الأساسية (إيه، إمتى، البديل) لازم تكون موجودة في الثلاثة.""",
"""## পাঠের লক্ষ্য
পাঠক ও মাধ্যম অনুযায়ী একই খবর তিনটি ভিন্ন ভঙ্গিতে লিখতে পারব।

## খবর
সংস্কারের জন্য সুইমিং পুল দুই সপ্তাহ বন্ধ থাকবে, ১ থেকে ১৪ মার্চ।

## ১) আগাম বুকিং করা অতিথিদের আনুষ্ঠানিক ইমেইল
**Dear Guest,**
**We would like to inform you that our swimming pool will be closed for renovation from 1 to 14 March. We sincerely apologise for any inconvenience. During this period, guests are welcome to use the pool at our sister hotel, free of charge. Should you have any questions, please do not hesitate to contact us.**

## ২) লবিতে নিরপেক্ষ নোটিশ
**Pool closed for renovation: 1–14 March. Free access to the pool at Sea View Hotel (5 minutes away). Ask at reception for details.**

## ৩) কর্মীদের গ্রুপে ঘরোয়া বার্তা
**Heads up, everyone! Pool's shut 1–14 March for the makeover. Send guests over to Sea View — it's free. Shout if you've got questions!**

## যাচাই তালিকা
- পাঠক কে? মাধ্যম কী? দৈর্ঘ্য কতটা উপযুক্ত?
- আনুষ্ঠানিক: পূর্ণ, ভদ্র, passive। নোটিশ: খুব সংক্ষিপ্ত। ঘরোয়া: ছোট ও বন্ধুসুলভ।

💡 মূল তথ্য (কী, কবে, বিকল্প কী) তিনটিতেই থাকতে হবে।""",
[('renovation', 'تجديد', 'সংস্কার'), ('sister hotel', 'فندق تابع لنفس المجموعة', 'একই গ্রুপের হোটেল'), ('free of charge', 'مجانًا', 'বিনামূল্যে'), ('heads up', 'تنبيه (عامي)', 'আগাম খবর (ঘরোয়া)'), ('makeover', 'تجديد (عامي)', 'নতুন সাজ (ঘরোয়া)'), ('notice', 'لافتة / إعلان', 'নোটিশ'), ('medium', 'وسيلة', 'মাধ্যম'), ('concise', 'مختصر', 'সংক্ষিপ্ত'), ('sincerely', 'بصدق', 'আন্তরিকভাবে'), ('audience', 'الجمهور المستهدف', 'লক্ষ্য পাঠক')],
[('Manager', 'We need to announce the pool closure in three ways.'), ('Assistant', 'A formal email to guests with bookings, a sign in the lobby, and a message to staff?'), ('Manager', 'Exactly. What must all three include?'), ('Assistant', 'What is closed, the dates, and the alternative: the pool at Sea View.'), ('Manager', 'And how is the staff message different?'), ('Assistant', 'Shorter and friendlier: "Heads up, everyone! Pool\'s shut 1–14 March."')],
['We would like to inform you that…', 'We sincerely apologise for any inconvenience.', 'Pool closed for renovation: 1–14 March.', "Heads up, everyone!", 'Ask at reception for details.', 'Shout if you\'ve got questions!'],
[mc('Which belongs in a formal email?', 'We sincerely apologise for any inconvenience.', "Pool's shut, sorry!", 'Heads up!', why=('رسمي.', 'আনুষ্ঠানিক।')),
 mc('A lobby sign should be…', 'very short and clear', 'very long and detailed', 'full of jokes', why=('اللافتة مختصرة.', 'নোটিশ সংক্ষিপ্ত।')),
 gap('Guests can use the other pool free of ___.', ['charge'], why=('free of charge = مجانًا.', 'free of charge = বিনামূল্যে।')),
 mc('"Heads up" is…', 'informal', 'formal', 'legal', why=('عامي.', 'ঘরোয়া।')),
 mc('What must all three versions include?', 'what, when and the alternative', 'only the weather', 'the manager\'s phone number', why=('المعلومات الأساسية.', 'মূল তথ্য।'))],
('write', 'Choose a piece of news (e.g. the restaurant has a new chef, or the lift will be out of service). Write it three times: a formal email to guests, a short lobby sign and an informal message to colleagues.',
 'اختار خبر (مثلًا: شيف جديد في المطعم، أو الأسانسير هيقف). اكتبه 3 مرات: إيميل رسمي للضيوف، ولافتة قصيرة في اللوبي، ورسالة عامية للزملاء.',
 'একটি খবর বেছে নিন (যেমন রেস্টুরেন্টে নতুন শেফ, বা লিফট বন্ধ থাকবে)। তিনবার লিখুন: অতিথিদের আনুষ্ঠানিক ইমেইল, লবির ছোট নোটিশ আর সহকর্মীদের ঘরোয়া বার্তা।')))

add(L2('C2.2.5', 'مراجعة الوحدة 2 + تحدّث: موقف دبلوماسي حساس', 'ইউনিট ২ রিভিউ + কথা বলা: স্পর্শকাতর কূটনৈতিক পরিস্থিতি', 'Review: a sensitive diplomatic situation',
"""## مراجعة سريعة للوحدة
- التنقل بين الأساليب / النبرة الخفية / الوعي الثقافي / رسالة بثلاثة أساليب

## مهمة اليوم: موقف حساس
وفد رسمي من سفارة جاي الفندق. رئيس الوفد طلب جناح معيّن، بس الجناح ده محجوز لضيف VIP تاني من 3 شهور. لازم تتعامل مع الموقف من غير ما تضايق حد.

**1. الاعتراف بالأهمية:** **We're truly honoured to welcome your delegation.**
**2. توصيل الخبر الوحش بدبلوماسية:** **I'm afraid the Royal Suite is not available on those dates, as it was reserved some months ago.**
**3. بدائل بنفس القيمة:** **What I'd like to propose is our Presidential Suite, which offers a similar view and a private entrance.**
**4. إضافة لفتة:** **As a token of our appreciation, we'd be delighted to arrange a private dinner.**
**5. ترك الاختيار لهم:** **Would that be acceptable to His Excellency?**

## ما تقولش أبدًا
- اسم الضيف التاني أو معلوماته (خصوصية).
- «It's impossible» أو «That's our policy» بشكل جاف.

💡 الدبلوماسية = الحقيقة + الاحترام + بديل. ما تكذبش، بس اختار كلماتك بعناية.""",
"""## ইউনিটের দ্রুত রিভিউ
- ভঙ্গির বদল / লুকানো সুর / সাংস্কৃতিক সচেতনতা / এক বার্তা তিন ভঙ্গিতে

## আজকের কাজ: একটি স্পর্শকাতর পরিস্থিতি
একটি দূতাবাসের সরকারি প্রতিনিধিদল হোটেলে আসছে। দলনেতা একটি নির্দিষ্ট স্যুইট চেয়েছেন, কিন্তু সেটা তিন মাস আগে থেকে আরেকজন VIP অতিথির নামে বুক করা। কাউকে অসন্তুষ্ট না করে পরিস্থিতি সামলাতে হবে।

**১. গুরুত্ব স্বীকার:** **We're truly honoured to welcome your delegation.**
**২. খারাপ খবর কূটনৈতিকভাবে:** **I'm afraid the Royal Suite is not available on those dates, as it was reserved some months ago.**
**৩. সমমানের বিকল্প:** **What I'd like to propose is our Presidential Suite, which offers a similar view and a private entrance.**
**৪. বাড়তি সৌজন্য:** **As a token of our appreciation, we'd be delighted to arrange a private dinner.** = কৃতজ্ঞতার নিদর্শন হিসেবে…
**৫. সিদ্ধান্ত তাদের হাতে:** **Would that be acceptable to His Excellency?**

## কখনো বলবেন না
- অন্য অতিথির নাম বা তথ্য (গোপনীয়তা)।
- শুকনোভাবে «It's impossible» বা «That's our policy»।

💡 কূটনীতি = সত্য + সম্মান + বিকল্প। মিথ্যা বলবেন না, তবে শব্দ বেছে বেছে বলুন।""",
[('delegation', 'وفد', 'প্রতিনিধিদল'), ('honoured', 'متشرف', 'সম্মানিত'), ('reserved', 'محجوز', 'সংরক্ষিত'), ('propose', 'يقترح', 'প্রস্তাব করা'), ('a token of appreciation', 'عربون تقدير', 'কৃতজ্ঞতার নিদর্শন'), ('His Excellency', 'سعادته / معاليه', 'মাননীয়'), ('diplomatic', 'دبلوماسي', 'কূটনৈতিক'), ('confidential', 'سري', 'গোপনীয়'), ('acceptable', 'مقبول', 'গ্রহণযোগ্য'), ('private entrance', 'مدخل خاص', 'আলাদা প্রবেশপথ')],
[('Secretary', 'His Excellency would like the Royal Suite for three nights.'), ('Manager', "We're truly honoured to welcome your delegation. I'm afraid the Royal Suite is not available on those dates, as it was reserved some months ago."), ('Secretary', 'Who has it? Perhaps they could move.'), ('Manager', "I'm sorry, but I'm not able to share details about other guests. What I'd like to propose is our Presidential Suite, which has a similar view and a private entrance."), ('Secretary', 'Hmm. I will need to ask him.'), ('Manager', "Of course. As a token of our appreciation, we'd be delighted to arrange a private dinner. Would that be acceptable to His Excellency?")],
["We're truly honoured to welcome your delegation.", "I'm afraid the suite is not available on those dates.", "I'm not able to share details about other guests.", "What I'd like to propose is…", 'As a token of our appreciation, …', 'Would that be acceptable?'],
[mc('Which is the most diplomatic?', "I'm afraid the suite is not available on those dates.", "No, it's impossible.", 'That suite is for someone more important.', why=('خبر وحش بأدب.', 'খারাপ খবর ভদ্রভাবে।')),
 mc('The secretary asks who has booked the suite. You…', 'politely refuse to share other guests\' details', 'give the guest\'s name', 'show the booking on your screen', why=('خصوصية الضيوف.', 'অতিথির গোপনীয়তা।')),
 gap('As a ___ of our appreciation, dinner is on us.', ['token'], why=('a token of appreciation.', 'a token of appreciation।')),
 mc('Diplomacy in this lesson means…', 'truth + respect + an alternative', 'lying to make people happy', 'saying no without explanation', why=('الحقيقة والاحترام وبديل.', 'সত্য, সম্মান আর বিকল্প।')),
 mc('"Would that be acceptable to His Excellency?" leaves the decision…', 'with the guest', 'with the hotel', 'with nobody', why=('الاختيار للضيف.', 'সিদ্ধান্ত অতিথির।'))],
('speak', 'Role-play the delegation situation: welcome them, give the bad news diplomatically, protect the other guest\'s privacy, offer an equal alternative and a gesture, and let them decide.',
 'مثّل موقف الوفد: رحّب بيهم، وقول الخبر الوحش بدبلوماسية، واحمي خصوصية الضيف التاني، واعرض بديل بنفس القيمة ولفتة، وسيب لهم القرار.',
 'প্রতিনিধিদলের পরিস্থিতির রোল-প্লে করুন: স্বাগত জানান, কূটনৈতিকভাবে খারাপ খবর দিন, অন্য অতিথির গোপনীয়তা রক্ষা করুন, সমমানের বিকল্প ও একটি সৌজন্য দিন, আর সিদ্ধান্ত তাদের হাতে ছেড়ে দিন।')))
