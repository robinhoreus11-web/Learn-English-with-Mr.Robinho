# Life Topics v15 · batch 4: news, environment & society, celebrations, paperwork, the future. All sentences, dialogues and stories are our own.
# "The news" stays neutral: it teaches how to understand news and share an opinion politely, with no side taken.

NEWS = dict(id='news', icon='📰', ar='الأخبار (بشكل محايد)', en='The news (neutral)', bn='খবর',
 why='تفهم خبر وتحكيه، تقول رأيك بأدب، وتعرف تبعد عن الجدال.',
 subs=[
 dict(id='nw-understand', ar='تفهم خبر وتحكيه', en='Understanding the news', bn='খবর বোঝা', lv='B1',
  exprs='''
Did you hear about…? | سمعت عن…؟ | Did you hear about the new metro line? | share
I read in the news that… | قريت في الأخبار إن… | I read in the news that petrol prices will go down. | share
According to… | حسب… / على حسب كلام… | According to the report, tourism is growing. | source
It was on the news last night. | كان في الأخبار امبارح | It was on the news last night. | share
the headlines | العناوين الرئيسية | Let's check the headlines. | read
breaking news | خبر عاجل | Breaking news: a big storm is coming. | read
It's been confirmed that… | اتأكد إن… | It's been confirmed that schools will close on Sunday. | source
It's just a rumour. | دي مجرد إشاعة | Don't share it. It's just a rumour. | source
Is that true? | ده صحيح؟ | Is that true? Where did you read it? | source
from a reliable source | من مصدر موثوق | I only share news from a reliable source. | source
Let me check first. | خليني أتأكد الأول | Before I share it, let me check first. | source
The government announced… | الحكومة أعلنت… | The government announced a new holiday. | read
Prices are going up. | الأسعار بتزيد | Prices are going up again this month. | topics
In other news… | ومن الأخبار التانية… | In other news, the national team won. | read
What's the latest on…? | إيه آخر الأخبار عن…؟ | What's the latest on the storm? | share
I don't follow the news much. | مش متابع الأخبار أوي | I don't follow the news much. It's too stressful. | habits
''',
  words='''
news | /njuːz/ | نيوز | أخبار | read
headline | /ˈhedlaɪn/ | هِد-لاين | عنوان | read
article | /ˈɑːtɪkəl/ | آر-تي-كل | مقال | read
report | /rɪˈpɔːt/ | ري-بورت | تقرير | read
journalist | /ˈdʒɜːnəlɪst/ | جِر-نا-لِست | صحفي | source
source | /sɔːs/ | سورس | مصدر | source
rumour | /ˈruːmər/ | رو-مر | إشاعة | source
announce | /əˈnaʊns/ | أ-ناونس | يعلن | read
government | /ˈɡʌvənmənt/ | جا-ڤرن-منت | الحكومة | topics
economy | /ɪˈkɒnəmi/ | إي-كو-نا-مي | الاقتصاد | topics
election | /ɪˈlekʃən/ | إي-لِك-شن | انتخابات | topics
event | /ɪˈvent/ | إي-ڤِنت | حدث | read
''',
  dialogue='''
A: Did you hear the news this morning?
B: No, what happened?
A: According to the report, a new airport is opening next year.
B: Really? Is that true, or just a rumour?
A: It's been confirmed. The government announced it last night.
B: That's great news for tourism, and for our hotel!
A: Exactly. It was on the news, and it's in all the headlines.
B: I don't follow the news much. It's too stressful sometimes.
A: I understand. I only read a few headlines in the morning.
B: Me too. And I always check the source before I share anything.
A: Good idea. There's a lot of fake news online.
B: What's the latest on the weather, by the way?
''',
  story=('nu-fake-lion', 'B1', 'The lion in the mall', 'الأسد اللي في المول', 'মলে সিংহ', [
   's: Hadi gets a message on his phone: "Breaking news! A lion is walking in the city mall!" There is a photo.',
   'q: What is in the message? | lion | A lion is walking in the mall!',
   's: Hadi is scared. He wants to share it with everyone. But his sister says, "Wait. Let me check first."',
   'q: Who says "Let me check first"? | sister | His sister.',
   's: She looks at the photo carefully. The lion is a big toy in a shop window. The news is fake!',
   'q: Is the lion real? | no/toy | No. It\'s a big toy.',
   'q: Is the news true? | no/fake | No, it\'s fake news.',
   's: The next day, the real news says: "Toy shop\'s big lion goes viral." Hadi laughs. "Good thing I didn\'t share it!"',
   'q: Did Hadi share the message? | no | No, he didn\'t.',
  ], 'Hadi\'s sister tells the story', 'My brother got a message saying a lion was walking in the mall, with a photo. He was scared and wanted to share it, but I said, "Let me check first." The lion was a big toy in a shop window. The next day, the real news laughed about it. Now my brother always checks the source.'),
  talk='understanding and retelling news in a neutral way: what happened, according to which source, checking if it\'s true, rumours and fake news, following the news; keep it neutral, no political sides',
  task='Retell a piece of good news you heard recently: what happened, where you heard it, and why it\'s good news.'),

 dict(id='nw-opinion', ar='تقول رأيك بأدب', en='Sharing an opinion politely', bn='ভদ্রভাবে মতামত', lv='B1',
  exprs='''
I think… / I believe… | أعتقد… | I think the new rule is a good idea. | give
From my point of view… | من وجهة نظري… | From my point of view, it will help families. | give
It seems to me that… | يبانلي إن… | It seems to me that prices are too high. | give
I'm not sure, but… | مش متأكد، بس… | I'm not sure, but I think it will work. | give
What do you think? | إيه رأيك؟ | What do you think about it? | ask
How do you feel about…? | إيه إحساسك تجاه…؟ | How do you feel about working from home? | ask
That's a good point. | دي نقطة كويسة | That's a good point. I didn't think of that. | respond
I see it differently. | أنا شايفها بشكل مختلف | I see it differently, but I respect your view. | respond
I partly agree. | موافق جزئياً | I partly agree, but there are some problems. | respond
On the one hand… on the other hand… | من ناحية… ومن ناحية تانية… | On the one hand it's cheaper; on the other hand it's slower. | give
Everyone has the right to their opinion. | كل واحد من حقه يكون له رأي | Everyone has the right to their opinion. | respond
Fair enough. | ماشي، منطقي | "I prefer the old system." "Fair enough." | respond
Let's look at both sides. | خلينا نشوف الناحيتين | Before we decide, let's look at both sides. | give
''',
  words='''
opinion | /əˈpɪnjən/ | أ-بِن-يَن | رأي | give
point of view | /ˌpɔɪnt əv ˈvjuː/ | بوينت أوف ڤيو | وجهة نظر | give
argument | /ˈɑːɡjumənt/ | آر-جيو-منت | حجة / نقاش | respond
advantage | /ədˈvɑːntɪdʒ/ | أد-ڤان-تِدج | ميزة | give
disadvantage | /ˌdɪsədˈvɑːntɪdʒ/ | دِس-أد-ڤان-تِدج | عيب | give
respect | /rɪˈspekt/ | ري-سبِكت | احترام | respond
polite | /pəˈlaɪt/ | بو-لايت | مؤدب | respond
reasonable | /ˈriːzənəbəl/ | ري-زا-نا-بل | معقول | respond
neutral | /ˈnjuːtrəl/ | نيو-ترال | محايد | give
balanced | /ˈbælənst/ | با-لانست | متوازن | give
''',
  dialogue='''
A: What do you think about the new four-day work week idea?
B: From my point of view, it's a good idea. People need more rest.
A: That's a good point. But I see it differently.
B: Really? Why?
A: On the one hand, people are happier. On the other hand, hotels need staff every day.
B: Fair enough. Hotels are different.
A: Exactly. Maybe it works for offices, not for us.
B: I partly agree. Maybe hotels could try longer shifts and more days off.
A: Hmm, that's reasonable. Let's look at both sides before we decide.
B: Sure. Everyone has the right to their opinion.
A: True. And I like talking with you. You always listen.
B: Same here!
''',
  story=('no-two-owls', 'B1', 'The two wise owls', 'البومتين الحكيمتين', 'দুই জ্ঞানী পেঁচা', [
   's: Two owls live in the same tree. One says, "The moon is beautiful tonight." The other says, "No, the stars are more beautiful."',
   'q: What does the first owl like? | moon | The moon.',
   'q: What does the second owl like? | stars | The stars.',
   's: Other birds come to watch. They want a big argument. They shout, "Fight! Fight!"',
   'q: What do the other birds want? | argument/fight | A big argument!',
   's: But the first owl says, "That\'s a good point. The stars are beautiful too." The second owl says, "And I partly agree. The moon is lovely."',
   'q: Do the owls fight? | no | No. They listen to each other.',
   's: The other birds are disappointed and fly away. The two owls watch the moon and the stars together, all night.',
   'q: What do the owls do in the end? | watch/together | They watch the moon and the stars together.',
  ], 'One of the owls tells the story', 'My neighbour owl and I had different opinions: I loved the moon, and she loved the stars. The other birds came to watch a fight. But I said she had a good point, and she partly agreed with me too. The birds flew away, bored, and we enjoyed the moon and the stars together all night.'),
  talk='sharing opinions politely on everyday social topics (work hours, technology, prices, school): giving reasons, listening, partly agreeing, disagreeing respectfully; never take political sides',
  task='Give your opinion on working from home: say what you think, one advantage, one disadvantage, and end politely.'),

 dict(id='nw-avoid', ar='تتجنب الجدال', en='Avoiding arguments', bn='তর্ক এড়ানো', lv='B1',
  exprs='''
Let's change the subject. | خلينا نغيّر الموضوع | Let's change the subject. How was your weekend? | avoid
I'd rather not talk about it. | أفضّل ما نتكلمش فيه | Sorry, I'd rather not talk about politics at work. | avoid
Let's agree to disagree. | نتفق إننا مختلفين | We won't agree. Let's agree to disagree. | avoid
It's a sensitive topic. | موضوع حساس | Religion is a sensitive topic for many people. | avoid
I don't want to fight about it. | مش عايز نتخانق عليه | It's just a game. I don't want to fight about it. | avoid
Let's keep it friendly. | خليها ودية | We disagree, but let's keep it friendly. | calm
Let's not get angry. | ما نتعصبش | Let's not get angry. It's only an opinion. | calm
I respect your opinion. | أنا بحترم رأيك | I respect your opinion, even if I don't agree. | calm
Anyway, … | على العموم… | Anyway, let's go and get lunch. | avoid
You might be right. | يمكن عندك حق | You might be right. I'll think about it. | calm
It's not worth arguing about. | مايستاهلش نتخانق عليه | It's not worth arguing about. | calm
at work, we stay neutral | في الشغل بنفضل محايدين | With guests, at work, we stay neutral. | work
''',
  words='''
sensitive | /ˈsensɪtɪv/ | سِن-سي-تِف | حساس | avoid
topic | /ˈtɒpɪk/ | تو-بِك | موضوع | avoid
argue | /ˈɑːɡjuː/ | آر-جيو | يتجادل | calm
calm | /kɑːm/ | كام | هادي | calm
tension | /ˈtenʃən/ | تِن-شن | توتر | calm
professional | /prəˈfeʃənəl/ | برو-فِ-شا-نال | محترف | work
neutral | /ˈnjuːtrəl/ | نيو-ترال | محايد | work
tactful | /ˈtæktfəl/ | تاكت-فل | لبق | calm
''',
  dialogue='''
G: So, what do you think about the elections in my country?
R: Oh, that's a sensitive topic. I'd rather not talk about politics at work.
G: Ha, fair enough. You're very professional.
R: Thank you, sir. At the hotel, we stay neutral. But I can tell you about the best restaurants!
G: Now that's a topic I like. What do you recommend?
R: The fish restaurant by the harbour is excellent.
G: Great. Hey, which football team do you support?
R: Al Ahly. And you?
G: Zamalek!
R: Oh no! Let's keep it friendly, then.
G: Let's agree to disagree!
R: Deal. Enjoy your dinner, sir.
''',
  story=('na-uncle-dinner', 'B1', 'The family dinner', 'عشا العيلة', 'পারিবারিক ডিনার', [
   's: Every Eid, the family has dinner together. And every Eid, Uncle Fawzi and Uncle Samir argue about football.',
   'q: When does the family have dinner together? | eid | Every Eid.',
   'q: What do the uncles argue about? | football | Football.',
   's: This year, little Nour has a plan. When they start to argue, she says, "Let\'s change the subject! Who wants dessert?"',
   'q: Who has a plan? | nour | Little Nour.',
   's: The uncles stop. Then they start again. Nour says, "Let\'s agree to disagree! Who wants more dessert?"',
   'q: What does Nour offer? | dessert | Dessert!',
   's: After four desserts, the uncles are too full to argue. They fall asleep on the sofa. Everyone enjoys a quiet evening.',
   'q: How many desserts do they eat? | four/4 | Four desserts!',
  ], 'Nour tells the story', 'Every Eid my two uncles argue about football. This year I had a plan: every time they started, I changed the subject and offered them dessert. After four desserts, they were too full to argue, and they fell asleep on the sofa. It was the quietest Eid dinner ever.'),
  talk='avoiding arguments: changing the subject, saying a topic is sensitive, staying neutral and professional at work, agreeing to disagree, keeping things friendly',
  task='A guest asks you about a sensitive topic at work. Politely say you prefer not to talk about it, and change the subject.'),
 ])

PLANET = dict(id='planet', icon='🌍', ar='البيئة والمجتمع', en='Environment & society', bn='পরিবেশ ও সমাজ',
 why='تتكلم عن التلوث، العادات والثقافات، والتطوع ومساعدة الناس.',
 subs=[
 dict(id='pl-env', ar='البيئة والتلوث', en='The environment', bn='পরিবেশ', lv='B1',
  exprs='''
We should recycle more. | لازم نعيد التدوير أكتر | We should recycle more plastic. | habits
Don't waste water. | ما تهدرش المية | Turn off the tap. Don't waste water. | habits
Turn off the lights. | اطفي النور | Turn off the lights when you leave the room. | habits
reduce plastic | يقلل البلاستيك | Bring your own bag to reduce plastic. | habits
Air pollution is getting worse. | تلوث الهوا بيزيد | Air pollution is getting worse in big cities. | problems
climate change | التغير المناخي | Climate change is making summers hotter. | problems
It's bad for the environment. | مضر بالبيئة | Plastic bags are bad for the environment. | problems
environmentally friendly | صديق للبيئة | Electric buses are environmentally friendly. | solutions
renewable energy | طاقة متجددة | Solar power is a type of renewable energy. | solutions
take public transport | ياخد المواصلات العامة | I take public transport to save fuel. | solutions
plant trees | يزرع شجر | Our school plants trees every year. | solutions
Every little helps. | كل حاجة صغيرة بتفرق | It's only one bottle, but every little helps. | solutions
clean up the beach | ينضف الشط | We cleaned up the beach on Saturday. | solutions
''',
  words='''
environment | /ɪnˈvaɪrənmənt/ | إن-ڤاي-رن-منت | البيئة | problems
pollution | /pəˈluːʃən/ | بو-لو-شن | تلوث | problems
recycle | /ˌriːˈsaɪkəl/ | ري-ساي-كل | يعيد التدوير | habits
waste | /weɪst/ | ويست | يهدر / مخلفات | habits
rubbish / trash | /ˈrʌbɪʃ/ /træʃ/ | را-بِش / تراش | زبالة | habits
plastic | /ˈplæstɪk/ | بلاس-تِك | بلاستيك | habits
energy | /ˈenədʒi/ | إي-نر-جي | طاقة | solutions
solar | /ˈsəʊlər/ | سو-لر | شمسي | solutions
climate | /ˈklaɪmət/ | كلاي-مت | المناخ | problems
protect | /prəˈtekt/ | برو-تِكت | يحمي | solutions
resources | /rɪˈzɔːsɪz/ | ري-زور-سِز | الموارد | solutions
sustainable | /səˈsteɪnəbəl/ | سا-ستيه-نا-بل | مستدام | solutions
''',
  dialogue='''
A: Why do you have so many bags?
B: I'm collecting plastic bottles. We should recycle more.
A: Good for you. Our hotel uses so much plastic.
B: I know. Every little helps. We could use glass bottles in the rooms.
A: That's a great idea. It's better for the environment.
B: And we could turn off the AC in empty rooms. It wastes so much energy.
A: True. Did you hear about the solar panels on the new hotel?
B: Yes! Renewable energy is the future.
A: This Saturday, some of us are cleaning up the beach. Want to join?
B: Definitely. I'll bring gloves and bags.
A: Great. Let's protect our beautiful beach.
B: Count me in!
''',
  story=('pe-turtle-bag', 'B1', 'The turtle and the bag', 'السلحفاة والكيس', 'কচ্ছপ ও ব্যাগ', [
   's: Ali and his son go to the beach. They see a turtle. It has a plastic bag around its leg.',
   'q: What do they see? | turtle | A turtle.',
   'q: What is around its leg? | bag/plastic | A plastic bag.',
   's: Ali slowly removes the bag. The turtle swims away into the sea. His son is happy, but also sad.',
   'q: Where does the turtle go? | sea | Into the sea.',
   's: His son says, "Dad, there\'s plastic everywhere on this beach." They decide to clean it up.',
   'q: What do they decide to do? | clean | They decide to clean up the beach.',
   's: The next week, fifty people come to help. Now the beach is clean, and every month they come back.',
   'q: How many people come to help? | fifty/50 | Fifty people.',
  ], 'Ali\'s son tells the story', 'At the beach, my dad and I found a turtle with a plastic bag around its leg. Dad removed it and the turtle swam away. But there was plastic everywhere, so we decided to clean the beach. The next week fifty people came to help, and now we clean it together every month.'),
  talk='the environment: pollution, plastic and recycling, saving water and energy, climate change, renewable energy, small actions that help, cleaning up places',
  task='Say three things you do (or will do) to help the environment, and explain why they matter.'),

 dict(id='pl-culture', ar='العادات والثقافات', en='Customs & cultures', bn='রীতি ও সংস্কৃতি', lv='B1',
  exprs='''
In my country, we usually… | في بلدي عادةً… | In my country, we usually eat dinner late. | customs
It's a tradition to… | من العادات إننا… | It's a tradition to visit family on Friday. | customs
It's considered rude to… | يعتبر قلة ذوق إنك… | It's considered rude to eat with your left hand. | manners
It's polite to… | من الذوق إنك… | It's polite to take off your shoes at home. | manners
What's it like in your country? | الوضع عامل إزاي في بلدك؟ | Is it the same, or what's it like in your country? | ask
That's interesting! | ده مثير للاهتمام! | You eat breakfast at noon? That's interesting! | ask
We do things differently. | إحنا بنعمل الحاجات بشكل مختلف | We do things differently, and that's OK. | respect
culture shock | صدمة ثقافية | When I moved here, I had culture shock. | adapt
I'm getting used to… | بدأت أتعود على… | I'm getting used to the food here. | adapt
respect other cultures | يحترم الثقافات التانية | It's important to respect other cultures. | respect
learn from each other | نتعلم من بعض | People from many countries work here. We learn from each other. | respect
a multicultural team | فريق متعدد الثقافات | Our team is very multicultural: eight nationalities! | respect
''',
  words='''
culture | /ˈkʌltʃər/ | كال-تشر | ثقافة | customs
custom | /ˈkʌstəm/ | كاس-تم | عادة | customs
tradition | /trəˈdɪʃən/ | ترا-دِي-شن | تقليد | customs
manners | /ˈmænəz/ | ما-نرز | آداب / ذوق | manners
rude | /ruːd/ | رود | قليل الذوق | manners
polite | /pəˈlaɪt/ | بو-لايت | مؤدب | manners
religion | /rɪˈlɪdʒən/ | ري-لِي-جن | دين | customs
nationality | /ˌnæʃəˈnæləti/ | نا-شا-نا-لا-تي | جنسية | respect
diverse | /daɪˈvɜːs/ | داي-ڤِرس | متنوع | respect
adapt | /əˈdæpt/ | أ-دابت | يتأقلم | adapt
''',
  dialogue='''
A: Can I ask you something? In your country, do people shake hands with everyone?
B: Usually, yes. But it's polite to wait for the other person, especially women.
A: That's interesting. In my country, we usually kiss on the cheek, three times!
B: Three times? I'd get confused!
A: Ha! And what's considered rude where you're from?
B: It's considered rude to refuse food when someone offers it. You should take a little.
A: Same here! Did you have culture shock when you came here?
B: A bit. Dinner at ten at night was strange. But I'm getting used to it.
A: Our team is so multicultural. Eight nationalities!
B: I love it. We learn from each other every day.
A: Next week, let's have a team lunch with food from every country.
B: Great idea!
''',
  story=('pc-shoes-off', 'B1', 'The shoes at the door', 'الجزم اللي على الباب', 'দরজার জুতা', [
   's: Tom is from Canada. His Omani friend, Salim, invites him to dinner at home.',
   'q: Where is Tom from? | canada | Canada.',
   'q: Who invites him? | salim | His friend Salim.',
   's: At the door, Tom sees many shoes. He doesn\'t understand. He walks in with his shoes on.',
   'q: Does Tom take off his shoes? | no | No, he doesn\'t.',
   's: Salim smiles and explains, "In our homes, it\'s polite to take off your shoes." Tom is embarrassed and says sorry.',
   'q: How does Tom feel? | embarrassed | He feels embarrassed.',
   's: Salim laughs. "No problem! You\'re learning." Later, Tom teaches Salim a Canadian custom: pancakes with maple syrup for breakfast.',
   'q: What does Tom teach Salim? | pancakes/maple | Pancakes with maple syrup!',
  ], 'Salim tells the story', 'I invited my Canadian friend Tom to dinner. He walked in with his shoes on, because he didn\'t know our custom. I explained that we take our shoes off at home, and he was embarrassed. I told him not to worry. The next morning he made me pancakes with maple syrup. We learn from each other.'),
  talk='customs and cultures: traditions in the student\'s country, good and bad manners, culture shock, getting used to a new place, working in a multicultural team, respect',
  task='Describe two customs from your country: one about food or guests, and one about manners. Then ask about another culture.'),

 dict(id='pl-volunteer', ar='التطوع ومساعدة الناس', en='Volunteering & helping', bn='স্বেচ্ছাসেবা', lv='B1',
  exprs='''
I volunteer at… | بتطوع في… | I volunteer at a children's hospital. | do
I help out at… | بساعد في… | I help out at the mosque during Ramadan. | do
give something back | يرد الجميل للمجتمع | I want to give something back to my community. | why
make a difference | يعمل فرق | Small acts can make a difference. | why
raise money for… | يجمع فلوس لـ… | We raised money for a family in need. | do
donate | يتبرع | I donate clothes every winter. | do
people in need | الناس المحتاجة | We cook meals for people in need. | do
It's very rewarding. | بيدّي إحساس حلو بالرضا | Volunteering is very rewarding. | why
lend a hand | يمدّ إيد المساعدة | Can you lend a hand with these boxes? | do
a charity | جمعية خيرية | I work with a local charity. | do
It feels good to help. | إحساس حلو إنك تساعد | It feels good to help others. | why
sign up to volunteer | يسجّل كمتطوع | You can sign up to volunteer online. | do
''',
  words='''
volunteer | /ˌvɒlənˈtɪər/ | ڤو-لن-تير | متطوع / يتطوع | do
charity | /ˈtʃærəti/ | تشا-را-تي | جمعية خيرية | do
donate | /dəʊˈneɪt/ | دو-نيت | يتبرع | do
donation | /dəʊˈneɪʃən/ | دو-نيه-شن | تبرع | do
community | /kəˈmjuːnəti/ | كا-ميو-نا-تي | مجتمع | why
kindness | /ˈkaɪndnəs/ | كايند-نِس | طيبة | why
generous | /ˈdʒenərəs/ | جِ-نا-رَس | كريم | why
support | /səˈpɔːt/ | سا-بورت | يدعم | do
rewarding | /rɪˈwɔːdɪŋ/ | ري-وور-دِنج | بيدّي رضا | why
''',
  dialogue='''
A: What are you doing this weekend?
B: I volunteer at a food bank every Saturday. We pack meals for people in need.
A: That's amazing. How did you start?
B: A friend asked me to lend a hand one day, and I loved it.
A: Is it hard work?
B: A bit, but it's very rewarding. It feels good to help.
A: I'd like to give something back too, but I don't have much time.
B: You can sign up for just two hours a month. Every little helps.
A: Really? Then count me in.
B: Great! We're also raising money for a school next month.
A: I can donate some books.
B: Perfect. You'll make a real difference.
''',
  story=('pv-sandwich-man', 'B1', 'One sandwich a day', 'سندوتش كل يوم', 'দিনে একটা স্যান্ডউইচ', [
   's: Every morning, Mr Rahim makes one extra sandwich. He gives it to the man who sleeps near the bus stop.',
   'q: What does Mr Rahim make every morning? | sandwich | One extra sandwich.',
   'q: Who does he give it to? | man/bus stop | The man near the bus stop.',
   's: His neighbours see him. The next day, one neighbour makes an extra sandwich too. Then another, and another.',
   'q: Do the neighbours help too? | yes | Yes, they start to help.',
   's: After a month, forty people make sandwiches. They open a small free kitchen together.',
   'q: How many people help after a month? | forty/40 | Forty people.',
   'q: What do they open? | kitchen | A small free kitchen.',
   's: Mr Rahim says, "I only made one sandwich. But one sandwich can make a difference."',
  ], 'The neighbour tells the story', 'Every morning my neighbour Mr Rahim gave an extra sandwich to the man who sleeps near the bus stop. I saw him and started doing the same. Soon forty of us were making sandwiches, and we opened a small free kitchen. He always says one sandwich can make a difference.'),
  talk='volunteering and helping: charities, donating, helping people in need, why it\'s rewarding, how to start volunteering, small acts of kindness in the community',
  task='Talk about a time you helped someone, or a way you would like to volunteer. Why does it matter to you?'),
 ])

EVENTS = dict(id='events', icon='🎉', ar='الأعياد والمناسبات', en='Holidays & celebrations', bn='উৎসব ও অনুষ্ঠান',
 why='تتكلم عن رمضان والعيد، الأفراح، وأعياد الميلاد، وتعرف تبارك صح.',
 subs=[
 dict(id='ev-ramadan', ar='رمضان والعيد', en='Ramadan & Eid', bn='রমজান ও ঈদ', lv='A2',
  exprs='''
Ramadan Kareem! | رمضان كريم! | Ramadan Kareem to you and your family! | greet
Eid Mubarak! | عيد مبارك! | Eid Mubarak! Have a wonderful day. | greet
I'm fasting. | أنا صايم | No coffee for me, thanks. I'm fasting. | fast
We break our fast at sunset. | بنفطر مع المغرب | We break our fast at sunset with dates and water. | fast
the iftar meal | الفطار في رمضان | Would you like to join us for iftar? | food
the suhoor meal | السحور | I wake up at 3 a.m. for suhoor. | food
We visit our relatives. | بنزور قرايبنا | On Eid, we visit our relatives. | eid
The kids get new clothes. | العيال بتلبس لبس جديد | On Eid, the kids get new clothes and money. | eid
It's a time for family. | وقت للعيلة | Eid is a time for family and forgiveness. | eid
The streets are decorated. | الشوارع متزيّنة | In Ramadan, the streets are decorated with lights. | eid
working hours are shorter | ساعات الشغل أقل | During Ramadan, working hours are shorter. | fast
I miss Ramadan at home. | واحشني رمضان في البيت | I miss Ramadan at home with my mother. | eid
''',
  words='''
Ramadan | /ˈræmədæn/ | را-ما-دان | رمضان | fast
fast | /fɑːst/ | فاست | يصوم | fast
fasting | /ˈfɑːstɪŋ/ | فاس-تِنج | الصيام | fast
sunset | /ˈsʌnset/ | سان-سِت | المغرب / الغروب | fast
dates | /deɪts/ | ديتس | بلح / تمر | food
feast | /fiːst/ | فيست | وليمة / عيد | eid
celebrate | /ˈselɪbreɪt/ | سِ-لي-بريت | يحتفل | eid
decorations | /ˌdekəˈreɪʃənz/ | دِ-كا-ريه-شنز | زينة | eid
lantern | /ˈlæntən/ | لان-ترن | فانوس | eid
charity | /ˈtʃærəti/ | تشا-را-تي | صدقة / خير | eid
''',
  dialogue='''
A: Ramadan Kareem, Fatima!
B: Ramadan Kareem! Are you fasting this year?
A: Yes. It's hard in summer, but I'm used to it.
B: What time do you break your fast?
A: At sunset, around 6:45. We start with dates and water.
B: Would you like to join my family for iftar on Thursday?
A: I'd love to! What should I bring?
B: Nothing! Just come hungry. My mother makes amazing food.
A: And how do you celebrate Eid?
B: We pray in the morning, then we visit our relatives. The kids get new clothes and money.
A: That sounds lovely. I miss Ramadan at home.
B: Then you'll spend it with us. You're family now.
''',
  story=('er-lantern', 'A2', 'The lost lantern', 'الفانوس الضايع', 'হারানো লণ্ঠন', [
   's: It\'s Ramadan. Little Yusuf has a new lantern. He loves it. It\'s red and gold, and it plays music.',
   'q: What colour is the lantern? | red/gold | Red and gold.',
   's: One evening, before iftar, he loses it in the market. He is very sad. He cries.',
   'q: Where does he lose it? | market | In the market.',
   's: At sunset, a man knocks on the door. He has the lantern. "I heard music in the street," he says.',
   'q: How did the man find the lantern? | music | He heard the music.',
   's: Yusuf\'s father says, "Please, break your fast with us." The man joins them for iftar.',
   'q: Does the man stay for iftar? | yes | Yes, he joins them.',
  ], 'Yusuf tells the story', 'In Ramadan I had a red and gold lantern that played music. One evening I lost it in the market, and I cried. At sunset a man knocked on our door with my lantern. He found it because he heard the music. My father invited him to break his fast with us, and now he\'s our friend.'),
  talk='Ramadan and Eid: fasting, iftar and suhoor, family visits, Eid customs, greetings, Ramadan at work, missing home; explaining these to a foreign guest or colleague',
  task='Explain Ramadan and Eid to a foreign guest: what you do, what you eat, and your favourite part.'),

 dict(id='ev-wedding', ar='الأفراح', en='Weddings', bn='বিয়ে', lv='B1',
  exprs='''
They're getting married. | هيتجوزوا | My cousin and her fiancé are getting married in June. | news
Congratulations! | مبروك! | Congratulations on your engagement! | greet
I wish you a lifetime of happiness. | بتمنالكم سعادة العمر كله | I wish you a lifetime of happiness together. | greet
They got engaged. | اتخطبوا | They got engaged last month. | news
I'm invited to a wedding. | أنا معزوم على فرح | I'm invited to a wedding on Friday. | invite
the bride and groom | العروسة والعريس | The bride and groom looked so happy. | wedding
the wedding reception | حفلة الفرح | The reception was at a big hotel. | wedding
What should I wear? | ألبس إيه؟ | It's my first Indian wedding. What should I wear? | invite
We danced all night. | رقصنا طول الليل | The music was great. We danced all night. | wedding
the wedding dress | فستان الفرح | Her wedding dress was beautiful. | wedding
a wedding gift | هدية الفرح | We gave them money as a wedding gift. | invite
the honeymoon | شهر العسل | They're going to Bali for their honeymoon. | news
''',
  words='''
wedding | /ˈwedɪŋ/ | وِ-دِنج | فرح | wedding
marriage | /ˈmærɪdʒ/ | ما-رِدج | جواز | news
bride | /braɪd/ | برايد | عروسة | wedding
groom | /ɡruːm/ | جروم | عريس | wedding
engaged | /ɪnˈɡeɪdʒd/ | إن-جيجد | مخطوب | news
fiancé(e) | /fiˈɒnseɪ/ | في-أون-سيه | خطيب / خطيبة | news
ceremony | /ˈserɪməni/ | سِ-ري-ما-ني | مراسم | wedding
guest | /ɡest/ | جِست | معزوم / ضيف | invite
invitation | /ˌɪnvɪˈteɪʃən/ | إن-ڤي-تيه-شن | دعوة | invite
celebration | /ˌselɪˈbreɪʃən/ | سِ-لي-بريه-شن | احتفال | wedding
''',
  dialogue='''
A: Guess what? My brother is getting married!
B: Congratulations! When's the wedding?
A: In June. They got engaged last year.
B: That's wonderful. Is it a big wedding?
A: Very big. About five hundred guests! The reception is at a hotel by the sea.
B: Wow. Am I invited?
A: Of course! The invitation is in the post.
B: Thank you! What should I wear?
A: Something smart. And bring your dancing shoes. We'll dance all night.
B: Ha! What gift should I give them?
A: Most people give money. They're saving for their honeymoon.
B: Perfect. I wish them a lifetime of happiness.
''',
  story=('ew-cake-fall', 'B1', 'The wedding cake', 'تورتة الفرح', 'বিয়ের কেক', [
   's: It\'s the wedding day. The cake is huge: seven floors, white and gold. Two waiters carry it into the hall.',
   'q: How many floors does the cake have? | seven/7 | Seven floors.',
   's: Suddenly, one waiter slips. The cake falls on the floor! Everybody is silent.',
   'q: What happens to the cake? | falls/floor | It falls on the floor!',
   's: The waiter is very embarrassed. But the bride laughs. "Don\'t worry! We\'ll remember this forever!"',
   'q: Is the bride angry? | no | No. She laughs.',
   's: The groom takes a spoon and eats a piece from the top. Then everyone joins in. It\'s the funniest wedding ever.',
   'q: Who eats first? | groom | The groom.',
  ], 'The waiter tells the story', 'At a big wedding I carried a seven-floor cake into the hall, and I slipped. The cake fell on the floor and everyone went silent. I was so embarrassed. But the bride laughed and said they\'d remember it forever, and the groom ate the first piece with a spoon. Then everyone joined in.'),
  talk='weddings: engagement and marriage news, congratulations, invitations, what to wear and what gift to give, the ceremony and reception, wedding customs in different countries',
  task='Describe a wedding you went to: whose wedding, where it was, what happened, and the best moment.'),

 dict(id='ev-birthday', ar='أعياد الميلاد', en='Birthdays & parties', bn='জন্মদিন ও পার্টি', lv='A2',
  exprs='''
Happy birthday! | عيد ميلاد سعيد! | Happy birthday! Have a great day! | greet
Many happy returns! | كل سنة وانت طيب! | Many happy returns of the day! | greet
How old are you turning? | هتتم كام سنة؟ | How old are you turning this year? | ask
I'm having a party. | هعمل حفلة | I'm having a party on Saturday. Can you come? | party
a surprise party | حفلة مفاجأة | We're planning a surprise party for Mum. | party
blow out the candles | يطفّي الشمع | Make a wish and blow out the candles! | party
Make a wish! | اتمنى أمنية! | Close your eyes and make a wish! | party
What did you get for your birthday? | جالك إيه في عيد ميلادك؟ | What did you get for your birthday? | gifts
It's the thought that counts. | المهم المعنى | It's a small gift, but it's the thought that counts. | gifts
I forgot your birthday! | نسيت عيد ميلادك! | I'm so sorry, I forgot your birthday! | other
Thank you for the lovely gift. | شكراً على الهدية الحلوة | Thank you for the lovely gift. I love it! | gifts
We're celebrating our anniversary. | بنحتفل بعيد جوازنا | We're celebrating our tenth anniversary. | other
''',
  words='''
birthday | /ˈbɜːθdeɪ/ | بِرث-ديه | عيد ميلاد | greet
party | /ˈpɑːti/ | بار-تي | حفلة | party
present / gift | /ˈprezənt/ /ɡɪft/ | برِ-زنت / جِفت | هدية | gifts
candles | /ˈkændəlz/ | كان-دلز | شمع | party
balloons | /bəˈluːnz/ | با-لونز | بالونات | party
wish | /wɪʃ/ | وِش | أمنية | party
surprise | /səˈpraɪz/ | سر-برايز | مفاجأة | party
anniversary | /ˌænɪˈvɜːsəri/ | أ-ني-ڤِر-سا-ري | ذكرى سنوية | other
celebrate | /ˈselɪbreɪt/ | سِ-لي-بريت | يحتفل | party
wrap | /ræp/ | راب (الـ w ساكتة) | يغلّف | gifts
''',
  dialogue='''
A: Psst! We're planning a surprise party for Karim on Friday.
B: For his birthday? How old is he turning?
A: Thirty! Can you bring the balloons?
B: Sure. What are you getting him?
A: A new watch. Everyone is giving a little money.
B: Count me in. … Hi Karim! Happy birthday!
K: Thanks! How did you know?
B: Oh… Facebook! Any plans?
K: No, nothing. Just a quiet evening.
A: … SURPRISE! Happy birthday, Karim!
K: Wow! I can't believe it! Thank you, guys!
B: Now make a wish and blow out the candles!
''',
  story=('eb-wrong-house', 'A2', 'The surprise at the wrong house', 'المفاجأة في البيت الغلط', 'ভুল বাড়িতে সারপ্রাইজ', [
   's: Nadia\'s friends plan a surprise party for her. They hide in the dark living room with a big cake.',
   'q: What are her friends planning? | party/surprise | A surprise party.',
   's: The door opens. They jump and shout, "Surprise! Happy birthday!" But it isn\'t Nadia. It\'s an old man!',
   'q: Who comes in? | old man/man | An old man!',
   's: They are in the wrong house! Nadia lives next door. The old man laughs. "It\'s not my birthday… but I love cake!"',
   'q: Where does Nadia live? | next door | Next door.',
   's: They invite him to Nadia\'s party. Now he comes to every birthday party in the street.',
   'q: Does the man come to the party? | yes | Yes, they invite him.',
  ], 'The old man tells the story', 'One evening I opened my door, and a group of young people jumped out of the dark shouting, "Surprise! Happy birthday!" It wasn\'t my birthday. They were in the wrong house; their friend lived next door. I told them I loved cake anyway, so they invited me to the party. Now I go to every birthday in the street.'),
  talk='birthdays and parties: wishing happy birthday, how old, parties and surprise parties, gifts, candles and wishes, forgetting a birthday, anniversaries',
  task='Plan a surprise birthday party for a friend: who, where, what food, and what gift.'),
 ])

PAPERS = dict(id='papers', icon='📄', ar='الخدمات الحكومية والأوراق', en='Visas & paperwork', bn='ভিসা ও কাগজপত্র',
 why='تتعامل مع التأشيرة والإقامة، تملا استمارة، وتحجز ميعاد رسمي.',
 subs=[
 dict(id='pa-visa', ar='التأشيرة والإقامة', en='Visas & residence', bn='ভিসা ও রেসিডেন্স', lv='B1',
  exprs='''
I'd like to apply for a visa. | عايز أقدّم على فيزا | I'd like to apply for a tourist visa. | apply
What documents do I need? | محتاج أوراق إيه؟ | What documents do I need for a work visa? | apply
My visa expires on… | الفيزا بتخلص يوم… | My visa expires on the 30th of June. | renew
renew my residence permit | أجدّد الإقامة | I need to renew my residence permit. | renew
How long does it take to process? | بتاخد قد إيه عشان تخلص؟ | How long does it take to process? | wait
It's still being processed. | لسه تحت الإجراء | Your application is still being processed. | wait
a copy of your passport | صورة من الباسبور | Please bring a copy of your passport. | docs
passport photos | صور باسبور | You need two passport photos. | docs
proof of employment | ما يثبت إنك شغال | We need a letter as proof of employment. | docs
the application fee | رسوم التقديم | The application fee is 300 dirhams. | apply
My application was approved. | طلبي اتقبل | Good news! My application was approved. | wait
My application was rejected. | طلبي اترفض | My application was rejected. Can I apply again? | wait
''',
  words='''
visa | /ˈviːzə/ | ڤي-زا | تأشيرة | apply
residence | /ˈrezɪdəns/ | رِ-زي-دانس | إقامة | renew
permit | /ˈpɜːmɪt/ | بِر-مِت | تصريح | renew
expire | /ɪkˈspaɪər/ | إكس-باير | ينتهي | renew
renew | /rɪˈnjuː/ | ري-نيو | يجدد | renew
document | /ˈdɒkjumənt/ | دوك-يو-منت | مستند | docs
application | /ˌæplɪˈkeɪʃən/ | أب-لي-كيه-شن | طلب | apply
approve | /əˈpruːv/ | أ-برووڤ | يوافق | wait
reject | /rɪˈdʒekt/ | ري-جِكت | يرفض | wait
sponsor | /ˈspɒnsər/ | سبون-سر | كفيل | docs
embassy | /ˈembəsi/ | إم-با-سي | سفارة | apply
''',
  dialogue='''
C: Good morning. I need to renew my residence permit. It expires next month.
O: Of course. Do you have your passport and Emirates ID?
C: Yes, here they are.
O: Thank you. We also need two passport photos and proof of employment.
C: I have a letter from my company. Is that OK?
O: Yes, that's fine. You'll also need a medical test.
C: How long does it take to process?
O: Usually about two weeks. The application fee is 500 dirhams.
C: Can I pay by card?
O: Yes. I'll give you a reference number to check your application online.
C: Great. And if there's a problem?
O: We'll send you a message. Don't worry. It's usually approved.
''',
  story=('pv-photo-smile', 'B1', 'The photo without a smile', 'الصورة من غير ابتسامة', 'হাসি ছাড়া ছবি', [
   's: Rashid needs passport photos for his visa. He goes to a photo shop and gives his best smile.',
   'q: What does Rashid need? | passport photos/photos | Passport photos.',
   's: At the visa office, the officer says, "Sorry, these photos are rejected. You can\'t smile in visa photos."',
   'q: Why are the photos rejected? | smile | Because he is smiling!',
   's: He goes back to the shop. He tries to look serious. But every time, he laughs!',
   'q: Can he look serious? | no | No, he keeps laughing.',
   's: The photographer tells him a very sad story about a lost cat. Finally, Rashid looks serious. Click! The photos are perfect.',
   'q: What story does the photographer tell? | cat | A sad story about a lost cat.',
  ], 'The photographer tells the story', 'A man came for visa photos and smiled his biggest smile, but the visa office rejected them. When he came back, he couldn\'t stop laughing. So I told him a very sad story about a lost cat. Finally he looked serious, and I took the perfect photo. Then he laughed again.'),
  talk='visas and residence: applying for or renewing a visa or residence permit, documents needed, fees, processing time, approval or rejection; the AI is the government officer',
  task='You need to renew your visa. Ask what documents you need, how much it costs, and how long it takes.'),

 dict(id='pa-forms', ar='ملء استمارة', en='Filling in forms', bn='ফর্ম পূরণ', lv='A2',
  exprs='''
Could you fill in this form? | ممكن تملا الاستمارة دي؟ | Could you fill in this form, please? | fill
Write in capital letters. | اكتب بالحروف الكبيرة | Please write in capital letters. | fill
first name / surname | الاسم الأول / اسم العيلة | Write your first name and surname here. | fields
date of birth | تاريخ الميلاد | Date of birth: day, month, year. | fields
place of birth | مكان الميلاد | Place of birth: Dhaka. | fields
marital status | الحالة الاجتماعية | Marital status: single or married? | fields
Sign and date it. | امضي واكتب التاريخ | Sign and date it at the bottom. | fill
Leave this part blank. | سيب الجزء ده فاضي | Leave this part blank. It's for office use. | fill
What does this mean? | ده معناه إيه؟ | Sorry, what does "occupation" mean? | ask
Is this correct? | كده صح؟ | I wrote my address here. Is this correct? | ask
I made a mistake. Can I have a new form? | غلطت، ممكن استمارة جديدة؟ | I made a mistake. Can I have a new form? | ask
Tick the box. | علّم على المربع | Tick the box if you agree. | fill
''',
  words='''
form | /fɔːm/ | فورم | استمارة | fill
surname | /ˈsɜːneɪm/ | سِر-نيم | اسم العيلة | fields
address | /əˈdres/ | أ-درِس | عنوان | fields
occupation | /ˌɒkjuˈpeɪʃən/ | أوك-يو-بيه-شن | المهنة | fields
nationality | /ˌnæʃəˈnæləti/ | نا-شا-نا-لا-تي | الجنسية | fields
signature | /ˈsɪɡnətʃər/ | سِج-نا-تشر | إمضاء | fill
capital letters | /ˈkæpɪtəl ˈletəz/ | كا-بي-تل لِ-ترز | حروف كبيرة | fill
blank | /blæŋk/ | بلانك | فاضي | fill
required | /rɪˈkwaɪəd/ | ري-كوايرد | مطلوب | fill
optional | /ˈɒpʃənəl/ | أوب-شا-نال | اختياري | fill
''',
  dialogue='''
O: Good morning. Please fill in this form. Write in capital letters.
C: OK. Sorry, what does "occupation" mean?
O: It means your job.
C: Ah, I see. Receptionist. And "marital status"?
O: Single, married, divorced or widowed.
C: Married. What about this part?
O: Leave that part blank. It's for office use only.
C: OK. Oh no, I made a mistake in my date of birth. Can I have a new form?
O: No problem, you can just cross it out and write it again.
C: Thanks. Where do I sign?
O: Sign and date it at the bottom, please. And tick this box.
C: Done! Is this correct?
''',
  story=('pf-cat-form', 'A2', 'The form for the cat', 'استمارة القطة', 'বিড়ালের ফর্ম', [
   's: Lina takes her cat to the vet. The receptionist gives her a long form. Name, date of birth, occupation…',
   'q: Where does Lina take her cat? | vet | To the vet.',
   's: Lina is tired, and she writes her own name and her own job on the form: "Lina, teacher."',
   'q: Whose name does she write? | her own/lina | Her own name!',
   's: The vet comes out and says, "Lina? Please come in. And… you\'re a teacher? Interesting!" Everyone in the waiting room laughs.',
   'q: Why do people laugh? | form/name/teacher | Because she wrote her own name and job, not the cat\'s!',
   's: Lina laughs too. She fills in a new form: "Name: Mishmish. Occupation: sleeping."',
   'q: What is the cat\'s name? | mishmish | Mishmish.',
  ], 'The vet tells the story', 'A tired woman brought her cat to my clinic and filled in the form with her own name and her own job. So I called her in as the patient! Everyone in the waiting room laughed, and so did she. On the new form, she wrote that the cat\'s name was Mishmish, and its occupation was sleeping.'),
  talk='filling in forms: personal details (name, surname, date and place of birth, address, occupation, marital status), asking what a word means, mistakes, signing; at a government office, bank or clinic',
  task='Say your details out loud as if you are filling in a form: full name, date and place of birth, nationality, occupation and address.'),

 dict(id='pa-appt', ar='المواعيد الرسمية', en='Official appointments', bn='সরকারি অ্যাপয়েন্টমেন্ট', lv='B1',
  exprs='''
I'd like to book an appointment. | عايز أحجز ميعاد | I'd like to book an appointment at the embassy. | book
Book online in advance. | احجز أونلاين قبلها | You must book online in advance. | book
the next available appointment | أقرب ميعاد متاح | The next available appointment is on the 14th. | book
Please take a number. | خد رقم من فضلك | Please take a number and wait. | there
Wait until your number is called. | استنى لحد ما ينادوا رقمك | Wait until your number is called. | there
Which counter should I go to? | أروح أنهي شباك؟ | Which counter should I go to? | there
I've been waiting for two hours. | بقالي ساعتين مستني | I've been waiting for two hours. Is there a problem? | there
Come back tomorrow with… | ارجع بكرة ومعاك… | Come back tomorrow with the original document. | after
the original and a copy | الأصل وصورة | Bring the original and a copy. | after
It must be stamped. | لازم يتختم | This document must be stamped. | after
a reference number | رقم مرجعي | Keep your reference number. | after
reschedule the appointment | يغيّر الميعاد | Can I reschedule the appointment? | book
''',
  words='''
appointment | /əˈpɔɪntmənt/ | أ-بوينت-منت | ميعاد | book
office | /ˈɒfɪs/ | أو-فِس | مكتب | there
counter | /ˈkaʊntər/ | كاون-تر | شباك | there
queue | /kjuː/ | كيو | طابور | there
stamp | /stæmp/ | ستامب | ختم | after
original | /əˈrɪdʒɪnəl/ | أو-رِي-جي-نال | الأصل | after
copy | /ˈkɒpi/ | كو-بي | صورة / نسخة | after
official | /əˈfɪʃəl/ | أو-في-شال | رسمي | book
online | /ˌɒnˈlaɪn/ | أون-لاين | أونلاين | book
reference | /ˈrefərəns/ | رِ-فرنس | مرجع | after
''',
  dialogue='''
C: Excuse me, I have an appointment at ten. Where should I go?
O: Please take a number from the machine and wait until your number is called.
C: OK. … Number 47. Which counter should I go to?
O: Counter 5, please. How can I help?
C: I need to get my degree certificate stamped.
O: Do you have the original and a copy?
C: I have the original. I didn't bring a copy.
O: Sorry, we need both. You can make a copy downstairs.
C: OK. Do I need a new appointment?
O: No, just come back to counter 5 when you're ready.
C: Thank you. Will I get a reference number?
O: Yes, it's on your receipt. You can collect it in three days.
''',
  story=('pa-number-99', 'B1', 'Number 99', 'رقم 99', 'নম্বর ৯৯', [
   's: Mr Karim goes to a government office. He takes a number: 99. The screen says: now serving number 12.',
   'q: What is Mr Karim\'s number? | 99/ninety-nine | Number 99.',
   'q: What number is the screen showing? | 12/twelve | Number 12.',
   's: He waits one hour, two hours, three hours. He reads the newspaper three times.',
   'q: How long does he wait? | three hours/3 | Three hours.',
   's: Finally, the screen says 99. He runs to the counter. The officer says, "Sorry, you need a copy of your passport."',
   'q: What does he need? | copy/passport | A copy of his passport.',
   's: Mr Karim smiles and opens his bag. He has five copies, ten photos and every document. The officer is amazed. "Done in two minutes!"',
   'q: How long does it take in the end? | two minutes/2 | Two minutes!',
  ], 'Mr Karim tells the story', 'I took number 99 at the government office, and the screen showed number 12. I waited three hours and read the newspaper three times. When my number came, the officer asked for a copy of my passport. Luckily, I had five copies, ten photos and every document. It was done in two minutes.'),
  talk='official appointments: booking online, taking a number, finding the counter, waiting, documents (originals, copies, stamps), reference numbers, rescheduling; at a government office or embassy',
  task='You are at a government office. Ask where to go, explain what you need, and ask when you can collect your document.'),
 ])

FUTURE = dict(id='future', icon='🌟', ar='الأحلام والمستقبل', en='Dreams & the future', bn='স্বপ্ন ও ভবিষ্যৎ',
 why='تتكلم عن خططك وطموحك، وتدّي وتاخد نصيحة.',
 subs=[
 dict(id='fu-plans', ar='الخطط', en='Plans', bn='পরিকল্পনা', lv='A2',
  exprs='''
I'm going to… | ناوي… | I'm going to start a course next month. | plans
I'm planning to… | بخطط إني… | I'm planning to visit my family in summer. | plans
I'd like to… | نفسي… | I'd like to buy a car next year. | plans
I'm thinking of… | بفكر إني… | I'm thinking of changing my job. | plans
next year / in five years | السنة الجاية / بعد 5 سنين | In five years, I want to have my own business. | time
What are your plans for…? | إيه خططك لـ…؟ | What are your plans for the weekend? | ask
I haven't decided yet. | لسه ما قررتش | I haven't decided yet. Maybe Dubai, maybe Doha. | plans
It depends on… | على حسب… | It depends on my salary. | plans
I hope to… | بتمنى… | I hope to get a promotion this year. | plans
If everything goes well… | لو كل حاجة مشيت كويس… | If everything goes well, I'll get married next year. | plans
step by step | خطوة خطوة | I'm saving money step by step. | plans
''',
  words='''
plan | /plæn/ | بلان | خطة | plans
goal | /ɡəʊl/ | جول | هدف | plans
future | /ˈfjuːtʃər/ | فيو-تشر | المستقبل | time
decide | /dɪˈsaɪd/ | دي-سايد | يقرر | plans
save | /seɪv/ | سيڤ | يحوّش | plans
achieve | /əˈtʃiːv/ | أ-تشيڤ | يحقق | plans
target | /ˈtɑːɡɪt/ | تار-جِت | هدف | plans
deadline | /ˈdedlaɪn/ | دِد-لاين | آخر ميعاد | time
''',
  dialogue='''
A: So, what are your plans for next year?
B: I'm planning to take an English course. I'd like to get a better job.
A: Great idea. Which job?
B: I'm thinking of applying for a supervisor position at a big hotel.
A: Nice! Are you going to stay in Muscat?
B: I haven't decided yet. It depends on the job.
A: And what about the long term? In five years?
B: I hope to have my own small café one day.
A: That's a big dream!
B: I know. I'm saving money step by step.
A: If everything goes well, I'll be your first customer.
B: Deal! Free coffee for you.
''',
  story=('fp-list-fridge', 'A2', 'The list on the fridge', 'الورقة اللي على التلاجة', 'ফ্রিজের তালিকা', [
   's: On New Year\'s Day, Amal writes a list and puts it on the fridge: "1. Learn English. 2. Learn to swim. 3. Visit my grandma every week."',
   'q: Where does Amal put the list? | fridge | On the fridge.',
   'q: What is number 2? | swim | Learn to swim.',
   's: Every morning, she sees the list. In March, she starts an English course. In June, she learns to swim.',
   'q: When does she learn to swim? | june | In June.',
   's: But she forgets number 3. One day her grandma calls. "Amal, where are you?"',
   'q: What does she forget? | grandma/visit | To visit her grandma every week.',
   's: Amal feels bad. Now she visits her grandma every Friday, and they have English lessons together!',
   'q: What do they do together now? | english | English lessons!',
  ], 'Grandma tells the story', 'My granddaughter wrote a list of plans on her fridge: learn English, learn to swim, and visit me every week. She did the first two, but she forgot me! I called her, and she felt bad. Now she visits every Friday, and she teaches me English. Next year, maybe I\'ll learn to swim too.'),
  talk='plans: going to, planning to, thinking of, hoping to; plans for the weekend, next year and in five years; saving money, studying, changing jobs',
  task='Talk about your plans: one plan for this month, one for next year, and one for the next five years.'),

 dict(id='fu-dreams', ar='الطموح', en='Ambitions & dreams', bn='উচ্চাকাঙ্ক্ষা ও স্বপ্ন', lv='B1',
  exprs='''
My dream is to… | حلمي إني… | My dream is to open my own hotel. | dream
I've always wanted to… | طول عمري نفسي… | I've always wanted to travel around the world. | dream
One day, I'll… | في يوم من الأيام هـ… | One day, I'll speak English fluently. | dream
If I had more money, I would… | لو معايا فلوس أكتر كنت… | If I had more money, I would study abroad. | dream
work hard to achieve… | يشتغل بجد عشان يحقق… | I work hard to achieve my goals. | effort
Never give up. | عمرك ما تستسلم | It's difficult, but never give up. | effort
Believe in yourself. | آمن بنفسك | Believe in yourself. You can do it. | effort
It's never too late. | عمره ما يبقى متأخر | You're 40? It's never too late to start. | effort
My dream came true. | حلمي اتحقق | I got the job at the big hotel. My dream came true! | dream
I'm proud of how far I've come. | فخور بالمسافة اللي قطعتها | I'm proud of how far I've come. | effort
follow your dreams | امشي ورا أحلامك | My father told me to follow my dreams. | dream
''',
  words='''
dream | /driːm/ | دريم | حلم | dream
ambition | /æmˈbɪʃən/ | أم-بِي-شن | طموح | dream
ambitious | /æmˈbɪʃəs/ | أم-بِي-شَس | طموح (صفة) | dream
success | /səkˈses/ | سَك-سِس | نجاح | effort
successful | /səkˈsesfəl/ | سَك-سِس-فل | ناجح | effort
effort | /ˈefət/ | إي-فرت | مجهود | effort
challenge | /ˈtʃælɪndʒ/ | تشا-لِنج | تحدي | effort
confidence | /ˈkɒnfɪdəns/ | كون-في-دانس | ثقة | effort
determined | /dɪˈtɜːmɪnd/ | دي-تِر-مِند | مصمم | effort
inspire | /ɪnˈspaɪər/ | إن-سباير | يلهم | dream
''',
  dialogue='''
A: Can I ask you something personal? What's your biggest dream?
B: I've always wanted to open my own hotel. A small one, by the sea.
A: That's a beautiful dream.
B: Thanks. If I had more money, I would start now. But I'm saving.
A: You're very ambitious. I admire that.
B: What about you?
A: My dream is to speak English fluently and work in London.
B: You can do it. Your English is getting better every day.
A: Sometimes I think it's too late. I'm 35.
B: It's never too late! Believe in yourself.
A: Thanks. That really helps.
B: Never give up. One day, we'll both look back and be proud.
''',
  story=('fd-cleaner-manager', 'B1', 'From cleaner to manager', 'من عامل نضافة لمدير', 'ক্লিনার থেকে ম্যানেজার', [
   's: Twenty years ago, Bilal started work at a hotel as a cleaner. He didn\'t speak any English.',
   'q: What was Bilal\'s first job? | cleaner | A cleaner.',
   'q: Did he speak English then? | no | No, not at all.',
   's: Every night, after work, he learned ten new English words. He listened to guests and practised with them.',
   'q: How many words did he learn every night? | ten/10 | Ten new words.',
   's: After five years, he became a receptionist. After ten years, a supervisor.',
   'q: What was his job after five years? | receptionist | Receptionist.',
   's: Today, Bilal is the hotel manager. He tells every new cleaner, "My dream came true. Yours can too. Never give up."',
   'q: What is Bilal\'s job today? | manager | He\'s the hotel manager.',
  ], 'Bilal tells the story', 'Twenty years ago I started as a cleaner in this hotel, and I didn\'t speak any English. Every night I learned ten new words and practised with the guests. After five years I became a receptionist, then a supervisor, and today I am the manager. I tell every new employee: my dream came true, and yours can too.'),
  talk='ambitions and dreams: biggest dream, what the student has always wanted to do, what they would do with more money or time, working hard, confidence, never giving up, dreams that came true',
  task='Talk about your biggest dream: what it is, why it matters to you, and what you are doing now to achieve it.'),

 dict(id='fu-advice', ar='نصيحة', en='Giving & asking for advice', bn='পরামর্শ', lv='B1',
  exprs='''
What should I do? | أعمل إيه؟ | I have two job offers. What should I do? | ask
Can I ask your advice? | ممكن آخد رأيك؟ | Can I ask your advice about something? | ask
What would you do? | لو مكاني هتعمل إيه؟ | What would you do in my situation? | ask
You should… | المفروض… | You should talk to your manager. | give
Why don't you…? | ما تـ…؟ | Why don't you take a short course? | give
If I were you, I'd… | لو مكانك كنت… | If I were you, I'd take the job in Dubai. | give
Have you thought about…? | فكرت في…؟ | Have you thought about studying online? | give
It might be a good idea to… | يمكن تكون فكرة كويسة إنك… | It might be a good idea to save some money first. | give
Thanks, that's really helpful. | شكراً، ده مفيد جداً | Thanks, that's really helpful advice. | respond
That's good advice. | دي نصيحة كويسة | That's good advice. I'll try it. | respond
I'll think about it. | هفكر فيها | Interesting idea. I'll think about it. | respond
''',
  words='''
advice | /ədˈvaɪs/ | أد-ڤايس | نصيحة (اسم) | ask
advise | /ədˈvaɪz/ | أد-ڤايز | ينصح (فعل) | give
suggest | /səˈdʒest/ | سا-جِست | يقترح | give
suggestion | /səˈdʒestʃən/ | سا-جِس-تشن | اقتراح | give
option | /ˈɒpʃən/ | أوب-شن | اختيار | ask
decision | /dɪˈsɪʒən/ | دي-سِي-جن | قرار | ask
situation | /ˌsɪtʃuˈeɪʃən/ | سِ-تشو-ييه-شن | موقف | ask
experience | /ɪkˈspɪəriəns/ | إكس-بي-ري-انس | خبرة / تجربة | give
helpful | /ˈhelpfəl/ | هِلب-فل | مفيد | respond
''',
  dialogue='''
A: Can I ask your advice about something?
B: Of course. What's up?
A: I have two job offers. One pays more, but it's in another city. What should I do?
B: Hmm. What does your family think?
A: My wife wants to stay here, near her parents.
B: If I were you, I'd stay. Family is important. Have you thought about asking for a raise here?
A: No, I haven't. Do you think it's a good idea?
B: Why not? Tell your manager about the other offer. It might be a good idea.
A: That's good advice. I'll think about it.
B: And whatever you decide, I'm sure it'll be the right choice.
A: Thanks, that's really helpful.
B: Any time!
''',
  story=('fa-grandpa-advice', 'B1', 'Grandpa\'s three pieces of advice', 'تلات نصايح من جدو', 'দাদুর তিনটি পরামর্শ', [
   's: Before Sami travels abroad for work, his grandfather gives him an envelope. "Open it only when you have a problem."',
   'q: What does Grandpa give Sami? | envelope | An envelope.',
   's: In his first month, Sami is lonely. He opens the envelope. It says: "1. Smile and say hello to everyone."',
   'q: What is the first piece of advice? | smile/hello | Smile and say hello to everyone.',
   's: Soon he has many friends. In his second month, he has money problems. The second piece of advice: "2. Spend less than you earn."',
   'q: What is the second piece of advice? | spend less | Spend less than you earn.',
   's: After a year, Sami is happy and successful. He reads the last one: "3. Now call your grandfather." Sami laughs and calls him.',
   'q: What is the third piece of advice? | call | Call your grandfather!',
  ], 'Grandpa tells the story', 'Before my grandson travelled for work, I gave him an envelope with three pieces of advice. When he felt lonely, he read the first: smile and say hello to everyone. When he had money problems, he read the second: spend less than you earn. After a year, happy and successful, he read the last one: now call your grandfather. And he did.'),
  talk='asking for and giving advice: job decisions, studying, money, moving abroad, family; should, why don\'t you, if I were you, have you thought about; responding to advice',
  task='A friend wants to work abroad. Give them three pieces of advice, using "you should", "why don\'t you" and "if I were you".'),
 ])
