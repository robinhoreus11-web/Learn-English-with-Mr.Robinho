# Life Topics v15 · Topic 2: health and the doctor. Our own sentences, dialogues and stories.
# This is language practice, not medical advice.

HEALTH = dict(id='health', icon='🩺', ar='الصحة والمستشفى', en='Health & the doctor', bn='স্বাস্থ্য ও ডাক্তার',
 why='تعرف تحجز عند الدكتور، وتوصف اللي حاسس بيه، وتشتري الدوا من الصيدلية.',
 subs=[
 dict(id='d-appt', ar='الحجز عند الدكتور', en='Making an appointment', bn='ডাক্তারের অ্যাপয়েন্টমেন্ট', lv='A2',
  exprs='''
I'd like to make an appointment. | عايز أحجز ميعاد | I'd like to make an appointment with Dr Malik, please. | phone
I'd like to see a doctor. | عايز أكشف عند دكتور | I don't feel well. I'd like to see a doctor today. | phone
Is the doctor available today? | الدكتور موجود النهارده؟ | Is the doctor available today, or is he fully booked? | phone
What's the earliest appointment? | إيه أقرب ميعاد؟ | What's the earliest appointment you have? | phone
Do you have anything this afternoon? | عندكم حاجة النهارده بعد الضهر؟ | Do you have anything this afternoon, after four? | phone
It's urgent. | الموضوع مستعجل | Please, it's urgent. My son has a high fever. | phone
Is it an emergency? | هل هي حالة طوارئ؟ | Is it an emergency, or can it wait until tomorrow? | phone
Are you a new patient? | انت مريض جديد عندنا؟ | Are you a new patient, or have you been here before? | phone
Can I have your date of birth? | ممكن تاريخ ميلادك؟ | Can I have your date of birth, please? | phone
Do you have health insurance? | عندك تأمين صحي؟ | Do you have health insurance? Please bring the card. | clinic
a general check-up | كشف عام | I'd like a general check-up. I haven't had one for years. | phone
a follow-up appointment | ميعاد متابعة | The doctor wants a follow-up appointment next week. | clinic
reschedule my appointment | أغيّر ميعادي | I need to reschedule my appointment to Thursday. | phone
cancel my appointment | ألغي الميعاد | I'm sorry, I have to cancel my appointment. | phone
Please arrive ten minutes early. | تعالى قبل الميعاد بعشر دقايق | Please arrive ten minutes early to fill in the forms. | clinic
I have an appointment at 3. | عندي ميعاد الساعة 3 | Hello, I have an appointment at 3 with Dr Malik. | clinic
Please take a seat. | اتفضل استريّح | Please take a seat. The doctor will see you soon. | clinic
The doctor will see you now. | الدكتور هيشوفك دلوقتي | Mr Saeed? The doctor will see you now. | clinic
the waiting room | صالة الانتظار | Please wait in the waiting room. | clinic
What seems to be the problem? | المشكلة إيه؟ | Good morning. What seems to be the problem? | doctor
How long have you had it? | بقالك قد إيه كده؟ | How long have you had this pain? | doctor
Let me take your temperature. | خليني أقيس حرارتك | Let me take your temperature first. | doctor
I'll check your blood pressure. | هقيس الضغط | Roll up your sleeve. I'll check your blood pressure. | doctor
Take a deep breath. | خد نفس عميق | Take a deep breath… and breathe out. | doctor
It's nothing serious. | مفيش حاجة خطيرة | Don't worry, it's nothing serious. | doctor
I'll write you a prescription. | هكتبلك روشتة | I'll write you a prescription for some antibiotics. | doctor
You need some rest. | محتاج ترتاح | You need some rest and lots of water. | doctor
Come back if it gets worse. | ارجع لو الحالة ساءت | Come back if it gets worse after three days. | doctor
a blood test | تحليل دم | We need to do a blood test, just to be sure. | doctor
a sick note | إجازة مرضية (ورقة) | Can I have a sick note for my work? | doctor
see a specialist | يروح لدكتور متخصص | I'll refer you to see a specialist. | doctor
I'm allergic to… | عندي حساسية من… | I'm allergic to penicillin. | doctor
Are you taking any medication? | بتاخد أي أدوية؟ | Are you taking any medication at the moment? | doctor
the clinic opening hours | مواعيد العيادة | What are the clinic opening hours on Friday? | phone
walk-in | من غير ميعاد | Do you take walk-in patients? | clinic
''',
  words='''
appointment | /əˈpɔɪntmənt/ | أ-بوينت-منت | ميعاد | phone
clinic | /ˈklɪnɪk/ | كلِي-نِك | عيادة | clinic
patient | /ˈpeɪʃənt/ | بيه-شنت | مريض | clinic
receptionist | /rɪˈsepʃənɪst/ | ري-سِب-شَ-نِست | موظف الاستقبال | clinic
insurance | /ɪnˈʃʊərəns/ | إن-شو-رانس | تأمين | clinic
emergency | /ɪˈmɜːrdʒənsi/ | إي-مِر-جن-سي | طوارئ | phone
urgent | /ˈɜːrdʒənt/ | إر-جنت | مستعجل | phone
check-up | /ˈtʃek ʌp/ | تشِك آب | كشف عام | phone
prescription | /prɪˈskrɪpʃən/ | بري-سكرِب-شن | روشتة | doctor
temperature | /ˈtemprətʃər/ | تِم-برا-تشر | درجة الحرارة | doctor
blood pressure | /blʌd ˈpreʃər/ | بلاد بري-شر | ضغط الدم | doctor
specialist | /ˈspeʃəlɪst/ | سبي-شا-لِست | أخصائي | doctor
nurse | /nɜːrs/ | نِرس | ممرضة | clinic
examine | /ɪɡˈzæmɪn/ | إج-زا-مِن | يكشف على | doctor
diagnosis | /ˌdaɪəɡˈnəʊsɪs/ | داي-اج-نو-سِس | التشخيص | doctor
treatment | /ˈtriːtmənt/ | تريت-منت | العلاج | doctor
allergic | /əˈlɜːrdʒɪk/ | أ-لِر-جِك | عنده حساسية | doctor
medication | /ˌmedɪˈkeɪʃən/ | مِ-دي-كيه-شن | أدوية | doctor
reschedule | /ˌriːˈʃedjuːl/ | ري-شِد-يول | يغيّر الميعاد | phone
available | /əˈveɪləbəl/ | أ-ڤيه-لا-بل | موجود / فاضي | phone
''',
  dialogue='''
R: Good morning, Green Clinic. How can I help you?
P: Hi. I'd like to make an appointment with a doctor, please.
R: Of course. Are you a new patient?
P: Yes, I am. It's a bit urgent. I've had a sore throat and a fever since Monday.
R: I see. What's the earliest you can come? We have something at 4:15 this afternoon.
P: 4:15 is perfect.
R: Can I have your full name and date of birth?
P: Yusuf Karim, the 3rd of May, 1995.
R: Thank you. Do you have health insurance?
P: Yes, I'll bring the card.
R: Great. Please arrive ten minutes early to fill in a form.
P: Thank you so much. See you this afternoon.
''',
  story=('da-dog-doctor', 'A2', 'The dog who made an appointment', 'الكلب اللي حجز عند الدكتور', 'যে কুকুর অ্যাপয়েন্টমেন্ট নিল', [
   's: Max is a big brown dog. One morning, he picks up the phone and calls the clinic.',
   'q: What is Max? | dog | Max is a dog. A big brown dog.',
   'q: Who does Max call? | clinic/doctor | He calls the clinic.',
   's: The receptionist says, "Green Clinic, how can I help you?" Max says, "Woof. I\'d like to make an appointment."',
   'q: What does Max want? | appointment | He wants to make an appointment.',
   's: "What seems to be the problem?" Max says, "My owner, Ali, is sick. He has a fever, and he is too tired to call."',
   'q: Is Max sick? | no | No, Max isn\'t sick. His owner, Ali, is sick.',
   'q: What does Ali have? | fever/tired | He has a fever, and he is very tired.',
   's: The receptionist laughs. "The earliest appointment is at ten. Is that OK?" Max says, "Woof! Perfect."',
   'q: What time is the appointment? | ten/10 | It\'s at ten o\'clock.',
   's: At ten, Max and Ali walk into the clinic. The doctor says to Ali, "You need some rest." And to Max: "Good dog!"',
   'q: What does Ali need? | rest | He needs some rest.',
   'q: What does the doctor say to Max? | good dog | "Good dog!"',
  ], 'Ali tells the story', 'I am Ali. Last week I was sick. I had a fever and I was too tired to call the doctor. So my dog, Max, called the clinic and made an appointment for me at ten! We walked to the clinic together. The doctor told me to rest, and she told Max he was a good dog.'),
  talk='calling a clinic to make, change or cancel a doctor\'s appointment; giving name, date of birth, insurance; at the reception desk',
  task='Call a clinic. Say what\'s wrong in one sentence, ask for the earliest appointment, and give your name and date of birth.'),

 dict(id='d-sympt', ar='وصف الأعراض والمرض', en='Describing symptoms', bn='উপসর্গ বর্ণনা', lv='B1',
  exprs='''
I don't feel well. | أنا تعبان / مش مظبوط | I don't feel well today. I'm going home. | general
I feel sick. | حاسس إني هرجّع / تعبان | I feel sick after that fish. | stomach
I have a headache. | عندي صداع | I have a terrible headache. | pain
I have a sore throat. | زوري واجعني | I have a sore throat, and it hurts when I swallow. | cold
I have a runny nose. | مناخيري بتسيل | I have a runny nose and I keep sneezing. | cold
I have a blocked nose. | مناخيري مسدودة | I can't breathe well. I have a blocked nose. | cold
I have a cough. | عندي كحة | I've had a dry cough for a week. | cold
I have a high temperature / a fever. | عندي حرارة / سخونية | My daughter has a high temperature. | cold
I have a stomach ache. | بطني واجعاني | I have a stomach ache after lunch. | stomach
I've been throwing up. | بقالي بارجّع | I've been throwing up since last night. | stomach
I feel dizzy. | حاسس بدوخة | I feel dizzy when I stand up. | general
I'm exhausted all the time. | أنا مرهق طول الوقت | I sleep eight hours, but I'm exhausted all the time. | general
My back hurts. | ضهري واجعني | My back hurts when I lift heavy bags. | pain
It hurts here. | بيوجعني هنا | It hurts here, on the right side. | pain
a sharp pain | ألم حاد | I have a sharp pain in my chest. | pain
a dull pain | ألم خفيف مستمر | It's a dull pain, not very strong. | pain
It comes and goes. | بييجي ويروح | The pain comes and goes. | pain
It's getting worse. | بيزيد / حالته بتسوء | My cough is getting worse every day. | general
since Monday / for three days | من يوم الاتنين / بقاله 3 أيام | I've had this rash for three days. | general
I can't sleep. | مش عارف أنام | I can't sleep because of the pain. | general
I've lost my appetite. | نفسي مسدودة عن الأكل | I've lost my appetite. I don't want to eat. | stomach
I think I've caught a cold. | شكلي خدت برد | I think I've caught a cold. | cold
I've got the flu. | عندي إنفلونزا | I've got the flu, so I can't come to work. | cold
I hurt my ankle. | اتعورت في كاحلي | I hurt my ankle playing football. | injury
I twisted my ankle. | التوى كاحلي | I twisted my ankle on the stairs. | injury
I cut my finger. | جرحت صباعي | I cut my finger while I was cooking. | injury
It's swollen. | وارم | My knee is swollen and red. | injury
I have a rash. | عندي طفح جلدي | I have a rash on my arm. It's itchy. | skin
It's itchy. | بيهرشني | The rash is very itchy. | skin
I have high blood pressure. | عندي ضغط عالي | My father has high blood pressure. | general
I'm allergic to… | عندي حساسية من… | I'm allergic to nuts. | general
Get well soon! | ألف سلامة! | You have the flu? Get well soon! | general
I hope you feel better. | أتمنى تبقى أحسن | Stay home today. I hope you feel better. | general
I'm on the mend. | بدأت أتحسن | I was sick last week, but I'm on the mend now. | general
take a day off sick | ياخد يوم إجازة مرضي | I had to take a day off sick yesterday. | general
''',
  words='''
symptom | /ˈsɪmptəm/ | سِمب-تم | عَرَض | general
headache | /ˈhedeɪk/ | هِد-إيك | صداع | pain
cough | /kɒf/ | كوف | كحة | cold
sneeze | /sniːz/ | سنيز | يعطس | cold
fever | /ˈfiːvər/ | في-ڤر | سخونية | cold
sore | /sɔːr/ | سور | ملتهب / بيوجع | cold
flu | /fluː/ | فلو | إنفلونزا | cold
dizzy | /ˈdɪzi/ | دِي-زي | دايخ | general
nausea | /ˈnɔːziə/ | نو-زيا | غثيان | stomach
vomit | /ˈvɒmɪt/ | ڤو-مِت | يرجّع | stomach
diarrhoea | /ˌdaɪəˈrɪə/ | داي-أ-ريا | إسهال | stomach
injury | /ˈɪndʒəri/ | إن-جا-ري | إصابة | injury
bruise | /bruːz/ | برووز | كدمة | injury
swollen | /ˈswəʊlən/ | سوو-لن | وارم | injury
rash | /ræʃ/ | راش | طفح جلدي | skin
itchy | /ˈɪtʃi/ | إي-تشي | بيهرش | skin
infection | /ɪnˈfekʃən/ | إن-فِك-شن | عدوى / التهاب | general
painful | /ˈpeɪnfəl/ | بين-فل | بيوجع | pain
chest | /tʃest/ | تشِست | الصدر | pain
stomach | /ˈstʌmək/ | ستا-مك | المعدة / البطن (ch = ك) | stomach
''',
  dialogue='''
D: Good morning. Please sit down. What seems to be the problem?
P: I don't feel well. I have a bad headache and a sore throat.
D: I see. How long have you had these symptoms?
P: Since Saturday. And last night I had a high temperature.
D: Do you have a cough or a runny nose?
P: Yes, a dry cough. And I feel very tired. I can't sleep.
D: Let me take your temperature… It's 38.5. Open your mouth, please. Say "ah".
P: Ah. Is it serious?
D: No, it's nothing serious. I think it's the flu. Are you allergic to any medicine?
P: No, I'm not.
D: I'll write you a prescription. Drink lots of water and get some rest. Come back if it gets worse.
P: Thank you, doctor. Can I have a sick note for work?
''',
  story=('ds-singing-cough', 'B1', 'The cough that sang', 'الكحة اللي بتغني', 'যে কাশি গান গাইত', [
   's: Rami is a singer. Tonight he has a big concert, but this morning he has a terrible cough.',
   'q: What is Rami\'s job? | singer | He is a singer.',
   'q: What does he have this morning? | cough | He has a terrible cough.',
   's: He goes to the doctor. "I don\'t feel well. I have a cough and a sore throat, and I can\'t sing."',
   'q: Can Rami sing? | no/can\'t | No, he can\'t sing. He has a sore throat.',
   's: The doctor listens to his chest. "Take a deep breath." Rami breathes in and… coughs a beautiful high note!',
   'q: What happens when he coughs? | note/sing/high | He coughs a beautiful high note, like a song!',
   's: The doctor laughs. "It\'s nothing serious. It\'s just a cold. You need hot tea with honey and some rest."',
   'q: Is it serious? | no/nothing | No, it\'s nothing serious. It\'s just a cold.',
   'q: What does he need? | tea/honey/rest | He needs hot tea with honey and some rest.',
   's: Rami rests all afternoon and drinks five cups of tea. At night, his voice comes back. The concert is a big success.',
   'q: How many cups of tea does he drink? | five/5 | He drinks five cups of tea.',
   'q: Is the concert good? | yes/success | Yes, it\'s a big success!',
  ], 'The doctor tells the story', 'This morning a singer came to my clinic. He had a cough and a sore throat, and he had a big concert at night. When I asked him to take a deep breath, he coughed a beautiful high note! It was only a cold, so I told him to rest and drink hot tea with honey. I heard his concert was a big success.'),
  talk='at the doctor: the student describes symptoms (pain, fever, cough, stomach), how long, how bad; the doctor asks questions and gives simple advice. Language practice only, not medical advice',
  task='Tell the doctor what\'s wrong: say two symptoms, since when, and how bad the pain is.'),

 dict(id='d-pharm', ar='الصيدلية', en='At the pharmacy', bn='ফার্মেসিতে', lv='A2',
  exprs='''
Do you have something for…? | عندك حاجة لـ…؟ | Do you have something for a headache? | ask
I need something for a cold. | محتاج حاجة للبرد | I need something for a cold and a sore throat. | ask
Can I get this without a prescription? | ينفع أخده من غير روشتة؟ | Can I get this without a prescription? | ask
I'd like to pick up my prescription. | جاي آخد الدوا بتاع الروشتة | Hi, I'd like to pick up my prescription. The name is Khan. | ask
over the counter | من غير روشتة | You can buy this cream over the counter. | ask
Is it suitable for children? | ينفع للأطفال؟ | Is this syrup suitable for children? | ask
How often should I take it? | آخده كل قد إيه؟ | How often should I take it? | dose
Take one tablet twice a day. | خد قرص مرتين في اليوم | Take one tablet twice a day after meals. | dose
after meals / before meals | بعد الأكل / قبل الأكل | Take it after meals, never on an empty stomach. | dose
on an empty stomach | على معدة فاضية | Don't take this on an empty stomach. | dose
every eight hours | كل 8 ساعات | Take one capsule every eight hours. | dose
Don't take more than… | ما تاخدش أكتر من… | Don't take more than four tablets in one day. | dose
Finish the whole course. | كمّل العلبة كلها | Finish the whole course, even if you feel better. | dose
It may make you drowsy. | ممكن يجيب نوم | It may make you drowsy, so don't drive. | side
Are there any side effects? | ليه آثار جانبية؟ | Are there any side effects I should know about? | side
Are you taking any other medicine? | بتاخد أي أدوية تانية؟ | Are you taking any other medicine right now? | side
Do you have any allergies? | عندك أي حساسية؟ | Do you have any allergies to medicine? | side
I'd recommend… | أنصحك بـ… | For a dry cough, I'd recommend this syrup. | ask
a box of painkillers | علبة مسكّن | I'd like a box of painkillers, please. | products
cough syrup | دوا كحة شراب | This cough syrup tastes like strawberries. | products
throat lozenges | أقراص استحلاب للزور | These throat lozenges help a sore throat. | products
a plaster / a band-aid | بلاستر | I need a plaster for this small cut. | products
nasal spray | بخاخة للأنف | Use the nasal spray twice a day for a blocked nose. | products
eye drops | قطرة عين | My eyes are dry. Do you have eye drops? | products
sun cream | كريم شمس | Don't forget sun cream at the beach. | products
a thermometer | ترمومتر | I need a thermometer for my baby. | products
Keep it in the fridge. | حطه في التلاجة | Keep this medicine in the fridge. | dose
Keep out of reach of children. | بعيد عن متناول الأطفال | Keep out of reach of children. | dose
If it doesn't get better, see a doctor. | لو ما اتحسنش روح لدكتور | If it doesn't get better in three days, see a doctor. | ask
How much do I owe you? | حسابك كام؟ | How much do I owe you? | pay
Do you accept insurance? | بتقبلوا التأمين؟ | Do you accept my health insurance card? | pay
Is there a generic version? | في بديل أرخص؟ | Is there a cheaper generic version? | pay
''',
  words='''
pharmacy | /ˈfɑːrməsi/ | فار-ما-سي | صيدلية | ask
pharmacist | /ˈfɑːrməsɪst/ | فار-ما-سِست | الصيدلي | ask
chemist | /ˈkemɪst/ | كِي-مِست | صيدلية (إنجليزي بريطاني) | ask
medicine | /ˈmedsən/ | مِد-سن | دوا | products
tablet | /ˈtæblət/ | تاب-لِت | قرص | products
capsule | /ˈkæpsjuːl/ | كاب-سيول | كبسولة | products
pill | /pɪl/ | بِل | حباية | products
syrup | /ˈsɪrəp/ | سِي-رب | شراب (دوا) | products
cream | /kriːm/ | كريم | كريم / مرهم | products
painkiller | /ˈpeɪnkɪlər/ | بين-كِي-لر | مسكّن | products
antibiotic | /ˌæntibaɪˈɒtɪk/ | أن-تي-باي-أو-تِك | مضاد حيوي | products
dose | /dəʊs/ | دوس | الجرعة | dose
dosage | /ˈdəʊsɪdʒ/ | دو-سِدج | طريقة الجرعات | dose
drowsy | /ˈdraʊzi/ | دراو-زي | نعسان | side
side effect | /ˈsaɪd ɪfekt/ | سايد إي-فِكت | أثر جانبي | side
label | /ˈleɪbəl/ | لي-بل | الورقة اللي على العلبة | dose
instructions | /ɪnˈstrʌkʃənz/ | إن-سترك-شنز | التعليمات | dose
vitamins | /ˈvɪtəmɪnz/ | ڤاي-تا-مِنز (US) / ڤِي-تا-مِنز (UK) | فيتامينات | products
bandage | /ˈbændɪdʒ/ | بان-دِدج | رباط شاش | products
receipt | /rɪˈsiːt/ | ري-سيت | إيصال | pay
''',
  dialogue='''
PH: Hello. How can I help you?
C: Hi. Do you have something for a cold? I have a runny nose and a sore throat.
PH: Sure. Do you have a fever, too?
C: No, just a bit tired.
PH: OK. I'd recommend these tablets and these throat lozenges. You can get them over the counter.
C: How often should I take the tablets?
PH: One tablet every eight hours, after meals. Don't take more than three in one day.
C: Are there any side effects?
PH: They may make you a little drowsy, so don't drive after you take one. Are you taking any other medicine?
C: No, I'm not. And I'm not allergic to anything.
PH: Great. If it doesn't get better in three days, please see a doctor.
C: Thanks a lot. How much do I owe you?
''',
  story=('dp-giant-pill', 'A2', 'The giant tablet', 'القرص العملاق', 'বিশাল ট্যাবলেট', [
   's: Hamid goes to the pharmacy. He says, "Do you have something for a headache, please?"',
   'q: Where does Hamid go? | pharmacy | He goes to the pharmacy.',
   'q: What does he need medicine for? | headache | For a headache.',
   's: The pharmacist is new. She gives him a box. Hamid opens it. Inside, there is one tablet, as big as an orange!',
   'q: How big is the tablet? | orange | It\'s as big as an orange!',
   's: Hamid says, "Excuse me. How often should I take this? And how can I swallow it?"',
   'q: Can he swallow the tablet easily? | no | No! It\'s too big.',
   's: The pharmacist reads the label and turns red. "Oh, I\'m so sorry! That\'s a vitamin for horses!"',
   'q: Who is the tablet for? | horse/horses | It\'s for horses!',
   's: She gives him the right box. "Take one small tablet after meals. Don\'t take more than three a day."',
   'q: When should he take the tablet? | after/meals | After meals.',
   'q: How many tablets can he take in one day? | three/3 | No more than three a day.',
   's: Hamid laughs. "Thank you. My headache is already better. I think laughing is the best medicine."',
   'q: What is the best medicine, for Hamid? | laugh/laughing | Laughing!',
  ], 'The pharmacist tells the story', 'It was my first day at the pharmacy. A man asked for something for a headache, and I gave him the wrong box: one huge vitamin tablet for horses! He asked me how he could swallow it. I read the label and said sorry, then I gave him the right tablets and explained the dose. He laughed and said laughing is the best medicine.'),
  talk='at the pharmacy: asking for medicine for a cold, headache or stomach ache; how often to take it, side effects, price. Language practice only, not medical advice',
  task='Go to the pharmacy (pretend!). Ask for something for a cold, and ask how often to take it and if there are side effects.'),
 ])
