# A2 foundation lessons, units 4–5 (original content).
from foundation_kit import lesson, mc, gap, speak, write

A2b = []
add = A2b.append

add(lesson('A2.4.1', 'خططي: going to', 'My plans',
"""## هدف الدرس
أتكلم عن خططي ونيّاتي في المستقبل.

## be going to + الفعل
- **I'm going to visit my parents next week.** = ناوي أزور أهلي.
- **She's going to start a new job.**
- **We aren't going to travel this summer.**
- السؤال: **What are you going to do this weekend?**

## كلمات المستقبل
tomorrow، tonight، next week، next month، next year، this weekend، soon، in two days

## الخطة الأكيدة بالمضارع المستمر
لو الحاجة متفق عليها ومعاد محدد:
- **I'm meeting Ali at 7 tonight.** (عندي معاد)

💡 في الكلام السريع بيقولوا **gonna** بدل going to، لكن في الكتابة اكتب **going to**.""",
[('plan','خطة'),('tomorrow','غدًا'),('next week','الأسبوع القادم'),('soon','قريبًا'),('save','يدّخر'),('course','دورة'),('move','ينتقل'),('apply','يتقدّم (لوظيفة)'),('decide','يقرر'),('future','المستقبل')],
[('Hala','What are you going to do this weekend?'),('Majed','I\'m going to look for a new flat.'),('Hala','Are you going to move?'),('Majed','Yes! I\'m going to move closer to my work. What about you?'),('Hala','I\'m meeting my cousins on Friday, and next month I\'m going to start an English course.')],
['What are you going to do this weekend?',"I'm going to look for a new flat.","I'm going to move closer to my work.","I'm meeting my cousins on Friday.","I'm going to start an English course.","We aren't going to travel this summer."],
[gap("I'm ___ to visit my aunt tomorrow.",['going'],why='be going to + فعل.'),
 mc('What ___ you going to do tonight?','are','do','will',why='are you going to…?'),
 mc('Choose the correct sentence.',"She's going to buy a car.","She going to buy a car.","She's going buy a car.",why="She's going to + فعل."),
 gap("We ___ going to travel this year. We don't have money.",["aren't",'are not'],why="النفي: aren't going to."),
 mc('I have an appointment with the doctor at 5. I say:',"I'm seeing the doctor at 5.",'I see the doctor at 5 yesterday.','I saw the doctor at 5.',why='معاد متفق عليه: مضارع مستمر.')],
speak('Talk about your plans: this weekend, next month and next year. Say at least 5 sentences with going to.','اتكلم عن خططك: الويك إند ده، والشهر الجاي، والسنة الجاية. قل 5 جمل على الأقل بـ going to.')))

add(lesson('A2.4.2', 'فاضي يوم الجمعة؟ الدعوة والمواعيد', 'Are you free on Friday?',
"""## هدف الدرس
أدعو حد، وأرتب معاد، وأقبل أو أرفض بأدب.

## الدعوة
- **Would you like to come to dinner on Friday?** (أكثر أدبًا)
- **Do you want to go to the cinema?** (أبسط، للأصدقاء)
- **Are you free on Saturday?** = فاضي يوم السبت؟

## القبول
- **I'd love to!** / **That sounds great!** / **Sure, why not?**

## الرفض بأدب
- **I'm sorry, I can't. I'm working on Friday.**
- **I'd love to, but I'm busy.** (اعتذر واذكر السبب)

## تحديد المعاد
- **What time?** → **How about 8?** / **Let's meet at 7.**
- **Where shall we meet?** → **Let's meet outside the mall.**

💡 «Would you like…?» = دعوة. ردها مش «Yes, I like» بل **Yes, I'd love to.**""",
[('invite','يدعو'),('free','فاضي'),("I'd love to",'يسعدني'),('sounds great','تبدو رائعة'),("can't",'لا أستطيع'),('busy','مشغول'),('meet','يقابل'),('how about','ما رأيك في'),("let's",'هيا بنا'),('outside','خارج')],
[('Rami','Are you free on Friday evening?'),('Tarek','I think so. Why?'),('Rami','Would you like to come to my house for dinner?'),('Tarek','I\'d love to! What time?'),('Rami','How about eight?'),('Tarek','Eight is perfect. Can I bring anything?'),('Rami','No, just bring yourself!')],
['Are you free on Friday evening?','Would you like to come for dinner?',"I'd love to!",'How about eight?',"I'm sorry, I can't. I'm working.","Let's meet outside the mall."],
[mc('Would you like to come to my party? – ___',"I'd love to!",'Yes, I like.','Yes, I would like party.',why="الرد: I'd love to."),
 gap('Are you ___ on Saturday? – Yes, I am.',['free'],why='free = فاضي.'),
 mc('Choose a polite way to say no.',"I'm sorry, I can't. I'm busy.",'No.','I don\'t want.',why='اعتذر واذكر السبب.'),
 gap('How ___ meeting at seven?',['about'],why='How about…? = إيه رأيك في…؟'),
 mc("___ meet at the café.","Let's","Let","Lets we",why="Let's + فعل.")],
speak('Invite a friend to do something this weekend. Then role-play: your friend can\'t come, so you choose another day and time.','ادعُ صديقًا يعمل حاجة الويك إند ده. ثم مثّل: صديقك مش هيقدر، فتختاروا يومًا ووقتًا تانيين.')))

add(lesson('A2.4.3', 'هساعدك: will للعرض والقرار السريع', "I'll help you",
"""## هدف الدرس
أعرض المساعدة، وأقرر قرار سريع، وأوعد.

## will للقرار اللحظي والعرض
- **The phone is ringing. — I'll answer it.** (قرار دلوقتي)
- **Your bag looks heavy. I'll carry it for you.** (عرض مساعدة)
- **I'll call you tonight. I promise.** (وعد)

## Shall I…? للعرض بأدب
- **Shall I open the window?** = تحب أفتح الشباك؟
- **Shall I call a taxi for you?**

## الشكل
- **I'll** = I will، **I won't** = I will not
- will + الفعل الأساسي: I'll help (مش I'll helping)

## الفرق مع going to
- **going to** = خطة قبل كده: I'm going to buy a car (فكرت قبل كده).
- **will** = قرار دلوقتي: It's cold. **I'll close** the door.

💡 في الفندق جملة ذهبية: **I'll check that for you right away.** = هتأكدلك حالًا.""",
[("I'll",'سوف (أنا)'),("won't",'لن'),('shall I','هل تريدني أن'),('carry','يحمل'),('promise','يعد'),('help','يساعد'),('heavy','ثقيل'),('right away','فورًا'),('check','يتحقق'),('forget','ينسى')],
[('Guest','Excuse me, the air conditioning in my room isn\'t working.'),('Receptionist','I\'m sorry about that. I\'ll send someone right away.'),('Guest','Thank you. And I need a taxi at six tomorrow.'),('Receptionist','No problem. Shall I book it for you now?'),('Guest','Yes, please.'),('Receptionist','I\'ll book it and I\'ll call your room to confirm.')],
["I'll send someone right away.",'Shall I book a taxi for you?',"I'll carry your bag.","I'll call you tonight. I promise.","I won't forget.","I'll check that for you."],
[mc('The phone is ringing. – ___','I\'ll answer it.',"I'm going to answer it last week.",'I answer it yesterday.',why='قرار لحظي: will.'),
 gap('___ I open the window for you?',['Shall'],why='Shall I…? = عرض.'),
 mc("Choose the correct sentence.","I'll help you.","I'll helping you.","I will to help you.",why='will + الفعل الأساسي.'),
 gap("Don't worry, I ___ forget your birthday.",["won't",'will not'],why="won't = will not."),
 mc('I bought the tickets yesterday. I ___ visit Paris in May.',"'m going to","'ll","shall",why='خطة مسبقة: going to.')],
speak('You work at a hotel. Three guests have small problems (cold room, heavy bags, need a taxi). Offer help to each one with I\'ll or Shall I…?','إنت شغال في فندق. 3 نزلاء عندهم مشاكل صغيرة (أوضة باردة، شنط تقيلة، محتاج تاكسي). اعرض المساعدة على كل واحد بـ I\'ll أو Shall I…?')))

add(lesson('A2.4.4', 'دعوات وردود مكتوبة', 'Invitations and replies',
"""## هدف الدرس
أكتب دعوة قصيرة وأرد عليها بلطف.

## رسالة دعوة
**Hi everyone,**
**I'm having a small party for my birthday on Thursday 12th at 8 p.m. at my flat (Building 7, Al Nahda Street). There will be food and music! Please let me know if you can come.**
**Hope to see you!**
**Nour**

## أجزاء الدعوة
1. المناسبة: I'm having a party / We're getting married…
2. اليوم والساعة والمكان.
3. تفاصيل: There will be food… / Please bring…
4. الطلب: **Please let me know** = ياريت تعرّفني.

## الرد بالقبول
**Thanks for the invitation! I'd love to come. See you on Thursday.**

## الرد بالاعتذار
**Thank you so much for inviting me. I'm afraid I can't come because I'm travelling that day. I hope you have a great time!**

💡 **I'm afraid…** بداية مهذبة جدًا لأي خبر مش حلو.""",
[('invitation','دعوة'),('party','حفلة'),('wedding','حفل زفاف'),('let me know','أخبرني'),('bring','يُحضر'),("I'm afraid",'يؤسفني'),('celebrate','يحتفل'),('address','عنوان'),('hope','يأمل'),('reply','يرد')],
[('Nour','Did you get my invitation?'),('Salma','Yes, thanks! I\'d love to come.'),('Nour','Great! Can you bring some juice?'),('Salma','Of course. What\'s the address again?'),('Nour','Building 7, Al Nahda Street. Flat 12.'),('Salma','Perfect. See you on Thursday!')],
["I'm having a small party on Thursday.",'Please let me know if you can come.','Thanks for the invitation!',"I'd love to come.","I'm afraid I can't come.",'I hope you have a great time!'],
[mc('Which sentence asks for a reply?','Please let me know if you can come.','There will be music.','The party is at 8.',why='let me know = عرّفني.'),
 gap("I'm ___ I can't come. I'm working.",['afraid'],why="I'm afraid = يؤسفني."),
 mc('A polite way to accept:',"Thanks for the invitation! I'd love to come.",'OK coming.','Yes party good.',why='اشكر ثم اقبل.'),
 gap('Thank you for ___ me.',['inviting'],why='thank you for + ing.'),
 mc('"Please bring a dessert" means:','من فضلك هات حلو معاك','الحلو مجاني','ممنوع الحلويات',why='bring = يُحضر.')],
write('Write a short invitation (4–5 sentences) to a party or dinner. Then write two replies: one accepting and one saying no politely.','اكتب دعوة قصيرة (4–5 جمل) لحفلة أو عشاء، ثم اكتب ردّين: واحد بالقبول وواحد باعتذار مهذب.')))

add(lesson('A2.4.5', 'مراجعة الوحدة 4 + تحدّث: خطة عطلة', 'Review: planning a holiday',
"""## مراجعة سريعة للوحدة
- خطط: I'm going to… / I'm meeting… at 7.
- دعوات: Would you like to…? I'd love to! I'm afraid I can't.
- عرض وقرار: I'll… / Shall I…?

## مهمة اليوم: خطط لعطلة مع صديق
عندكم 4 أيام إجازة. اتفقوا على:
1. **فين هتروحوا؟** We're going to go to…
2. **إمتى ومنين؟** Shall we leave on Thursday?
3. **هتقعدوا فين؟** Let's book a hotel near…
4. **مين هيعمل إيه؟** I'll book the tickets. / You can find a hotel.
5. **هتعملوا إيه هناك؟** 3 أنشطة على الأقل.

💡 لو صديقك اقترح حاجة مش عاجباك: **That's a good idea, but…** / **How about … instead?**""",
[('holiday','إجازة'),('idea','فكرة'),('instead','بدلًا من ذلك'),('ticket','تذكرة'),('book','يحجز'),('leave','يغادر'),('return','يعود'),('activity','نشاط'),('desert','صحراء'),('budget','ميزانية')],
[('You','We have four days off. Where shall we go?'),('Friend','How about Salalah? It\'s cooler in summer.'),('You','That\'s a good idea. Let\'s leave on Thursday morning.'),('Friend','OK. I\'ll book the flights tonight.'),('You','Great, and I\'ll find a hotel near the beach.'),('Friend','What are we going to do there?'),('You','We\'re going to visit the waterfalls and try the local food.')],
['Where shall we go?','How about Salalah?',"That's a good idea.","Let's leave on Thursday morning.","I'll book the flights tonight.","We're going to visit the waterfalls."],
[mc('A: I\'m thirsty. B: ___','I\'ll get you some water.',"I'm going to get you water next year.",'I get you water yesterday.',why='عرض لحظي: will.'),
 gap('___ we take a taxi or the bus?',['Shall'],why='Shall we…? = اقتراح.'),
 mc("That's a good idea, ___ it's too expensive.",'but','and','so',why='but = لكن.'),
 gap("We're going ___ stay for four days.",['to'],why='going to + فعل.'),
 mc('How about ___ to the desert?','going','go','to go',why='How about + ing.')],
speak('Plan a 4-day holiday with a friend: where, when, where to stay, who does what, and three activities. Use going to, I\'ll and Shall we…?','خطط لعطلة 4 أيام مع صديق: فين، وإمتى، وهتقعدوا فين، ومين يعمل إيه، و3 أنشطة. استخدم going to وI\'ll وShall we…?')))

add(lesson('A2.5.1', 'عمرك جربت…؟ المضارع التام للتجارب', 'Have you ever…?',
"""## هدف الدرس
أتكلم عن تجاربي في حياتي بشكل عام.

## Present perfect للتجارب
have / has + التصريف التالت (past participle)
- **I've visited Jordan.** = زرت الأردن (في حياتي، من غير ما نحدد إمتى)
- **She's never eaten sushi.** = عمرها ما أكلت سوشي.
- **Have you ever been to London?** → Yes, I have. / No, I haven't.

## التصريف التالت لأفعال شائعة
be → **been**، go → **been/gone**، eat → **eaten**، see → **seen**، do → **done**، try → **tried**، visit → **visited**، fly → **flown**، meet → **met**

## الفرق مع الماضي البسيط
- **I've been to Egypt.** (تجربة، من غير وقت)
- **I went to Egypt in 2022.** (وقت محدد = ماضي بسيط)

💡 بعد ما تقول التجربة، كمّل بالماضي البسيط: **I've been to Paris. I went there in 2019 and it was amazing.**""",
[('ever','قَط / من قبل'),('never','أبدًا'),('been to','زار / ذهب إلى'),('tried','جرّب'),('experience','تجربة'),('abroad','في الخارج'),('once','مرة'),('twice','مرتين'),('famous','مشهور'),('fly','يطير / يسافر بالطائرة')],
[('Kareem','Have you ever been abroad?'),('Huda','Yes, I have. I\'ve been to Turkey and Malaysia.'),('Kareem','Have you ever tried Malaysian food?'),('Huda','Yes, I tried it in Kuala Lumpur. It was very spicy!'),('Kareem','I\'ve never flown on a plane.'),('Huda','Really? You should try it one day!')],
['Have you ever been abroad?',"Yes, I have. I've been to Turkey.","I've never flown on a plane.",'Have you ever tried Malaysian food?','I tried it in Kuala Lumpur.',"She's never eaten sushi."],
[gap('Have you ___ been to Jordan?',['ever'],why='Have you ever…? = عمرك…؟'),
 mc("I've never ___ a famous person.",'met','meet','meeted',why='meet → met → met.'),
 mc('Have you ever eaten camel meat? – Yes, I ___.','have','did','was',why='الرد: Yes, I have.'),
 mc('Choose the correct sentence.','I went to Cairo last year.',"I've been to Cairo last year.","I've went to Cairo.",why='last year = وقت محدد → ماضي بسيط.'),
 gap('She has ___ (visit) Morocco twice.',['visited'],why='visit → visited.')],
speak('Talk about 3 things you have done in your life and 2 things you have never done. For one experience, add when it happened (past simple).','اتكلم عن 3 حاجات عملتها في حياتك وحاجتين عمرك ما عملتهم. ولتجربة واحدة قول إمتى حصلت (ماضي بسيط).')))

add(lesson('A2.5.2', 'القواعد: must و have to', 'Rules',
"""## هدف الدرس
أشرح قواعد مكان: إيه المسموح وإيه الممنوع.

## اللازم
- **You must wear a seatbelt.** = لازم (قاعدة قوية أو قانون)
- **You have to show your passport.** = لازم (مطلوب منك)
- **He has to work on Saturday.** (مع he/she: has to)

## الممنوع
- **You mustn't smoke here.** = ممنوع.
- **You can't park here.** = مش مسموح.

## مش لازم
- **You don't have to pay. It's free.** = مش لازم (اختياري).

## مسموح
- **You can use the pool until 10 p.m.**

💡 انتبه: **mustn't** = ممنوع، لكن **don't have to** = مش ضروري. الفرق كبير!""",
[('must','يجب'),("mustn't",'ممنوع'),('have to','يتعين عليه'),("don't have to",'ليس مضطرًا'),('allowed','مسموح'),('rule','قاعدة'),('uniform','زي موحد'),('seatbelt','حزام الأمان'),('check-out','مغادرة الفندق'),('quiet','هادئ')],
[('New guest','What are the rules for the pool?'),('Lifeguard','You must take a shower before you swim.'),('New guest','Can children swim alone?'),('Lifeguard','No, they can\'t. An adult has to be with them.'),('New guest','Do I have to bring a towel?'),('Lifeguard','No, you don\'t have to. We give you one. But you mustn\'t bring glass bottles.')],
['You must take a shower before you swim.','An adult has to be with them.',"You don't have to bring a towel.","You mustn't bring glass bottles.",'You can use the pool until ten.','Check-out is at twelve.'],
[mc('It\'s free, so you ___ pay.',"don't have to","mustn't","must",why="don't have to = مش لازم."),
 mc('NO SMOKING: You ___ smoke here.',"mustn't","don't have to","have to",why="mustn't = ممنوع."),
 gap('She ___ to wear a uniform at work.',['has'],why='مع she: has to.'),
 gap('You ___ wear a seatbelt in the car. It\'s the law.',['must','have to'],why='قانون = must / have to.'),
 mc('Guests ___ use the gym from 6 a.m. to 11 p.m.','can',"mustn't",'has to',why='can = مسموح.')],
speak('Explain the rules of your workplace, school or a hotel to a new person: 2 things they must do, 2 things they mustn\'t do, and 1 thing they don\'t have to do.','اشرح قواعد شغلك أو مدرستك أو فندق لشخص جديد: حاجتين لازم يعملهم، وحاجتين ممنوع، وحاجة مش لازم.')))

add(lesson('A2.5.3', 'النصيحة والاتجاهات للسائح', 'Advice and directions',
"""## هدف الدرس
أنصح سائحًا وأدله على مكان بالتفصيل.

## النصيحة: should
- **You should visit the old souq.** = المفروض / أنصحك.
- **You shouldn't go at noon. It's too hot.**
- **What should I see?** = أشوف إيه؟

## اقتراحات تانية
- **Why don't you try the local coffee?**
- **The best time to go is in the evening.**

## اتجاهات أطول
- **Go along this street until you see a big roundabout.**
- **At the roundabout, take the second exit.**
- **Go past the hospital.** = اعدي من جنب المستشفى.
- **It's about ten minutes on foot / by car.**

💡 ابدأ بالأهم: **The easiest way is to take a taxi. It's only ten minutes.**""",
[('should','ينبغي'),("shouldn't",'لا ينبغي'),('advice','نصيحة'),('souq','سوق'),('roundabout','دوّار'),('exit','مخرج'),('go past','يمر بجانب'),('along','على طول'),('on foot','سيرًا على الأقدام'),('local','محلي')],
[('Tourist','I\'m here for two days. What should I see?'),('Receptionist','You should visit the old souq. It\'s beautiful in the evening.'),('Tourist','How do I get there?'),('Receptionist','Go along this street until the big roundabout. Take the second exit and go past the museum. It\'s on your right.'),('Tourist','Is it far?'),('Receptionist','It\'s about fifteen minutes on foot. You shouldn\'t walk at noon, it\'s too hot. Why don\'t you take a taxi?')],
['What should I see?','You should visit the old souq.',"You shouldn't walk at noon.",'Go along this street until the roundabout.','Take the second exit.',"Why don't you take a taxi?"],
[gap('You ___ try the local food. It\'s delicious.',['should'],why='should = أنصحك.'),
 mc("It's very hot. You ___ go out at noon.","shouldn't","should","don't have",why="shouldn't = مش المفروض."),
 mc('"Go past the bank" means:','اعدي من جنب البنك','ادخل البنك','لف عند البنك',why='go past = تعدي من جنب.'),
 gap('At the roundabout, take the first ___.',['exit'],why='exit = مخرج.'),
 mc('___ don\'t you visit the museum?','Why','What','How',why="Why don't you…? = اقتراح.")],
speak('A tourist is in your city for one day. Give 3 pieces of advice (should / shouldn\'t) and directions from the hotel to one place.','سائح في مدينتك ليوم واحد. اديله 3 نصايح (should / shouldn\'t) واتجاهات من الفندق لمكان واحد.')))

add(lesson('A2.5.4', 'إعلانات المطار والفندق', 'Announcements',
"""## هدف الدرس
أفهم الإعلانات في المطار والفندق وأعرف المطلوب.

## إعلانات المطار
- **Flight EK 205 to Cairo is now boarding at gate 22.** = الركوب بدأ عند بوابة 22.
- **This is the final call for passengers on flight…** = النداء الأخير.
- **The flight is delayed by 45 minutes.** = متأخرة 45 دقيقة.
- **Please have your boarding pass and passport ready.**

## إعلانات الفندق
- **The pool will be closed tomorrow from 8 to 12 for cleaning.**
- **Breakfast is served in the main restaurant from 6:30.**
- **Please leave your key at reception.**

## نصائح للاستماع
- ركّز على **الأرقام** (رقم الرحلة، البوابة، الوقت).
- ركّز على **الكلمات المهمة**: boarding، delayed، cancelled، closed، gate.
- مش لازم تفهم كل كلمة.

💡 **gate** = بوابة، **delayed** = متأخرة، **cancelled** = ملغية.""",
[('announcement','إعلان'),('flight','رحلة طيران'),('gate','بوابة'),('boarding','الصعود للطائرة'),('boarding pass','بطاقة الصعود'),('delayed','متأخرة'),('cancelled','ملغاة'),('final call','النداء الأخير'),('passenger','راكب'),('served','يُقدَّم')],
[('Announcement','Good afternoon. Flight WY 612 to Muscat is now boarding at gate 14.'),('Passenger','Was that our flight?'),('Friend','No, ours is WY 618 to Salalah.'),('Announcement','Passengers on flight WY 618 to Salalah: your flight is delayed by thirty minutes.'),('Passenger','Thirty minutes. Let\'s get a coffee.'),('Friend','Good idea. But let\'s listen for the gate number.')],
['Flight WY 612 is now boarding at gate 14.','Your flight is delayed by thirty minutes.','This is the final call for passengers.','Please have your boarding pass ready.','The pool will be closed tomorrow.','Breakfast is served from six thirty.'],
[mc('"The flight is delayed" means:','الرحلة متأخرة','الرحلة ملغية','الرحلة وصلت',why='delayed = متأخرة.'),
 mc('In the dialogue, which flight is boarding at gate 14?','WY 612 to Muscat','WY 618 to Salalah','EK 205 to Cairo',why='Flight WY 612 to Muscat is now boarding at gate 14.'),
 gap('Please have your ___ pass ready.',['boarding'],why='boarding pass = بطاقة الصعود.'),
 mc('"Final call" means:','النداء الأخير','أول نداء','مكالمة تليفون',why='final call = آخر فرصة للركوب.'),
 mc('How late is flight WY 618?','30 minutes','45 minutes','3 hours',why='delayed by thirty minutes.')],
speak('You hear an announcement but your friend didn\'t. Tell your friend: which flight, the gate, the time, and what you must do now.','سمعت إعلانًا وصاحبك ما سمعهوش. قوله: أنهي رحلة، والبوابة، والوقت، ولازم تعملوا إيه دلوقتي.')))

add(lesson('A2.5.5', 'مراجعة الوحدة 5 + تحدّث: ساعد سائحًا', 'Review: helping a tourist',
"""## مراجعة سريعة للوحدة
- التجارب: Have you ever…? I've never…
- القواعد: must / mustn't / have to / don't have to
- النصيحة: should / shouldn't / Why don't you…?
- الاتجاهات: go along / take the second exit / go past

## مهمة اليوم: إنت موظف استقبال وسائح محتاجك
السائح عنده 3 أسئلة:
1. **What should I visit today?** → انصحه بمكانين وقول ليه.
2. **How do I get to the mall?** → اتجاهات واضحة.
3. **Are there any rules in the mosque / museum?** → اشرح 2–3 قواعد.
وفي الآخر اسأله: **Have you ever been to…?** واعمل دردشة قصيرة.

💡 خليك مهذب: **Of course. / Happy to help. / Enjoy your day!**""",
[('happy to help','يسعدني المساعدة'),('enjoy','يستمتع'),('cover','يغطي'),('shoulders','الأكتاف'),('shoes','أحذية'),('photo','صورة'),('entrance','مدخل'),('ticket','تذكرة'),('open','مفتوح'),('worth','يستحق')],
[('Tourist','Good morning. What should I visit today?'),('You','You should see the Grand Mosque. It\'s beautiful and it\'s free.'),('Tourist','Are there any rules?'),('You','Yes. You must cover your shoulders and you have to take off your shoes. You don\'t have to pay.'),('Tourist','Great. How do I get there?'),('You','Take a taxi. It\'s about fifteen minutes. Have you ever been to Oman before?'),('Tourist','No, this is my first time!'),('You','Welcome! Enjoy your day.')],
['You should see the Grand Mosque.','You must cover your shoulders.','You have to take off your shoes.',"You don't have to pay.",'Have you ever been to Oman before?','Enjoy your day!'],
[mc('The mosque is free, so you ___ pay.',"don't have to","mustn't","should",why="مش لازم تدفع = don't have to."),
 gap('You ___ visit the old fort. It\'s amazing.',['should'],why='نصيحة: should.'),
 mc('Have you ever ___ to Muscat?','been','go','went',why='Have you ever been to…?'),
 gap('You ___ take photos inside. It\'s not allowed.',["mustn't",'must not',"can't"],why='ممنوع.'),
 mc('Choose the polite ending.','Enjoy your day!','Go now.','Finished.',why='Enjoy your day! نهاية مهذبة.')],
speak('Role-play at hotel reception: help a tourist with advice for today, directions to one place, and 2–3 rules for visiting a mosque or museum. Finish with a short chat using "Have you ever…?"','تمثيل دور في الاستقبال: ساعد سائحًا بنصيحة لليوم، واتجاهات لمكان، و2–3 قواعد لزيارة مسجد أو متحف، واختم بدردشة قصيرة بـ "Have you ever…?"')))
