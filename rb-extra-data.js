window.RB_EXTRA_COURSES = [
  {
    "id": "everyday-english",
    "level": "B1",
    "title": "Everyday English That Works",
    "titleAr": "الإنجليزية في المواقف اليومية",
    "goal": "Resolve familiar problems with clear requests.",
    "goalAr": "أحل مواقف يومية بطلبات واضحة.",
    "lessons": [
      {
        "id": "missing-booking",
        "title": "A missing hotel booking",
        "titleAr": "حجز الفندق المفقود",
        "goal": "Explain a missing booking and ask for an alternative.",
        "goalAr": "أشرح مشكلة الحجز وأطلب بديلًا.",
        "text": "Guest: Hi, I booked a twin room for two nights. My confirmation number is 271.\nReceptionist: I can see your email, but the booking is not in our system. I have a double room tonight and a twin room tomorrow.\nGuest: We need separate beds. Is there another hotel nearby?\nReceptionist: I can call our sister hotel. Before I do, would you like me to check whether the price is the same?",
        "expressions": [
          {
            "term": "confirmation number",
            "meaning": "رقم تأكيد",
            "example": "My confirmation number is 271."
          },
          {
            "term": "separate beds",
            "meaning": "سريران منفصلان",
            "example": "We need separate beds."
          }
        ],
        "questions": [
          {
            "question": "Why doesn't the double room solve the problem?",
            "options": [
              "The guest needs separate beds.",
              "The room is too expensive.",
              "The guest booked three nights."
            ],
            "answer": 0,
            "why": "The guest says they need separate beds."
          }
        ],
        "task": "Speak: Give your booking number, explain what you need, and ask for another option.",
        "model": "My booking number is 271. We need two separate beds tonight. Could you check another hotel at the same price?",
        "rubric": [
          "أوضح رقم الحجز والاحتياج وطلب بديل محدد."
        ],
        "noteAr": "لما الحجز يختفي، ابدأ بالمعلومة اللي تخلّي الموظف يدور: الاسم ورقم الحجز. وضّح الفرق بين غرفة بسرير مزدوج وغرفة بسريرين منفصلين."
      },
      {
        "id": "missed-bus",
        "title": "A change of route",
        "titleAr": "تغيير مسار الرحلة",
        "goal": "Compare times and confirm a new route.",
        "goalAr": "أقارن المواعيد وأتأكد من الطريق البديل.",
        "text": "Passenger: Does this bus go to the museum?\nDriver: Not today. The bridge is closed. Get off at Market Street and take bus 12. It leaves at ten past each hour.\nPassenger: It's nearly eleven. Is there time?\nDriver: Yes. We reach Market Street at eleven oh five. The stop is across the road.\nPassenger: Thanks. I'll look for number 12 across the road.",
        "expressions": [
          {
            "term": "get off",
            "meaning": "انزل من وسيلة النقل",
            "example": "Get off at Market Street."
          },
          {
            "term": "across the road",
            "meaning": "على الجانب الآخر",
            "example": "The stop is across the road."
          }
        ],
        "questions": [
          {
            "question": "How long does the passenger have to make the connection?",
            "options": [
              "Ten minutes.",
              "Five minutes.",
              "Fifteen minutes."
            ],
            "answer": 1,
            "why": "The first bus arrives at 11:05; the next leaves at 11:10."
          }
        ],
        "task": "Speak: Repeat the route to check that you understood it.",
        "model": "I'll get off at Market Street at 11:05, cross the road, and take bus 12 at 11:10. Is that right?",
        "rubric": [
          "اذكر مكان التبديل ورقم الحافلة والوقت."
        ],
        "noteAr": "فرّق بين محطة النزول ومحطة التبديل. بعد ما تسمع الطريق، كرّره بجملة قصيرة عشان تتأكد إنك فهمت."
      },
      {
        "id": "return-item",
        "title": "Returning a faulty item",
        "titleAr": "إرجاع منتج معيب",
        "goal": "Describe a fault and choose a solution.",
        "goalAr": "أصف العطل وأختار الحل.",
        "text": "Customer: I bought these headphones yesterday. The left side doesn't work.\nAssistant: Do you have the receipt? We can replace them today, or we can return the money to your card. The money usually takes three days to arrive.\nCustomer: I need a pair for a call this afternoon. Could I try the replacement before I leave?\nAssistant: Of course. Let's test them at the counter.",
        "expressions": [
          {
            "term": "the left side doesn't work",
            "meaning": "الجانب الأيسر لا يعمل",
            "example": "I charged them, but the left side doesn't work."
          },
          {
            "term": "replacement",
            "meaning": "بديل للمنتج",
            "example": "Could I try the replacement?"
          }
        ],
        "questions": [
          {
            "question": "Why is a replacement better for this customer?",
            "options": [
              "They have lost their receipt.",
              "They paid in cash.",
              "They need working headphones today."
            ],
            "answer": 2,
            "why": "A refund may take three days, but the customer has a call this afternoon."
          }
        ],
        "task": "Speak: Explain a fault and request the faster option politely.",
        "model": "The microphone doesn't work, and I have a meeting today. Could you replace it now and let me test it first?",
        "rubric": [
          "اذكر العطل والموعد والحل بأدب."
        ],
        "noteAr": "صف عيب المنتج بكلام تقدر تثبته، وبعدين اطلب الحل اللي يناسبك: استبدال أو استرداد."
      },
      {
        "id": "change-appointment",
        "title": "Rescheduling an appointment",
        "titleAr": "تغيير موعد",
        "goal": "Request and confirm a new appointment in writing.",
        "goalAr": "أطلب موعدًا جديدًا وأؤكده كتابة.",
        "text": "Hello Dina, your appointment is on Tuesday at 3 p.m. Please arrive ten minutes early. If you need to change it, reply by Monday at noon. We can offer Wednesday at 9 a.m. or Thursday at 4 p.m. Bring the same form you received last week. Please tell us which slot you prefer. Thank you, Reception.",
        "expressions": [
          {
            "term": "arrive early",
            "meaning": "اصل مبكرًا",
            "example": "Please arrive early for the appointment."
          },
          {
            "term": "which slot",
            "meaning": "أي موعد متاح",
            "example": "Let me know which slot you prefer."
          }
        ],
        "questions": [
          {
            "question": "What must Dina do by Monday at noon if she wants to change the appointment?",
            "options": [
              "Reply with the slot she wants.",
              "Arrive at reception.",
              "Bring a different form."
            ],
            "answer": 0,
            "why": "Monday noon is the deadline for replying, not the appointment time."
          }
        ],
        "task": "Write an email choosing Thursday and confirming what you will bring.",
        "model": "Hello, I'd like to move my appointment to Thursday at 4 p.m., please. I'll bring the form from last week and arrive ten minutes early. Thank you, Dina.",
        "rubric": [
          "اكتب الموعد الجديد وما ستفعله قبل الحضور."
        ],
        "noteAr": "قبل ما تنهي المكالمة، أكّد اليوم والساعة مع بعض. تغيير الموعد معناه إن الموعد القديم لم يعد قائمًا."
      },
      {
        "id": "building-notice",
        "title": "Making sense of a notice",
        "titleAr": "فهم إعلان في المبنى",
        "goal": "Pass on key information from a public notice.",
        "goalAr": "أنقل أهم المعلومات من إعلان.",
        "text": "The lift will be closed for a safety check on Friday from 8 a.m. until noon. Please use the stairs. If you cannot use the stairs, call the building office before 4 p.m. on Thursday so staff can arrange help. Deliveries should use the side entrance. The front entrance will remain open to residents.",
        "expressions": [
          {
            "term": "safety check",
            "meaning": "فحص السلامة",
            "example": "The lift is closed for a safety check."
          },
          {
            "term": "arrange help",
            "meaning": "يرتب لتوفير المساعدة",
            "example": "Call the office to arrange help."
          }
        ],
        "questions": [
          {
            "question": "What should a resident who cannot use stairs do?",
            "options": [
              "Wait until noon on Friday to speak to staff.",
              "Call before 4 p.m. on Thursday.",
              "Use the side entrance for deliveries."
            ],
            "answer": 1,
            "why": "The notice gives a separate instruction and a clear deadline for residents who need help."
          }
        ],
        "task": "Write a two-sentence message to a neighbour who cannot use the stairs.",
        "model": "The lift is out of use from 8 a.m. to noon on Friday. Please call the office by 4 p.m. on Thursday so they can arrange help.",
        "rubric": [
          "انقل وقت الإغلاق والموعد النهائي دون خلط."
        ],
        "noteAr": "وأنت بتقرأ إعلان المبنى، ركّز على الفترة اللي فيها التغيير، ومين اللي لازم يتصرف، وإيه المطلوب منه."
      },
      {
        "id": "shift-swap",
        "title": "Swapping a shift",
        "titleAr": "تبديل نوبة العمل",
        "goal": "Make a polite request and confirm an agreement.",
        "goalAr": "أطلب تبديل نوبة وأؤكد الاتفاق.",
        "text": "Maya: Could you cover my Saturday morning shift? I can take your Sunday shift instead.\nOmar: Sunday is fine, but I can't start before ten on Saturday.\nMaya: The shift starts at nine. Can I ask Leila to cover that first hour?\nOmar: Yes, if the supervisor agrees. Please confirm in the group chat before Friday.\nMaya: I'll do that once I've spoken to both of them.",
        "expressions": [
          {
            "term": "cover my shift",
            "meaning": "يعمل بدلًا مني في نوبتي",
            "example": "Could you cover my shift on Sunday?"
          },
          {
            "term": "if the supervisor agrees",
            "meaning": "إذا وافق المشرف",
            "example": "We can swap if the supervisor agrees."
          }
        ],
        "questions": [
          {
            "question": "Is the swap confirmed?",
            "options": [
              "Yes, Omar will cover the whole shift.",
              "Yes, Leila has already agreed.",
              "No, it still needs agreement and first-hour cover."
            ],
            "answer": 2,
            "why": "Omar names the supervisor's agreement as a condition and Maya has not contacted Leila yet."
          }
        ],
        "task": "Write a short update saying what is agreed and what is still needed.",
        "model": "Omar can cover Saturday from ten. I can take his Sunday shift. Leila still needs to agree to cover nine to ten, and the supervisor must confirm the swap.",
        "rubric": [
          "افصل بين المؤكد وما لا يزال مشروطًا."
        ],
        "noteAr": "خلي طلب تبديل الوردية واضح: إيه اللي عندك، وإيه اللي بتطلبه، وهل التبديل لسه محتاج تأكيد؟"
      }
    ],
    "project": {
      "task": "Your 8 p.m. coach is cancelled. Replacement A leaves at 9 p.m.; replacement B leaves at 8:30 p.m. but costs £5 more. You must reach the station before 10. Call the desk, ask a question, and send your travel partner a short update.",
      "model": "Hello, has the 8 p.m. coach been cancelled? Does the 8:30 coach arrive before ten? If it does, I'll take it even if it costs £5 more. / Text: The original coach is cancelled. I'm checking whether the 8:30 gets in before ten. I'll confirm as soon as I know.",
      "rubric": [
        "تذكر وقت الوصول المطلوب.",
        "تستوضح عن وقت الوصول بدل افتراضه.",
        "تلخص القرار وما يحتاج تأكيدًا."
      ]
    }
  },
  {
    "id": "negotiate-solutions",
    "level": "B2",
    "title": "Negotiate and Solve Problems",
    "titleAr": "التفاوض وحل المشكلات",
    "goal": "Compare trade-offs and document workable agreements.",
    "goalAr": "أقارن التنازلات وأوثق الاتفاقات.",
    "lessons": [
      {
        "id": "guest-complaint",
        "title": "A room complaint with two options",
        "titleAr": "شكوى غرفة وحلّان",
        "goal": "Acknowledge a complaint and compare conditional offers.",
        "goalAr": "أتفهم الشكوى وأعرض حلين بشروط واضحة.",
        "text": "Guest: I reported noise twice, but the music continued after midnight. I have a meeting at eight.\nManager: I'm sorry we didn't resolve it sooner. We can move you to a quieter room now, but it has no desk. Alternatively, you can keep this room and use a private meeting space tomorrow at no extra charge. If the noise starts again, ring me directly.\nGuest: Before I decide, can you guarantee that the meeting space is free from seven?",
        "expressions": [
          {
            "term": "at no extra charge",
            "meaning": "من دون تكلفة إضافية",
            "example": "The meeting space is available at no extra charge."
          },
          {
            "term": "before I decide",
            "meaning": "قبل اتخاذ القرار",
            "example": "Before I decide, I need to compare the options."
          }
        ],
        "questions": [
          {
            "question": "What has not yet been guaranteed?",
            "options": [
              "Access to the meeting space from seven.",
              "That the alternative room has no desk.",
              "That the guest already reported the noise."
            ],
            "answer": 0,
            "why": "The second offer includes the space, but the manager hasn't confirmed the requested start time."
          }
        ],
        "task": "Speak: Acknowledge the issue, compare both offers, and confirm the guest's priority before making a promise.",
        "model": "I understand that you need both rest and somewhere to prepare. A quiet room is available now, but it has no desk. The other option includes a meeting room; let me confirm whether it opens at seven before you decide.",
        "rubric": [
          "اعترف بالمشكلة، واعرض الفرق بين الخيارين ولا تعد بما لم تتأكد منه."
        ],
        "noteAr": "اعترف بالمشكلة قبل ما تعرض البدائل. افرّق بين اللي تقدر تلتزم بيه واللي لسه مستني تأكيد."
      },
      {
        "id": "supplier-delay",
        "title": "A supplier misses a deadline",
        "titleAr": "تأخر المورّد عن الموعد",
        "goal": "Negotiate a partial delivery and a fallback date.",
        "goalAr": "أتفاوض على تسليم جزئي وموعد بديل.",
        "text": "We ordered forty chairs for Monday's workshop. The supplier can deliver twenty on Monday morning and the rest on Wednesday. The event team only needs twenty chairs for registration, but all forty must be available by Monday afternoon. The venue can lend fifteen. Rather than pay for a whole replacement order, the coordinator proposes borrowing fifteen and renting five, provided the first delivery is confirmed in writing by Friday.",
        "expressions": [
          {
            "term": "partial delivery",
            "meaning": "تسليم جزئي",
            "example": "Can you arrange a partial delivery by noon?"
          },
          {
            "term": "provided that",
            "meaning": "بشرط أن",
            "example": "We can proceed, provided that you confirm the date."
          }
        ],
        "questions": [
          {
            "question": "Which plan meets Monday's requirements?",
            "options": [
              "Accept twenty and borrow fifteen only.",
              "Accept twenty, borrow fifteen, and rent five.",
              "Wait for all forty on Wednesday."
            ],
            "answer": 1,
            "why": "The workshop needs forty by Monday afternoon; 20 + 15 + 5 meets that number."
          }
        ],
        "task": "Write a confirmation email with quantities, a deadline, and the next step if confirmation doesn't arrive.",
        "model": "Please confirm by Friday that twenty chairs will arrive by Monday morning. We will borrow fifteen and rent five for the afternoon. If we receive no confirmation by Friday, we will arrange a rental for all forty.",
        "rubric": [
          "حدد الأعداد والموعد والخطة الاحتياطية."
        ],
        "noteAr": "في تأخير التسليم، اتفق على خطة محددة: إيه اللي هيوصل إمتى، وإمتى يرجع الطرف التاني يؤكد."
      },
      {
        "id": "feedback-meeting",
        "title": "Giving feedback without blame",
        "titleAr": "ملاحظات دون لوم",
        "goal": "Separate evidence from judgment and agree an improvement.",
        "goalAr": "أفصل بين الدليل والحكم وأقترح تحسينًا.",
        "text": "Rita wanted to say, 'You're always careless with the handover.' Instead she brought two examples: on Tuesday and Thursday, the evening team couldn't locate the customer notes. Ben explained that he had saved them in the new shared folder, which the evening team hadn't been told about. They agreed to put the folder link in every handover for a week and review whether anyone still had trouble finding notes.",
        "expressions": [
          {
            "term": "rather than assume",
            "meaning": "بدل أن تفترض",
            "example": "Ask where the notes are rather than assume they're missing."
          },
          {
            "term": "review whether",
            "meaning": "يراجع ما إذا كان",
            "example": "We'll review whether the new template helps."
          }
        ],
        "questions": [
          {
            "question": "What was the underlying issue?",
            "options": [
              "Ben hadn't written notes for either shift.",
              "The new folder was permanently broken.",
              "The evening team didn't know where the notes were saved."
            ],
            "answer": 2,
            "why": "Ben says the notes existed; the new location hadn't been communicated."
          }
        ],
        "task": "Speak: Turn “You never send clear updates” into an observation, a question and an agreed next step.",
        "model": "The last two updates didn't include a time for delivery. Was the time still uncertain? Could we add a confirmed or provisional time to each update this week and then review it?",
        "rubric": [
          "استخدم ملاحظة محددة وسؤالًا محايدًا وخطوة قابلة للمراجعة."
        ],
        "noteAr": "في التغذية الراجعة، اذكر سلوكًا محددًا حصل وتأثيره. تجنّب الأحكام العامة على الشخص."
      },
      {
        "id": "budget-choice",
        "title": "Choosing between two budgets",
        "titleAr": "المفاضلة بين ميزانيتين",
        "goal": "Recommend an option while acknowledging a trade-off.",
        "goalAr": "أوصي بخيار مع الاعتراف بتكلفته أو نقصه.",
        "text": "The club has £400. One plan buys ten new microphones for £390, including a two-year warranty. The other repairs twelve existing microphones for £300. A repair would leave £100 for training, but the repaired units would have only a three-month warranty. Most members say beginners hardly use the equipment because they lack confidence, not because there aren't enough microphones. The committee expects to vote next week.",
        "expressions": [
          {
            "term": "leave room for",
            "meaning": "يترك مجالًا لـ",
            "example": "The repair leaves room for training."
          },
          {
            "term": "in the short term",
            "meaning": "على المدى القصير",
            "example": "The repairs are cheaper in the short term."
          }
        ],
        "questions": [
          {
            "question": "Which evidence supports funding training?",
            "options": [
              "Members report that confidence limits use.",
              "The warranty on new equipment is longer.",
              "The committee votes next week."
            ],
            "answer": 0,
            "why": "The issue reported by members concerns ability and confidence rather than the number of microphones."
          }
        ],
        "task": "Write a recommendation that names an advantage and a risk.",
        "model": "I recommend repairs plus training. We would keep twelve microphones in use and address the reported confidence gap. However, the repair warranty is shorter, so we should ask for the likely cost of a second fault.",
        "rubric": [
          "قدّم حجة ودليلًا واعترافًا بمخاطرة."
        ],
        "noteAr": "المقارنة مش بس مين الأرخص. وضّح الأولوية، وإيه اللي هنكسبه أو نتنازل عنه مع كل خيار."
      },
      {
        "id": "clarify-policy",
        "title": "Clarifying a confusing policy",
        "titleAr": "توضيح سياسة ملتبسة",
        "goal": "Restate a policy and ask about unresolved exceptions.",
        "goalAr": "أعيد صياغة سياسة وأستوضح الاستثناءات.",
        "text": "The new notice says members can cancel a class free of charge up to 24 hours before it starts. Failing to attend costs £10. It also says staff may waive the fee in exceptional circumstances but doesn't say who decides or which documents are needed. A member asks whether a cancelled train counts. The assistant avoids promising a waiver and offers to check with the duty manager.",
        "expressions": [
          {
            "term": "waive the fee",
            "meaning": "يعفي من الرسوم",
            "example": "Can the manager waive the fee?"
          },
          {
            "term": "up to 24 hours before",
            "meaning": "حتى ٢٤ ساعة قبل الموعد",
            "example": "You can cancel up to 24 hours before the class."
          }
        ],
        "questions": [
          {
            "question": "What is clear in the policy?",
            "options": [
              "A cancelled train always qualifies for a waiver.",
              "The standard charge for not attending is £10.",
              "Members must show a rail receipt."
            ],
            "answer": 1,
            "why": "The fee is explicit; how exceptions are decided is still unclear."
          }
        ],
        "task": "Write a short reply to the member that sets expectations and asks one question.",
        "model": "The standard no-show fee is £10, but we can review exceptional circumstances. Could you send us the time and route of your cancelled train? I'll check with the duty manager before confirming any waiver.",
        "rubric": [
          "وضّح القاعدة وما لم يُحسم دون وعد."
        ],
        "noteAr": "لما سياسة تبقى غامضة، اذكر الحالة المحددة اللي عايز تعرف حكمها بدل ما تطلب إعادة شرح السياسة كلها."
      },
      {
        "id": "handover-summary",
        "title": "Writing a useful handover",
        "titleAr": "كتابة تسليم عمل واضح",
        "goal": "Synthesize a short exchange into an accurate written agreement.",
        "goalAr": "ألخص الاتفاق وأحدد المسؤوليات كتابيًا.",
        "text": "Designer: The new menu artwork is ready, but two prices still need approval.\nManager: Update the digital menu today using the approved items only. I'll confirm the other two prices by Tuesday morning.\nPrinter: If I get the final PDF by 2 p.m. Tuesday, I can deliver on Friday. After two, delivery moves to Monday.\nDesigner: I'll send the final PDF once the prices are confirmed. If there is a delay, I'll notify both of you before noon.",
        "expressions": [
          {
            "term": "pending approval",
            "meaning": "بانتظار الموافقة",
            "example": "Two prices are still pending approval."
          },
          {
            "term": "once confirmed",
            "meaning": "بمجرد التأكيد",
            "example": "I'll send the file once the prices are confirmed."
          }
        ],
        "questions": [
          {
            "question": "What depends on getting the final PDF by 2 p.m. Tuesday?",
            "options": [
              "Publication of the approved digital items today.",
              "The manager's ability to check both prices.",
              "Friday delivery of the printed menus."
            ],
            "answer": 2,
            "why": "The printer explicitly ties Friday delivery to receiving the file by 2 p.m."
          }
        ],
        "task": "Write a three-point handover naming the action owner and the consequence of missing the deadline.",
        "model": "Designer: publish approved items today. Manager: confirm the two outstanding prices by Tuesday morning. Designer: send the final PDF by Tuesday at 2 p.m.; later delivery moves from Friday to Monday.",
        "rubric": [
          "اذكر المسؤول عن كل إجراء والموعد وأثر التأخير."
        ],
        "noteAr": "تسليم الشغل المفيد يفرق بين اللي خلص، واللي مستني متابعة، ومين المسؤول عن الخطوة الجاية."
      }
    ],
    "project": {
      "task": "A guest requests a refund after the Wi-Fi failed during an interview. You can refund one night today OR refund half a night and offer a guaranteed quiet workspace tomorrow. Record a 90-second response and write a confirmation of the option the guest accepts.",
      "model": "I'm sorry the connection affected your interview. I can refund one night now. If you need a reliable place tomorrow, I can refund half a night and book a quiet workspace. Which outcome matters more to you? / Written follow-up: As agreed, I will refund half a night and reserve the workspace from 8 to 11 tomorrow.",
      "rubric": [
        "تقر بالأثر وتعرض بديلين واضحين.",
        "توضح شروط كل بديل وتطرح سؤالًا يساعد على القرار.",
        "تؤكد الاتفاق دون إضافة وعود غير متفق عليها."
      ]
    }
  },
  {
    "id": "evidence-argument",
    "level": "C1",
    "title": "Evidence, Argument and Professional Writing",
    "titleAr": "الأدلة والحجة والكتابة المهنية",
    "goal": "Synthesize competing sources and defend a calibrated recommendation.",
    "goalAr": "أدمج مصادر متعارضة وأكتب توصية تراعي قوة الأدلة.",
    "lessons": [
      {
        "id": "late-cancellations",
        "title": "A policy recommendation",
        "titleAr": "توصية بتعديل سياسة الحجوزات",
        "goal": "Reconcile operational data with customer evidence.",
        "goalAr": "أوازن بين بيانات التشغيل وتجارب العملاء.",
        "text": "Source A: A small hotel's internal log recorded 36 late cancellations last month. Of those rooms, 24 remained empty. The operations team proposes a 50% fee for cancellations within 24 hours.\nSource B: Six guests interviewed after cancelling said a clear reminder would have helped; four mentioned rail disruption. The interviewer reached only guests who had booked directly.\nNeither source estimates how customers would respond to a fee. A trial may provide better evidence than a permanent change.",
        "expressions": [
          {
            "term": "internal log",
            "meaning": "سجل داخلي",
            "example": "The internal log documents empty rooms, not lost demand."
          },
          {
            "term": "would have helped",
            "meaning": "كان من شأنه أن يساعد",
            "example": "A clearer reminder would have helped some guests."
          }
        ],
        "questions": [
          {
            "question": "Which claim combines the sources without overstating them?",
            "options": [
              "Late cancellations coincided with empty rooms, and reminders merit a trial.",
              "All guests want reminders rather than fees.",
              "A fee would have filled 24 rooms."
            ],
            "answer": 0,
            "why": "The log documents empty rooms and the interviews suggest a possibility; neither establishes a causal policy effect."
          }
        ],
        "task": "Write an internal recommendation with a pilot, an uncertainty, and two measures.",
        "model": "Trial a clearer reminder on direct bookings for a month before imposing a fee. Track late cancellations and whether cancelled rooms are resold. The interview sample is small, so compare with bookings that did not receive the reminder and avoid generalising beyond direct bookings.",
        "rubric": [
          "أدمج المصدرين وقيّد التعميم وحدد مقياسين."
        ],
        "noteAr": "وجود ارتباط بين الإلغاء والغرف الفاضية ما يثبتش إن الحل المقترح هيمنع الخسارة. صِغ التوصية كتجربة قابلة للقياس."
      },
      {
        "id": "evidence-gap",
        "title": "Reading beyond a survey headline",
        "titleAr": "قراءة ما وراء عنوان الاستبيان",
        "goal": "Distinguish reported satisfaction from causal improvement.",
        "goalAr": "أميز بين الرضا المبلغ عنه والتحسن الناتج عن التدخل.",
        "text": "The training report states that 80% of participants felt more confident when speaking to customers. It does not mention that only 25 of the 90 trainees answered the survey. Two managers observed fewer escalations in the month after training, but that month also had fewer new starters and quieter shifts. The results are compatible with a positive effect; they do not show what would have happened without the course.",
        "expressions": [
          {
            "term": "response rate",
            "meaning": "معدل الاستجابة",
            "example": "The response rate limits what we can conclude."
          },
          {
            "term": "compatible with",
            "meaning": "متسق مع",
            "example": "The results are compatible with several explanations."
          }
        ],
        "questions": [
          {
            "question": "Which limitation affects both interpretation and a recommendation to scale up?",
            "options": [
              "Confidence can never be measured.",
              "The survey reached a minority and observations lack a comparable baseline.",
              "The managers observed no change."
            ],
            "answer": 1,
            "why": "Both evidence limitations leave uncertainty; the managers did observe fewer escalations."
          }
        ],
        "task": "Write a two-sentence briefing to the training lead that acknowledges the finding without asserting cause.",
        "model": "Respondents often felt more confident, and managers recorded fewer escalations, but neither result isolates the effect of training. Before scaling, collect baseline data and compare similar shifts with different training dates.",
        "rubric": [
          "اذكر النتيجة والحدود واختبارًا عمليًا بديلًا."
        ],
        "noteAr": "اسأل مين ردّ على الاستبيان ومين ما ردّش. النتيجة تخص المجموعة اللي اتقاست، مش بالضرورة كل الناس."
      },
      {
        "id": "counterargument",
        "title": "Testing a counterargument fairly",
        "titleAr": "اختبار الحجة المضادة بإنصاف",
        "goal": "Concede a valid objection before refining a proposal.",
        "goalAr": "أقر باعتراض وجيه ثم أضبط نطاق الاقتراح.",
        "text": "A library proposes removing paper booking forms to reduce duplication. Some staff object that patrons with limited digital access may stop booking altogether. That objection doesn't show that paper is always necessary. It does show that a universal removal would be premature. A revised proposal keeps a staffed booking option while piloting digital-only forms for patrons who already book online, and compares missed-booking rates across channels.",
        "expressions": [
          {
            "term": "premature",
            "meaning": "سابق لأوانه",
            "example": "Removing the staffed option now would be premature."
          },
          {
            "term": "doesn't show that",
            "meaning": "لا يثبت أن",
            "example": "The objection doesn't show that the plan must be abandoned."
          }
        ],
        "questions": [
          {
            "question": "What does the revised proposal concede?",
            "options": [
              "Digital booking is too costly to use.",
              "Paper must remain mandatory for everyone.",
              "Some patrons need an accessible alternative."
            ],
            "answer": 2,
            "why": "The revision keeps a staffed option for access while allowing a narrower digital pilot."
          }
        ],
        "task": "Speak: Defend a pilot for a new app while conceding a legitimate accessibility objection.",
        "model": "Digital booking could reduce duplicate work, but moving everyone online would make access harder for some users. I suggest a pilot with willing users, retaining phone booking and tracking missed appointments across both routes.",
        "rubric": [
          "اعترف باعتراض محدد واقترح تعديلًا ومقياسًا."
        ],
        "noteAr": "اعرض الاعتراض في أقوى صورة منصفة ليه قبل ما ترد. لو فيه نقطة صحيحة فيه، قولها صراحة."
      },
      {
        "id": "two-audiences",
        "title": "One incident, two audiences",
        "titleAr": "حادث واحد وجمهوران",
        "goal": "Adapt register while preserving accountability and facts.",
        "goalAr": "أغير الأسلوب مع الحفاظ على المسؤولية والحقائق.",
        "text": "A scheduling error moved twelve bookings to the wrong time. By noon, staff had contacted ten customers; two remained unreachable. For customers, the team needs to apologise in plain language and explain exactly what action to take. For the operations lead, the facts are the same, but a useful briefing distinguishes the confirmed error, its known impact, the outstanding work and the proposed check before tomorrow's bookings are released.",
        "expressions": [
          {
            "term": "outstanding work",
            "meaning": "العمل المتبقي",
            "example": "Calling two customers is still outstanding."
          },
          {
            "term": "known impact",
            "meaning": "الأثر المعروف",
            "example": "The memo separates the known impact from possible risks."
          }
        ],
        "questions": [
          {
            "question": "What must not change between the two versions?",
            "options": [
              "The number affected and the number not reached.",
              "How formal the vocabulary is.",
              "The amount of operational detail."
            ],
            "answer": 0,
            "why": "Audience changes the style and emphasis, not the underlying facts."
          }
        ],
        "task": "Write a customer text and a short internal update using the same facts.",
        "model": "Customer: We're sorry for moving your booking to the wrong time. Please reply so we can agree a time that suits you. Internal: Twelve bookings were moved in error; ten customers were contacted by noon. Two remain outstanding. Verify tomorrow's schedule before release.",
        "rubric": [
          "ثبّت الحقائق وغيّر النبرة والتفصيل بما يناسب القارئ."
        ],
        "noteAr": "الوقائع تفضل ثابتة مهما اتغيّر الجمهور. اللي بيتغيّر هو مقدار التفاصيل والنبرة والطلب الأخير."
      },
      {
        "id": "synthesis-memo",
        "title": "Writing a synthesis memo",
        "titleAr": "كتابة مذكرة تركيب الأدلة",
        "goal": "Integrate disagreement rather than listing sources separately.",
        "goalAr": "أربط المصادر المتعارضة بدل سردها منفصلة.",
        "text": "The facilities team says a trial of later opening increased evening visits from 42 to 63 on average. Staff representatives say the last hour regularly required only one desk worker but increased the number of solo commutes after dark. Both findings may be true at once. The policy question is whether later opening can be retained without shifting avoidable risks onto staff, rather than whether the experiment should be labelled a success or failure.",
        "expressions": [
          {
            "term": "both may be true",
            "meaning": "قد تكون النتيجتان صحيحتين",
            "example": "Both accounts may be true at once."
          },
          {
            "term": "shift risks onto",
            "meaning": "ينقل المخاطر إلى",
            "example": "The policy could shift risks onto evening staff."
          }
        ],
        "questions": [
          {
            "question": "Which sentence synthesizes the evidence?",
            "options": [
              "Staff report that visits decreased.",
              "Later opening attracted visitors but creates a staffing and safety issue to resolve.",
              "Higher visits prove that the current rota is sustainable."
            ],
            "answer": 1,
            "why": "The first clause draws on visits, the second on staff concerns, without erasing either."
          }
        ],
        "task": "Write a short memo with a recommendation that responds to both sources.",
        "model": "Keep the later opening on trial, provided we pair the closing staff and review evening demand. Attendance rose, but extra solo commutes are an unresolved risk. Track visits and staffing issues for four more weeks before making the arrangement permanent.",
        "rubric": [
          "اربط المصدرين واقترح إجراءً يتعامل مع التوتر بينهما."
        ],
        "noteAr": "الدمج مش سرد المصدر الأول وبعده التاني؛ ابحث عن نقطة الاتفاق والخلاف، واذكر أثرها على القرار."
      },
      {
        "id": "edit-for-precision",
        "title": "Editing overclaims",
        "titleAr": "تحرير المبالغات",
        "goal": "Use hedging to show exactly what evidence supports.",
        "goalAr": "أستخدم لغة دقيقة توضح مدى قوة الدليل.",
        "text": "Draft: 'The new induction eliminates errors.' The evidence: In a four-week trial with twenty new staff, filing errors fell from twelve to seven. Some participants also received additional supervision, and errors were counted by the trainers. A more defensible claim identifies the trial, the observed direction of change, and the sources of uncertainty. Hedging does not mean hiding the figures; it means putting the figures in context.",
        "expressions": [
          {
            "term": "coincided with",
            "meaning": "تزامن مع",
            "example": "The new process coincided with fewer errors."
          },
          {
            "term": "cannot isolate",
            "meaning": "لا يستطيع عزل",
            "example": "The comparison cannot isolate the role of supervision."
          }
        ],
        "questions": [
          {
            "question": "Which revision is proportionate?",
            "options": [
              "The new induction eliminates five errors every month.",
              "It is impossible to say whether the number of errors changed.",
              "Filing errors fell during the trial, but the role of extra supervision is unclear."
            ],
            "answer": 2,
            "why": "The decrease is observed, but the causes and expected future results are uncertain."
          }
        ],
        "task": "Write a precise revision and propose one stronger follow-up test.",
        "model": "In the trial, recorded filing errors fell from twelve to seven, but additional supervision may have contributed. Compare similar cohorts under equivalent supervision and have an independent reviewer record errors.",
        "rubric": [
          "حافظ على الأرقام وافصل الملاحظة عن تفسيرها."
        ],
        "noteAr": "بدّل عبارات اليقين بما يناسب قوة الأدلة: «بيشير إلى» مش معناها «بيثبت إن»."
      }
    ],
    "project": {
      "task": "Write a 160–220 word recommendation and give a one-minute briefing: an evening class pilot increased enrolment from 24 to 36; of 15 surveyed learners, 9 cite work flexibility; instructors report preparation time has risen and the survey omitted people who withdrew. Make a decision, qualify it, address workload and specify measures.",
      "model": "Recommendation: Extend the evening class as a limited pilot, with scheduled preparation time and a review after the next cycle. The increase from 24 to 36 enrolments indicates stronger uptake, but it does not demonstrate better retention. Nine of fifteen respondents valued the flexibility; because people who withdrew were not surveyed, this is evidence about some continuing students rather than all learners. Instructors' reports of extra preparation should be treated as a separate cost, not as a reason to discount demand. Fund the preparation by consolidating duplicate materials and setting a protected planning block. Compare enrolment, attendance and completion with the daytime class, and ask both continuing and withdrawing learners about scheduling. Track preparation hours weekly. State at the outset that a second cohort is needed to judge whether these changes are sustainable. Review the findings with learner and instructor representatives before publishing the final decision. If retention improves without sustained overload, retain the evening option; if not, revise the schedule or resources. Briefing: Keep the pilot, protect staff time, and measure retention before expanding.",
      "rubric": [
        "يدمج الأدلة الرقمية والنوعية.",
        "يذكر تحيز العينة ويفصل التسجيل عن الاستمرار.",
        "يقترح إجراءً قابلًا للقياس ويحافظ على نبرة مهنية."
      ]
    }
  },
  {
    "id": "nuance-mediation",
    "level": "C2",
    "title": "Nuance, Mediation and Advanced Discourse",
    "titleAr": "الدقة اللغوية والوساطة والخطاب المتقدم",
    "goal": "Interpret implicit meaning and reconcile positions without distorting them.",
    "goalAr": "أفسّر المعنى الضمني وأصوغ نقاط اتفاق دون تشويه المواقف.",
    "lessons": [
      {
        "id": "mediating-dispute",
        "title": "Mediating a dispute",
        "titleAr": "الوساطة في خلاف",
        "goal": "Infer competing priorities and reframe them neutrally.",
        "goalAr": "أستدل على الأولويات وأعيد صياغتها بحياد.",
        "text": "Guest: I wasn't expecting the first offer to be quite so final.\nManager: We've already made an exception twice this month.\nMediator's note: The guest's remark implies that they felt shut out of the decision, but it does not specify a financial demand. The manager alludes to precedent, not necessarily a lack of discretion. A fair proposal should address reviewability and consistency without attributing motives either side hasn't expressed.",
        "expressions": [
          {
            "term": "alludes to",
            "meaning": "يلمح إلى",
            "example": "The reference to last month alludes to precedent."
          },
          {
            "term": "reviewability",
            "meaning": "إمكانية إعادة النظر",
            "example": "The guest is asking for reviewability, not a particular refund."
          }
        ],
        "questions": [
          {
            "question": "Which account preserves what is implied without claiming certainty?",
            "options": [
              "The guest seems to want reconsideration; the manager appears concerned about consistency.",
              "The guest demanded a full refund and the manager has no discretion.",
              "Both sides agree a third exception is required."
            ],
            "answer": 0,
            "why": "The dialogue suggests concerns, but neither a fixed demand nor lack of discretion is stated."
          }
        ],
        "task": "Write a message to the guest and a separate note to the manager with one fair step.",
        "model": "Guest: I understand you expected a chance to explain. We'll review the facts and tell you how the decision was reached. Manager: Apply the same exception criteria as in comparable cases, document the distinguishing facts, and send the outcome with reasons.",
        "rubric": [
          "ميّز بين الإيحاء والحقيقة؛ غيّر النبرة دون تغيير الإجراء."
        ],
        "noteAr": "انقل اهتمام كل طرف من غير ما تحوّله لاتهام أو مطلب أكيد. ركّز على نقطة ممكن يتفقوا عليها."
      },
      {
        "id": "implicature",
        "title": "What a cautious email implies",
        "titleAr": "ما توحي به رسالة حذرة",
        "goal": "Infer a likely reservation and verify it without confrontation.",
        "goalAr": "أستنتج تحفّظًا محتملًا وأتحقق منه دون مواجهة.",
        "text": "A colleague replies to a proposed launch date: 'It would certainly be ambitious. I imagine the support team would welcome a little warning.' The words could be genuine encouragement, but in context the reference to warning hints that readiness has not been established. Answering 'Great, we're agreed' would close the discussion prematurely. A better reply makes the hidden concern discussable without accusing the writer of deliberately obscuring it.",
        "expressions": [
          {
            "term": "make discussable",
            "meaning": "يطرح للنقاش بوضوح",
            "example": "A neutral question makes the concern discussable."
          },
          {
            "term": "close the discussion prematurely",
            "meaning": "ينهي النقاش قبل أوانه",
            "example": "Don't close the discussion prematurely."
          }
        ],
        "questions": [
          {
            "question": "What is the most productive interpretation to verify?",
            "options": [
              "The colleague has approved the date unconditionally.",
              "The colleague may doubt the support team's readiness.",
              "The colleague objects to any launch this year."
            ],
            "answer": 1,
            "why": "The hint concerns warning and readiness; it does not specify a rejection or unconditional approval."
          }
        ],
        "task": "Reply in a way that gives the colleague space to confirm or correct your inference.",
        "model": "I read your note as a concern about the time support needs to prepare. Have I understood you correctly? If so, what would count as enough notice before we commit to a date?",
        "rubric": [
          "اترك مجالًا لتصحيح فهمك واطلب معيارًا واضحًا."
        ],
        "noteAr": "اللي الرسالة بتلمّح له احتمال، مش وعد. استنتج من الصياغة، ووضّح إيه اللي محتاج تأكيد."
      },
      {
        "id": "framing-analysis",
        "title": "Detecting loaded framing",
        "titleAr": "اكتشاف الصياغة المنحازة",
        "goal": "Compare how two headlines direct the reader's interpretation.",
        "goalAr": "أقارن أثر اختيار الكلمات في توجيه القارئ.",
        "text": "Headline A: 'Council finally protects residents from late-night crowds.' Headline B: 'Council shuts down the city's nightlife.' Both refer to a pilot moving closing time for six venues from 2 a.m. to 1 a.m. 'Finally' presupposes overdue action; 'shuts down' magnifies a limited change. The first foregrounds residents, the second businesses and customers. Neither headline explains how impact will be measured.",
        "expressions": [
          {
            "term": "presupposes",
            "meaning": "يفترض ضمنًا",
            "example": "The wording presupposes that action was overdue."
          },
          {
            "term": "foregrounds",
            "meaning": "يضع في المقدمة",
            "example": "The headline foregrounds the concerns of residents."
          }
        ],
        "questions": [
          {
            "question": "What do the headlines share?",
            "options": [
              "Both use the same exact fact about venue hours.",
              "Neither suggests a point of view.",
              "Each frames a limited pilot as a broader judgment before evidence of impact."
            ],
            "answer": 2,
            "why": "Both direct readers toward a value judgment while omitting the scope and measurement of the pilot."
          }
        ],
        "task": "Write a neutral announcement line and a short note explaining both slants.",
        "model": "Six venues will close at 1 a.m. instead of 2 a.m. during a trial. The first headline treats the change as overdue protection; the second presents a one-hour restriction as a shutdown. Neither establishes how residents or local businesses will be affected.",
        "rubric": [
          "اذكر المعلومة دون تهويل وحدد أثر الكلمتين."
        ],
        "noteAr": "جرّب صياغة محايدة لنفس الوقائع. شوف إزاي وصف واحد ممكن يغيّر الانطباع بدون ما يغيّر الحدث."
      },
      {
        "id": "regulatory-register",
        "title": "Adapting register under pressure",
        "titleAr": "تكييف النبرة تحت الضغط",
        "goal": "Reframe the same uncertainty for specialists and affected readers.",
        "goalAr": "أعيد صياغة الشك بما يناسب المختصين والمتأثرين.",
        "text": "The app displayed some appointment times an hour late. Logs show the display error; they do not establish which users saw it before a patch was released. The internal incident response can distinguish scheduled, displayed and clicked times. A public statement should avoid both technical jargon and the false reassurance that no appointments were affected. It should tell people how to check the correct time now.",
        "expressions": [
          {
            "term": "does not establish",
            "meaning": "لا يثبت",
            "example": "The log does not establish who saw the error."
          },
          {
            "term": "false reassurance",
            "meaning": "طمأنة غير مدعومة",
            "example": "Avoid false reassurance until users have been contacted."
          }
        ],
        "questions": [
          {
            "question": "What can the public statement safely say?",
            "options": [
              "Some displayed times were incorrect; users can check the original confirmation.",
              "No user missed a visit.",
              "Everyone saw the wrong time."
            ],
            "answer": 0,
            "why": "The evidence confirms the display error, not who saw it or its consequences."
          }
        ],
        "task": "Write a public alert and an internal evidence note, keeping uncertainty intact.",
        "model": "Public: Some appointment times appeared an hour late. Please check the time in your original confirmation, or contact us if it differs. Internal: Confirmed display offset; exposure and missed appointments are unverified. Reconcile clicked and scheduled times before estimating impact.",
        "rubric": [
          "انقل الإجراء للقارئ العادي وحافظ على الدقة للمختص."
        ],
        "noteAr": "اللغة الرسمية تحتاج صياغة دقيقة للالتزام، ولأي استثناء أو قرار لسه ما اتاخدش."
      },
      {
        "id": "qualified-consensus",
        "title": "Drafting a qualified consensus",
        "titleAr": "صياغة اتفاق مشروط",
        "goal": "Identify genuine agreement and preserve unresolved disagreements.",
        "goalAr": "أحدد مساحة الاتفاق وأحافظ على نقاط الخلاف.",
        "text": "One group proposes extending the cancellation window to 48 hours to reduce staffing shocks. Another worries that this disadvantages customers who cannot control their schedules. Both groups support clearer reminders and transparent exceptions. They disagree about timing, not about the need for notice. A joint statement should not quietly promote one side's preferred window as a settled decision; it can state what is agreed, who will gather evidence, and when the disputed point returns.",
        "expressions": [
          {
            "term": "settled decision",
            "meaning": "قرار محسوم",
            "example": "A proposed window is not a settled decision."
          },
          {
            "term": "return to the question",
            "meaning": "يعود إلى المسألة",
            "example": "We will return to the question after the pilot."
          }
        ],
        "questions": [
          {
            "question": "Which statement records a genuine consensus?",
            "options": [
              "We agree to extend the cancellation window to 48 hours.",
              "We agree to clarify reminders and exceptions; the cancellation window remains open.",
              "We agree to remove exceptions for late cancellation."
            ],
            "answer": 1,
            "why": "The only stated common ground is clearer reminders and transparent exceptions."
          }
        ],
        "task": "Draft a statement that can be signed by both sides and assigns a timed next step.",
        "model": "We agree to introduce clearer reminders and to publish the exception criteria. We have not agreed to extend the cancellation window. The operations team will compare staffing disruption and customer hardship for one month; we'll revisit the timing with that evidence.",
        "rubric": [
          "لا تخفِ الخلاف وحدد المسؤول والموعد."
        ],
        "noteAr": "الاتفاق المشروط مش موافقة كاملة. اكتب بالضبط على إيه اتفقوا، وإيه الشروط والتحفظات."
      },
      {
        "id": "reframing-objections",
        "title": "Responding to uncomfortable objections",
        "titleAr": "الرد على اعتراضات محرجة",
        "goal": "Acknowledge a challenge and resist its unsupported premise tactfully.",
        "goalAr": "أعترف بالاعتراض وأرفض افتراضه غير المدعوم بلباقة.",
        "text": "At a public briefing, a resident asks, 'Why did you ignore complaints until they threatened your reputation?' Records show three early complaints were investigated but not answered promptly; public attention came later. A defensive answer might deny all delay. An uncritical answer might accept a motive the evidence doesn't establish. A responsible answer acknowledges the missed responses, corrects the timeline, and names a remedy without speculating about intention.",
        "expressions": [
          {
            "term": "unsupported premise",
            "meaning": "افتراض لا يسنده الدليل",
            "example": "The question contains an unsupported premise."
          },
          {
            "term": "correct the timeline",
            "meaning": "يصحح التسلسل الزمني",
            "example": "We should correct the timeline without minimising the delay."
          }
        ],
        "questions": [
          {
            "question": "Which answer separates accountability from speculation?",
            "options": [
              "Nobody complained until the briefing.",
              "We acted only because our reputation was at risk.",
              "We investigated three early complaints but replied too slowly; we'll publish response deadlines."
            ],
            "answer": 2,
            "why": "The first response accepts the documented delay and does not invent a motive."
          }
        ],
        "task": "Give a short spoken response, then write the corresponding follow-up in a more formal register.",
        "model": "Spoken: You're right that our replies were too slow. We had already started looking into the complaints, but people didn't hear from us. We'll publish response deadlines. Written: Three complaints were investigated before public attention increased, but replies were delayed. We accept responsibility for the delay and will publish response deadlines and an escalation contact.",
        "rubric": [
          "اعترف بالتقصير المثبت ولا تؤكد نوايا لا دليل عليها."
        ],
        "noteAr": "افصل الأسلوب المزعج عن الاعتراض المفيد. اعترف بالنقطة القابلة للفحص وحدد خطوة تالية واضحة."
      }
    ],
    "project": {
      "task": "Mediate a library-opening dispute. Students request later opening due to crowded study spaces. Staff cite unstaffed travel after closing. A headline says “The library is abandoning students.” Deliver a 90-second neutral briefing, write a message for students and an operations note, and separate verified facts from claims.",
      "model": "Briefing: Students describe overcrowding and staff raise a credible concern about late travel; neither point settles the hours. The headline attributes a motive not established by either account. Agree to map demand, trial staffed late opening twice a week, and review crowding and transport before deciding. Student message: We recognise the evening pressure and are testing more late study slots. We'll publish the schedule and review date. Operations note: Maintain paired closing staff; log occupancy, incidents and transport availability. Do not expand beyond the pilot without a safety review.",
      "rubric": [
        "يميز الحقائق عن التلميحات والاتهامات.",
        "يقدم مساحة اتفاق ويصرح بما لم يحسم.",
        "يقدم رسالتين بنبرتين مختلفتين مع صحة الحقائق."
      ]
    }
  }
];
