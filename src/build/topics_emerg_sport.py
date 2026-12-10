# Life Topics v15 · "Emergencies" and "Sport". All sentences, dialogues and stories are our own.
# Emergencies: language practice only. In a real emergency call the local emergency number.

EMERGENCY = dict(id='emergency', icon='🚨', ar='الطوارئ', en='Emergencies', bn='জরুরি অবস্থা',
 why='تطلب مساعدة بسرعة ووضوح: حادثة، الإسعاف أو البوليس، أو حاجة ضاعت منك.',
 subs=[
 dict(id='e-accident', ar='حادثة وإصابة', en='Accidents & injuries', bn='দুর্ঘটনা ও আঘাত', lv='A2',
  exprs='''
Help! | الحقوني! | Help! Someone help me, please! | call
Call an ambulance! | اطلبوا الإسعاف! | Call an ambulance! He's not breathing well. | call
Is anyone hurt? | في حد اتعوّر؟ | Is anyone hurt? Are you OK? | scene
Are you OK? | انت كويس؟ | Are you OK? Can you hear me? | scene
Don't move. | ما تتحركش | Don't move. Help is coming. | scene
Stay calm. | خليك هادي | Stay calm. The ambulance is on its way. | scene
He's unconscious. | هو فاقد الوعي | He fell, and now he's unconscious. | describe
She's bleeding. | هي بتنزف | She's bleeding from her arm. | describe
I think it's broken. | أعتقد إنه مكسور | I can't move my wrist. I think it's broken. | describe
He can't breathe. | مش عارف يتنفس | Quick! He can't breathe. | describe
She fainted. | أغمى عليها | It was very hot, and she fainted. | describe
There's been an accident. | حصلت حادثة | There's been an accident on the main road. | call
A car hit a motorbike. | عربية خبطت موتوسيكل | A car hit a motorbike at the traffic lights. | describe
Where exactly are you? | انت فين بالظبط؟ | Where exactly are you? Give me a street name. | call
The ambulance is on its way. | الإسعاف في الطريق | The ambulance is on its way. | call
Is there a first aid kit? | في شنطة إسعافات أولية؟ | Is there a first aid kit in the hotel? | firstaid
Press hard on the wound. | اضغط جامد على الجرح | Press hard on the wound with a clean cloth. | firstaid
Keep him warm. | دفّيه | Keep him warm until help comes. | firstaid
I slipped and fell. | اتزحلقت ووقعت | I slipped on the wet floor and fell. | describe
I hurt my back. | ضهري اتعوّر | I hurt my back when I fell. | describe
It's an emergency! | دي حالة طوارئ! | Please hurry. It's an emergency! | call
the emergency room / A&E | الطوارئ في المستشفى | We took him to the emergency room. | hospital
get stitches | ياخد غرز | The cut was deep, so I got six stitches. | hospital
He's going to be fine. | هيبقى كويس | Don't worry. He's going to be fine. | hospital
''',
  words='''
emergency | /ɪˈmɜːdʒənsi/ | إي-مِر-جن-سي | طوارئ | call
ambulance | /ˈæmbjələns/ | أم-بيو-لانس | إسعاف | call
injury | /ˈɪndʒəri/ | إن-جا-ري | إصابة | describe
injured | /ˈɪndʒəd/ | إن-جرد | متعوّر | describe
wound | /wuːnd/ | ووند | جرح | firstaid
bleed | /bliːd/ | بليد | ينزف | describe
unconscious | /ʌnˈkɒnʃəs/ | آن-كون-شَس | فاقد الوعي | describe
faint | /feɪnt/ | فينت | يغمى عليه | describe
burn | /bɜːn/ | بِرن | حرق | describe
first aid | /ˌfɜːst ˈeɪd/ | فِرست إيد | إسعافات أولية | firstaid
bandage | /ˈbændɪdʒ/ | بان-دِدج | رباط | firstaid
paramedic | /ˌpærəˈmedɪk/ | با-را-مِ-دِك | مسعف | hospital
stretcher | /ˈstretʃər/ | ستري-تشر | نقالة | hospital
crash | /kræʃ/ | كراش | تصادم | describe
witness | /ˈwɪtnəs/ | وِت-نِس | شاهد | scene
urgent | /ˈɜːdʒənt/ | إر-جنت | مستعجل | call
''',
  dialogue='''
O: Emergency services. Which service do you need?
C: An ambulance, please! There's been an accident.
O: Stay calm. Where exactly are you?
C: On King Faisal Street, next to the big mosque.
O: What happened?
C: A car hit a motorbike. The rider is on the ground. He's bleeding from his leg.
O: Is he conscious? Can he talk?
C: Yes, he can talk, but he says he can't move his leg. I think it's broken.
O: OK. Don't move him. Press hard on the wound with a clean cloth.
C: OK, I'm doing it now.
O: Well done. Keep him warm and stay with him. The ambulance is on its way.
C: Thank you. Please hurry!
''',
  story=('ea-hero-waiter', 'A2', 'The waiter who knew first aid', 'الجرسون اللي كان عارف الإسعافات الأولية', 'যে ওয়েটার প্রাথমিক চিকিৎসা জানত', [
   's: At a busy restaurant, a man is eating his dinner. Suddenly, he can\'t breathe. He is choking.',
   'q: Where is the man? | restaurant | He is at a restaurant.',
   'q: What is the problem? | breathe/choking | He can\'t breathe. He\'s choking.',
   's: Everybody shouts, "Help! Call an ambulance!" But a young waiter, Sami, stays calm.',
   'q: Who stays calm? | sami/waiter | Sami, the young waiter.',
   's: Sami learned first aid last month. He helps the man, and a piece of meat comes out. The man can breathe again.',
   'q: When did Sami learn first aid? | last month/month | Last month.',
   'q: Can the man breathe now? | yes | Yes, he can breathe again.',
   's: The ambulance arrives. The paramedic says, "He\'s going to be fine. Well done, young man."',
   'q: What does the paramedic say? | fine/well done | "He\'s going to be fine. Well done."',
  ], 'The man tells the story', 'I was having dinner when suddenly I couldn\'t breathe. People shouted for an ambulance, but a young waiter stayed calm. He knew first aid, and in a few seconds I could breathe again. The paramedic said I was going to be fine. Now I eat slowly, and I always leave that waiter a big tip.'),
  talk='an accident: calling for an ambulance, saying where you are, describing what happened and the injuries, following simple first-aid instructions; language practice only',
  task='You see an accident. Call for help: say where you are, what happened, and how the injured person is.'),

 dict(id='e-police', ar='البوليس والإبلاغ', en='Calling the police', bn='পুলিশ', lv='B1',
  exprs='''
I'd like to report a crime. | عايز أبلّغ عن جريمة | I'd like to report a crime. | report
I'd like to report a theft. | عايز أبلّغ عن سرقة | I'd like to report a theft. My bag was stolen. | report
My wallet has been stolen. | المحفظة اتسرقت | My wallet has been stolen from my car. | report
Someone broke into my car. | حد كسر عربيتي | Someone broke into my car last night. | report
I've been robbed. | اتسرقت | I've been robbed! They took my phone. | report
When did it happen? | حصل إمتى؟ | When did it happen, sir? | questions
Can you describe the person? | ممكن توصف الشخص؟ | Can you describe the person? | questions
He was tall, with short dark hair. | كان طويل وشعره قصير غامق | He was tall, with short dark hair and a beard. | describe
He was wearing… | كان لابس… | He was wearing a black jacket and jeans. | describe
in his twenties / thirties | في العشرينات / التلاتينات | He was in his twenties. | describe
He ran off towards… | جري ناحية… | He ran off towards the station. | describe
I didn't see his face. | ما شفتش وشه | It was dark. I didn't see his face. | describe
Did anyone see what happened? | في حد شاف اللي حصل؟ | Did anyone see what happened? | questions
I need a police report for my insurance. | محتاج محضر عشان التأمين | I need a police report for my insurance. | papers
Please fill in this form. | املا الاستمارة دي | Please fill in this form with your details. | papers
Sign your statement here. | امضي على أقوالك هنا | Read it and sign your statement here. | papers
We'll do our best. | هنعمل اللي نقدر عليه | We'll do our best to find it. | papers
There's a fight outside. | في خناقة برة | Please come quickly. There's a fight outside the hotel. | call
Someone is following me. | في حد ماشي ورايا | I think someone is following me. | call
I feel unsafe. | مش حاسس بأمان | I feel unsafe. Can you send someone? | call
Keep your valuables safe. | خلي حاجتك الغالية في أمان | Keep your valuables safe in the hotel safe. | safety
Watch out for pickpockets. | خلي بالك من النشالين | Watch out for pickpockets in the market. | safety
''',
  words='''
police | /pəˈliːs/ | بو-ليس | بوليس | call
police station | /pəˈliːs ˈsteɪʃən/ | بو-ليس ستيه-شن | قسم الشرطة | papers
crime | /kraɪm/ | كرايم | جريمة | report
theft | /θeft/ | ثِفت | سرقة | report
steal / stolen | /stiːl/ /ˈstəʊlən/ | ستيل / ستو-لن | يسرق / مسروق | report
thief | /θiːf/ | ثيف | حرامي | report
pickpocket | /ˈpɪkpɒkɪt/ | بِك-بو-كِت | نشّال | safety
witness | /ˈwɪtnəs/ | وِت-نِس | شاهد | questions
statement | /ˈsteɪtmənt/ | ستيت-منت | أقوال / محضر | papers
suspect | /ˈsʌspekt/ | ساس-بِكت | مشتبه فيه | describe
officer | /ˈɒfɪsər/ | أو-في-سر | ظابط | call
report | /rɪˈpɔːt/ | ري-بورت | يبلّغ / بلاغ | report
valuables | /ˈvæljuəbəlz/ | ڤال-يوا-بلز | الحاجات الغالية | safety
evidence | /ˈevɪdəns/ | إي-ڤي-دانس | دليل | papers
security camera | /sɪˈkjʊərəti ˈkæmərə/ | سي-كيو-را-تي كا-ما-را | كاميرا مراقبة | questions
safe | /seɪf/ | سيف | آمن / خزنة | safety
''',
  dialogue='''
P: Good afternoon. How can I help you?
C: I'd like to report a theft. My bag was stolen at the market.
P: I'm sorry to hear that. When did it happen?
C: About an hour ago, near the fruit stalls.
P: What was in the bag?
C: My wallet, my phone and my passport.
P: Did you see the person?
C: Yes, for a second. He was in his twenties, quite tall, with short dark hair.
P: What was he wearing?
C: A grey hoodie and jeans. He ran off towards the bus station.
P: Thank you. Please fill in this form and sign your statement. Is there a security camera there?
C: I think so. I also need a police report for my insurance.
''',
  story=('ep-honest-thief', 'B1', 'The thief who said sorry', 'الحرامي اللي اعتذر', 'যে চোর দুঃখিত বলল', [
   's: Leila is at the market. Someone takes her wallet from her bag. She runs to the police station.',
   'q: Where is Leila? | market | She is at the market.',
   'q: What is stolen? | wallet | Her wallet is stolen.',
   's: She says, "I\'d like to report a theft." The officer asks, "Can you describe the person?" "No. I didn\'t see his face."',
   'q: Did she see the thief\'s face? | no | No, she didn\'t.',
   's: The next morning, there is an envelope at her door. Inside: her wallet, all her money, and a note.',
   'q: What is in the envelope? | wallet/money/note | Her wallet, all her money, and a note.',
   's: The note says, "Sorry. I saw a photo of your children in the wallet. I have children too. Please forgive me."',
   'q: Why does the thief give it back? | children/photo | Because he saw a photo of her children.',
   'q: Does Leila get her money back? | yes | Yes, she gets all her money back.',
  ], 'The police officer tells the story', 'A woman came to the station to report a theft. Her wallet was stolen at the market, but she didn\'t see the thief\'s face. The next day she came back, smiling. The thief returned her wallet with all the money and a note saying sorry, because he saw a photo of her children. In twenty years, I have never seen that.'),
  talk='at the police station: reporting a theft or lost passport, describing a person (age, height, hair, clothes), saying when and where it happened, forms and statements, staying safe',
  task='Report a theft to the police: what was stolen, when and where, and describe the person.'),

 dict(id='e-lost', ar='حاجة ضاعت', en='Losing things', bn='কিছু হারানো', lv='A2',
  exprs='''
I've lost my… | ضاع مني الـ… | I've lost my passport! | lost
I can't find my… | مش لاقي الـ… | I can't find my keys anywhere. | lost
I think I left it in… | أعتقد إني نسيته في… | I think I left it in the taxi. | lost
When did you last see it? | آخر مرة شفته إمتى؟ | When did you last see it? | questions
Where did you last have it? | كان معاك فين آخر مرة؟ | Where did you last have your phone? | questions
What does it look like? | شكله إيه؟ | What does your bag look like? | questions
It's a small black bag with a gold zip. | شنطة سودا صغيرة بسوستة دهبي | It's a small black bag with a gold zip. | describe
It has my name on it. | عليه اسمي | The suitcase has my name on it. | describe
Is there a lost property office? | في مكتب مفقودات؟ | Is there a lost property office at the station? | office
Has anyone handed in a…? | حد سلّم…؟ | Has anyone handed in a blue umbrella? | office
We'll call you if we find it. | هنكلمك لو لقيناه | Leave your number. We'll call you if we find it. | office
I've locked myself out. | قفلت الباب على نفسي برة | I've locked myself out of my room. | lost
I've lost my way. | تُهت | I've lost my way. Where is the hotel? | lost
My phone is dead. | موبايلي فاصل شحن | My phone is dead, and I can't call anyone. | lost
I need to cancel my card. | لازم ألغي الكارت | I've lost my wallet. I need to cancel my card. | lost
Contact your embassy. | كلّم سفارتك | If you lose your passport, contact your embassy. | office
I found it! | لقيته! | I found it! It was in my coat pocket. | found
It was there all along. | كان هناك من الأول | My glasses were on my head. They were there all along! | found
Thank goodness! | الحمد لله! | You found my phone? Thank goodness! | found
I'm so grateful. | أنا ممتن جداً | Thank you for returning my wallet. I'm so grateful. | found
''',
  words='''
lose / lost | /luːz/ /lɒst/ | لوز / لوست | يضيّع / ضايع | lost
find / found | /faɪnd/ /faʊnd/ | فايند / فاوند | يلاقي / لقى | found
wallet | /ˈwɒlɪt/ | وو-لِت | محفظة | describe
purse | /pɜːs/ | بِرس | شنطة فلوس صغيرة | describe
keys | /kiːz/ | كيز | مفاتيح | describe
passport | /ˈpɑːspɔːt/ | باس-بورت | جواز سفر | lost
embassy | /ˈembəsi/ | إم-با-سي | سفارة | office
lost property | /lɒst ˈprɒpəti/ | لوست برو-بر-تي | المفقودات | office
hand in | /hænd ɪn/ | هاند إن | يسلّم | office
pocket | /ˈpɒkɪt/ | بو-كِت | جيب | found
suitcase | /ˈsuːtkeɪs/ | سوت-كيس | شنطة سفر | describe
zip | /zɪp/ | زِب | سوستة | describe
replace | /rɪˈpleɪs/ | ري-بليس | يبدّل / يطلع بدل | office
grateful | /ˈɡreɪtfəl/ | جريت-فل | ممتن | found
careless | /ˈkeələs/ | كير-لِس | مهمل | lost
panic | /ˈpænɪk/ | با-نِك | يتخض / ذعر | lost
''',
  dialogue='''
G: Excuse me. I think I've lost my phone. Has anyone handed one in?
R: Let me check. What does it look like?
G: It's a black phone in a red case. It has a photo of a cat on the back.
R: When did you last have it?
G: At breakfast, in the restaurant. Then I went to the pool.
R: Nothing has been handed in yet. Did you check the pool area?
G: Yes, and my room. I can't find it anywhere.
R: Don't panic. Leave me your room number, and we'll call you if we find it.
G: Room 418. Thank you.
R: … Hello, room 418? Good news. A waiter found a black phone with a cat photo.
G: Thank goodness! I'm so grateful. Where was it?
R: Under your table in the restaurant. It was there all along!
''',
  story=('el-glasses', 'A2', 'The glasses on his head', 'النضارة اللي على راسه', 'মাথার উপর চশমা', [
   's: Grandpa Hamid can\'t find his glasses. He looks in the kitchen, in the bedroom and in the car.',
   'q: What can\'t Grandpa find? | glasses | He can\'t find his glasses.',
   'q: Where does he look? | kitchen/bedroom/car | In the kitchen, the bedroom and the car.',
   's: He calls the whole family. "Help! I\'ve lost my glasses!" Everybody looks everywhere.',
   'q: Who helps him? | family | The whole family helps him.',
   's: His little granddaughter, Hala, starts to laugh. "Grandpa! Your glasses are on your head!"',
   'q: Where are the glasses? | head | They are on his head!',
   's: Grandpa laughs too. "They were there all along!" Then he says, "Now… where is my phone?"',
   'q: Were the glasses lost? | no | No. They were there all along.',
   'q: What does Grandpa lose next? | phone | His phone!',
  ], 'Hala tells the story', 'Yesterday my grandpa lost his glasses. He looked in the kitchen, the bedroom and even the car, and then the whole family looked everywhere. I saw them first: they were on his head! They were there all along. We all laughed, and then he asked, "Now, where is my phone?"'),
  talk='losing things: a lost phone, passport, wallet or keys; describing the item, saying where you last had it, the lost property office, the embassy, cancelling a card; finding it again',
  task='You lost your bag at the hotel. Describe it to the receptionist and say where you last had it.'),
 ])

SPORT = dict(id='sport', icon='⚽', ar='الرياضة', en='Sport', bn='খেলাধুলা',
 why='تتكلم عن الماتش اللي امبارح، الفرق واللعيبة، وعن الجيم واللياقة.',
 subs=[
 dict(id='sp-football', ar='كرة القدم', en='Football', bn='ফুটবল', lv='A2',
  exprs='''
Who do you support? | بتشجّع مين؟ | Who do you support, Real or Barça? | fans
I'm a big fan of… | أنا بموت في… | I'm a big fan of Al Ahly. | fans
Did you watch the match last night? | شفت الماتش امبارح؟ | Did you watch the match last night? | match
What's the score? | النتيجة كام؟ | What's the score? I just woke up! | match
It's 2–1 to… | 2–1 لـ… | It's 2–1 to Liverpool. | match
It was a draw. | كانت تعادل | It was a draw, 1–1. | match
We won! / We lost. | كسبنا! / خسرنا | We won 3–0! What a night! | match
He scored a goal. | جاب جول | Salah scored a goal in the first minute. | match
What a goal! | يا له من جول! | Did you see that? What a goal! | match
The referee gave a penalty. | الحكم ادّى ضربة جزاء | The referee gave a penalty in the last minute. | match
He got a red card. | خد كارت أحمر | Their captain got a red card. | match
It went to extra time. | راحت وقت إضافي | It was 2–2, so it went to extra time. | match
They won on penalties. | كسبوا بضربات الترجيح | They won on penalties. So exciting! | match
kick-off is at… | الماتش بيبدأ الساعة… | Kick-off is at nine tonight. | match
in the first half / second half | في الشوط الأول / التاني | They scored twice in the second half. | match
They're top of the league. | هما أول الدوري | They're top of the league this season. | league
They got relegated. | نزلوا الدرجة اللي تحت | Sadly, my team got relegated. | league
He's the best player in the world. | هو أحسن لاعب في العالم | In my opinion, he's the best player in the world. | fans
We were robbed! | اتسرقنا! (الحكم ظلمنا) | That wasn't a penalty. We were robbed! | fans
Let's watch it together. | تعالى نتفرج عليه سوا | Let's watch it together at the café. | fans
I play five-a-side on Fridays. | بلعب خماسي يوم الجمعة | I play five-a-side with friends on Fridays. | play
pass the ball | يباصي الكورة | Pass the ball! I'm free! | play
''',
  words='''
match / game | /mætʃ/ /ɡeɪm/ | ماتش / جيم | ماتش | match
goal | /ɡəʊl/ | جول | جون | match
score | /skɔːr/ | سكور | يجيب جول / النتيجة | match
draw | /drɔː/ | درو | تعادل | match
referee | /ˌrefəˈriː/ | رِ-فا-ري | حكم | match
penalty | /ˈpenəlti/ | بِ-نال-تي | ضربة جزاء | match
striker | /ˈstraɪkər/ | سترا-يكر | مهاجم | play
goalkeeper | /ˈɡəʊlkiːpər/ | جول-كي-بر | حارس مرمى | play
defender | /dɪˈfendər/ | دي-فِن-در | مدافع | play
coach | /kəʊtʃ/ | كوتش | مدرب | league
league | /liːɡ/ | ليج | دوري | league
stadium | /ˈsteɪdiəm/ | ستيه-ديام | استاد | fans
fans | /fænz/ | فانز | مشجعين | fans
half-time | /ˌhɑːfˈtaɪm/ | هاف-تايم | بين الشوطين | match
injury | /ˈɪndʒəri/ | إن-جا-ري | إصابة | match
tournament | /ˈtʊənəmənt/ | تور-نا-منت | بطولة | league
''',
  dialogue='''
A: Did you watch the match last night?
B: Of course! What a game! I'm a big fan of Liverpool.
A: Me too! What a goal in the first half!
B: Amazing. But then they scored twice in the second half. I was so nervous.
A: And the referee gave a penalty in the last minute!
B: That wasn't a penalty. We were robbed!
A: Come on, it was a penalty. Anyway, it was a draw, 2–2.
B: True. We're still top of the league.
A: Who's the best player this season, do you think?
B: Salah, no question. He's the best player in the world.
A: Hey, do you want to play five-a-side on Friday?
B: Sure! Then let's watch the next match together at the café.
''',
  story=('sf-lucky-socks', 'A2', 'The lucky socks', 'الشراب اللي بيجيب الحظ', 'ভাগ্যের মোজা', [
   's: Bilal is a big fan of his football team. Every match, he wears the same old green socks. He says they are lucky.',
   'q: What colour are the socks? | green | They are green.',
   'q: Why does he wear them? | lucky | He says they are lucky.',
   's: One day, his mother washes the socks. Bilal can\'t find them before the big match.',
   'q: Who washes the socks? | mother | His mother washes them.',
   's: Bilal watches the match without his lucky socks. In the first half, his team is losing 2–0. He is very sad.',
   'q: What\'s the score in the first half? | 2-0/two/losing | His team is losing 2–0.',
   's: At half-time, his mother brings the clean, dry socks. He puts them on. In the second half, his team scores three goals and wins 3–2!',
   'q: Who wins the match? | his team/they | His team wins 3–2!',
   'q: Does Bilal think the socks are lucky now? | yes | Yes! Now he is sure.',
  ], 'Bilal\'s mother tells the story', 'My son wears the same old green socks for every match. He says they\'re lucky. Last week I washed them, and his team was losing 2–0 at half-time. I brought him the clean socks, he put them on, and his team scored three goals and won. Now I can never wash those socks again!'),
  talk='football: favourite team and players, last night\'s match, the score, goals, penalties, the referee, the league, playing with friends',
  task='Tell me about a football match you watched: the teams, the score, the best moment, and the best player.'),

 dict(id='sp-basket', ar='كرة السلة ورياضات تانية', en='Basketball & other sports', bn='বাস্কেটবল ও অন্য খেলা', lv='A2',
  exprs='''
What sports do you play? | بتلعب رياضة إيه؟ | What sports do you play? | general
I play basketball twice a week. | بلعب باسكت مرتين في الأسبوع | I play basketball twice a week with my colleagues. | general
I go swimming / running / cycling. | بعوم / بجري / بركب عجلة | I go cycling every Saturday morning. | general
I do yoga / karate. | بعمل يوجا / كاراتيه | My sister does karate. | general
shoot a basket | يرمي في السلة | He can shoot a basket from the middle of the court. | basket
dribble the ball | يجري بالكورة (يقطّعها) | You have to dribble the ball when you move. | basket
a slam dunk | تسديدة من فوق السلة | What a slam dunk! | basket
a three-pointer | تلات نقط | He won the game with a three-pointer. | basket
on the court | في الملعب (باسكت/تنس) | There are ten players on the court. | basket
He's really tall. | هو طويل جداً | He's really tall. He's over two metres. | basket
I'm not very sporty. | أنا مش رياضي أوي | I'm not very sporty. I prefer chess. | general
I used to play… | كنت بلعب… | I used to play volleyball at school. | general
It's a team sport. | رياضة جماعية | Basketball is a team sport. | general
an individual sport | رياضة فردية | Tennis is an individual sport. | general
beat someone | يكسب على حد | I beat my brother at tennis yesterday! | compete
win a medal | ياخد ميدالية | She won a gold medal at the Olympics. | compete
break a record | يكسر رقم قياسي | He broke the world record in the 100 metres. | compete
take part in… | يشارك في… | I took part in a 5 km race last year. | compete
I'm getting better. | بتحسّن | I'm not great at tennis, but I'm getting better. | general
It's good exercise. | تمرين كويس | Swimming is good exercise for your whole body. | general
a sports club | نادي رياضي | I joined a sports club near my house. | general
cheer for… | يشجّع… | We cheered for the national team all night. | compete
''',
  words='''
basketball | /ˈbɑːskɪtbɔːl/ | باس-كِت-بول | كرة سلة | basket
court | /kɔːt/ | كورت | ملعب (باسكت/تنس) | basket
basket / hoop | /ˈbɑːskɪt/ /huːp/ | باس-كِت / هوب | السلة | basket
point | /pɔɪnt/ | بوينت | نقطة | basket
volleyball | /ˈvɒlibɔːl/ | ڤو-لي-بول | كرة طايرة | general
tennis | /ˈtenɪs/ | تِ-نِس | تنس | general
swimming | /ˈswɪmɪŋ/ | سوي-مِنج | سباحة | general
cycling | /ˈsaɪklɪŋ/ | ساي-كلِنج | ركوب عجل | general
race | /reɪs/ | ريس | سباق | compete
medal | /ˈmedəl/ | مِ-دل | ميدالية | compete
champion | /ˈtʃæmpiən/ | تشام-بي-ان | بطل | compete
opponent | /əˈpəʊnənt/ | أ-بو-ننت | منافس | compete
record | /ˈrekɔːd/ | رِ-كورد | رقم قياسي | compete
athlete | /ˈæθliːt/ | أث-ليت | رياضي | compete
equipment | /ɪˈkwɪpmənt/ | إي-كويب-منت | أدوات | general
competitive | /kəmˈpetətɪv/ | كوم-بِ-تا-تِف | بيحب المنافسة | compete
''',
  dialogue='''
A: You're so tall! Do you play basketball?
B: Everyone asks me that! Yes, I play twice a week with my colleagues.
A: Are you good?
B: I'm getting better. I can shoot a basket, but I can't dribble very well.
A: Can you do a slam dunk?
B: Once! It was the best day of my life.
A: Ha! I'm not very sporty. I used to play volleyball at school.
B: Why did you stop?
A: No time. Now I just go swimming on Fridays.
B: Swimming is good exercise. Hey, we need one more player on Sunday. Want to join?
A: Me? I'll try. But don't laugh at me!
B: Never. It's a team sport. We help each other.
''',
  story=('sb-short-star', 'A2', 'The shortest player', 'أقصر لاعب', 'সবচেয়ে খাটো খেলোয়াড়', [
   's: Ziad loves basketball, but he is the shortest boy in his class. The coach says, "Sorry, Ziad. You\'re too short."',
   'q: What sport does Ziad love? | basketball | He loves basketball.',
   'q: Is Ziad tall? | no/short | No. He\'s the shortest boy in his class.',
   's: Ziad doesn\'t give up. Every day after school, he practises three-pointers. One hundred shots a day.',
   'q: How many shots does he practise every day? | hundred/100 | One hundred shots a day.',
   's: In the big game, the team is losing by two points. Ten seconds left. Their best player is injured.',
   'q: How many seconds are left? | ten/10 | Ten seconds.',
   's: The coach looks at Ziad. "Go!" Ziad gets the ball and shoots from far away. A three-pointer! They win by one point!',
   'q: What does Ziad score? | three-pointer/three | A three-pointer!',
   'q: Does the team win? | yes | Yes! They win by one point.',
  ], 'The coach tells the story', 'Ziad was the shortest boy in the school, so I told him he was too short for basketball. He didn\'t give up. He practised a hundred three-pointers every day. In the big game, with ten seconds left and my best player injured, I sent him on. He scored a three-pointer and we won by one point. I was wrong about him.'),
  talk='sports in general: which sports the student plays or watches, basketball, swimming, team and individual sports, competitions, medals, past sports and getting better',
  task='Talk about a sport you play or want to play: how often, where, with whom, and why you like it.'),

 dict(id='sp-gym', ar='الجيم واللياقة', en='The gym & fitness', bn='জিম ও ফিটনেস', lv='B1',
  exprs='''
I work out at the gym. | بتمرن في الجيم | I work out at the gym four times a week. | gym
I'm trying to get fit. | بحاول أبقى فيت | I'm trying to get fit for the summer. | goals
I want to build muscle. | عايز أبني عضل | I want to build muscle in my arms. | goals
I want to lose weight. | عايز أخس | I want to lose five kilos. | goals
Let's warm up first. | يلا نسخّن الأول | Let's warm up first for ten minutes. | gym
Don't forget to stretch. | ما تنساش الإطالة | Don't forget to stretch after your workout. | gym
How many reps? | كام عدة؟ | How many reps should I do? | gym
three sets of ten | تلات مجموعات كل واحدة عشرة | Do three sets of ten. | gym
lift weights | يرفع أوزان | I lift weights on Mondays and Thursdays. | gym
do push-ups / sit-ups | يعمل ضغط / بطن | I do fifty push-ups every morning. | gym
on the treadmill | على المشاية | I ran five kilometres on the treadmill. | gym
I'm out of shape. | لياقتي وحشة | I'm out of shape. I can't run for two minutes! | goals
I'm in good shape. | لياقتي كويسة | My father is sixty, but he's in good shape. | goals
I'm sore today. | عضلاتي واجعاني النهارده | I'm sore today. Leg day was hard! | body
No pain, no gain. | مفيش نتيجة من غير تعب | It hurts, but no pain, no gain! | gym
Take it easy. | براحة على نفسك | You're new. Take it easy at the beginning. | gym
a personal trainer | مدرب شخصي | My personal trainer pushes me hard. | gym
a membership | اشتراك | A monthly membership costs 200 dirhams. | gym
stay hydrated | يشرب مية كفاية | Stay hydrated during your workout. | body
get enough sleep | ينام كفاية | To build muscle, you need to get enough sleep. | body
stick to a routine | يلتزم بروتين | The hardest part is to stick to a routine. | goals
I've made progress. | اتقدمت / فرقت | I've made a lot of progress in three months. | goals
''',
  words='''
gym | /dʒɪm/ | جِم | جيم | gym
workout | /ˈwɜːkaʊt/ | وِرك-آوت | تمرين | gym
exercise | /ˈeksəsaɪz/ | إك-سر-سايز | تمرين / رياضة | gym
fitness | /ˈfɪtnəs/ | فِت-نِس | لياقة | goals
muscle | /ˈmʌsəl/ | ما-سل (الـ c ساكتة) | عضلة | body
weights | /weɪts/ | ويتس | أوزان | gym
treadmill | /ˈtredmɪl/ | ترِد-مِل | مشاية | gym
stretch | /stretʃ/ | سترِتش | إطالة | gym
warm up | /wɔːm ʌp/ | وورم آب | تسخين | gym
sore | /sɔːr/ | سور | واجع | body
strength | /streŋθ/ | سترِنث | قوة | body
stamina | /ˈstæmɪnə/ | ستا-مي-نا | قوة تحمّل | body
trainer | /ˈtreɪnər/ | تريه-نر | مدرب | gym
membership | /ˈmembəʃɪp/ | مِم-بر-شِب | اشتراك | gym
progress | /ˈprəʊɡres/ | برو-جرِس | تقدم | goals
healthy | /ˈhelθi/ | هِل-ثي | صحي | body
''',
  dialogue='''
A: Hey, I didn't know you went to this gym!
B: I just got a membership. I'm trying to get fit. I'm so out of shape.
A: Good for you! What are your goals?
B: I want to lose a few kilos and build a bit of muscle.
A: Great. Here's my advice: warm up first, and don't forget to stretch at the end.
B: How many reps should I do?
A: Start with three sets of ten. Take it easy at the beginning.
B: I did fifty push-ups yesterday, and today I'm so sore!
A: Ha! That's normal. No pain, no gain. But get enough sleep and stay hydrated.
B: How often do you work out?
A: Four times a week. The hardest part is to stick to a routine.
B: OK. Can I join you on Monday?
''',
  story=('sg-gym-cat', 'B1', 'The cat that got fit', 'القطة اللي عملت رياضة', 'যে বিড়াল ফিট হলো', [
   's: Mrs Kamal\'s cat, Fluffy, is very fat. He sleeps all day and eats all night. The vet says, "Fluffy needs to lose weight."',
   'q: What is the cat\'s name? | fluffy | His name is Fluffy.',
   'q: What does the vet say? | lose weight | Fluffy needs to lose weight.',
   's: So Mrs Kamal takes Fluffy to the gym with her. She puts him next to the treadmill.',
   'q: Where does she take Fluffy? | gym | To the gym.',
   's: Fluffy watches her run. Then he starts to chase the little red light on the treadmill. He runs and runs!',
   'q: What does Fluffy chase? | light/red | The little red light on the treadmill.',
   's: After two months, Fluffy has lost two kilos. He is in great shape. Mrs Kamal has lost five!',
   'q: How much has Fluffy lost? | two/2 | Two kilos.',
   'q: How much has Mrs Kamal lost? | five/5 | Five kilos!',
  ], 'Fluffy tells the story', 'I was a happy, fat cat. Then the vet said I needed to lose weight, and my owner started taking me to the gym. I found a little red light on the treadmill, and I chased it every day. After two months I had lost two kilos, and she had lost five. Now we\'re both in great shape.'),
  talk='the gym and fitness: workout routine, goals (get fit, lose weight, build muscle), warming up and stretching, sets and reps, being sore, staying motivated; give and take simple advice',
  task='Describe your perfect week of exercise: what you do, how often, and what your fitness goal is.'),
 ])
