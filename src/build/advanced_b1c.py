# B1 lessons (original content): units 5–6 gaps.
from advanced_kit import L2, mc, gap

B1c = []
add = B1c.append

add(L2('B1.5.2', 'اضطريت، قدرت، تمكّنت: had to / could / was able to', 'করতে হয়েছিল, পেরেছিলাম: had to / could / was able to', 'Had to, could, was able to',
"""## هدف الدرس
أتكلم عن القدرة والالتزام في الماضي.

## الالتزام في الماضي: had to
- **I had to work late yesterday.** = اضطريت أشتغل لوقت متأخر.
- **Did you have to wait?** → Yes, I did.
- **We didn't have to pay.** = ما كانش لازم ندفع.
- ملاحظة: must ملهاش ماضي، فبنستخدم **had to**.

## القدرة في الماضي: could
قدرة عامة في الماضي:
- **I could swim when I was six.** = كنت بعرف أعوم وأنا عندي 6 سنين.
- **I couldn't sleep last night.** = ما عرفتش أنام.

## نجحت في موقف معيّن: was able to / managed to
- **The hotel was full, but I was able to find a room.** = قدرت ألاقي أوضة (في الموقف ده).
- **She managed to fix the problem.**

💡 في موقف واحد ناجح استخدم **was able to / managed to** مش could. لكن في النفي ينفع الاتنين: I **couldn't** / **wasn't able to** find it.""",
"""## পাঠের লক্ষ্য
অতীতের সামর্থ্য আর বাধ্যবাধকতা নিয়ে কথা বলতে পারব।

## অতীতের বাধ্যবাধকতা: had to
- **I had to work late yesterday.** = গতকাল দেরি পর্যন্ত কাজ করতে হয়েছিল।
- **Did you have to wait?** = আপনাকে কি অপেক্ষা করতে হয়েছিল? → Yes, I did.
- **We didn't have to pay.** = আমাদের টাকা দিতে হয়নি।
- খেয়াল করুন: must-এর অতীত রূপ নেই, তাই **had to** ব্যবহার করি।

## অতীতের সামর্থ্য: could
অতীতের সাধারণ সামর্থ্য:
- **I could swim when I was six.** = ছয় বছর বয়সে আমি সাঁতার কাটতে পারতাম।
- **I couldn't sleep last night.** = গত রাতে ঘুমাতে পারিনি।

## নির্দিষ্ট একটি ঘটনায় সফল হওয়া: was able to / managed to
- **The hotel was full, but I was able to find a room.** = হোটেল ভর্তি ছিল, তবুও একটা রুম পেয়েছিলাম।
- **She managed to fix the problem.** = সে সমস্যাটা ঠিক করতে পেরেছিল।

💡 একটি নির্দিষ্ট সফল ঘটনায় **was able to / managed to** বলুন, could নয়। তবে না-বাচকে দুটোই চলে: I **couldn't** / **wasn't able to** find it.""",
[('had to', 'اضطر إلى', 'করতে হয়েছিল'), ('could', 'استطاع (بشكل عام)', 'পারতাম / পেরেছিলাম'), ("couldn't", 'لم يستطع', 'পারিনি'), ('be able to', 'يقدر على', 'পারা / সক্ষম হওয়া'), ('manage to', 'يتمكن من', 'শেষ পর্যন্ত পারা'), ('fix', 'يصلح', 'ঠিক করা'), ('full', 'ممتلئ', 'ভর্তি'), ('late', 'متأخر', 'দেরিতে'), ('wait', 'ينتظر', 'অপেক্ষা করা'), ('solve', 'يحل', 'সমাধান করা')],
[('Manager', 'How was the night shift?'), ('Ali', 'Busy! The computer stopped and I had to write the check-ins by hand.'), ('Manager', 'Could you print the receipts?'), ('Ali', "No, I couldn't. The printer wasn't working."), ('Manager', 'So what did you do?'), ('Ali', 'I called IT and they managed to fix it at two in the morning.')],
['I had to work late.', "I couldn't sleep last night.", 'I was able to find a room.', 'She managed to fix the problem.', 'Did you have to wait long?', "We didn't have to pay."],
[mc('Yesterday I ___ stay at work until 11. (obligation)', 'had to', 'must', 'could', why=('must ملهاش ماضي: had to.', 'must-এর অতীত নেই: had to।')),
 mc('When I was a child, I ___ run very fast. (general ability)', 'could', 'had to', 'managed to', why=('قدرة عامة في الماضي: could.', 'অতীতের সাধারণ সামর্থ্য: could।')),
 mc('The road was closed, but we ___ find another way. (one success)', 'were able to', 'could', 'had', why=('نجاح في موقف معيّن: was/were able to.', 'নির্দিষ্ট সফলতা: was/were able to।')),
 gap("I ___ sleep because of the noise. (negative of could)", ["couldn't", 'could not'], why=('النفي: couldn\'t.', "না-বাচক: couldn't।")),
 mc('Did you ___ pay for parking?', 'have to', 'had to', 'must', why=('بعد did: have to.', 'did-এর পরে: have to।'))],
('speak', 'Tell a story about a difficult day: what you had to do, something you couldn\'t do, and how you managed to solve the problem.',
 'احكِ عن يوم صعب: كنت مضطر تعمل إيه، وحاجة ما قدرتش تعملها، وإزاي قدرت تحل المشكلة.',
 'একটি কঠিন দিনের গল্প বলুন: কী করতে হয়েছিল, কী করতে পারেননি, আর কীভাবে শেষ পর্যন্ত সমস্যাটা সমাধান করেছিলেন।')))

add(L2('B1.5.5', 'مراجعة الوحدة 5 + تحدّث: أشرح قواعد الفندق لضيف', 'ইউনিট ৫ রিভিউ + কথা বলা: অতিথিকে হোটেলের নিয়ম বোঝানো', 'Review: explaining hotel rules',
"""## مراجعة سريعة للوحدة
- الأفعال الناقصة: must / have to / should / can / mustn't / don't have to
- الماضي: had to / could / was able to
- أدوات التعريف: a / an / the

## مهمة اليوم: ضيف جديد وصل الفندق
اشرحله القواعد بأدب، وبنبرة لطيفة مش أوامر:
- **Check-out is at 12, but you can ask for a late check-out.**
- **Guests must show their key card at the pool.**
- **You don't have to book the gym. It's free.**
- **I'm afraid smoking isn't allowed in the rooms.**
- **You should book the restaurant in advance at the weekend.**

## تخفيف القاعدة
- **I'm afraid…** / **Please note that…** / **Just to let you know, …**
- **We kindly ask guests to…**

💡 القاعدة + السبب = ضيف مبسوط: **Please keep the noise down after 10, as other guests are sleeping.**""",
"""## ইউনিটের দ্রুত রিভিউ
- modal verbs: must / have to / should / can / mustn't / don't have to
- অতীত: had to / could / was able to
- article: a / an / the

## আজকের কাজ: হোটেলে নতুন একজন অতিথি এসেছেন
হুকুমের সুরে নয়, নরম ও ভদ্রভাবে তাকে নিয়মগুলো বুঝিয়ে বলুন:
- **Check-out is at 12, but you can ask for a late check-out.** = চেক-আউট ১২টায়, তবে দেরিতে চেক-আউটের অনুরোধ করতে পারেন।
- **Guests must show their key card at the pool.** = পুলে অতিথিদের কী-কার্ড দেখাতে হয়।
- **You don't have to book the gym. It's free.** = জিম বুক করার দরকার নেই, এটা ফ্রি।
- **I'm afraid smoking isn't allowed in the rooms.** = দুঃখিত, রুমে ধূমপান নিষেধ।
- **You should book the restaurant in advance at the weekend.** = সপ্তাহান্তে রেস্টুরেন্ট আগে থেকে বুক করা ভালো।

## নিয়মকে নরম করে বলা
- **I'm afraid…** / **Please note that…** / **Just to let you know, …**
- **We kindly ask guests to…** = অতিথিদের অনুরোধ করা হচ্ছে…

💡 নিয়ম + কারণ = খুশি অতিথি: **Please keep the noise down after 10, as other guests are sleeping.**""",
[('rule', 'قاعدة', 'নিয়ম'), ('allowed', 'مسموح', 'অনুমোদিত'), ('key card', 'كارت الغرفة', 'কী-কার্ড'), ('late check-out', 'مغادرة متأخرة', 'দেরিতে চেক-আউট'), ('in advance', 'مقدمًا', 'আগে থেকে'), ('please note', 'يُرجى الملاحظة', 'দয়া করে খেয়াল করুন'), ('kindly', 'بلطف / يُرجى', 'অনুগ্রহ করে'), ('noise', 'ضوضاء', 'শব্দ / কোলাহল'), ('towel', 'فوطة', 'তোয়ালে'), ('facilities', 'المرافق', 'সুবিধাসমূহ')],
[('Guest', 'Hi, is there anything I need to know about the hotel?'), ('Reception', 'Of course. Breakfast is from 6:30 to 10:30 in the main restaurant.'), ('Guest', 'Do I have to book the gym?'), ('Reception', "No, you don't have to. It's open 24 hours. Just show your key card."), ('Guest', 'Can I smoke on the balcony?'), ('Reception', "I'm afraid smoking isn't allowed in the rooms or on the balconies. There's an area in the garden.")],
['Please note that check-out is at 12.', "You don't have to book the gym.", "I'm afraid smoking isn't allowed.", 'Guests must show their key card.', 'You should book in advance.', 'We kindly ask guests to keep quiet after 10.'],
[mc('The gym is free and open all day. "You ___ book it."', "don't have to", "mustn't", 'must', why=("مش لازم = don't have to.", "দরকার নেই = don't have to।")),
 mc('Which is the most polite?', "I'm afraid smoking isn't allowed.", "Don't smoke!", 'No smoking, OK?', why=("I'm afraid = بأدب.", "I'm afraid = ভদ্রভাবে।")),
 gap('You should book the restaurant in ___ at the weekend.', ['advance'], why=('in advance = مقدمًا.', 'in advance = আগে থেকে।')),
 mc('Guests ___ show their key card at the pool. (strong rule)', 'must', 'might', "don't have to", why=('قاعدة قوية: must.', 'কড়া নিয়ম: must।')),
 mc('"Please keep the noise down, ___ other guests are sleeping."', 'as', 'but', 'although', why=('as = لأن.', 'as = কারণ।'))],
('speak', 'Role-play at reception: a new guest asks about breakfast, the pool, the gym, smoking and check-out. Explain each rule politely and give a reason for one.',
 'تمثيل في الاستقبال: ضيف جديد بيسأل عن الفطار والمسبح والجيم والتدخين والمغادرة. اشرح كل قاعدة بأدب، وقول سبب لواحدة منهم.',
 'রিসেপশনে রোল-প্লে: নতুন একজন অতিথি নাশতা, পুল, জিম, ধূমপান আর চেক-আউট নিয়ে জানতে চাইছেন। প্রতিটি নিয়ম ভদ্রভাবে বুঝিয়ে বলুন, আর একটির কারণও বলুন।')))

add(L2('B1.6.1', 'الراجل اللي…: who و which و that', 'যে লোকটি…: who, which ও that', 'The man who…',
"""## هدف الدرس
أعرّف الأشخاص والأشياء بجملة واحدة بدل جملتين.

## الاسم الموصول (Relative pronouns)
- **who** للناس: **The man who works at reception is from Oman.**
- **which** للأشياء: **The room which has a sea view is more expensive.**
- **that** للناس والأشياء (في الكلام العادي): **The guest that called…** / **The car that I bought…**
- **where** للأماكن: **This is the hotel where I work.**

## من جملتين لجملة
- I met a woman. She speaks five languages.
- → **I met a woman who speaks five languages.**

## ممكن نحذف who/that
لو بعدها فاعل جديد:
- **The book (that) you gave me is great.**

💡 ما تكررش الضمير: «The man who **he** works here» غلط. الصح: **The man who works here.**""",
"""## পাঠের লক্ষ্য
দুটি বাক্যের বদলে এক বাক্যে মানুষ ও জিনিস চিনিয়ে দিতে পারব।

## relative pronoun
- মানুষের জন্য **who**: **The man who works at reception is from Oman.** = যে লোকটি রিসেপশনে কাজ করে, সে ওমানের।
- জিনিসের জন্য **which**: **The room which has a sea view is more expensive.** = যে রুম থেকে সমুদ্র দেখা যায়, সেটা বেশি দামি।
- মানুষ ও জিনিস দুটোর জন্যই **that** (সাধারণ কথায়): **The guest that called…** / **The car that I bought…**
- জায়গার জন্য **where**: **This is the hotel where I work.** = এটাই সেই হোটেল যেখানে আমি কাজ করি।

## দুই বাক্য থেকে এক বাক্য
- I met a woman. She speaks five languages.
- → **I met a woman who speaks five languages.**

## who/that বাদ দেওয়া যায়
পরে নতুন কর্তা থাকলে:
- **The book (that) you gave me is great.**

💡 বাংলায় «যে… সে…» দুটো অংশ থাকে, তাই অনেকে সর্বনাম আবার বসান: «The man who **he** works here» ভুল। সঠিক: **The man who works here.**""",
[('who', 'الذي (للناس)', 'যে (মানুষ)'), ('which', 'الذي (للأشياء)', 'যেটা (জিনিস)'), ('that', 'الذي (للاثنين)', 'যে / যা'), ('where', 'حيث', 'যেখানে'), ('colleague', 'زميل', 'সহকর্মী'), ('describe', 'يصف', 'বর্ণনা করা'), ('lost property', 'المفقودات', 'হারানো জিনিস'), ('belong to', 'يخص', '-এর হওয়া'), ('recognise', 'يتعرف على', 'চিনতে পারা'), ('wallet', 'محفظة', 'মানিব্যাগ')],
[('Guest', 'Excuse me, I lost a wallet yesterday.'), ('Reception', 'Can you describe it? Is it the brown one which has a gold logo?'), ('Guest', "No, mine is black. It's the one that I bought in Dubai."), ('Reception', 'Let me check lost property. The housekeeper who cleaned your room found something.'), ('Guest', 'Oh, that might be it!'), ('Reception', 'Yes, here it is. This is the place where we keep lost items.')],
['The man who works at reception is from Oman.', 'The room which has a sea view is more expensive.', 'This is the hotel where I work.', 'The book you gave me is great.', 'I met a woman who speaks five languages.', 'Is this the one that you lost?'],
[mc('The chef ___ cooked this is from Lebanon.', 'who', 'which', 'where', why=('للناس: who.', 'মানুষের জন্য who।')),
 mc('This is the restaurant ___ we had dinner.', 'where', 'which', 'who', why=('للمكان: where.', 'জায়গার জন্য where।')),
 mc('The phone ___ I bought last week is broken.', 'that', 'who', 'where', why=('للأشياء: that/which.', 'জিনিসের জন্য that/which।')),
 mc('Choose the correct sentence.', 'The girl who sings is my sister.', 'The girl who she sings is my sister.', 'The girl which sings is my sister.', why=('ما نكررش الضمير، وwho للناس.', 'সর্বনাম আবার বসে না, মানুষের জন্য who।')),
 gap('I have a friend ___ lives in London. (person)', ['who', 'that'], why=('للناس: who أو that.', 'মানুষের জন্য who বা that।'))],
('speak', 'Describe five people or things in your workplace or home in one sentence each, using who, which, that or where.',
 'وصف 5 أشخاص أو حاجات في شغلك أو بيتك، كل واحد في جملة واحدة، باستخدام who أو which أو that أو where.',
 'আপনার কর্মস্থল বা বাসার পাঁচজন মানুষ বা পাঁচটি জিনিসের বর্ণনা দিন, প্রতিটি এক বাক্যে, who, which, that বা where দিয়ে।')))

add(L2('B1.6.3', 'اتبنى سنة…: المبني للمجهول', 'নির্মিত হয়েছিল…: passive voice', 'It was built in…',
"""## هدف الدرس
أوصف إزاي الحاجات بتتعمل، وإمتى اتبنت أو اتعملت.

## المبني للمجهول (Passive)
be + التصريف التالت (past participle)
- المضارع: **Coffee is grown in Brazil.** = البن بيتزرع في البرازيل.
- الماضي: **The hotel was built in 1998.** = الفندق اتبنى سنة 1998.
- **The rooms are cleaned every day.** = الأوض بتتنضف كل يوم.

## بنستخدمه إمتى؟
لما الفاعل مش مهم أو مش معروف، والمهم الحدث نفسه:
- **My phone was stolen.** (مش مهم مين)
- **English is spoken all over the world.**

## by + الفاعل (لو مهم)
- **The tower was designed by a famous architect.**

💡 لازم فعل **be**: «The hotel built in 1998» غلط → **The hotel was built in 1998.**""",
"""## পাঠের লক্ষ্য
জিনিস কীভাবে তৈরি হয় আর কবে নির্মিত হয়েছিল, তা বর্ণনা করতে পারব।

## Passive (কর্মবাচ্য)
be + ক্রিয়ার তৃতীয় রূপ (past participle)
- বর্তমান: **Coffee is grown in Brazil.** = ব্রাজিলে কফি চাষ হয়।
- অতীত: **The hotel was built in 1998.** = হোটেলটি ১৯৯৮ সালে নির্মিত হয়েছিল।
- **The rooms are cleaned every day.** = রুমগুলো প্রতিদিন পরিষ্কার করা হয়।

## কখন ব্যবহার করি?
কে করেছে তা জরুরি নয় বা জানা নেই, কাজটাই আসল:
- **My phone was stolen.** = আমার ফোন চুরি হয়েছে। (কে, তা জরুরি নয়)
- **English is spoken all over the world.** = সারা বিশ্বে ইংরেজি বলা হয়।

## by + কর্তা (জরুরি হলে)
- **The tower was designed by a famous architect.** = টাওয়ারটি একজন বিখ্যাত স্থপতি নকশা করেছিলেন।

💡 বাংলার «করা হয়», «নির্মিত হয়েছিল» = ইংরেজিতে **be + তৃতীয় রূপ**। be বাদ দেওয়া যাবে না: «The hotel built in 1998» ভুল → **The hotel was built in 1998.**""",
[('build (built)', 'يبني', 'নির্মাণ করা'), ('design', 'يصمم', 'নকশা করা'), ('grow', 'يزرع / ينمو', 'চাষ করা / জন্মানো'), ('make (made)', 'يصنع', 'তৈরি করা'), ('steal (stolen)', 'يسرق', 'চুরি করা'), ('produce', 'ينتج', 'উৎপাদন করা'), ('century', 'قرن', 'শতাব্দী'), ('architect', 'مهندس معماري', 'স্থপতি'), ('fort', 'قلعة', 'দুর্গ'), ('renovate', 'يجدد', 'সংস্কার করা')],
[('Tourist', 'This fort is amazing. When was it built?'), ('Guide', 'It was built in the 17th century.'), ('Tourist', 'Who was it built by?'), ('Guide', 'It was built by the local sultan to protect the harbour.'), ('Tourist', 'Is it still used today?'), ('Guide', 'Not as a fort. It was renovated in 2010 and now it is used as a museum.')],
['It was built in the 17th century.', 'Coffee is grown in Brazil.', 'The rooms are cleaned every day.', 'My phone was stolen.', 'It was designed by a famous architect.', 'Now it is used as a museum.'],
[mc('The bridge ___ in 2005.', 'was built', 'built', 'is building', why=('ماضي مبني للمجهول: was + built.', 'অতীত passive: was + built।')),
 mc('Rice ___ in many Asian countries.', 'is grown', 'grows by', 'was grow', why=('حقيقة عامة: is + grown.', 'সাধারণ সত্য: is + grown।')),
 gap('The rooms ___ (clean) every morning.', ['are cleaned'], why=('جمع + مضارع: are cleaned.', 'বহুবচন + বর্তমান: are cleaned।')),
 mc('This painting was made ___ a local artist.', 'by', 'from', 'with', why=('الفاعل بعد by.', 'কর্তা বসে by-এর পরে।')),
 mc('Choose the correct sentence.', 'My bag was stolen at the airport.', 'My bag stolen at the airport.', 'My bag was steal at the airport.', why=('be + التصريف التالت.', 'be + তৃতীয় রূপ।'))],
('speak', 'Describe a famous building or place in your country: when it was built, who it was built by, what it is used for now, and one more passive sentence.',
 'وصف مبنى أو مكان مشهور في بلدك: اتبنى إمتى، ومين بناه، وبيُستخدم في إيه دلوقتي، وجملة تانية مبني للمجهول.',
 'আপনার দেশের একটি বিখ্যাত ভবন বা জায়গার বর্ণনা দিন: কবে নির্মিত হয়েছিল, কে নির্মাণ করেছিলেন, এখন কী কাজে ব্যবহার হয়, আর আরও একটি passive বাক্য।')))

add(L2('B1.6.5', 'مراجعة الوحدة 6 + تحدّث: أوصف مدينتي لزائر', 'ইউনিট ৬ রিভিউ + কথা বলা: অতিথিকে আমার শহরের বর্ণনা', 'Review: describing my city',
"""## مراجعة سريعة للوحدة
- التعريف: the market which…, the man who…, the place where…
- الشخصية والمشاعر: friendly, generous, relaxed, proud
- المبني للمجهول: It was built in… / It is known for…
- الوصف الحي: narrow streets, colourful markets, a peaceful beach

## مهمة اليوم: زائر بيسألك عن مدينتك
اتكلم دقيقة ونص لدقيقتين:
1. **مكانها وحجمها:** It's a coastal city in the south of…
2. **مشهورة بإيه:** It is famous / known for…
3. **مكان تاريخي:** The old fort, which was built in…, is…
4. **الناس:** People there are…
5. **نصيحتك:** The best place to… is… / You should try…

## صفات تخلي الوصف حي
- **bustling** (زحمة وحيوية)، **peaceful** (هادي)، **historic** (تاريخي)، **breathtaking** (يخطف النفس)

💡 اجمع جمل بـ which/who/where عشان كلامك يبان أكثر طلاقة.""",
"""## ইউনিটের দ্রুত রিভিউ
- পরিচয় করিয়ে দেওয়া: the market which…, the man who…, the place where…
- স্বভাব ও অনুভূতি: friendly, generous, relaxed, proud
- passive: It was built in… / It is known for…
- প্রাণবন্ত বর্ণনা: narrow streets, colourful markets, a peaceful beach

## আজকের কাজ: একজন অতিথি আপনার শহর সম্পর্কে জানতে চাইছেন
দেড় থেকে দুই মিনিট বলুন:
1. **অবস্থান ও আকার:** It's a coastal city in the south of…
2. **কীসের জন্য বিখ্যাত:** It is famous / known for…
3. **একটি ঐতিহাসিক জায়গা:** The old fort, which was built in…, is…
4. **মানুষ:** People there are…
5. **আপনার পরামর্শ:** The best place to… is… / You should try…

## বর্ণনা জীবন্ত করে এমন বিশেষণ
- **bustling** (ব্যস্ত ও প্রাণবন্ত), **peaceful** (শান্ত), **historic** (ঐতিহাসিক), **breathtaking** (মুগ্ধ করার মতো)

💡 which/who/where দিয়ে বাক্য জুড়ুন, তাহলে কথা আরও সাবলীল শোনাবে। যেমন ঢাকার কথা: **Dhaka is a bustling city which is famous for its rickshaws.**""",
[('coastal', 'ساحلي', 'উপকূলীয়'), ('famous for', 'مشهور بـ', '-এর জন্য বিখ্যাত'), ('known for', 'معروف بـ', '-এর জন্য পরিচিত'), ('historic', 'تاريخي', 'ঐতিহাসিক'), ('bustling', 'مزدحم وحيوي', 'ব্যস্ত ও প্রাণবন্ত'), ('peaceful', 'هادئ', 'শান্ত'), ('generous', 'كريم', 'উদার'), ('breathtaking', 'خلاب', 'মুগ্ধকর'), ('narrow', 'ضيق', 'সরু'), ('local', 'محلي', 'স্থানীয়')],
[('Visitor', 'Tell me about your city. What is it like?'), ('Rashed', "It's a bustling coastal city which is famous for its fish market."), ('Visitor', 'Is there anything historic to see?'), ('Rashed', 'Yes, the old fort, which was built in the 16th century, is breathtaking.'), ('Visitor', 'And the people?'), ('Rashed', 'People are very generous. You should try the local coffee in the old town, where the streets are narrow and peaceful.')],
['It is famous for its fish market.', 'The fort, which was built in the 16th century, is beautiful.', 'People there are very generous.', 'You should try the local food.', 'The best place to relax is…', "It's a bustling city."],
[mc('My city is ___ for its old market.', 'famous', 'famously', 'fame', why=('famous for.', 'famous for।')),
 mc('The mosque, ___ was built in 1850, is very beautiful.', 'which', 'who', 'where', why=('للأشياء: which.', 'জিনিসের জন্য which।')),
 mc('A city with many people and lots of activity is ___.', 'bustling', 'peaceful', 'narrow', why=('bustling = مزدحم وحيوي.', 'bustling = ব্যস্ত ও প্রাণবন্ত।')),
 gap('The old town is the place ___ I grew up.', ['where'], why=('للمكان: where.', 'জায়গার জন্য where।')),
 mc('The museum ___ in 2015.', 'was opened', 'opened by', 'is open in', why=('ماضي مبني للمجهول.', 'অতীত passive।'))],
('speak', 'Describe your city or hometown to a visitor in 1.5–2 minutes: where it is, what it is famous for, one historic place (with a passive), the people, and your advice.',
 'وصف مدينتك أو بلدك لزائر في دقيقة ونص لدقيقتين: فين، ومشهورة بإيه، ومكان تاريخي (بمبني للمجهول)، والناس، ونصيحتك.',
 'দেড় থেকে দুই মিনিটে একজন অতিথিকে আপনার শহর বা নিজের এলাকার বর্ণনা দিন: কোথায়, কীসের জন্য বিখ্যাত, একটি ঐতিহাসিক জায়গা (passive সহ), মানুষ, আর আপনার পরামর্শ।')))
