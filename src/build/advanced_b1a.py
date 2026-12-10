# B1 lessons (original content): units 1–2 gaps. Arabic + Bengali explanations.
from advanced_kit import L2, mc, gap

B1a = []
add = B1a.append

add(L2('B1.1.1', 'كنت بشتغل لما…: الماضي المستمر', 'আমি কাজ করছিলাম, তখন…: past continuous', 'While I was working…',
"""## هدف الدرس
أحكي حدث كان مستمر في الماضي، وحدث تاني قطعه فجأة.

## الماضي المستمر (Past continuous)
was / were + الفعل + **ing**
- **I was working at reception.** = كنت بشتغل في الاستقبال.
- **They were having dinner.** = كانوا بيتعشّوا.

## حدث طويل + حدث قصير قطعه
- **I was cleaning the room when the phone rang.** = كنت بنضّف الأوضة لما التليفون رن.
- **While I was driving, it started to rain.** = وأنا سايق بدأت تمطر.
- الحدث الطويل: ماضي مستمر. الحدث القصير: ماضي بسيط.

## when و while
- **when** + الحدث القصير: …**when** the guest arrived.
- **while** + الحدث الطويل: **While** I was waiting, …

💡 أفعال الحالة (know, like, want) ما بتيجيش مستمرة: **I knew him** مش «I was knowing him».""",
"""## পাঠের লক্ষ্য
অতীতে চলতে থাকা একটি কাজ আর হঠাৎ তাকে থামিয়ে দেওয়া আরেকটি ঘটনার কথা বলতে পারব।

## Past continuous (ঘটমান অতীত)
was / were + ক্রিয়া + **ing**
- **I was working at reception.** = আমি রিসেপশনে কাজ করছিলাম।
- **They were having dinner.** = তারা রাতের খাবার খাচ্ছিল।

## লম্বা কাজ + তাকে থামানো ছোট ঘটনা
- **I was cleaning the room when the phone rang.** = আমি রুম পরিষ্কার করছিলাম, তখন ফোন বেজে উঠল।
- **While I was driving, it started to rain.** = গাড়ি চালানোর সময় বৃষ্টি শুরু হলো।
- লম্বা কাজ: past continuous। ছোট ঘটনা: past simple।

## when ও while
- **when** + ছোট ঘটনা: …**when** the guest arrived.
- **while** + লম্বা কাজ: **While** I was waiting, …

💡 অবস্থা বোঝানো ক্রিয়া (know, like, want) সাধারণত ing নেয় না: **I knew him**, «I was knowing him» নয়। বাংলার «-ছিলাম» (করছিলাম, খাচ্ছিলাম) মানেই was/were + ing।""",
[('while', 'بينما', 'যখন / -ার সময়'), ('when', 'عندما', 'তখন / যখন'), ('suddenly', 'فجأة', 'হঠাৎ'), ('ring (rang)', 'يرن', 'বাজা'), ('arrive', 'يصل', 'পৌঁছানো'), ('break down', 'يتعطل', 'বিকল হওয়া'), ('drop', 'يُسقط', 'ফেলে দেওয়া'), ('happen', 'يحدث', 'ঘটা'), ('shift', 'وردية', 'শিফট'), ('power cut', 'انقطاع الكهرباء', 'বিদ্যুৎ চলে যাওয়া')],
[('Manager', 'What happened last night?'), ('Sami', 'I was checking in a family when the power cut started.'), ('Manager', 'What were the guests doing?'), ('Sami', 'Some were waiting in the lobby and two were using the lift.'), ('Manager', 'Oh no! Were they OK?'), ('Sami', 'Yes. While I was calling maintenance, the lights came back on.')],
['I was working when the phone rang.', 'While I was waiting, it started to rain.', 'What were you doing at nine?', 'The lights went out suddenly.', 'They were having dinner when we arrived.', 'What happened next?'],
[gap('I ___ (cook) dinner when you called.', ['was cooking'], why=('حدث طويل: was + ing.', 'লম্বা কাজ: was + ing.')),
 mc('While they ___ TV, the lights went out.', 'were watching', 'watched', 'was watching', why=('they + were + ing.', 'they-এর সাথে were + ing.')),
 mc('She was sleeping when the alarm ___.', 'rang', 'was ringing', 'rings', why=('الحدث القصير بالماضي البسيط.', 'ছোট ঘটনা past simple-এ।')),
 mc('Choose the correct sentence.', 'I knew the answer.', 'I was knowing the answer.', 'I was know the answer.', why=('know فعل حالة، مش بييجي ing.', 'know অবস্থা বোঝায়, ing নেয় না।')),
 gap('___ I was walking home, I met an old friend. (when / while)', ['While', 'while'], why=('while مع الحدث الطويل.', 'লম্বা কাজের সাথে while।'))],
('speak', 'Tell a short story about a time something surprising happened while you were working or travelling. Use was/were + -ing and when/while.',
 'احكِ قصة قصيرة عن موقف مفاجئ حصل وإنت بتشتغل أو مسافر. استخدم was/were + ing وwhen/while.',
 'কাজ বা ভ্রমণের সময় হঠাৎ ঘটে যাওয়া একটি ঘটনার ছোট গল্প বলুন। was/were + ing আর when/while ব্যবহার করুন।')))

add(L2('B1.1.2', 'كنت متعود…: used to', 'আগে করতাম…: used to', 'I used to…',
"""## هدف الدرس
أقارن حياتي دلوقتي بحياتي زمان.

## used to + الفعل الأساسي
عادة أو حالة كانت في الماضي وخلصت:
- **I used to live in a village.** = كنت عايش في قرية (ودلوقتي لأ).
- **He used to smoke, but he stopped.** = كان بيدخّن وبطّل.

## النفي والسؤال
- **I didn't use to like coffee.** (من غير d بعد didn't)
- **Did you use to play football?** → Yes, I did.

## مقارنة بالحاضر
- **I used to get up at 9. Now I get up at 6.**
- **not any more / not any longer** = خلاص مش بعمل كده: I don't play football **any more**.

💡 ما تخلطش: **used to do** (عادة زمان) غير **be used to doing** (متعود على حاجة دلوقتي). هنا بنتعلم الأولى بس.""",
"""## পাঠের লক্ষ্য
এখনকার জীবনকে আগের জীবনের সাথে তুলনা করতে পারব।

## used to + ক্রিয়ার মূল রূপ
অতীতে ছিল এমন অভ্যাস বা অবস্থা, যা এখন আর নেই:
- **I used to live in a village.** = আমি আগে গ্রামে থাকতাম (এখন থাকি না)।
- **He used to smoke, but he stopped.** = সে আগে ধূমপান করত, ছেড়ে দিয়েছে।

## না-বাচক ও প্রশ্ন
- **I didn't use to like coffee.** (didn't-এর পরে use, d ছাড়া)
- **Did you use to play football?** = আপনি কি আগে ফুটবল খেলতেন? → Yes, I did.

## বর্তমানের সাথে তুলনা
- **I used to get up at 9. Now I get up at 6.** = আগে ৯টায় উঠতাম, এখন ৬টায় উঠি।
- **not any more / not any longer** = এখন আর না: I don't play football **any more**.

💡 বাংলার «আগে … করতাম» = **used to**। গুলিয়ে ফেলবেন না: **used to do** (আগের অভ্যাস) আর **be used to doing** (এখন কোনো কিছুতে অভ্যস্ত) আলাদা। এখানে শুধু প্রথমটা শিখছি।""",
[('used to', 'كان متعودًا (في الماضي)', 'আগে করতাম'), ('any more', 'لم يعد', 'এখন আর না'), ('village', 'قرية', 'গ্রাম'), ('childhood', 'الطفولة', 'শৈশব'), ('stop', 'يتوقف عن', 'ছেড়ে দেওয়া / থামা'), ('change', 'يتغير', 'বদলানো'), ('habit', 'عادة', 'অভ্যাস'), ('these days', 'هذه الأيام', 'আজকাল'), ('grow up', 'يكبر', 'বড় হওয়া'), ('neighbour', 'جار', 'প্রতিবেশী')],
[('Lina', 'You look so different from your old photos!'), ('Karim', 'I know. I used to have long hair.'), ('Lina', 'Did you use to wear glasses too?'), ('Karim', "Yes, I did. Now I wear contact lenses."), ('Lina', 'And you used to live in Alexandria, right?'), ('Karim', "Right. I don't live there any more. I moved for work.")],
['I used to live in a small village.', "I didn't use to like vegetables.", 'Did you use to play outside?', "I don't do that any more.", 'Things have changed a lot.', 'When I was a child, I used to…'],
[gap('When I was young, I ___ (play) football every day.', ['used to play'], why=('used to + الفعل الأساسي.', 'used to + ক্রিয়ার মূল রূপ।')),
 mc('Did you ___ live here?', 'use to', 'used to', 'using to', why=('بعد did نقول use to من غير d.', 'did-এর পরে use to, d ছাড়া।')),
 mc('He ___ smoke, but he stopped last year.', 'used to', 'uses to', 'is used to', why=('عادة في الماضي وخلصت.', 'অতীতের অভ্যাস যা শেষ হয়ে গেছে।')),
 gap("I don't eat fast food any ___.", ['more'], why=('not … any more = مش بعمل كده خلاص.', 'not … any more = এখন আর না।')),
 mc('Choose the correct sentence.', "She didn't use to work at night.", "She didn't used to work at night.", 'She not used to work at night.', why=("didn't + use to.", "didn't + use to।"))],
('speak', 'Compare your life now with your life ten years ago. Say at least 5 sentences with used to / didn\'t use to and now.',
 'قارن حياتك دلوقتي بحياتك من 10 سنين. قل 5 جمل على الأقل بـ used to / didn\'t use to وnow.',
 'দশ বছর আগের জীবনের সাথে এখনকার জীবনের তুলনা করুন। used to / didn\'t use to আর now দিয়ে অন্তত ৫টি বাক্য বলুন।')))

add(L2('B1.1.5', 'مراجعة الوحدة 1 + تحدّث: موقف لا يُنسى', 'ইউনিট ১ রিভিউ + কথা বলা: একটি স্মরণীয় ঘটনা', 'Review: an unforgettable moment',
"""## مراجعة سريعة للوحدة
- كان بيحصل: I was working when… / While I was…
- زمان: I used to… / I didn't use to…
- تجارب ومدة: I've worked here for three years. / I went there in 2021.

## مهمة اليوم: احكِ موقف لا يُنسى في دقيقتين
1. **البداية (الخلفية):** It was a hot evening. I was working at the front desk…
2. **الحدث المفاجئ:** Suddenly, a guest ran in and…
3. **اللي عملته:** I called… / I helped…
4. **النهاية:** In the end, …
5. **الدرس أو الإحساس:** I'll never forget it because…

## عبارات تخلي حكايتك حلوة
- **You won't believe what happened!**
- **At first I thought… but then…**
- **Luckily / Unfortunately, …**

💡 الخلفية بالماضي المستمر، والأحداث بالماضي البسيط. ده سر الحكاية الطبيعية.""",
"""## ইউনিটের দ্রুত রিভিউ
- চলছিল: I was working when… / While I was…
- আগে: I used to… / I didn't use to…
- অভিজ্ঞতা ও সময়কাল: I've worked here for three years. / I went there in 2021.

## আজকের কাজ: দুই মিনিটে একটি স্মরণীয় ঘটনা বলুন
1. **শুরু (পটভূমি):** It was a hot evening. I was working at the front desk…
2. **হঠাৎ ঘটনা:** Suddenly, a guest ran in and…
3. **আপনি কী করলেন:** I called… / I helped…
4. **শেষ:** In the end, …
5. **শিক্ষা বা অনুভূতি:** I'll never forget it because…

## গল্প জমিয়ে তোলার বাক্যাংশ
- **You won't believe what happened!** = বিশ্বাস করবেন না কী হয়েছিল!
- **At first I thought… but then…** = প্রথমে ভেবেছিলাম… কিন্তু তারপর…
- **Luckily / Unfortunately, …** = ভাগ্যক্রমে / দুর্ভাগ্যবশত…

💡 পটভূমি past continuous-এ, ঘটনাগুলো past simple-এ — স্বাভাবিক গল্প বলার এটাই রহস্য।""",
[('unforgettable', 'لا يُنسى', 'অবিস্মরণীয়'), ('at first', 'في البداية', 'প্রথমে'), ('luckily', 'لحسن الحظ', 'ভাগ্যক্রমে'), ('unfortunately', 'للأسف', 'দুর্ভাগ্যবশত'), ('in the end', 'في النهاية', 'শেষ পর্যন্ত'), ('scared', 'خائف', 'ভীত'), ('proud', 'فخور', 'গর্বিত'), ('emergency', 'حالة طارئة', 'জরুরি অবস্থা'), ('realise', 'يدرك', 'বুঝতে পারা'), ('never forget', 'لا ينسى أبدًا', 'কখনো না ভোলা')],
[('Friend', "What's the most unforgettable day at work for you?"), ('Omar', "You won't believe it. I was working the night shift when a guest started shouting."), ('Friend', 'Why? What happened?'), ('Omar', 'At first I thought he was angry, but then I realised his child was sick.'), ('Friend', 'Oh no. What did you do?'), ('Omar', "I called a doctor. Luckily, the child was fine. I'll never forget that night.")],
["You won't believe what happened!", 'At first I thought… but then…', 'Luckily, everyone was fine.', 'I was working the night shift.', "I'll never forget it.", 'In the end, it was a happy story.'],
[mc('I ___ the night shift when a guest called.', 'was working', 'worked', 'used to work', why=('حدث مستمر اتقطع.', 'চলমান কাজ যাকে থামানো হয়েছে।')),
 mc('___, the child was fine. (good news)', 'Luckily', 'Unfortunately', 'Suddenly', why=('خبر حلو = Luckily.', 'ভালো খবর = Luckily।')),
 gap('At ___ I thought he was angry, but then I understood.', ['first'], why=('At first = في البداية.', 'At first = প্রথমে।')),
 mc('I ___ live in Cairo, but now I live in Muscat.', 'used to', 'was', 'have', why=('حالة في الماضي خلصت.', 'অতীতের অবস্থা যা এখন নেই।')),
 mc('Which sentence gives background to a story?', 'It was raining and people were waiting.', 'Then I called the manager.', 'In the end, we laughed.', why=('الخلفية بالماضي المستمر.', 'পটভূমি past continuous-এ।'))],
('speak', 'Tell an unforgettable story from your life in about two minutes: background, a sudden event, what you did, the end and how you felt.',
 'احكِ موقفًا لا يُنسى من حياتك في دقيقتين تقريبًا: الخلفية، والحدث المفاجئ، وعملت إيه، والنهاية، وإحساسك.',
 'প্রায় দুই মিনিটে জীবনের একটি স্মরণীয় ঘটনা বলুন: পটভূমি, হঠাৎ ঘটনা, আপনি কী করলেন, শেষটা আর আপনার অনুভূতি।')))

add(L2('B1.2.5', 'مراجعة الوحدة 2 + تحدّث: أحجز أو أغيّر موعدًا بالتليفون', 'ইউনিট ২ রিভিউ + কথা বলা: ফোনে অ্যাপয়েন্টমেন্ট বুক ও পরিবর্তন', 'Review: booking and changing an appointment',
"""## مراجعة سريعة للوحدة
- التعريف المهني: I work as… / I'm responsible for…
- الطلب بأدب: Could you…? / Would you mind + ing?
- التليفون: Could you spell that, please? / Let me read that back.
- الإيميل: I'm writing to… / I look forward to…

## مهمة اليوم: مكالمة لحجز موعد ثم تغييره
**الجزء 1 – الحجز:**
- **I'd like to book an appointment, please.**
- **Do you have anything available on Tuesday morning?**
- **Could I have your name and phone number?**

**الجزء 2 – التغيير:**
- **I'm afraid I need to change my appointment.**
- **Would it be possible to move it to Thursday?**
- **Is 3 o'clock OK for you?** → **That works for me.**

💡 في الآخر أكّد التفاصيل: **So that's Thursday the 14th at 3 p.m. Thank you!**""",
"""## ইউনিটের দ্রুত রিভিউ
- পেশাগত পরিচয়: I work as… / I'm responsible for…
- ভদ্র অনুরোধ: Could you…? / Would you mind + ing?
- ফোন: Could you spell that, please? / Let me read that back.
- ইমেইল: I'm writing to… / I look forward to…

## আজকের কাজ: ফোনে অ্যাপয়েন্টমেন্ট বুক করে পরে বদলানো
**অংশ ১ – বুক করা:**
- **I'd like to book an appointment, please.** = একটা অ্যাপয়েন্টমেন্ট নিতে চাই।
- **Do you have anything available on Tuesday morning?** = মঙ্গলবার সকালে কোনো সময় ফাঁকা আছে?
- **Could I have your name and phone number?** = আপনার নাম আর ফোন নম্বরটা দেবেন?

**অংশ ২ – বদলানো:**
- **I'm afraid I need to change my appointment.** = দুঃখিত, আমার অ্যাপয়েন্টমেন্টটা বদলাতে হবে।
- **Would it be possible to move it to Thursday?** = বৃহস্পতিবারে সরানো কি সম্ভব?
- **Is 3 o'clock OK for you?** → **That works for me.** = ৩টা চলবে? → হ্যাঁ, আমার সুবিধা হবে।

💡 শেষে বিস্তারিত নিশ্চিত করুন: **So that's Thursday the 14th at 3 p.m. Thank you!**""",
[('appointment', 'موعد', 'অ্যাপয়েন্টমেন্ট'), ('available', 'متاح', 'ফাঁকা / পাওয়া যাবে'), ('book', 'يحجز', 'বুক করা'), ('change', 'يغيّر', 'বদলানো'), ('move', 'ينقل (الموعد)', 'সরানো'), ('confirm', 'يؤكد', 'নিশ্চিত করা'), ("I'm afraid", 'للأسف', 'দুঃখিত যে'), ('possible', 'ممكن', 'সম্ভব'), ('that works for me', 'يناسبني', 'আমার সুবিধা হবে'), ('read back', 'يعيد القراءة للتأكيد', 'আবার পড়ে শোনানো')],
[('Clinic', 'Good morning, City Clinic. How can I help you?'), ('Rana', "I'd like to book an appointment with Dr. Hassan, please."), ('Clinic', 'He has something available on Tuesday at 10. Is that OK?'), ('Rana', "That works for me. My name is Rana Saleh, R-A-N-A."), ('Clinic', 'Thank you. So that is Tuesday at 10 a.m.'), ('Rana', "Perfect. Thank you very much.")],
["I'd like to book an appointment.", 'Do you have anything available on Tuesday?', "I'm afraid I need to change my appointment.", 'Would it be possible to move it to Thursday?', 'That works for me.', "So that's Thursday at 3 p.m."],
[mc("I'd like to ___ an appointment, please.", 'book', 'do', 'take on', why=('book an appointment = يحجز موعد.', 'book an appointment = অ্যাপয়েন্টমেন্ট নেওয়া।')),
 mc("I'm ___ I need to change my appointment.", 'afraid', 'sorry for', 'worried', why=("I'm afraid = بأدب: للأسف.", "I'm afraid = ভদ্রভাবে: দুঃখিত যে।")),
 gap('Would it be ___ to move it to Thursday?', ['possible'], why=('Would it be possible…? = سؤال مهذب.', 'Would it be possible…? = ভদ্র প্রশ্ন।')),
 mc('The receptionist offers 3 p.m. and it is good for you. You say:', 'That works for me.', 'I work for that.', 'It is working me.', why=('That works for me = يناسبني.', 'That works for me = আমার সুবিধা হবে।')),
 mc('At the end of the call it is a good idea to…', 'confirm the day and time', 'hang up quickly', 'ask for the price only', why=('أكّد التفاصيل قبل ما تقفل.', 'ফোন রাখার আগে বিস্তারিত নিশ্চিত করুন।'))],
('speak', 'Role-play two calls: first book an appointment (doctor, barber or hotel spa), then call again to move it to another day. Confirm the details at the end.',
 'مثّل مكالمتين: احجز موعد (دكتور أو حلاق أو سبا الفندق)، وبعدين اتصل تاني عشان تنقله ليوم تاني، وأكّد التفاصيل في الآخر.',
 'দুটি ফোনকলের রোল-প্লে: প্রথমে একটি অ্যাপয়েন্টমেন্ট নিন (ডাক্তার, নাপিত বা হোটেলের স্পা), তারপর আবার ফোন করে অন্য দিনে সরান। শেষে বিস্তারিত নিশ্চিত করুন।')))
