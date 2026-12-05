# Curriculum map (approved 2026-12-05). Each lesson: code, English title, Arabic can-do goal.
U = {}  # unit titles
L = []  # lessons

def unit(code, title, lessons):
    U[code] = title
    for i, (en, goal) in enumerate(lessons, 1):
        L.append({"code": f"{code}.{i}", "level": code.split('.')[0], "unit": int(code.split('.')[1]), "ord": i, "en": en, "goal": goal})

REV = "مراجعة + تحدّث"

# ---------- A1 ----------
unit("A1.1", "أنا وأنت", [("Hello!", "أحيّي وأقدّم نفسي"), ("Where are you from?", "أسأل وأجيب عن البلد والجنسية"), ("Numbers and names", "أفهم وأقول الأرقام وأتهجّى اسمي"), ("My family", "أكتب تعريفًا قصيرًا بعائلتي"), (REV, "أسجّل في استقبال فندق")])
unit("A1.2", "يومي", [("My day", "أصف روتيني اليومي"), ("He works at a hotel", "أتكلم عن عمل شخص آخر"), ("What time is it?", "أفهم المواعيد والجداول"), ("A message about my week", "أكتب رسالة من 4–5 جمل"), (REV, "أصف يوم عملي لزميل")])
unit("A1.3", "في المدينة", [("In my town", "أصف ما في مدينتي"), ("Where is the bank?", "أسأل عن الاتجاهات وأفهمها"), ("How much is it?", "أشتري وأسأل عن السعر"), ("Signs and menus", "أفهم اللافتات والقوائم البسيطة"), (REV, "أطلب طعامًا وأسأل عن مكان")])
# ---------- A2 ----------
unit("A2.1", "حياتي الآن", [("What are you doing?", "أصف ما يحدث الآن"), ("Usually or now?", "أفرّق بين العادة وما يحدث الآن"), ("Short phone calls", "أفهم مكالمة قصيرة عن الأخبار اليومية"), ("An email to a new friend", "أكتب فقرة عن حياتي"), (REV, "أعرّف بحياتي في مكالمة فيديو")])
unit("A2.2", "حكايات من الماضي", [("Where were you?", "أسأل وأجيب عن أماكن في الماضي"), ("Last weekend", "أحكي ما فعلته"), ("What did you do?", "أسأل عن الماضي وأجيب بأفعال شائعة"), ("A short story", "أقرأ وأكتب قصة مرتبة"), (REV, "أحكي عن رحلة")])
unit("A2.3", "أشتري وأقارن", [("How much? How many?", "أتكلم عن الكميات"), ("Bigger, cheaper, better", "أقارن بين شيئين"), ("The best hotel in town", "أختار الأفضل من بين عدة خيارات"), ("Ads and reviews", "أفهم إعلانًا وتقييمًا قصيرًا"), (REV, "أختار فندقًا أو هاتفًا وأبرّر اختياري")])
unit("A2.4", "خطط ودعوات", [("My plans", "أتكلم عن خططي"), ("Are you free on Friday?", "أرتب موعدًا وأدعو"), ("I'll help you", "أعرض المساعدة وأقرر فورًا"), ("Invitations and replies", "أكتب دعوة وأرد بلطف"), (REV, "أخطط لعطلة مع صديق")])
unit("A2.5", "تجارب وقواعد ونصائح", [("Have you ever…?", "أتكلم عن تجاربي"), ("Rules", "أشرح قواعد مكان"), ("Advice and directions", "أنصح سائحًا وأدلّه على مكان"), ("Announcements", "أفهم إعلانات المطار والفندق"), (REV, "أساعد سائحًا: اتجاهات وقواعد ونصيحة")])
# ---------- B1 ----------
unit("B1.1", "قصص وتجارب", [("While I was working…", "أحكي حدثًا قطع حدثًا آخر"), ("I used to…", "أقارن حياتي الآن بالماضي"), ("Present perfect or past simple?", "أختار الزمن الصحيح للتجارب والمدة"), ("Connected speech in stories", "أفهم الكلام المتصل في قصة مسموعة"), (REV, "أحكي موقفًا لا يُنسى في دقيقتين")])
unit("B1.2", "لغة العمل اليومية", [("Introducing yourself professionally", "أقدّم نفسي في مقابلة أو اجتماع"), ("Polite requests", "أطلب بأدب من زميل أو ضيف"), ("Phone English", "أفهم المكالمات وأسجّل الأرقام والتواريخ"), ("Semi-formal emails", "أكتب رسالة واضحة لزميل أو عميل"), (REV, "أتصل لأحجز موعدًا أو أغيّره")])
unit("B1.3", "المستقبل والاحتمالات", [("Future forms compared", "أختار will أو going to أو المضارع المستمر"), ("Might, may, probably", "أعبّر عن درجة الاحتمال"), ("If it rains…", "أضع شروطًا ونتائج"), ("Notices, emails and ads", "أفهم الفكرة العامة بسرعة"), (REV, "أتفاوض على خطة مع زميل")])
unit("B1.4", "الآراء والمقارنة", [("In my opinion…", "أعطي رأيي وأبرّره"), ("Not as good as…", "أقارن بدقة أكبر"), ("Linking words in texts", "أتتبع الأفكار عبر أدوات الربط"), ("A connected paragraph", "أكتب فقرة رأي مترابطة"), (REV, "أناقش موضوعًا وأدافع عن رأيي")])
unit("B1.5", "القواعد والنصائح", [("Modals: ability, advice, obligation", "أختار الفعل الناقص المناسب"), ("Had to, could, was able to", "أتكلم عن القدرة والالتزام في الماضي"), ("Articles", "أستخدم a/an/the وبدون أداة بشكل صحيح"), ("Instructions and weak forms", "أفهم تعليمات مسموعة بسرعة طبيعية"), (REV, "أشرح قواعد الفندق لضيف")])
unit("B1.6", "وصف الناس والأماكن", [("The man who…", "أعرّف الأشخاص والأشياء بجملة واحدة"), ("Personality and feelings", "أصف شخصية إنسان ومشاعره"), ("It was built in…", "أصف كيف تُصنع الأشياء ومتى بُنيت"), ("Describing a place", "أكتب وصفًا حيًّا لمكان أو شخص"), (REV, "أصف مدينتي لزائر")])
unit("B1.7", "مواقف الخدمة الحقيقية", [("Everyday phrasal verbs", "أستخدم الأفعال المركبة الأكثر شيوعًا"), ("Had already left", "أرتّب أحداثًا في الماضي"), ("He said that…", "أنقل كلام ضيف أو زميل"), ("If I had more time…", "أتخيّل مواقف غير حقيقية"), (REV, "أتعامل مع طلب ضيف وأحكي ما حدث")])
# ---------- B2 ----------
unit("B2.1", "فن الحكاية", [("Narrative tenses", "أحكي قصة بأزمنة متنوعة ودقيقة"), ("I'd been waiting for hours", "أعبّر عن مدة حدث قبل حدث آخر"), ("Would or used to?", "أصف عادات الماضي بأسلوب طبيعي"), ("Following talks", "أتابع محاضرة أو حديثًا طويلًا وأدوّن الأهم"), (REV, "أحكي قصة من دقيقتين فيها تشويق")])
unit("B2.2", "النقاش والرأي", [("Defending opinions", "أعطي رأيًا وأدعمه بأسباب وأمثلة"), ("Agreeing and disagreeing politely", "أختلف دون أن أجرح"), ("Fact or opinion?", "أميّز الحقيقة من الرأي والفكرة الرئيسية من التفاصيل"), ("Opinion essay", "أكتب مقال رأي من 4 فقرات"), (REV, "مناظرة قصيرة")])
unit("B2.3", "لو وليت", [("Second and third conditionals", "أتخيّل الحاضر وأراجع الماضي"), ("I wish / If only", "أعبّر عن الأمنيات والندم"), ("What if…?", "أتحدث عن احتمالات في محادثة طبيعية"), ("Tone and attitude", "أفهم موقف المتكلم من نبرته"), (REV, "أتحدث عن قرار غيّر حياتي")])
unit("B2.4", "نقل الأخبار", [("The passive", "أستخدم المبني للمجهول في كل الأزمنة"), ("Have something done", "أتحدث عن خدمات يقوم بها غيري لي"), ("Reported speech", "أنقل الأسئلة والطلبات والأوامر"), ("Reading the news", "أفهم خبرًا صحفيًا وكلمات الإحالة فيه"), (REV, "أنقل خبرًا أو كلام ضيف لمديري")])
unit("B2.5", "تواصل العمل", [("Formal emails", "أكتب إيميلًا رسميًا واضحًا"), ("Handling complaints", "أستقبل شكوى وأهدّئ العميل"), ("Complaints in writing", "أكتب ردًا مهنيًا على شكوى"), ("Calls and meetings", "أشارك في مكالمة أو اجتماع عمل"), (REV, "أحل مشكلة ضيف غاضب")])
unit("B2.6", "دقة اللغة", [("Relative clauses", "أضيف معلومات بجمل موصولة محددة وغير محددة"), ("Gerunds and infinitives", "أختار -ing أو to بعد الفعل"), ("Collocations and word families", "أستخدم الكلمات مع رفاقها الطبيعيين"), ("Confusing words", "أتجنب الكلمات المتشابهة التي يخطئ فيها العرب"), (REV, "أصف منتجًا أو خدمة بدقة")])
unit("B2.7", "الأرقام والعروض", [("Comparing and contrasting", "أقارن بين خيارين بأدوات متنوعة"), ("Trends and changes", "أصف ارتفاع الأرقام وانخفاضها"), ("It must be…", "أخمّن بثقة مناسبة"), ("Reports and summaries", "أكتب تقريرًا أو ملخصًا متماسكًا"), (REV, "أقدّم عرضًا قصيرًا بالأرقام")])
# ---------- C1 ----------
unit("C1.1", "الاستنتاج والتحليل", [("He must have left early", "أستنتج ما حدث في الماضي"), ("Mixed conditionals", "أربط الماضي بالحاضر في الشرط"), ("Implied meaning", "أفهم ما يقصده المتكلم دون أن يقوله"), ("Reading between the lines", "أستنتج من النص ما لم يُكتب صراحة"), (REV, "أحلّل لغزًا أو حالة عمل")])
unit("C1.2", "التأكيد والأسلوب", [("What I need is…", "أبرز المعلومة المهمة"), ("Never have I seen…", "أؤكد بأسلوب رسمي مؤثر"), ("Sentence variety", "أنوّع طول الجمل وبنيتها في الكتابة"), ("Sarcasm and humour", "أفهم السخرية والدعابة في الكلام"), (REV, "أقدّم رأيًا بقوة وتأثير")])
unit("C1.3", "الإقناع", [("Persuasion techniques", "أقنع بالمنطق والعاطفة والأمثلة"), ("Hedging and softening", "أخفف كلامي دون أن أضعف رسالتي"), ("Author purpose and stance", "أحدد هدف الكاتب وموقفه"), ("Persuasive writing", "أكتب نصًا تسويقيًا أو إقناعيًا"), (REV, "أقنع عميلًا بخدمة")])
unit("C1.4", "الإنجليزية الطبيعية", [("Idioms in conversation", "أستخدم تعابير اصطلاحية شائعة في مكانها"), ("Natural spoken English", "أتكلم بعبارات المتحدثين الأصليين"), ("Nuance between synonyms", "أختار الكلمة الأدق بين المترادفات"), ("Global accents", "أفهم لكنات متنوعة من العالم"), (REV, "محادثة حرة بلا تحضير")])
unit("C1.5", "الإنجليزية الأكاديمية", [("Nominalisation", "أكتب بأسلوب أكاديمي مكثف"), ("Academic vocabulary", "أستخدم المفردات الأكاديمية الأساسية"), ("Reading academic texts", "أفهم نصًا أكاديميًا وأحدد حجته"), ("Discursive essay", "أكتب مقالًا متوازنًا يعرض الجانبين"), (REV, "نقاش أكاديمي على نمط الآيلتس الجزء 3")])
unit("C1.6", "القيادة المهنية", [("Negotiating", "أفاوض للوصول إلى اتفاق"), ("Leading meetings", "أدير اجتماعًا وأوزّع الكلام"), ("Business idioms", "أفهم وأستخدم تعابير الأعمال"), ("Powerful presentations", "أقدّم عرضًا مؤثرًا ومنظمًا"), (REV, "عرض 5 دقائق مع أسئلة")])
unit("C1.7", "التفكير النقدي", [("Discussing complex issues", "أناقش قضية معقدة من عدة زوايا"), ("News at natural speed", "أفهم نشرة أخبار بسرعتها الطبيعية وأقيّمها"), ("Evaluating arguments", "أكتشف نقاط الضعف في حجة"), ("Style, register and editing", "أراجع كتابتي وأضبط أسلوبها"), (REV, "ندوة نقاش")])
# ---------- C2 ----------
unit("C2.1", "دقة التراكيب", [("Participle clauses", "أختصر الجمل وأربطها بأسلوب متقن"), ("Were it not for…", "أستخدم الشرط الرسمي والصيغة الافتراضية"), ("Ellipsis and substitution", "أتجنب التكرار كما يفعل المتحدث الأصلي"), ("Figurative language", "أفهم الاستعارة والمجاز في نص أدبي"), (REV, "أعيد سرد نص وأفسّره")])
unit("C2.2", "التحكم في الأسلوب", [("Shifting register", "أنقل الرسالة نفسها بين الرسمي والمحايد والعامي"), ("Tone markers", "أفهم النبرة الخفية وأتحكم في نبرتي"), ("Cultural awareness", "أتعامل بلباقة مع ضيوف من ثقافات مختلفة"), ("One message, three registers", "أكتب الرسالة نفسها بثلاثة أساليب"), (REV, "موقف دبلوماسي حساس")])
unit("C2.3", "اللغة الاصطلاحية", [("Advanced phrasal verbs", "أفهم معاني الأفعال المركبة المتعددة"), ("Idioms in media and culture", "أفهم التعابير في الصحافة والبرامج"), ("Wordplay and humour", "أفهم التلاعب بالألفاظ والدعابة"), ("Fast native conversation", "أتابع محادثة سريعة بين متحدثين أصليين"), (REV, "محادثة عفوية بطبيعية المتحدث الأصلي")])
unit("C2.4", "الحجة والبلاغة", [("Rhetorical devices", "أستخدم أدوات البلاغة في الكلام"), ("Concession and rebuttal", "أعترف بحجة المقابل ثم أفنّدها"), ("Analysing speeches", "أحلّل خطابًا وأفسّر أثره"), ("Argumentative writing", "أكتب مقالًا جدليًا محكمًا"), (REV, "مناظرة رسمية")])
unit("C2.5", "الاحتراف الكامل", [("Public responses to complaints", "أرد على تقييم سلبي علني بمهنية"), ("Mediation", "أتوسّط في خلاف وأدير محادثة صعبة"), ("Executive summaries", "أكتب ملخصًا تنفيذيًا لمدير"), ("Unscripted interviews", "أفهم مقابلات وبودكاست غير مكتوبة"), (REV, "اجتماع أزمة")])
unit("C2.6", "الطلاقة والصوت الشخصي", [("Intonation for meaning", "أغيّر معنى الجملة بالتنغيم"), ("Storytelling with impact", "أحكي قصة شخصية مؤثرة"), ("Extended talk", "أتحدث طويلًا بتنظيم واضح دون ورقة"), ("Your own voice in writing", "أكتب وأحرّر نصًا بأسلوبي الشخصي"), (REV, "حديث 10 دقائق دون ورقة")])

# existing lessons -> new codes (course id, 1-based lesson numbers)
MAP = {
 "B1.2.1": [("c-speaking", 2)], "A2.1.2": [("c-speaking", 3)], "B1.2.2": [("c-speaking", 4)], "B1.1.3": [("c-grammar", 1), ("c-speaking", 5)],
 "B2.2.1": [("c-speaking", 6)], "B2.2.2": [("c-speaking", 7)], "B2.7.1": [("c-speaking", 8)], "B2.3.3": [("c-speaking", 9)],
 "B2.5.4": [("c-speaking", 10), ("c-listening", 9), ("c-vocab", 7)], "C1.3.1": [("c-speaking", 11)], "C1.4.1": [("c-speaking", 12), ("c-vocab", 11)],
 "C1.3.2": [("c-speaking", 13)], "C1.6.4": [("c-speaking", 14)], "C1.7.1": [("c-speaking", 15)],
 "B1.1.4": [("c-listening", 2)], "B1.5.4": [("c-listening", 3)], "B1.2.3": [("c-listening", 4)], "C1.4.4": [("c-listening", 5), ("c-listening", 14)],
 "B2.1.4": [("c-listening", 6), ("c-listening", 8)], "B2.3.4": [("c-listening", 7)], "C1.1.3": [("c-listening", 11)], "C1.2.4": [("c-listening", 12)],
 "C1.7.2": [("c-listening", 13), ("c-listening", 15)],
 "B1.3.4": [("c-reading", 1), ("c-reading", 2), ("c-reading", 5)], "B1.4.3": [("c-reading", 3), ("c-reading", 4)], "B2.2.3": [("c-reading", 6), ("c-reading", 7)],
 "B2.4.4": [("c-reading", 8), ("c-reading", 10)], "C1.1.4": [("c-reading", 11)], "C1.3.3": [("c-reading", 12)], "C1.5.3": [("c-reading", 13)],
 "C2.1.4": [("c-reading", 14)], "C1.7.3": [("c-reading", 15)],
 "A2.1.4": [("c-writing", 1), ("c-writing", 4)], "B1.4.4": [("c-writing", 2)], "B1.2.4": [("c-writing", 3)], "B1.6.4": [("c-writing", 5)],
 "B2.5.1": [("c-writing", 6)], "B2.5.3": [("c-writing", 7)], "B2.2.4": [("c-writing", 8)], "B2.7.4": [("c-writing", 9), ("c-writing", 10)],
 "C1.5.4": [("c-writing", 11)], "C1.7.4": [("c-writing", 12), ("c-writing", 15)], "C1.2.3": [("c-writing", 13)], "C1.3.4": [("c-writing", 14)],
 "B1.3.1": [("c-grammar", 2)], "B1.5.1": [("c-grammar", 3)], "B1.3.3": [("c-grammar", 4)], "B1.5.3": [("c-grammar", 5)],
 "B2.4.1": [("c-grammar", 6)], "B2.4.3": [("c-grammar", 7)], "B2.3.1": [("c-grammar", 8)], "B2.6.1": [("c-grammar", 9)], "B2.6.2": [("c-grammar", 10)],
 "C1.1.2": [("c-grammar", 11)], "C1.2.2": [("c-grammar", 12)], "C1.2.1": [("c-grammar", 13)], "C1.1.1": [("c-grammar", 14)], "C1.5.1": [("c-grammar", 15)],
 "B2.6.4": [("c-vocab", 9), ("c-vocab", 2)], "B1.7.1": [("c-vocab", 3)], "B1.6.2": [("c-vocab", 5), ("c-vocab", 4)], "B2.6.3": [("c-vocab", 6), ("c-vocab", 8)],
 "B2.7.2": [("c-vocab", 10)], "C1.6.3": [("c-vocab", 12)], "C1.5.2": [("c-vocab", 13)], "C1.4.3": [("c-vocab", 14)], "C1.4.2": [("c-vocab", 15)],
}
