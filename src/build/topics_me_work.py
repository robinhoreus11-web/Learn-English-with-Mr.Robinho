# Life Topics v15 · "Me and my life" and "Work". All sentences, dialogues and stories are our own.

ME = dict(id='me', icon='👋', ar='التعارف وأنا وحياتي', en='Me and my life', bn='আমি ও আমার জীবন',
 why='أول ما تقابل حد: تعرّف نفسك، وتحكي عن يومك وعيلتك من غير ما تقف.',
 subs=[
 dict(id='m-intro', ar='عن نفسي', en='Introducing yourself', bn='নিজের পরিচয়', lv='A1',
  exprs='''
Nice to meet you. | اتشرفت بمعرفتك | Hi, I'm Omar. Nice to meet you. | hello
Let me introduce myself. | خليني أعرّفك بنفسي | Let me introduce myself. My name is Sara. | hello
Where are you from? | انت منين؟ | Where are you from, originally? | origin
I'm from… but I live in… | أنا من… بس عايش في… | I'm from Egypt, but I live in Dubai. | origin
I grew up in… | اتربيت في… | I grew up in a small village near the sea. | origin
What do you do? | بتشتغل إيه؟ | So, what do you do? | job
I work as a… | بشتغل… | I work as a receptionist at a hotel. | job
I'm in my twenties / thirties. | عندي عشرينات / تلاتينات | I'm in my late twenties. | age
I've been living here for… | بقالي عايش هنا… | I've been living here for three years. | origin
In my free time, I like… | في وقت فراغي بحب… | In my free time, I like playing football. | hobby
I'm really into… | أنا بموت في… | I'm really into cooking these days. | hobby
I'm not a big fan of… | مش بحب… أوي | I'm not a big fan of shopping. | hobby
I speak … and a little … | بتكلم… وشوية… | I speak Arabic and a little English. | lang
I'm learning English because… | بتعلم إنجليزي عشان… | I'm learning English because I need it at work. | lang
What about you? | وانت؟ | I love the beach. What about you? | chat
Me too. / Me neither. | وأنا كمان / ولا أنا | "I don't like coffee." "Me neither." | chat
That sounds interesting. | ده شكله مثير للاهتمام | You're a pilot? That sounds interesting. | chat
How long have you been here? | بقالك هنا قد إيه؟ | How long have you been here in Oman? | chat
I'm married with two kids. | متجوز ومعايا عيلين | I'm married with two kids. | family
I'm single. | أنا سنجل | I'm single, and I live with my brother. | family
my hometown | بلدي اللي اتولدت فيها | My hometown is famous for its dates. | origin
I'm the kind of person who… | أنا من النوع اللي… | I'm the kind of person who wakes up early. | personality
I'd describe myself as… | أوصف نفسي إني… | I'd describe myself as calm and friendly. | personality
It was nice talking to you. | كان لطيف الكلام معاك | It was nice talking to you. See you around! | chat
Let's keep in touch. | خلينا على تواصل | Let's keep in touch. Here's my number. | chat
Sorry, what was your name again? | آسف، اسمك كان إيه؟ | Sorry, what was your name again? | hello
You can call me… | ممكن تقولّي… | My name is Mohammed, but you can call me Mo. | hello
I'm originally from… | أصلاً من… | I'm originally from Bangladesh. | origin
''',
  words='''
introduce | /ˌɪntrəˈdjuːs/ | إن-ترو-ديوس | يعرّف | hello
nationality | /ˌnæʃəˈnæləti/ | نا-شا-نا-لا-تي | الجنسية | origin
hometown | /ˈhəʊmtaʊn/ | هوم-تاون | البلد الأصلية | origin
hobby | /ˈhɒbi/ | هو-بي | هواية | hobby
married | /ˈmærid/ | ما-ريد | متجوز | family
single | /ˈsɪŋɡəl/ | سِن-جل | مش متجوز | family
friendly | /ˈfrendli/ | فرِند-لي | ودود | personality
shy | /ʃaɪ/ | شاي | خجول | personality
outgoing | /ˌaʊtˈɡəʊɪŋ/ | آوت-جو-إنج | اجتماعي | personality
hard-working | /ˌhɑːdˈwɜːkɪŋ/ | هارد-وِر-كِنج | شغّيل | personality
neighbour | /ˈneɪbər/ | ني-بر | جار | origin
abroad | /əˈbrɔːd/ | أ-برود | في الخارج | origin
background | /ˈbækɡraʊnd/ | باك-جراوند | الخلفية / الأصل | origin
interested in | /ˈɪntrəstɪd ɪn/ | إن-ترِس-تِد إن | مهتم بـ | hobby
career | /kəˈrɪər/ | كا-رير | المسيرة المهنية | job
language | /ˈlæŋɡwɪdʒ/ | لان-جويدج | لغة | lang
''',
  dialogue='''
A: Hi! I don't think we've met. I'm Lina.
B: Nice to meet you, Lina. I'm Karim.
A: Nice to meet you too. Where are you from, Karim?
B: I'm from Egypt, but I've been living here in Dubai for four years.
A: Oh, nice. What do you do?
B: I work as a receptionist at a hotel. What about you?
A: I'm a nurse. So, what do you like doing in your free time?
B: I'm really into football. I play every Friday. And you?
A: I love reading and cooking. I'm not a big fan of sport, to be honest.
B: That's fine! My English isn't perfect, by the way. I'm still learning.
A: Your English is great! It was nice talking to you.
B: You too. Let's keep in touch.
''',
  story=('mi-two-karims', 'A1', 'Two men called Karim', 'اتنين اسمهم كريم', 'দুজন করিম', [
   's: At a party, a man says, "Hi! I\'m Karim." The other man laughs. "Me too! I\'m Karim too!"',
   'q: What is the first man\'s name? | karim | His name is Karim.',
   'q: What is the second man\'s name? | karim | His name is Karim too!',
   's: "Where are you from?" "I\'m from Cairo." "No way! Me too!"',
   'q: Where are they from? | cairo | They are both from Cairo.',
   's: "What do you do?" "I work as a chef." "Me too! I\'m a chef too!"',
   'q: What do they do? | chef | They are both chefs.',
   's: "Do you like football?" The first Karim says, "Yes!" The second Karim says, "No, I\'m not a big fan of football. I love tennis."',
   'q: Do both men like football? | no | No. One likes football, and one likes tennis.',
   'q: What does the second Karim love? | tennis | He loves tennis.',
  ], 'One Karim tells the story', 'At a party I met a man. His name was Karim, like me! He was from Cairo, like me, and he was a chef, like me. Finally we found one difference: I love football, but he isn\'t a big fan. He loves tennis. Now we are good friends.'),
  talk='introducing yourself to a new person: name, where you are from, where you live, your job, hobbies, languages; ask questions back',
  task='Introduce yourself for one minute: your name, where you are from, your job, and what you like doing in your free time.'),

 dict(id='m-day', ar='يومي وروتيني', en='My daily routine', bn='আমার দৈনন্দিন রুটিন', lv='A2',
  exprs='''
I usually get up at… | عادةً بصحى الساعة… | I usually get up at six o'clock. | morning
The first thing I do is… | أول حاجة بعملها… | The first thing I do is drink a glass of water. | morning
I have breakfast at home. | بفطر في البيت | I have breakfast at home with my kids. | morning
I take a shower. | باخد دش | I take a quick shower before work. | morning
I get dressed. | بلبس | I get dressed and leave at 7:30. | morning
I leave the house at… | بخرج من البيت الساعة… | I leave the house at half past seven. | morning
It takes me … to get to work. | بياخد مني… عشان أوصل الشغل | It takes me twenty minutes to get to work. | work
I start work at… | ببدأ الشغل الساعة… | I start work at eight and finish at four. | work
I have a lunch break. | عندي بريك الغدا | I have a lunch break at one. | work
I'm on the night shift this week. | أنا شيفت بالليل الأسبوع ده | I'm on the night shift this week. | work
After work, I… | بعد الشغل… | After work, I go to the gym. | evening
I get home at about… | بوصل البيت حوالي… | I get home at about six. | evening
I cook dinner. | بطبخ العشا | I cook dinner for my family. | evening
I do the housework. | بعمل شغل البيت | On Saturdays, I do the housework. | evening
I do the washing-up. | بغسل المواعين | My wife cooks and I do the washing-up. | evening
I relax / chill out. | بريّح / بفصل | In the evening, I chill out in front of the TV. | evening
I scroll on my phone. | بقلّب في الموبايل | I scroll on my phone for too long at night. | evening
I go to bed at around… | بنام حوالي… | I go to bed at around eleven. | night
I'm a morning person. | أنا بحب الصبح وبصحى بدري | I'm a morning person. I love early mornings. | night
I'm a night owl. | أنا سهران على طول | I'm a night owl. I'm never sleepy before 1 a.m. | night
On weekends, I… | في الويك إند… | On weekends, I visit my parents. | weekend
I sleep in. | بنام لحد متأخر | On Fridays, I sleep in until ten. | weekend
I run errands. | بقضي مشاوير | On Saturday mornings, I run errands. | weekend
I'm always in a rush. | أنا دايماً مستعجل | In the morning, I'm always in a rush. | morning
Every day is the same. | كل يوم زي التاني | Every day is the same: work, eat, sleep. | chat
It depends on the day. | على حسب اليوم | It depends on the day. Sometimes I finish at three. | chat
once a week / twice a week | مرة في الأسبوع / مرتين | I go swimming twice a week. | weekend
hardly ever / never | نادراً / أبداً | I hardly ever eat fast food. | chat
''',
  words='''
routine | /ruːˈtiːn/ | رو-تين | روتين | chat
alarm | /əˈlɑːm/ | أ-لارم | منبّه | morning
shift | /ʃɪft/ | شِفت | وردية | work
commute | /kəˈmjuːt/ | كا-ميوت | مشوار الشغل | work
breakfast | /ˈbrekfəst/ | برِك-فاست | فطار | morning
housework | /ˈhaʊswɜːk/ | هاوس-وِرك | شغل البيت | evening
laundry | /ˈlɔːndri/ | لون-دري | الغسيل | evening
weekend | /ˌwiːkˈend/ | ويك-إند | نهاية الأسبوع | weekend
usually | /ˈjuːʒuəli/ | يو-جوا-لي | عادةً | chat
sometimes | /ˈsʌmtaɪmz/ | سام-تايمز | أحياناً | chat
rarely | /ˈreəli/ | رير-لي | نادراً | chat
nap | /næp/ | ناب | تعسيلة | evening
exhausted | /ɪɡˈzɔːstɪd/ | إج-زوس-تِد | مرهق جداً | evening
busy | /ˈbɪzi/ | بِي-زي | مشغول | chat
schedule | /ˈʃedjuːl/ | شِد-يول | جدول | work
errand | /ˈerənd/ | إي-راند | مشوار | weekend
''',
  dialogue='''
A: You look tired. What's your day like?
B: Busy! I usually get up at five-thirty because I start work at seven.
A: Five-thirty? That's early! Are you a morning person?
B: Not really. I'm a night owl, but I have no choice.
A: How long does it take you to get to work?
B: About forty minutes by bus. I'm always in a rush in the morning.
A: And after work?
B: I get home at about four, have a nap, and then I cook dinner.
A: What do you do in the evening?
B: I chill out, scroll on my phone, and go to bed at around midnight.
A: Midnight? No wonder you're tired!
B: I know. On weekends, I sleep in until ten!
''',
  story=('md-lazy-alarm', 'A2', 'The alarm clock that went on holiday', 'المنبّه اللي أخد إجازة', 'যে অ্যালার্ম ছুটিতে গেল', [
   's: Every morning, Tom\'s alarm clock rings at six. Tom gets up, takes a shower and goes to work.',
   'q: What time does the alarm ring? | six/6 | It rings at six o\'clock.',
   's: One Monday, the alarm clock doesn\'t ring. On the table, there is a little note: "I\'m tired. I\'m going on holiday."',
   'q: Does the alarm ring on Monday? | no | No, it doesn\'t ring.',
   'q: What does the note say? | tired/holiday | It says, "I\'m tired. I\'m going on holiday."',
   's: Tom wakes up at ten. He is very late! He runs to work without breakfast.',
   'q: What time does Tom wake up? | ten/10 | He wakes up at ten.',
   'q: Does he have breakfast? | no | No, he doesn\'t. He is in a rush.',
   's: His boss smiles. "Don\'t worry, Tom. Today is a holiday. The office is closed."',
   'q: Is the office open? | no/closed | No, it\'s closed. It\'s a holiday!',
  ], 'The alarm clock tells the story', 'I ring at six every single day. On Monday I was tired, so I left Tom a note and took a holiday. Tom woke up at ten and ran to work without breakfast. But I knew something he didn\'t: Monday was a holiday, and the office was closed.'),
  talk='daily routine: what time the student gets up, work hours, commute, evenings and weekends; morning person or night owl; how often they do things',
  task='Describe a normal day for you, from the morning to the night. Use at least five times, like "at seven".'),

 dict(id='m-family', ar='العيلة', en='Family', bn='পরিবার', lv='A2',
  exprs='''
I come from a big family. | أنا من عيلة كبيرة | I come from a big family. I have five brothers. | size
I'm an only child. | أنا وحيد مليش إخوات | I'm an only child, so my parents spoil me. | size
I'm the oldest / youngest. | أنا الكبير / الصغير | I'm the youngest of four children. | size
Do you have any brothers or sisters? | عندك إخوات؟ | Do you have any brothers or sisters? | size
I have two older sisters. | عندي أختين أكبر مني | I have two older sisters and one younger brother. | size
My parents live in… | أهلي عايشين في… | My parents live in a village near Alexandria. | parents
I look like my father. | أنا شبه أبويا | Everyone says I look like my father. | looks
I take after my mother. | طالع لأمي (في الطبع) | I take after my mother. We're both very patient. | looks
We get on really well. | إحنا متفاهمين جداً | My brother and I get on really well. | relation
We don't get on. | مش متفاهمين | My cousin and I don't really get on. | relation
I'm very close to… | أنا قريب جداً من… | I'm very close to my grandmother. | relation
I miss my family. | وحشتني عيلتي | I work abroad, so I miss my family a lot. | abroad
I call them every day. | بكلمهم كل يوم | I call them every day on video. | abroad
I visit them once a year. | بزورهم مرة في السنة | I visit them once a year, in the summer. | abroad
My son is three years old. | ابني عنده 3 سنين | My son is three years old and very funny. | kids
We're expecting a baby. | مستنيين بيبي | We're expecting a baby in March! | kids
bring up children | يربي أطفال | It's not easy to bring up children today. | kids
my in-laws | أهل جوزي / مراتي | We have dinner with my in-laws every Friday. | relatives
my relatives | قرايبي | All my relatives came to the wedding. | relatives
my cousin | ابن عمي/خالي… | My cousin is like a brother to me. | relatives
extended family | العيلة الكبيرة | In my country, the extended family is very important. | relatives
We have a family get-together. | بنتجمع كعيلة | We have a family get-together every Eid. | relatives
He's a family man. | راجل بيته | My father is a real family man. | relation
run in the family | وراثة في العيلة | Being tall runs in the family. | looks
She's pregnant. | هي حامل | My sister is pregnant with twins. | kids
twins | توأم | My cousins are twins. I can't tell them apart. | kids
''',
  words='''
parents | /ˈpeərənts/ | بي-رنتس | الأب والأم | parents
siblings | /ˈsɪblɪŋz/ | سِب-لِنجز | إخوات | size
cousin | /ˈkʌzən/ | كا-زن | ابن/بنت العم أو الخال | relatives
nephew | /ˈnefjuː/ | نِف-يو | ابن الأخ/الأخت | relatives
niece | /niːs/ | نيس | بنت الأخ/الأخت | relatives
aunt | /ɑːnt/ | آنت | عمة/خالة | relatives
uncle | /ˈʌŋkəl/ | آن-كل | عم/خال | relatives
grandparents | /ˈɡrænpeərənts/ | جران-بي-رنتس | الجد والجدة | relatives
husband | /ˈhʌzbənd/ | هاز-باند | جوز | relation
wife | /waɪf/ | وايف | مراة | relation
daughter | /ˈdɔːtər/ | دو-تر (الـ gh ساكتة) | بنت | kids
son | /sʌn/ | سان | ابن | kids
relative | /ˈrelətɪv/ | رِ-لا-تِف | قريب (من العيلة) | relatives
wedding | /ˈwedɪŋ/ | وِ-دِنج | فرح | relatives
raise | /reɪz/ | ريز | يربّي | kids
close | /kləʊs/ | كلوس | قريب (في العلاقة) | relation
''',
  dialogue='''
A: Is that a photo of your family?
B: Yes! That's my mum and dad, and these are my two older sisters.
A: You look like your dad!
B: Everyone says that. But I take after my mum. We're both quiet.
A: Do you get on well with your sisters?
B: Really well. I'm very close to the oldest one. And you? Do you have any brothers or sisters?
A: No, I'm an only child. But I have about thirty cousins!
B: Thirty? Wow, that's a big extended family.
A: Yes, we have a big family get-together every Eid. It's crazy but fun.
B: Do your parents live here?
A: No, they live in Bangladesh. I miss them a lot, so I call them every day.
B: That's lovely. I visit my parents once a year, in the summer.
''',
  story=('mf-grandma-phone', 'A2', 'Grandma\'s first video call', 'أول فيديو كول لتيتة', 'দাদির প্রথম ভিডিও কল', [
   's: Ali works abroad. He misses his family, so he buys his grandmother a new phone.',
   'q: Where does Ali work? | abroad | He works abroad.',
   'q: What does he buy his grandmother? | phone | He buys her a new phone.',
   's: He calls her on video. But he can only see her ear! "Grandma, I can only see your ear!"',
   'q: What can Ali see? | ear | He can only see her ear!',
   's: His little cousin, Mona, helps Grandma. Now Ali can see her face. Grandma is smiling.',
   'q: Who helps Grandma? | mona/cousin | His little cousin, Mona, helps her.',
   's: Grandma says, "I can see you! You look like your grandfather!" Then the whole family comes to say hello.',
   'q: Who does Ali look like? | grandfather | He looks like his grandfather.',
   'q: Is it a happy call? | yes | Yes! The whole family says hello.',
  ], 'Grandma tells the story', 'My grandson Ali works abroad, and he sent me a new phone. When he called me on video, he could only see my ear! My little granddaughter Mona showed me how to hold it. Then I saw his face. He looks just like his grandfather. Now the whole family talks to him every evening.'),
  talk='family: brothers and sisters, parents, who you look like, who you are close to, relatives, missing family when you live abroad, family get-togethers',
  task='Talk about your family for one minute: who is in it, who you look like, who you are close to, and when you see them.'),
 ])

WORK = dict(id='work', icon='💼', ar='الشغل والوظيفة', en='Work & jobs', bn='কাজ ও চাকরি',
 why='مقابلة العمل، يومك في الشغل، والكلام مع المدير والزملاء بثقة.',
 subs=[
 dict(id='w-interview', ar='مقابلة العمل', en='The job interview', bn='চাকরির ইন্টারভিউ', lv='B1',
  exprs='''
Tell me about yourself. | احكيلي عن نفسك | Let's start. Tell me about yourself. | questions
Why do you want this job? | ليه عايز الوظيفة دي؟ | Why do you want this job? | questions
What are your strengths? | إيه نقاط قوتك؟ | What are your strengths and weaknesses? | questions
Where do you see yourself in five years? | تشوف نفسك فين بعد 5 سنين؟ | Where do you see yourself in five years? | questions
Why should we hire you? | ليه نشغّلك؟ | Why should we hire you and not someone else? | questions
I have … years of experience in… | عندي… سنين خبرة في… | I have four years of experience in hotels. | answers
I'm good at… | أنا شاطر في… | I'm good at solving problems quickly. | answers
I work well under pressure. | بشتغل كويس تحت الضغط | I work well under pressure, even on busy nights. | answers
I'm a team player. | بحب الشغل في فريق | I'm a team player. I like helping my colleagues. | answers
I'm a fast learner. | بتعلم بسرعة | I'm a fast learner, and I love new challenges. | answers
One of my weaknesses is… | من نقاط ضعفي… | One of my weaknesses is public speaking, but I'm working on it. | answers
In my previous job, I… | في شغلي اللي فات… | In my previous job, I trained new staff. | answers
I'm responsible for… | أنا مسؤول عن… | I'm responsible for the morning shift. | answers
I'm looking for a new challenge. | بدوّر على تحدي جديد | I'm looking for a new challenge in a bigger hotel. | answers
I'd love to grow with your company. | نفسي أكبر مع شركتكم | I'd love to grow with your company. | answers
Do you have any questions for us? | عندك أسئلة لينا؟ | Do you have any questions for us? | end
What does a typical day look like? | اليوم العادي في الشغل شكله إيه؟ | What does a typical day look like in this job? | end
What are the working hours? | مواعيد الشغل إيه؟ | What are the working hours? | end
What's the salary range? | المرتب في حدود كام؟ | Could you tell me the salary range? | end
When can you start? | تقدر تبدأ إمتى؟ | When can you start? | end
We'll be in touch. | هنتواصل معاك | Thank you for coming. We'll be in touch. | end
Thank you for the opportunity. | شكراً على الفرصة | Thank you for the opportunity. | end
apply for a job | يقدّم على وظيفة | I applied for a job as a chef. | apply
send my CV | أبعت السي ڤي | I sent my CV last week. | apply
a job offer | عرض شغل | I got a job offer from a hotel in Doha! | apply
get the job | ياخد الوظيفة | I got the job! I start on Sunday. | apply
''',
  words='''
interview | /ˈɪntəvjuː/ | إن-تر-ڤيو | مقابلة | questions
candidate | /ˈkændɪdət/ | كان-دي-دات | متقدم للوظيفة | apply
experience | /ɪkˈspɪəriəns/ | إكس-بي-ري-انس | خبرة | answers
skill | /skɪl/ | سكِل | مهارة | answers
strength | /streŋθ/ | سترِنث | نقطة قوة | questions
weakness | /ˈwiːknəs/ | ويك-نِس | نقطة ضعف | questions
qualification | /ˌkwɒlɪfɪˈkeɪʃən/ | كوا-لي-في-كيه-شن | مؤهل | apply
salary | /ˈsæləri/ | سا-لا-ري | مرتب | end
employer | /ɪmˈplɔɪər/ | إم-بلوي-ير | صاحب الشغل | apply
position | /pəˈzɪʃən/ | بو-زِي-شن | منصب / وظيفة | apply
reliable | /rɪˈlaɪəbəl/ | ري-لاي-أ-بل | يُعتمد عليه | answers
motivated | /ˈməʊtɪveɪtɪd/ | مو-تي-ڤيه-تِد | متحمس | answers
achievement | /əˈtʃiːvmənt/ | أ-تشيڤ-منت | إنجاز | answers
reference | /ˈrefərəns/ | رِ-فرنس | توصية | apply
resume / CV | /ˈrezjumeɪ/ /ˌsiːˈviː/ | ري-زو-ميه / سي ڤي | السيرة الذاتية | apply
deadline | /ˈdedlaɪn/ | دِد-لاين | آخر ميعاد | apply
''',
  dialogue='''
I: Good morning. Please have a seat. So, tell me about yourself.
C: Good morning. I'm Hassan. I have five years of experience in hotels, mostly at the front desk.
I: Why do you want this job?
C: I'm looking for a new challenge, and your hotel is famous for great service.
I: What are your strengths?
C: I work well under pressure, and I'm a team player. In my previous job, I trained new staff.
I: And one of your weaknesses?
C: Sometimes I take on too much work. Now I'm learning to ask for help.
I: Good answer. Do you have any questions for us?
C: Yes. What does a typical day look like, and what are the working hours?
I: Eight-hour shifts, five days a week. When can you start?
C: In two weeks. Thank you for the opportunity.
''',
  story=('wi-nervous-chair', 'B1', 'The chair that answered', 'الكرسي اللي جاوب', 'যে চেয়ার উত্তর দিল', [
   's: Noor has a job interview at ten. She is very nervous. Her hands are cold.',
   'q: What time is the interview? | ten/10 | It\'s at ten o\'clock.',
   'q: How does Noor feel? | nervous | She feels very nervous.',
   's: The manager says, "Tell me about yourself." Noor opens her mouth, but no words come out.',
   'q: Can Noor speak? | no | No! No words come out.',
   's: Suddenly, a voice from her chair says, "She has five years of experience, and she\'s a fast learner!"',
   'q: Who speaks? | chair | Her chair speaks!',
   's: Noor laughs, and she isn\'t nervous any more. "Sorry, my chair is very excited. But it\'s right. I\'m a fast learner, and I work well under pressure."',
   'q: Is Noor nervous now? | no | No, she isn\'t. She laughs.',
   'q: Does she get the job? | yes | Yes! She gets the job. And the chair gets a new office.',
  ], 'The manager tells the story', 'This morning I interviewed a young woman. She was so nervous that she couldn\'t speak. Then, I promise, her chair answered for her! She laughed, relaxed, and answered every question perfectly. She works well under pressure and learns fast. We hired her.'),
  talk='a job interview: the AI is the interviewer; tell me about yourself, strengths and weaknesses, experience, why this job, questions for the employer',
  task='Answer this interview question for one minute: "Tell me about yourself." Say your experience, two strengths, and why you want the job.'),

 dict(id='w-day', ar='يومي في الشغل', en='A day at work', bn='কাজের একটি দিন', lv='B1',
  exprs='''
I'm in charge of… | أنا مسؤول عن… | I'm in charge of the night team. | tasks
My job involves… | شغلي فيه… | My job involves talking to guests all day. | tasks
I deal with… | بتعامل مع… | I deal with complaints and special requests. | tasks
I have a meeting at… | عندي اجتماع الساعة… | I have a meeting at ten with the manager. | meetings
I'm snowed under. | أنا غرقان في الشغل | Sorry, I can't help. I'm snowed under today. | busy
I'm running late. | أنا متأخر | I'm running late. I'll be there in ten minutes. | busy
meet a deadline | يلحق آخر ميعاد | We need to meet the deadline on Friday. | busy
work overtime | يشتغل ساعات إضافية | I worked overtime three days this week. | busy
take a break | ياخد بريك | Let's take a ten-minute break. | break
call in sick | يتصل يقول إنه عيان | Ahmed called in sick today. | absence
take a day off | ياخد يوم إجازة | I'd like to take a day off next Thursday. | absence
I'm on leave next week. | أنا إجازة الأسبوع الجاي | I'm on leave next week, so ask Sara. | absence
cover a shift | يغطي شيفت حد | Can you cover my shift on Saturday? | shifts
swap shifts | يبدّلوا الشيفتات | Can we swap shifts this weekend? | shifts
I'll get back to you. | هرجعلك | Let me check, and I'll get back to you. | emails
Please find attached… | مرفق… | Please find attached the report for May. | emails
I'm following up on… | بتابع بخصوص… | I'm following up on my email from Monday. | emails
Could you send it to me by…? | ممكن تبعتهولي قبل…؟ | Could you send it to me by 3 p.m.? | emails
Let's go over the plan. | خلينا نراجع الخطة | Before the event, let's go over the plan. | meetings
Any questions so far? | في أسئلة لحد دلوقتي؟ | That's the new system. Any questions so far? | meetings
I'll take care of it. | هتصرف فيها | Don't worry about the booking. I'll take care of it. | tasks
It's not my department. | ده مش قسمي | Sorry, it's not my department. Let me find the right person. | tasks
I clock in at… | بأبصم الساعة… | I clock in at 6:55 every morning. | shifts
My shift ends at… | الشيفت بتاعي بيخلص… | My shift ends at three. | shifts
work from home | يشتغل من البيت | On Fridays, I work from home. | tasks
get paid | ياخد مرتبه | We get paid at the end of the month. | pay
''',
  words='''
colleague | /ˈkɒliːɡ/ | كو-ليج | زميل | tasks
department | /dɪˈpɑːtmənt/ | دي-بارت-منت | قسم | tasks
task | /tɑːsk/ | تاسك | مهمة | tasks
meeting | /ˈmiːtɪŋ/ | مي-تِنج | اجتماع | meetings
report | /rɪˈpɔːt/ | ري-بورت | تقرير | emails
schedule | /ˈʃedjuːl/ | شِد-يول | جدول | shifts
overtime | /ˈəʊvətaɪm/ | أو-ڤر-تايم | ساعات إضافية | busy
deadline | /ˈdedlaɪn/ | دِد-لاين | آخر ميعاد | busy
workload | /ˈwɜːkləʊd/ | وِرك-لود | حجم الشغل | busy
attachment | /əˈtætʃmənt/ | أ-تاتش-منت | مرفق | emails
training | /ˈtreɪnɪŋ/ | تري-نِنج | تدريب | tasks
uniform | /ˈjuːnɪfɔːm/ | يو-ني-فورم | يونيفورم | shifts
payslip | /ˈpeɪslɪp/ | بيه-سلِب | قسيمة المرتب | pay
promotion | /prəˈməʊʃən/ | برو-مو-شن | ترقية | pay
efficient | /ɪˈfɪʃənt/ | إي-في-شنت | كفء | tasks
responsible | /rɪˈspɒnsəbəl/ | ري-سبون-سا-بل | مسؤول | tasks
''',
  dialogue='''
A: Morning, Rashid! You look stressed.
B: I am. I'm snowed under. Two people called in sick, so I'm covering their shifts.
A: Oh no. When does your shift end?
B: It should end at three, but I'll probably work overtime again.
A: Can I help with anything?
B: Actually, yes. Could you deal with the group booking? It's not my department, but the manager asked me.
A: Sure, I'll take care of it. Send me the email.
B: Thanks! I'll forward it now. And we have a meeting at eleven to go over the plan for the conference.
A: OK. By the way, can we swap shifts next Friday? I'd like to take a day off.
B: No problem. I'll check the schedule and get back to you.
A: You're a star. Take a break soon, OK?
B: I will. Maybe in 2030!
''',
  story=('wd-coffee-machine', 'B1', 'The coffee machine that went on strike', 'ماكينة القهوة اللي عملت إضراب', 'যে কফি মেশিন ধর্মঘট করল', [
   's: At the office, everybody drinks coffee from the old machine. Today, it shows a message: "No coffee. I am on strike."',
   'q: Where is the machine? | office | It\'s at the office.',
   'q: What does the message say? | strike/no coffee | It says, "No coffee. I am on strike."',
   's: The manager asks, "Why?" The machine says, "I work overtime every day. I never take a break. And nobody says thank you."',
   'q: Does the machine take breaks? | no/never | No, it never takes a break.',
   'q: What does nobody say? | thank you | Nobody says thank you.',
   's: The team has a meeting. They decide: the machine gets a break every afternoon, and everybody says "thank you".',
   'q: What do they decide? | break/thank | It gets a break every afternoon, and everybody says thank you.',
   's: The next morning, the coffee is better than ever. The machine even makes little hearts in the milk.',
   'q: Is the coffee good now? | yes/better | Yes! It\'s better than ever.',
  ], 'The coffee machine tells the story', 'I made coffee for the whole office every day: early mornings, overtime, no breaks, and not one thank you. So I went on strike. The team had a meeting and gave me a break every afternoon, and now everybody thanks me. I\'m so happy that I draw little hearts in the milk.'),
  talk='a day at work: tasks and responsibilities, shifts, meetings, deadlines, being busy, asking a colleague for help, swapping shifts, emails',
  task='Describe what you do at work on a normal day: your main tasks, who you deal with, and the busiest part of the day.'),

 dict(id='w-boss', ar='الزملاء والمدير', en='Colleagues & the boss', bn='সহকর্মী ও বস', lv='B1',
  exprs='''
Do you have a minute? | عندك دقيقة؟ | Excuse me, do you have a minute? | ask
Could I ask you a favour? | ممكن أطلب منك خدمة؟ | Could I ask you a favour? | ask
Would it be possible to…? | ينفع…؟ | Would it be possible to leave early today? | ask
I was wondering if… | كنت بسأل لو… | I was wondering if I could change my shift. | ask
I'd like to discuss… | عايز أتكلم في… | I'd like to discuss my salary. | ask
Sorry to bother you. | آسف على الإزعاج | Sorry to bother you, but the printer is broken. | ask
I made a mistake. | أنا غلطت | I made a mistake with the booking. I'm sorry. | problems
It won't happen again. | مش هتتكرر | I'm sorry I was late. It won't happen again. | problems
I need some help with… | محتاج مساعدة في… | I need some help with the new software. | ask
Thanks for your support. | شكراً على دعمك | Thanks for your support this week. | praise
Great job! / Well done! | شغل ممتاز! / برافو! | Great job on the event yesterday! | praise
I really appreciate it. | أنا مقدّر ده جداً | You stayed late to help me. I really appreciate it. | praise
I see your point, but… | فاهم وجهة نظرك، بس… | I see your point, but I think we need more staff. | disagree
To be honest… | بصراحة… | To be honest, I'm not happy with my schedule. | disagree
Can we find a solution? | نقدر نلاقي حل؟ | I can't work every weekend. Can we find a solution? | disagree
I'm not comfortable with… | مش مرتاح لـ… | I'm not comfortable with working alone at night. | disagree
get on well with colleagues | متفاهم مع زمايله | I get on well with my colleagues. | team
team spirit | روح الفريق | Our team spirit is amazing. | team
give feedback | يدّي رأي / ملاحظات | My manager gives feedback every month. | praise
ask for a raise | يطلب زيادة | I'm going to ask for a raise. | money
ask for a day off | يطلب إجازة يوم | I asked for a day off for my sister's wedding. | ask
My boss is very supportive. | مديري بيدعمني جداً | My boss is very supportive and fair. | team
He's always on my back. | هو مش سايبني في حالي | My supervisor is always on my back. | problems
Keep up the good work. | كمّل كده | Keep up the good work! | praise
I'll do my best. | هعمل اللي أقدر عليه | It's a big task, but I'll do my best. | ask
''',
  words='''
manager | /ˈmænɪdʒər/ | ما-نا-جر | مدير | team
supervisor | /ˈsuːpəvaɪzər/ | سو-بر-ڤاي-زر | مشرف | team
staff | /stɑːf/ | ستاف | الموظفين | team
favour | /ˈfeɪvər/ | فيه-ڤر | خدمة / معروف | ask
feedback | /ˈfiːdbæk/ | فيد-باك | ملاحظات / رأي | praise
appreciate | /əˈpriːʃieɪt/ | أ-بري-شي-ييت | يقدّر | praise
raise | /reɪz/ | ريز | زيادة مرتب | money
conflict | /ˈkɒnflɪkt/ | كون-فلِكت | خلاف | disagree
solution | /səˈluːʃən/ | سو-لو-شن | حل | disagree
fair | /feər/ | فير | عادل | team
supportive | /səˈpɔːtɪv/ | سا-بور-تِف | داعم | team
polite | /pəˈlaɪt/ | بو-لايت | مؤدب | ask
apologise | /əˈpɒlədʒaɪz/ | أ-بو-لا-جايز | يعتذر | problems
complain | /kəmˈpleɪn/ | كوم-بلين | يشتكي | problems
teamwork | /ˈtiːmwɜːk/ | تيم-وِرك | العمل الجماعي | team
respect | /rɪˈspekt/ | ري-سبِكت | احترام | team
''',
  dialogue='''
E: Excuse me, Mr Faris. Do you have a minute?
M: Of course, Amira. Come in. What's up?
E: I was wondering if I could take a day off next Thursday. It's my sister's wedding.
M: Congratulations! That should be fine. Can someone cover your shift?
E: Yes, Huda said she can cover it.
M: Great. Anything else?
E: Actually, yes. To be honest, I'm not comfortable working alone on the night shift.
M: I see your point. It's a big hotel. Let me look at the schedule, and we'll find a solution.
E: Thank you. I really appreciate it.
M: No problem. And by the way, great job with the VIP guests last week.
E: Thanks! I did my best.
M: Keep up the good work. And enjoy the wedding!
''',
  story=('wb-boss-swap', 'B1', 'The day the boss became a receptionist', 'اليوم اللي المدير بقى فيه موظف استقبال', 'যেদিন বস রিসেপশনিস্ট হলেন', [
   's: Mr Salem is the hotel manager. He thinks the receptionists\' job is easy. One day, he decides to try it.',
   'q: What is Mr Salem\'s job? | manager | He is the hotel manager.',
   'q: Does he think the job is easy or hard? | easy | He thinks it\'s easy.',
   's: At nine, three groups arrive at the same time. The phone rings. A guest complains about the Wi-Fi.',
   'q: How many groups arrive? | three/3 | Three groups arrive at the same time.',
   's: Mr Salem is snowed under. He calls a receptionist, Dina. "Dina, could I ask you a favour? Please help me!"',
   'q: Who does he call? | dina | He calls Dina.',
   'q: What does he ask for? | help/favour | He asks for help.',
   's: Dina helps him, calm and fast. At the end of the day, Mr Salem says, "Great job. I really appreciate your work. Tomorrow, everyone gets a raise."',
   'q: What does everyone get? | raise | Everyone gets a raise!',
  ], 'Dina tells the story', 'Our manager thought our job was easy, so he tried it for a day. At nine o\'clock three groups arrived, the phone rang, and a guest complained. He was snowed under and asked me for a favour. I helped him, and at the end of the day he said he really appreciated our work. Then he gave everyone a raise!'),
  talk='talking to a boss and colleagues politely: asking for a day off or a favour, apologising for a mistake, disagreeing politely, giving and receiving praise, asking for a raise',
  task='Ask your manager politely for a day off next week. Say why, and offer a solution for your shift.'),
 ])
