# Mini-stories with questions: original stories written for our learners (hotel staff in the Gulf, students in Egypt, friends in Bangladesh).
# The method (a statement, then many quick easy questions, answered out loud; the same story retold from another point of view)
# is a well-known teaching technique; every story, sentence and character here is our own.
# Beat syntax: "s:" a statement; "q:" question | accepted answers separated by / | the teacher's full answer.
def S(id, lv, title, ar, bn, beats, pov_title, pov):
    out = []
    for b in beats:
        k, rest = b.split(':', 1)
        if k == 's': out.append({'t': 's', 'x': rest.strip()})
        else:
            q, acc, ans = [p.strip() for p in rest.split('|')]
            out.append({'t': 'q', 'x': q, 'ok': [a.strip().lower() for a in acc.split('/')], 'a': ans})
    return {'id': id, 'tag': TAGS.get(id, ''), 'lv': lv, 'title': title, 'ar': ar, 'bn': bn, 'beats': out, 'pov_title': pov_title, 'pov': pov}

TAGS = {'cat-guest': 'hotel', 'talking-bus': 'study', 'giant-mango': 'food', 'alarm-clock': 'work', 'snow-guest': 'hotel', 'interview': 'work', 'lost-tourist': 'travel',
        'hundred-teas': 'food', 'singing-lift': 'hotel', 'passport': 'travel', 'parrot-fan': 'football', 'grandma-online': 'family'}
STORIES = [
 S('cat-guest', 'A2', 'The cat who booked a room', 'القطة اللي حجزت أوضة', 'যে বিড়াল ঘর বুক করল', [
  's: Karim is a receptionist at a big hotel in Dubai.',
  'q: Is Karim a doctor? | no | No, he isn\'t a doctor. He is a receptionist.',
  'q: Where does Karim work? | hotel/dubai | He works at a big hotel in Dubai.',
  's: One night, a small grey cat walks into the hotel and sits on the front desk.',
  'q: Is the cat big or small? | small | The cat is small. A small grey cat.',
  'q: Where does the cat sit? | desk/front | It sits on the front desk.',
  's: The cat looks at Karim and says, "I would like a room with a sea view, please."',
  'q: Can the cat talk? | yes/can | Yes! The cat can talk. Amazing!',
  'q: What kind of room does the cat want? | sea/view | It wants a room with a sea view.',
  's: Karim smiles and says, "Of course. How many nights?" The cat says, "Nine nights. I have nine lives."',
  'q: How many nights does the cat want to stay? | nine/9 | Nine nights, because it has nine lives.',
  'q: Is Karim angry? | no | No, he isn\'t angry. He smiles. He is a great receptionist.',
 ], 'The same story, in the past', 'Last year, Karim worked as a receptionist at a big hotel in Dubai. One night, a small grey cat walked into the hotel and sat on the front desk. The cat looked at Karim and said, "I would like a room with a sea view, please." Karim smiled and asked, "How many nights?" The cat said, "Nine nights. I have nine lives."'),
 S('talking-bus', 'A2', 'Mona and the talking bus', 'منى والأتوبيس اللي بيتكلم', 'মোনা আর কথা বলা বাস', [
  's: Mona is a student in Alexandria. Every morning, she takes the bus to the university.',
  'q: Where is Mona from? | alexandria | She is from Alexandria.',
  'q: Does Mona take a taxi to the university? | no/bus | No, she doesn\'t take a taxi. She takes the bus.',
  's: One morning, the bus stops and says, "Good morning, Mona. Today, you are my only passenger."',
  'q: Who says good morning? | bus | The bus says good morning!',
  'q: How many passengers are on the bus? | one/1/only/mona | Only one passenger: Mona.',
  's: The bus does not go to the university. It goes to the beach.',
  'q: Does the bus go to the university? | no/beach | No, it doesn\'t. It goes to the beach.',
  's: Mona is surprised, but she is happy. She studies English on the beach all day.',
  'q: Is Mona sad? | no/happy | No, she isn\'t sad. She is happy.',
  'q: What does Mona study? | english | She studies English, on the beach!',
 ], 'The same story, in the future', 'Tomorrow, Mona will take the bus to the university. The bus will stop and say, "Good morning, Mona. Today, you are going to be my only passenger." The bus won\'t go to the university. It will go to the beach. Mona will be surprised, but she will be happy. She will study English on the beach all day.'),
 S('giant-mango', 'A2', 'Rafiq and the giant mango', 'رفيق والمانجاية العملاقة', 'রফিক আর বিশাল আম', [
  's: Rafiq is a chef in Dhaka. He makes the best mango juice in the city.',
  'q: What is Rafiq\'s job? | chef/cook | He is a chef.',
  'q: What does he make? | mango/juice | He makes mango juice, the best in the city.',
  's: One day, a farmer brings him a giant mango. It is as big as a car.',
  'q: Is the mango small? | no/big/giant | No! It isn\'t small. It is giant, as big as a car.',
  'q: Who brings the mango? | farmer | A farmer brings the mango.',
  's: Rafiq needs ten friends and a ladder to cut it.',
  'q: How many friends does he need? | ten/10 | He needs ten friends, and a ladder.',
  's: They make juice for the whole street. Two hundred people drink it.',
  'q: Do ten people drink the juice? | no/two hundred/200 | No. Two hundred people drink it!',
  'q: Is the juice good? | yes/good/best | Yes, of course. It is the best mango juice in Dhaka.',
 ], 'The same story, told by Rafiq', 'I am Rafiq, and I am a chef in Dhaka. I make the best mango juice in the city. One day, a farmer brought me a giant mango. It was as big as a car! I needed ten friends and a ladder to cut it. We made juice for the whole street, and two hundred people drank it.'),
 S('alarm-clock', 'A2', 'Omar\'s lazy alarm clock', 'منبّه عمر الكسلان', 'ওমরের অলস অ্যালার্ম ঘড়ি', [
  's: Omar has a new alarm clock. But the alarm clock is very lazy.',
  'q: Is the alarm clock old? | no/new | No, it isn\'t old. It is new.',
  'q: Is the alarm clock lazy? | yes/lazy | Yes, it is very lazy.',
  's: Every morning at six, it says, "Five more minutes, please," and goes back to sleep.',
  'q: What time does it ring? | six/6 | It should ring at six.',
  'q: What does it say? | five/minutes | It says, "Five more minutes, please."',
  's: Omar is late for work every day. His manager is not happy.',
  'q: Is Omar early for work? | no/late | No, he isn\'t early. He is late every day.',
  's: So Omar buys a rooster. Now the rooster wakes up Omar and the alarm clock.',
  'q: What does Omar buy? | rooster/chicken | He buys a rooster.',
  'q: Who wakes up the alarm clock? | rooster | The rooster does!',
 ], 'The same story, in the past', 'Omar had a new alarm clock, but it was very lazy. Every morning at six, it said, "Five more minutes, please," and went back to sleep. Omar was late for work every day, and his manager wasn\'t happy. So Omar bought a rooster. After that, the rooster woke up Omar and the alarm clock.'),
 S('snow-guest', 'B1', 'The guest who wanted snow', 'الضيف اللي كان عايز تلج', 'যে অতিথি বরফ চাইলেন', [
  's: Mr. Lee is staying at a desert hotel. It is fifty degrees outside.',
  'q: Where is Mr. Lee staying? | desert/hotel | He is staying at a desert hotel.',
  'q: Is it cold outside? | no/hot/fifty/50 | No, it isn\'t cold. It is fifty degrees, very hot.',
  's: He calls reception and asks for snow in his room.',
  'q: What does he ask for? | snow | He asks for snow, in his room!',
  's: The receptionist, Aisha, doesn\'t say no. She sends ice, white sheets and a small fan.',
  'q: Does Aisha say no? | no/doesn\'t | No, she doesn\'t say no. She finds a creative solution.',
  'q: What does she send? | ice/sheets/fan | She sends ice, white sheets and a small fan.',
  's: Mr. Lee builds a tiny snowman and posts a photo online. The hotel gets a hundred new bookings.',
  'q: What does Mr. Lee build? | snowman | He builds a tiny snowman.',
  'q: How many new bookings does the hotel get? | hundred/100 | A hundred new bookings!',
 ], 'The same story, in the future', 'Next summer, Mr. Lee is going to stay at a desert hotel. It will be fifty degrees outside. He will call reception and ask for snow in his room. Aisha won\'t say no. She will send ice, white sheets and a small fan. Mr. Lee will build a tiny snowman, and the hotel will get a hundred new bookings.'),
 S('interview', 'A2', 'Lina\'s first interview in English', 'أول مقابلة شغل لِلينا بالإنجليزي', 'লিনার প্রথম ইংরেজি ইন্টারভিউ', [
  's: Lina has a job interview at nine o\'clock. The interview is in English.',
  'q: What time is the interview? | nine/9 | At nine o\'clock.',
  'q: Is the interview in Arabic? | no/english | No, it isn\'t. It is in English.',
  's: Lina is nervous. Her hands are cold and her heart is fast.',
  'q: Is Lina relaxed? | no/nervous | No, she isn\'t relaxed. She is nervous.',
  's: The manager asks, "Tell me about yourself." Lina takes a deep breath and smiles.',
  'q: What does the manager ask? | about yourself/tell me | "Tell me about yourself."',
  'q: What does Lina do first? | breath/breathe/smile | She takes a deep breath and smiles.',
  's: She speaks slowly and clearly. Two days later, she gets the job.',
  'q: Does she speak fast? | no/slowly | No, she speaks slowly and clearly.',
  'q: Does Lina get the job? | yes/gets | Yes, she does! She gets the job.',
 ], 'The same story, told by Lina', 'I had a job interview at nine o\'clock, and it was in English. I was nervous. My hands were cold and my heart was fast. The manager asked, "Tell me about yourself." I took a deep breath and smiled. I spoke slowly and clearly, and two days later, I got the job!'),
 S('lost-tourist', 'A2', 'The taxi driver and the lost tourist', 'سواق التاكسي والسايحة التايهة', 'ট্যাক্সিচালক আর হারানো পর্যটক', [
  's: Jamal drives a taxi in Dhaka. One evening, a tourist gets in. She is lost.',
  'q: What does Jamal drive? | taxi | He drives a taxi.',
  'q: Is the tourist lost? | yes/lost | Yes, she is lost.',
  's: She says, "Please take me to my hotel." But she doesn\'t know the name of the hotel.',
  'q: Does she know the name of the hotel? | no/doesn\'t | No, she doesn\'t know the name.',
  's: She only remembers a big blue door and a man selling tea outside.',
  'q: What colour is the door? | blue | The door is blue.',
  'q: What does the man outside sell? | tea | He sells tea.',
  's: Jamal knows every tea seller in the city. In ten minutes, they find the hotel.',
  'q: How long does it take? | ten/10 | Ten minutes.',
  'q: Is Jamal a good driver? | yes/good | Yes, he is a very good driver. He knows the whole city.',
 ], 'The same story, in the past', 'Jamal drove a taxi in Dhaka. One evening, a lost tourist got in. She said, "Please take me to my hotel," but she didn\'t know its name. She only remembered a big blue door and a man selling tea outside. Jamal knew every tea seller in the city, and in ten minutes they found the hotel.'),
 S('hundred-teas', 'A2', 'One hundred cups of tea', 'مية كوباية شاي', 'একশো কাপ চা', [
  's: Hassan works in an office in Cairo. He loves tea. He drinks tea all day.',
  'q: Where does Hassan work? | office/cairo | He works in an office in Cairo.',
  'q: Does Hassan love coffee? | no/tea | No, he doesn\'t. He loves tea.',
  's: On Monday, he drinks one hundred cups of tea.',
  'q: How many cups does he drink? | hundred/100 | One hundred cups!',
  's: On Tuesday, he cannot sleep. He reads, he sings, he counts sheep. He is still awake.',
  'q: Can Hassan sleep? | no/can\'t/cannot | No, he can\'t sleep.',
  'q: What does he count? | sheep | He counts sheep.',
  's: On Wednesday, his doctor says, "Hassan, drink water, please. Only water."',
  'q: Who talks to Hassan? | doctor | His doctor.',
  'q: What must Hassan drink now? | water | Water. Only water.',
 ], 'The same story, in the future', 'Next week, Hassan is going to drink one hundred cups of tea on Monday. On Tuesday, he won\'t be able to sleep. He will read, he will sing and he will count sheep, but he will still be awake. On Wednesday, his doctor will say, "Hassan, drink water, please. Only water."'),
 S('singing-lift', 'B1', 'The lift that sings', 'الأسانسير اللي بيغني', 'যে লিফট গান গায়', [
  's: In Hotel Marina, there is a lift that sings. It sings a different song on every floor.',
  'q: What is special about the lift? | sings/sing/song | It sings!',
  'q: Does it sing the same song on every floor? | no/different | No, it sings a different song on every floor.',
  's: The guests love it. They ride up and down just to hear the songs.',
  'q: Do the guests like the lift? | yes/love | Yes, they love it.',
  's: But one day, the lift loses its voice. It only whispers.',
  'q: What happens one day? | voice/whisper | It loses its voice. It only whispers.',
  's: The engineer gives it honey and lemon. The next morning, the lift sings again, louder than ever.',
  'q: What does the engineer give it? | honey/lemon | Honey and lemon, like for a sore throat.',
  'q: Does the lift sing again? | yes/sings | Yes, it does. Louder than ever.',
 ], 'The same story, in the past', 'In Hotel Marina, there was a lift that sang a different song on every floor. The guests loved it, and they rode up and down just to hear the songs. But one day, the lift lost its voice and only whispered. The engineer gave it honey and lemon, and the next morning it sang again, louder than ever.'),
 S('passport', 'A2', 'Sara\'s lost passport', 'باسبور سارة الضايع', 'সারার হারানো পাসপোর্ট', [
  's: Sara is at Cairo airport. Her flight is in one hour. But she can\'t find her passport.',
  'q: Where is Sara? | airport/cairo | She is at Cairo airport.',
  'q: When is her flight? | hour/one | In one hour.',
  'q: Can she find her passport? | no/can\'t | No, she can\'t.',
  's: She looks in her bag, in her pockets and in her shoes. Nothing.',
  'q: Does she look in her shoes? | yes/shoes | Yes, she even looks in her shoes!',
  's: Then a little boy taps her arm. He is holding a blue passport. "Is this yours?"',
  'q: Who helps Sara? | boy | A little boy helps her.',
  'q: What colour is the passport? | blue | It is blue.',
  's: Sara says, "Thank you so much!" She gives the boy her chocolate and runs to the gate.',
  'q: What does she give the boy? | chocolate | She gives him her chocolate.',
 ], 'The same story, told by Sara', 'I was at Cairo airport, and my flight was in one hour, but I couldn\'t find my passport! I looked in my bag, in my pockets and even in my shoes. Then a little boy tapped my arm. He was holding a blue passport and asked, "Is this yours?" I said, "Thank you so much!" I gave him my chocolate and ran to the gate.'),
 S('parrot-fan', 'A2', 'The football parrot', 'الببغان مشجع الكورة', 'ফুটবল পাগল টিয়া', [
  's: Tarek has a parrot called Goal. The parrot loves football.',
  'q: What is the parrot\'s name? | goal | Its name is Goal.',
  'q: Does the parrot like football? | yes/loves | Yes, it loves football.',
  's: Every time Tarek\'s team scores, the parrot shouts "Goooal!" for five minutes.',
  'q: What does the parrot shout? | goal | "Goooal!"',
  'q: For how long? | five/5 | For five minutes.',
  's: The neighbours are not happy. They knock on the door at midnight.',
  'q: Are the neighbours happy? | no/not | No, they aren\'t happy.',
  's: Now Tarek watches the matches with headphones, and so does the parrot.',
  'q: How does Tarek watch the matches now? | headphones | With headphones.',
  'q: Does the parrot have headphones too? | yes/does | Yes, it does! Tiny headphones.',
 ], 'The same story, in the past', 'Tarek had a parrot called Goal, and it loved football. Every time Tarek\'s team scored, the parrot shouted "Goooal!" for five minutes. The neighbours weren\'t happy, and they knocked on the door at midnight. After that, Tarek watched the matches with headphones, and so did the parrot.'),
 S('grandma-online', 'B1', 'Grandma learns English online', 'تيتة بتتعلم إنجليزي أونلاين', 'দাদি অনলাইনে ইংরেজি শেখেন', [
  's: Nadia\'s grandmother is seventy-two years old. She wants to learn English.',
  'q: How old is the grandmother? | seventy/72 | She is seventy-two.',
  'q: What does she want to learn? | english | She wants to learn English.',
  's: Her grandchildren live in Canada, and she wants to talk to them without a translator.',
  'q: Where do her grandchildren live? | canada | In Canada.',
  'q: Why does she want to learn English? | talk/grandchildren | To talk to her grandchildren without a translator.',
  's: Every day, she practises for twenty minutes with her phone.',
  'q: How long does she practise every day? | twenty/20 | Twenty minutes every day.',
  's: After six months, she calls Canada and tells a joke in English. Everybody laughs.',
  'q: What does she tell? | joke | She tells a joke, in English!',
  'q: Is it ever too late to learn? | no/never | No. It is never too late.',
 ], 'The same story, in the future', 'Nadia\'s grandmother will be seventy-two next year, and she is going to learn English. She will practise for twenty minutes every day with her phone. After six months, she will call her grandchildren in Canada and tell a joke in English, and everybody will laugh.'),
]

def all_lines():
    out = []
    for s in STORIES:
        for b in s['beats']:
            out.append(b['x'])
            if b['t'] == 'q': out.append(b['a'])
        out += [p.strip() + ('' if p.strip().endswith(('.', '!', '?', '"')) else '.') for p in []]
    return out
