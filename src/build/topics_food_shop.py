# Life Topics v15 · "Food & restaurants" and "Shopping & money". All sentences, dialogues and stories are our own.

FOOD = dict(id='food', icon='🍽️', ar='الأكل والمطاعم', en='Food & restaurants', bn='খাবার ও রেস্তোরাঁ',
 why='تطلب في مطعم، تحكي إزاي بتطبخ، وتتكلم عن الأكل الصحي.',
 subs=[
 dict(id='f-rest', ar='في المطعم', en='At a restaurant', bn='রেস্তোরাঁয়', lv='A2',
  exprs='''
A table for two, please. | ترابيزة لاتنين لو سمحت | Good evening. A table for two, please. | arrive
Do you have a reservation? | حضرتك حاجز؟ | Welcome! Do you have a reservation? | arrive
Could we sit by the window? | ممكن نقعد جنب الشباك؟ | Could we sit by the window, please? | arrive
Could I see the menu, please? | ممكن المنيو؟ | Excuse me, could I see the menu, please? | order
Are you ready to order? | جاهزين تطلبوا؟ | Are you ready to order, or do you need a minute? | order
I'll have the… | هاخد الـ… | I'll have the grilled fish, please. | order
What do you recommend? | تنصحني بإيه؟ | It all looks good. What do you recommend? | order
What's the dish of the day? | إيه طبق اليوم؟ | What's the dish of the day? | order
Is it spicy? | هو حراق؟ | Is the chicken curry very spicy? | order
I'm allergic to nuts. | عندي حساسية من المكسرات | I'm allergic to nuts. Does this have any? | order
Can I have it without onions? | ممكن من غير بصل؟ | Can I have the burger without onions? | order
for starters / for the main course | كمقبلات / كطبق رئيسي | For starters, we'd like the soup. | order
Anything to drink? | تشربوا حاجة؟ | Anything to drink? | drinks
Still or sparkling water? | مية عادية ولا فوار؟ | Still or sparkling water? | drinks
How would you like your steak? | تحب الستيك استواؤه إيه؟ | How would you like your steak? Medium? | order
Enjoy your meal. | بالهنا والشفا | Here you are. Enjoy your meal! | during
Is everything OK with your food? | الأكل تمام؟ | Is everything OK with your food? | during
This isn't what I ordered. | ده مش اللي أنا طلبته | Excuse me, this isn't what I ordered. | during
It's a bit cold. | ده بارد شوية | Sorry, my soup is a bit cold. | during
It's delicious! | ده لذيذ جداً | This lamb is delicious! | during
Could we have the bill, please? | ممكن الحساب؟ | Could we have the bill, please? | pay
Is service included? | الخدمة محسوبة؟ | Is service included? | pay
Can we split the bill? | ممكن نقسم الحساب؟ | Can we split the bill? | pay
It's on me. | عليّا أنا | Put your wallet away. It's on me. | pay
Could I get this to take away? | ممكن آخده تيك أواي؟ | I'm full. Could I get this to take away? | pay
I'm full. | أنا شبعت | No dessert for me, thanks. I'm full. | during
I'm starving. | أنا هموت من الجوع | Let's eat now. I'm starving! | arrive
''',
  words='''
menu | /ˈmenjuː/ | مِن-يو | المنيو | order
waiter / waitress | /ˈweɪtər/ | ويه-تر / ويه-ترِس | جرسون | order
starter | /ˈstɑːtər/ | ستار-تر | مقبلات | order
main course | /meɪn kɔːs/ | مين كورس | الطبق الرئيسي | order
dessert | /dɪˈzɜːt/ | دي-زِرت | حلو | order
spicy | /ˈspaɪsi/ | سباي-سي | حراق | order
grilled | /ɡrɪld/ | جريلد | مشوي | order
fried | /fraɪd/ | فرايد | مقلي | order
vegetarian | /ˌvedʒəˈteəriən/ | ڤِ-جا-تي-ريان | نباتي | order
bill / check | /bɪl/ /tʃek/ | بِل / تشِك | الحساب | pay
tip | /tɪp/ | تِب | بقشيش | pay
delicious | /dɪˈlɪʃəs/ | دي-لِي-شَس | لذيذ | during
portion | /ˈpɔːʃən/ | بور-شن | الكمية / الحصة | during
cutlery | /ˈkʌtləri/ | كات-لا-ري | الشوك والسكاكين | during
napkin | /ˈnæpkɪn/ | ناب-كِن | منديل | during
reservation | /ˌrezəˈveɪʃən/ | ريزر-ڤيه-شن | حجز | arrive
''',
  dialogue='''
W: Good evening! Do you have a reservation?
C: No, we don't. A table for two, please. Could we sit by the window?
W: Of course. Here's the menu. Anything to drink?
C: Two waters, please. Still. … OK, we're ready to order. What do you recommend?
W: The grilled fish is very popular today. It's the dish of the day.
C: Great, I'll have the fish. Is the chicken curry spicy?
W: A little bit. We can make it mild.
C: Mild, please. And I'm allergic to nuts. Is that OK?
W: No problem. I'll tell the chef. … Here you are. Enjoy your meal!
C: Thanks! Mmm, it's delicious.
C: Could we have the bill, please? Can we split it?
W: Sure. I'll bring two bills.
''',
  story=('fr-soup-singer', 'A2', 'The soup that was too hot', 'الشوربة اللي كانت سخنة أوي', 'খুব গরম স্যুপ', [
   's: Mr Jones goes to a restaurant. He orders the soup of the day: tomato soup.',
   'q: What does Mr Jones order? | soup/tomato | He orders tomato soup.',
   's: The waiter brings it. Mr Jones says, "Excuse me, can you taste this soup?"',
   'q: What does he ask the waiter? | taste | He asks the waiter to taste the soup.',
   's: The waiter says, "Is it too cold? Too salty?" Mr Jones says, "Please. Just taste it."',
   'q: Does Mr Jones say what the problem is? | no | No, he doesn\'t. He just says, "Taste it."',
   's: The waiter looks for a spoon. "Where\'s the spoon?" Mr Jones smiles. "Exactly!"',
   'q: What is the real problem? | spoon | There is no spoon!',
   'q: Is the soup bad? | no | No. The soup is fine. He just needs a spoon.',
  ], 'The waiter tells the story', 'A customer ordered tomato soup and asked me to taste it. I asked if it was too cold or too salty, but he only said, "Just taste it." When I looked for a spoon, there wasn\'t one. That was the problem! I brought him a spoon and a free dessert.'),
  talk='ordering at a restaurant: table, menu, recommendations, allergies, special requests, a problem with the food, paying and splitting the bill; the AI is the waiter',
  task='Order a full meal in a restaurant: a drink, a starter, a main course, one special request, and then ask for the bill.'),

 dict(id='f-cook', ar='الطبخ في البيت', en='Cooking at home', bn='বাড়িতে রান্না', lv='A2',
  exprs='''
I'm a good cook. | أنا طباخ شاطر | My mother is a really good cook. | talk
I can't cook to save my life. | مش بعرف أطبخ خالص | I can't cook to save my life. I only make tea. | talk
What's for dinner? | العشا إيه؟ | Mum, what's for dinner tonight? | talk
My signature dish is… | أشهر أكلة بعملها… | My signature dish is chicken biryani. | talk
Chop the onions. | قطّع البصل | First, chop the onions and garlic. | steps
Peel the potatoes. | قشّر البطاطس | Peel the potatoes and cut them into cubes. | steps
Heat some oil in a pan. | سخّن شوية زيت في طاسة | Heat some oil in a pan. | steps
Fry it until it's golden. | حمّره لحد ما يبقى دهبي | Fry the onions until they're golden. | steps
Add a pinch of salt. | ضيف رشة ملح | Add a pinch of salt and some pepper. | steps
Stir it well. | قلّبه كويس | Stir it well so it doesn't burn. | steps
Bring it to the boil. | خليه يغلي | Add water and bring it to the boil. | steps
Let it simmer for… | سيبه على نار هادية لمدة… | Let it simmer for twenty minutes. | steps
Put it in the oven. | حطه في الفرن | Put it in the oven at 180 degrees. | steps
Mix everything together. | اخلط كل حاجة مع بعض | Mix everything together in a big bowl. | steps
It's almost ready. | قرّب يجهز | Wait five minutes. It's almost ready. | steps
Taste it. | دوقه | Taste it. Does it need more salt? | steps
It needs more salt. | محتاج ملح زيادة | Hmm, it needs more salt. | steps
It smells amazing! | ريحته تجنن! | What are you cooking? It smells amazing! | talk
I followed a recipe. | مشيت على وصفة | I followed a recipe from YouTube. | talk
I burnt the rice. | حرقت الرز | Oops! I burnt the rice again. | talk
leftovers | بواقي الأكل | We had leftovers for lunch. | talk
from scratch | من الأول خالص (مش جاهز) | I made the bread from scratch. | talk
Help yourself. | اتفضل خد براحتك | Dinner's ready. Help yourself! | talk
do the dishes | يغسل المواعين | You cooked, so I'll do the dishes. | talk
''',
  words='''
recipe | /ˈresəpi/ | رِ-سا-بي | وصفة | talk
ingredients | /ɪnˈɡriːdiənts/ | إن-جري-ديانتس | المكونات | steps
chop | /tʃɒp/ | تشوب | يقطّع | steps
slice | /slaɪs/ | سلايس | يقطّع شرايح | steps
boil | /bɔɪl/ | بويل | يغلي | steps
fry | /fraɪ/ | فراي | يقلي | steps
bake | /beɪk/ | بيك | يخبز في الفرن | steps
roast | /rəʊst/ | روست | يحمّر في الفرن | steps
stir | /stɜːr/ | ستِر | يقلّب | steps
pan | /pæn/ | بان | طاسة | steps
pot | /pɒt/ | بوت | حلّة | steps
oven | /ˈʌvən/ | آ-ڤن | فرن | steps
spices | /ˈspaɪsɪz/ | سباي-سِز | توابل | steps
garlic | /ˈɡɑːlɪk/ | جار-لِك | توم | steps
flour | /ˈflaʊər/ | فلاور | دقيق | steps
tasty | /ˈteɪsti/ | تيس-تي | طعمه حلو | talk
''',
  dialogue='''
A: Something smells amazing! What are you cooking?
B: Chicken with rice. It's my signature dish.
A: Can you teach me? I can't cook to save my life.
B: Sure! First, chop two onions and fry them in a little oil until they're golden.
A: OK. Then what?
B: Add the chicken and the spices. Stir it well.
A: Which spices?
B: Cumin, a little pepper and a pinch of salt. Then add water and bring it to the boil.
A: And the rice?
B: Add the rice, cover the pot and let it simmer for twenty minutes.
A: That's easy! Can I taste it?
B: Wait! It's almost ready. Help yourself in five minutes.
''',
  story=('fc-cake-mistake', 'A2', 'The salty birthday cake', 'تورتة عيد الميلاد المالحة', 'নোনতা জন্মদিনের কেক', [
   's: It\'s Mona\'s birthday. Her husband, Adel, wants to bake a cake from scratch. He can\'t cook to save his life.',
   'q: Whose birthday is it? | mona | It\'s Mona\'s birthday.',
   'q: Can Adel cook? | no | No, he can\'t. He can\'t cook to save his life!',
   's: He follows a recipe on his phone. Flour, eggs, milk, and two cups of… salt. The salt and the sugar look the same!',
   'q: What does Adel put in the cake? | salt | He puts salt in the cake, not sugar!',
   's: The cake looks beautiful. Mona takes a big bite. Her face goes red. She drinks three glasses of water.',
   'q: How many glasses of water does Mona drink? | three/3 | She drinks three glasses.',
   's: She laughs. "It\'s the worst cake in the world. But it\'s the best birthday!" They order a pizza.',
   'q: What do they eat in the end? | pizza | They order a pizza.',
   'q: Is Mona angry? | no | No. She laughs. It\'s the best birthday.',
  ], 'Mona tells the story', 'On my birthday, my husband baked a cake from scratch for the first time. It looked beautiful, but when I took a bite, it was terribly salty. He used salt instead of sugar! I drank three glasses of water and laughed so much. We ordered a pizza. It was my best birthday ever.'),
  talk='cooking at home: favourite dishes, how to make a dish step by step (chop, fry, boil, add, stir), recipes, cooking mistakes, who cooks at home',
  task='Explain how to make your favourite dish in five steps. Use words like first, then, add, and stir.'),

 dict(id='f-health', ar='الأكل الصحي', en='Healthy eating', bn='স্বাস্থ্যকর খাবার', lv='B1',
  exprs='''
I'm trying to eat healthier. | بحاول آكل أكل صحي أكتر | I'm trying to eat healthier this year. | habits
I'm cutting down on sugar. | بقلل السكر | I'm cutting down on sugar and fizzy drinks. | habits
I've given up fizzy drinks. | بطّلت المشروبات الغازية | I've given up fizzy drinks completely. | habits
a balanced diet | أكل متوازن | A balanced diet has a bit of everything. | habits
I eat a lot of junk food. | باكل أكل سريع كتير | When I'm busy, I eat a lot of junk food. | habits
I have a sweet tooth. | بحب الحلويات جداً | I have a sweet tooth. I love chocolate. | habits
I snack between meals. | باكل سناكس بين الوجبات | I snack between meals, especially at work. | habits
I skip breakfast. | بفوّت الفطار | I often skip breakfast because I'm late. | habits
Everything in moderation. | كل حاجة باعتدال | You can eat cake, but everything in moderation. | advice
It's high in… / low in… | فيه… كتير / قليل | This yoghurt is high in protein and low in fat. | label
It's full of vitamins. | مليان فيتامينات | Spinach is full of vitamins. | label
It's good for you. | مفيد ليك | Fish is good for you. | advice
It's bad for your teeth. | مضر لسنانك | Too much sugar is bad for your teeth. | advice
Drink plenty of water. | اشرب مية كتير | Drink plenty of water, especially in summer. | advice
home-cooked food | أكل بيتي | Home-cooked food is healthier than fast food. | habits
I'm on a diet. | أنا عامل دايت | No cake for me, thanks. I'm on a diet. | habits
lose weight / put on weight | يخس / يتخن | I put on weight during Ramadan. | habits
I'm a vegetarian. | أنا نباتي | I'm a vegetarian. I don't eat meat or fish. | habits
I can't live without… | مقدرش أعيش من غير… | I can't live without coffee. | habits
fresh fruit and vegetables | فاكهة وخضار فريش | I buy fresh fruit and vegetables at the market. | habits
portion size | حجم الطبق | Restaurant portion sizes are huge! | advice
You are what you eat. | انت اللي بتاكله | My grandmother always says, "You are what you eat." | advice
''',
  words='''
healthy | /ˈhelθi/ | هِل-ثي | صحي | habits
diet | /ˈdaɪət/ | داي-ات | نظام أكل / دايت | habits
nutrition | /njuːˈtrɪʃən/ | نيو-ترِي-شن | التغذية | label
protein | /ˈprəʊtiːn/ | برو-تين | بروتين | label
vitamins | /ˈvɪtəmɪnz/ | ڤِي-تا-مِنز | فيتامينات | label
calories | /ˈkæləriz/ | كا-لا-ريز | سعرات | label
fat | /fæt/ | فات | دهون | label
sugar | /ˈʃʊɡər/ | شو-جر | سكر | label
fibre | /ˈfaɪbər/ | فاي-بر | ألياف | label
snack | /snæk/ | سناك | وجبة خفيفة | habits
junk food | /ˈdʒʌŋk fuːd/ | جانك فود | أكل غير صحي | habits
wholegrain | /ˈhəʊlɡreɪn/ | هول-جرين | حبوب كاملة | label
organic | /ɔːˈɡænɪk/ | أور-جا-نِك | أورجانيك | habits
appetite | /ˈæpɪtaɪt/ | أ-بي-تايت | الشهية | habits
moderation | /ˌmɒdəˈreɪʃən/ | مو-دا-ريه-شن | اعتدال | advice
hydrated | /haɪˈdreɪtɪd/ | هاي-دريه-تِد | جسمه فيه مية كفاية | advice
''',
  dialogue='''
A: No dessert today? That's not like you!
B: I'm trying to eat healthier. I'm cutting down on sugar.
A: Really? But you have such a sweet tooth!
B: I know. It's hard. I've given up fizzy drinks, too.
A: Good for you. What do you eat now?
B: More fresh fruit and vegetables, and more home-cooked food. Less junk food.
A: Do you still eat bread?
B: Yes, but wholegrain bread. It's full of fibre.
A: And coffee?
B: I can't live without coffee! But only two cups a day.
A: Everything in moderation, right?
B: Exactly. And I drink plenty of water now.
''',
  story=('fh-talking-fridge', 'B1', 'The fridge that gave advice', 'التلاجة اللي بتنصح', 'যে ফ্রিজ পরামর্শ দিত', [
   's: Yusuf buys a smart fridge. It can talk. At midnight, Yusuf opens it and takes a big chocolate cake.',
   'q: What can the fridge do? | talk | It can talk.',
   'q: What does Yusuf take? | cake/chocolate | He takes a big chocolate cake.',
   's: The fridge says, "Yusuf, it\'s midnight. That cake is high in sugar. How about an apple?"',
   'q: What does the fridge suggest? | apple | It suggests an apple.',
   's: The next day, Yusuf takes a can of cola. The fridge says, "You\'re cutting down on sugar, remember? Drink some water."',
   'q: What does the fridge tell him to drink? | water | Water.',
   's: After a month, Yusuf feels great. He has more energy and he sleeps better. He says, "Thank you, fridge."',
   'q: How does Yusuf feel after a month? | great/energy | He feels great. He has more energy.',
   'q: Does he thank the fridge? | yes | Yes, he says thank you.',
  ], 'The fridge tells the story', 'I am a smart fridge. My owner, Yusuf, has a sweet tooth. At midnight he took a chocolate cake, so I suggested an apple. When he took a cola, I reminded him he was cutting down on sugar. After a month he had more energy and slept better. He said thank you, and I gave him my coldest water.'),
  talk='healthy eating: eating habits, junk food, a sweet tooth, cutting down on sugar, diets, a balanced diet, what the student eats in a normal day; give and receive simple advice',
  task='Describe what you eat on a normal day. Then say one healthy habit you have and one bad habit you want to change.'),
 ])

SHOP = dict(id='shop', icon='🛍️', ar='التسوق والفلوس', en='Shopping & money', bn='কেনাকাটা ও টাকা',
 why='تشتري وتسأل عن المقاس والسعر، ترجّع حاجة، وتتعامل مع البنك والتحويل.',
 subs=[
 dict(id='s-shop', ar='في المحلات', en='In a shop', bn='দোকানে', lv='A2',
  exprs='''
Can I help you? | أقدر أساعدك؟ | Hello! Can I help you? | staff
I'm just looking, thanks. | بتفرج بس، شكراً | I'm just looking, thanks. | customer
I'm looking for… | بدوّر على… | I'm looking for a black jacket. | customer
Do you have this in a bigger size? | عندكم ده مقاس أكبر؟ | Do you have this in a bigger size? | size
What size are you? | مقاسك كام؟ | What size are you? Medium? | size
Can I try it on? | ممكن أقيسه؟ | Can I try it on? | size
Where are the changing rooms? | فين غرف القياس؟ | Excuse me, where are the changing rooms? | size
It doesn't fit. | مش مظبوط عليّا | It doesn't fit. It's too tight. | size
It suits you. | لايق عليك | That colour really suits you. | size
Do you have it in blue? | عندكم منه أزرق؟ | I like this shirt. Do you have it in blue? | size
How much is this? | ده بكام؟ | Excuse me, how much is this? | price
It's on sale. | عليه تخفيض | This jacket is on sale, 30% off. | price
I'll take it. | هاخده | It's perfect. I'll take it. | pay
Can I pay by card? | ينفع أدفع بالكارت؟ | Can I pay by card? | pay
Do you need a bag? | محتاج كيس؟ | Do you need a bag? | pay
Could I have the receipt? | ممكن الإيصال؟ | Could I have the receipt, please? | pay
I'd like to return this. | عايز أرجّع ده | I'd like to return this. It's too small. | return
Can I exchange it? | ممكن أبدّله؟ | Can I exchange it for a larger size? | return
Do you have the receipt? | معاك الإيصال؟ | Do you have the receipt? | return
I'd like a refund. | عايز فلوسي ترجع | It's broken. I'd like a refund. | return
It's out of stock. | خلصان من المخزن | Sorry, that model is out of stock. | staff
We'll get more next week. | هيجيلنا تاني الأسبوع الجاي | We'll get more next week. | staff
Is there a warranty? | عليه ضمان؟ | Is there a warranty on this phone? | pay
window shopping | تفرّج على المحلات من غير شرا | We went window shopping at the mall. | customer
''',
  words='''
size | /saɪz/ | سايز | مقاس | size
changing room | /ˈtʃeɪndʒɪŋ ruːm/ | تشين-جِنج روم | غرفة القياس | size
tight | /taɪt/ | تايت | ضيق | size
loose | /luːs/ | لوس | واسع | size
receipt | /rɪˈsiːt/ | ري-سيت | إيصال | pay
refund | /ˈriːfʌnd/ | ري-فاند | استرداد الفلوس | return
exchange | /ɪksˈtʃeɪndʒ/ | إكس-تشينج | تبديل | return
cashier | /kæˈʃɪər/ | كا-شير | الكاشير | pay
discount | /ˈdɪskaʊnt/ | دِس-كاونت | خصم | price
sale | /seɪl/ | سيل | أوكازيون | price
brand | /brænd/ | براند | ماركة | customer
customer | /ˈkʌstəmər/ | كاس-تا-مر | زبون | customer
shelf | /ʃelf/ | شِلف | رف | staff
warranty | /ˈwɒrənti/ | وو-ران-تي | ضمان | pay
queue | /kjuː/ | كيو | طابور | pay
bargain | /ˈbɑːɡɪn/ | بار-جِن | لقطة | price
''',
  dialogue='''
S: Hello! Can I help you?
C: Yes, please. I'm looking for a white shirt for work.
S: These ones are on sale. What size are you?
C: Medium, I think. Can I try it on?
S: Of course. The changing rooms are over there.
C: Hmm, it doesn't fit. It's too tight. Do you have it in a large?
S: Let me check… Here you are, a large.
C: That's better. How much is it?
S: It was 120, but it's 30% off today, so it's 84.
C: Great, I'll take it. Can I pay by card? And could I have the receipt?
S: Sure. If it doesn't fit at home, you can exchange it within fourteen days.
C: Perfect. Thank you!
''',
  story=('ss-shoe-twins', 'A2', 'Two left shoes', 'فردتين شمال', 'দুটো বাম জুতা', [
   's: Rana buys new shoes for her brother\'s wedding. She is in a rush, so she doesn\'t try them on.',
   'q: Why does Rana buy new shoes? | wedding | For her brother\'s wedding.',
   'q: Does she try them on? | no | No, she doesn\'t. She is in a rush.',
   's: At home, she opens the box. There are two shoes, but both are left shoes!',
   'q: What is the problem? | left/two left | Both shoes are left shoes!',
   's: She goes back to the shop. "Hello, I\'d like to exchange these. They don\'t fit… my right foot!"',
   'q: What does she want to do? | exchange | She wants to exchange the shoes.',
   's: The shop assistant laughs and finds the right shoe. Then she gives Rana a 20% discount for the trouble.',
   'q: What discount does Rana get? | 20/twenty | She gets a 20% discount.',
   'q: Does Rana go to the wedding with two left shoes? | no | No! She has the right shoes now.',
  ], 'The shop assistant tells the story', 'A customer came back to my shop with a shoe box. She said the shoes didn\'t fit her right foot, and I understood why: there were two left shoes in the box! I laughed, found the right shoe, and gave her a discount for the trouble. She danced all night at her brother\'s wedding.'),
  talk='shopping for clothes and things: asking for help, sizes and colours, trying on, prices and sales, paying, returning or exchanging something; the AI is the shop assistant',
  task='You bought a jacket and it\'s too small. Go back to the shop and exchange it. Explain the problem and ask for a bigger size.'),

 dict(id='s-price', ar='الأسعار والمساومة', en='Prices & bargaining', bn='দাম ও দরদাম', lv='B1',
  exprs='''
How much do you want for this? | عايز فيه كام؟ | How much do you want for this carpet? | haggle
That's a bit expensive. | ده غالي شوية | That's a bit expensive for me. | haggle
That's a rip-off! | ده نصب! | Fifty dollars for a T-shirt? That's a rip-off! | haggle
Can you do it for…? | ممكن تخليها بـ…؟ | Can you do it for forty? | haggle
What's your best price? | آخر سعر كام؟ | What's your best price? | haggle
Can you give me a discount? | ممكن تعملي خصم؟ | If I buy two, can you give me a discount? | haggle
Let's meet in the middle. | نتقابل في النص | You say 100, I say 60. Let's meet in the middle: 80. | haggle
That's my final offer. | ده آخر عرض عندي | Seventy dirhams. That's my final offer. | haggle
It's a deal! | اتفقنا! | OK, eighty. It's a deal! | haggle
It's worth it. | يستاهل | It's expensive, but it's worth it. | value
It's good value for money. | سعره كويس مقابل جودته | This phone is good value for money. | value
It's a bargain! | لقطة! | Only ten dollars? It's a bargain! | value
It costs an arm and a leg. | تمنه نار | That watch costs an arm and a leg. | value
I can't afford it. | مقدرش أشتريه | I love that car, but I can't afford it. | budget
It's within my budget. | جوه الميزانية بتاعتي | The flat is within my budget. | budget
It's over my budget. | فوق ميزانيتي | Sorry, that's over my budget. | budget
Prices have gone up. | الأسعار غليت | Prices have gone up a lot this year. | budget
I'm saving up for… | بحوّش عشان… | I'm saving up for a new laptop. | budget
compare prices | يقارن الأسعار | I always compare prices online first. | value
buy one, get one free | اشتري واحد والتاني ببلاش | The shampoo is buy one, get one free. | value
I'll think about it. | هفكر فيها | Thanks, I'll think about it. | haggle
cash only | كاش بس | Sorry, it's cash only here. | haggle
''',
  words='''
price | /praɪs/ | برايس | سعر | value
cheap | /tʃiːp/ | تشيب | رخيص | value
expensive | /ɪkˈspensɪv/ | إكس-بِن-سِف | غالي | value
bargain | /ˈbɑːɡɪn/ | بار-جِن | لقطة / يساوم | haggle
haggle | /ˈhæɡəl/ | ها-جل | يفاصل | haggle
afford | /əˈfɔːd/ | أ-فورد | يقدر يشتري | budget
budget | /ˈbʌdʒɪt/ | با-جِت | ميزانية | budget
value | /ˈvæljuː/ | ڤال-يو | قيمة | value
offer | /ˈɒfər/ | أو-فر | عرض | haggle
deal | /diːl/ | ديل | صفقة | haggle
vendor | /ˈvendər/ | ڤِن-در | بياع | haggle
market | /ˈmɑːkɪt/ | مار-كِت | سوق | haggle
quality | /ˈkwɒləti/ | كوا-لا-تي | جودة | value
overpriced | /ˌəʊvəˈpraɪst/ | أو-ڤر-برايست | سعره مبالغ فيه | value
savings | /ˈseɪvɪŋz/ | سيه-ڤِنجز | تحويشة | budget
cost | /kɒst/ | كوست | يتكلف | value
''',
  dialogue='''
C: Excuse me, how much do you want for this lamp?
V: For you, my friend, 200 dirhams.
C: 200? That's a bit expensive. Can you do it for 100?
V: 100? No, no. It's handmade. Good quality. 180.
C: It's nice, but it's over my budget. What's your best price?
V: OK, 160. Final price.
C: Hmm. I'll think about it.
V: Wait, wait! Let's meet in the middle. 140?
C: 130, and I'll buy this small one too.
V: You're a good negotiator! 130 for both… It's a deal!
C: Great. Can I pay by card?
V: Sorry, cash only.
''',
  story=('sp-best-haggler', 'B1', 'Grandpa, the best haggler', 'جدو، أشطر واحد في الفصال', 'দাদু, সেরা দরদামকারী', [
   's: Grandpa Saeed goes to the market with his grandson. He wants to buy a carpet.',
   'q: What does Grandpa want to buy? | carpet | He wants to buy a carpet.',
   's: The seller says, "500 dollars." Grandpa says nothing. He just drinks his tea, slowly.',
   'q: What does Grandpa do? | tea/nothing | He says nothing. He just drinks his tea.',
   's: The seller says, "OK, 400." Grandpa drinks more tea. "300!" More tea. "OK, OK! 200. That\'s my final offer!"',
   'q: What is the final offer? | 200/two hundred | 200 dollars.',
   's: Grandpa smiles and says, "It\'s a deal." His grandson is amazed. "Grandpa, you didn\'t say a word!"',
   'q: Did Grandpa talk a lot? | no | No. He didn\'t say a word!',
   's: Grandpa says, "Sometimes, the best way to bargain is to be patient. And good tea helps."',
   'q: What is Grandpa\'s advice? | patient | Be patient. And good tea helps!',
  ], 'The seller tells the story', 'An old man came to my shop with his grandson. I said 500 dollars for a carpet. He didn\'t say a word; he just drank his tea. I said 400, then 300, and finally 200, my final offer. He smiled and said, "It\'s a deal." He is the best haggler I have ever met.'),
  talk='prices and bargaining: at a market, asking the price, saying it\'s expensive, haggling politely, meeting in the middle, budgets, saving up, value for money; the AI is the seller',
  task='You are at a market. The seller says 300 for a bag. Bargain politely and agree a price.'),

 dict(id='s-bank', ar='البنك والتحويل', en='The bank & sending money', bn='ব্যাংক ও টাকা পাঠানো', lv='B1',
  exprs='''
I'd like to open an account. | عايز أفتح حساب | I'd like to open a bank account, please. | account
What do I need to open an account? | محتاج إيه عشان أفتح حساب؟ | What do I need to open an account? | account
proof of address | إثبات عنوان | You'll need your ID and proof of address. | account
a current account / a savings account | حساب جاري / حساب توفير | I'd like a savings account. | account
I'd like to send money to… | عايز أبعت فلوس لـ… | I'd like to send money to my family in Bangladesh. | transfer
What's the exchange rate today? | سعر الصرف النهارده كام؟ | What's the exchange rate today for Egyptian pounds? | transfer
Is there a fee? | في رسوم؟ | Is there a fee for the transfer? | transfer
How long does the transfer take? | التحويل بياخد قد إيه؟ | How long does the transfer take? | transfer
the recipient's name | اسم المستلم | Please write the recipient's name here. | transfer
I'd like to withdraw… | عايز أسحب… | I'd like to withdraw 500 dirhams. | cash
I'd like to deposit… | عايز أودع… | I'd like to deposit this cheque. | cash
check my balance | أشوف رصيدي | I need to check my balance. | cash
The ATM swallowed my card. | الماكينة بلعت الكارت | Help! The ATM swallowed my card. | problems
I've lost my card. | ضاع مني الكارت | I've lost my card. Can you block it? | problems
block my card | يوقف الكارت | Please block my card right away. | problems
There's a charge I don't recognise. | في خصم أنا مش عارفه | There's a charge on my statement I don't recognise. | problems
Never share your PIN. | ما تقولش الرقم السري لحد | Never share your PIN, not even with the bank. | safety
online banking | البنك أونلاين | I do everything with online banking now. | account
my salary goes into… | مرتبي بينزل في… | My salary goes into my account on the 28th. | account
pay a bill | يدفع فاتورة | I pay my phone bill on the app. | cash
in cash / by bank transfer | كاش / بتحويل بنكي | Can I pay the rent by bank transfer? | cash
make ends meet | يكفّي الشهر | With high prices, it's hard to make ends meet. | budget
''',
  words='''
account | /əˈkaʊnt/ | أ-كاونت | حساب | account
balance | /ˈbæləns/ | با-لانس | الرصيد | cash
withdraw | /wɪðˈdrɔː/ | وِذ-درو | يسحب | cash
deposit | /dɪˈpɒzɪt/ | دي-بو-زِت | يودع | cash
transfer | /ˈtrænsfɜːr/ | ترانس-فِر | تحويل | transfer
fee | /fiː/ | في | رسوم | transfer
exchange rate | /ɪksˈtʃeɪndʒ reɪt/ | إكس-تشينج ريت | سعر الصرف | transfer
currency | /ˈkʌrənsi/ | كا-رن-سي | عملة | transfer
recipient | /rɪˈsɪpiənt/ | ري-سِي-بي-انت | المستلم | transfer
statement | /ˈsteɪtmənt/ | ستيت-منت | كشف حساب | problems
loan | /ləʊn/ | لون | قرض | account
interest | /ˈɪntrəst/ | إن-ترِست | فايدة | account
ATM | /ˌeɪ tiː ˈem/ | إيه تي إم | ماكينة صرف | cash
PIN | /pɪn/ | بِن | الرقم السري | safety
signature | /ˈsɪɡnətʃər/ | سِج-نا-تشر | إمضاء | account
branch | /brɑːntʃ/ | برانش | فرع | account
''',
  dialogue='''
C: Good morning. I'd like to send money to my family in Egypt.
B: Of course. Do you have an account with us?
C: Yes. Here's my card.
B: Thank you. How much would you like to send?
C: 2,000 dirhams. What's the exchange rate today?
B: Today it's 13.2 pounds for one dirham. So they'll get about 26,400 pounds.
C: Is there a fee?
B: Yes, 15 dirhams. I need the recipient's name and bank details.
C: Here they are. How long does the transfer take?
B: Usually one or two working days.
C: Great. And one more thing: there's a charge on my statement I don't recognise.
B: Let me check that for you. Never share your PIN with anyone, by the way.
''',
  story=('sb-honest-atm', 'B1', 'The ATM that gave too much', 'الماكينة اللي إدّت فلوس زيادة', 'যে এটিএম বেশি টাকা দিল', [
   's: Jamal goes to the ATM to withdraw 100 dollars. He waits. The machine gives him 1,000 dollars!',
   'q: How much does Jamal want? | 100/hundred | He wants 100 dollars.',
   'q: How much does the machine give him? | 1000/thousand | It gives him 1,000 dollars!',
   's: Jamal checks his balance. Only 100 dollars came out of his account. The other 900 are not his.',
   'q: Is the extra money his? | no | No, it isn\'t his money.',
   's: He goes into the bank and says, "Excuse me. The ATM gave me too much money. Here are 900 dollars."',
   'q: What does Jamal do? | bank/return/give | He goes into the bank and gives the money back.',
   's: The bank manager is very surprised. "Thank you! Nobody does that." She gives Jamal a free savings account and a small gift.',
   'q: What does the manager give him? | account/gift | A free savings account and a small gift.',
   'q: Is Jamal honest? | yes | Yes, he\'s very honest.',
  ], 'The bank manager tells the story', 'Yesterday our ATM had a problem and gave a customer 1,000 dollars instead of 100. He checked his balance, saw the extra money wasn\'t his, and brought 900 dollars back to the bank. Nobody does that! I opened a free savings account for him and gave him a small gift.'),
  talk='at the bank: opening an account, sending money abroad, the exchange rate and fees, withdrawing and depositing, a lost card, a charge you don\'t recognise, money safety; the AI is the bank clerk',
  task='You are at the bank. Ask to send money to your family: say how much, ask about the exchange rate and the fee, and how long it takes.'),
 ])
