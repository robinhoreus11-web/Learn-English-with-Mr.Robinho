# A2 foundation lessons, units 1–3 (original content). A2.1.2 and A2.1.4 already exist in the library.
from foundation_kit import lesson, mc, gap, speak, write

A2a = []
add = A2a.append

add(lesson('A2.1.1', 'بتعمل إيه دلوقتي؟ المضارع المستمر', 'What are you doing?',
"""## هدف الدرس
أوصف اللي بيحصل دلوقتي حالًا.

## المضارع المستمر (Present continuous)
am / is / are + الفعل + **ing**
- **I'm working.** = أنا بشتغل دلوقتي.
- **She's talking on the phone.**
- **They're waiting for the bus.**
- النفي: **I'm not sleeping.** / **He isn't working today.**
- السؤال: **What are you doing?** → **I'm cooking.**

## قواعد إضافة ing
- work → working، read → reading
- make → making (نشيل e)
- sit → sitting، swim → swimming (نكرر الحرف الأخير)

## كلمات بتيجي معاه
now، right now، at the moment، today، Look! / Listen!

💡 خطأ شائع: «I working now» من غير am. لازم **am / is / are**.""",
[('now','الآن'),('at the moment','في هذه اللحظة'),('wait','ينتظر'),('talk','يتكلم'),('wear','يرتدي'),('sit','يجلس'),('look','انظر / يبدو'),('listen','استمع'),('rain','تمطر'),('call','يتصل')],
[('Mona','Hi Dina! What are you doing?'),('Dina','I\'m sitting in a café. I\'m waiting for my sister.'),('Mona','Is it raining there?'),('Dina','No, it isn\'t. The sun is shining! What about you?'),('Mona','I\'m at work. I\'m having a short break.')],
["What are you doing?","I'm waiting for my sister.","It isn't raining.","She's talking on the phone.","They're sitting in a café.","I'm having a short break."],
[gap('Look! It ___ raining.',['is',"'s"],why='مع it: is + ing.'),
 mc('What ___ you doing now?','are','do','is',why='السؤال: What are you doing?'),
 mc('Choose the correct sentence.',"I'm working now.",'I working now.','I am work now.',why='am + فعل + ing.'),
 gap('He is ___ (sit) next to the window.',['sitting'],why='sit → sitting (نكرر t).'),
 mc('She ___ a red dress today.',"'s wearing",'wear','wearing',why="She's wearing = لابسة دلوقتي.")],
speak('Look around you. Describe 5 things that are happening now (people, weather, sounds).','بص حواليك. اوصف 5 حاجات بتحصل دلوقتي (ناس، جو، أصوات).')))

add(lesson('A2.1.3', 'مكالمات قصيرة', 'Short phone calls',
"""## هدف الدرس
أفهم مكالمة قصيرة عن الأخبار اليومية وأرد عليها.

## بداية المكالمة
- **Hello, this is Karim.** = ألو، أنا كريم. (في التليفون نقول this is مش I'm)
- **Can I speak to Mr. Saeed, please?**
- **Speaking.** = أنا معاك (لما يكون هو الشخص المطلوب).

## لما الشخص مش موجود
- **I'm sorry, he's not here at the moment.**
- **Can I take a message?** = تحب تسيب رسالة؟
- **Can you ask him to call me back?** = ممكن يكلمني تاني؟

## مشاكل المكالمة
- **Sorry, the line is bad.** = الخط وحش.
- **Can you speak up, please?** = ممكن تعلّي صوتك؟

## النهاية
- **Thanks for calling.** / **Talk to you later.** / **Bye!**

💡 لما تكتب رقم أو اسم في مكالمة كرره للتأكد: **So that's 0 5 0, 1 2 3 4, right?**""",
[('call','مكالمة / يتصل'),('call back','يعاود الاتصال'),('message','رسالة'),('line','خط'),('speak up','يرفع صوته'),('busy','مشغول'),('available','متاح'),('later','لاحقًا'),('wrong number','رقم خطأ'),('hold on','انتظر لحظة')],
[('Receptionist','Good morning, Sunrise Hotel. How can I help you?'),('Caller','Hello, this is Karim Adel. Can I speak to the manager, please?'),('Receptionist','I\'m sorry, she\'s in a meeting at the moment. Can I take a message?'),('Caller','Yes, please. Can you ask her to call me back?'),('Receptionist','Of course. What\'s your number?'),('Caller','It\'s 0 5 0, 7 7 3, 2 1 9.'),('Receptionist','So that\'s 050 773 219. Thanks for calling.')],
['Hello, this is Karim.','Can I speak to the manager, please?',"She's in a meeting at the moment.",'Can I take a message?','Can you ask her to call me back?','Sorry, the line is bad.'],
[mc('On the phone, you say:','Hello, this is Karim.',"Hello, I'm Karim speaking you.",'Hello, here Karim.',why='في التليفون: this is + الاسم.'),
 gap('Can I take a ___?',['message'],why='Can I take a message? = تحب تسيب رسالة؟'),
 mc('"Hold on, please" means:','استنى لحظة من فضلك','اقفل الخط','اتصل تاني',why='hold on = انتظر.'),
 gap('Can you ask him to call me ___?',['back'],why='call back = يتصل تاني.'),
 mc('Can I speak to Ahmed? – ___ (I am Ahmed)','Speaking.','Ahmed is not.','Yes, you can speak.',why='Speaking = أنا بنفسي.')],
speak('Role-play a phone call: call a hotel, ask for a person who is not there, leave a message and your phone number.','تمثيل مكالمة: اتصل بفندق، واطلب شخصًا غير موجود، واترك رسالة ورقم تليفونك.')))

add(lesson('A2.1.5', 'مراجعة الوحدة 1 + تحدّث: مكالمة فيديو', 'Review: a video call',
"""## مراجعة سريعة للوحدة
- دلوقتي: I'm working at the moment. What are you doing?
- عادة: I usually work from home on Thursday. (مضارع بسيط)
- التليفون: This is… / Can I take a message?

## مهمة اليوم: مكالمة فيديو مع صديق من بلد تاني
عرّف صديقك الجديد على حياتك:
1. حياتك العادية: شغلك، يومك، وأيام إجازتك (مضارع بسيط).
2. اللي بيحصل دلوقتي: إنت فين، وبتعمل إيه، والجو عامل إزاي (مضارع مستمر).
3. اسأله 2 أسئلة عن حياته.

💡 الفرق بالمثال: **I work in a hotel** (شغلي الدايم)، لكن **This week I'm working at night** (مؤقت دلوقتي).""",
[('video call','مكالمة فيديو'),('these days','هذه الأيام'),('this week','هذا الأسبوع'),('usually','عادةً'),('weather','الطقس'),('hot','حار'),('learn','يتعلم'),('project','مشروع'),('stay','يقيم'),('hear','يسمع')],
[('Leo','Hi! Can you hear me?'),('Amal','Yes, I can. Hi Leo! I\'m in my office now.'),('Leo','What do you do?'),('Amal','I work for a travel company. I usually start at nine.'),('Leo','Are you busy these days?'),('Amal','Yes! This week I\'m working on a big project. What about you?')],
['Can you hear me?',"I'm in my office now.",'I usually start at nine.','This week I\'m working on a big project.','What about you?',"It's very hot today."],
[mc('I usually ___ at nine.','start','am starting','starting',why='عادة = مضارع بسيط.'),
 mc('Listen! Someone ___ at the door.','is knocking','knocks','knock',why='Listen! = بيحصل دلوقتي.'),
 gap('This week she ___ working at night.',['is',"'s"],why='مؤقت دلوقتي = مضارع مستمر.'),
 mc('Choose the correct question.','What do you do?','What you do?','What are you do?',why='السؤال عن الوظيفة: What do you do?'),
 gap("He ___ like coffee. He drinks tea.",["doesn't",'does not'],why="النفي مع he: doesn't.")],
speak('Video call: introduce your normal life (job, routine), then say what you are doing now and this week. Ask your friend two questions.','مكالمة فيديو: عرّف بحياتك العادية (الشغل والروتين)، ثم قل بتعمل إيه دلوقتي والأسبوع ده، واسأل صديقك سؤالين.')))

add(lesson('A2.2.1', 'كنت فين؟ was و were', 'Where were you?',
"""## هدف الدرس
أسأل وأجيب عن أماكن وحالات في الماضي.

## was / were (ماضي to be)
- I / he / she / it → **was**
- you / we / they → **were**
- **I was at home yesterday.**
- **They were in Cairo last week.**

## النفي والسؤال
- **I wasn't at work.** / **We weren't tired.**
- **Where were you last night?** → **I was at my friend's house.**
- **Was it nice?** → Yes, it was. / No, it wasn't.

## كلمات الوقت في الماضي
yesterday، last night، last week، last year، two days ago، in 2020

💡 **ago** بتيجي بعد المدة: **three days ago** = من 3 أيام.""",
[('yesterday','أمس'),('last night','ليلة أمس'),('last week','الأسبوع الماضي'),('ago','منذ'),('at home','في البيت'),('trip','رحلة'),('weather','الطقس'),('crowded','مزدحم'),('born','وُلد'),('school','مدرسة')],
[('Hany','Where were you yesterday? I called you.'),('Reem','I was in Alexandria with my family.'),('Hany','Really? Was the weather nice?'),('Reem','Yes, it was. But the beach was very crowded.'),('Hany','Were your parents with you?'),('Reem','No, they weren\'t. They were at home.')],
['Where were you yesterday?','I was in Alexandria.','Was the weather nice?',"Yes, it was.","They weren't at home.",'I was born in 1995.'],
[gap('I ___ at home last night.',['was'],why='مع I: was.'),
 mc('Where ___ you yesterday?','were','was','are',why='مع you: were.'),
 gap('They ___ at the party. They were at work.',["weren't",'were not'],why="النفي مع they: weren't."),
 mc('"three days ago" means:','من 3 أيام','بعد 3 أيام','كل 3 أيام',why='ago = منذ.'),
 mc('Was it expensive? – No, it ___.',"wasn't","isn't","weren't",why="الرد القصير: No, it wasn't.")],
speak('Say where you were yesterday, last weekend and on your last holiday. Was it good? Who were you with?','قل كنت فين امبارح، والويك إند اللي فات، وآخر إجازة. كانت حلوة؟ كنت مع مين؟')))

add(lesson('A2.2.2', 'الويك إند اللي فات: الماضي البسيط', 'Last weekend',
"""## هدف الدرس
أحكي اللي عملته في الماضي بالأفعال المنتظمة والشاذة.

## الأفعال المنتظمة: نضيف ed
- visit → **visited**، watch → **watched**، play → **played**
- like → **liked** (ننضيف d بس)
- study → **studied** (y تتحول لـ ied)

## أفعال شاذة شائعة (لازم تتحفظ)
go → **went**، have → **had**، see → **saw**، eat → **ate**، buy → **bought**، make → **made**، get → **got**، take → **took**، meet → **met**

## نفس الشكل مع كل الضمائر
**I went / she went / they went** (مفيش s في الماضي)

💡 نطق ed: worked /t/، played /d/، visited /id/ (الأخيرة بس فيها مقطع زيادة).""",
[('visit','يزور'),('went','ذهب'),('had','تناول / كان لديه'),('saw','رأى'),('bought','اشترى'),('met','قابل'),('cooked','طبخ'),('relaxed','استرخى'),('weekend','نهاية الأسبوع'),('together','معًا')],
[('Ahmed','How was your weekend?'),('Sara','It was great! On Friday I visited my grandmother.'),('Ahmed','Nice. What did you do on Saturday?'),('Sara','I went to the mall with my friends. I bought new shoes.'),('Ahmed','Did you watch the match?'),('Sara','Yes! We watched it at a café and had dinner together.')],
['How was your weekend?','I visited my grandmother.','I went to the mall.','I bought new shoes.','We watched the match at a café.','We had dinner together.'],
[gap('Last Friday I ___ (visit) my uncle.',['visited'],why='visit + ed.'),
 mc('Yesterday we ___ to the beach.','went','goed','go',why='go → went (شاذ).'),
 gap('She ___ (buy) a new phone last week.',['bought'],why='buy → bought.'),
 mc('Which verb ends with an extra /id/ sound?','visited','played','watched',why='بعد t أو d ننطق ed كـ /id/.'),
 mc('Choose the correct sentence.','He studied English last year.','He studyed English last year.','He studies English last year.',why='study → studied.')],
speak('Tell a friend about your last weekend in 6 sentences: where you went, who you met, what you ate and bought.','احكِ لصديق عن الويك إند اللي فات في 6 جمل: رحت فين، وقابلت مين، وأكلت واشتريت إيه.')))

add(lesson('A2.2.3', 'عملت إيه؟ السؤال والنفي في الماضي', 'What did you do?',
"""## هدف الدرس
أسأل عن الماضي وأجيب، وأنفي بشكل صحيح.

## السؤال: did + الفعل الأساسي
- **Did you go out last night?** → Yes, I did. / No, I didn't.
- **What did you eat?** (مش What did you ate)
- **Where did she go?**

## النفي: didn't + الفعل الأساسي
- **I didn't sleep well.**
- **He didn't call me.**

## أسئلة بأدوات استفهام
What did you…? / Where did you…? / When did you…? / Who did you…? / How was…?

💡 أهم قاعدة: بعد **did / didn't** الفعل يرجع لأصله: did you **go** / I didn't **buy**.""",
[('did','فعل مساعد للماضي'),('sleep','ينام'),('stay','يبقى'),('arrive','يصل'),('leave','يغادر'),('enjoy','يستمتع'),('forget','ينسى'),('lose','يفقد'),('find','يجد'),('tell','يخبر')],
[('Manager','Did you finish the report yesterday?'),('Employee','No, I didn\'t, sorry. I didn\'t have time.'),('Manager','What did you do in the afternoon?'),('Employee','I met two new clients and showed them the hotel.'),('Manager','Did they like it?'),('Employee','Yes, they did. They booked five rooms!')],
['Did you finish the report?',"No, I didn't.","I didn't have time.",'What did you do in the afternoon?','Did they like it?','Yes, they did.'],
[mc('What did you ___ last night?','eat','ate','eating',why='بعد did الفعل في أصله.'),
 gap('___ you go out yesterday?',['Did'],why='السؤال في الماضي يبدأ بـ Did.'),
 mc('Choose the correct negative.',"I didn't see him.","I didn't saw him.","I not saw him.",why="didn't + الفعل الأساسي."),
 gap('Did she call you? – No, she ___.',["didn't",'did not'],why="الرد: No, she didn't."),
 mc('Where ___ they stay in London?','did','do','were',why='سؤال ماضي بفعل عادي: did.')],
speak('Interview a partner about yesterday: ask at least 5 questions with did (where, what, who, when, how).','اعمل مقابلة مع زميل عن امبارح: اسأل 5 أسئلة على الأقل بـ did (فين، إيه، مين، إمتى، إزاي).')))

add(lesson('A2.2.4', 'قصة قصيرة مرتّبة', 'A short story',
"""## هدف الدرس
أقرأ وأكتب قصة قصيرة بترتيب واضح.

## كلمات ترتيب القصة
- **First / At first** = في الأول
- **Then / After that** = بعد كده
- **Later** = بعدها بشوية
- **Suddenly** = فجأة
- **In the end / Finally** = في الآخر

## قصة نموذجية
**Last summer I travelled to Salalah with my family. First, we stayed in a small hotel near the beach. Then we visited the mountains. Suddenly it started to rain! We didn't have umbrellas, so we ran to a café. In the end, it was a great day.**

## نصائح للكتابة
- ابدأ بالوقت والمكان: Last summer… / One day…
- استخدم الماضي البسيط في كل القصة.
- اختم بإحساسك: It was amazing / funny / a terrible day!""",
[('story','قصة'),('first','أولًا'),('suddenly','فجأة'),('in the end','في النهاية'),('travel','يسافر'),('start','يبدأ'),('run','يجري'),('umbrella','مظلة'),('mountain','جبل'),('amazing','رائع')],
[('Yusuf','Tell me about your trip!'),('Laila','Well, first we arrived at the airport very early.'),('Yusuf','And then?'),('Laila','Then our flight was late, so we waited for three hours.'),('Yusuf','Oh no! What happened in the end?'),('Laila','In the end, we arrived at midnight, but the hotel was beautiful.')],
['First, we arrived at the airport.','Then our flight was late.','Suddenly it started to rain.','We ran to a café.','In the end, it was a great day.','What happened in the end?'],
[mc('Which word shows something unexpected?','Suddenly','First','Then',why='suddenly = فجأة.'),
 gap('___ the end, we were very happy.',['In'],why='In the end = في النهاية.'),
 mc('In the story, the family went to:','Salalah','Cairo','London',why='Last summer I travelled to Salalah.'),
 mc('Why did they run to a café?','Because it started to rain.','Because they were hungry.','Because the hotel was closed.',why='Suddenly it started to rain!'),
 gap('Last summer I ___ (travel) to Oman.',['travelled','traveled'],why='الماضي من travel.')],
write('Write a short story (6–8 sentences) about a trip or a funny day. Use first, then, suddenly and in the end.','اكتب قصة قصيرة (6–8 جمل) عن رحلة أو يوم مضحك، واستخدم first وthen وsuddenly وin the end.')))

add(lesson('A2.2.5', 'مراجعة الوحدة 2 + تحدّث: احكِ عن رحلة', 'Review: tell me about a trip',
"""## مراجعة سريعة للوحدة
- was / were: It was hot. We were tired.
- ماضي الأفعال: visited، went، saw، bought.
- السؤال والنفي: Did you…? I didn't…
- ترتيب القصة: first، then، suddenly، in the end.

## مهمة اليوم: احكِ عن رحلة عملتها
اتكلم دقيقة إلى دقيقتين عن رحلة حقيقية أو متخيلة:
1. **فين وإمتى؟** Last year I went to…
2. **مع مين؟** I went with…
3. **عملتوا إيه؟** 3 حاجات على الأقل.
4. **مشكلة أو مفاجأة:** Suddenly…
5. **رأيك في الآخر:** It was…

💡 الشريك هيسألك أسئلة بـ did. جاوب بـ Yes, I did / No, I didn't وزوّد جملة.""",
[('holiday','إجازة'),('flight','رحلة طيران'),('luggage','أمتعة'),('beach','شاطئ'),('museum','متحف'),('souvenir','تذكار'),('photo','صورة'),('problem','مشكلة'),('expensive','غالٍ'),('wonderful','رائع')],
[('Friend','Where did you go on holiday?'),('You','I went to Istanbul last spring.'),('Friend','Who did you go with?'),('You','With my brother. We stayed for five days.'),('Friend','What did you see?'),('You','We visited a big museum and took a boat trip. It was wonderful!')],
['Where did you go on holiday?','I went to Istanbul last spring.','We stayed for five days.','We visited a big museum.','We took a boat trip.','It was wonderful!'],
[gap('We ___ (stay) in a small hotel.',['stayed'],why='stay + ed.'),
 mc('___ you take many photos?','Did','Were','Do',why='سؤال الماضي بفعل عادي: Did.'),
 mc('The museum ___ very interesting.','was','were','did',why='the museum مفرد: was.'),
 gap('I ___ (see) a famous mosque.',['saw'],why='see → saw.'),
 mc('Choose the correct sentence.',"We didn't go to the beach.","We didn't went to the beach.","We not went to the beach.",why="didn't + الفعل الأساسي.")],
speak('Talk for 1–2 minutes about a trip: where, when, who with, three things you did, one surprise, and your opinion.','اتكلم دقيقة إلى دقيقتين عن رحلة: فين، وإمتى، ومع مين، و3 حاجات عملتها، ومفاجأة، ورأيك.')))

add(lesson('A2.3.1', 'كم كمية؟ much و many', 'How much? How many?',
"""## هدف الدرس
أتكلم عن الكميات بالأسماء المعدودة وغير المعدودة.

## المعدود وغير المعدود
- **معدود** (ليه جمع): an apple → apples، a bottle → bottles
- **غير معدود** (من غير جمع): water، rice، money، information، bread، coffee

## much / many
- **How many** + جمع: **How many people are there?**
- **How much** + غير معدود: **How much water do you drink?**
- **How much is it?** = بكام (السعر)

## some / any / a lot of
- **some** في الإثبات: I need **some** eggs and **some** milk.
- **any** في النفي والسؤال: We don't have **any** bread. Do you have **any** questions?
- **a lot of** مع الاتنين: a lot of people / a lot of money

💡 «informations» غلط! information دايمًا من غير s.""",
[('some','بعض'),('any','أي'),('a lot of','كثير من'),('bottle','زجاجة'),('kilo','كيلو'),('rice','أرز'),('bread','خبز'),('money','مال'),('information','معلومات'),('need','يحتاج')],
[('Chef','We need to order food for the weekend.'),('Assistant','How many eggs do we need?'),('Chef','About two hundred. And how much rice do we have?'),('Assistant','Not much. Only five kilos.'),('Chef','OK, order twenty kilos. Do we have any olive oil?'),('Assistant','Yes, we have a lot of olive oil.')],
['How many eggs do we need?','How much rice do we have?',"We don't have any bread.",'We have a lot of olive oil.','I need some information.','Do you have any questions?'],
[mc('How ___ people work here?','many','much','any',why='people جمع: many.'),
 mc('How ___ money do you need?','much','many','a',why='money غير معدود: much.'),
 gap("We don't have ___ milk.",['any'],why='في النفي: any.'),
 mc('Which is correct?','some information','some informations','an information',why='information غير معدودة.'),
 gap('There are a lot ___ tourists in summer.',['of'],why='a lot of.')],
speak('You are planning a dinner for 10 people. Say what you need and how much or how many of each thing.','بتخطط لعزومة 10 أشخاص. قل محتاج إيه، وكمية كل حاجة (much / many / some).')))

add(lesson('A2.3.2', 'أكبر وأرخص وأحسن: المقارنة', 'Bigger, cheaper, better',
"""## هدف الدرس
أقارن بين حاجتين.

## صيغة المقارنة
- صفة قصيرة + **er** + than: cheap → **cheaper than**، big → **bigger than**
- آخرها y: easy → **easier**، busy → **busier**
- صفة طويلة: **more** + صفة + than: expensive → **more expensive than**
- شاذة: good → **better**، bad → **worse**، far → **further**

## أمثلة
- **The bus is cheaper than the taxi.**
- **This hotel is more comfortable than that one.**
- **My new phone is better than my old phone.**

## as … as
- **It's as big as my room.** = بنفس الحجم.
- **It isn't as expensive as Dubai.** = مش غالية زي دبي.

💡 خطأ شائع: «more cheaper». يا er يا more، مش الاتنين.""",
[('cheap','رخيص'),('expensive','غالٍ'),('comfortable','مريح'),('fast','سريع'),('slow','بطيء'),('better','أفضل'),('worse','أسوأ'),('than','من (للمقارنة)'),('modern','حديث'),('location','الموقع')],
[('Guest','Which room is better, the city view or the sea view?'),('Receptionist','The sea view room is bigger and quieter.'),('Guest','Is it more expensive?'),('Receptionist','Yes, it\'s 100 dirhams more expensive than the city view room.'),('Guest','Hmm. Is the city view room as comfortable?'),('Receptionist','Yes, the beds are the same, but it\'s a bit smaller.')],
['The sea view room is bigger and quieter.','It is more expensive than the city view room.','The bus is cheaper than the taxi.','My new phone is better than my old one.',"It isn't as expensive as Dubai.",'It\'s a bit smaller.'],
[gap('A train is ___ (fast) than a bus.',['faster'],why='fast + er.'),
 mc('This hotel is ___ than that one.','more expensive','expensiver','more expensiver',why='صفة طويلة: more expensive.'),
 mc('good → ___','better','gooder','more good',why='good → better (شاذة).'),
 gap('Cairo is ___ (busy) than Muscat.',['busier'],why='busy → busier.'),
 mc('Choose the correct sentence.',"It isn't as big as my house.","It isn't as big than my house.","It isn't big as my house.",why='as + صفة + as.')],
speak('Compare two things you know well (two cities, two phones or two hotels). Use at least 4 comparatives and one "as … as".','قارن بين حاجتين تعرفهم كويس (مدينتين، أو موبايلين، أو فندقين). استخدم 4 مقارنات على الأقل وجملة واحدة بـ as … as.')))

add(lesson('A2.3.3', 'أحسن فندق في البلد: التفضيل', 'The best hotel in town',
"""## هدف الدرس
أختار الأفضل من بين أكتر من خيارين.

## صيغة التفضيل (Superlative)
- صفة قصيرة: **the** + صفة + **est**: cheap → **the cheapest**، big → **the biggest**
- آخرها y: busy → **the busiest**
- صفة طويلة: **the most** + صفة: **the most beautiful**
- شاذة: good → **the best**، bad → **the worst**

## أمثلة
- **The Palm is the most expensive hotel in the city.**
- **This is the best restaurant in town.**
- **August is the hottest month of the year.**

## in / of بعد التفضيل
- **in** + مكان: the tallest building **in** the world
- **of** + مجموعة أو وقت: the best day **of** my life

💡 لازم **the** قبل التفضيل: «He is best student» غلط → **He is the best student.**""",
[('the best','الأفضل'),('the worst','الأسوأ'),('the cheapest','الأرخص'),('the most popular','الأكثر شهرة'),('star','نجمة'),('view','منظر'),('pool','مسبح'),('review','تقييم'),('choose','يختار'),('quiet','هادئ')],
[('Friend','I need a hotel for my parents. Any ideas?'),('You','The Sea Breeze is the cheapest, but it\'s the furthest from the centre.'),('Friend','What about the Grand?'),('You','The Grand is the most expensive, but it has the best pool.'),('Friend','Which one is the quietest?'),('You','The Garden Inn. It\'s the quietest and the most popular with families.')],
["It's the cheapest hotel in the city.",'The Grand is the most expensive.','It has the best pool.','Which one is the quietest?','It\'s the most popular with families.','August is the hottest month of the year.'],
[gap('This is ___ (cheap) hotel in town.',['the cheapest'],why='the + cheap + est.'),
 mc('It is the ___ beautiful beach in Oman.','most','more','best',why='صفة طويلة: the most.'),
 mc('bad → the ___','worst','baddest','most bad',why='bad → the worst.'),
 gap('It was the best day ___ my life.',['of'],why='of my life.'),
 mc('Choose the correct sentence.','He is the best player in the team.','He is best player in the team.','He is the most good player.',why='the best (مع the).')],
speak('Recommend a place in your city: the best restaurant, the most beautiful place and the cheapest way to travel. Explain why.','رشّح أماكن في مدينتك: أحسن مطعم، وأجمل مكان، وأرخص طريقة للتنقل، وقل ليه.')))

add(lesson('A2.3.4', 'إعلانات وتقييمات', 'Ads and reviews',
"""## هدف الدرس
أفهم إعلانًا وتقييمًا قصيرًا، وأكتب تقييمي.

## إعلان (Ad)
**SUMMER OFFER! Sunset Beach Hotel ★★★★ — 30% off all sea view rooms in July. Free breakfast and free Wi-Fi. Book now at sunsetbeach.example**

- **offer** = عرض، **% off** = خصم، **free** = مجاني، **book** = يحجز

## تقييم (Review)
**★★★★☆ "Great location, small rooms" — We stayed here for three nights. The staff were very friendly and the breakfast was delicious. The room was clean but quite small. The best thing was the view! I recommend it for couples.**

## عبارات التقييم
- **The best thing was…** / **The worst thing was…**
- **I recommend it.** = أنصح بيه. / **I don't recommend it.**
- **value for money** = يستاهل سعره

💡 التقييم المفيد فيه حاجة حلوة وحاجة وحشة وسبب.""",
[('offer','عرض'),('discount','خصم'),('free','مجاني'),('book','يحجز'),('review','تقييم'),('staff','الموظفون'),('friendly','ودود'),('clean','نظيف'),('recommend','يوصي'),('value for money','يستحق سعره')],
[('Wife','Look at this ad. 30% off sea view rooms!'),('Husband','Is breakfast free?'),('Wife','Yes, and the Wi-Fi is free too.'),('Husband','What do the reviews say?'),('Wife','Most people say the staff are friendly, but the rooms are small.'),('Husband','OK, let\'s book it for July.')],
['Thirty percent off all sea view rooms.','Breakfast and Wi-Fi are free.','The staff were very friendly.','The room was clean but quite small.','The best thing was the view.','I recommend it for couples.'],
[mc('In the ad, the discount is for:','sea view rooms','all rooms','breakfast only',why='30% off all sea view rooms.'),
 mc('What was the problem in the review?','The room was small.','The staff were rude.','Breakfast was bad.',why='The room was clean but quite small.'),
 gap('The hotel is good ___ for money.',['value'],why='value for money = يستاهل سعره.'),
 mc('"I recommend it" means:','أنصح بيه','أنا حجزته','مش عاجبني',why='recommend = يوصي.'),
 gap('Breakfast is ___. You don\'t pay for it.',['free'],why='free = مجاني.')],
write('Write a short review (5–6 sentences) of a hotel, restaurant or café you know. Give stars, one good thing, one bad thing and say if you recommend it.','اكتب تقييمًا قصيرًا (5–6 جمل) لفندق أو مطعم أو كافيه تعرفه: عدد النجوم، وحاجة حلوة، وحاجة وحشة، وهل تنصح بيه.')))

add(lesson('A2.3.5', 'مراجعة الوحدة 3 + تحدّث: اختار وبرّر', 'Review: choose and explain',
"""## مراجعة سريعة للوحدة
- الكميات: How much / How many / some / any / a lot of
- المقارنة: cheaper than / more comfortable than / as … as
- التفضيل: the cheapest / the most popular / the best
- التقييم: The best thing was… / I recommend it.

## مهمة اليوم: اختار وبرّر
صاحبك محتار بين 3 فنادق (أو 3 موبايلات). اختار واحد وبرّر اختيارك:
1. قارن بينهم بـ 3 مقارنات.
2. قول مين **الأحسن** في حاجة ومين **الأسوأ** في حاجة.
3. اختم برأيك: **I think the best choice is… because…**

| | Hotel A | Hotel B | Hotel C |
| --- | --- | --- | --- |
| Price | 300 | 450 | 220 |
| Stars | ★★★ | ★★★★★ | ★★ |
| Distance to beach | 2 km | 100 m | 5 km |""",
[('choice','اختيار'),('because','لأن'),('I think','أعتقد'),('distance','المسافة'),('close to','قريب من'),('far from','بعيد عن'),('price','السعر'),('family','عائلة'),('budget','ميزانية'),('worth it','يستحق')],
[('Friend','Which hotel should I choose?'),('You','Hotel C is the cheapest, but it\'s the furthest from the beach.'),('Friend','And Hotel B?'),('You','Hotel B is the most expensive, but it\'s the closest to the beach and it has five stars.'),('Friend','So what do you think?'),('You','I think the best choice is Hotel A. It\'s cheaper than B and closer than C.')],
['Hotel C is the cheapest.','It\'s the furthest from the beach.','Hotel B is the most expensive.','It\'s closer to the beach than Hotel A.','I think the best choice is Hotel A.','It\'s worth it.'],
[mc('Hotel B is ___ than Hotel A.','more expensive','expensiver','the most expensive',why='مقارنة بين اتنين: more expensive than.'),
 mc('Hotel C is ___ hotel.','the cheapest','cheaper','the most cheap',why='تفضيل من 3: the cheapest.'),
 gap('Hotel B is ___ (close) to the beach than Hotel A.',['closer'],why='close + r.'),
 mc('How ___ stars does Hotel B have?','many','much','any',why='stars معدودة: many.'),
 gap('I think the ___ choice is Hotel A.',['best'],why='the best choice.')],
speak('Look at the table and choose a hotel for a family. Compare the three hotels and explain your choice in 5–6 sentences.','بص للجدول واختار فندقًا لعائلة. قارن بين الثلاثة واشرح اختيارك في 5–6 جمل.')))
