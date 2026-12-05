# A1 foundation lessons (original content). Format matches courses.json lessons.
from foundation_kit import lesson, mc, gap, speak, write

A1 = []
add = A1.append

add(lesson('A1.1.1', 'أهلًا! التحية والتعريف بالنفس', 'Hello!',
"""## هدف الدرس
أقدر أسلّم على حد وأقول اسمي وأسأله عن اسمه.

## الجمل الأساسية
- **Hello. / Hi.** = أهلًا (Hi أبسط وللأصدقاء).
- **I'm Ahmed.** = أنا أحمد. (I'm = I am)
- **What's your name?** = ما اسمك؟ (What's = What is)
- **Nice to meet you.** = تشرفت بمعرفتك. والرد: **Nice to meet you too.**

## التحية حسب الوقت
- Good morning = صباح الخير (حتى الظهر)
- Good afternoon = بعد الظهر
- Good evening = مساء الخير (للتحية، مش للوداع)
- Goodbye / Bye = مع السلامة

💡 خطأ شائع عند العرب: «I Ahmed» من غير am. في الإنجليزي لازم الفعل: **I am Ahmed / I'm Ahmed**.""",
[('hello','أهلًا'),('name','اسم'),('my','لي / ـي'),('your','لك / ـك'),('nice','لطيف'),('meet','يقابل'),('good morning','صباح الخير'),('good evening','مساء الخير'),('goodbye','مع السلامة'),('too','أيضًا')],
[('Omar','Good morning! I\'m Omar.'),('Lina','Hi, Omar. I\'m Lina.'),('Omar','Nice to meet you, Lina.'),('Lina','Nice to meet you too. Are you a new student?'),('Omar','Yes, I am. See you later!'),('Lina','Bye!')],
['Hello, I\'m Omar.','What\'s your name?','My name is Lina.','Nice to meet you.','Nice to meet you too.','Good morning!'],
[mc('A: Nice to meet you. B: ___','Nice to meet you too.','Good night.','I am fine name.',why='الرد المعتاد: Nice to meet you too.'),
 gap('Hello! I ___ Sara.',['am',"'m"],why='مع I نستخدم am.'),
 gap("What's your ___?",['name'],why='What\'s your name? = ما اسمك؟'),
 mc('It is 8 in the morning. You say:','Good morning.','Good evening.','Good night.',why='الصبح نقول Good morning.'),
 mc('Choose the correct sentence.',"I'm Ahmed.",'I Ahmed.','Me Ahmed.',why='لازم am بعد I.')],
speak('Say hello, say your name, and ask a new friend their name.','سلّم، وقل اسمك، واسأل صديقًا جديدًا عن اسمه.')))

add(lesson('A1.1.2', 'من أين أنت؟ البلد والجنسية', 'Where are you from?',
"""## هدف الدرس
أسأل حد هو منين، وأقول بلدي وجنسيتي.

## السؤال والجواب
- **Where are you from?** = من أين أنت؟
- **I'm from Egypt.** = أنا من مصر.
- **I'm Egyptian.** = أنا مصري.

## البلد والجنسية
| البلد | الجنسية |
| --- | --- |
| Egypt | Egyptian |
| Oman | Omani |
| Saudi Arabia | Saudi |
| the UAE | Emirati |
| India | Indian |
| the UK | British |

## he / she / they
- **He's from Oman.** (He's = He is)
- **She's from India.** (She's = She is)
- **They're from the UK.** (They're = They are)

💡 أسماء البلاد والجنسيات تبدأ دايمًا بحرف كبير: **E**gypt, **O**mani.""",
[('country','بلد'),('from','من'),('Egypt','مصر'),('Egyptian','مصري'),('Oman','عُمان'),('Omani','عُماني'),('Saudi','سعودي'),('Emirati','إماراتي'),('Indian','هندي'),('British','بريطاني')],
[('Receptionist','Welcome! Where are you from?'),('Guest','I\'m from Egypt.'),('Receptionist','Oh, nice! And your friend?'),('Guest','He\'s from Oman. He\'s Omani.'),('Receptionist','Welcome to Dubai, both of you!')],
['Where are you from?','I\'m from Egypt.','I\'m Egyptian.','He\'s from Oman.','She\'s from India.','They\'re from the UK.'],
[mc('Where ___ you from?','are','is','am',why='مع you نستخدم are.'),
 gap('She ___ from India.',['is',"'s"],why='مع he/she/it نستخدم is.'),
 mc('He is from Oman. He is ___.','Omani','Oman','Omanish',why='الجنسية من Oman هي Omani.'),
 mc('Which is correct?',"I'm from egypt.","I'm from Egypt.","I from Egypt.",why='اسم البلد بحرف كبير، ومع I نستخدم am.'),
 gap('They ___ from the UK.',['are',"'re"],why='مع they نستخدم are.')],
speak('Say where you are from and your nationality. Then talk about one friend: where is he or she from?','قل من أين أنت وما جنسيتك، ثم تكلّم عن صديق: من أين هو أو هي؟')))

add(lesson('A1.1.3', 'الأرقام وتهجئة الاسم', 'Numbers and names',
"""## هدف الدرس
أقول الأرقام من 0 لـ 100، وأتهجّى اسمي، وأقول رقم تليفوني.

## الأرقام المهمة
- 1 one، 2 two، 3 three، 4 four، 5 five، 6 six، 7 seven، 8 eight، 9 nine، 10 ten
- 11 eleven، 12 twelve، 13 thirteen، 15 fifteen، 20 twenty، 30 thirty، 50 fifty، 100 one hundred
- 21 = twenty-one، 45 = forty-five

💡 انتبه للفرق: **thirteen (13)** الضغط في الآخر، و**thirty (30)** الضغط في الأول.

## التهجئة
- **How do you spell that?** = إزاي بتتهجّاها؟
- A-H-M-E-D: «ei - eitch - em - ee - dee»
- **Double** للحرف المكرر: Hassan = H-A-double S-A-N

## رقم التليفون
- **What's your phone number?**
- **It's 9 1 2 3 4 5 6 7.** نقول الأرقام واحد واحد. والصفر نقوله **zero** أو **oh**.""",
[('number','رقم'),('phone number','رقم التليفون'),('spell','يتهجّى'),('letter','حرف'),('double','مزدوج / مكرر'),('zero','صفر'),('thirteen','ثلاثة عشر'),('thirty','ثلاثون'),('room','غرفة'),('age','العمر')],
[('Receptionist','Can I have your name, please?'),('Guest','Hassan Ali.'),('Receptionist','How do you spell Hassan?'),('Guest','H-A-double S-A-N.'),('Receptionist','Thank you. And your phone number?'),('Guest','It\'s 9 7 1 5 0 2 3 8.'),('Receptionist','Great. Your room number is 213.')],
['How do you spell that?','H-A-double S-A-N.','What\'s your phone number?','My room number is 213.','I\'m thirty years old.','Thirteen, thirty.'],
[mc('15 = ?','fifteen','fifty','five',why='15 = fifteen، و50 = fifty.'),
 mc('Which number is "thirty"?','30','13','33',why='thirty = 30.'),
 gap('How do you ___ your name?',['spell'],why='spell = يتهجّى.'),
 mc('Hassan has two S letters. We say:','H-A-double S-A-N','H-A-two S-A-N','H-A-S-S-S-A-N',why='للحرف المكرر نقول double.'),
 gap("What's your phone ___?",['number'],why='phone number = رقم التليفون.')],
speak('Say your full name and spell it. Then say your phone number slowly (you can invent one).','قل اسمك الكامل وتهجّاه، ثم قل رقم تليفون (ممكن رقم وهمي) ببطء.')))

add(lesson('A1.1.4', 'عائلتي', 'My family',
"""## هدف الدرس
أكتب وأتكلم بجمل قصيرة عن عائلتي.

## أفراد العائلة
- father / mother = الأب / الأم
- brother / sister = الأخ / الأخت
- son / daughter = الابن / البنت
- husband / wife = الزوج / الزوجة
- parents = الوالدين، children = الأولاد

## الملكية
- **my** brother، **his** wife (زوجته)، **her** son (ابنها)
- **Ahmed's** sister = أخت أحمد (نضيف **'s** للاسم)

## have got / have
- **I have two brothers.** = عندي أخين.
- **She has one daughter.** = عندها بنت واحدة. (مع he/she نقول has)

💡 خطأ شائع: «My brother he is a doctor». الصح: **My brother is a doctor.** من غير he.""",
[('father','أب'),('mother','أم'),('brother','أخ'),('sister','أخت'),('son','ابن'),('daughter','ابنة'),('husband','زوج'),('wife','زوجة'),('children','أولاد'),('parents','الوالدان')],
[('Nora','Is this your family?'),('Khalid','Yes. This is my father, and this is my mother.'),('Nora','Who\'s this?'),('Khalid','That\'s my sister, Mona. She has two sons.'),('Nora','And you? Have you got children?'),('Khalid','Yes, I have one daughter. Her name is Salma.')],
['This is my father.','I have two brothers.','She has one daughter.','My brother is a doctor.','Her name is Salma.',"Ahmed's sister is a teacher."],
[gap('She ___ two sons.',['has'],why='مع she نستخدم has.'),
 mc('My mother\'s son is my ___.','brother','sister','father',why='ابن أمي = أخي.'),
 mc('Choose the correct sentence.','My brother is a doctor.','My brother he is a doctor.','My brother doctor.',why='من غير he بعد الاسم، ومع is.'),
 gap('This is Ali. ___ wife is a nurse.',['His','his'],why='his = ـه (له).'),
 mc('"Mona\'s son" means:','ابن منى','منى ابن','ابن ومنى',why="'s تعني الملكية.")],
write('Write 4–5 sentences about your family: who they are, their names and their jobs.','اكتب 4–5 جمل عن عائلتك: مين هم، وأسماؤهم، وشغلهم.')))

add(lesson('A1.1.5', 'مراجعة الوحدة 1 + تحدّث: في استقبال الفندق', 'Review: checking in at a hotel',
"""## مراجعة سريعة للوحدة
- التحية: Hello / Good morning / Nice to meet you.
- البلد: Where are you from? → I'm from Oman.
- الأرقام والتهجئة: How do you spell that? / double S.
- العائلة: I have two brothers. / She has a son.

## مهمة اليوم: تسجيل دخول في فندق
موظف الاستقبال بيسألك أسئلة بسيطة، وإنت بترد بجمل كاملة.
- **Do you have a reservation?** = عندك حجز؟
- **Yes, I do. / No, I don't.**
- **For how many nights?** = كام ليلة؟ → **For three nights.**
- **Here's your key.** = اتفضل المفتاح.

💡 جاوب بجملة كاملة على قد ما تقدر، مش بكلمة واحدة: «I'm from Egypt» أحسن من «Egypt».""",
[('reservation','حجز'),('night','ليلة'),('key','مفتاح'),('passport','جواز سفر'),('floor','طابق'),('welcome','أهلًا بك'),('please','من فضلك'),('thank you','شكرًا'),('sign','يوقّع'),('here','هنا')],
[('Receptionist','Good evening. Welcome to the Palm Hotel.'),('Guest','Good evening. I have a reservation.'),('Receptionist','What\'s your name, please?'),('Guest','Sara Hassan. S-A-R-A.'),('Receptionist','Thank you. Where are you from?'),('Guest','I\'m from Egypt.'),('Receptionist','For how many nights?'),('Guest','For three nights.'),('Receptionist','Here\'s your key. Room 405, on the fourth floor.')],
['I have a reservation.','For three nights, please.','Can I see your passport, please?','Here\'s your key.','Room 405, on the fourth floor.','Thank you very much.'],
[mc('A: Where are you from? B: ___',"I'm from Saudi Arabia.","I'm Saudi Arabia from.",'From Saudi I am.',why='الترتيب: I am from + البلد.'),
 gap('For how many ___? – For two nights.',['nights'],why='nights = ليالي.'),
 mc('"Here\'s your key" means:','اتفضل المفتاح','ده مفتاحي','فين المفتاح؟',why='Here is your key.'),
 gap('He ___ one sister.',['has'],why='مع he نستخدم has.'),
 mc('405 = ?','four hundred and five','forty-five','four zero five hundred',why='405 = four hundred and five، ولرقم الغرفة ممكن نقول four-oh-five.')],
speak('Role-play: you arrive at a hotel. Greet the receptionist, give your name and spell it, say where you are from and how many nights you will stay.','تمثيل دور: وصلت فندقًا. سلّم على موظف الاستقبال، وقل اسمك وتهجّاه، ومن أين أنت، وكم ليلة ستقيم.')))

add(lesson('A1.2.1', 'يومي: الروتين اليومي', 'My day',
"""## هدف الدرس
أوصف يومي العادي بالمضارع البسيط.

## المضارع البسيط (Present simple)
نستخدمه للعادات والأشياء اللي بتتكرر:
- **I get up at six.** = بصحى الساعة 6.
- **I have breakfast at seven.**
- **I go to work by bus.**
- **I don't work on Friday.** (النفي: don't + الفعل)

## أفعال اليوم
get up، have breakfast، go to work، start work، have lunch، finish work، go home، watch TV، go to bed

## كلمات الترتيب
- **First**, I get up. **Then** I have breakfast. **After that**, I go to work.

💡 الوقت: **at** 7 o'clock، **in** the morning، **on** Friday.""",
[('get up','يصحى'),('breakfast','فطار'),('lunch','غداء'),('dinner','عشاء'),('go to bed','ينام'),('usually','عادةً'),('every day','كل يوم'),('then','بعد ذلك'),('morning','الصباح'),('evening','المساء')],
[('Ali','What time do you get up?'),('Mai','I get up at six.'),('Ali','Six? That\'s early!'),('Mai','Yes. I have breakfast, then I go to work at seven.'),('Ali','What do you do in the evening?'),('Mai','I cook dinner and watch TV. I go to bed at eleven.')],
['I get up at six.','I have breakfast at seven.','I go to work by bus.',"I don't work on Friday.",'Then I go home.','I go to bed at eleven.'],
[gap('I ___ up at six every day.',['get'],why='get up = يصحى.'),
 mc('I go to work ___ 8 o\'clock.','at','in','on',why='مع الساعة نستخدم at.'),
 mc('Choose the negative.',"I don't work on Friday.","I no work on Friday.","I not work on Friday.",why="النفي في المضارع: don't + الفعل."),
 gap('I have lunch ___ the afternoon.',['in'],why='in the morning / in the afternoon.'),
 mc('First I get up. ___ I have breakfast.','Then','But','Because',why='Then = بعد كده.')],
speak('Describe your normal day from morning to night. Use first, then and after that.','صف يومك العادي من الصبح لليل، واستخدم first وthen وafter that.')))

add(lesson('A1.2.2', 'هو بيشتغل في فندق', 'He works at a hotel',
"""## هدف الدرس
أتكلم عن شغل شخص تاني: بيشتغل فين وبيعمل إيه.

## المضارع مع he / she
نضيف **s** للفعل:
- I work → **he works**
- I go → **she goes**، I watch → **he watches**
- I have → **she has**

## السؤال والنفي مع he / she
- **Does he work at a hotel?** → Yes, he does. / No, he doesn't.
- **She doesn't work on Saturday.** (بعد doesn't الفعل من غير s)
- **What does she do?** = هي بتشتغل إيه؟

## وظائف
receptionist، waiter، chef، manager، nurse، teacher، driver، engineer

💡 قبل الوظيفة نقول **a / an**: He's **a** chef. She's **an** engineer.""",
[('job','وظيفة'),('receptionist','موظف استقبال'),('waiter','نادل'),('chef','طاهٍ'),('manager','مدير'),('nurse','ممرضة'),('engineer','مهندس'),('driver','سائق'),('work','يعمل'),('guest','نزيل / ضيف')],
[('Sara','What does your brother do?'),('Tamer','He\'s a receptionist. He works at a hotel in Muscat.'),('Sara','Does he work at night?'),('Tamer','Yes, sometimes. He starts work at ten in the evening.'),('Sara','Does he like his job?'),('Tamer','Yes, he does. He meets guests from many countries.')],
['He works at a hotel.','What does she do?',"She's a nurse.",'Does he work at night?',"He doesn't work on Friday.",'He meets guests from many countries.'],
[gap('He ___ (work) at a hotel.',['works'],why='مع he نضيف s.'),
 mc('___ she work on Saturday?','Does','Do','Is',why='السؤال مع she: Does.'),
 mc('Choose the correct sentence.',"She doesn't work on Friday.","She doesn't works on Friday.","She don't work on Friday.",why="بعد doesn't الفعل من غير s."),
 gap("She's ___ engineer.",['an'],why='قبل صوت متحرك نستخدم an.'),
 mc('A person who cooks in a restaurant is a ___.','chef','waiter','driver',why='chef = الطاهي.')],
speak('Talk about the job of someone in your family: what does he or she do, where, and when?','تكلّم عن وظيفة شخص من عائلتك: بيشتغل إيه، وفين، وإمتى؟')))

add(lesson('A1.2.3', 'الساعة كام؟ المواعيد', 'What time is it?',
"""## هدف الدرس
أسأل عن الوقت، وأفهم المواعيد والجداول.

## السؤال
- **What time is it?** = الساعة كام؟
- **It's seven o'clock.** = الساعة 7.

## قراءة الوقت
- 7:15 = **quarter past seven** أو seven fifteen
- 7:30 = **half past seven** أو seven thirty
- 7:45 = **quarter to eight** أو seven forty-five
- **a.m.** = صباحًا، **p.m.** = مساءً

## المواعيد
- **What time does the restaurant open?** → It opens at 6 a.m.
- **The bus leaves at 9:20.**
- **from 9 to 5** = من 9 لـ 5

💡 الطريقة الرقمية (seven thirty) أسهل ومفهومة في كل مكان. ابدأ بيها.""",
[('time','وقت'),("o'clock",'تمامًا (الساعة)'),('quarter','ربع'),('half','نصف'),('past','بعد'),('to','إلا'),('open','يفتح'),('close','يغلق'),('leave','يغادر'),('timetable','جدول مواعيد')],
[('Guest','Excuse me, what time is breakfast?'),('Receptionist','Breakfast is from six thirty to ten thirty.'),('Guest','And what time does the pool close?'),('Receptionist','It closes at eight p.m.'),('Guest','Thank you. What time is it now?'),('Receptionist','It\'s quarter past seven.')],
["What time is it?","It's seven o'clock.","It's half past seven.","Breakfast is from six thirty to ten thirty.","The pool closes at eight p.m.","The bus leaves at nine twenty."],
[mc('7:30 = ?','half past seven','half to seven','seven half',why='7:30 = half past seven.'),
 mc('8:45 = ?','quarter to nine','quarter past eight','quarter to eight',why='8:45 = ربع إلا تسعة = quarter to nine.'),
 gap('What time ___ the shop open?',['does'],why='The shop = it، فنستخدم does.'),
 gap('The restaurant closes ___ 11 p.m.',['at'],why='مع الساعة at.'),
 mc('"p.m." means:','بعد الظهر / مساءً','صباحًا','منتصف الليل',why='p.m. من 12 الظهر لـ 12 بالليل.')],
speak('Say what time you start and finish work or study, and what time two places near you open and close.','قل الساعة كام بتبدأ وبتخلص شغلك أو دراستك، وإمتى مكانين جنبك بيفتحوا ويقفلوا.')))

add(lesson('A1.2.4', 'رسالة عن أسبوعي', 'A message about my week',
"""## هدف الدرس
أكتب رسالة قصيرة من 4–5 جمل عن أسبوعي.

## أيام الأسبوع
Sunday، Monday، Tuesday، Wednesday، Thursday، Friday، Saturday (بحرف كبير دايمًا)
- **on** Monday، **at the weekend**

## ظروف التكرار
always (دايمًا) > usually > often > sometimes > never (أبدًا)
- **I usually go to the gym on Monday.** (الظرف قبل الفعل)
- **I'm always tired on Thursday.** (بعد am/is/are)

## شكل الرسالة
- البداية: **Hi Mona,**
- الكلام: 3–4 جمل عن أسبوعك.
- السؤال: **What about you?**
- النهاية: **See you soon, / Love,** + اسمك

💡 استخدم **and** و**but** عشان توصل الجمل: I work on Sunday, **but** I'm free on Friday.""",
[('week','أسبوع'),('weekend','نهاية الأسبوع'),('always','دائمًا'),('often','غالبًا'),('sometimes','أحيانًا'),('never','أبدًا'),('busy','مشغول'),('free','فاضي'),('gym','نادي رياضي'),('visit','يزور')],
[('Mona','Hi! How\'s your week?'),('Rana','Busy! I work from Sunday to Thursday.'),('Mona','Do you go to the gym?'),('Rana','Sometimes, on Monday and Wednesday.'),('Mona','And at the weekend?'),('Rana','I always visit my parents on Friday.')],
["I'm busy this week.",'I usually go to the gym on Monday.','I always visit my parents on Friday.',"I never work on Saturday.",'What about you?','See you soon!'],
[mc('Choose the correct order.','I usually go to the gym.','I go usually to the gym.','Usually I go usually.',why='ظرف التكرار قبل الفعل.'),
 gap('I visit my parents ___ Friday.',['on'],why='مع أيام الأسبوع نستخدم on.'),
 mc('"never" means:','أبدًا','دائمًا','أحيانًا',why='never = أبدًا.'),
 gap("I'm ___ tired on Thursday.",['always','often','usually','sometimes','never'],why='ظرف التكرار بعد am/is/are.'),
 mc('Which day comes after Wednesday?','Thursday','Tuesday','Friday',why='Wednesday ثم Thursday.')],
write('Write a message (4–5 sentences) to a friend about your week. Use always, usually or sometimes, and end with "What about you?"','اكتب رسالة (4–5 جمل) لصديق عن أسبوعك، واستخدم always أو usually أو sometimes، واختم بـ "What about you?"')))

add(lesson('A1.2.5', 'مراجعة الوحدة 2 + تحدّث: يوم عملي', 'Review: my working day',
"""## مراجعة سريعة للوحدة
- الروتين: I get up at six. Then I go to work.
- he/she: He work**s**. Does she work? She doesn't work.
- الوقت: It's half past seven. The shop opens at nine.
- التكرار: I usually… / I never…

## مهمة اليوم: احكِ لزميل جديد عن يوم شغلك
زميل جديد بيسألك عن يومك. جاوب بـ 5 جمل على الأقل:
1. بتصحى وبتبدأ الشغل إمتى.
2. بتعمل إيه في الشغل.
3. بتاخد بريك إمتى.
4. بتخلص وبتروح إمتى.
5. بتعمل إيه بالليل.

💡 لو الزميل سأل «Do you…?» جاوب بـ **Yes, I do. / No, I don't.** وبعدها زوّد جملة.""",
[('colleague','زميل'),('start','يبدأ'),('finish','ينهي'),('break','استراحة'),('meeting','اجتماع'),('shift','وردية'),('customer','عميل'),('office','مكتب'),('tired','متعب'),('home','البيت')],
[('New colleague','What time do you start work?'),('You','I start at eight. I usually get here at seven forty-five.'),('New colleague','Do you have a break?'),('You','Yes, I do. I have lunch at one.'),('New colleague','What time do you finish?'),('You','I finish at four, and then I go home by metro.')],
['I start work at eight.','I usually have lunch at one.','Do you have a break?',"Yes, I do.",'I finish at four.','Then I go home by metro.'],
[gap('She ___ (finish) work at five.',['finishes'],why='finish + es مع she.'),
 mc('Do you work on Friday? – No, I ___.',"don't","doesn't","not",why="مع I: No, I don't."),
 mc('9:15 = ?','quarter past nine','quarter to nine','nine and quarter',why='9:15 = quarter past nine.'),
 gap('He ___ have a car. He goes by bus.',["doesn't",'does not'],why="النفي مع he: doesn't."),
 mc('Choose the correct sentence.','I always have breakfast at home.','I have always breakfast at home.','Always I have breakfast always.',why='always قبل الفعل.')],
speak('Tell a new colleague about your working day in 5–6 sentences: start time, tasks, break, finish time and evening.','احكِ لزميل جديد عن يوم شغلك في 5–6 جمل: البداية، والمهام، والاستراحة، والنهاية، والمساء.')))

add(lesson('A1.3.1', 'في مدينتي', 'In my town',
"""## هدف الدرس
أوصف الأماكن الموجودة في مدينتي أو حيّي.

## there is / there are
- **There's a big mall in my town.** (مفرد: there is)
- **There are two hospitals.** (جمع: there are)
- **There isn't a cinema.** / **There aren't any parks.**
- السؤال: **Is there a bank near here?** → Yes, there is. / No, there isn't.

## أماكن
mall، bank، hospital، pharmacy، mosque، park، restaurant، supermarket، bus station، beach

## الصفات
big / small، new / old، busy / quiet، beautiful
- الصفة قبل الاسم: **a big mall** (مش a mall big)

💡 خطأ شائع: «In my town have a mall». الصح: **There is a mall in my town.**""",
[('town','مدينة صغيرة'),('city','مدينة'),('mall','مول'),('bank','بنك'),('hospital','مستشفى'),('pharmacy','صيدلية'),('mosque','مسجد'),('park','حديقة'),('beach','شاطئ'),('quiet','هادئ')],
[('Guest','Is there a pharmacy near the hotel?'),('Receptionist','Yes, there is. It\'s next to the bank.'),('Guest','Great. Are there any good restaurants?'),('Receptionist','Yes, there are three restaurants on this street.'),('Guest','And is there a beach?'),('Receptionist','No, there isn\'t, but there\'s a big park.')],
["There's a big mall in my town.",'There are two hospitals.',"There isn't a cinema.",'Is there a pharmacy near here?',"Yes, there is.",'My town is small and quiet.'],
[mc('___ two parks in my town.','There are',"There's",'It has',why='مع الجمع: There are.'),
 gap('Is there a bank near here? – Yes, there ___.',['is'],why='الرد القصير: Yes, there is.'),
 mc('Choose the correct sentence.',"There's a new mall.","There's a mall new.","Have a new mall.",why='الصفة قبل الاسم، ونبدأ بـ There is.'),
 gap("There ___ any cinemas in my village.",["aren't",'are not'],why="النفي مع الجمع: there aren't any."),
 mc('You buy medicine at the ___.','pharmacy','bank','mosque',why='pharmacy = الصيدلية.')],
speak('Describe your town or area: say 4–5 places that are there, one that is not there, and use two adjectives.','صف مدينتك أو منطقتك: قل 4–5 أماكن موجودة، ومكانًا غير موجود، واستخدم صفتين.')))

add(lesson('A1.3.2', 'فين البنك؟ الاتجاهات', 'Where is the bank?',
"""## هدف الدرس
أسأل عن مكان وأفهم الاتجاهات البسيطة.

## السؤال بأدب
- **Excuse me, where's the bank?**
- **Excuse me, how do I get to the station?**

## الاتجاهات (أفعال أمر)
- **Go straight on.** = امشِ على طول.
- **Turn left / turn right.** = لف شمال / يمين.
- **Take the first street on the right.**
- **It's on your left.** = على شمالك.

## حروف الجر للمكان
- **next to** = جنب، **opposite** = قصاد، **between** = بين
- **near** = قريب من، **behind** = ورا، **in front of** = قدام

💡 لو ما فهمتش، قول: **Sorry, can you say that again, please?** = ممكن تعيد تاني؟""",
[('straight on','على طول'),('turn','يلف / ينعطف'),('left','يسار'),('right','يمين'),('next to','بجانب'),('opposite','مقابل'),('between','بين'),('near','قريب من'),('corner','ناصية'),('street','شارع')],
[('Tourist','Excuse me, where\'s the bank?'),('Local','Go straight on and take the second street on the left.'),('Tourist','The second on the left?'),('Local','Yes. The bank is opposite the mosque, next to a pharmacy.'),('Tourist','Is it far?'),('Local','No, it\'s about five minutes on foot.'),('Tourist','Thank you!')],
["Excuse me, where's the bank?",'Go straight on.','Turn left at the corner.','It\'s opposite the mosque.','It\'s next to the pharmacy.','Sorry, can you say that again, please?'],
[mc('"Turn right" means:','لف يمين','لف شمال','امشِ على طول',why='right = يمين.'),
 gap('The bank is ___ to the pharmacy.',['next'],why='next to = جنب.'),
 mc('The café is ___ the bank and the mall.','between','opposite','behind',why='between = بين حاجتين.'),
 gap('___ me, where is the station?',['Excuse'],why='Excuse me = لو سمحت.'),
 mc('Choose the polite question.','Excuse me, how do I get to the hospital?','Where hospital?','Hospital, go!',why='Excuse me + سؤال كامل.')],
speak('A tourist asks you how to get from your house to the nearest mosque, mall or pharmacy. Give clear directions in 4–5 sentences.','سائح سألك إزاي يروح من بيتك لأقرب مسجد أو مول أو صيدلية. اديله اتجاهات واضحة في 4–5 جمل.')))

add(lesson('A1.3.3', 'بكام؟ الشراء والسعر', 'How much is it?',
"""## هدف الدرس
أشتري حاجة وأسأل عن سعرها وأدفع.

## السعر
- **How much is this T-shirt?** → **It's 50 dirhams.**
- **How much are these shoes?** → **They're 200 riyals.** (الجمع: are / they're)

## this / that / these / those
- this (قريب، مفرد)، that (بعيد، مفرد)
- these (قريب، جمع)، those (بعيد، جمع)

## في المحل
- **Can I help you?** = أقدر أساعدك؟
- **I'm just looking, thanks.** = بتفرج بس.
- **Can I try it on?** = أقدر أقيسه؟
- **I'll take it.** = هاخده.
- **Can I pay by card?** = أدفع بالكارت؟

💡 العملة بتيجي بعد الرقم: **fifty dirhams** وليس «dirhams fifty».""",
[('price','سعر'),('cheap','رخيص'),('expensive','غالٍ'),('pay','يدفع'),('card','بطاقة'),('cash','نقدًا'),('size','مقاس'),('try on','يقيس'),('shop','محل'),('receipt','إيصال')],
[('Assistant','Hello, can I help you?'),('Customer','Yes, how much is this bag?'),('Assistant','It\'s 120 dirhams.'),('Customer','And how much are those sunglasses?'),('Assistant','They\'re 80 dirhams.'),('Customer','OK, I\'ll take the bag. Can I pay by card?'),('Assistant','Of course. Here\'s your receipt.')],
['How much is this bag?',"It's 120 dirhams.",'How much are those sunglasses?',"I'm just looking, thanks.","I'll take it.",'Can I pay by card?'],
[mc('How much ___ these shoes?','are','is','am',why='shoes جمع، فنستخدم are.'),
 mc('Near you, more than one: ___ bags.','these','this','that',why='these = دول (قريب وجمع).'),
 gap('Can I ___ by card?',['pay'],why='pay = يدفع.'),
 mc('"expensive" is the opposite of:','cheap','big','new',why='expensive = غالي، وعكسه cheap.'),
 gap("I'm just ___, thanks.",['looking'],why="I'm just looking = بتفرج بس.")],
speak('Role-play in a shop: ask the price of two things (one singular, one plural), say which you will take and ask how to pay.','تمثيل دور في محل: اسأل عن سعر حاجتين (مفرد وجمع)، وقل هتاخد أنهي واحدة، واسأل عن طريقة الدفع.')))

add(lesson('A1.3.4', 'اللافتات والقوائم', 'Signs and menus',
"""## هدف الدرس
أفهم اللافتات البسيطة وقائمة الطعام.

## لافتات منتشرة
- **OPEN / CLOSED** = مفتوح / مغلق
- **PUSH / PULL** = ادفع / اسحب
- **EXIT** = خروج، **ENTRANCE** = دخول
- **NO SMOKING** = ممنوع التدخين
- **TOILETS / WC** = حمامات
- **STAFF ONLY** = للموظفين فقط
- **OUT OF ORDER** = عطلان

## قائمة الطعام (Menu)
- **Starters** = مقبلات، **Main courses** = أطباق رئيسية، **Desserts** = حلويات، **Drinks** = مشروبات
- grilled = مشوي، fried = مقلي، fresh = طازة، spicy = حار

## الطلب
- **I'd like the grilled chicken, please.** (I'd like = I would like، أكثر أدبًا من I want)
- **Can I have a fresh orange juice?**""",
[('sign','لافتة'),('menu','قائمة طعام'),('exit','خروج'),('entrance','دخول'),('push','ادفع'),('pull','اسحب'),('grilled','مشوي'),('fried','مقلي'),('spicy','حار'),("I'd like",'أريد (بأدب)')],
[('Waiter','Good evening. Are you ready to order?'),('Guest','Yes. I\'d like the grilled fish, please.'),('Waiter','Would you like a starter?'),('Guest','Yes, the lentil soup. Is it spicy?'),('Waiter','No, it isn\'t. And to drink?'),('Guest','Can I have a fresh lemon juice, please?')],
["I'd like the grilled fish, please.",'Is it spicy?','Can I have a fresh lemon juice?','The toilets are next to the exit.','This lift is out of order.','No smoking, please.'],
[mc('A sign says PULL. You:','اسحب الباب','ادفع الباب','اقفل الباب',why='PULL = اسحب.'),
 mc('"OUT OF ORDER" means:','عطلان','مغلق للصلاة','للموظفين فقط',why='out of order = لا يعمل.'),
 gap("I'd ___ the chicken, please.",['like'],why="I'd like = أريد بأدب."),
 mc('Desserts are:','حلويات','مشروبات','مقبلات',why='desserts = الحلويات.'),
 mc('Which is the most polite?',"I'd like a coffee, please.",'Give me coffee.','Coffee now.',why="I'd like … please هي الأكثر أدبًا.")],
speak('Order a full meal in a restaurant: a starter, a main course and a drink. Ask one question about the food.','اطلب وجبة كاملة في مطعم: مقبلات وطبق رئيسي ومشروب، واسأل سؤالًا واحدًا عن الأكل.')))

add(lesson('A1.3.5', 'مراجعة الوحدة 3 + تحدّث: في المطعم والشارع', 'Review: food and places',
"""## مراجعة سريعة للوحدة
- there is / there are: There's a park. There are two banks.
- الاتجاهات: Go straight on. Turn left. It's opposite the mall.
- السعر: How much is it? How much are they?
- الطلب: I'd like… / Can I have…?

## مهمة اليوم: سائح في مدينتك
إنت سائح جعان. لازم تعمل حاجتين:
1. تسأل حد في الشارع: فين أقرب مطعم كويس؟ وتفهم الاتجاهات.
2. تدخل المطعم وتطلب وجبة، وتسأل عن السعر، وتدفع.

💡 جمل تنقذك: **Sorry, I don't understand.** / **Can you speak slowly, please?** / **Can you show me on the map?**""",
[('hungry','جعان'),('nearest','الأقرب'),('map','خريطة'),('bill','الحساب'),('understand','يفهم'),('slowly','ببطء'),('table','طاولة'),('order','يطلب'),('water','ماء'),('delicious','لذيذ')],
[('Tourist','Excuse me, is there a good restaurant near here?'),('Local','Yes, there\'s one opposite the park. Go straight on and turn right.'),('Tourist','Thank you!'),('Waiter','Hello! A table for one?'),('Tourist','Yes, please. I\'d like the chicken and rice and a water.'),('Waiter','Anything else?'),('Tourist','No, thanks. How much is the bill?'),('Waiter','It\'s 45 dirhams.')],
['Is there a good restaurant near here?','Can you show me on the map?',"I'd like the chicken and rice, please.",'How much is the bill?',"Sorry, I don't understand.",'Can you speak slowly, please?'],
[mc('___ a good café near the hotel?','Is there','Are there','There is',why='السؤال المفرد: Is there…?'),
 gap('The restaurant is ___ the park.',['opposite','near','next to','behind'],why='opposite = قصاد.'),
 mc('How much ___ the bill?','is','are','do',why='the bill مفرد، فنستخدم is.'),
 gap('Can you speak ___, please?',['slowly'],why='slowly = ببطء.'),
 mc('You finish your meal and want to pay. You say:','Can I have the bill, please?','Can I have the menu?','I\'d like a table.',why='the bill = الحساب.')],
speak('Role-play: ask a local for the nearest restaurant, understand the directions, then order a meal and ask for the bill.','تمثيل دور: اسأل حد عن أقرب مطعم، وافهم الاتجاهات، ثم اطلب وجبة واطلب الحساب.')))
