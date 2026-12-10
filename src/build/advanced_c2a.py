# C2 lessons (original content): unit 1 gaps.
from advanced_kit import L2, mc, gap

C2a = []
add = C2a.append

add(L2('C2.1.1', 'جمل الفاعل والمفعول (Participle clauses)', 'Participle clause: বাক্য সংক্ষেপ ও যুক্ত করা', 'Participle clauses',
"""## هدف الدرس
أختصر الجمل وأربطها بأسلوب متقن زي الكتابة الاحترافية.

## الأنواع الثلاثة
| النوع | المعنى | مثال |
| --- | --- | --- |
| **-ing** | فعل في نفس الوقت أو سبب | **Walking into the lobby, she noticed the smell of oud.** |
| **having + done** | فعل خلص قبل التاني | **Having checked the booking, he handed over the key.** |
| **-ed (مفعول)** | معنى مبني للمجهول | **Built in 1890, the hotel still has its original doors.** |

## بيحل محل إيه؟
- **Because I didn't know the code, I called reception.** → **Not knowing the code, I called reception.**
- **The guests who were waiting in the queue…** → **The guests waiting in the queue…**

## الشرط المهم: نفس الفاعل
- ✗ **Arriving late, the door was locked.** (الباب ما وصلش!)
- ✓ **Arriving late, I found the door locked.**

💡 الغلطة دي اسمها dangling participle، وهي من أشهر أخطاء المستوى المتقدم. اسأل نفسك: مين اللي بيعمل الفعل؟""",
"""## পাঠের লক্ষ্য
পেশাদার লেখার মতো দক্ষ ভঙ্গিতে বাক্য সংক্ষেপ ও যুক্ত করতে পারব।

## তিন ধরন
| ধরন | অর্থ | উদাহরণ |
| --- | --- | --- |
| **-ing** | একই সময়ের কাজ বা কারণ | **Walking into the lobby, she noticed the smell of oud.** |
| **having + তৃতীয় রূপ** | আগে শেষ হওয়া কাজ | **Having checked the booking, he handed over the key.** |
| **-ed (কর্মবাচ্য)** | passive অর্থ | **Built in 1890, the hotel still has its original doors.** |

## কীসের বদলে বসে?
- **Because I didn't know the code, I called reception.** → **Not knowing the code, I called reception.**
- **The guests who were waiting in the queue…** → **The guests waiting in the queue…**

## জরুরি শর্ত: একই কর্তা
- ✗ **Arriving late, the door was locked.** (দরজা তো পৌঁছায়নি!)
- ✓ **Arriving late, I found the door locked.**

💡 এই ভুলের নাম dangling participle — উচ্চ স্তরের সবচেয়ে পরিচিত ভুলগুলোর একটি। নিজেকে জিজ্ঞেস করুন: কাজটা আসলে কে করছে? বাংলার «দরজা খুলে দেখলাম…» ধাঁচের বাক্যের সাথে এর মিল আছে: কর্তা একই থাকতে হয়।""",
[('participle', 'اسم الفاعل / المفعول', 'কৃদন্ত'), ('clause', 'جملة فرعية', 'বাক্যাংশ'), ('dangling', 'معلّق (غلط تركيبي)', 'ঝুলন্ত (ভুল গঠন)'), ('notice', 'يلاحظ', 'লক্ষ করা'), ('hand over', 'يسلّم', 'হাতে তুলে দেওয়া'), ('original', 'أصلي', 'আসল / মূল'), ('concise', 'موجز', 'সংক্ষিপ্ত'), ('subject', 'الفاعل', 'কর্তা'), ('complete', 'يكمل', 'শেষ করা'), ('restore', 'يرمّم', 'পুনরুদ্ধার করা')],
[('Editor', 'Your report is good, but some sentences are too long.'), ('Writer', 'For example?'), ('Editor', '"Because the hotel was built in 1890, it has original doors." You could write: "Built in 1890, the hotel has its original doors."'), ('Writer', 'And this one? "Arriving at the fort, the sun was setting."'), ('Editor', "That's a dangling participle. The sun didn't arrive! Try: \"Arriving at the fort, we watched the sun setting.\""), ('Writer', 'Got it. Having fixed those, I\'ll send it again.')],
['Walking into the lobby, she noticed the smell of oud.', 'Having checked the booking, he gave her the key.', 'Built in 1890, the hotel still has its original doors.', 'Not knowing the code, I called reception.', 'The guests waiting in the queue were tired.', 'Having finished the report, I sent it.'],
[mc('___ the email, she closed her laptop. (finished before)', 'Having sent', 'Sending', 'Sent', why=('حدث خلص قبل: having + done.', 'আগে শেষ: having + তৃতীয় রূপ।')),
 mc('___ in 1920, the bridge is still used today.', 'Built', 'Building', 'Having built', why=('معنى مجهول: built.', 'passive অর্থ: built।')),
 mc('Which sentence is correct?', 'Opening the door, I saw a cat.', 'Opening the door, a cat was there.', 'Opening the door, the cat saw.', why=('نفس الفاعل: I.', 'একই কর্তা: I।')),
 gap('___ (not / know) what to say, he smiled.', ['Not knowing'], why=('النفي: Not + ing.', 'না-বাচক: Not + ing।')),
 mc('"The man sitting by the window" = the man ___ by the window.', 'who is sitting', 'who sat yesterday', 'who will sit', why=('-ing = who is …ing.', '-ing = who is …ing।'))],
('write', 'Rewrite a short paragraph (about 80 words) about your workplace using at least four participle clauses (-ing, having done, -ed). Check that each one has the right subject.',
 'اكتب فقرة قصيرة (حوالي 80 كلمة) عن مكان شغلك مستخدمًا 4 جمل participle على الأقل (-ing، having done، -ed). اتأكد إن الفاعل صح في كل واحدة.',
 'আপনার কর্মস্থল নিয়ে প্রায় ৮০ শব্দের একটি ছোট অনুচ্ছেদ লিখুন, অন্তত চারটি participle clause (-ing, having done, -ed) দিয়ে। প্রতিটিতে কর্তা ঠিক আছে কিনা দেখুন।')))

add(L2('C2.1.2', 'لولا…: الشرط الرسمي والصيغة الافتراضية', 'না হলে…: আনুষ্ঠানিক শর্ত ও subjunctive', 'Were it not for…',
"""## هدف الدرس
أستخدم تراكيب الشرط الرسمية والصيغة الافتراضية (subjunctive) في الكتابة والكلام الرسمي.

## الشرط المقلوب (من غير if)
- **Were it not for your help, we would have failed.** = لولا مساعدتك كنا فشلنا.
- **Had I known, I would have called.** = If I had known…
- **Should you need anything, please call reception.** = If you need… (مهذب جدًا ورسمي)

## But for / If it hadn't been for
- **But for the storm, the flight would have left on time.**

## الصيغة الافتراضية (Subjunctive)
بعد suggest، recommend، insist، essential، vital: الفعل في أصله من غير s
- **We recommend that each guest arrive before 3 p.m.** (مش arrives)
- **It is essential that the form be signed.**

## الأمنية الرسمية
- **If I were in your position, …** / **Suppose he were to resign…**

💡 جملة **Should you have any questions, do not hesitate to contact us** من أشهر جمل الإيميلات الرسمية في الفنادق.""",
"""## পাঠের লক্ষ্য
আনুষ্ঠানিক লেখা ও কথায় উল্টো-ক্রমের শর্ত আর subjunctive ব্যবহার করতে পারব।

## if ছাড়া উল্টো-ক্রমের শর্ত
- **Were it not for your help, we would have failed.** = আপনার সাহায্য না থাকলে আমরা ব্যর্থ হতাম।
- **Had I known, I would have called.** = If I had known… (জানলে ফোন করতাম)
- **Should you need anything, please call reception.** = If you need… (খুব ভদ্র ও আনুষ্ঠানিক)

## But for / If it hadn't been for
- **But for the storm, the flight would have left on time.** = ঝড় না হলে ফ্লাইট সময়মতো ছাড়ত।

## Subjunctive
suggest, recommend, insist, essential, vital-এর পরে ক্রিয়া মূল রূপে, s ছাড়া:
- **We recommend that each guest arrive before 3 p.m.** (arrives নয়)
- **It is essential that the form be signed.** = ফর্মে সই থাকা জরুরি।

## আনুষ্ঠানিক কল্পনা
- **If I were in your position, …** / **Suppose he were to resign…**

💡 **Should you have any questions, do not hesitate to contact us** হোটেলের আনুষ্ঠানিক ইমেইলের সবচেয়ে পরিচিত বাক্যগুলোর একটি। এর অর্থ: «কোনো প্রশ্ন থাকলে নির্দ্বিধায় যোগাযোগ করুন।»""",
[('were it not for', 'لولا', '… না থাকলে'), ('had I known', 'لو كنت أعرف', 'যদি জানতাম'), ('should you need', 'إن احتجت', 'যদি প্রয়োজন হয়'), ('but for', 'لولا', '… না হলে'), ('subjunctive', 'الصيغة الافتراضية', 'subjunctive (ইচ্ছাবাচক রূপ)'), ('essential', 'ضروري', 'অপরিহার্য'), ('insist', 'يصر', 'জোর দেওয়া'), ('hesitate', 'يتردد', 'দ্বিধা করা'), ('formal', 'رسمي', 'আনুষ্ঠানিক'), ('resign', 'يستقيل', 'পদত্যাগ করা')],
[('Director', 'How did the conference go?'), ('Events manager', 'Very well. Were it not for the technical team, though, it would have been a disaster.'), ('Director', 'What happened?'), ('Events manager', 'The projector failed. Had they not brought a spare, we would have lost an hour.'), ('Director', 'I insist that they be thanked personally.'), ('Events manager', "Of course. And should the client need anything else, I'll handle it myself.")],
['Were it not for your help, we would have failed.', 'Had I known, I would have called.', 'Should you need anything, please call reception.', 'But for the storm, we would have arrived on time.', 'We recommend that each guest arrive before 3 p.m.', 'It is essential that the form be signed.'],
[mc('___ I known about the delay, I would have waited.', 'Had', 'Have', 'If', why=('شرط مقلوب: Had I known.', 'উল্টো ক্রম: Had I known।')),
 mc('___ you have any questions, please contact us.', 'Should', 'Would', 'Were', why=('Should you… = إن.', 'Should you… = যদি।')),
 mc('We recommend that every guest ___ their passport.', 'bring', 'brings', 'brought', why=('subjunctive: الفعل في أصله.', 'subjunctive: ক্রিয়ার মূল রূপ।')),
 gap('___ it not for the rain, we would have gone out.', ['Were', 'were'], why=('Were it not for = لولا.', 'Were it not for = … না থাকলে।')),
 mc('"But for your advice, I would have made a mistake" means…', 'your advice stopped me from making a mistake', 'I made a mistake because of your advice', 'I did not need your advice', why=('لولا نصيحتك.', 'আপনার পরামর্শ না থাকলে।'))],
('write', 'Write a formal email (100–120 words) from a hotel to a group leader confirming arrangements. Use at least one inverted conditional (Should…/Had…/Were…) and one subjunctive after recommend or essential.',
 'اكتب إيميل رسمي (100–120 كلمة) من فندق لقائد مجموعة بيأكد الترتيبات. استخدم شرط مقلوب واحد على الأقل (Should…/Had…/Were…) وصيغة افتراضية بعد recommend أو essential.',
 'একটি হোটেলের পক্ষ থেকে একজন দলনেতাকে ব্যবস্থা নিশ্চিত করে আনুষ্ঠানিক ইমেইল লিখুন (১০০–১২০ শব্দ)। অন্তত একটি উল্টো-ক্রমের শর্ত (Should…/Had…/Were…) আর recommend বা essential-এর পরে একটি subjunctive ব্যবহার করুন।')))

add(L2('C2.1.3', 'الحذف والاستبدال: أتجنب التكرار', 'Ellipsis ও substitution: পুনরাবৃত্তি এড়ানো', 'Ellipsis and substitution',
"""## هدف الدرس
أتجنب التكرار زي المتحدث الأصلي، فكلامي يبان طبيعي ومش آلي.

## الاستبدال (Substitution)
- **one / ones** بدل الاسم: **I don't like this room. Can I see a bigger one?**
- **do / does / did** بدل الفعل: **She speaks French better than I do.**
- **so / not** بدل جملة كاملة: **Will it rain? — I think so. / I hope not.**

## الحذف (Ellipsis)
- بعد الأفعال المساعدة: **"Have you finished?" — "Yes, I have."** (finished محذوفة)
- بعد to: **"Would you like to come?" — "I'd love to."**
- في الجمل المترابطة: **Some guests wanted tea, others coffee.**

## في الكلام العامي
- **(Have you) Seen Ali?** / **(It) Sounds good.** / **(Do you) Want a lift?**

💡 «I think yes» غلط شائع جدًا (وبيجي من الترجمة الحرفية). الصح: **I think so.** وعكسها **I don't think so.**""",
"""## পাঠের লক্ষ্য
মাতৃভাষীদের মতো পুনরাবৃত্তি এড়াতে পারব, যাতে কথা স্বাভাবিক শোনায়, যান্ত্রিক নয়।

## প্রতিস্থাপন (Substitution)
- বিশেষ্যের বদলে **one / ones**: **I don't like this room. Can I see a bigger one?** = আরেকটু বড়টা দেখাতে পারেন?
- ক্রিয়ার বদলে **do / does / did**: **She speaks French better than I do.**
- পুরো বাক্যের বদলে **so / not**: **Will it rain? — I think so. / I hope not.** = মনে হয় হবে। / আশা করি না।

## বাদ দেওয়া (Ellipsis)
- সাহায্যকারী ক্রিয়ার পরে: **"Have you finished?" — "Yes, I have."** (finished বাদ)
- to-এর পরে: **"Would you like to come?" — "I'd love to."**
- যুক্ত বাক্যে: **Some guests wanted tea, others coffee.**

## ঘরোয়া কথায়
- **(Have you) Seen Ali?** / **(It) Sounds good.** / **(Do you) Want a lift?**

💡 «I think yes» খুব প্রচলিত ভুল (বাংলার «মনে হয় হ্যাঁ» থেকে আক্ষরিক অনুবাদ)। সঠিক: **I think so.** উল্টোটা **I don't think so.**""",
[('ellipsis', 'حذف', 'বাদ দেওয়া (ellipsis)'), ('substitution', 'استبدال', 'প্রতিস্থাপন'), ('one / ones', 'واحد / واحدة (بدل الاسم)', 'টা / গুলো (বিশেষ্যের বদলে)'), ('I think so', 'أظن كده', 'মনে হয় তাই'), ('I hope not', 'أتمنى لأ', 'আশা করি না'), ('repetition', 'تكرار', 'পুনরাবৃত্তি'), ('natural', 'طبيعي', 'স্বাভাবিক'), ('lift', 'توصيلة', 'গাড়িতে পৌঁছে দেওয়া'), ('avoid', 'يتجنب', 'এড়ানো'), ('either', 'أيضًا (في النفي)', '-ও (না-বাচকে)')],
[('Guest', 'Is there a room with a balcony available?'), ('Reception', "I'm afraid the ones on this side are all taken. Would you like one facing the garden?"), ('Guest', "I'd love to. Is it quiet?"), ('Reception', 'I think so. The guests next door are a family, and the ones above are on a tour.'), ('Guest', "Will I be able to check in now?"), ('Reception', 'I hope so. Housekeeping said they would finish by two, and they usually do.')],
['Can I see a bigger one?', 'She speaks French better than I do.', 'I think so. / I hope not.', '"Have you finished?" "Yes, I have."', "I'd love to.", 'Some wanted tea, others coffee.'],
[mc('"Is the restaurant open?" "I think ___."', 'so', 'yes', 'it', why=('I think so.', 'I think so।')),
 mc('These shoes are too small. Do you have bigger ___?', 'ones', 'one', 'them', why=('جمع: ones.', 'বহুবচন: ones।')),
 mc('He works harder than I ___.', 'do', 'work hard', 'am', why=('do بدل الفعل.', 'ক্রিয়ার বদলে do।')),
 gap('"Will it be expensive?" "I hope ___."', ['not'], why=('I hope not = أتمنى لأ.', 'I hope not = আশা করি না।')),
 mc('"Would you like to join us?" — The most natural reply is:', "I'd love to.", "I'd love to join to you.", 'I love.', why=('حذف بعد to.', 'to-এর পরে বাদ।'))],
('speak', 'Have a short conversation (or write a dialogue of 10 lines) at a hotel desk in which you use one/ones, do/does, I think so / I hope not, and at least two ellipses.',
 'اعمل محادثة قصيرة (أو اكتب حوار 10 سطور) في استقبال فندق تستخدم فيها one/ones وdo/does وI think so / I hope not وحذفين على الأقل.',
 'হোটেলের ডেস্কে একটি ছোট আলাপ করুন (বা ১০ লাইনের সংলাপ লিখুন) যেখানে one/ones, do/does, I think so / I hope not আর অন্তত দুটি ellipsis ব্যবহার করবেন।')))

add(L2('C2.1.5', 'مراجعة الوحدة 1 + تحدّث: أعيد سرد نص وأفسّره', 'ইউনিট ১ রিভিউ + কথা বলা: লেখা নিজের ভাষায় বলা ও ব্যাখ্যা', 'Review: retelling and interpreting a text',
"""## مراجعة سريعة للوحدة
- participle clauses / الشرط المقلوب / الحذف والاستبدال / المجاز

## النص (من تأليف المنصة)
**The old doorman had stood at the same brass door for forty years. Guests came and went like tides, and he greeted each one as if they were the first. When the hotel was sold, the new owners replaced the brass with glass. "It's lighter," they said. He nodded, polished the glass every morning, and never once complained. But on his last day, he placed a small brass key on the reception desk and left without a word.**

## مهمة اليوم
1. **أعد السرد بكلماتك (30 ثانية):** **In short, the story is about…**
2. **فسّر الرموز:** **The brass door seems to represent… / The key could symbolise…**
3. **نبرة الكاتب:** **The tone is quietly sad / nostalgic / ironic.**
4. **رأيك الشخصي:** **What struck me most was…**

## لغة التفسير
- **It could be argued that…** / **On a deeper level, …** / **The writer implies that…**

💡 في التفسير مفيش إجابة واحدة صح. المهم تدعم تفسيرك بكلمة أو جملة من النص.""",
"""## ইউনিটের দ্রুত রিভিউ
- participle clause / উল্টো-ক্রমের শর্ত / ellipsis ও substitution / রূপক ভাষা

## লেখা (প্ল্যাটফর্মের নিজস্ব রচনা)
**The old doorman had stood at the same brass door for forty years. Guests came and went like tides, and he greeted each one as if they were the first. When the hotel was sold, the new owners replaced the brass with glass. "It's lighter," they said. He nodded, polished the glass every morning, and never once complained. But on his last day, he placed a small brass key on the reception desk and left without a word.**

(বুড়ো দারোয়ান চল্লিশ বছর ধরে একই পিতলের দরজায় দাঁড়িয়েছিলেন। অতিথিরা জোয়ার-ভাটার মতো আসত-যেত, আর তিনি প্রত্যেককে এমনভাবে স্বাগত জানাতেন যেন সে-ই প্রথম। হোটেল বিক্রি হলে নতুন মালিকেরা পিতলের দরজা বদলে কাচ বসালেন। তিনি মাথা নাড়লেন, প্রতিদিন সকালে কাচ মুছলেন, কখনো অভিযোগ করেননি। কিন্তু শেষ দিনে রিসেপশনের ডেস্কে ছোট একটা পিতলের চাবি রেখে নিঃশব্দে চলে গেলেন।)

## আজকের কাজ
1. **নিজের ভাষায় আবার বলুন (৩০ সেকেন্ড):** **In short, the story is about…**
2. **প্রতীক ব্যাখ্যা করুন:** **The brass door seems to represent… / The key could symbolise…**
3. **লেখকের সুর:** **The tone is quietly sad / nostalgic / ironic.**
4. **আপনার মত:** **What struck me most was…** = আমাকে সবচেয়ে বেশি নাড়া দিয়েছে…

## ব্যাখ্যার ভাষা
- **It could be argued that…** / **On a deeper level, …** / **The writer implies that…**

💡 ব্যাখ্যায় একটাই সঠিক উত্তর নেই। জরুরি হলো লেখার কোনো শব্দ বা বাক্য দিয়ে নিজের ব্যাখ্যা সমর্থন করা।""",
[('retell', 'يعيد السرد', 'আবার বলা'), ('interpret', 'يفسّر', 'ব্যাখ্যা করা'), ('symbolise', 'يرمز إلى', 'প্রতীক হওয়া'), ('represent', 'يمثّل', 'প্রতিনিধিত্ব করা'), ('tone', 'نبرة', 'সুর'), ('imply', 'يلمّح', 'ইঙ্গিত দেওয়া'), ('tide', 'المد والجزر', 'জোয়ার-ভাটা'), ('brass', 'نحاس أصفر', 'পিতল'), ('struck me', 'لفت نظري / أثّر فيّ', 'নাড়া দিয়েছে'), ('on a deeper level', 'على مستوى أعمق', 'গভীর অর্থে')],
[('Teacher', 'Can you retell the story in a few sentences?'), ('Student', 'In short, it is about a doorman who worked at a hotel for forty years, and how he reacted when the hotel changed.'), ('Teacher', 'What do you think the brass key represents?'), ('Student', 'It could symbolise the old hotel, or perhaps his memories. He leaves it to show that something valuable was lost.'), ('Teacher', 'And the tone?'), ('Student', "Quietly sad. On a deeper level, the writer implies that progress isn't always better. What struck me most was that he never complained.")],
['In short, the story is about…', 'The key could symbolise…', 'The tone is quietly sad.', 'The writer implies that…', 'On a deeper level, …', 'What struck me most was…'],
[mc('"Guests came and went like tides" is an example of…', 'a simile', 'a statistic', 'reported speech', why=('تشبيه بـ like.', 'like দিয়ে উপমা।')),
 mc('Which phrase introduces your interpretation?', 'It could be argued that…', 'Once upon a time…', 'Check-in is at 2 p.m.', why=('لغة التفسير.', 'ব্যাখ্যার ভাষা।')),
 gap('What ___ me most was his silence.', ['struck'], why=('What struck me = اللي أثّر فيّ.', 'What struck me = যা নাড়া দিয়েছে।')),
 mc('Why did the doorman leave the brass key?', 'to show quietly what had been lost', 'because he was angry and shouted', 'because the key was broken', why=('تصرّف صامت له معنى.', 'নীরব আচরণে অর্থ আছে।')),
 mc('A good interpretation should…', 'use evidence from the text', 'ignore the text', 'repeat the story word for word', why=('ادعم بكلام من النص.', 'লেখা থেকে প্রমাণ দিন।'))],
('speak', 'Retell the doorman story in 30 seconds, then interpret it for 1–2 minutes: what the door and the key symbolise, the tone, what the writer implies, and what struck you most.',
 'أعد سرد قصة البواب في 30 ثانية، وبعدين فسّرها دقيقة لدقيقتين: الباب والمفتاح بيرمزوا لإيه، والنبرة، والكاتب بيلمّح لإيه، وإيه اللي أثّر فيك.',
 'দারোয়ানের গল্পটি ৩০ সেকেন্ডে নিজের ভাষায় বলুন, তারপর ১–২ মিনিট ব্যাখ্যা করুন: দরজা আর চাবি কীসের প্রতীক, সুর কেমন, লেখক কী ইঙ্গিত দিচ্ছেন, আর কী আপনাকে সবচেয়ে বেশি নাড়া দিয়েছে।')))
