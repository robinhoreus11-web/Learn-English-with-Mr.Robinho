# C2 lessons (original content): unit 5 (full professionalism).
from advanced_kit import L2, mc, gap

C2e = []
add = C2e.append

add(L2('C2.5.1', 'الرد على تقييم سلبي علني بمهنية', 'প্রকাশ্য নেতিবাচক রিভিউয়ের পেশাদার উত্তর', 'Public responses to complaints',
"""## هدف الدرس
أكتب رد علني على تقييم سلبي (Google / TripAdvisor) يحمي سمعة الفندق ويحترم الضيف.

## التقييم
**★☆☆☆☆ "Overpriced and disappointing." — The room smelled of smoke, breakfast ran out at 9:30 and nobody at reception seemed to care. Never again.**

## هيكل الرد (اللي بيقراه مش الضيف بس، كل الزباين الجايين)
1. **شكر واسم:** **Dear Mr. Lewis, thank you for taking the time to share your feedback.**
2. **اعتذار محدد (مش عام):** **We are genuinely sorry that your room was not up to our standards and that breakfast ran short.**
3. **فعل حقيقي:** **We have since introduced a deep-cleaning check for every room and extended breakfast service until 10:30.**
4. **من غير جدال أو تفاصيل خاصة:** ما تقولش رقم الأوضة أو «إنت اللي دخنت».
5. **دعوة للتواصل الخاص:** **I would welcome the chance to speak with you personally at gm@hotel.example.**
6. **توقيع باسم ومنصب.**

## أخطاء قاتلة
- رد دفاعي: **«This is not true.»**
- رد منسوخ لكل التقييمات.
- كشف بيانات الضيف.

💡 الرد العلني هو إعلان مجاني. القارئ المستقبلي بيحكم على **ردك** أكتر من التقييم نفسه.""",
"""## পাঠের লক্ষ্য
প্রকাশ্য নেতিবাচক রিভিউয়ের (Google / TripAdvisor) এমন উত্তর লিখতে পারব যা হোটেলের সুনাম রক্ষা করে আর অতিথিকে সম্মান দেখায়।

## রিভিউ
**★☆☆☆☆ "Overpriced and disappointing." — The room smelled of smoke, breakfast ran out at 9:30 and nobody at reception seemed to care. Never again.**

## উত্তরের কাঠামো (শুধু ওই অতিথি নয়, ভবিষ্যতের সব গ্রাহক পড়বেন)
1. **ধন্যবাদ ও নাম:** **Dear Mr. Lewis, thank you for taking the time to share your feedback.**
2. **নির্দিষ্ট ক্ষমা (সাধারণ নয়):** **We are genuinely sorry that your room was not up to our standards and that breakfast ran short.**
3. **বাস্তব পদক্ষেপ:** **We have since introduced a deep-cleaning check for every room and extended breakfast service until 10:30.**
4. **তর্ক বা ব্যক্তিগত তথ্য নয়:** রুম নম্বর বা «আপনিই ধূমপান করেছিলেন» বলবেন না।
5. **ব্যক্তিগত যোগাযোগের আমন্ত্রণ:** **I would welcome the chance to speak with you personally at gm@hotel.example.**
6. **নাম ও পদসহ স্বাক্ষর।**

## মারাত্মক ভুল
- আত্মরক্ষামূলক উত্তর: **«This is not true.»**
- সব রিভিউতে একই কপি-করা উত্তর।
- অতিথির তথ্য প্রকাশ।

💡 প্রকাশ্য উত্তর আসলে বিনামূল্যের বিজ্ঞাপন। ভবিষ্যতের পাঠক রিভিউয়ের চেয়ে **আপনার উত্তর** দিয়েই বেশি বিচার করেন।""",
[('review', 'تقييم', 'রিভিউ'), ('feedback', 'ملاحظات', 'মতামত'), ('genuinely', 'بصدق', 'সত্যিকারভাবে'), ('up to standard', 'بالمستوى المطلوب', 'মানসম্মত'), ('run short', 'يخلص / ينقص', 'কম পড়া'), ('defensive', 'دفاعي', 'আত্মরক্ষামূলক'), ('reputation', 'سمعة', 'সুনাম'), ('introduce', 'يُدخل (نظام)', 'চালু করা'), ('welcome the chance', 'يرحب بالفرصة', 'সুযোগকে স্বাগত জানানো'), ('confidential', 'سري', 'গোপন')],
[('Assistant', 'Should I reply: "This is not true, the room was clean when you arrived"?'), ('Manager', 'No. A defensive reply looks bad to every future guest.'), ('Assistant', 'So we apologise?'), ('Manager', 'Specifically. "We are genuinely sorry that your room was not up to our standards."'), ('Assistant', 'And then?'), ('Manager', 'Say what we have actually changed, invite him to contact me personally, and sign with my name and title. Never mention his room number.')],
['Thank you for taking the time to share your feedback.', 'We are genuinely sorry that…', 'We have since introduced…', 'I would welcome the chance to speak with you personally.', 'Kind regards, Sara Khan, General Manager', 'Your comments have been shared with our team.'],
[mc('Who really reads a public reply to a review?', 'all future guests', 'only the angry guest', 'nobody', why=('كل الزباين الجايين.', 'ভবিষ্যতের সব অতিথি।')),
 mc('Which apology is best?', 'We are genuinely sorry that breakfast ran out early.', 'Sorry for any problems.', 'This is not true.', why=('اعتذار محدد.', 'নির্দিষ্ট ক্ষমা।')),
 gap('We have ___ introduced a new cleaning check. (after the problem)', ['since'], why=('have since = من وقتها.', 'have since = তখন থেকে।')),
 mc('What must you NEVER include in a public reply?', "the guest's room number or private details", 'your name and title', 'a thank-you', why=('خصوصية الضيف.', 'অতিথির গোপনীয়তা।')),
 mc('A good public reply ends with…', 'an invitation to continue privately', 'an argument', 'a discount code for everyone', why=('دعوة للتواصل الخاص.', 'ব্যক্তিগত যোগাযোগের আমন্ত্রণ।'))],
('write', 'Write a public reply (90–110 words) to the one-star review above. Thank, apologise specifically, describe real changes, avoid private details, invite private contact and sign with your name and title.',
 'اكتب رد علني (90–110 كلمة) على تقييم النجمة الواحدة اللي فوق. اشكر، واعتذر بشكل محدد، واذكر تغييرات حقيقية، وما تذكرش تفاصيل خاصة، وادعُ لتواصل خاص، ووقّع باسمك ومنصبك.',
 'উপরের এক-তারা রিভিউয়ের একটি প্রকাশ্য উত্তর লিখুন (৯০–১১০ শব্দ)। ধন্যবাদ দিন, নির্দিষ্টভাবে ক্ষমা চান, বাস্তব পরিবর্তনের কথা বলুন, ব্যক্তিগত তথ্য দেবেন না, ব্যক্তিগত যোগাযোগের আমন্ত্রণ জানান, আর নাম ও পদসহ স্বাক্ষর করুন।')))

add(L2('C2.5.2', 'الوساطة في خلاف وإدارة محادثة صعبة', 'বিরোধে মধ্যস্থতা ও কঠিন আলাপ পরিচালনা', 'Mediation',
"""## هدف الدرس
أتوسّط بين طرفين مختلفين (زميلين أو ضيف وموظف) وأوصلهم لحل.

## خطوات الوساطة
1. **تهيئة الجو:** **Thank you both for agreeing to talk. The aim is to find a way forward, not to blame anyone.**
2. **كل طرف يتكلم بدوره:** **Rami, could you explain how you see it? Leila, you'll have your turn.**
3. **إعادة الصياغة بحياد (paraphrasing):** **So, if I understand correctly, you feel that…**
4. **فصل المشكلة عن الشخص:** **Let's focus on the schedule, not on personalities.**
5. **إيجاد أرضية مشتركة:** **It sounds as if you both want the shift to run smoothly.**
6. **حلول من الطرفين:** **What would a fair solution look like to you?**
7. **اتفاق واضح:** **So we've agreed that… Shall we review it in two weeks?**

## لغة محايدة
- بدل **«You always…»** → **«When this happened…»**
- بدل **«That's wrong»** → **«I can see why you'd feel that way.»**

💡 الوسيط ما بياخدش جنب. شغله إن كل طرف يحس إنه اتسمع.""",
"""## পাঠের লক্ষ্য
দুই বিরোধী পক্ষের (দুই সহকর্মী, বা অতিথি ও কর্মী) মধ্যে মধ্যস্থতা করে সমাধানে পৌঁছাতে পারব।

## মধ্যস্থতার ধাপ
1. **পরিবেশ তৈরি:** **Thank you both for agreeing to talk. The aim is to find a way forward, not to blame anyone.** = উদ্দেশ্য এগোনোর পথ খোঁজা, কাউকে দোষ দেওয়া নয়।
2. **পালা করে কথা:** **Rami, could you explain how you see it? Leila, you'll have your turn.**
3. **নিরপেক্ষভাবে নিজের ভাষায় বলা (paraphrasing):** **So, if I understand correctly, you feel that…**
4. **সমস্যা আর মানুষ আলাদা করা:** **Let's focus on the schedule, not on personalities.**
5. **মিলের জায়গা খোঁজা:** **It sounds as if you both want the shift to run smoothly.**
6. **দুই পক্ষ থেকেই সমাধান:** **What would a fair solution look like to you?**
7. **স্পষ্ট চুক্তি:** **So we've agreed that… Shall we review it in two weeks?**

## নিরপেক্ষ ভাষা
- **«You always…»**-এর বদলে → **«When this happened…»**
- **«That's wrong»**-এর বদলে → **«I can see why you'd feel that way.»** = বুঝতে পারছি কেন এমন লাগছে।

💡 মধ্যস্থতাকারী কোনো পক্ষ নেন না। তার কাজ হলো প্রত্যেকে যেন মনে করে তার কথা শোনা হয়েছে।""",
[('mediate', 'يتوسّط', 'মধ্যস্থতা করা'), ('way forward', 'طريق للأمام', 'এগোনোর পথ'), ('paraphrase', 'يعيد الصياغة', 'নিজের ভাষায় বলা'), ('common ground', 'أرضية مشتركة', 'মিলের জায়গা'), ('blame', 'يلوم', 'দোষ দেওয়া'), ('neutral', 'محايد', 'নিরপেক্ষ'), ('take sides', 'ينحاز', 'পক্ষ নেওয়া'), ('fair', 'عادل', 'ন্যায্য'), ('tension', 'توتر', 'উত্তেজনা'), ('review', 'يراجع', 'পর্যালোচনা করা')],
[('Supervisor', "Thank you both for agreeing to talk. The aim is to find a way forward, not to blame anyone. Rami, how do you see it?"), ('Rami', 'Leila always leaves the morning reports for me to finish.'), ('Supervisor', 'So, if I understand correctly, you feel the workload at handover is unfair. Leila, your turn.'), ('Leila', "The night shift is busy. I don't have time to finish them."), ('Supervisor', 'I can see why you would both feel frustrated. It sounds as if you both want handover to run smoothly. What would a fair solution look like?'), ('Rami', 'Maybe she finishes the arrivals list, and I do the rest?')],
["The aim is to find a way forward, not to blame anyone.", 'Could you explain how you see it?', 'So, if I understand correctly, you feel that…', "Let's focus on the schedule, not on personalities.", 'It sounds as if you both want…', 'What would a fair solution look like to you?'],
[mc('A mediator should…', 'stay neutral and not take sides', 'decide who is guilty', 'agree with the louder person', why=('محايد.', 'নিরপেক্ষ।')),
 mc('"So, if I understand correctly, you feel that…" is…', 'paraphrasing', 'blaming', 'ending the meeting', why=('إعادة صياغة.', 'নিজের ভাষায় আবার বলা।')),
 gap('It sounds as if you both want the same thing. That\'s our common ___.', ['ground'], why=('common ground.', 'common ground।')),
 mc('Which is more neutral?', 'When the report was late, …', 'You are always late.', 'You never do your job.', why=('وصف الموقف مش الشخص.', 'মানুষ নয়, পরিস্থিতির বর্ণনা।')),
 mc('A mediation should end with…', 'a clear agreement and a review date', 'a winner and a loser', 'nothing decided', why=('اتفاق واضح ومراجعة.', 'স্পষ্ট চুক্তি ও পর্যালোচনার দিন।'))],
('speak', 'Role-play a mediation between two colleagues who disagree about holiday dates during Eid. Use the seven steps: set the scene, turns, paraphrase, focus on the issue, common ground, solutions and agreement.',
 'مثّل وساطة بين زميلين مختلفين على أيام الإجازة في العيد. استخدم الخطوات السبعة: تهيئة الجو، والأدوار، وإعادة الصياغة، والتركيز على المشكلة، والأرضية المشتركة، والحلول، والاتفاق.',
 'ঈদের ছুটির দিন নিয়ে বিরোধে থাকা দুই সহকর্মীর মধ্যে মধ্যস্থতার রোল-প্লে করুন। সাতটি ধাপ ব্যবহার করুন: পরিবেশ, পালা, নিজের ভাষায় বলা, বিষয়ে মনোযোগ, মিলের জায়গা, সমাধান আর চুক্তি।')))

add(L2('C2.5.3', 'الملخص التنفيذي لمدير', 'ম্যানেজারের জন্য এক্সিকিউটিভ সামারি', 'Executive summaries',
"""## هدف الدرس
أكتب ملخص تنفيذي يخلي مدير مشغول يفهم ويقرر في دقيقة.

## القاعدة الذهبية: الخلاصة الأول (Bottom line up front)
المدير ممكن يقرأ أول سطرين بس. حط فيهم **القرار المطلوب**.

## الهيكل
1. **الغرض والتوصية:** **This report recommends replacing the hotel's booking system by June.**
2. **المشكلة باختصار:** **The current system causes an average of 12 double bookings a month.**
3. **الخيارات:** Option A / Option B مع التكلفة.
4. **التوصية والسبب:** **Option B is recommended because it pays for itself within 14 months.**
5. **الخطوات التالية:** **Approval is needed by 15 March.**

## أسلوب الكتابة
- جمل قصيرة، وأرقام محددة، وكلمات قوية.
- **nominalisation** باعتدال: **The implementation will take six weeks.**
- نقاط (bullets) للخيارات.
- ممنوع: الحشو، والمقدمات الطويلة، والتفاصيل التقنية (تتحط في ملحق).

💡 اختبار الدقيقة الواحدة: لو المدير قرا 60 ثانية بس، هل يعرف **إيه المطلوب منه، وليه، وإمتى**؟""",
"""## পাঠের লক্ষ্য
এমন এক্সিকিউটিভ সামারি লিখতে পারব যা পড়ে ব্যস্ত ম্যানেজার এক মিনিটে বুঝে সিদ্ধান্ত নিতে পারেন।

## সোনালি নিয়ম: মূল কথা আগে (Bottom line up front)
ম্যানেজার হয়তো শুধু প্রথম দুই লাইন পড়বেন। সেখানে **কী সিদ্ধান্ত চাই** তা লিখুন।

## কাঠামো
1. **উদ্দেশ্য ও সুপারিশ:** **This report recommends replacing the hotel's booking system by June.**
2. **সংক্ষেপে সমস্যা:** **The current system causes an average of 12 double bookings a month.**
3. **বিকল্প:** খরচসহ Option A / Option B।
4. **সুপারিশ ও কারণ:** **Option B is recommended because it pays for itself within 14 months.** = ১৪ মাসে খরচ উঠে আসবে।
5. **পরের ধাপ:** **Approval is needed by 15 March.**

## লেখার ধরন
- ছোট বাক্য, নির্দিষ্ট সংখ্যা, জোরালো শব্দ।
- পরিমিত **nominalisation**: **The implementation will take six weeks.**
- বিকল্পগুলোর জন্য বুলেট পয়েন্ট।
- বাদ দিন: অপ্রয়োজনীয় কথা, লম্বা ভূমিকা, কারিগরি বিবরণ (সেগুলো পরিশিষ্টে)।

💡 এক মিনিটের পরীক্ষা: ম্যানেজার শুধু ৬০ সেকেন্ড পড়লে কি জানবেন **তাঁর কাছে কী চাওয়া হচ্ছে, কেন আর কবের মধ্যে**?""",
[('executive summary', 'ملخص تنفيذي', 'এক্সিকিউটিভ সামারি'), ('recommend', 'يوصي', 'সুপারিশ করা'), ('bottom line', 'الخلاصة', 'মূল কথা'), ('option', 'خيار', 'বিকল্প'), ('pay for itself', 'يغطي تكلفته', 'নিজের খরচ তুলে আনা'), ('approval', 'موافقة', 'অনুমোদন'), ('implementation', 'تنفيذ', 'বাস্তবায়ন'), ('appendix', 'ملحق', 'পরিশিষ্ট'), ('double booking', 'حجز مزدوج', 'একই রুম দুবার বুক হওয়া'), ('concise', 'موجز', 'সংক্ষিপ্ত')],
[('GM', 'I have two minutes. What do you need from me?'), ('Revenue manager', 'Approval to replace the booking system by June.'), ('GM', 'Why?'), ('Revenue manager', 'We average twelve double bookings a month. Each one costs us a free night and a bad review.'), ('GM', 'Options?'), ('Revenue manager', 'Option B costs more at first, but it pays for itself within fourteen months. I need your approval by the 15th of March. The technical details are in the appendix.')],
['This report recommends…', 'The current system causes…', 'Option B is recommended because…', 'It pays for itself within 14 months.', 'Approval is needed by 15 March.', 'Technical details are in the appendix.'],
[mc('What goes in the first two lines?', 'the recommendation / decision needed', 'the history of the company', 'a long introduction', why=('القرار المطلوب.', 'কী সিদ্ধান্ত দরকার।')),
 mc('Where should technical details go?', 'in an appendix', 'in the first paragraph', 'nowhere at all', why=('في ملحق.', 'পরিশিষ্টে।')),
 gap('The new system will pay ___ itself within a year.', ['for'], why=('pay for itself.', 'pay for itself।')),
 mc('Which sentence is best for an executive summary?', 'The current system causes 12 double bookings a month.', 'There are sometimes some problems with bookings.', 'Many people have said many things.', why=('رقم محدد.', 'নির্দিষ্ট সংখ্যা।')),
 mc('"Bottom line up front" means…', 'start with the main conclusion', 'put numbers at the bottom', 'write the summary last', why=('الخلاصة الأول.', 'মূল কথা আগে।'))],
('write', 'Write an executive summary (120–150 words) for your manager recommending one change at your workplace. Put the recommendation first, give the problem with a number, two options, your choice with a reason and a deadline.',
 'اكتب ملخص تنفيذي (120–150 كلمة) لمديرك بتوصي فيه بتغيير واحد في شغلك. حط التوصية الأول، والمشكلة برقم، وخيارين، واختيارك بسبب، وموعد نهائي.',
 'আপনার কর্মস্থলে একটি পরিবর্তনের সুপারিশ করে ম্যানেজারের জন্য এক্সিকিউটিভ সামারি লিখুন (১২০–১৫০ শব্দ)। সুপারিশ সবার আগে, সংখ্যাসহ সমস্যা, দুটি বিকল্প, কারণসহ আপনার পছন্দ আর একটি সময়সীমা দিন।')))

add(L2('C2.5.4', 'فهم المقابلات والبودكاست غير المكتوبة', 'স্ক্রিপ্ট ছাড়া সাক্ষাৎকার ও পডকাস্ট বোঝা', 'Unscripted interviews',
"""## هدف الدرس
أفهم مقابلات وبودكاست حقيقية مش مكتوبة: فيها تردد، وتصحيح ذاتي، وخروج عن الموضوع، ورأي ضمني.

## سمات الكلام غير المكتوب
- **تردد وحشو:** **um, er, you know, sort of, like**
- **بداية خاطئة وتصحيح:** **We were — well, I was — the first to…**
- **استطراد ثم رجوع:** **…but that's another story. Anyway, where was I?**
- **تحوّط (hedging):** **I'd say… / to some extent / more or less**
- **إشارة للرأي الحقيقي:** **To be perfectly honest…** / **Between you and me…**

## مهارات الاستماع المتقدمة
1. **اسمع للفكرة الرئيسية** قبل التفاصيل.
2. **التقط النبرة:** حماس؟ تشكك؟ سخرية؟
3. **ميّز الحقيقة من الرأي:** **The figures show…** ≠ **I reckon…**
4. **لاحظ اللي ما اتقالش:** المذيع سأل عن الأسعار والضيف غيّر الموضوع = ليه؟

💡 لما الضيف يقول **«That's a great question»** وبعدين يتكلم كتير من غير إجابة، غالبًا بيتهرب.""",
"""## পাঠের লক্ষ্য
স্ক্রিপ্ট ছাড়া আসল সাক্ষাৎকার ও পডকাস্ট বুঝতে পারব: দ্বিধা, নিজেকে শুধরে নেওয়া, প্রসঙ্গের বাইরে যাওয়া আর না-বলা মত।

## স্ক্রিপ্টহীন কথার বৈশিষ্ট্য
- **দ্বিধা ও ফাঁকা শব্দ:** **um, er, you know, sort of, like**
- **ভুল শুরু ও শুধরে নেওয়া:** **We were — well, I was — the first to…**
- **প্রসঙ্গান্তর ও ফেরা:** **…but that's another story. Anyway, where was I?** = যাক, কোথায় ছিলাম?
- **সতর্ক কথা (hedging):** **I'd say… / to some extent / more or less**
- **আসল মতের সংকেত:** **To be perfectly honest…** / **Between you and me…** (আমাদের মধ্যেই থাক…)

## উচ্চস্তরের শোনার দক্ষতা
1. খুঁটিনাটির আগে **মূল ভাব** শুনুন।
2. **সুর** ধরুন: উৎসাহ? সন্দেহ? ব্যঙ্গ?
3. **তথ্য আর মত আলাদা করুন:** **The figures show…** ≠ **I reckon…** (আমার মনে হয়…)
4. **যা বলা হয়নি তা লক্ষ করুন:** উপস্থাপক দাম নিয়ে প্রশ্ন করলেন আর অতিথি প্রসঙ্গ বদলালেন = কেন?

💡 অতিথি যখন **«That's a great question»** বলে অনেক কথা বলেন কিন্তু উত্তর দেন না, সাধারণত তিনি এড়িয়ে যাচ্ছেন।""",
[('unscripted', 'غير مكتوب مسبقًا', 'স্ক্রিপ্ট ছাড়া'), ('hesitation', 'تردد', 'দ্বিধা'), ('digression', 'استطراد', 'প্রসঙ্গান্তর'), ('hedge', 'يتحوّط في الكلام', 'সতর্কভাবে বলা'), ('reckon', 'يعتقد (عامية)', 'মনে করা (ঘরোয়া)'), ('to some extent', 'إلى حد ما', 'কিছুটা'), ('between you and me', 'بيني وبينك', 'আমাদের মধ্যেই থাক'), ('evade', 'يتهرب', 'এড়িয়ে যাওয়া'), ('host', 'مقدم البرنامج', 'উপস্থাপক'), ('where was I', 'كنت بقول إيه', 'কোথায় ছিলাম')],
[('Host', 'So, are hotel prices in the city going to keep rising?'), ('Guest', "That's a great question. Um, you know, we were — well, I was — one of the first to open a boutique hotel here, back in 2010."), ('Host', 'Right, but prices?'), ('Guest', "Sure. I'd say, to some extent, they will. The figures show demand is up 20%, but between you and me, I reckon some hotels are, sort of, pushing it too far."), ('Host', 'Pushing it too far?'), ('Guest', "Charging more than the experience is worth. Anyway, that's another story. Where was I?")],
['We were — well, I was — the first.', "I'd say, to some extent…", 'The figures show…', 'Between you and me, …', "Anyway, that's another story.", 'Where was I?'],
[mc('"We were — well, I was — the first" is an example of…', 'self-correction', 'a formal greeting', 'a statistic', why=('تصحيح ذاتي.', 'নিজেকে শুধরে নেওয়া।')),
 mc('"The figures show demand is up 20%" is…', 'a fact', 'an opinion', 'a joke', why=('حقيقة برقم.', 'সংখ্যাসহ তথ্য।')),
 mc('"I reckon some hotels charge too much" is…', 'an opinion', 'a fact', 'a question', why=('رأي.', 'মত।')),
 gap('"Anyway, that\'s another ___." (ending a digression)', ['story'], why=("that's another story.", "that's another story।")),
 mc('When a guest says "Great question" and then talks without answering, they are probably…', 'evading the question', 'very confused', 'reading a script', why=('بيتهرب.', 'এড়িয়ে যাচ্ছেন।'))],
('speak', 'Listen to the dialogue with the text hidden. Summarise the guest\'s main point, separate one fact from one opinion, and explain what the guest seems to avoid saying.',
 'اسمع الحوار والنص مخفي. لخّص النقطة الرئيسية للضيف، وفرّق بين حقيقة ورأي، واشرح الضيف شكله بيتجنب يقول إيه.',
 'লেখা লুকিয়ে সংলাপটি শুনুন। অতিথির মূল কথা সংক্ষেপে বলুন, একটি তথ্য আর একটি মত আলাদা করুন, আর অতিথি কী বলা এড়িয়ে যাচ্ছেন বলে মনে হয় তা ব্যাখ্যা করুন।')))

add(L2('C2.5.5', 'مراجعة الوحدة 5 + تحدّث: اجتماع أزمة', 'ইউনিট ৫ রিভিউ + কথা বলা: সংকটকালীন মিটিং', 'Review: a crisis meeting',
"""## مراجعة سريعة للوحدة
- الرد العلني / الوساطة / الملخص التنفيذي / فهم الكلام غير المكتوب

## مهمة اليوم: اجتماع أزمة
**الموقف:** 40 ضيف عندهم تسمم غذائي بعد بوفيه حفلة. فيه فيديو على السوشيال ميديا، والصحافة بتتصل، وفيه حفلة كبيرة بكرة.

إنت مدير الاجتماع. لازم تخرج بقرارات في 5 دقايق.

**1. افتح بحزم وهدوء:** **We have a serious situation. Our priorities, in order, are: guests' health, the facts, then communication.**
**2. اجمع الحقائق:** **What do we know for certain? What don't we know yet?**
**3. وزّع المهام:** **Hassan, you'll liaise with the hospital. Mira, draft a holding statement.**
**4. بيان مؤقت للإعلام:** **We are aware of the situation and are working closely with the health authorities. Our guests' wellbeing is our first priority.**
**5. القرار عن بكرة:** **Given the uncertainty, I propose we postpone the event. Any objections?**
**6. الختام:** **We meet again at 6 p.m. Until then, no one speaks to the press except Mira.**

💡 في الأزمة: **حقائق قبل آراء، وناس قبل سمعة، وصوت واحد للإعلام**.""",
"""## ইউনিটের দ্রুত রিভিউ
- প্রকাশ্য উত্তর / মধ্যস্থতা / এক্সিকিউটিভ সামারি / স্ক্রিপ্টহীন কথা বোঝা

## আজকের কাজ: সংকটকালীন মিটিং
**পরিস্থিতি:** একটি পার্টির বুফে খাওয়ার পর ৪০ জন অতিথির খাদ্যে বিষক্রিয়া। সোশ্যাল মিডিয়ায় ভিডিও ছড়িয়েছে, সাংবাদিকরা ফোন করছেন, আর আগামীকাল একটি বড় অনুষ্ঠান আছে।

আপনি মিটিং পরিচালনা করছেন। ৫ মিনিটে সিদ্ধান্ত নিয়ে বেরোতে হবে।

**১. দৃঢ় ও শান্তভাবে শুরু:** **We have a serious situation. Our priorities, in order, are: guests' health, the facts, then communication.**
**২. তথ্য সংগ্রহ:** **What do we know for certain? What don't we know yet?**
**৩. কাজ ভাগ:** **Hassan, you'll liaise with the hospital. Mira, draft a holding statement.** (liaise = সমন্বয় করা)
**৪. গণমাধ্যমের জন্য অন্তর্বর্তী বিবৃতি:** **We are aware of the situation and are working closely with the health authorities. Our guests' wellbeing is our first priority.**
**৫. আগামীকালের সিদ্ধান্ত:** **Given the uncertainty, I propose we postpone the event. Any objections?**
**৬. সমাপ্তি:** **We meet again at 6 p.m. Until then, no one speaks to the press except Mira.**

💡 সংকটে: **মতের আগে তথ্য, সুনামের আগে মানুষ, আর গণমাধ্যমের জন্য একটিই কণ্ঠ**।""",
[('crisis', 'أزمة', 'সংকট'), ('priority', 'أولوية', 'অগ্রাধিকার'), ('liaise with', 'ينسّق مع', 'সমন্বয় করা'), ('holding statement', 'بيان مؤقت', 'অন্তর্বর্তী বিবৃতি'), ('authorities', 'السلطات', 'কর্তৃপক্ষ'), ('wellbeing', 'سلامة / رفاهية', 'সুস্থতা'), ('given', 'نظرًا لـ', 'বিবেচনায়'), ('uncertainty', 'عدم اليقين', 'অনিশ্চয়তা'), ('postpone', 'يؤجل', 'স্থগিত করা'), ('the press', 'الصحافة', 'সংবাদমাধ্যম')],
[('GM', "We have a serious situation. Our priorities, in order: guests' health, the facts, then communication. What do we know for certain?"), ('Chef', 'Forty guests are unwell. All of them ate the seafood. We have kept samples.'), ('GM', "Good. Hassan, you'll liaise with the hospital. Mira, draft a holding statement for the press."), ('Mira', '"We are aware of the situation and are working closely with the health authorities. Our guests\' wellbeing is our first priority."'), ('GM', 'Approved. Given the uncertainty, I propose we postpone tomorrow\'s event. Any objections?'), ('GM', 'None. We meet again at six. Until then, no one speaks to the press except Mira.')],
["Our priorities, in order, are…", 'What do we know for certain?', "You'll liaise with the hospital.", 'We are working closely with the health authorities.', 'Given the uncertainty, I propose we postpone the event.', 'No one speaks to the press except Mira.'],
[mc('In a crisis, what comes first?', "people's health and safety", 'the hotel\'s reputation', 'social media', why=('الناس قبل السمعة.', 'সুনামের আগে মানুষ।')),
 mc('A "holding statement" is…', 'a short first message to the media until more is known', 'a final report', 'a hotel brochure', why=('بيان مؤقت.', 'অন্তর্বর্তী বিবৃতি।')),
 gap('Hassan will ___ with the hospital. (coordinate)', ['liaise'], why=('liaise with = ينسّق.', 'liaise with = সমন্বয় করা।')),
 mc('"Given the uncertainty, I propose we postpone" means…', 'because we are not sure, let\'s delay it', 'we are certain, so continue', 'cancel the hotel', why=('نظرًا لعدم اليقين نؤجل.', 'অনিশ্চয়তার কারণে স্থগিত।')),
 mc('Why should only one person speak to the press?', 'to give one clear, consistent message', 'because others are lazy', 'to save time on lunch', why=('صوت واحد.', 'একটিই স্পষ্ট বার্তা।'))],
('speak', 'Chair the crisis meeting for five minutes: state priorities, separate facts from unknowns, assign two tasks, read a holding statement, make one decision and close with the next meeting time.',
 'أدِر اجتماع الأزمة 5 دقايق: قول الأولويات، وفرّق الحقائق عن المجهول، ووزّع مهمتين، واقرأ بيان مؤقت، وخد قرار، واقفل بموعد الاجتماع الجاي.',
 'পাঁচ মিনিট সংকটকালীন মিটিং পরিচালনা করুন: অগ্রাধিকার বলুন, তথ্য আর অজানা আলাদা করুন, দুটি কাজ ভাগ করে দিন, একটি অন্তর্বর্তী বিবৃতি পড়ুন, একটি সিদ্ধান্ত নিন আর পরের মিটিংয়ের সময় বলে শেষ করুন।')))
