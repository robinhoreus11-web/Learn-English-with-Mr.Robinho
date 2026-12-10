# C2 lessons (original content): unit 4 (argument and rhetoric).
from advanced_kit import L2, mc, gap

C2d = []
add = C2d.append

add(L2('C2.4.1', 'أدوات البلاغة في الكلام', 'বক্তৃতায় অলংকারের কৌশল', 'Rhetorical devices',
"""## هدف الدرس
أستخدم أدوات البلاغة اللي بتخلي الكلام يتحفظ ويأثر.

## أهم الأدوات
| الأداة | الفكرة | مثال |
| --- | --- | --- |
| **Tricolon (الثلاثية)** | 3 عناصر متوازنة | **We will listen, we will learn, and we will lead.** |
| **Anaphora (التكرار في البداية)** | نفس الكلمة في أول كل جملة | **Every guest matters. Every detail matters. Every minute matters.** |
| **Antithesis (التضاد)** | فكرتين عكس بعض | **It's not about working harder; it's about working smarter.** |
| **Rhetorical question** | سؤال للتفكير | **What is a hotel without hospitality?** |
| **Alliteration (الجناس الصوتي)** | نفس الحرف الأول | **Clean, calm and comfortable.** |

## الإيقاع
- الوقفة قبل الكلمة المهمة: **And the answer is… people.**
- جملة قصيرة بعد جمل طويلة.

## التوازن
- ما تكترش. أداة أو اتنين في كل فقرة كفاية، وإلا الكلام هيبان مصطنع.

💡 أشهر الخطب بتعتمد على الثلاثية والتضاد. لو هتحفظ أداتين بس، احفظهم.""",
"""## পাঠের লক্ষ্য
যে অলংকারিক কৌশল কথাকে মনে রাখার মতো ও প্রভাবশালী করে, তা ব্যবহার করতে পারব।

## প্রধান কৌশল
| কৌশল | ধারণা | উদাহরণ |
| --- | --- | --- |
| **Tricolon (তিনের সারি)** | ভারসাম্যপূর্ণ তিনটি অংশ | **We will listen, we will learn, and we will lead.** |
| **Anaphora (শুরুতে পুনরাবৃত্তি)** | প্রতি বাক্যের শুরুতে একই শব্দ | **Every guest matters. Every detail matters. Every minute matters.** |
| **Antithesis (বৈপরীত্য)** | দুটি বিপরীত ধারণা পাশাপাশি | **It's not about working harder; it's about working smarter.** |
| **Rhetorical question** | ভাবানোর প্রশ্ন | **What is a hotel without hospitality?** |
| **Alliteration (অনুপ্রাস)** | একই প্রথম ধ্বনি | **Clean, calm and comfortable.** |

## ছন্দ
- জরুরি শব্দের আগে থামুন: **And the answer is… people.**
- লম্বা বাক্যের পরে ছোট বাক্য।

## ভারসাম্য
- বাড়াবাড়ি করবেন না। প্রতি অনুচ্ছেদে এক-দুটি কৌশলই যথেষ্ট, নইলে কৃত্রিম শোনাবে।

💡 বিখ্যাত ভাষণগুলো প্রায়ই তিনের সারি আর বৈপরীত্যের উপর দাঁড়িয়ে। বাংলা সাহিত্যেও অনুপ্রাস খুব পরিচিত — একই কৌশল ইংরেজিতেও কাজ করে।""",
[('rhetoric', 'البلاغة', 'অলংকারশাস্ত্র / বাগ্মিতা'), ('tricolon', 'الثلاثية', 'তিনের সারি'), ('repetition', 'تكرار', 'পুনরাবৃত্তি'), ('antithesis', 'التضاد', 'বৈপরীত্য'), ('alliteration', 'الجناس الصوتي', 'অনুপ্রাস'), ('rhythm', 'إيقاع', 'ছন্দ'), ('memorable', 'لا يُنسى', 'মনে রাখার মতো'), ('persuasive', 'مقنع', 'প্ররোচনামূলক'), ('pause', 'وقفة', 'বিরতি'), ('artificial', 'مصطنع', 'কৃত্রিম')],
[('Coach', 'Read your opening line.'), ('Speaker', 'I think good service is important for our hotel and our guests and our future.'), ('Coach', 'Good idea, weak delivery. Try a tricolon with repetition.'), ('Speaker', 'Good service wins guests. Good service wins loyalty. Good service wins the future.'), ('Coach', 'Much better! Now end with an antithesis.'), ('Speaker', "It's not what we offer that guests remember; it's how we made them feel.")],
['We will listen, we will learn, and we will lead.', 'Every guest matters. Every detail matters.', "It's not about working harder; it's about working smarter.", 'What is a hotel without hospitality?', 'Clean, calm and comfortable.', 'And the answer is… people.'],
[mc('"We came, we saw, we conquered" is an example of…', 'a tricolon', 'an antithesis', 'a pun', why=('3 عناصر = ثلاثية.', 'তিনটি অংশ = tricolon।')),
 mc('"Not a cost, but an investment" is…', 'antithesis', 'alliteration', 'ellipsis', why=('تضاد.', 'বৈপরীত্য।')),
 mc('"Fast, friendly and flexible" uses…', 'alliteration', 'reported speech', 'a rhetorical question', why=('نفس الحرف الأول.', 'একই প্রথম ধ্বনি।')),
 gap('"Every day counts. Every ___ counts. Every guest counts." (anaphora)', ['minute', 'hour', 'detail', 'moment'], why=('تكرار every في البداية.', 'শুরুতে every-র পুনরাবৃত্তি।')),
 mc('Too many rhetorical devices can make a speech sound…', 'artificial', 'natural', 'shorter', why=('مصطنع.', 'কৃত্রিম।'))],
('speak', 'Write and deliver a 45-second motivational talk to your team before a busy weekend. Use a tricolon, anaphora, an antithesis and one rhetorical question.',
 'اكتب وقدّم كلمة تحفيزية 45 ثانية لفريقك قبل ويك إند زحمة. استخدم ثلاثية، وتكرار في البداية، وتضاد، وسؤال بلاغي.',
 'ব্যস্ত সপ্তাহান্তের আগে আপনার দলের জন্য ৪৫ সেকেন্ডের একটি উৎসাহমূলক বক্তব্য লিখে বলুন। tricolon, anaphora, antithesis আর একটি অলংকারিক প্রশ্ন ব্যবহার করুন।')))

add(L2('C2.4.2', 'الاعتراف بحجة الخصم ثم تفنيدها', 'প্রতিপক্ষের যুক্তি মেনে নিয়ে খণ্ডন', 'Concession and rebuttal',
"""## هدف الدرس
أعترف بالنقطة القوية عند الطرف التاني، وبعدين أفنّدها بحجة أقوى.

## خطوات Concede – Counter
1. **اعرض رأيهم بعدل:** **Critics argue that… / It is often claimed that…**
2. **اعترف بالجزء الصح:** **Admittedly, … / It is true that… / Granted, …**
3. **انقلب بقوة:** **Nevertheless, … / However, this overlooks… / Even so, …**
4. **دليلك:** **In fact, … / The evidence suggests…**

## مثال
**It is often claimed that online reviews are unreliable. Admittedly, some are fake. Nevertheless, this overlooks the fact that patterns across hundreds of reviews are remarkably accurate.**

## أدوات أقوى
- **While it is true that…, …** (في جملة واحدة)
- **Much as I agree that…, …**
- **That argument holds only if… / That may be the case, but…**

💡 التنازل بيخليك تبان منصف، والمنصف أصدق. ما تتجاهلش أقوى حجة عند خصمك — رد عليها هي بالذات.""",
"""## পাঠের লক্ষ্য
অন্য পক্ষের শক্ত যুক্তি স্বীকার করে তারপর আরও শক্ত যুক্তিতে খণ্ডন করতে পারব।

## Concede – Counter ধাপ
1. **তাদের মত ন্যায্যভাবে তুলে ধরুন:** **Critics argue that… / It is often claimed that…**
2. **সত্য অংশটুকু মানুন:** **Admittedly, … / It is true that… / Granted, …** (মানছি যে…)
3. **জোরালোভাবে ঘুরিয়ে দিন:** **Nevertheless, … / However, this overlooks… / Even so, …** (তবুও…)
4. **আপনার প্রমাণ:** **In fact, … / The evidence suggests…**

## উদাহরণ
**It is often claimed that online reviews are unreliable. Admittedly, some are fake. Nevertheless, this overlooks the fact that patterns across hundreds of reviews are remarkably accurate.**

(প্রায়ই বলা হয় অনলাইন রিভিউ নির্ভরযোগ্য নয়। মানছি, কিছু ভুয়া। তবুও এতে এই সত্যটা উপেক্ষা করা হয় যে শত শত রিভিউয়ের সামগ্রিক চিত্র আশ্চর্যরকম সঠিক।)

## আরও জোরালো কৌশল
- **While it is true that…, …** (এক বাক্যে)
- **Much as I agree that…, …** = যতই একমত হই না কেন…
- **That argument holds only if… / That may be the case, but…**

💡 ছাড় দিলে আপনাকে ন্যায্য মনে হয়, আর ন্যায্য মানুষকে বেশি বিশ্বাস করা হয়। প্রতিপক্ষের সবচেয়ে শক্ত যুক্তি এড়িয়ে যাবেন না — ঠিক সেটারই জবাব দিন।""",
[('concede', 'يعترف بـ / يتنازل', 'মেনে নেওয়া'), ('rebut', 'يفنّد', 'খণ্ডন করা'), ('granted', 'مُسلَّم به', 'মানলাম'), ('nevertheless', 'ومع ذلك', 'তবুও'), ('overlook', 'يتجاهل', 'উপেক্ষা করা'), ('even so', 'حتى لو كده', 'তা সত্ত্বেও'), ('critic', 'ناقد', 'সমালোচক'), ('reliable', 'موثوق', 'নির্ভরযোগ্য'), ('much as', 'مهما', 'যতই'), ('hold (an argument)', 'يصمد (الحجة)', '(যুক্তি) টেকা')],
[('Opponent', 'Hotel apps are pointless. Most guests just want to talk to a real person.'), ('Speaker', 'Admittedly, many guests value personal contact.'), ('Speaker', 'Nevertheless, this overlooks the fact that over half of our guests now check in on their phones.'), ('Opponent', 'But older guests find apps difficult.'), ('Speaker', "That may be the case, but an app doesn't replace staff; it frees them to spend more time with exactly those guests."), ('Speaker', "So while it is true that people matter most, the app is what gives our people more time.")],
['It is often claimed that…', 'Admittedly, …', 'Nevertheless, this overlooks the fact that…', 'That may be the case, but…', 'While it is true that…, …', 'Much as I agree that…, …'],
[mc('Which word concedes a point?', 'Admittedly', 'Nevertheless', 'Therefore', why=('Admittedly = اعتراف.', 'Admittedly = স্বীকার করা।')),
 mc('Which word starts the counter-argument?', 'Nevertheless', 'Granted', 'It is true that', why=('Nevertheless = ومع ذلك.', 'Nevertheless = তবুও।')),
 gap('___ it is true that apps are useful, staff are still essential.', ['While', 'while'], why=('While it is true that…', 'While it is true that…')),
 mc('"This overlooks the fact that…" means the other argument…', 'ignores something important', 'is completely right', 'is very long', why=('بيتجاهل حاجة مهمة.', 'জরুরি কিছু উপেক্ষা করে।')),
 mc('Why is conceding a point useful?', 'it makes you look fair and more convincing', 'it shows you have lost', 'it makes the speech longer', why=('بيخليك منصف وأصدق.', 'ন্যায্য ও বিশ্বাসযোগ্য দেখায়।'))],
('write', 'Write a paragraph (100–120 words) on "Hotels should replace paper with digital menus." Present the opposite view fairly, concede one point, then rebut it with evidence.',
 'اكتب فقرة (100–120 كلمة) عن «لازم الفنادق تستبدل المنيو الورق بمنيو رقمي». اعرض الرأي المعاكس بعدل، واعترف بنقطة، وبعدين فنّدها بدليل.',
 '«হোটেলের উচিত কাগজের মেনুর বদলে ডিজিটাল মেনু ব্যবহার করা» বিষয়ে একটি অনুচ্ছেদ লিখুন (১০০–১২০ শব্দ)। বিপরীত মত ন্যায্যভাবে তুলে ধরুন, একটি বিষয় মেনে নিন, তারপর প্রমাণসহ খণ্ডন করুন।')))

add(L2('C2.4.3', 'تحليل خطاب وتفسير أثره', 'একটি ভাষণ বিশ্লেষণ ও তার প্রভাব ব্যাখ্যা', 'Analysing speeches',
"""## هدف الدرس
أحلّل خطاب: هدفه، وجمهوره، وأدواته البلاغية، وأثره.

## الخطاب (من تأليف المنصة: مديرة فندق في افتتاح موسم)
**"Twenty years ago, this hotel had twelve rooms, one cook and a dream. Today we have two hundred rooms, forty chefs — and the same dream. Some say luxury is marble and gold. I say luxury is a name remembered, a request anticipated, a smile that is real. We are not in the business of beds. We are in the business of memories. So this season, let us not ask what guests want from us. Let us ask what they will remember about us."**

## أسئلة التحليل
1. **الهدف:** يحفّز؟ يقنع؟ يطمّن؟
2. **الجمهور:** موظفين؟ مستثمرين؟ ضيوف؟
3. **الأدوات:** ثلاثية؟ تضاد؟ تكرار؟ سؤال بلاغي؟
4. **الأثر:** إيه الإحساس اللي بيسيبه؟ وليه؟

## لغة التحليل
- **The speaker's main aim is to…**
- **She uses antithesis ("not… but…") to…**
- **The tricolon "a name…, a request…, a smile…" creates a sense of…**
- **The final line echoes the opening, which gives the speech a sense of unity.**

💡 ما تكتفيش بتسمية الأداة. لازم تقول **إيه أثرها**: **…which makes the message more memorable.**""",
"""## পাঠের লক্ষ্য
একটি ভাষণ বিশ্লেষণ করতে পারব: উদ্দেশ্য, শ্রোতা, অলংকারিক কৌশল আর প্রভাব।

## ভাষণ (প্ল্যাটফর্মের নিজস্ব রচনা: মৌসুম শুরুতে এক হোটেল ম্যানেজার)
**"Twenty years ago, this hotel had twelve rooms, one cook and a dream. Today we have two hundred rooms, forty chefs — and the same dream. Some say luxury is marble and gold. I say luxury is a name remembered, a request anticipated, a smile that is real. We are not in the business of beds. We are in the business of memories. So this season, let us not ask what guests want from us. Let us ask what they will remember about us."**

(বিশ বছর আগে এই হোটেলে ছিল বারোটি রুম, একজন রাঁধুনি আর একটি স্বপ্ন। আজ দুশো রুম, চল্লিশজন শেফ — আর সেই একই স্বপ্ন। কেউ বলেন বিলাসিতা মানে মার্বেল আর সোনা। আমি বলি বিলাসিতা মানে মনে রাখা একটি নাম, আগে থেকে বুঝে নেওয়া একটি চাওয়া, একটি সত্যিকারের হাসি। আমাদের ব্যবসা বিছানার নয়, স্মৃতির…)

## বিশ্লেষণের প্রশ্ন
1. **উদ্দেশ্য:** উৎসাহ দেওয়া? রাজি করানো? আশ্বস্ত করা?
2. **শ্রোতা:** কর্মী? বিনিয়োগকারী? অতিথি?
3. **কৌশল:** tricolon? antithesis? পুনরাবৃত্তি? অলংকারিক প্রশ্ন?
4. **প্রভাব:** কী অনুভূতি রেখে যায়? কেন?

## বিশ্লেষণের ভাষা
- **The speaker's main aim is to…**
- **She uses antithesis ("not… but…") to…**
- **The tricolon "a name…, a request…, a smile…" creates a sense of…**
- **The final line echoes the opening, which gives the speech a sense of unity.**

💡 শুধু কৌশলের নাম বললে হবে না। তার **প্রভাব** বলুন: **…which makes the message more memorable.**""",
[('aim', 'هدف', 'উদ্দেশ্য'), ('audience', 'جمهور', 'শ্রোতা'), ('anticipate', 'يتوقع مسبقًا', 'আগে থেকে বুঝে নেওয়া'), ('echo', 'يردد صدى', 'প্রতিধ্বনিত করা'), ('unity', 'وحدة / ترابط', 'ঐক্য / সংহতি'), ('inspire', 'يُلهم', 'অনুপ্রাণিত করা'), ('contrast', 'تباين', 'বৈপরীত্য'), ('effect', 'أثر', 'প্রভাব'), ('device', 'أداة', 'কৌশল'), ('convey', 'ينقل (معنى)', 'প্রকাশ করা')],
[('Teacher', "What is the speaker's main aim?"), ('Student', 'To inspire her staff before the new season.'), ('Teacher', 'Which device do you notice first?'), ('Student', 'Antithesis: "We are not in the business of beds. We are in the business of memories."'), ('Teacher', 'And its effect?'), ('Student', "It changes how staff see their job — from a service to something emotional. And the final line echoes the opening dream, which gives the speech a sense of unity.")],
["The speaker's main aim is to…", 'She uses antithesis to…', 'The tricolon creates a sense of…', 'The final line echoes the opening.', '…which makes the message more memorable.', 'The intended audience is…'],
[mc('"Not in the business of beds, but of memories" is…', 'antithesis', 'alliteration', 'a statistic', why=('تضاد.', 'বৈপরীত্য।')),
 mc('"a name remembered, a request anticipated, a smile that is real" is…', 'a tricolon', 'an ellipsis', 'a pun', why=('ثلاثية.', 'tricolon।')),
 mc("The speech's main audience is probably…", 'the hotel staff', 'tourists on a plane', 'school children', why=('الموظفين.', 'হোটেলের কর্মীরা।')),
 gap('The final line ___ the opening, giving the speech unity.', ['echoes'], why=('echoes = يردد.', 'echoes = প্রতিধ্বনিত করে।')),
 mc('A good analysis should…', 'name the device and explain its effect', 'only list devices', 'copy the whole speech', why=('اسم الأداة + أثرها.', 'কৌশলের নাম + প্রভাব।'))],
('write', 'Write an analysis (150 words) of the speech: its aim, its audience, three rhetorical devices with a quotation for each, and their effect on the listener.',
 'اكتب تحليل (150 كلمة) للخطاب: هدفه، وجمهوره، و3 أدوات بلاغية مع اقتباس لكل واحدة، وأثرها على المستمع.',
 'ভাষণটির একটি বিশ্লেষণ লিখুন (১৫০ শব্দ): উদ্দেশ্য, শ্রোতা, প্রতিটির জন্য উদ্ধৃতিসহ তিনটি অলংকারিক কৌশল, আর শ্রোতার উপর তাদের প্রভাব।')))

add(L2('C2.4.4', 'المقال الجدلي المحكم', 'সুসংহত যুক্তিমূলক প্রবন্ধ', 'Argumentative writing',
"""## هدف الدرس
أكتب مقال جدلي محكم: أطروحة واضحة، وحجج مترابطة، ورد على المعارضين، وخاتمة قوية.

## الهيكل (5 فقرات)
1. **المقدمة:** خطاف + خلفية + **أطروحة (thesis)** واضحة في جملة واحدة.
2. **الحجة 1:** جملة موضوع + دليل + تحليل.
3. **الحجة 2:** أقوى حجة غالبًا بتيجي هنا أو في الآخر.
4. **الرأي المعاكس + التفنيد:** Admittedly… Nevertheless…
5. **الخاتمة:** أعد صياغة الأطروحة + الأثر الأوسع. **ممنوع** حجج جديدة.

## الأطروحة القوية
- ✗ **Tourism has advantages and disadvantages.** (عامة، مش حجة)
- ✓ **Mass tourism should be limited in historic cities because it damages the heritage it depends on.**

## أدوات الربط المتقدمة
- إضافة: **Furthermore, / Moreover,**
- سبب ونتيجة: **Consequently, / As a result,**
- تأكيد: **Indeed, / Crucially,**
- خاتمة: **Ultimately, / In the final analysis,**

💡 كل فقرة بتجاوب على سؤال: **«وده بيثبت أطروحتي إزاي؟»** لو مش بتجاوب، احذفها.""",
"""## পাঠের লক্ষ্য
একটি সুসংহত যুক্তিমূলক প্রবন্ধ লিখতে পারব: স্পষ্ট মূল বক্তব্য, জোড়া যুক্তি, বিরোধীদের জবাব আর জোরালো উপসংহার।

## কাঠামো (৫ অনুচ্ছেদ)
1. **ভূমিকা:** হুক + পটভূমি + এক বাক্যে স্পষ্ট **মূল বক্তব্য (thesis)**।
2. **যুক্তি ১:** বিষয়-বাক্য + প্রমাণ + বিশ্লেষণ।
3. **যুক্তি ২:** সবচেয়ে শক্ত যুক্তি সাধারণত এখানে বা শেষে।
4. **বিপরীত মত + খণ্ডন:** Admittedly… Nevertheless…
5. **উপসংহার:** মূল বক্তব্য নতুন করে বলা + বৃহত্তর তাৎপর্য। নতুন যুক্তি **নয়**।

## শক্তিশালী মূল বক্তব্য
- ✗ **Tourism has advantages and disadvantages.** (সাধারণ কথা, যুক্তি নয়)
- ✓ **Mass tourism should be limited in historic cities because it damages the heritage it depends on.**

## উচ্চস্তরের সংযোগ শব্দ
- যোগ: **Furthermore, / Moreover,**
- কারণ ও ফল: **Consequently, / As a result,**
- জোর: **Indeed, / Crucially,**
- সমাপ্তি: **Ultimately, / In the final analysis,**

💡 প্রতিটি অনুচ্ছেদ একটি প্রশ্নের উত্তর দেয়: **«এটা আমার মূল বক্তব্য কীভাবে প্রমাণ করে?»** না দিলে বাদ দিন।""",
[('thesis', 'أطروحة', 'মূল বক্তব্য'), ('topic sentence', 'جملة الموضوع', 'বিষয়-বাক্য'), ('furthermore', 'علاوة على ذلك', 'তাছাড়া'), ('consequently', 'وبالتالي', 'ফলস্বরূপ'), ('crucially', 'والأهم', 'সবচেয়ে জরুরি হলো'), ('ultimately', 'في النهاية', 'শেষ পর্যন্ত'), ('heritage', 'تراث', 'ঐতিহ্য'), ('coherent', 'مترابط', 'সুসংগত'), ('counter-argument', 'حجة معاكسة', 'বিপরীত যুক্তি'), ('restate', 'يعيد الصياغة', 'নতুন করে বলা')],
[('Tutor', "What's your thesis?"), ('Writer', 'Tourism has good and bad sides.'), ('Tutor', "That's a topic, not a thesis. Take a position."), ('Writer', 'Mass tourism should be limited in historic cities because it damages the heritage it depends on.'), ('Tutor', 'Excellent. Where will you put the counter-argument?'), ('Writer', 'In paragraph four: "Admittedly, tourism creates jobs. Nevertheless…" And no new ideas in the conclusion.')],
['Mass tourism should be limited because…', 'Furthermore, …', 'Consequently, …', 'Admittedly, … Nevertheless, …', 'Crucially, …', 'Ultimately, …'],
[mc('Which is a strong thesis?', 'Fast food should be taxed because it increases health costs for everyone.', 'Fast food has good and bad points.', 'Many people eat fast food.', why=('موقف واضح + سبب.', 'স্পষ্ট অবস্থান + কারণ।')),
 mc('What should NOT appear in the conclusion?', 'a new argument', 'a restated thesis', 'the wider importance', why=('ممنوع حجج جديدة.', 'নতুন যুক্তি নয়।')),
 gap('Prices rose sharply. ___, many tourists stayed away. (result)', ['Consequently', 'consequently', 'As a result'], why=('نتيجة: Consequently.', 'ফল: Consequently।')),
 mc('Where does the counter-argument usually go?', 'in its own paragraph before the conclusion', 'in the first sentence', 'nowhere', why=('فقرة خاصة قبل الخاتمة.', 'উপসংহারের আগে আলাদা অনুচ্ছেদে।')),
 mc('Each body paragraph should start with…', 'a topic sentence', 'a question to the reader', 'a quotation only', why=('جملة الموضوع.', 'বিষয়-বাক্য।'))],
('write', 'Write an argumentative essay (250–300 words): "Mass tourism should be limited in historic cities." Use the five-paragraph structure, a clear thesis, a concession and rebuttal, and advanced linkers.',
 'اكتب مقال جدلي (250–300 كلمة): «لازم السياحة الجماعية تتحدد في المدن التاريخية». استخدم هيكل الـ 5 فقرات، وأطروحة واضحة، واعتراف وتفنيد، وأدوات ربط متقدمة.',
 'একটি যুক্তিমূলক প্রবন্ধ লিখুন (২৫০–৩০০ শব্দ): «ঐতিহাসিক শহরে গণপর্যটন সীমিত করা উচিত।» পাঁচ অনুচ্ছেদের কাঠামো, স্পষ্ট মূল বক্তব্য, ছাড় ও খণ্ডন আর উচ্চস্তরের সংযোগ শব্দ ব্যবহার করুন।')))

add(L2('C2.4.5', 'مراجعة الوحدة 4 + تحدّث: مناظرة رسمية', 'ইউনিট ৪ রিভিউ + কথা বলা: আনুষ্ঠানিক বিতর্ক', 'Review: a formal debate',
"""## مراجعة سريعة للوحدة
- أدوات البلاغة / الاعتراف والتفنيد / تحليل الخطاب / المقال الجدلي

## مهمة اليوم: مناظرة رسمية بنظام الجولات
**القضية: "This house believes that hotels should be judged by their staff, not their buildings."**

**الجولة 1 – الكلمة الافتتاحية (2 دقيقة):**
- **Madam Chair, ladies and gentlemen, I stand here to propose/oppose the motion that…**
- أطروحة + حجتين + أداة بلاغية.

**الجولة 2 – الرد (1 دقيقة):**
- **My opponent has argued that… Admittedly, … However, …**

**الجولة 3 – الختام (1 دقيقة):**
- **To conclude, … I urge you to vote for/against the motion.**

## آداب المناظرة الرسمية
- خاطب رئيس الجلسة: **Madam/Mister Chair**.
- **The honourable speaker** بدل «هو».
- **Point of information?** = تطلب مقاطعة قصيرة بإذن.

💡 اللي بيكسب المناظرة مش الأعلى صوتًا، اللي ردّ على أقوى حجة عند الخصم.""",
"""## ইউনিটের দ্রুত রিভিউ
- অলংকারের কৌশল / ছাড় ও খণ্ডন / ভাষণ বিশ্লেষণ / যুক্তিমূলক প্রবন্ধ

## আজকের কাজ: পর্বভিত্তিক আনুষ্ঠানিক বিতর্ক
**প্রস্তাব: "This house believes that hotels should be judged by their staff, not their buildings."** (এই সংসদ মনে করে হোটেলের বিচার হওয়া উচিত কর্মীদের দিয়ে, ভবন দিয়ে নয়।)

**পর্ব ১ – উদ্বোধনী বক্তব্য (২ মিনিট):**
- **Madam Chair, ladies and gentlemen, I stand here to propose/oppose the motion that…**
- মূল বক্তব্য + দুটি যুক্তি + একটি অলংকারিক কৌশল।

**পর্ব ২ – জবাব (১ মিনিট):**
- **My opponent has argued that… Admittedly, … However, …**

**পর্ব ৩ – সমাপনী (১ মিনিট):**
- **To conclude, … I urge you to vote for/against the motion.**

## আনুষ্ঠানিক বিতর্কের রীতি
- সভাপতিকে সম্বোধন করুন: **Madam/Mister Chair**।
- «সে» না বলে **The honourable speaker**।
- **Point of information?** = অনুমতি নিয়ে সংক্ষিপ্ত বাধা চাওয়া।

💡 বিতর্কে জেতে সে নয় যে সবচেয়ে জোরে বলে, বরং সে যে প্রতিপক্ষের সবচেয়ে শক্ত যুক্তির জবাব দেয়। বাংলাদেশের স্কুল-কলেজের বিতর্ক প্রতিযোগিতার মতোই কাঠামো!""",
[('motion', 'القضية المطروحة', 'প্রস্তাব'), ('propose', 'يؤيد القضية', 'পক্ষে বলা'), ('oppose', 'يعارض', 'বিপক্ষে বলা'), ('chair', 'رئيس الجلسة', 'সভাপতি'), ('honourable', 'المحترم', 'মাননীয়'), ('point of information', 'طلب مقاطعة قصيرة', 'তথ্যসূচক বাধা'), ('urge', 'يحث', 'আহ্বান জানানো'), ('rebuttal', 'تفنيد', 'খণ্ডন'), ('closing speech', 'الكلمة الختامية', 'সমাপনী বক্তব্য'), ('vote', 'يصوّت', 'ভোট দেওয়া')],
[('Chair', 'The motion: hotels should be judged by their staff, not their buildings. First proposition.'), ('Proposer', 'Madam Chair, ladies and gentlemen, I stand here to propose the motion. A building impresses for a moment; a person is remembered for a lifetime.'), ('Opposer', 'Point of information?'), ('Proposer', 'Briefly.'), ('Opposer', 'Would the honourable speaker stay in a dirty building with friendly staff?'), ('Proposer', 'Admittedly, a building must be clean. However, cleanliness is itself the work of staff. I urge you to vote for the motion.')],
['Madam Chair, ladies and gentlemen, …', 'I stand here to propose the motion that…', 'My opponent has argued that…', 'Point of information?', 'The honourable speaker suggests…', 'I urge you to vote for the motion.'],
[mc('In a formal debate you address…', 'Madam/Mister Chair', 'Hey guys', 'Dear friend', why=('رئيس الجلسة.', 'সভাপতি।')),
 mc('"Point of information?" means…', 'asking to interrupt briefly', 'ending the debate', 'asking for the time', why=('طلب مقاطعة قصيرة.', 'সংক্ষিপ্ত বাধার অনুমতি।')),
 gap('I ___ you to vote against the motion.', ['urge'], why=('I urge you = أحثكم.', 'I urge you = আহ্বান জানাচ্ছি।')),
 mc('"I stand here to ___ the motion" (you are against it).', 'oppose', 'propose', 'impose', why=('oppose = يعارض.', 'oppose = বিপক্ষে।')),
 mc('Who usually wins a debate?', 'the side that answers the strongest opposing argument', 'the loudest side', 'the side that speaks fastest', why=('اللي رد على أقوى حجة.', 'যে শক্ততম যুক্তির জবাব দেয়।'))],
('speak', 'Debate the motion "Hotels should be judged by their staff, not their buildings": give a 2-minute opening speech, a 1-minute rebuttal using concession, and a 1-minute closing that urges a vote.',
 'ناظر في قضية «الفنادق لازم تتقيّم بموظفيها مش بمبانيها»: كلمة افتتاحية دقيقتين، ورد دقيقة فيه اعتراف وتفنيد، وختام دقيقة بتحث على التصويت.',
 '«হোটেলের বিচার কর্মী দিয়ে, ভবন দিয়ে নয়» প্রস্তাবে বিতর্ক করুন: ২ মিনিটের উদ্বোধনী বক্তব্য, ছাড়সহ ১ মিনিটের জবাব, আর ভোটের আহ্বান জানিয়ে ১ মিনিটের সমাপনী।')))
