(() => {
  'use strict';
  const key = 'rb_library_hotel_continue_v1';
  const routes = [
    '#tsub/h-check/dialogue', '#tsub/h-check/words',
    '#speak/s/hotel-guest', '#speak/s/hotel-staff', '#review'
  ];
  const expected = new Set(['#read','#videos','#listen','#speak','#topic/hotel','#write','#listen20','#pairs','#extra']); // the nine links of freeLearning in index.html
  const words = (ar,en,bn,hi) => ({ar,en,bn,hi})[document.documentElement.lang] || en;
  const steps = () => [
    words('اسمع حوار تسجيل الوصول','Hear the check-in dialogue','চেক-ইন সংলাপ শুনুন','चेक-इन संवाद सुनें'),
    words('راجع الكلمات والتعبيرات','Review key expressions','গুরুত্বপূর্ণ অভিব্যক্তি দেখুন','ज़रूरी अभिव्यक्तियाँ देखें'),
    words('اتدرّب كضيف','Practise as the guest','অতিথি হিসেবে অনুশীলন','अतिथि बनकर अभ्यास करें'),
    words('اتدرّب كموظف استقبال','Practise as the receptionist','অভ্যর্থনাকারী হিসেবে অনুশীলন','रिसेप्शनिस्ट बनकर अभ्यास करें'),
    words('افتح مراجعة اليوم','Open daily review','আজকের রিভিউ খুলুন','आज की समीक्षा खोलें')
  ];
  let memory;
  const read = () => { try { return localStorage.getItem(key) || memory; } catch { return memory; } };
  const store = route => { memory = route; try { localStorage.setItem(key,route); } catch {} };
  function node(tag, classes, content) {
    const el = document.createElement(tag);
    if (classes) el.className = classes;
    if (content) el.textContent = content;
    return el;
  }
  function link(route, label, tracked, classes = '') {
    const a = node('a',classes,label); a.setAttribute('href',route);
    if (tracked) a.dataset.learningHotel = route;
    return a;
  }
  function jump(target,label,classes) {
    const b = node('button',classes,label);
    b.type='button';
    b.addEventListener('click',() => {
      const dest=document.getElementById(target)||document.getElementById('rbpl-all');
      if (!dest) return;
      dest.focus({preventScroll:true}); dest.scrollIntoView({block:'start'});
    });
    return b;
  }
  function idHeading(el,id) { if (el) { el.id=id; el.tabIndex=-1; } }
  function groupHeading(text,id) { const h = node('h2','rbpl-shelf-title',text); idHeading(h,id); return h; }
  function journey() {
    const box = node('section','rbpl-bridge');
    const labels = steps();
    const heading = groupHeading(words('جرّب رحلة الفندق','Try the hotel journey','হোটেল যাত্রা শুরু করুন','होटल यात्रा आज़माएँ'),'rbpl-hotel');
    const resume=routes.indexOf(read());
    if(resume>=0) {
      const last = node('div','rbpl-resume');
      last.append(node('strong','',words('كمّل من آخر خطوة فتحتها','Continue the last step you opened','সর্বশেষ খোলা ধাপটি চালিয়ে যান','पिछला खोला गया कदम जारी रखें')),
        link(routes[resume],steps()[resume],true,'rbpl-next'));
      box.append(last);
    }
    box.append(heading,node('p','rbpl-note',words(
      'موقف واحد في ٤ خطوات: اسمع، افهم، ردّ، وبعدين راجع.',
      'One situation in four steps: listen, understand, respond, then review.',
      'একটি পরিস্থিতি, চার ধাপ: শুনুন, বুঝুন, উত্তর দিন, তারপর রিভিউ করুন।',
      'एक प्रसंग, चार कदम: सुनें, समझें, जवाब दें और समीक्षा करें।')));
    const ol=node('ol','rbpl-steps');
    for(const indexes of [[0],[1],[2,3],[4]]) {
      const li=node('li','');
      for(const i of indexes) li.append(link(routes[i],labels[i],true));
      ol.append(li);
    }
    box.append(ol,link('#topic/hotel',words('كل دروس الفندق والضيافة','All hotel and hospitality lessons','হোটেল ও আতিথেয়তার সব পাঠ','होटल और आतिथ्य के सभी पाठ'),false,'rbpl-text-link'));
    return box;
  }
  function appendJourneyNav(main, hash) {
    const idx = routes.indexOf(hash);
    if (idx < 0 || main.querySelector('.rbpl-crumb') || !main.querySelector('h1')) return;
    // Only make daily review part of the journey when the learner opened it from a journey link.
    if (idx === 4 && !sessionJourneyReview) return;
    const labels = steps(), nav = node('nav','rbpl-crumb');
    nav.setAttribute('aria-label',words('خطوات رحلة الفندق','Hotel journey steps','হোটেল যাত্রার ধাপ','होटल यात्रा के कदम'));
    nav.append(link('#library',words('المكتبة الحرة','Free Library','ফ্রি লাইব্রেরি','मुफ़्त लाइब्रेरी')));
    const position = idx === 4 ? 4 : Math.min(3,idx+1);
    nav.append(node('span','',words(`رحلة الفندق · خطوة ${position} من ٤`,`Hotel journey · step ${position} of 4`,`হোটেল যাত্রা · ধাপ ${position}/4`,`होटल यात्रा · कदम ${position}/4`)));
    const next = idx < 2 ? idx+1 : idx < 4 ? 4 : -1;
    if(next >= 0) nav.append(link(routes[next],labels[next],true,'rbpl-next'));
    main.querySelector('h1').after(nav);
  }
  function enhance(main) {
    const title = main.querySelector('h1');
    if (!title || main.querySelector('.rbpl')) return;
    const shelves = [...main.querySelectorAll(':scope > .shrow')];
    if(!shelves.length) return;
    const intros = [...main.querySelectorAll(':scope > .store-intro')];
    if(!intros.length) return; // The original synchronous decorator hasn't finished yet.
    main.classList.add("robinho-store");
    // Deduplicate only the known start shortcuts. Each child is reused in the All materials index.
    const starts = shelves.filter(row => {
      const links=[...row.querySelectorAll('.shscroll a[href]')].map(a=>a.getAttribute('href'));
      return links.length===expected.size && new Set(links).size===expected.size && links.every(h=>expected.has(h));
    });
    const shortcuts = starts.length ? starts[0] : null;
    starts.slice(1).forEach(row => row.remove());
    const launch = node('section','rbpl');
    launch.append(node('h2','',words('ابدأ من هنا','Start here','এখান থেকে শুরু করুন','यहाँ से शुरू करें')),
      node('p','rbpl-note',words('اختار هدفك، وهتلاقي المواد اللي تخدمه جنب بعض.','Choose a goal to find related materials together.','একটি লক্ষ্য বেছে নিলে সম্পর্কিত উপকরণ একসাথে পাবেন।','अपना लक्ष्य चुनें और उससे जुड़ी सामग्री एक साथ पाएँ।')));
    launch.append(link('rb-first-visit.html',words('ابدأ أول تمرين','Try your first exercise','প্রথম অনুশীলন','पहला अभ्यास'),false,'btn pri rbpl-start-cta'));
    const cardGrid=node('div','rbpl-goals');
    for(const [dst,emoji,label,info] of [
      ['rbpl-situations','🧳',words('مواقف حقيقية','Real situations','বাস্তব পরিস্থিতি','असली परिस्थितियाँ'),words('من سماع الحوار لحد ما ترد بنفسك','From hearing the dialogue to answering yourself','সংলাপ শোনা থেকে নিজের উত্তর','संवाद सुनने से अपना जवाब देने तक')],
      ['rbpl-listen','🎧',words('استماع وفيديو','Listening & video','শোনা ও ভিডিও','सुनना और वीडियो'),words('بودكاست، أخبار وفيديوهات','Podcasts, news and videos','পডকাস্ট, খবর ও ভিডিও','पॉडकास्ट, ख़बरें और वीडियो')],
      ['rbpl-read','📚',words('قراءة وقصص','Reading & stories','পড়া ও গল্প','पढ़ना और कहानियाँ'),words('قصص مصوّرة وقصص بأسئلة','Illustrated and question stories','ছবির গল্প ও প্রশ্নের গল্প','चित्रित कहानियाँ और सवाल वाली कहानियाँ')],
      ['rbpl-practise','✍️',words('تدريب ومراجعة','Practice & review','অনুশীলন ও রিভিউ','अभ्यास और समीक्षा'),words('كتابة، نطق ومراجعة كلمات','Writing, pronunciation and word review','লেখা, উচ্চারণ ও শব্দ রিভিউ','लेखन, उच्चारण और शब्द समीक्षा')]
    ]) {
      const b=jump(dst,'','rbpl-goal');
      const icon=node('span','rbpl-icon',emoji);icon.setAttribute('aria-hidden','true');
      b.append(icon,node('strong','',label),node('small','',info));cardGrid.append(b);
    }
    launch.append(cardGrid);
    // Keep the direct reading-group link; this featured card uses the original library sheet.
    if (typeof shItem === 'function') {
      const novel = {
        href: 'novels/',
        img: 'novels/treasure-800.webp',
        badge: 'B1–B2',
        title: words('روايات إنجليزية','English novels','ইংরেজি উপন্যাস','अंग्रेज़ी उपन्यास'),
        sub: words('٣٠ رواية للقراءة والاستماع','30 novels to read and listen to','পড়া ও শোনার জন্য ৩০টি উপন্যাস','पढ़ने और सुनने के लिए 30 उपन्यास'),
        desc: words('اختار من ١٥ رواية B1 و١٥ رواية B2. اقرأ مع الراوي، واضغط على الكلمات المعلّمة عشان تعرف معناها.',
          'Choose from 15 B1 and 15 B2 novels. Read along with the narrator and tap highlighted vocabulary for its meaning.',
          '১৫টি B1 ও ১৫টি B2 উপন্যাস থেকে বেছে নিন। বর্ণনার সঙ্গে পড়ুন ও চিহ্নিত শব্দের অর্থ দেখুন।',
          '15 B1 और 15 B2 उपन्यासों में से चुनें। ऑडियो के साथ पढ़ें और चिह्नित शब्दों का अर्थ देखें।')
      };
      const rail = node('div','shscroll rbpl-novel-feature');
      rail.innerHTML = shItem(novel);
      const card = rail.firstElementChild;
      card.setAttribute('aria-haspopup','dialog');
      card.style.setProperty('flex-basis','min(100%, 22rem)');
      launch.append(rail);
    }
    const booksCard=link('learn-through-books/','',false,'rbpl-course-feature rbpl-books-feature');
    const booksArt=node('div','rbpl-course-art'), booksCover=node('img','');
    booksCover.src='learn-through-books/book-art/20975-s.webp'; booksCover.alt='';
    booksCover.width=600; booksCover.height=600; booksCover.loading='lazy'; booksCover.decoding='async';
    const booksLevel=node('span','rbpl-course-level','B1–B2'); booksLevel.dir='ltr';
    booksArt.append(booksCover,booksLevel);
    const booksInfo=node('div','rbpl-course-details');
    booksInfo.append(node('strong','rbpl-course-title',words('تعلّم عن طريق الكتب','Learn Through Books','বই পড়ে ইংরেজি শিখুন','किताबों के ज़रिए सीखें')),
      node('p','rbpl-course-summary',words('١٠ كتب قصيرة مع أربعة رواة وقاموس للقراءة.','10 short books, four narrators and a reading glossary.','১০টি ছোট বই, চারজন বর্ণনাকারী ও শব্দার্থ।','10 छोटी किताबें, चार कथावाचक और शब्दार्थ।')));
    booksCard.append(booksArt,booksInfo);launch.append(booksCard);
    const courseSubtitle=words('التعلّم الممنهج','Structured learning','পরিকল্পিত শিক্ষা','व्यवस्थित सीखना');
    const courseName='Robinho Story Method · '+courseSubtitle;
    const storyCourse = () => link('story-listening/#stories',courseName+' · A2–B2',false,'rbpl-text-link');
    const courseCard=link('story-listening/#stories','',false,'rbpl-course-feature');
    const art=node('div','rbpl-course-art');
    const cover=node('img','');
    cover.src='story-listening/student-listening-800.webp'; cover.alt='';
    cover.width=1200; cover.height=675; cover.loading='lazy'; cover.decoding='async';
    const level=node('span','rbpl-course-level','A2–B2'); level.dir='ltr';
    art.append(cover,level);
    const details=node('div','rbpl-course-details');
    const courseTitle=node('strong','rbpl-course-title');
    const english=node('bdi','','Robinho Story Method');english.lang='en';english.dir='ltr';
    const separator=node('span','rbpl-course-dot','·');separator.setAttribute('aria-hidden','true');
    courseTitle.append(english,separator,node('span','',courseSubtitle));
    details.append(courseTitle,node('p','rbpl-course-summary',words('١٣ قصة بالصوت الأمريكي. ابدأ بخمس قصص A2 سهلة.','13 stories with American narration. Start with five easy A2 stories.','আমেরিকান উচ্চারণে ১৩টি গল্প। পাঁচটি সহজ A2 গল্প দিয়ে শুরু করুন।','अमेरिकी उच्चारण में 13 कहानियाँ। पाँच आसान A2 कहानियों से शुरू करें।')),
      node('p','rbpl-course-byline',words('كورس مستقل من Mr. Robinho','An independent course by Mr. Robinho','Mr. Robinho-এর স্বতন্ত্র কোর্স','Mr. Robinho का स्वतंत्र कोर्स')));
    courseCard.append(art,details);
    launch.append(courseCard);
    const shadowCard=link('rb-shadowing.html#practice','',false,'rbpl-course-feature');
    const shadowArt=node('div','rbpl-course-art'), shadowCover=node('img','');
    shadowCover.src='rb-shadowing-cover.webp'; shadowCover.alt=words('متعلّم بيقلّد الكلام قدّام المايك','Learner practising with headphones and microphone','হেডফোন ও মাইক্রোফোন নিয়ে অনুশীলনরত শিক্ষার্থী','हेडफ़ोन और माइक्रोफ़ोन के साथ अभ्यास करता विद्यार्थी');
    shadowCover.width=1200; shadowCover.height=675; shadowCover.loading='lazy'; shadowCover.decoding='async';
    shadowArt.append(shadowCover);
    const shadowDetails=node('div','rbpl-course-details');
    const shadowTitle=node('strong','rbpl-course-title','Shadowing'); shadowTitle.lang='en'; shadowTitle.dir='ltr';
    shadowDetails.append(shadowTitle,node('p','rbpl-course-summary',words('٣٠ مقطع بالنص. قلّد وسجّل صوتك: تمرين للسانك ونطقك.','30 clips with text. Copy and record yourself: practice for your speaking and pronunciation.','লেখাসহ ৩০টি ক্লিপ। অনুকরণ করে নিজের কণ্ঠ রেকর্ড করুন: বলা ও উচ্চারণের অনুশীলন।','टेक्स्ट के साथ 30 क्लिप। नकल करें और अपनी आवाज़ रिकॉर्ड करें: बोलने और उच्चारण का अभ्यास।')));
    shadowCard.append(shadowArt,shadowDetails);
    launch.append(shadowCard);
    // World podcasts sits right under Shadowing: Shadowing trains the mouth line by line, World podcasts trains the ear on real episodes
    const worldCard=link('#world','',false,'rbpl-course-feature rbpl-world-feature');
    const worldArt=node('div','rbpl-course-art'), worldCover=node('img','');
    worldCover.src='rb-world-listening-800.webp'; worldCover.alt=words('متعلّمة لابسة سماعات وبتسمع، وحواليها كرة أرضية وراديو وميكروفون وموبايل','A learner with headphones listening, with a globe, a radio, a microphone and a phone around her','হেডফোন পরে শুনছে এক শিক্ষার্থী, চারপাশে গ্লোব, রেডিও, মাইক্রোফোন ও ফোন','हेडफ़ोन लगाकर सुनती एक विद्यार्थी, चारों ओर ग्लोब, रेडियो, माइक्रोफ़ोन और फ़ोन');
    worldCover.width=1200; worldCover.height=675; worldCover.loading='lazy'; worldCover.decoding='async';
    const worldLevel=node('span','rbpl-course-level','A1–C1'); worldLevel.dir='ltr';
    worldArt.append(worldCover,worldLevel);
    const worldDetails=node('div','rbpl-course-details');
    worldDetails.append(node('strong','rbpl-course-title',words('بودكاست العالم','World podcasts','বিশ্বের পডকাস্ট','दुनिया के पॉडकास्ट')),
      node('p','rbpl-course-summary',words('٩ بودكاست حقيقية من BBC وغيرها. تمرين لودنك على الإنجليزي الطبيعي.','9 real podcasts from the BBC and more. Practice for your ear on natural English.','BBC সহ ৯টি আসল পডকাস্ট। স্বাভাবিক ইংরেজির জন্য কানের অনুশীলন।','BBC समेत 9 असली पॉडकास्ट। स्वाभाविक अंग्रेज़ी के लिए कान का अभ्यास।')));
    worldCard.append(worldArt,worldDetails);
    launch.append(worldCard);
    const diaryCard=link('#myday','',false,'rbpl-course-feature rbpl-journal-feature');
    const diaryArt=node('div','rbpl-course-art'), diaryCover=node('img','');
    diaryCover.src='rb-myday-journal-800.webp'; diaryCover.alt='';
    diaryCover.width=1200; diaryCover.height=675; diaryCover.loading='lazy'; diaryCover.decoding='async';
    diaryArt.append(diaryCover);
    const diaryDetails=node('div','rbpl-course-details');
    diaryDetails.append(node('strong','rbpl-course-title',words('يومي بالإنجليزي','My Day in English','ইংরেজিতে আমার দিন','अंग्रेज़ी में मेरा दिन')),
      node('p','rbpl-course-summary',words('سجّل يومك بالعربي أو الإنجليزي، حوّل كلامك لنص وراجعه، واتدرّب عليه تاني يوم.','Record your day in Arabic or English, turn it into text to review, and practise again the next day.','আরবি বা ইংরেজিতে তোমার দিনের কথা রেকর্ড করো, লেখায় বদলে দেখে নাও, আর পরের দিন অনুশীলন করো।','अपना दिन अरबी या अंग्रेज़ी में रिकॉर्ड करो, उसे लिखित रूप में देखकर जाँचो और अगले दिन फिर अभ्यास करो।')));
    diaryCard.append(diaryArt,diaryDetails); launch.append(diaryCard);
    const actions=node('div','rbpl-actions');
    actions.append(jump('rbpl-all',words('كل المواد','All materials','সব উপকরণ','सारी सामग्री'),'btn'),link('#action',words('تحديات الإنجليزي B1–C2','English challenges B1–C2','ইংরেজি চ্যালেঞ্জ B1–C2','अंग्रेज़ी चुनौतियाँ B1–C2'),false,'btn'));
    actions.append(link('#tone',words('مختبر النبرة B1–C2','English Tone Lab B1–C2','ইংরেজি টোন ল্যাব B1–C2','इंग्लिश टोन लैब B1–C2'),false,'btn'));
    launch.append(actions);
    title.after(launch);
    intros.forEach(p=>p.remove());
    const by = href => shelves.find(s=>s.isConnected && !starts.includes(s) && !!s.querySelector(`a[href="${href}"]`));
    const all=node('section','rbpl-all');
    all.append(groupHeading(words('كل المواد','All materials','সব উপকরণ','सारी सामग्री'),'rbpl-all'),
      node('p','rbpl-note',words('اسحب يمين وشمال لتصفّح الرفوف، واضغط على الكارت عشان تشوف تفاصيله.','Swipe to browse each shelf, then tap a card for details.','তাক দেখতে সোয়াইপ করুন, বিস্তারিত দেখতে কার্ডে চাপুন।','शेल्फ़ देखने के लिए स्वाइप करें और जानकारी के लिए कार्ड दबाएँ।')));
    if(shortcuts){
      const label=shortcuts.querySelector('h2');if(label)label.textContent=words('تصفّح الأقسام','Browse sections','বিভাগ দেখুন','अनुभाग देखें');
      all.append(shortcuts);
    }
    const used=new Set();
    const buckets=[
      [words('مواقف حقيقية','Real situations','বাস্তব পরিস্থিতি','असली परिस्थितियाँ'),'rbpl-situations',['#topics','#speak']],
      [words('استماع وفيديو','Listening & video','শোনা ও ভিডিও','सुनना और वीडियो'),'rbpl-listen',['#listen','#videos']],
      [words('قراءة وقصص','Reading & stories','পড়া ও গল্প','पढ़ना और कहानियाँ'),'rbpl-read',['#read','#ms']],
      [words('تدريب ومراجعة','Practice & review','অনুশীলন ও রিভিউ','अभ्यास और समीक्षा'),'rbpl-practise',['#pairs','#extra']]
    ];
    for(const [name,id,hashes] of buckets){
      const section=node('section','rbpl-shelf-group');
      section.append(groupHeading(name,id));
      for(const href of hashes){
        const shelf=by(href); if(shelf && !used.has(shelf)){used.add(shelf);section.append(shelf);}
      }
      if(id==='rbpl-listen') section.append(storyCourse());
      if(id==='rbpl-situations'){const optional=node('details','card rbpl-hotel-optional');optional.append(node('summary','',words('الفنادق والضيافة · تدريب اختياري','Hotels & hospitality · optional practice','হোটেল ও আতিথেয়তা · ঐচ্ছিক','होटल और आतिथ्य · वैकल्पिक')),journey());section.append(optional);}
      if(id==='rbpl-read') {
        const novelCard=link('novels/',words('روايات إنجليزية B1–B2','English novels B1–B2','ইংরেজি উপন্যাস B1–B2','अंग्रेज़ी उपन्यास B1–B2'),false,'rbpl-text-link robinho-novels-link');
        novelCard.setAttribute('aria-label',words('٣٠ رواية إنجليزية B1–B2 مع القراءة والصوت','30 English novels B1–B2 with read-along audio','পড়া ও অডিওসহ ৩০টি ইংরেজি উপন্যাস B1–B2','पाठ और ऑडियो के साथ 30 अंग्रेज़ी उपन्यास B1–B2'));
        section.append(novelCard);
      }
      if(id==='rbpl-practise') section.append(link('#review',words('افتح مراجعة اليوم','Open daily review','আজকের রিভিউ খুলুন','आज की समीक्षा खोलें'),false,'rbpl-text-link'));
      if(section.children.length>1)all.append(section);
    }
    // Unclassified/new shelves and legacy course details are preserved, not filtered.
    for(const child of [...main.children]) {
      if ((child.matches('.shrow') && !used.has(child)) || child.matches('details.xc-existing')) all.append(child);
    }
    const hero=main.querySelector(':scope > .lhero');
    (hero || launch).after(all);
  }
  let sessionJourneyReview=false;
  document.addEventListener('click',e=>{
    const item=e.target.closest('[data-learning-hotel]');
    if(!item || e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const route=item.dataset.learningHotel;
    if(!routes.includes(route)) return;
    sessionJourneyReview = route === '#review';
    store(route);
  },true);
  // The baseline renderer replaces #main per route and after language changes.
  const main = document.getElementById('main');
  if(!main) return;
  let pending=false;
  const run=()=>{
    if(pending)return;pending=true;
    requestAnimationFrame(()=>{
      pending=false;
      if(location.hash==='#library')enhance(main);
      else appendJourneyNav(main,location.hash);
    });
  };
  new MutationObserver(run).observe(main,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  window.addEventListener('hashchange',run);
  run();
})();
