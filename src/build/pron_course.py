# Pronunciation course (library course c-pron): 6 lessons, Arabic + Bengali explanations, minimal pairs.
import advanced_kit
from advanced_kit import L2, mc, gap

PRON = []; BN = {}


def add(code, *a):
    les = L2(code, *a); BN[code] = advanced_kit.BN.pop(code); PRON.append(les)


add('A2.P1', 'النطق 1: صوت p وصوت b', 'উচ্চারণ ১: p আর b', 'Pronunciation 1: p and b',
"""## هدف الدرس
أفرّق بين **p** و **b** عشان ما تتلخبطش **pen** مع **Ben** ولا **park** مع **bark**.

## الفرق في الفم
- **b**: الشفايف تقفل وتفتح، والصوت **بيهتز** في الزور. حط إيدك على رقبتك وهتحس بالاهتزاز. زي «ب» العربي.
- **p**: نفس حركة الشفايف بس **من غير اهتزاز**، ومعاها **نفخة هوا** صغيرة.
- جرّب: امسك ورقة قدام بُقك وقول **pen**: الورقة تتحرك. قول **Ben**: ما تتحركش.

## ليه بنغلط؟
العربي ما فيهوش صوت p، فبنقول «بيبسي» بدل **Pepsi** و«باركنج» بدل **parking**.

## أزواج للتدريب
- **pen / Ben**
- **pack / back**
- **pull / bull**
- **cap / cab**
- **pie / buy**

💡 في الفندق: **Please park your car here.** مش «Blease bark» 😄""",
"""## পাঠের লক্ষ্য
**p** আর **b**-এর পার্থক্য পরিষ্কারভাবে বলতে পারব: **pen** আর **Ben**, **park** আর **bark**।

## মুখে পার্থক্য
- **b**: ঠোঁট বন্ধ করে খুলুন, গলায় **কম্পন** হয়। বাংলার «ব»-এর মতো।
- **p**: একই ঠোঁটের নড়াচড়া, কিন্তু **কম্পন নেই**, সাথে একটু **বাতাস** বের হয়।
- পরীক্ষা: মুখের সামনে একটা কাগজ ধরে **pen** বলুন, কাগজ নড়বে। **Ben** বললে নড়বে না।

## আপনার জন্য সুবিধা
বাংলায় «প» আর «ব» দুটোই আছে, তাই এটা আপনার জন্য সহজ। শুধু মনে রাখবেন: শব্দের শুরুতে ইংরেজি **p** একটু বাতাস নিয়ে আসে, কিন্তু সেটা «ফ» (f) নয়।

## অনুশীলনের জোড়া
- **pen / Ben**
- **pack / back**
- **pull / bull**
- **cap / cab**
- **pie / buy**

💡 হোটেলে: **Please park your car here.**""",
[('pen', 'قلم', 'কলম'), ('pack', 'يحزم (الشنطة)', 'গোছানো (ব্যাগ)'), ('back', 'ظهر / رجوع', 'পিঠ / ফিরে'), ('pull', 'يشد', 'টানা'),
 ('bull', 'ثور', 'ষাঁড়'), ('cap', 'كاب / غطاء', 'টুপি / ঢাকনা'), ('cab', 'تاكسي', 'ট্যাক্সি'), ('pie', 'فطيرة', 'পাই (খাবার)'),
 ('buy', 'يشتري', 'কেনা'), ('park', 'يركن العربية', 'গাড়ি রাখা')],
[('Omar', 'Good evening. Can I park my car here?'), ('Lina', 'Yes, please park in bay B.'),
 ('Omar', 'Thank you. Can you help me with my bags?'), ('Lina', 'Of course. The porter will bring them up.')],
['Please park your car here.', 'I need a pen, please.', 'Pull the door, please.', 'Pack your bag before breakfast.', 'Can I pay by card?'],
[mc('Which word starts with a puff of air (no voice)?', 'pen', 'Ben', 'bed', why=('p من غير اهتزاز ومعاها نفخة هوا.', 'p-তে কম্পন নেই, একটু বাতাস বের হয়।')),
 mc('"Please ___ the door." (open it towards you)', 'pull', 'bull', 'ball', why=('pull = يشد. bull = ثور.', 'pull = টানা। bull = ষাঁড়।')),
 mc('A taxi is also called a…', 'cab', 'cap', 'cup', why=('cab = تاكسي، cap = كاب.', 'cab = ট্যাক্সি, cap = টুপি।')),
 gap('Can I ___ by card? (give money)', ['pay'], why=('pay بـ p: ادفع.', 'pay = টাকা দেওয়া, শুরু p দিয়ে।')),
 mc('Which brand name starts with p?', 'Pepsi', 'Burger', 'Boeing', why=('Pepsi بـ p في الأول والوسط.', 'Pepsi-তে দুটো p।')),
 gap('I need to ___ my suitcase before the flight. (put things in)', ['pack'], why=('pack = يحزم. back = ظهر.', 'pack = গোছানো, back = পিঠ।'))],
('speak', 'Say these pairs clearly, then record: pen / Ben, pack / back, pull / bull. Then say: "Please park your car here."',
 'قول الأزواج دي بوضوح وسجّل صوتك: pen / Ben، pack / back، pull / bull. وبعدين قول: "Please park your car here."',
 'এই জোড়াগুলো পরিষ্কারভাবে বলে রেকর্ড করুন: pen / Ben, pack / back, pull / bull। তারপর বলুন: "Please park your car here."'))

add('A2.P2', 'النطق 2: f و v و w', 'উচ্চারণ ২: f, v আর w', 'Pronunciation 2: f, v and w',
"""## هدف الدرس
أنطق **v** صح، وما أخلطهاش مع **f** ولا **w**.

## الفم
- **f**: السنان اللي فوق على الشفة اللي تحت، وهوا بس **من غير اهتزاز**. زي «ف».
- **v**: نفس المكان بالظبط، بس **مع اهتزاز** (زي صوت نحلة vvvv).
- **w**: الشفايف **مدوّرة** لقدّام والسنان ما تلمسش الشفة. زي «و».

## ليه بنغلط؟
العربي ما فيهوش v، فبنقول «فيري» بدل **very** و«فان» بدل **van**. الحل: نفس «ف» بس شغّل صوتك.

## أزواج للتدريب
- **fan / van**
- **fine / vine**
- **ferry / very**
- **vest / west**
- **vine / wine**

💡 في الفندق: **Our villa has a very good view.**""",
"""## পাঠের লক্ষ্য
**v** সঠিকভাবে বলব, আর **f** বা **w**-এর সাথে মিশিয়ে ফেলব না।

## মুখে
- **f**: উপরের দাঁত নিচের ঠোঁটে রাখুন, শুধু বাতাস, **কম্পন নেই**। এটা «ফ» (ph) নয়: ঠোঁট দুটো লাগবে না।
- **v**: একই জায়গা, কিন্তু **কম্পন সহ** (মৌমাছির মতো vvvv)।
- **w**: ঠোঁট **গোল** করে সামনে আনুন, দাঁত ঠোঁটে লাগবে না।

## সাধারণ ভুল
অনেকে **v** আর **w** দুটোকেই «ভ» বলেন: «ভেরি», «ভেস্ট»। আবার **f**-কে «ফ» (ph) বলেন। মনে রাখবেন: v-তে দাঁত লাগে, w-তে লাগে না।

## অনুশীলনের জোড়া
- **fan / van**
- **fine / vine**
- **ferry / very**
- **vest / west**
- **vine / wine**

💡 হোটেলে: **Our villa has a very good view.**""",
[('fan', 'مروحة / معجب', 'পাখা / ভক্ত'), ('van', 'فان (عربية)', 'ভ্যান'), ('very', 'جدًا', 'খুব'), ('ferry', 'معدّية', 'ফেরি'),
 ('vest', 'فانلة / صديري', 'গেঞ্জি / ভেস্ট'), ('west', 'غرب', 'পশ্চিম'), ('wine', 'نبيذ', 'ওয়াইন'), ('view', 'منظر', 'দৃশ্য'),
 ('villa', 'فيلا', 'ভিলা'), ('welcome', 'أهلًا بيك', 'স্বাগতম')],
[('Lina', 'Welcome to the hotel. Would you like a room with a view?'), ('Omar', 'Yes, a sea view, please. Is it very expensive?'),
 ('Lina', 'Not very. The villa on the west side is free.'), ('Omar', 'Wonderful. I will take it for five nights.')],
['Our villa has a very good view.', 'We have a van for five people.', 'The west wing is very quiet.', 'Welcome to our village.', 'I have a very important visitor.'],
[mc('For v, your top teeth touch…', 'your bottom lip', 'your tongue', 'nothing', why=('v زي f: السنان على الشفة، بس مع اهتزاز.', 'v-তে উপরের দাঁত নিচের ঠোঁটে লাগে।')),
 mc('Which sound has round lips and no teeth?', 'w', 'v', 'f', why=('w زي «و»: الشفايف مدوّرة.', 'w-তে ঠোঁট গোল, দাঁত লাগে না।')),
 mc('"The sun sets in the ___."', 'west', 'vest', 'best', why=('west = غرب. vest = صديري.', 'west = পশ্চিম, vest = গেঞ্জি।')),
 gap('Thank you ___ much! (= a lot)', ['very'], why=('very بـ v: اهتزاز مع السنان على الشفة.', 'very শুরু v দিয়ে, «ভেরি» নয়।')),
 mc('Which pair is f / v?', 'fan / van', 'vest / west', 'wine / vine', why=('fan بـ f وvan بـ v.', 'fan-এ f, van-এ v।')),
 gap('The room has a beautiful sea ___. (what you can see)', ['view'], why=('view = منظر.', 'view = দৃশ্য।'))],
('speak', 'Record yourself: fan / van, vest / west, vine / wine. Then describe the view from your window in two sentences.',
 'سجّل صوتك: fan / van، vest / west، vine / wine. وبعدين اوصف المنظر من شباكك في جملتين.',
 'রেকর্ড করুন: fan / van, vest / west, vine / wine। তারপর দুই বাক্যে আপনার জানালা থেকে দেখা দৃশ্য বর্ণনা করুন।'))

add('A2.P3', 'النطق 3: صوت th', 'উচ্চারণ ৩: th-এর শব্দ', 'Pronunciation 3: the th sounds',
"""## هدف الدرس
أنطق **th** صح في **thank you** و **this** بدل «سانك يو» و«زِس».

## انت أصلًا بتعرفه!
- **th** في **think, thank, three** = «ث» في الفصحى: **ثِنك**.
- **th** في **this, that, they, the** = «ذ» في الفصحى: **ذِس**.
- طرف اللسان يطلع شوية **بين السنان**، والهوا يعدّي.

## ليه بنغلط؟
في العامية بنحوّل ث إلى س أو ت، وذ إلى ز أو د: «سانك يو»، «زِس». وده بيغيّر الكلمة: **think** (يفكر) غير **sink** (حوض)، و **three** (تلاتة) غير **tree** (شجرة).

## أزواج للتدريب
- **think / sink**
- **thank / tank**
- **three / tree**
- **mouth / mouse**
- **they / day**

💡 قولها ببطء الأول: **Thank you for this.**""",
"""## পাঠের লক্ষ্য
**thank you** আর **this** সঠিকভাবে বলব: «থ্যাংক ইউ» বা «দিস» নয়।

## জিভের জায়গা
- জিভের ডগা একটু **উপর আর নিচের দাঁতের মাঝে** বের করুন, তারপর বাতাস ছাড়ুন।
- **think, thank, three**: শুধু বাতাস, কম্পন নেই।
- **this, that, they, the**: একই জায়গা, কিন্তু **কম্পন সহ**।

## সাধারণ ভুল
বাংলায় এই শব্দ নেই, তাই অনেকে «থ» (জোরালো t) বা «দ» বলেন: «থ্যাংক», «দিস»। এতে শব্দ বদলে যায়: **three** (তিন) আর **tree** (গাছ), **they** (তারা) আর **day** (দিন)।

## অনুশীলনের জোড়া
- **think / sink**
- **thank / tank**
- **three / tree**
- **mouth / mouse**
- **they / day**

💡 আস্তে বলুন: **Thank you for this.**""",
[('think', 'يفكر', 'ভাবা'), ('sink', 'حوض', 'বেসিন / ডোবা'), ('thank', 'يشكر', 'ধন্যবাদ দেওয়া'), ('tank', 'خزان', 'ট্যাংক'),
 ('three', 'تلاتة', 'তিন'), ('tree', 'شجرة', 'গাছ'), ('mouth', 'بُق', 'মুখ'), ('mouse', 'فار / ماوس', 'ইঁদুর / মাউস'),
 ('they', 'هم', 'তারা'), ('together', 'مع بعض', 'একসাথে')],
[('Omar', 'Thank you for the three towels.'), ('Lina', "You're welcome. Is there anything else?"),
 ('Omar', 'I think the bathroom sink is broken.'), ('Lina', "Thanks for telling us. They'll fix it this morning.")],
['Thank you for this.', 'I think they are together.', 'There are three rooms on the fourth floor.', 'This is the bathroom.', 'They are both here on Thursday.'],
[mc('For th, your tongue goes…', 'between your teeth', 'behind your top teeth', 'to the back of your mouth', why=('طرف اللسان بين السنان.', 'জিভের ডগা দাঁতের মাঝে।')),
 mc('"I ___ it\'s a good idea."', 'think', 'sink', 'tink', why=('think = أعتقد. sink = حوض.', 'think = মনে করা, sink = বেসিন।')),
 mc('A big plant with leaves is a…', 'tree', 'three', 'free', why=('tree = شجرة، three = تلاتة.', 'tree = গাছ, three = তিন।')),
 mc('Which word has the buzzing th, as in "the"?', 'this', 'think', 'three', why=('this بـ «ذ»، think وthree بـ «ث».', 'this-এ কম্পন আছে।')),
 gap('One, two, ___ (3)', ['three'], why=('three = ثري، مش «تري».', 'three, «ট্রি» নয়।')),
 gap('Open your ___ and say "ah". (you eat with it)', ['mouth'], why=('mouth = بُق، mouse = فار.', 'mouth = মুখ, mouse = ইঁদুর।'))],
('speak', 'Record: think / sink, three / tree, they / day. Then say three things you are thankful for: "I am thankful for…"',
 'سجّل: think / sink، three / tree، they / day. وبعدين قول 3 حاجات انت ممتن لها: "I am thankful for…"',
 'রেকর্ড করুন: think / sink, three / tree, they / day। তারপর তিনটি জিনিস বলুন যার জন্য আপনি কৃতজ্ঞ: "I am thankful for…"'))

add('B1.P4', 'النطق 4: الحروف المتحركة القصيرة والطويلة', 'উচ্চারণ ৪: ছোট আর লম্বা স্বর', 'Pronunciation 4: short and long vowels',
"""## هدف الدرس
أفرّق بين **ship** و **sheep**، و **bed** و **bad**.

## i القصيرة و ee الطويلة
- **ship, live, sit, fill**: صوت **قصير ومرتخي**، زي كسرة سريعة.
- **sheep, leave, seat, feel**: صوت **طويل** مع **ابتسامة** خفيفة: «إيييي».

## e و a
- **bed, men, pen, set**: البُق نص مفتوح، زي «إ» في «إمبارح».
- **bad, man, pan, sat**: البُق **مفتوح أكتر** والفك ينزل، صوت بين «إ» و«آ».

## ليه بنغلط؟
العربي فيه 3 حركات بس، فبنخلط الأصوات دي، وده بيغيّر المعنى: **I live here** (ساكن هنا) غير **I leave here** (همشي من هنا).

## أزواج للتدريب
- **ship / sheep**
- **live / leave**
- **sit / seat**
- **bed / bad**
- **men / man**""",
"""## পাঠের লক্ষ্য
**ship** আর **sheep**, **bed** আর **bad**-এর পার্থক্য বলতে পারব।

## ছোট i আর লম্বা ee
- **ship, live, sit, fill**: **ছোট আর ঢিলা** শব্দ, দ্রুত «ই»।
- **sheep, leave, seat, feel**: **লম্বা** «ঈঈ», ঠোঁটে একটু হাসি রেখে।
বাংলায় ই আর ঈ প্রায় একইভাবে বলা হয়, কিন্তু ইংরেজিতে দৈর্ঘ্য অর্থ বদলায়।

## e আর a
- **bed, men, pen**: «এ», যেমন «কেক»।
- **bad, man, pan**: «অ্যা», যেমন «ব্যাগ», মুখ বেশি খোলা।

## উদাহরণ
**I live here** (আমি এখানে থাকি) আর **I leave here** (আমি এখান থেকে চলে যাই) আলাদা!

## অনুশীলনের জোড়া
- **ship / sheep**
- **live / leave**
- **sit / seat**
- **bed / bad**
- **men / man**""",
[('ship', 'سفينة', 'জাহাজ'), ('sheep', 'خروف', 'ভেড়া'), ('live', 'يسكن / يعيش', 'থাকা / বাঁচা'), ('leave', 'يمشي / يسيب', 'চলে যাওয়া'),
 ('sit', 'يقعد', 'বসা'), ('seat', 'كرسي / مقعد', 'আসন'), ('bed', 'سرير', 'বিছানা'), ('bad', 'وحش', 'খারাপ'),
 ('men', 'رجالة', 'পুরুষেরা'), ('man', 'راجل', 'পুরুষ')],
[('Lina', 'Please take a seat. Do you live in the city?'), ('Omar', 'No, I live near the sea. I leave tomorrow.'),
 ('Lina', 'Was the bed comfortable?'), ('Omar', 'Yes, it was not bad at all. I slept well.')],
['Please take a seat.', 'I live near the sea.', 'We leave at six.', 'The bed is not bad.', 'Fill in this form, please.'],
[mc('Which word has a LONG ee sound?', 'sheep', 'ship', 'sit', why=('sheep طويلة «إيي».', 'sheep-এ লম্বা ঈ।')),
 mc('"Please take a ___." (a chair)', 'seat', 'sit', 'set', why=('seat = مقعد (ee طويلة).', 'seat = আসন, লম্বা ee।')),
 mc('"I ___ in Dubai." (my home is there)', 'live', 'leave', 'love', why=('live = أسكن. leave = أمشي.', 'live = থাকি, leave = চলে যাই।')),
 mc('Which word has the open "a" sound (mouth wide)?', 'bad', 'bed', 'bid', why=('bad البُق مفتوح أكتر.', 'bad-এ «অ্যা», মুখ বেশি খোলা।')),
 gap('You sleep in a ___. (rhymes with red)', ['bed'], why=('bed بـ «إ»، مش bad.', 'bed-এ «এ», bad নয়।')),
 gap('Our flight is at nine, so we ___ the hotel at six. (go away from)', ['leave'], why=('leave بـ ee طويلة.', 'leave-এ লম্বা ee।'))],
('speak', 'Record: ship / sheep, live / leave, bed / bad. Then say where you live and when you leave for work.',
 'سجّل: ship / sheep، live / leave، bed / bad. وبعدين قول انت ساكن فين وبتنزل الشغل امتى.',
 'রেকর্ড করুন: ship / sheep, live / leave, bed / bad। তারপর বলুন আপনি কোথায় থাকেন আর কখন কাজে বের হন।'))

add('B1.P5', 'النطق 5: الضغط على المقطع', 'উচ্চারণ ৫: শব্দের ঝোঁক (stress)', 'Pronunciation 5: word stress',
"""## هدف الدرس
أضغط على المقطع الصح في الكلمة، فالناس تفهمني من أول مرة.

## يعني إيه stress؟
المقطع المضغوط يكون **أعلى وأطول وأوضح**، والباقي يبقى خفيف وسريع: re-**CEP**-tion.

## قواعد تساعدك
- أغلب الأسماء من مقطعين: الضغط على **الأول**: **TA**ble, **WA**ter, **OF**fice.
- أغلب الأفعال من مقطعين: الضغط على **التاني**: re**LAX**, ar**RIVE**, be**GIN**.
- نفس الكلمة اسم وفعل: a **RE**cord / to re**CORD**، a **PRE**sent / to pre**SENT**.
- قبل **-tion** على طول: re**CEP**tion, reser**VA**tion, infor**MA**tion.
- قبل **-ity** و **-ic**: fa**CIL**ity, fan**TAS**tic.

## كلمات الفندق
ho**TEL**، **RES**taurant، re**CEP**tion، **MA**nager، com**PLAINT**.

💡 الضغط الغلط ممكن يخلّي الكلمة مش مفهومة حتى لو كل الحروف صح.""",
"""## পাঠের লক্ষ্য
শব্দের সঠিক অংশে ঝোঁক দেব, যাতে মানুষ প্রথমবারেই বোঝে।

## stress কী?
ঝোঁক পড়া অংশটি **জোরে, লম্বা আর পরিষ্কার**, বাকিটা হালকা: re-**CEP**-tion।
বাংলায় সাধারণত প্রথম অংশে ঝোঁক পড়ে, তাই অনেকে ইংরেজিতেও সবসময় প্রথমে ঝোঁক দেন। এটা প্রায়ই ভুল।

## সহায়ক নিয়ম
- দুই অংশের বেশিরভাগ noun: **প্রথমে**: **TA**ble, **WA**ter, **OF**fice।
- দুই অংশের বেশিরভাগ verb: **দ্বিতীয়তে**: re**LAX**, ar**RIVE**, be**GIN**।
- একই শব্দ noun আর verb: a **RE**cord / to re**CORD**।
- **-tion**-এর ঠিক আগে: re**CEP**tion, reser**VA**tion।
- **-ity** আর **-ic**-এর আগে: fa**CIL**ity, fan**TAS**tic।

## হোটেলের শব্দ
ho**TEL**, **RES**taurant, re**CEP**tion, **MA**nager, com**PLAINT**।""",
[('reception', 'الاستقبال', 'রিসেপশন'), ('reservation', 'حجز', 'বুকিং'), ('restaurant', 'مطعم', 'রেস্তোরাঁ'), ('hotel', 'فندق', 'হোটেল'),
 ('facility', 'مَرفق / خدمة', 'সুবিধা'), ('record (noun)', 'سجل / تسجيل', 'রেকর্ড (নথি)'), ('record (verb)', 'يسجّل', 'রেকর্ড করা'),
 ('present (noun)', 'هدية', 'উপহার'), ('present (verb)', 'يقدّم / يعرض', 'উপস্থাপন করা'), ('fantastic', 'رائع', 'চমৎকার')],
[('Lina', 'Good morning, this is reception. How can I help?'), ('Omar', "I'd like to make a reservation at the restaurant."),
 ('Lina', 'Certainly. Our restaurant is on the first floor, next to the facilities.'), ('Omar', 'Fantastic, thank you.')],
['Please come to reception.', 'I have a reservation for two nights.', 'The restaurant opens at seven.', 'Our facilities are fantastic.', 'I will present the new menu.'],
[mc('Where is the stress in "reception"?', 're-CEP-tion', 'RE-cep-tion', 're-cep-TION', why=('الضغط قبل -tion على طول.', '-tion-এর ঠিক আগে ঝোঁক।')),
 mc('Where is the stress in "restaurant"?', 'RES-tau-rant', 'res-TAU-rant', 'res-tau-RANT', why=('restaurant الضغط في الأول.', 'restaurant-এ প্রথম অংশে ঝোঁক।')),
 mc('"Please ___ your message after the beep." Which stress?', 're-CORD (verb)', 'RE-cord (noun)', 'both are the same', why=('الفعل: الضغط على التاني.', 'verb হলে দ্বিতীয় অংশে ঝোঁক।')),
 mc('Where is the stress in "hotel"?', 'ho-TEL', 'HO-tel', 'no stress', why=('hotel استثناء: الضغط على التاني.', 'hotel ব্যতিক্রম: দ্বিতীয় অংশে।')),
 mc('Where is the stress in "reservation"?', 'res-er-VA-tion', 'RES-er-va-tion', 'res-ER-va-tion', why=('قبل -tion: VA.', '-tion-এর আগে: VA।')),
 mc('Most two-syllable VERBS are stressed on…', 'the second syllable', 'the first syllable', 'the last letter', why=('relax, arrive, begin.', 'relax, arrive, begin।'))],
('speak', 'Record these words with the right stress: reception, reservation, restaurant, hotel, facility. Then use three of them in sentences.',
 'سجّل الكلمات دي بالضغط الصح: reception، reservation، restaurant، hotel، facility. وبعدين استخدم 3 منهم في جمل.',
 'সঠিক ঝোঁক দিয়ে রেকর্ড করুন: reception, reservation, restaurant, hotel, facility। তারপর তিনটি দিয়ে বাক্য বলুন।'))

add('B1.P6', 'النطق 6: نغمة الصوت وربط الكلام', 'উচ্চারণ ৬: সুর আর শব্দ জোড়া', 'Pronunciation 6: intonation and linking',
"""## هدف الدرس
صوتي يطلع وينزل صح في السؤال والجملة، وأربط الكلمات زي الناس الأصليين.

## الصوت يطلع ولا ينزل؟
- سؤال إجابته yes/no: الصوت **يطلع** ↗ في الآخر: **Is this your first visit?** ↗
- سؤال بـ what / where / when: الصوت **ينزل** ↘: **Where are you from?** ↘
- جملة عادية: **ينزل** ↘: **Your room is ready.** ↘
- قائمة: يطلع، يطلع، ينزل: **tea ↗, coffee ↗, or juice ↘**

## ربط الكلمات
حرف ساكن + كلمة أولها حرف متحرك = يتربطوا:
- **check in** = «تشيكِن»
- **an apple** = «أنَبل»
- **turn off** = «تيرنوف»

## الكلمات الضعيفة
**to, and, can** بتتقال بسرعة وخفيف: **I want to go** = «آي وانتَ جو»، **fish and chips** = «فيش ان تشيبس». بس **can't** دايمًا قوية.""",
"""## পাঠের লক্ষ্য
প্রশ্ন আর বাক্যে কণ্ঠস্বর ঠিকভাবে ওঠানামা করবে, আর শব্দগুলো স্বাভাবিকভাবে জুড়ে বলব।

## সুর ওঠে না নামে?
- yes/no প্রশ্ন: শেষে সুর **ওঠে** ↗: **Is this your first visit?** ↗
- what / where / when প্রশ্ন: সুর **নামে** ↘: **Where are you from?** ↘
- সাধারণ বাক্য: **নামে** ↘: **Your room is ready.** ↘
- তালিকা: ওঠে, ওঠে, নামে: **tea ↗, coffee ↗, or juice ↘**

## শব্দ জোড়া
ব্যঞ্জন দিয়ে শেষ + স্বর দিয়ে শুরু = একসাথে:
- **check in** = «চেকিন»
- **an apple** = «অ্যানাপল»
- **turn off** = «টার্নঅফ»

## দুর্বল শব্দ
**to, and, can** দ্রুত আর হালকা: **I want to go** = «আই ওয়ান্ট্‌টা গো»। কিন্তু **can't** সবসময় জোরালো।""",
[('intonation', 'نغمة الصوت', 'কণ্ঠের সুর'), ('rise', 'يطلع', 'ওঠা'), ('fall', 'ينزل', 'নামা'), ('link', 'يربط', 'জোড়া দেওয়া'),
 ('check in', 'يسجّل الدخول', 'চেক ইন করা'), ('turn off', 'يطفي', 'বন্ধ করা'), ('first visit', 'أول زيارة', 'প্রথম সফর'),
 ('ready', 'جاهز', 'প্রস্তুত'), ('stressed word', 'كلمة مضغوطة', 'ঝোঁকযুক্ত শব্দ'), ('weak form', 'نطق خفيف', 'দুর্বল উচ্চারণ')],
[('Lina', 'Good evening. Is this your first visit?'), ('Omar', 'Yes, it is. Can I check in now?'),
 ('Lina', 'Of course. Where are you from?'), ('Omar', "I'm from Cairo. Would you like my passport?"), ('Lina', 'Yes, please. Your room is ready.')],
['Is this your first visit?', 'Where are you from?', 'Can I check in now?', 'Would you like tea, coffee, or juice?', 'Please turn off the lights.'],
[mc('"Is this your first visit?" At the end, your voice…', 'goes up ↗', 'goes down ↘', 'stays flat', why=('سؤال yes/no: الصوت يطلع.', 'yes/no প্রশ্নে সুর ওঠে।')),
 mc('"Where are you from?" At the end, your voice…', 'goes down ↘', 'goes up ↗', 'stops', why=('سؤال بـ where: الصوت ينزل.', 'where প্রশ্নে সুর নামে।')),
 mc('How do we usually say "check in"?', 'che-kin (linked)', 'check … in (with a pause)', 'chek-a-in', why=('k + i يتربطوا.', 'k আর i জুড়ে যায়।')),
 mc('In "I want to go", "to" is usually…', 'quick and weak', 'long and strong', 'silent', why=('to خفيفة «تَ».', 'to হালকা «টা»।')),
 mc('"Tea, coffee, or juice?" The voice falls on…', 'juice', 'tea', 'coffee', why=('في القائمة الصوت ينزل على الأخيرة.', 'তালিকার শেষে সুর নামে।')),
 gap('"Your room is ___." (prepared)', ['ready'], why=('جملة عادية: الصوت ينزل في الآخر.', 'সাধারণ বাক্যে সুর নামে।'))],
('speak', 'Record a short check-in: ask a guest two yes/no questions and two "wh" questions. Make your voice go up and down correctly.',
 'سجّل تسجيل دخول قصير: اسأل الضيف سؤالين yes/no وسؤالين بـ what/where. خلّي صوتك يطلع وينزل صح.',
 'একটি ছোট চেক-ইন রেকর্ড করুন: অতিথিকে দুটি yes/no আর দুটি where/what প্রশ্ন করুন। সুর ঠিকমতো ওঠানামা করুন।'))

for i, les in enumerate(PRON): les['id'] = 'p%d' % (i + 1)

COURSE = {'id': 'c-pron', 'title': 'النطق الصحيح', 'title_en': 'Clear pronunciation',
          'desc': '6 دروس للأصوات اللي بتلخبطنا: p وb، وf وv وw، وth، والحروف القصيرة والطويلة، والضغط، ونغمة الصوت. سجّل صوتك وشوف الكلمات الحمرا.',
          'desc_en': '6 lessons on the sounds learners mix up: p/b, f/v/w, th, short and long vowels, stress and intonation. Record yourself and see which words need work.',
          'cover': 'speaking',
          'quiz': [dict(e, id='c-pron-q%d' % (i + 1)) for i, e in enumerate(les['ex'][0] for les in PRON)],
          'lessons': PRON}
