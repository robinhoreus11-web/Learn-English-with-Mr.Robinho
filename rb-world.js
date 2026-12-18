/* Mr. Robinho — «بودكاست العالم» / World podcasts (#world).
   Works like a podcast app: the episode list comes live from Apple's public podcast directory and the sound plays straight
   from each owner's own server. Nothing is copied, stored or re-hosted here, and every page names and links the owner.
   On top of it, training that works with any recording: «I missed that» moments, shadowing, seven listens, phrase bank.
   Progress stays on this device (rb_world_v1). */
(() => {
  'use strict';
  if (V.world) return;
  const L = (ar, en, bn, hi) => ({ ar, en, bn, hi })[LANG] || en;
  const SHOWS = [
    { s: 'easy-english', id: 1742967932, lv: ['A1', 'A2'], n: 'Learning Easy English', by: 'BBC Learning English', site: 'https://www.bbc.co.uk/learningenglish', d: () => L('محادثات قصيرة وسهلة عن الحياة اليومية.', 'Short, easy conversations about everyday life.', 'দৈনন্দিন জীবন নিয়ে ছোট, সহজ আলাপ।', 'रोज़मर्रा की छोटी, आसान बातचीत।') },
    { s: 'spotlight', id: 1461661420, lv: ['A1', 'A2'], n: 'Spotlight English', by: 'Spotlight', site: 'https://spotlightenglish.com/', d: () => L('قصص ومعلومات بكلام بطيء وواضح.', 'Stories and facts in slow, clear English.', 'ধীর ও স্পষ্ট ইংরেজিতে গল্প ও তথ্য।', 'धीमी, साफ़ अंग्रेज़ी में कहानियाँ और जानकारी।') },
    { s: 'easy-stories', id: 1448201565, lv: ['A2', 'B1'], n: 'Easy Stories in English', by: 'Ariel Goodbody', site: 'https://www.easystoriesinenglish.com/', d: () => L('قصة في كل حلقة، وشرح الكلمات الصعبة قبلها.', 'A story each time, with the hard words explained first.', 'প্রতি পর্বে একটি গল্প, আগে কঠিন শব্দের ব্যাখ্যা।', 'हर एपिसोड में एक कहानी, पहले मुश्किल शब्द समझाए जाते हैं।') },
    { s: 'culips', id: 279999557, lv: ['A2', 'B1'], n: 'Culips', by: 'Culips English Podcast', site: 'https://culips.com/', d: () => L('كلام طبيعي وتعبيرات بيستخدموها كل يوم.', 'Natural talk and the expressions people use daily.', 'স্বাভাবিক কথাবার্তা ও প্রতিদিনের প্রকাশভঙ্গি।', 'स्वाभाविक बातचीत और रोज़ के वाक्यांश।') },
    { s: '6-minute', id: 262026947, lv: ['B1'], n: '6 Minute English', by: 'BBC Learning English', site: 'https://www.bbc.co.uk/learningenglish', d: () => L('موضوع وكلمات جديدة في ست دقايق.', 'One topic and new words in six minutes.', 'ছয় মিনিটে একটি বিষয় ও নতুন শব্দ।', 'छह मिनट में एक विषय और नए शब्द।') },
    { s: 'all-ears', id: 751574016, lv: ['B1', 'B2'], n: 'All Ears English', by: 'All Ears English', site: 'https://www.allearsenglish.com/', d: () => L('إنجليزي أمريكي للشغل والسفر والعلاقات.', 'American English for work, travel and people.', 'কাজ, ভ্রমণ ও সম্পর্কের জন্য আমেরিকান ইংরেজি।', 'काम, यात्रा और रिश्तों के लिए अमेरिकी अंग्रेज़ी।') },
    { s: 'luke', id: 312059190, lv: ['B1', 'B2'], n: 'Luke’s English Podcast', by: 'Luke Thompson', site: 'https://teacherluke.co.uk/', d: () => L('مدرّس بريطاني، حلقات طويلة وفيها ضحك.', 'A British teacher: long episodes, and funny.', 'একজন ব্রিটিশ শিক্ষক: লম্বা ও মজার পর্ব।', 'एक ब्रिटिश शिक्षक: लंबे और मज़ेदार एपिसोड।') },
    { s: 'curious-minds', id: 1489301603, lv: ['B2'], n: 'English Learning for Curious Minds', by: 'Leonardo English', site: 'https://www.leonardoenglish.com/', d: () => L('حكايات من التاريخ والعلم بصوت واضح.', 'True stories from history and science, clearly told.', 'ইতিহাস ও বিজ্ঞানের সত্য গল্প, স্পষ্ট কণ্ঠে।', 'इतिहास और विज्ञान की सच्ची कहानियाँ, साफ़ आवाज़ में।') },
    { s: 'american-life', id: 201671138, lv: ['C1'], n: 'This American Life', by: 'This American Life', site: 'https://www.thisamericanlife.org/', d: () => L('قصص صحفية حقيقية بسرعة طبيعية. بعضها للكبار.', 'Real reporting at natural speed. Some is for adults.', 'স্বাভাবিক গতিতে সত্য সাংবাদিক গল্প। কিছু বড়দের জন্য।', 'असली रफ़्तार में सच्ची पत्रकारिता। कुछ वयस्कों के लिए।') },
    { s: 'ted', link: 'https://www.ted.com/talks', lv: ['B2', 'C1'], n: 'TED Talks', by: 'TED', d: () => L('محاضرات بالنص والترجمة، على موقع TED نفسه.', 'Talks with transcripts and subtitles, on TED’s own site.', 'TED-এর নিজের সাইটে বক্তৃতা, লেখা ও সাবটাইটেলসহ।', 'TED की अपनी साइट पर भाषण, टेक्स्ट और सबटाइटल के साथ।') }];
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];

  const KEY = 'rb_world_v1';
  const M = Object.assign({ heard: {}, miss: {}, pos: {}, bank: [], rate: 1, lv: '' }, ls.get(KEY, {}));
  const save = () => ls.set(KEY, M);
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };

  /* ---------- live episode list ---------- */
  const cache = {};
  function lookup(id) {
    const url = `https://itunes.apple.com/lookup?id=${id}&entity=podcastEpisode&limit=200`;
    const viaScript = () => new Promise((ok, no) => {           // same directory, for browsers that block the first way
      const fn = 'rbw' + id, s = document.createElement('script'), t = setTimeout(() => end(no), 12000);
      const end = (f, v) => { clearTimeout(t); delete window[fn]; s.remove(); f(v); };
      window[fn] = (j) => end(ok, j); s.onerror = () => end(no); s.src = url + '&callback=' + fn; document.head.appendChild(s);
    });
    const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
    return fetch(url, { signal: c.signal }).then((r) => { if (!r.ok) throw 0; return r.json(); }).catch(viaScript).finally(() => clearTimeout(t));
  }
  const episodes = (sh) => cache[sh.s] || (cache[sh.s] = lookup(sh.id).then((j) => {
    const all = j.results || [], head = all.find((x) => x.kind === 'podcast') || {};
    const list = all.filter((x) => /Episode/i.test(x.kind || x.wrapperType) && x.episodeUrl && x.trackId).map((x) => ({
      id: String(x.trackId), t: String(x.trackName || ''), url: String(x.episodeUrl).replace(/^http:/, 'https:').replace('/proto/http/', '/proto/https/')   /* BBC: ask its server for the secure copy */, sec: (x.trackTimeMillis || 0) / 1000,
      date: x.releaseDate, page: /^https:\/\//.test(x.trackViewUrl || '') ? x.trackViewUrl : '', info: String(x.description || x.shortDescription || '').replace(/https?:\S+/g, '').trim() }))
      .filter((x) => /^https:/.test(x.url)).sort((a, b) => new Date(b.date) - new Date(a.date));
    if (!list.length) throw new Error('empty');
    return { total: head.trackCount || list.length, list };
  }).catch((e) => { delete cache[sh.s]; throw e; }));

  /* ---------- sound ---------- */
  const au = new Audio(); au.preload = 'metadata';
  let E = null, stopAt = 0, shadow = false, gap = 0, lastSave = 0;
  const halt = () => { clearTimeout(gap); gap = 0; stopAt = 0; shadow = false; au.pause(); };
  const go2 = () => { if (typeof stopSpeech === 'function') stopSpeech(); return au.play()?.catch((e) => { if (e.name !== 'AbortError' && !document.getElementById('wd-alt')?.firstChild) toast(L('الحلقة ما اشتغلتش. جرّب تاني أو افتحها من موقعها.', 'The episode did not play. Try again, or open it on its own site.', 'পর্বটি চলেনি। আবার চেষ্টা করুন বা মূল সাইটে খুলুন।', 'एपिसोड नहीं चला। फिर कोशिश करें या मूल साइट पर खोलें।')); }); };
  const PIECE = 5;                                           // seconds in one shadowing piece
  function piece(from) { au.currentTime = Math.max(0, from); stopAt = Math.max(0, from) + PIECE; go2(); }
  au.addEventListener('timeupdate', () => {
    if (!E) return; const t = au.currentTime;
    if (stopAt && t >= stopAt) {
      const end = stopAt; au.pause(); stopAt = 0;
      if (shadow) { hint(L('دورك. قول اللي سمعته.', 'Your turn. Say what you heard.', 'আপনার পালা। যা শুনলেন বলুন।', 'आपकी बारी। जो सुना वह बोलिए।')); gap = setTimeout(() => { if (shadow) { hint(L('اسمع…', 'Listen…', 'শুনুন…', 'सुनिए…')); piece(end); } }, (PIECE / au.playbackRate + 1.5) * 1000); }
    }
    const s = document.getElementById('wd-seek'), n = document.getElementById('wd-now');
    if (s && !s.matches(':active')) s.value = t; if (n) n.textContent = mmss(t);
    if (Date.now() - lastSave > 5000) { lastSave = Date.now(); M.pos[E.id] = Math.floor(t); const k = Object.keys(M.pos); if (k.length > 60) delete M.pos[k[0]]; if (t > 60 || t > E.sec * .5) heardToday(); save(); }
  });
  for (const ev of ['play', 'pause', 'ended']) au.addEventListener(ev, () => { const b = document.querySelector('[data-wd=play]'); if (b) { b.textContent = au.paused ? '▶' : '❚❚'; b.setAttribute('aria-label', au.paused ? L('شغّل', 'Play', 'চালান', 'चलाएँ') : L('وقّف', 'Pause', 'থামান', 'रोकें')); } });
  au.addEventListener('ended', () => { if (E) { delete M.pos[E.id]; heardToday(); save(); window.rbStats?.done?.('world/' + E.sh.s, E.t); } });
  au.addEventListener('loadedmetadata', () => { const s = document.getElementById('wd-seek'), n = document.getElementById('wd-len'); if (isFinite(au.duration)) { if (s) s.max = au.duration; if (n) n.textContent = mmss(au.duration); } });
  // if an owner's server refuses to play here, offer the same episode in Apple's official player instead
  au.addEventListener('error', () => {
    const box = document.getElementById('wd-alt'); if (!box || !E || box.firstChild || !au.getAttribute('src')) return;
    box.innerHTML = `<p>${L('الحلقة دي مش بتشتغل في مشغّلنا. اسمعها هنا من المشغّل الرسمي:', 'This episode will not play in our player. Hear it here in the official one:', 'এই পর্ব আমাদের প্লেয়ারে চলছে না। অফিসিয়াল প্লেয়ারে শুনুন:', 'यह एपिसोड हमारे प्लेयर में नहीं चल रहा। आधिकारिक प्लेयर में सुनें:')}</p><iframe title="${esc(E.t)}" src="https://embed.podcasts.apple.com/us/podcast/id${E.sh.id}?i=${E.id}" height="175" style="width:100%;border:0;border-radius:14px" allow="autoplay *; encrypted-media *"></iframe>`;
  });
  const hint = (t) => { const h = document.getElementById('wd-hint'); if (h) h.textContent = t; };
  function heardToday() { const h = M.heard[E.id] || (M.heard[E.id] = []), d = dayKey(); if (h.includes(d) || h.length >= 7) return; h.push(d); const b = document.getElementById('wd-seven'); if (b) b.innerHTML = seven(E.id); }
  addEventListener('hashchange', () => { if (!/^#world(\/|$)/.test(location.hash)) { halt(); E = null; } });

  /* ---------- style ---------- */
  const css = document.createElement('style');
  css.textContent = `
.wd{max-width:820px;margin:0 auto}.wd h1{margin:.3em 0 .2em}
.wd-f{display:flex;gap:6px;overflow-x:auto;padding:4px 3px 8px;margin:8px 0}.wd-f button{flex:none;min-width:52px;min-height:44px;padding:0 16px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}.wd-f button[aria-pressed=true]{background:var(--pri);border-color:var(--pri);color:#fff}:root[data-theme=dark] .wd-f button[aria-pressed=true]{color:#0f1c1c}
.wd-g{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
:root .wd .wd-c{display:flex;flex-direction:column;gap:4px;padding:16px;border-radius:18px;background:var(--card);border:1px solid var(--line);color:var(--ink);text-decoration:none}.wd-c:hover{border-color:var(--pri)}
[dir=rtl] .wd-c .wd-v{justify-content:flex-end}.wd-c .wd-v{display:flex;color:var(--ink);gap:5px;direction:ltr;margin-bottom:4px}.wd-c .wd-v i{font:700 13px var(--fe);background:var(--soft);border-radius:7px;padding:3px 8px}.wd-c b{font:700 18px/1.3 var(--fe);direction:ltr;text-align:start;unicode-bidi:plaintext}[dir=rtl] .wd-c b{text-align:right}.wd-c small{color:var(--mut);font-size:14px}
.wd-l{list-style:none;margin:12px 0;padding:0;border-top:1px solid var(--line)}.wd-l li{border-bottom:1px solid var(--line)}:root .wd .wd-l a{display:flex;gap:12px;align-items:center;min-height:62px;padding:8px 2px;color:var(--ink);text-decoration:none}.wd-l b{flex:1;min-width:0;font:600 16px/1.4 var(--fe);direction:ltr;text-align:left}.wd-l span{flex:none;color:var(--mut);font-size:14px;font-variant-numeric:tabular-nums;text-align:end}.wd-l em{display:block;font-style:normal;color:var(--ok);font-weight:700}
.wd-p{background:var(--night);color:#fffaf2;border-radius:24px;padding:20px 16px;margin-top:12px}.wd-p h1{color:#fffaf2;font:700 21px/1.35 var(--fe);direction:ltr;text-align:left;margin:0 0 4px}.wd-p p{color:#d5e5e0;margin:0;font-size:14px}
.wd-p input[type=range]{width:100%;accent-color:#ffb98f;direction:ltr;min-height:36px;margin:12px 0 0}.wd-t{display:flex;justify-content:space-between;direction:ltr;font-variant-numeric:tabular-nums;font-size:14px;color:#d5e5e0}
.wd-k{display:flex;justify-content:center;align-items:center;gap:14px;direction:ltr;margin:8px 0 14px}.wd-k button{width:54px;height:54px;border-radius:50%;border:1px solid #6f8b87;background:transparent;color:#fffaf2;font:700 15px var(--fe);cursor:pointer}.wd-k .big{width:76px;height:76px;background:#ffb98f;border:0;color:#1e3433;font-size:24px}
.wd-miss{display:block;width:100%;min-height:56px;border:0;border-radius:16px;background:#fffaf2;color:#1e3433;font:700 17px var(--fa);cursor:pointer}.wd-miss:active{transform:scale(.98)}
.wd-r{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}.wd-r button{min-height:44px;padding:0 13px;border-radius:12px;border:1px solid #6f8b87;background:transparent;color:#fffaf2;font:600 15px var(--fa);cursor:pointer}.wd-r button[aria-pressed=true]{background:#ffb98f;color:#1e3433;border-color:#ffb98f}
#wd-hint{min-height:1.6em;text-align:center;margin-top:10px;font-size:16px;color:#ffdcc4}
.wd-s{margin:22px 0}.wd-s h2{margin:0 0 4px}.wd-7{display:flex;gap:7px;direction:ltr;margin:10px 0}.wd-7 i{flex:1;max-width:46px;aspect-ratio:1;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;font:700 14px var(--fe);color:var(--mut)}.wd-7 i.on{background:var(--pri);border-color:var(--pri);color:#fff}
.wd-m{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;direction:ltr}.wd-m span{display:inline-flex;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--card)}.wd-m button{min-height:44px;border:0;background:none;color:var(--ink);padding:0 12px;font:600 15px var(--fe);cursor:pointer}.wd-m button+button{border-left:1px solid var(--line);color:var(--ok)}
.wd-a{display:flex;gap:8px;margin-top:10px}.wd-a input{flex:1;min-width:0;min-height:48px;direction:ltr;font-size:16px}
.wd button:focus-visible,.wd a:focus-visible{outline:3px solid var(--pri2);outline-offset:2px}`;
  document.head.appendChild(css);

  /* ---------- pages ---------- */
  const back = (h, t) => `<a class="sm" href="${h}">← ${t}</a>`;
  const title = () => L('بودكاست العالم', 'World podcasts', 'বিশ্বের পডকাস্ট', 'दुनिया के पॉडकास्ट');
  const seven = (id) => { const n = (M.heard[id] || []).length; return Array.from({ length: 7 }, (_, i) => `<i class="${i < n ? 'on' : ''}">${i < n ? '✓' : i + 1}</i>`).join(''); };
  function hub() {
    const f = M.lv, list = SHOWS.filter((x) => !f || x.lv.includes(f));
    set(`<div class="wd" data-wd-page>${back('#listen', L('الاستماع', 'Listening', 'শোনা', 'सुनना'))}<h1>${title()}</h1>
<p class="mut">${L('حلقات حقيقية من أصحابها، وبتتجدد لوحدها. اختار مستواك وابدأ.', 'Real episodes from their makers, always up to date. Pick your level and start.', 'নির্মাতাদের আসল পর্ব, নিজে থেকেই আপডেট হয়। লেভেল বেছে শুরু করুন।', 'असली एपिसोड, सीधे बनाने वालों से, अपने आप अपडेट। स्तर चुनें और शुरू करें।')}</p>
<div class="wd-f" role="group" aria-label="${L('المستوى', 'Level', 'লেভেল', 'स्तर')}"><button type="button" data-wd-lv="" aria-pressed="${!f}">${L('الكل', 'All', 'সব', 'सभी')}</button>${LV.map((x) => `<button type="button" data-wd-lv="${x}" aria-pressed="${x === f}">${x}</button>`).join('')}</div>
<div class="wd-g">${list.map((x) => `<a class="wd-c" href="${x.link || '#world/' + x.s}"${x.link ? ' target="_blank" rel="noopener"' : ''}><span class="wd-v">${x.lv.map((l) => `<i>${l}</i>`).join('')}</span><b>${esc(x.n)}${x.link ? ' ↗' : ''}</b><span>${x.d()}</span><small><bdi>${esc(x.by)}</bdi></small></a>`).join('')}</div>
<p class="mt"><a class="btn" href="#world/bank">★ ${L('عباراتي المحفوظة', 'My saved phrases', 'আমার সংরক্ষিত বাক্যাংশ', 'मेरे सहेजे वाक्यांश')} (${M.bank.length})</a></p>
<p class="mut xs">${L('الحلقات ملك أصحابها وبتتشغّل من سيرفراتهم مباشرة، وممكن يكون فيها إعلاناتهم. منصة Mr. Robinho مش تابعة لهم.', 'Episodes belong to their owners, play straight from their servers and may carry their ads. Mr. Robinho is not affiliated with them.', 'পর্বগুলো মালিকদের, তাঁদের সার্ভার থেকেই চলে এবং বিজ্ঞাপন থাকতে পারে। Mr. Robinho তাঁদের সঙ্গে যুক্ত নয়।', 'एपिसोड उनके मालिकों के हैं, उन्हीं के सर्वर से चलते हैं और उनमें विज्ञापन हो सकते हैं। Mr. Robinho उनसे संबद्ध नहीं है।')}</p></div>`);
  }
  let shown = 25, find = '';
  const rows = (sh, list) => { const q = find.toLowerCase(), l = list.filter((e) => !q || e.t.toLowerCase().includes(q)); return `<ul class="wd-l">${l.slice(0, shown).map((e) => { const n = (M.heard[e.id] || []).length; return `<li><a href="#world/${sh.s}/${e.id}"><b>${esc(e.t)}</b><span>${e.sec ? mmss(e.sec) : ''}${n ? `<em>${n}/7</em>` : ''}</span></a></li>`; }).join('')}</ul>${l.length > shown ? `<button type="button" class="btn" data-wd="more">${L('حلقات أكتر', 'More episodes', 'আরও পর্ব', 'और एपिसोड')}</button>` : ''}${l.length ? '' : `<p class="mut">${L('مفيش حلقة بالاسم ده.', 'No episode with that name.', 'এই নামে কোনো পর্ব নেই।', 'इस नाम का कोई एपिसोड नहीं।')}</p>`}`; };
  async function show(sh) {
    const route = location.hash, top = `${back('#world', title())}<h1 class="en" dir="ltr">${esc(sh.n)}</h1><p>${sh.d()} <a href="${sh.site}" target="_blank" rel="noopener">${L('الموقع الرسمي', 'Official site', 'মূল ওয়েবসাইট', 'आधिकारिक साइट')} ↗</a></p>`;
    set(`<div class="wd" data-wd-page>${top}<p class="mut" role="status">${L('بنجيب أحدث الحلقات…', 'Getting the latest episodes…', 'সর্বশেষ পর্ব আনা হচ্ছে…', 'ताज़ा एपिसोड ला रहे हैं…')}</p></div>`);
    let r; try { r = await episodes(sh); } catch { if (location.hash === route) set(`<div class="wd" data-wd-page>${top}<p role="alert">${L('القائمة ما حمّلتش. دي أحدث حلقة من المشغّل الرسمي:', 'The list did not load. Here is the latest episode in the official player:', 'তালিকা লোড হয়নি। অফিসিয়াল প্লেয়ারে সর্বশেষ পর্ব:', 'सूची लोड नहीं हुई। आधिकारिक प्लेयर में ताज़ा एपिसोड:')}</p><iframe title="${esc(sh.n)}" src="https://embed.podcasts.apple.com/us/podcast/id${sh.id}" height="340" style="width:100%;border:0;border-radius:14px" allow="autoplay *; encrypted-media *" loading="lazy"></iframe></div>`); return; }
    if (location.hash !== route) return; shown = 25; find = ''; SH = { sh, list: r.list };
    set(`<div class="wd" data-wd-page>${top}<p class="mut sm">${L(`أحدث ${r.list.length} حلقة من ${r.total}`, `Latest ${r.list.length} of ${r.total} episodes`, `${r.total}টির মধ্যে সর্বশেষ ${r.list.length}টি পর্ব`, `${r.total} में से ताज़ा ${r.list.length} एपिसोड`)}</p><input class="inp" type="search" id="wd-find" dir="ltr" autocomplete="off" aria-label="${L('دوّر على حلقة', 'Find an episode', 'পর্ব খুঁজুন', 'एपिसोड खोजें')}" placeholder="${L('دوّر: food, travel, job…', 'Find: food, travel, job…', 'খুঁজুন: food, travel, job…', 'खोजें: food, travel, job…')}"><div id="wd-rows">${rows(sh, r.list)}</div></div>`);
    document.getElementById('wd-find').addEventListener('input', (e) => { find = e.target.value.trim(); shown = 25; document.getElementById('wd-rows').innerHTML = rows(sh, r.list); });
  }
  let SH = null;
  const missHtml = () => { const m = M.miss[E.id] || []; return m.length ? `<div class="wd-m">${m.map((t, i) => `<span><button type="button" data-wd="replay" data-i="${i}">▶ ${mmss(t)}</button><button type="button" data-wd="got" data-i="${i}" aria-label="${L('فهمتها', 'Got it now', 'বুঝেছি', 'समझ गया')} ${mmss(t)}">✓</button></span>`).join('')}</div>` : `<p class="mut sm">${L('لسه فاضية. اضغط الزرار وانت بتسمع.', 'Empty for now. Tap the button while you listen.', 'এখনো খালি। শুনতে শুনতে বোতাম চাপুন।', 'अभी ख़ाली है। सुनते समय बटन दबाएँ।')}</p>`; };
  const bankOf = (id) => M.bank.map((b, i) => ({ ...b, i })).filter((b) => !id || b.id === id);
  const bankHtml = (l, where) => l.length ? `<ul class="wd-l">${l.slice().reverse().map((b) => `<li style="display:flex;gap:8px;align-items:center;min-height:56px"><button type="button" class="btn sm" data-wd="bankplay" data-i="${b.i}" aria-label="${L('اسمعها في مكانها', 'Hear it in place', 'জায়গামতো শুনুন', 'वहीं सुनें')}">▶</button><b>${esc(b.p)}${where ? `<small class="mut" style="display:block;font-weight:400">${esc(b.t)}</small>` : ''}</b><button type="button" class="btn sm ghost" data-wd="bankdel" data-i="${b.i}" aria-label="${L('احذف', 'Delete', 'মুছুন', 'हटाएँ')} ${esc(b.p)}">✕</button></li>`).join('')}</ul>` : '';
  function player(sh, e) {
    if (!E || E.id !== e.id) { halt(); E = { ...e, sh }; au.src = e.url; const p = M.pos[e.id] || 0; if (p > 5) au.addEventListener('loadedmetadata', () => { if (E && E.id === e.id) au.currentTime = p; }, { once: true }); }
    au.preservesPitch = true; au.defaultPlaybackRate = au.playbackRate = M.rate;
    set(`<div class="wd" data-wd-page>${back('#world/' + sh.s, `<bdi>${esc(sh.n)}</bdi>`)}
<section class="wd-p"><h1>${esc(e.t)}</h1><p><bdi>${esc(sh.by)}</bdi></p>
<input type="range" id="wd-seek" min="0" max="${e.sec || 600}" value="${M.pos[e.id] || 0}" step="1" aria-label="${L('مكانك في الحلقة', 'Position in the episode', 'পর্বে অবস্থান', 'एपिसोड में स्थान')}"><div class="wd-t"><span id="wd-now">${mmss(M.pos[e.id])}</span><span id="wd-len">${mmss(e.sec)}</span></div>
<div class="wd-k"><button type="button" data-wd="back" aria-label="${L('ارجع 5 ثواني', 'Back 5 seconds', '৫ সেকেন্ড পেছনে', '5 सेकंड पीछे')}">−5</button><button type="button" class="big" data-wd="play" aria-label="${L('شغّل', 'Play', 'চালান', 'चलाएँ')}">▶</button><button type="button" data-wd="fwd" aria-label="${L('قدّم 15 ثانية', 'Forward 15 seconds', '১৫ সেকেন্ড সামনে', '15 सेकंड आगे')}">+15</button></div>
<button type="button" class="wd-miss" data-wd="miss">✋ ${L('دي ما فهمتهاش', 'I missed that', 'এটা বুঝিনি', 'यह समझ नहीं आया')}</button>
<div class="wd-r">${[.75, .85, 1, 1.15].map((r) => `<button type="button" data-wd="rate" data-r="${r}" aria-pressed="${M.rate === r}" dir="ltr">×${r}</button>`).join('')}<button type="button" data-wd="shadow" aria-pressed="false">${L('كرّر ورايا', 'Repeat after it', 'পিছু পিছু বলুন', 'पीछे-पीछे बोलें')}</button></div><div id="wd-hint" role="status"></div></section><div id="wd-alt" class="mt"></div>
<section class="wd-s"><h2>${L('اللحظات اللي وقّفتك', 'Moments you missed', 'যে মুহূর্তগুলো বুঝেননি', 'जो पल छूट गए')}</h2><p class="mut sm">${L('كل ضغطة بتحفظ المكان. ارجع له هنا أبطأ لحد ما تفهمه، وبعدين علّم ✓.', 'Each tap saves the place. Replay it slower here until it is clear, then tick ✓.', 'প্রতি চাপে জায়গাটা থাকে। এখানে আস্তে শুনুন, বুঝলে ✓ দিন।', 'हर टैप जगह सहेजता है। यहाँ धीमे सुनें, समझ आने पर ✓ करें।')}</p><div id="wd-missed">${missHtml()}</div></section>
<section class="wd-s"><h2>${L('سبع سمعات', 'Seven listens', 'সাতবার শোনা', 'सात बार सुनें')}</h2><p class="mut sm">${L('اسمع نفس الحلقة يوم ورا يوم. كل يوم تسمع فيه بيتعلّم لوحده.', 'Hear the same episode day after day. Each day is ticked for you.', 'একই পর্ব দিনের পর দিন শুনুন। প্রতিদিন নিজে থেকেই টিক পড়বে।', 'एक ही एपिसोड रोज़ सुनें। हर दिन अपने आप टिक लगेगा।')}</p><div class="wd-7" id="wd-seven">${seven(e.id)}</div></section>
<section class="wd-s"><h2>${L('عبارة عجبتك؟', 'Heard a phrase you like?', 'কোনো বাক্যাংশ ভালো লেগেছে?', 'कोई वाक्यांश पसंद आया?')}</h2><form class="wd-a" id="wd-add"><input class="inp" name="p" maxlength="120" lang="en" autocomplete="off" aria-label="${L('العبارة بالإنجليزي', 'The phrase in English', 'ইংরেজিতে বাক্যাংশ', 'अंग्रेज़ी में वाक्यांश')}" placeholder="by the way…"><button class="btn pri">★ ${L('احفظ', 'Save', 'রাখুন', 'सहेजें')}</button></form><div id="wd-bank">${bankHtml(bankOf(e.id))}</div></section>
<section class="wd-s"><h2>${L('اتكلم', 'Speak', 'বলুন', 'बोलें')}</h2><p>${L('اقفل الصوت وقول في نص دقيقة: الحلقة عن إيه؟ وإيه اللي عجبك؟', 'Stop the sound and say it in half a minute: what was it about, and what did you like?', 'শব্দ থামিয়ে আধা মিনিটে বলুন: পর্বটি কী নিয়ে, আর কী ভালো লাগল?', 'आवाज़ रोककर आधे मिनट में बोलें: एपिसोड किस बारे में था और क्या पसंद आया?')}</p><p class="en" dir="ltr" style="text-align:left"><b>This episode is about… · I liked the part where… · I learned that…</b></p><button type="button" class="btn" data-wd="talk">${L('ابدأ 30 ثانية', 'Start 30 seconds', '৩০ সেকেন্ড শুরু', '30 सेकंड शुरू')}</button></section>
<p class="sm">${e.page ? `<a href="${esc(e.page)}" target="_blank" rel="noopener">${L('الحلقة في Apple Podcasts', 'This episode on Apple Podcasts', 'Apple Podcasts-এ এই পর্ব', 'Apple Podcasts पर यह एपिसोड')} ↗</a> · ` : ''}<a href="${sh.site}" target="_blank" rel="noopener">${L('النص والمزيد في الموقع الرسمي', 'Transcript and more on the official site', 'মূল সাইটে লেখা ও আরও', 'आधिकारिक साइट पर टेक्स्ट और अधिक')} ↗</a></p></div>`);
    document.getElementById('wd-seek').addEventListener('input', (x) => { stopAt = 0; au.currentTime = +x.target.value; });
    document.getElementById('wd-add').addEventListener('submit', (x) => { x.preventDefault(); const i = x.target.p, p = i.value.trim(); if (!p) return; M.bank.push({ p, id: e.id, s: sh.s, t: e.t, at: Math.max(0, Math.floor(au.currentTime - 6)) }); if (M.bank.length > 300) M.bank.shift(); save(); i.value = ''; document.getElementById('wd-bank').innerHTML = bankHtml(bankOf(e.id)); });
  }
  async function episode(sh, id, at) {
    const route = location.hash;
    set(`<div class="wd"><p class="mut" role="status">${L('بنفتح الحلقة…', 'Opening the episode…', 'পর্ব খোলা হচ্ছে…', 'एपिसोड खोल रहे हैं…')}</p></div>`);
    let r; try { r = await episodes(sh); } catch { return go('world/' + sh.s); }
    if (location.hash !== route) return;
    const e = r.list.find((x) => x.id === id); if (!e) return go('world/' + sh.s);
    player(sh, e); if (at != null) { M.pos[e.id] = +at || 0; const s = () => { au.currentTime = +at || 0; }; if (au.readyState >= 1) s(); else au.addEventListener('loadedmetadata', s, { once: true }); }
  }
  function bank() { set(`<div class="wd" data-wd-page>${back('#world', title())}<h1>${L('عباراتي المحفوظة', 'My saved phrases', 'আমার সংরক্ষিত বাক্যাংশ', 'मेरे सहेजे वाक्यांश')}</h1>${bankHtml(bankOf(), true) || `<p>${L('احفظ أول عبارة من أي حلقة، وهتلاقيها هنا وتقدر تسمعها في مكانها.', 'Save a phrase from any episode. It appears here, and you can hear it in place.', 'যেকোনো পর্ব থেকে বাক্যাংশ রাখুন। এখানে পাবেন, জায়গামতো শুনতেও পারবেন।', 'किसी भी एपिसोड से वाक्यांश सहेजें। यहाँ मिलेगा और वहीं से सुन सकेंगे।')}</p>`}</div>`); }

  document.addEventListener('click', (ev) => {
    const b = ev.target.closest?.('[data-wd],[data-wd-lv]'); if (!b || !b.closest('[data-wd-page]')) return;
    if (b.dataset.wdLv != null) { M.lv = b.dataset.wdLv; save(); return keepY(hub); }
    const a = b.dataset.wd, i = +b.dataset.i;
    if (a === 'more') { shown += 50; document.getElementById('wd-rows').innerHTML = rows(SH.sh, SH.list); return; }
    if (a === 'bankdel') { M.bank.splice(i, 1); save(); return E && document.getElementById('wd-bank') ? void (document.getElementById('wd-bank').innerHTML = bankHtml(bankOf(E.id))) : keepY(bank); }
    if (a === 'bankplay') { const x = M.bank[i]; if (E && E.id === x.id) { shadowOff(); au.currentTime = x.at; stopAt = x.at + 10; return void go2(); } return go(`world/${x.s}/${x.id}/${x.at}`); }
    if (!E) return;
    if (a === 'play') { if (gap) { shadowOff(); return; } stopAt = shadow ? stopAt : 0; if (au.paused) { au.playbackRate = M.rate; go2(); } else au.pause(); return; }
    if (a === 'back') { shadowOff(); stopAt = 0; au.currentTime = Math.max(0, au.currentTime - 5); return; }
    if (a === 'fwd') { shadowOff(); stopAt = 0; au.currentTime += 15; return; }
    if (a === 'rate') { M.rate = +b.dataset.r; au.playbackRate = M.rate; save(); document.querySelectorAll('[data-wd=rate]').forEach((x) => x.setAttribute('aria-pressed', +x.dataset.r === M.rate)); return; }
    if (a === 'miss') { const t = Math.max(0, Math.floor(au.currentTime) - 5), m = M.miss[E.id] || (M.miss[E.id] = []); if (!m.some((x) => Math.abs(x - t) < 4)) { m.push(t); m.sort((x, y) => x - y); } const k = Object.keys(M.miss); if (k.length > 60) delete M.miss[k[0]]; save(); missed(); hint(L(`اتحفظت عند ${mmss(t)}. كمّل، وهترجع لها بعدين.`, `Saved at ${mmss(t)}. Keep going; come back to it later.`, `${mmss(t)}-এ রাখা হলো। শুনতে থাকুন, পরে ফিরবেন।`, `${mmss(t)} पर सहेजा। सुनते रहें, बाद में लौटें।`)); return; }
    if (a === 'replay') { shadowOff(); const t = (M.miss[E.id] || [])[i]; au.playbackRate = .75; au.currentTime = t; stopAt = t + 7; return void go2(); }
    if (a === 'got') { M.miss[E.id].splice(i, 1); if (!M.miss[E.id].length) delete M.miss[E.id]; save(); return missed(); }
    if (a === 'shadow') { if (shadow) return shadowOff(); shadow = true; b.setAttribute('aria-pressed', 'true'); au.playbackRate = Math.min(M.rate, 1); hint(L('اسمع…', 'Listen…', 'শুনুন…', 'सुनिए…')); return piece(au.currentTime); }
    if (a === 'talk') { shadowOff(); au.pause(); let n = 30; b.disabled = true; const t0 = b.textContent, iv = setInterval(() => { if (!b.isConnected) return clearInterval(iv); b.textContent = String(--n); if (n <= 0) { clearInterval(iv); b.disabled = false; b.textContent = t0; toast(L('برافو. اتكلمت نص دقيقة كاملة.', 'Well done. That was a full half minute.', 'দারুণ। পুরো আধা মিনিট বলেছেন।', 'शाबाश। पूरा आधा मिनट बोले।')); } }, 1000); }
  });
  const missed = () => { const d = document.getElementById('wd-missed'); if (d) d.innerHTML = missHtml(); };
  function shadowOff() { if (!shadow && !gap) return; shadow = false; clearTimeout(gap); gap = 0; stopAt = 0; au.pause(); hint(''); document.querySelector('[data-wd=shadow]')?.setAttribute('aria-pressed', 'false'); }

  V.world = (s, id, at) => {
    if (!s) { halt(); E = null; return hub(); }
    if (s === 'bank') { halt(); E = null; return bank(); }
    const sh = SHOWS.find((x) => x.s === s && x.id); if (!sh) return go('world');
    if (!id) { halt(); E = null; return show(sh); }
    return episode(sh, id, at);
  };
  V.worldCard = () => `<a class="card next mb" href="#world" style="display:block;text-decoration:none"><h2 style="margin:4px 0">🌍 ${title()}</h2><div>${L('BBC وSpotlight وCulips وغيرهم: حلقات حقيقية حسب مستواك، مع تدريب على اللي ما فهمتهوش.', 'BBC, Spotlight, Culips and more: real episodes for your level, with practice on what you missed.', 'BBC, Spotlight, Culips ও আরও: আপনার লেভেলের আসল পর্ব, আর যা বোঝেননি তার অনুশীলন।', 'BBC, Spotlight, Culips और अन्य: आपके स्तर के असली एपिसोड, और जो छूटा उसका अभ्यास।')}</div></a>`;
  if (/^#(world|listen)(\/|$)/.test(location.hash) && S.ready) render();
})();
