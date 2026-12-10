# Life Topics v15 · batch 3a: weather & places, home, technology. All sentences, dialogues and stories are our own.

WEATHER = dict(id='weather', icon='🌦️', ar='الطقس والأماكن', en='Weather & places', bn='আবহাওয়া ও জায়গা',
 why='أسهل طريقة تبدأ بيها كلام مع أي حد: الجو، والمدن، والطبيعة.',
 subs=[
 dict(id='wp-weather', ar='الجو', en='The weather', bn='আবহাওয়া', lv='A2',
  exprs='''
What's the weather like today? | الجو عامل إيه النهارده؟ | What's the weather like today in Muscat? | talk
It's boiling hot. | الجو نار | It's boiling hot today, 46 degrees! | hot
It's freezing. | الجو تلج | Close the window. It's freezing! | cold
It's a bit chilly. | الجو ساقع شوية | Take a jacket. It's a bit chilly tonight. | cold
It's humid. | الجو رطب | It's not very hot, but it's so humid. | hot
It's pouring with rain. | الدنيا بتمطر جامد | Don't go out now. It's pouring with rain. | rain
It's drizzling. | بتنقّط مطر خفيف | It's only drizzling. You don't need an umbrella. | rain
There's a sandstorm. | في عاصفة ترابية | There's a sandstorm, so flights are delayed. | wind
It's very windy. | في هوا جامد | It's very windy at the beach today. | wind
It's sunny and clear. | الجو مشمس وصافي | It's sunny and clear, perfect for a picnic. | hot
It's cloudy / overcast. | الدنيا مغيّمة | It's cloudy, but it won't rain. | rain
What's the forecast for tomorrow? | النشرة بتقول إيه بكرة؟ | What's the forecast for tomorrow? | forecast
It's going to rain later. | هتمطر بعدين | Take an umbrella. It's going to rain later. | forecast
The temperature will drop. | الحرارة هتنزل | The temperature will drop at night. | forecast
I can't stand the heat. | مش مستحمل الحر | I can't stand the heat in August. | talk
I love this weather! | بحب الجو ده! | Cool and sunny. I love this weather! | talk
Lovely day, isn't it? | يوم حلو، مش كده؟ | Lovely day, isn't it? | talk
Stay out of the sun. | ابعد عن الشمس | Stay out of the sun between 12 and 3. | hot
I'm soaked! | أنا اتغرقت مية! | I forgot my umbrella. I'm soaked! | rain
in the shade | في الضل | Let's sit in the shade. | hot
''',
  words='''
weather | /ˈweðər/ | وِ-ذر | الجو | talk
forecast | /ˈfɔːkɑːst/ | فور-كاست | توقعات الطقس | forecast
temperature | /ˈtemprətʃər/ | تِم-برا-تشر | درجة الحرارة | forecast
degrees | /dɪˈɡriːz/ | دي-جريز | درجات | forecast
humid | /ˈhjuːmɪd/ | هيو-مِد | رطب | hot
sunny | /ˈsʌni/ | سا-ني | مشمس | hot
cloudy | /ˈklaʊdi/ | كلاو-دي | مغيّم | rain
rain | /reɪn/ | رين | مطر | rain
storm | /stɔːm/ | ستورم | عاصفة | wind
thunder | /ˈθʌndər/ | ثان-در | رعد | rain
lightning | /ˈlaɪtnɪŋ/ | لايت-نِنج | برق | rain
fog | /fɒɡ/ | فوج | شبورة | rain
breeze | /briːz/ | بريز | نسمة | wind
heatwave | /ˈhiːtweɪv/ | هيت-ويف | موجة حر | hot
season | /ˈsiːzən/ | سي-زن | فصل | talk
umbrella | /ʌmˈbrelə/ | أم-برِ-لا | شمسية | rain
''',
  dialogue='''
A: Phew! It's boiling hot today.
B: I know. The forecast said 45 degrees, and it's so humid.
A: I can't stand the heat. Is it always like this in summer?
B: In August, yes. But in winter, the weather is lovely, about 25 degrees.
A: Does it ever rain here?
B: Sometimes in winter. When it rains, it's pouring, and the streets flood.
A: Really? And what about sandstorms?
B: We get a few in spring. It's very windy and you can't see anything.
A: What's the forecast for the weekend?
B: It's going to be a bit cooler, with a nice breeze in the evening.
A: Great. Let's go to the beach in the evening, then.
B: Good idea. But bring sun cream and sit in the shade!
''',
  story=('ww-snow-dubai', 'A2', 'Snow in the desert', 'تلج في الصحرا', 'মরুভূমিতে তুষার', [
   's: Omar lives in the desert. He has never seen snow. Every winter, he asks, "Will it snow this year?"',
   'q: Where does Omar live? | desert | In the desert.',
   'q: Has he ever seen snow? | no/never | No, he has never seen snow.',
   's: One morning, the street is white! Omar runs outside. "It\'s snowing! It\'s snowing!"',
   'q: What colour is the street? | white | It\'s white!',
   's: He touches it. It isn\'t cold. It\'s… soap! The building\'s washing machine had a big problem.',
   'q: What is the white stuff? | soap | It\'s soap, not snow!',
   's: Omar laughs. All the neighbours come out and play in the soap. It\'s the best "snow day" ever.',
   'q: Is Omar sad? | no | No! Everyone plays. It\'s the best snow day.',
  ], 'Omar tells the story', 'I live in the desert, and I had never seen snow. One morning the street was white, and I ran outside shouting that it was snowing. But when I touched it, it wasn\'t cold. It was soap from a broken washing machine! All the neighbours came out to play. It was the best snow day ever.'),
  talk='the weather: today\'s weather, hot and humid summers, rain and sandstorms, the forecast, favourite season, small talk about the weather',
  task='Describe the weather where you live in summer and in winter, and say which season you like best and why.'),

 dict(id='wp-cities', ar='المدن', en='Cities & towns', bn='শহর', lv='A2',
  exprs='''
I live in a big city. | عايش في مدينة كبيرة | I live in a big city, but I grew up in a village. | describe
It's a lively city. | مدينة كلها حياة | Cairo is a lively city. It never sleeps. | describe
It's quiet and peaceful. | هادية ومريحة | My village is quiet and peaceful. | describe
It's very crowded. | زحمة جداً | The old market is very crowded on Fridays. | describe
It's famous for… | مشهورة بـ… | Muscat is famous for its beautiful mosque. | describe
There's a lot to do. | في حاجات كتير تتعمل | There's a lot to do in Dubai at night. | describe
There isn't much to do. | مفيش حاجات كتير تتعمل | There isn't much to do in my town. | describe
the city centre / downtown | وسط البلد | I work in the city centre. | places
in the suburbs | في الضواحي | We live in the suburbs, twenty minutes from downtown. | places
the cost of living is high | المعيشة غالية | The cost of living is high in big cities. | life
The traffic is terrible. | المرور فظيع | The traffic is terrible at rush hour. | life
It's worth visiting. | تستاهل الزيارة | The old town is worth visiting. | travel
You should go to… | لازم تروح… | You should go to the night market. | travel
a must-see | لازم تتشاف | The pyramids are a must-see. | travel
It's changed a lot. | اتغيرت كتير | My hometown has changed a lot. | life
I prefer city life. | بفضّل حياة المدينة | I prefer city life. Villages are too quiet for me. | life
the skyline | شكل المباني من بعيد | The skyline at night is amazing. | places
a modern / old part of town | الحتة الحديثة / القديمة | I love the old part of town. | places
It's a good place to live. | مكان حلو للعيشة | It's safe and clean, a good place to live. | life
''',
  words='''
city | /ˈsɪti/ | سِي-تي | مدينة | describe
town | /taʊn/ | تاون | بلدة | describe
village | /ˈvɪlɪdʒ/ | ڤِي-لِدج | قرية | describe
capital | /ˈkæpɪtəl/ | كا-بي-تل | عاصمة | describe
population | /ˌpɒpjuˈleɪʃən/ | بوب-يو-ليه-شن | عدد السكان | life
neighbourhood | /ˈneɪbəhʊd/ | ني-بر-هود | حي | places
landmark | /ˈlændmɑːk/ | لاند-مارك | معلم | travel
museum | /mjuˈziːəm/ | ميو-زيام | متحف | travel
crowded | /ˈkraʊdɪd/ | كراو-دِد | زحمة | describe
lively | /ˈlaɪvli/ | لايڤ-لي | مليانة حياة | describe
peaceful | /ˈpiːsfəl/ | بيس-فل | هادي | describe
modern | /ˈmɒdən/ | مو-درن | حديث | places
historic | /hɪˈstɒrɪk/ | هِس-تو-رِك | تاريخي | places
pollution | /pəˈluːʃən/ | بو-لو-شن | تلوث | life
''',
  dialogue='''
A: So where are you from?
B: I'm from Chittagong, a big city in Bangladesh, by the sea.
A: What's it like?
B: It's very lively and crowded. The traffic is terrible, but the food is amazing!
A: Is it a good place to live?
B: Yes, but the cost of living is going up. What about your hometown?
A: I'm from a small village near Luxor. It's quiet and peaceful. There isn't much to do.
B: Luxor! Isn't it famous for its temples?
A: Yes, the temples are a must-see. You should go one day.
B: I'd love to. Do you prefer city life or village life?
A: I live in Dubai now, so city life. But I miss the quiet sometimes.
B: Me too. Big cities never sleep!
''',
  story=('wc-lost-tourist', 'A2', 'The city that moved', 'المدينة اللي اتنقلت', 'যে শহর সরে গেল', [
   's: Mr Brown visits his old hometown after thirty years. He wants to find his old school.',
   'q: How long has he been away? | thirty/30 | Thirty years.',
   'q: What does he want to find? | school | His old school.',
   's: But everything has changed. There are tall buildings, a big mall and a metro. He is lost.',
   'q: Has the town changed? | yes | Yes, everything has changed.',
   's: He asks a boy, "Where is the old school?" The boy smiles. "It\'s a museum now! Come with me."',
   'q: What is the old school now? | museum | It\'s a museum now!',
   's: In the museum, Mr Brown finds a photo of his class. He is in the front row, with big glasses.',
   'q: What does he find in the museum? | photo | A photo of his class.',
  ], 'Mr Brown tells the story', 'After thirty years, I went back to my hometown to find my old school. Everything had changed: tall buildings, a mall, even a metro. I was lost. A boy told me my school was a museum now, and he took me there. On the wall I found a photo of my class, and there I was, in the front row with big glasses.'),
  talk='cities and towns: where the student lives and grew up, what it is like, famous places, good and bad things about city life and village life, recommending places to visit',
  task='Describe your hometown: where it is, what it\'s famous for, one good thing and one bad thing about living there.'),

 dict(id='wp-nature', ar='الطبيعة', en='Nature', bn='প্রকৃতি', lv='B1',
  exprs='''
I love being outdoors. | بحب أكون في الهوا الطلق | I love being outdoors at the weekend. | love
go camping in the desert | يروح يخيّم في الصحرا | We go camping in the desert in winter. | trips
go hiking in the mountains | يروح يطلع جبال | I went hiking in the mountains last week. | trips
the view is breathtaking | المنظر يخطف القلب | From the top, the view is breathtaking. | love
watch the sunset | يتفرج على الغروب | Let's watch the sunset on the beach. | love
the stars at night | النجوم بالليل | In the desert, you can see all the stars at night. | love
get away from the city | يهرب من المدينة | I need to get away from the city sometimes. | love
fresh air | هوا نضيف | I need some fresh air. Let's go for a walk. | love
a waterfall | شلال | We swam under a waterfall. | places
a valley / a wadi | وادي | There's a beautiful green wadi near the village. | places
along the coast | على طول الساحل | We drove along the coast for two hours. | places
in the middle of nowhere | في حتة مقطوعة | The camp was in the middle of nowhere. | places
wild animals | حيوانات برية | Be careful. There are wild animals here. | animals
It's peaceful and quiet. | هادي ومريح | It's so peaceful and quiet here. | love
take a lot of photos | ياخد صور كتير | I took a lot of photos of the mountains. | trips
protect nature | يحمي الطبيعة | Take your rubbish with you. Protect nature. | care
I'm not an outdoors person. | أنا مش بتاع خروجات طبيعة | I'm not an outdoors person. I prefer malls. | love
''',
  words='''
nature | /ˈneɪtʃər/ | نيه-تشر | الطبيعة | love
mountain | /ˈmaʊntɪn/ | ماون-تِن | جبل | places
desert | /ˈdezət/ | دِ-زرت | صحرا | places
beach | /biːtʃ/ | بيتش | شاطئ | places
river | /ˈrɪvər/ | رِي-ڤر | نهر | places
lake | /leɪk/ | ليك | بحيرة | places
forest | /ˈfɒrɪst/ | فو-رِست | غابة | places
island | /ˈaɪlənd/ | آي-لاند (الـ s ساكتة) | جزيرة | places
valley | /ˈvæli/ | ڤا-لي | وادي | places
sunset | /ˈsʌnset/ | سان-سِت | غروب | love
hiking | /ˈhaɪkɪŋ/ | هاي-كِنج | المشي في الطبيعة | trips
camping | /ˈkæmpɪŋ/ | كام-بِنج | تخييم | trips
wildlife | /ˈwaɪldlaɪf/ | وايلد-لايف | الحياة البرية | animals
scenery | /ˈsiːnəri/ | سي-نا-ري | منظر طبيعي | love
''',
  dialogue='''
A: What did you do last weekend?
B: We went camping in the desert. It was amazing!
A: Camping? I'm not really an outdoors person.
B: You should try it! We watched the sunset, and at night we saw thousands of stars.
A: Wasn't it cold?
B: Very cold at night, but we had a fire. The air was so fresh.
A: Where exactly did you go?
B: About two hours from the city, in the middle of nowhere. No phone signal!
A: No signal? That sounds scary.
B: It was peaceful. Sometimes I need to get away from the city.
A: Maybe next time I'll come. But only if there's Wi-Fi!
B: Ha! No promises.
''',
  story=('wn-camel-selfie', 'B1', 'The camel that loved selfies', 'الجمل اللي بيحب السيلفي', 'সেলফি-প্রেমী উট', [
   's: Sara goes camping in the desert with her friends. She wants a perfect photo of the sunset.',
   'q: Where does Sara go camping? | desert | In the desert.',
   'q: What photo does she want? | sunset | A perfect photo of the sunset.',
   's: She holds up her phone. Click! But in the photo, there\'s a big camel face. Click again. The camel is there again!',
   'q: What is in the photo? | camel | A big camel face!',
   's: The camel follows her everywhere. It wants to be in every photo.',
   'q: What does the camel want? | photo/photos | It wants to be in every photo.',
   's: Sara gives up and takes a selfie with the camel and the sunset. She posts it, and it gets a million likes!',
   'q: How many likes does the photo get? | million | A million likes!',
  ], 'The camel tells the story', 'Some tourists came to my desert to take photos of the sunset. I love photos, so I put my face in every one. The girl tried again and again, and I was always there. Finally she took a selfie with me and the sunset, and the photo got a million likes. I\'m famous now.'),
  talk='nature: the desert, mountains, beaches, camping and hiking, sunsets and stars, getting away from the city, protecting nature; are you an outdoors person?',
  task='Describe the most beautiful natural place you have visited: where it is, what you saw, and how you felt.'),
 ])

HOME = dict(id='home', icon='🏠', ar='البيت والسكن', en='Home & housing', bn='বাড়ি ও বাসস্থান',
 why='تأجّر شقة، تبلّغ عن عطل في البيت، وتتعامل مع الجيران.',
 subs=[
 dict(id='ho-rent', ar='إيجار شقة', en='Renting a flat', bn='ফ্ল্যাট ভাড়া', lv='B1',
  exprs='''
I'm looking for a flat to rent. | بدوّر على شقة إيجار | I'm looking for a flat to rent near the metro. | search
How much is the rent? | الإيجار كام؟ | How much is the rent per month? | money
Are bills included? | الفواتير داخلة؟ | Are water and electricity bills included? | money
Is it furnished? | مفروشة؟ | Is the flat furnished or unfurnished? | flat
a one-bedroom flat | شقة أوضة واحدة | I'd like a one-bedroom flat. | flat
Can I see the flat? | ممكن أشوف الشقة؟ | Can I see the flat this evening? | search
How big is it? | مساحتها قد إيه؟ | How big is it, in square metres? | flat
Is there parking? | في جراج؟ | Is there parking for one car? | flat
How much is the deposit? | التأمين كام؟ | How much is the deposit? | money
sign the contract | يمضي العقد | We can sign the contract on Monday. | contract
a one-year lease | عقد سنة | The landlord wants a one-year lease. | contract
pay the rent monthly | يدفع الإيجار كل شهر | Can I pay the rent monthly? | money
move in / move out | يسكن / يعزّل | When can I move in? | contract
share a flat with… | يشارك شقة مع… | I share a flat with two colleagues. | search
It's close to everything. | قريبة من كل حاجة | The location is great. It's close to everything. | search
It's a bit far from work. | بعيدة شوية عن الشغل | It's nice, but it's a bit far from work. | search
the landlord | صاحب الشقة | The landlord lives on the top floor. | contract
an estate agent | سمسار عقارات | The estate agent showed me five flats. | search
''',
  words='''
rent | /rent/ | رِنت | إيجار | money
flat / apartment | /flæt/ /əˈpɑːtmənt/ | فلات / أ-بارت-منت | شقة | flat
landlord | /ˈlændlɔːd/ | لاند-لورد | صاحب السكن | contract
tenant | /ˈtenənt/ | تِ-ننت | مستأجر | contract
deposit | /dɪˈpɒzɪt/ | دي-بو-زِت | تأمين | money
contract | /ˈkɒntrækt/ | كون-ترَكت | عقد | contract
lease | /liːs/ | ليس | عقد إيجار | contract
furnished | /ˈfɜːnɪʃt/ | فِر-نِشت | مفروش | flat
bills | /bɪlz/ | بِلز | فواتير | money
utilities | /juːˈtɪlətiz/ | يو-تِي-لا-تيز | المرافق (مية وكهربا) | money
location | /ləʊˈkeɪʃən/ | لو-كيه-شن | الموقع | search
balcony | /ˈbælkəni/ | بال-كا-ني | بلكونة | flat
studio | /ˈstjuːdiəʊ/ | ستيو-ديو | ستوديو | flat
agent | /ˈeɪdʒənt/ | إيه-جنت | وكيل / سمسار | search
''',
  dialogue='''
T: Hello. I'm calling about the flat on Palm Street. Is it still available?
L: Yes, it is. It's a one-bedroom flat on the third floor.
T: Great. How much is the rent?
L: 4,000 dirhams a month.
T: Are bills included?
L: Water is included, but electricity isn't. And it's furnished.
T: Is there parking?
L: Yes, one space. And the metro is a five-minute walk.
T: That's perfect. How much is the deposit?
L: One month's rent, and it's a one-year lease.
T: Can I see the flat this evening?
L: Sure. Come at seven. If you like it, we can sign the contract on Monday.
''',
  story=('hr-flat-pigeons', 'B1', 'The flat with extra tenants', 'الشقة اللي فيها سكان زيادة', 'অতিরিক্ত ভাড়াটের ফ্ল্যাট', [
   's: Ahmed finds a cheap flat with a big balcony. The rent is very low. He signs the contract fast.',
   'q: What does the flat have? | balcony | A big balcony.',
   'q: Is the rent high or low? | low/cheap | It\'s very low.',
   's: On the first morning, he wakes up at five. "Coo, coo, coo!" There are forty pigeons on his balcony!',
   'q: How many pigeons are there? | forty/40 | Forty pigeons!',
   's: He calls the landlord. The landlord says, "Oh yes. The old tenant fed them every morning. They think it\'s their home."',
   'q: Who fed the pigeons? | old tenant/tenant | The old tenant.',
   's: Now Ahmed feeds them too. He doesn\'t need an alarm clock, and he has forty little friends.',
   'q: Does Ahmed need an alarm clock now? | no | No. The pigeons wake him up!',
  ], 'Ahmed tells the story', 'I found a flat with a big balcony and very low rent, so I signed the contract quickly. On the first morning, forty pigeons woke me up at five o\'clock. The landlord explained that the old tenant fed them every day. Now I feed them too. I don\'t need an alarm clock any more.'),
  talk='renting a flat: calling about a flat, rent, bills, deposit, contract, furnished or not, location, landlord; the AI is the landlord or the estate agent',
  task='Call about a flat to rent. Ask about the rent, the bills, the deposit, and when you can see it.'),

 dict(id='ho-repair', ar='مشاكل البيت والتصليح', en='Problems & repairs at home', bn='বাড়ির সমস্যা ও মেরামত', lv='B1',
  exprs='''
The sink is blocked. | الحوض مسدود | The kitchen sink is blocked again. | plumbing
The tap is leaking. | الحنفية بتنقّط | The bathroom tap is leaking all night. | plumbing
There's water on the floor. | في مية على الأرض | There's water on the bathroom floor. | plumbing
The AC is broken. | التكييف بايظ | The AC is broken, and it's 40 degrees inside. | electric
The lights keep going off. | النور بيقطع كل شوية | The lights keep going off in the kitchen. | electric
There's a power cut. | الكهربا قاطعة | There's a power cut in the whole building. | electric
The door won't lock. | الباب مش بيقفل | The front door won't lock. | other
There's a strange smell. | في ريحة غريبة | There's a strange smell in the kitchen. | other
Could you send someone to fix it? | ممكن تبعت حد يصلّحها؟ | Could you send someone to fix it today? | call
When can someone come? | حد يقدر ييجي إمتى؟ | When can someone come? | call
It's urgent. | مستعجل | Please hurry. It's urgent. | call
call a plumber / an electrician | يكلّم سباك / كهربائي | We need to call a plumber. | call
It needs replacing. | محتاج يتغير | This old heater needs replacing. | fix
Who pays for the repair? | مين يدفع التصليح؟ | Who pays for the repair, me or the landlord? | fix
fix it myself | أصلّحه بنفسي | I tried to fix it myself, but I made it worse. | fix
It's working again. | اشتغل تاني | Thanks! It's working again. | fix
the washing machine | الغسالة | The washing machine makes a terrible noise. | other
cockroaches / insects | صراصير / حشرات | I saw cockroaches in the kitchen. | other
''',
  words='''
repair | /rɪˈpeər/ | ري-بير | تصليح | fix
plumber | /ˈplʌmər/ | بلا-مر (الـ b ساكتة) | سباك | call
electrician | /ɪˌlekˈtrɪʃən/ | إي-لِك-ترِي-شن | كهربائي | call
leak | /liːk/ | ليك | تسريب | plumbing
blocked | /blɒkt/ | بلوكت | مسدود | plumbing
pipe | /paɪp/ | بايب | ماسورة | plumbing
tap / faucet | /tæp/ /ˈfɔːsɪt/ | تاب / فو-سِت | حنفية | plumbing
socket | /ˈsɒkɪt/ | سو-كِت | فيشة الحيطة | electric
fuse | /fjuːz/ | فيوز | فيوز | electric
broken | /ˈbrəʊkən/ | برو-كن | بايظ | fix
toolbox | /ˈtuːlbɒks/ | تول-بوكس | شنطة العدة | fix
damp | /dæmp/ | دامب | رطوبة | other
maintenance | /ˈmeɪntənəns/ | مين-تا-نانس | صيانة | call
landlord | /ˈlændlɔːd/ | لاند-لورد | صاحب السكن | call
''',
  dialogue='''
T: Hello, Mr Nasser? It's Huda from flat 12. I'm afraid there's a problem.
L: Hi, Huda. What's wrong?
T: The kitchen tap is leaking, and now there's water on the floor.
L: Oh no. Did you turn off the water?
T: Yes, I did. And the AC in the bedroom is broken too.
L: OK. I'll call a plumber and an electrician.
T: When can someone come? It's urgent. The bedroom is so hot.
L: The plumber can come this afternoon, and the electrician tomorrow morning.
T: Thank you. Who pays for the repair?
L: Don't worry, I'll pay. It's an old tap. It needs replacing.
T: Great. I'll be home after three.
L: Perfect. I'll send them then.
''',
  story=('hp-fix-myself', 'B1', 'I\'ll fix it myself', 'هصلحها بنفسي', 'আমি নিজেই ঠিক করব', [
   's: Karim\'s bathroom tap is leaking. He says, "I don\'t need a plumber. I\'ll fix it myself."',
   'q: What is the problem? | tap/leaking | The bathroom tap is leaking.',
   'q: Does Karim call a plumber? | no | No. He wants to fix it himself.',
   's: He watches a video and opens his toolbox. He turns the pipe… and water shoots everywhere!',
   'q: What happens? | water | Water shoots everywhere!',
   's: Now the bathroom is a swimming pool. His cat is sitting on the sink, very angry.',
   'q: Who is angry? | cat | His cat is angry!',
   's: Karim calls a plumber. The plumber fixes it in five minutes. "Next time," he says, "call me first."',
   'q: How long does the plumber take? | five/5 | Five minutes.',
  ], 'The plumber tells the story', 'A man called me because his bathroom looked like a swimming pool. He tried to fix a leaking tap himself after watching a video, and water went everywhere. His cat was sitting on the sink, very angry. I fixed it in five minutes and told him, "Next time, call me first."'),
  talk='problems at home: leaks, blocked sink, broken AC, power cuts, calling the landlord or a plumber, asking when someone can come, who pays for repairs',
  task='Call your landlord. Explain two problems in your flat, say it\'s urgent, and ask when someone can come.'),

 dict(id='ho-neighbours', ar='الجيران', en='Neighbours', bn='প্রতিবেশী', lv='B1',
  exprs='''
I've just moved in next door. | لسه ساكن جنبك | Hi! I've just moved in next door. I'm Ali. | meet
Welcome to the building! | أهلاً بيك في العمارة | Welcome to the building! I'm Nadia from 4B. | meet
If you need anything, just knock. | لو احتجت حاجة خبّط بس | If you need anything, just knock. | meet
We get on well. | إحنا متفاهمين | We get on well with our neighbours. | relations
They're very friendly. | ودودين جداً | Our neighbours are very friendly. | relations
Could you keep it down, please? | ممكن توطّوا الصوت؟ | Sorry, it's late. Could you keep it down, please? | problems
The music is too loud. | المزيكا عالية أوي | The music is too loud. I have work tomorrow. | problems
I'm sorry about the noise. | آسف على الدوشة | I'm sorry about the noise last night. | problems
It won't happen again. | مش هتتكرر | It was my son's birthday. It won't happen again. | problems
Could you water my plants? | ممكن تسقي الزرع بتاعي؟ | I'm away next week. Could you water my plants? | favours
Could you take in a parcel for me? | ممكن تستلم طرد بدالي؟ | Could you take in a parcel for me tomorrow? | favours
Can I borrow…? | ممكن أستلف…؟ | Can I borrow some sugar? | favours
Thanks a million! | ألف شكر! | You fixed my door? Thanks a million! | favours
Your car is blocking mine. | عربيتك قافلة على عربيتي | Excuse me, your car is blocking mine. | problems
keep an eye on… | ياخد باله من… | Could you keep an eye on my flat while I'm away? | favours
We invited them for dinner. | عزمناهم على العشا | We invited the new neighbours for dinner. | relations
''',
  words='''
neighbour | /ˈneɪbər/ | ني-بر | جار | meet
next door | /ˌnekst ˈdɔː/ | نِكست دور | جنبي على طول | meet
upstairs | /ˌʌpˈsteəz/ | آب-ستيرز | الدور اللي فوق | meet
downstairs | /ˌdaʊnˈsteəz/ | داون-ستيرز | الدور اللي تحت | meet
noise | /nɔɪz/ | نويز | دوشة | problems
loud | /laʊd/ | لاود | عالي | problems
complain | /kəmˈpleɪn/ | كوم-بلين | يشتكي | problems
favour | /ˈfeɪvər/ | فيه-ڤر | خدمة | favours
borrow | /ˈbɒrəʊ/ | بو-رو | يستلف | favours
lend | /lend/ | لِند | يسلّف | favours
parcel | /ˈpɑːsəl/ | بار-سل | طرد | favours
friendly | /ˈfrendli/ | فرِند-لي | ودود | relations
polite | /pəˈlaɪt/ | بو-لايت | مؤدب | relations
community | /kəˈmjuːnəti/ | كا-ميو-نا-تي | مجتمع | relations
''',
  dialogue='''
A: Hi! I've just moved in next door. I'm Fatima.
B: Welcome to the building! I'm Rashid. If you need anything, just knock.
A: Thank you. Actually, could I ask you a favour?
B: Of course.
A: Could you take in a parcel for me tomorrow? I'm at work all day.
B: No problem. I work from home.
A: Thanks a million! And… I'm sorry about the noise last night. We were moving furniture.
B: Don't worry about it. But the people upstairs play loud music sometimes.
A: Really? What do you do?
B: I knock and politely ask them to keep it down. They're nice, really.
A: Good to know. You must come for dinner one evening.
B: I'd love to. Welcome again!
''',
  story=('hn-drum-neighbour', 'B1', 'The neighbour with the drums', 'الجار اللي بيضرب طبلة', 'ড্রাম বাজানো প্রতিবেশী', [
   's: Every night at eleven, Laila hears drums from the flat upstairs. Boom, boom, boom!',
   'q: What does Laila hear? | drums | She hears drums.',
   'q: What time? | eleven/11 | At eleven o\'clock at night.',
   's: She goes upstairs to complain. A little old man opens the door. He is eighty years old!',
   'q: How old is the man? | eighty/80 | He is eighty years old.',
   's: He says, "I\'m so sorry about the noise. I play in a band. We have a concert on Friday, and I\'m nervous."',
   'q: Why does he practise? | concert | He has a concert on Friday.',
   's: Laila smiles. "Could you keep it down after ten? And… can I come to the concert?" On Friday, she is in the front row.',
   'q: Where is Laila on Friday? | front row/concert | In the front row at the concert.',
  ], 'The old man tells the story', 'I am eighty years old and I play the drums in a band. Before our concert I practised every night, and my neighbour came upstairs to complain. I said sorry and explained. She only asked me to keep it down after ten, and then she asked for a ticket. On Friday she was in the front row, cheering.'),
  talk='neighbours: meeting new neighbours, asking and doing favours, noise problems and complaining politely, apologising, parking, building life',
  task='Your neighbours play loud music late at night. Knock on their door and ask them politely to keep it down.'),
 ])

TECH = dict(id='tech', icon='📱', ar='التكنولوجيا والموبايل', en='Technology & phones', bn='প্রযুক্তি ও ফোন',
 why='تتكلم عن التطبيقات، تشرح مشكلة تقنية، وتتكلم عن السوشيال ميديا.',
 subs=[
 dict(id='te-apps', ar='الموبايل والتطبيقات', en='Phones & apps', bn='ফোন ও অ্যাপ', lv='A2',
  exprs='''
download an app | ينزّل تطبيق | You can download the app for free. | apps
I use it every day. | بستخدمه كل يوم | I use this app every day to learn English. | apps
Can I have your number? | ممكن رقمك؟ | Can I have your number? I'll text you. | phone
I'll text you. | هبعتلك رسالة | I'll text you the address. | phone
Send me a voice note. | ابعتلي فويس | I'm driving. Send me a voice note. | phone
My battery is low. | البطارية خلصانة | Sorry, my battery is low. I'll call you later. | phone
Can I charge my phone here? | ممكن أشحن الموبايل هنا؟ | Can I charge my phone here? | phone
I'm running out of storage. | المساحة بتخلص | I'm running out of storage. I have too many photos. | apps
update the app | يحدّث التطبيق | You need to update the app first. | apps
turn on notifications | يشغّل الإشعارات | Turn on notifications so you don't miss the lesson. | apps
I'm addicted to my phone. | أنا مدمن موبايل | I'm addicted to my phone. I check it all the time. | habits
screen time | وقت الشاشة | My screen time is six hours a day! | habits
take a screenshot | ياخد سكرين شوت | Take a screenshot and send it to me. | phone
log in / sign up | يسجّل دخول / يعمل حساب | Sign up with your email, then log in. | apps
Did you get my message? | وصلتك رسالتي؟ | Did you get my message about the meeting? | phone
on mute / on silent | صامت | Sorry, my phone was on silent. | phone
a video call | مكالمة فيديو | I make a video call to my family every night. | phone
It's very user-friendly. | سهل الاستخدام | This app is very user-friendly. | apps
''',
  words='''
smartphone | /ˈsmɑːtfəʊn/ | سمارت-فون | موبايل ذكي | phone
app | /æp/ | آب | تطبيق | apps
download | /ˌdaʊnˈləʊd/ | داون-لود | ينزّل | apps
update | /ʌpˈdeɪt/ | آب-ديت | تحديث | apps
charger | /ˈtʃɑːdʒər/ | تشار-جر | شاحن | phone
battery | /ˈbætəri/ | با-تا-ري | بطارية | phone
storage | /ˈstɔːrɪdʒ/ | ستو-رِدج | مساحة تخزين | apps
notification | /ˌnəʊtɪfɪˈkeɪʃən/ | نو-تي-في-كيه-شن | إشعار | apps
password | /ˈpɑːswɜːd/ | باس-وِرد | كلمة السر | apps
account | /əˈkaʊnt/ | أ-كاونت | حساب | apps
screen | /skriːn/ | سكرين | شاشة | habits
signal | /ˈsɪɡnəl/ | سِج-نال | إشارة / شبكة | phone
data | /ˈdeɪtə/ | ديه-تا | باقة النت | phone
contacts | /ˈkɒntækts/ | كون-تاكتس | الأسماء في الموبايل | phone
''',
  dialogue='''
A: Can I have your number? I'll text you the details.
B: Sure. Actually, just send me a voice note. It's easier.
A: OK. Which app do you use?
B: WhatsApp for friends, and this new app for English lessons. I use it every day.
A: Oh, is it good?
B: It's very user-friendly. You can download it for free.
A: I'd like to, but I'm running out of storage.
B: Delete some old videos! By the way, my battery is low. Can I charge my phone here?
A: Of course. The charger is over there.
B: Thanks. Honestly, I'm addicted to my phone. My screen time is crazy.
A: Me too. Maybe we should turn off notifications at night.
B: Good idea. Starting tomorrow!
''',
  story=('ta-phone-holiday', 'A2', 'A week without a phone', 'أسبوع من غير موبايل', 'ফোন ছাড়া এক সপ্তাহ', [
   's: Yara\'s screen time is eight hours a day. Her mother says, "One week without your phone. You can do it!"',
   'q: What is Yara\'s screen time? | eight/8 | Eight hours a day.',
   'q: How long is the challenge? | week/one week | One week.',
   's: On day one, Yara is bored. On day two, she reads a book. On day three, she cooks with her grandmother.',
   'q: What does she do on day two? | book/read | She reads a book.',
   'q: Who does she cook with? | grandmother | With her grandmother.',
   's: By the end of the week, she has read three books and learned to play the guitar.',
   'q: How many books does she read? | three/3 | Three books.',
   's: Her mother gives her the phone back. Yara says, "Maybe… just one hour a day."',
   'q: How much will she use her phone now? | one hour/hour | Just one hour a day.',
  ], 'Yara tells the story', 'My screen time was eight hours a day, so my mother took my phone for one week. The first day was boring, but then I read a book and cooked with my grandmother. By the end of the week I had read three books and learned some guitar. Now I use my phone for just one hour a day.'),
  talk='phones and apps: favourite apps, messaging and voice notes, battery and storage, notifications, screen time and phone addiction, signing up and logging in',
  task='Talk about the three apps you use most: what they are for, and how much time you spend on them.'),

 dict(id='te-problem', ar='مشكلة تقنية', en='Tech problems', bn='প্রযুক্তিগত সমস্যা', lv='B1',
  exprs='''
It's not working. | مش شغال | My laptop isn't working. | problem
It keeps crashing. | بيقفل لوحده كل شوية | The app keeps crashing. | problem
It's frozen. | هنّج | The screen is frozen. Nothing works. | problem
The internet is really slow. | النت بطيء جداً | The internet is really slow today. | net
I can't connect to the Wi-Fi. | مش عارف أوصل للواي فاي | I can't connect to the Wi-Fi in my room. | net
I forgot my password. | نسيت كلمة السر | I forgot my password. How can I reset it? | account
reset the password | يغيّر كلمة السر | Click "Forgot password" to reset it. | account
Have you tried turning it off and on again? | جرّبت تقفله وتفتحه تاني؟ | Have you tried turning it off and on again? | fix
restart the computer | يعمل ريستارت | Restart the computer and try again. | fix
It says "error". | مكتوب "خطأ" | When I click save, it says "error". | problem
I lost all my files. | كل ملفاتي ضاعت | My laptop died, and I lost all my files. | problem
back up your files | يعمل نسخة احتياطية | Always back up your files. | fix
The screen is cracked. | الشاشة مشروخة | I dropped my phone and the screen is cracked. | problem
It won't turn on. | مش راضي يفتح | My phone won't turn on. | problem
Can you help me with my laptop? | ممكن تساعدني في اللابتوب؟ | Can you help me with my laptop? | fix
Let me have a look. | وريني كده | Let me have a look. Hmm, the cable is loose. | fix
It's fixed! | اتصلح! | It's fixed! Thank you so much. | fix
contact customer support | يكلّم خدمة العملاء | If it doesn't work, contact customer support. | fix
''',
  words='''
laptop | /ˈlæptɒp/ | لاب-توب | لابتوب | problem
device | /dɪˈvaɪs/ | دي-ڤايس | جهاز | problem
crash | /kræʃ/ | كراش | يقفل فجأة | problem
freeze | /friːz/ | فريز | يهنّج | problem
error | /ˈerər/ | إي-رر | خطأ | problem
connection | /kəˈnekʃən/ | كا-نِك-شن | اتصال | net
router | /ˈruːtər/ | رو-تر | راوتر | net
restart | /ˌriːˈstɑːt/ | ري-ستارت | إعادة تشغيل | fix
backup | /ˈbækʌp/ | باك-آب | نسخة احتياطية | fix
virus | /ˈvaɪrəs/ | ڤاي-رس | فيروس | problem
settings | /ˈsetɪŋz/ | سِ-تِنجز | الإعدادات | fix
cable | /ˈkeɪbəl/ | كيه-بل | سلك | fix
software | /ˈsɒftweər/ | سوفت-وير | برنامج | problem
support | /səˈpɔːt/ | سا-بورت | دعم فني | fix
''',
  dialogue='''
A: IT support, how can I help?
B: Hi. My laptop keeps crashing, and now the screen is frozen.
A: OK. Have you tried turning it off and on again?
B: Yes, twice. Now it won't turn on at all.
A: Is it charged? Check the cable, please.
B: Oh… the cable was loose. OK, it's on now.
A: Great. Can you connect to the Wi-Fi?
B: No. It says "error". And I forgot my password for the system.
A: No problem. I'll send you a link to reset the password.
B: Thanks. Also, will I lose my files?
A: Don't worry, they're backed up every night.
B: Phew! Thank you so much.
''',
  story=('tp-grandma-tech', 'B1', 'Grandma, the IT expert', 'تيتة خبيرة الكمبيوتر', 'দাদি, আইটি বিশেষজ্ঞ', [
   's: Sami is an IT engineer. Today, his own laptop is frozen, and he has a big meeting in ten minutes.',
   'q: What is Sami\'s job? | it engineer/engineer | He\'s an IT engineer.',
   'q: When is the meeting? | ten minutes/10 | In ten minutes.',
   's: He tries everything. Nothing works. He is panicking.',
   'q: Does anything work? | no/nothing | No. Nothing works.',
   's: His grandmother walks past. She looks at the laptop and asks, "Have you tried turning it off and on again?"',
   'q: What does Grandma ask? | off and on/turning | "Have you tried turning it off and on again?"',
   's: Sami restarts it. It works! He says, "Grandma, you\'re the real expert." She smiles. "I watch your videos, dear."',
   'q: Who is the real expert? | grandma/grandmother | His grandma!',
  ], 'Grandma tells the story', 'My grandson fixes computers for a living, but one day his own laptop froze before a big meeting. He was panicking. I asked him the famous question: had he tried turning it off and on again? He hadn\'t! It worked. I learned it from his videos.'),
  talk='technology problems: a slow internet, Wi-Fi, a frozen or crashing computer, forgotten passwords, a cracked screen, calling IT support, simple fixes',
  task='Call IT support. Explain a problem with your phone or laptop, say what you have tried, and ask for help.'),

 dict(id='te-social', ar='السوشيال ميديا', en='Social media', bn='সোশ্যাল মিডিয়া', lv='B1',
  exprs='''
I posted a photo. | نزلت صورة | I posted a photo of my new car. | post
It went viral. | انتشر جداً | Her funny video went viral. | post
How many followers do you have? | عندك كام فولوور؟ | How many followers do you have? | post
Follow me on… | تابعني على… | Follow me on Instagram! | post
like and share | لايك وشير | Please like and share the post. | post
leave a comment | يسيب تعليق | Leave a comment and tell me what you think. | post
I scroll for hours. | بقعد أقلّب بالساعات | At night, I scroll for hours. | habits
It's a waste of time. | تضييع وقت | Sometimes social media is a waste of time. | opinion
It helps me stay in touch. | بتساعدني أفضل على تواصل | It helps me stay in touch with friends abroad. | opinion
Don't believe everything you read online. | ما تصدقش كل اللي بتقراه أونلاين | Don't believe everything you read online. | safety
fake news | أخبار مزيفة | That story is fake news. | safety
protect your privacy | يحمي خصوصيته | Protect your privacy. Don't share your address. | safety
I took a break from social media. | أخدت بريك من السوشيال ميديا | I took a break from social media for a month. | habits
an influencer | إنفلونسر | She's a famous food influencer. | post
share your opinion | يقول رأيه | It's OK to share your opinion politely. | opinion
block someone | يعمل بلوك | If someone is rude, just block them. | safety
''',
  words='''
social media | /ˌsəʊʃəl ˈmiːdiə/ | سو-شال مي-ديا | السوشيال ميديا | post
post | /pəʊst/ | بوست | منشور / ينشر | post
follower | /ˈfɒləʊər/ | فو-لو-ور | متابع | post
comment | /ˈkɒment/ | كو-مِنت | تعليق | post
share | /ʃeər/ | شير | يشارك | post
viral | /ˈvaɪrəl/ | ڤاي-رال | منتشر جداً | post
profile | /ˈprəʊfaɪl/ | برو-فايل | الصفحة الشخصية | post
privacy | /ˈprɪvəsi/ | برِي-ڤا-سي | خصوصية | safety
fake | /feɪk/ | فيك | مزيف | safety
influencer | /ˈɪnfluənsər/ | إن-فلو-ان-سر | مؤثر | post
trend | /trend/ | ترِند | ترند | post
content | /ˈkɒntent/ | كون-تِنت | محتوى | post
addictive | /əˈdɪktɪv/ | أ-دِك-تِف | بيدمّن | habits
online | /ˌɒnˈlaɪn/ | أون-لاين | على النت | safety
''',
  dialogue='''
A: Did you see my post? I posted a photo of my cooking.
B: Yes! It looks delicious. I left a comment.
A: Thanks! It got 300 likes. Maybe I'll be a food influencer!
B: Ha! How many followers do you have?
A: About a thousand. What about you?
B: I took a break from social media. I was scrolling for hours every night.
A: Really? I couldn't do that. It helps me stay in touch with my family.
B: That's true. But sometimes it's a waste of time. And there's so much fake news.
A: You're right. I never share things before I check them.
B: Good. And protect your privacy. Don't post your address!
A: Don't worry. Only food photos.
B: Then follow me back, OK?
''',
  story=('ts-cat-famous', 'B1', 'The cat who became famous', 'القطة اللي بقت مشهورة', 'যে বিড়াল বিখ্যাত হলো', [
   's: Hassan posts a short video of his cat. In the video, the cat is "dancing" to music.',
   'q: What does Hassan post? | video | A video of his cat.',
   'q: What is the cat doing? | dancing | It\'s dancing to music.',
   's: The next morning, the video has two million views. It went viral!',
   'q: How many views does it have? | two million/2 million | Two million views!',
   's: Companies send messages: "Can your cat advertise our food?" Hassan\'s cat has more followers than him!',
   'q: Who has more followers? | cat | The cat!',
   's: Hassan opens an account for the cat. Now he works for his cat: he makes the videos and the cat gets the fish.',
   'q: Who gets the fish? | cat | The cat gets the fish!',
  ], 'The cat tells the story', 'My human posted a video of me dancing, and the next morning it had two million views. Companies wanted me to advertise their food, and I got more followers than him. Now he has a new job: he makes my videos, and I get the fish.'),
  talk='social media: which apps, posting and comments, followers and influencers, scrolling too much, staying in touch, fake news and privacy, taking a break',
  task='Give your opinion on social media: one good thing, one bad thing, and how much you use it.'),
 ])
