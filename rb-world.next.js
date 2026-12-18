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
    { s: 'easy-english', id: 1742967932, tr: [/^https:\/\/www\.bbc\.co\.uk\/learningenglish\/english\/features\/[\w-]+\/[\w-]+/i], lv: ['A1', 'A2'], n: 'Learning Easy English', by: 'BBC Learning English', site: 'https://www.bbc.co.uk/learningenglish', d: () => L('محادثات قصيرة وسهلة عن الحياة اليومية.', 'Short, easy conversations about everyday life.', 'দৈনন্দিন জীবন নিয়ে ছোট, সহজ আলাপ।', 'रोज़मर्रा की छोटी, आसान बातचीत।') },
    { s: 'spotlight', id: 1461661420, frame: true, tr: [/^https:\/\/(?:www\.)?spotlightenglish\.com\/[\w-]+\/[\w-]+/i], lv: ['A1', 'A2'], n: 'Spotlight English', by: 'Spotlight', site: 'https://spotlightenglish.com/', d: () => L('قصص ومعلومات بكلام بطيء وواضح.', 'Stories and facts in slow, clear English.', 'ধীর ও স্পষ্ট ইংরেজিতে গল্প ও তথ্য।', 'धीमी, साफ़ अंग्रेज़ी में कहानियाँ और जानकारी।') },
    { s: 'easy-stories', id: 1448201565, frame: true, tr: [/^https:\/\/(?:www\.)?easystoriesinenglish\.com\/(?!support\b)[\w-]+/i], lv: ['A2', 'B1'], n: 'Easy Stories in English', by: 'Ariel Goodbody', site: 'https://www.easystoriesinenglish.com/', d: () => L('قصة في كل حلقة، وشرح الكلمات الصعبة قبلها.', 'A story each time, with the hard words explained first.', 'প্রতি পর্বে একটি গল্প, আগে কঠিন শব্দের ব্যাখ্যা।', 'हर एपिसोड में एक कहानी, पहले मुश्किल शब्द समझाए जाते हैं।') },
    { s: 'culips', id: 279999557, lv: ['A2', 'B1'], n: 'Culips', by: 'Culips English Podcast', site: 'https://culips.com/', d: () => L('كلام طبيعي وتعبيرات بيستخدموها كل يوم.', 'Natural talk and the expressions people use daily.', 'স্বাভাবিক কথাবার্তা ও প্রতিদিনের প্রকাশভঙ্গি।', 'स्वाभाविक बातचीत और रोज़ के वाक्यांश।') },
    { s: '6-minute', id: 262026947, tr: [/^https:\/\/www\.bbc\.co\.uk\/learningenglish\/english\/features\/[\w-]+\/[\w-]+/i], lv: ['B1'], n: '6 Minute English', by: 'BBC Learning English', site: 'https://www.bbc.co.uk/learningenglish', d: () => L('موضوع وكلمات جديدة في ست دقايق.', 'One topic and new words in six minutes.', 'ছয় মিনিটে একটি বিষয় ও নতুন শব্দ।', 'छह मिनट में एक विषय और नए शब्द।') },
    { s: 'all-ears', id: 751574016, lv: ['B1', 'B2'], promo: true /* its episode texts are only adverts */, n: 'All Ears English', by: 'All Ears English', site: 'https://www.allearsenglish.com/', d: () => L('إنجليزي أمريكي للشغل والسفر والعلاقات.', 'American English for work, travel and people.', 'কাজ, ভ্রমণ ও সম্পর্কের জন্য আমেরিকান ইংরেজি।', 'काम, यात्रा और रिश्तों के लिए अमेरिकी अंग्रेज़ी।') },
    { s: 'luke', id: 312059190, tr: [/^https:\/\/(?:www\.)?teacherluke\.co\.uk\/wp-content\/uploads\/\S+\.pdf/i, /^https:\/\/(?:www\.)?teacherluke\.co\.uk\/20\d\d\/\d\d\/\d\d\/\S+/i], lv: ['B1', 'B2'], n: 'Luke’s English Podcast', by: 'Luke Thompson', site: 'https://teacherluke.co.uk/', d: () => L('مدرّس بريطاني، حلقات طويلة وفيها ضحك.', 'A British teacher: long episodes, and funny.', 'একজন ব্রিটিশ শিক্ষক: লম্বা ও মজার পর্ব।', 'एक ब्रिटिश शिक्षक: लंबे और मज़ेदार एपिसोड।') },
    { s: 'curious-minds', id: 1489301603, tr: [/^https:\/\/(?:www\.)?leonardoenglish\.com\/podcasts\/[\w-]+/i], trPaid: true, lv: ['B2'], n: 'English Learning for Curious Minds', by: 'Leonardo English', site: 'https://www.leonardoenglish.com/', d: () => L('حكايات من التاريخ والعلم بصوت واضح.', 'True stories from history and science, clearly told.', 'ইতিহাস ও বিজ্ঞানের সত্য গল্প, স্পষ্ট কণ্ঠে।', 'इतिहास और विज्ञान की सच्ची कहानियाँ, साफ़ आवाज़ में।') },
    { s: 'american-life', id: 201671138, lv: ['C1'], n: 'This American Life', by: 'This American Life', site: 'https://www.thisamericanlife.org/', d: () => L('قصص صحفية حقيقية بسرعة طبيعية. بعضها للكبار.', 'Real reporting at natural speed. Some is for adults.', 'স্বাভাবিক গতিতে সত্য সাংবাদিক গল্প। কিছু বড়দের জন্য।', 'असली रफ़्तार में सच्ची पत्रकारिता। कुछ वयस्कों के लिए।') },
    { s: 'ted', link: 'https://www.ted.com/talks', lv: ['B2', 'C1'], n: 'TED Talks', by: 'TED', d: () => L('محاضرات بالنص والترجمة، على موقع TED نفسه.', 'Talks with transcripts and subtitles, on TED’s own site.', 'TED-এর নিজের সাইটে বক্তৃতা, লেখা ও সাবটাইটেলসহ।', 'TED की अपनी साइट पर भाषण, टेक्स्ट और सबटाइटल के साथ।') }];
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
  // the section picture (also on its card in the library)
  const ART = 'rb-world-listening.webp';
  const artAlt = () => L('متعلّمة لابسة سماعات وبتسمع، وحواليها كرة أرضية وراديو وميكروفون وموبايل', 'A learner with headphones listening, with a globe, a radio, a microphone and a phone around her', 'হেডফোন পরে শুনছে এক শিক্ষার্থী, চারপাশে গ্লোব, রেডিও, মাইক্রোফোন ও ফোন', 'हेडफ़ोन लगाकर सुनती एक विद्यार्थी, चारों ओर ग्लोब, रेडियो, माइक्रोफ़ोन और फ़ोन');

  const KEY = 'rb_world_v1';
  const M = Object.assign({ heard: {}, miss: {}, pos: {}, bank: [], sum: {}, rate: 1, lv: '', pl: 5, shrec: false }, ls.get(KEY, {}));
  const save = () => ls.set(KEY, M);
  const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const mmss = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };

  /* ---------- live episode list ---------- */
  const cache = {};
  /* the owner's own words about the episode, without the promotion around them: links, apps, ad-free offers,
     transcripts, quizzes, reviews, chapter lists. Promotion before the story is skipped; promotion after it ends the text.
     Some shows (All Ears English) write only promotion: then nothing is shown rather than an advert. */
  const LINK = /(?:https?:\/\/|www\.)\S+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\b[\w-]+(?:\.[\w-]+)*\.(?:com|co\.uk|org|net|fm|io|ly|me|app|to|tv|uk|info|link)\b(?:\/\S*)?/gi;
  const PROMO = /‹link›|without adverts|ad[- ]free|\badverts?\b|\bsponsor|patreon|subscri|sign up|newsletter|your support|support (?:us|the show|this show|our work|the podcast)|become an? (?:[\w’'-]+ ){0,4}(?:member|partner|patron|supporter)|membership|\bpremium\b|bonus episodes|free (?:english[- ]level )?(?:trial|quiz|worksheet|pdf|e-?book|guide|lessons?|course)|level quiz|worksheet|(?:full|pdf|interactive|episode) transcript|transcripts? (?:and|is|are|here|for)|download (?:our|the)|our app\b|\bin the [\w ]{1,20} app\b|video version|try our other|our other (?:podcasts?|shows?)|\bpodcast:|follow (?:us|button|the show)|leave (?:us )?a review|find us on|join (?:us|our)\b|get (?:episodes|a copy|access|the video|more from this|the free|your free)|\bgo to\b|\bvisit\b|check out|\bclick\b|learn more (?:at|about your)|ad choices|holiday gift|gift (?:subscription|card)|discount|promo code|coupon|hosted on|privacy policy|% off|send (?:us )?your (?:english )?question|do you love|want to know your english level|take our\b/i;
  const NOTES = /^(?:new )?vocabulary\b|^level\s*:|^transcript|^timestamps?\b|^chapters?\b|^(?:episode|show) notes|^credits?\b|^music\b|^\(?\d{1,2}:\d{2}/i;
  const clean = (s) => {
    const lines = String(s || '').replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').replace(/<(?:br|\/p|\/li|\/div|\/h\d)[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&rsquo;/g, '’').replace(LINK, ' ‹link› ')
      .split(/\n+/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
    let out = '';
    const done = () => out.replace(/\s+/g, ' ').trim();
    for (const line of lines) {
      let first = true;
      for (const raw of line.match(/[^.!?…]+(?:[.!?…]+["'”’)\]]*|$)/g) || []) {
        const x = raw.trim(); if (!x) continue;
        const sentence = /[.!?…]["'”’)\]]*$/.test(x);                 // a heading, a list item or a link line has no full stop
        if (PROMO.test(x) || NOTES.test(x) || !sentence) { if (out) return done(); continue; }
        if (out.length + x.length > 340) return done() || x.slice(0, 300).replace(/\s+\S*$/, '') + '…';
        out += (out && first ? ' ' : '') + raw; first = false;
      }
    }
    return done();
  };
  const blurb = (desc, short) => { const t = clean(desc) || clean(short); return t.length >= 30 ? t : ''; };
  // the episode's full text stays on its owner's site: take the owner's own link to it from the description (only their domain)
  const urlsIn = (s) => (String(s || '').replace(/[\u200B-\u200D\u2060\uFEFF]/g, '').match(/(?:https?:\/\/)?(?:www\.)?[\w-]+(?:\.[\w-]+)*\.(?:com|co\.uk|org)\/[^\s<>"'()\]]*/gi) || [])
    .map((u) => 'https://' + u.replace(/^https?:\/\//i, '').replace(/[.,;:!?…]+$/, ''));
  const textLink = (sh, desc) => { if (!sh.tr) return ''; const l = urlsIn(desc); for (const re of sh.tr) { const u = l.find((x) => re.test(x)); if (u) return u.length < 400 ? u : ''; } return ''; };
  const APPLE = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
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
  // cover pictures come from the same Apple directory, shown next to a link to the owner; they are never copied here
  const safeArt = (u) => (/^https:\/\/[\w.-]+\.mzstatic\.com\//.test(String(u || '')) ? String(u) : '');
  const pic = (u, cls = '', alt = '') => (safeArt(u) ? `<img class="wd-i ${cls}" src="${esc(safeArt(u))}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : `<span class="wd-i ${cls} no" aria-hidden="true">♪</span>`);
  let covers = null;
  const loadCovers = () => covers || (covers = fetch('https://itunes.apple.com/lookup?entity=podcast&id=' + SHOWS.filter((x) => x.id).map((x) => x.id).join(',')).then((x) => x.json())
    .then((j) => { for (const x of j.results || []) { const s = SHOWS.find((y) => y.id === x.collectionId); if (s) s.art = x.artworkUrl600 || x.artworkUrl100; } }).catch(() => { covers = null; }));
  const episodes = (sh) => cache[sh.s] || (cache[sh.s] = lookup(sh.id).then((j) => {
    const all = j.results || [], head = all.find((x) => x.kind === 'podcast') || {};
    const list = all.filter((x) => /Episode/i.test(x.kind || x.wrapperType) && x.episodeUrl && x.trackId).map((x) => ({
      id: String(x.trackId), t: String(x.trackName || ''), url: String(x.episodeUrl).replace(/^http:/, 'https:').replace('/proto/http/', '/proto/https/')   /* BBC: ask its server for the secure copy */, sec: (x.trackTimeMillis || 0) / 1000,
      date: x.releaseDate, page: /^https:\/\//.test(x.trackViewUrl || '') ? x.trackViewUrl : '', art: x.artworkUrl600 || x.artworkUrl160 || head.artworkUrl600, info: sh.promo ? '' : blurb(x.description, x.shortDescription), tr: textLink(sh, x.description) }))
      .filter((x) => /^https:/.test(x.url)).sort((a, b) => new Date(b.date) - new Date(a.date));
    if (!list.length) throw new Error('empty');
    if (!sh.art) sh.art = head.artworkUrl600;
    return { total: head.trackCount || list.length, list };
  }).catch((e) => { delete cache[sh.s]; throw e; }));

  /* ---------- sound ---------- */
  const au = new Audio(); au.preload = 'metadata';
  let E = null, stopAt = 0, shadow = false, gap = 0, lastSave = 0, stuck = 0, shTok = 0, pieceAt = 0;
  const halt = () => { shadowOff(); clearTimeout(stuck); try { selfStop(); } catch {} stopAt = 0; au.pause(); };
  const go2 = () => {
    if (typeof stopSpeech === 'function') stopSpeech();
    clearTimeout(stuck);
    if (au.readyState < 3) {                                   // say that it is loading, and offer Apple's player if it takes too long
      loading(true);
      stuck = setTimeout(() => { if (E && !E.alt && (au.paused || au.readyState < 3)) loading('slow'); }, 9000);
    }
    return au.play()?.catch((e) => {
      if (e.name === 'AbortError' || E?.alt || au.error) return;   // an error event offers Apple's player
      loading(false);
      toast(L('الحلقة ما اشتغلتش. جرّب تاني أو افتحها من موقعها.', 'The episode did not play. Try again, or open it on its own site.', 'পর্বটি চলেনি। আবার চেষ্টা করুন বা মূল সাইটে খুলুন।', 'एपिसोड नहीं चला। फिर कोशिश करें या मूल साइट पर खोलें।'));
    });
  };
  function loading(st) {
    const b = document.getElementById('wd-load'); if (!b) return;
    b.innerHTML = !st ? '' : st === 'slow'
      ? `${L('الحلقة بتحمّل ببطء.', 'The episode is loading slowly.', 'পর্বটি ধীরে লোড হচ্ছে।', 'एपिसोड धीरे लोड हो रहा है।')} <button type="button" class="wd-lnk" data-wd="alt">${L('اسمعها في مشغّل Apple', 'Hear it in Apple’s player', 'Apple-এর প্লেয়ারে শুনুন', 'Apple के प्लेयर में सुनें')}</button>`
      : L('بنحمّل الحلقة…', 'Loading the episode…', 'পর্ব লোড হচ্ছে…', 'एपिसोड लोड हो रहा है…');
  }
  au.addEventListener('playing', () => { clearTimeout(stuck); loading(false); });

  /* «كرّر ورايا»: a short piece plays and stops, the learner says it out loud; with «سجّلني» the turn is recorded and played back
     before the next piece (the recording is never kept or sent). The piece is 3, 5 or 8 seconds. */
  const PLS = [3, 5, 8];
  const plen = () => (PLS.includes(M.pl) ? M.pl : 5);
  function piece(from) { pieceAt = Math.max(0, from); au.currentTime = pieceAt; stopAt = pieceAt + plen(); shSay('listen'); go2(); }
  const SAY = {
    listen: () => L('اسمع…', 'Listen…', 'শুনুন…', 'सुनिए…'),
    turn: () => L('دورك. قول اللي سمعته بصوت عالي.', 'Your turn. Say what you heard, out loud.', 'আপনার পালা। যা শুনলেন জোরে বলুন।', 'आपकी बारी। जो सुना, ज़ोर से बोलिए।'),
    rec: () => '🎙 ' + L('دورك. قولها دلوقتي، بنسجّلك…', 'Your turn. Say it now, recording…', 'আপনার পালা। এখন বলুন, রেকর্ড হচ্ছে…', 'आपकी बारी। अब बोलिए, रिकॉर्ड हो रहा है…'),
    me: () => '🔁 ' + L('اسمع نفسك…', 'Hear yourself…', 'নিজেকে শুনুন…', 'ख़ुद को सुनिए…') };
  const shSay = (k) => hint(SAY[k] ? SAY[k]() : '', k);
  async function yourTurn(end) {
    const tok = ++shTok, wait = (plen() / (au.playbackRate || 1) + 1.5) * 1000;
    const pause = () => { shSay('turn'); gap = setTimeout(() => { if (tok === shTok && shadow) piece(end); }, wait); };
    if (!M.shrec || !canRec()) return pause();
    let blob = null;
    try { shSay('rec'); blob = await recordFor(wait); }
    catch {
      if (tok !== shTok || !shadow) return;
      M.shrec = false; save(); shDraw();
      toast(L('الميكروفون مش متاح، فهنكمّل من غير تسجيل.', 'The microphone is not available, so we will go on without recording.', 'মাইক্রোফোন পাওয়া যাচ্ছে না, তাই রেকর্ড ছাড়াই চলবে।', 'माइक्रोफ़ोन उपलब्ध नहीं है, इसलिए बिना रिकॉर्डिंग के आगे बढ़ेंगे।'));
      return pause();
    }
    if (tok !== shTok || !shadow) return;
    if (blob) { shSay('me'); await playBlob(blob); if (tok !== shTok || !shadow) return; }
    piece(end);
  }
  function shCancel() { shTok++; clearTimeout(gap); gap = 0; stopAt = 0; recStop(); playStop(); }
  const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let mic = null, mr = null, actx = null, src = null;
  const ctx = () => { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch { actx = null; } return actx; };
  async function recordFor(ms) {
    mic = mic || await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    return new Promise((ok, no) => {
      let r; try { r = new MediaRecorder(mic); } catch (err) { micOff(); return no(err); }
      const parts = []; mr = r;
      r.ondataavailable = (ev) => { if (ev.data && ev.data.size) parts.push(ev.data); };
      r.onstop = () => { if (mr === r) mr = null; micOff(); ok(parts.length ? new Blob(parts, { type: r.mimeType || parts[0].type }) : null); };
      r.onerror = (ev) => { if (mr === r) mr = null; micOff(); no(ev.error || ev); };
      r.start();
      setTimeout(() => { if (r.state !== 'inactive') r.stop(); }, ms);
    });
  }
  function recStop() { try { if (mr && mr.state !== 'inactive') mr.stop(); } catch {} }
  function micOff() { if (mic) { mic.getTracks().forEach((t) => t.stop()); mic = null; } }   // the phone's microphone light goes off between turns
  async function playBlob(blob) {
    const c = ctx(); if (!c) return;
    try {
      const buf = await c.decodeAudioData(await blob.arrayBuffer());
      await new Promise((ok) => { playStop(); const s = c.createBufferSource(); src = s; s.buffer = buf; s.connect(c.destination); s.onended = () => { if (src === s) src = null; ok(); }; s.start(); });
    } catch { /* the recording could not be read: go on */ }
  }
  function playStop() { const s = src; src = null; if (s) { try { s.stop(); } catch {} try { s.onended?.(); } catch {} } }
  function shDraw() {
    const p = document.getElementById('wd-shp'); if (p) p.hidden = !shadow;
    document.querySelector('[data-wd=shadow]')?.setAttribute('aria-pressed', String(shadow));
    document.querySelectorAll('[data-wd=pl]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.n === plen())));
    document.querySelector('[data-wd=shrec]')?.setAttribute('aria-pressed', String(!!M.shrec));
  }

  au.addEventListener('timeupdate', () => {
    if (!E) return; const t = au.currentTime;
    if (stopAt && t >= stopAt) {
      const end = stopAt; au.pause(); stopAt = 0;
      if (shadow) yourTurn(end);
    }
    const s = document.getElementById('wd-seek'), n = document.getElementById('wd-now'), n2 = document.getElementById('wd-now2');
    if (s && !s.matches(':active')) s.value = t; if (n) n.textContent = mmss(t); if (n2) n2.textContent = mmss(t);
    if (Date.now() - lastSave > 5000) { lastSave = Date.now(); M.pos[E.id] = Math.floor(t); const k = Object.keys(M.pos); if (k.length > 60) delete M.pos[k[0]]; if (t > 60 || t > E.sec * .5) heardToday(); save(); }
  });
  for (const ev of ['play', 'pause', 'ended']) au.addEventListener(ev, () => { for (const b of document.querySelectorAll('[data-wd=play]')) { b.textContent = au.paused ? '▶' : '❚❚'; b.setAttribute('aria-label', au.paused ? L('شغّل', 'Play', 'চালান', 'चलाएँ') : L('وقّف', 'Pause', 'থামান', 'रोकें')); } });
  au.addEventListener('ended', () => { if (E) { delete M.pos[E.id]; heardToday(); save(); window.rbStats?.done?.('world/' + E.sh.s, E.t); } });
  au.addEventListener('loadedmetadata', () => { const s = document.getElementById('wd-seek'), n = document.getElementById('wd-len'); if (isFinite(au.duration)) { if (s) s.max = au.duration; if (n) n.textContent = mmss(au.duration); } });
  /* if an owner's server refuses to play here (some networks, some blockers), the same episode opens in Apple Podcasts'
     free official player inside the page. Our training buttons cannot steer Apple's player, so they step aside and say why;
     recording, phrases, the summary and a hand-ticked «سمعتها النهارده» keep working. The learner can also ask for it. */
  au.addEventListener('error', () => { if (E && !E.alt && au.getAttribute('src')) altMode(true, 'error'); });
  function altMode(on, why) {
    if (!E) return;
    E.alt = !!on; E.altWhy = why;
    document.querySelector('.wd-p')?.classList.toggle('wd-off', !!on);
    document.getElementById('wd-missbox')?.toggleAttribute('hidden', !!on);
    const tick = document.getElementById('wd-tick'); if (tick) tick.hidden = !on;
    const box = document.getElementById('wd-alt'); if (!box) return;
    if (!on) { box.innerHTML = ''; return; }
    shadowOff(); clearTimeout(stuck); loading(false); au.pause();
    box.innerHTML = `<p class="wd-why">${why === 'manual'
      ? L('دي نفس الحلقة في مشغّل Apple Podcasts الرسمي. ببلاش ومن غير حساب.', 'Here is the same episode in Apple Podcasts’ official player. Free, no account needed.', 'Apple Podcasts-এর অফিসিয়াল প্লেয়ারে একই পর্ব। বিনামূল্যে, অ্যাকাউন্ট লাগবে না।', 'Apple Podcasts के आधिकारिक प्लेयर में वही एपिसोड। मुफ़्त, बिना खाते के।')
      : L('الحلقة دي مش بتشتغل في مشغّلنا على جهازك، فدي هي في مشغّل Apple Podcasts الرسمي. ببلاش ومن غير حساب.', 'This episode will not play in our player on your device, so here it is in Apple Podcasts’ official player. Free, no account needed.', 'এই পর্বটি আপনার ডিভাইসে আমাদের প্লেয়ারে চলছে না, তাই Apple Podcasts-এর অফিসিয়াল প্লেয়ারে দেওয়া হলো। বিনামূল্যে, অ্যাকাউন্ট লাগবে না।', 'यह एपिसोड आपके डिवाइस पर हमारे प्लेयर में नहीं चल रहा, इसलिए यह Apple Podcasts के आधिकारिक प्लेयर में है। मुफ़्त, बिना खाते के।')}</p>
<iframe title="${esc(E.t)}" src="https://embed.podcasts.apple.com/us/podcast/id${E.sh.id}?i=${E.id}" height="175" allow="autoplay *; encrypted-media *; fullscreen *" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"></iframe>
<p class="wd-why sm">${L('السرعة و«كرّر ورايا» و«دي ما فهمتهاش» بتشتغل في مشغّلنا بس. علّم «سمعتها النهارده» تحت بإيدك.', 'Speed, “Repeat after it” and “I missed that” work only in our player. Tick “I listened today” below yourself.', 'গতি, “পিছু পিছু বলুন” ও “এটা বুঝিনি” শুধু আমাদের প্লেয়ারে চলে। নিচে “আজ শুনেছি” নিজে টিক দিন।', 'स्पीड, “पीछे-पीछे बोलें” और “यह समझ नहीं आया” सिर्फ़ हमारे प्लेयर में चलते हैं। नीचे “आज सुना” ख़ुद टिक करें।')}</p>
<button type="button" class="wd-lnk" data-wd="retry">↻ ${L('جرّب مشغّلنا تاني', 'Try our player again', 'আমাদের প্লেয়ারে আবার চেষ্টা করুন', 'हमारे प्लेयर में फिर कोशिश करें')}</button>`;
  }
  const hint = (t, st = '') => { const h = document.getElementById('wd-hint'); if (h) { h.textContent = t; h.dataset.s = st; } };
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
#wd-hint[data-s=turn],#wd-hint[data-s=rec]{width:fit-content;max-width:100%;margin:10px auto 0;background:#ffb98f;color:#1e3433;border-radius:12px;padding:8px 14px;font-weight:700}#wd-hint[data-s=me]{color:#fff;font-weight:700}
.wd-s{margin:22px 0}.wd-s h2{margin:0 0 4px}.wd-7{display:flex;gap:7px;direction:ltr;margin:10px 0}.wd-7 i{flex:1;max-width:46px;aspect-ratio:1;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;font:700 14px var(--fe);color:var(--mut)}.wd-7 i.on{background:var(--pri);border-color:var(--pri);color:#fff}
.wd-m{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;direction:ltr}.wd-m span{display:inline-flex;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--card)}.wd-m button{min-height:44px;border:0;background:none;color:var(--ink);padding:0 12px;font:600 15px var(--fe);cursor:pointer}.wd-m button+button{border-left:1px solid var(--line);color:var(--ok)}
.wd-a{display:flex;gap:8px;margin-top:10px}.wd-a input{flex:1;min-width:0;min-height:48px;direction:ltr;font-size:16px}
.wd-i{flex:none;width:72px;height:72px;border-radius:14px;object-fit:cover;background:var(--soft);display:grid;place-items:center;color:var(--mut);font-size:24px}.wd-i.cover{width:100%;height:auto;aspect-ratio:1;border-radius:12px;margin-bottom:8px;font-size:40px}.wd-i.head{width:92px;height:92px}.wd-i.play{width:84px;height:84px}
:root .wd .wd-l .ep{min-height:92px;align-items:center}.wd-l b small{display:block;font:400 14px/1.45 var(--fe);color:var(--mut);margin-top:2px}.wd-more{width:100%;min-height:52px}
.wd-h,.wd-ph{display:flex;gap:14px;align-items:center}.wd-h{margin:12px 0 4px}.wd-h h1{margin:0}.wd-h>div,.wd-ph>div{flex:1;min-width:0}.wd-ph{direction:ltr}.wd-ph p{text-align:left}
.wd .wd-g{grid-template-columns:repeat(auto-fill,minmax(min(46%,200px),1fr))}.wd .wd-c{padding:12px}.wd-c b{font-size:16px}
.wd-start{text-align:left;font-weight:600}.wd-rec{width:100%;min-height:58px;font-size:17px;margin:6px 0}#wd-tip p{background:var(--soft);border-radius:14px;padding:12px 14px;margin:8px 0}
.wd-v2 li{display:flex;align-items:center;gap:10px;min-height:56px}.wd .wd-v2 span{flex:1;text-align:start;color:var(--ink);font-size:15px}
.wd-w{margin-top:10px}.wd-w summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600;color:var(--pri)}.wd-w textarea{width:100%;font-size:16px;text-align:left}
.wd-o{background:var(--soft);border-radius:16px;padding:14px 16px;margin-top:14px}.wd-o h3{margin:0 0 6px}.wd-o .en{text-align:left}
.wd button:focus-visible,.wd a:focus-visible{outline:3px solid var(--pri2);outline-offset:2px}
.wd-p.wd-off .wd-live{display:none}#wd-alt iframe{display:block;width:100%;height:175px;border:0;border-radius:14px;margin:12px 0 4px;background:#fffaf2}
.wd-p .wd-why{color:#d5e5e0;font-size:15px;line-height:1.6;margin:12px 0 0}.wd-p .wd-why.sm{font-size:13.5px;margin-top:6px}
.wd-lnk{background:none;border:0;color:#ffb98f;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;min-height:44px;padding:0 4px}
#wd-load{min-height:1.4em;text-align:center;font-size:14px;color:#d5e5e0;margin-top:4px}
.wd-shp{margin-top:12px;border-top:1px solid #3c5654;padding-top:10px}.wd-shp[hidden]{display:none}.wd-p .wd-shp p{margin:0 0 4px;text-align:center;line-height:1.6}
.wd-shp .wd-r{margin-top:8px}.wd-lab{align-self:center;color:#d5e5e0;font-size:14px;margin-inline-end:2px}.wd-p .wd-shp .wd-more{margin-top:10px;font-size:13.5px}.wd-shp .wd-more a{color:#ffdcc4}
.wd-hero{margin:10px 0 8px;border-radius:20px;overflow:hidden;aspect-ratio:16/9;background:var(--soft)}.wd-hero img{width:100%;height:100%;object-fit:cover;display:block}
.wd-diff{background:var(--soft);border-radius:14px;padding:10px 14px;font-size:15px;line-height:1.7}#wd-tick{margin-top:4px}.wd-trbtn{margin-bottom:8px}#wd-trbox{margin:6px 0 10px;scroll-margin-top:64px}.wd-frame{display:block;width:100%;height:min(70vh,640px);border:1px solid var(--line);border-radius:14px;background:#fff}.wd-mini{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:10px;direction:ltr;background:var(--night);color:#fffaf2;border-radius:14px;padding:8px 12px;margin-bottom:8px}.wd-mini button{width:44px;height:44px;border-radius:50%;border:1px solid #6f8b87;background:transparent;color:#fffaf2;font:700 14px var(--fe);cursor:pointer}.wd-mini .big{background:#ffb98f;border:0;color:#1e3433}.wd-mini span{margin-inline-start:auto;font-variant-numeric:tabular-nums}.wd-tr .btn{display:inline-block;min-height:48px;max-width:100%;text-align:center;line-height:1.5;padding-block:12px;white-space:normal}.wd-tr p{margin:8px 0 0}`;
  document.head.appendChild(css);

  /* ---------- pages ---------- */
  const back = (h, t) => `<a class="sm" href="${h}">← ${t}</a>`;
  const title = () => L('بودكاست العالم', 'World podcasts', 'বিশ্বের পডকাস্ট', 'दुनिया के पॉडकास्ट');
  const seven = (id) => { const n = (M.heard[id] || []).length; return Array.from({ length: 7 }, (_, i) => `<i class="${i < n ? 'on' : ''}">${i < n ? '✓' : i + 1}</i>`).join(''); };
  function hub() {
    const f = M.lv, list = SHOWS.filter((x) => !f || x.lv.includes(f));
    set(`<div class="wd" data-wd-page>${back('#listen', L('الاستماع', 'Listening', 'শোনা', 'सुनना'))}<h1>${title()}</h1>
<div class="wd-hero"><img src="${ART}" alt="${esc(artAlt())}" width="1200" height="675" decoding="async" onerror="this.parentNode.remove()"></div>
<p class="mut">${L('حلقات حقيقية من أصحابها، وبتتجدد لوحدها. اختار مستواك وابدأ.', 'Real episodes from their makers, always up to date. Pick your level and start.', 'নির্মাতাদের আসল পর্ব, নিজে থেকেই আপডেট হয়। লেভেল বেছে শুরু করুন।', 'असली एपिसोड, सीधे बनाने वालों से, अपने आप अपडेट। स्तर चुनें और शुरू करें।')}</p>
<p class="wd-diff">🎧 ${L('ده استماع واسع: حلقات حقيقية بتعوّد ودنك على الإنجليزي الطبيعي، وفهم الفكرة العامة كفاية. عايز تدرّب لسانك جملة جملة بالنص والتقييم؟', 'This is wide listening: real episodes that get your ear used to natural English, and getting the main idea is enough. Want to train your speaking line by line, with text and a score?', 'এটা বিস্তৃত শোনা: আসল পর্ব, যা স্বাভাবিক ইংরেজিতে আপনার কান অভ্যস্ত করে; মূল ভাবটা বুঝলেই যথেষ্ট। লেখা ও স্কোরসহ লাইন ধরে বলার অনুশীলন চান?', 'यह खुला सुनना है: असली एपिसोड जो आपके कान को स्वाभाविक अंग्रेज़ी की आदत डालते हैं, और मुख्य बात समझ आना काफ़ी है। टेक्स्ट और स्कोर के साथ लाइन-दर-लाइन बोलने का अभ्यास चाहिए?')} <a href="rb-shadowing.html#practice">${L('روح للشادوينج', 'Go to Shadowing', 'শ্যাডোয়িং-এ যান', 'शैडोइंग पर जाएँ')}</a></p>
<div class="wd-f" role="group" aria-label="${L('المستوى', 'Level', 'লেভেল', 'स्तर')}"><button type="button" data-wd-lv="" aria-pressed="${!f}">${L('الكل', 'All', 'সব', 'सभी')}</button>${LV.map((x) => `<button type="button" data-wd-lv="${x}" aria-pressed="${x === f}">${x}</button>`).join('')}</div>
<div class="wd-g">${list.map((x) => `<a class="wd-c" href="${x.link || '#world/' + x.s}"${x.link ? ' target="_blank" rel="noopener"' : ''}>${x.link ? '' : `<span data-wd-cover="${x.s}">${pic(x.art, 'cover')}</span>`}<span class="wd-v">${x.lv.map((l) => `<i>${l}</i>`).join('')}</span><b>${esc(x.n)}${x.link ? ' ↗' : ''}</b><span>${x.d()}</span><small><bdi>${esc(x.by)}</bdi></small></a>`).join('')}</div>
<p class="mt"><a class="btn" href="#world/bank">★ ${L('عباراتي المحفوظة', 'My saved phrases', 'আমার সংরক্ষিত বাক্যাংশ', 'मेरे सहेजे वाक्यांश')} (${M.bank.length})</a></p>
<p class="mut xs">${L('الحلقات والصور والأوصاف ملك أصحابها، وبتيجي منهم ومن دليل Apple مباشرة من غير نسخ، وممكن يكون فيها إعلاناتهم. منصة Mr. Robinho مش تابعة لهم.', 'Episodes, pictures and descriptions belong to their owners. They come straight from them and Apple’s directory, nothing is copied, and they may carry their ads. Mr. Robinho is not affiliated with them.', 'পর্বগুলো মালিকদের, তাঁদের সার্ভার থেকেই চলে এবং বিজ্ঞাপন থাকতে পারে। Mr. Robinho তাঁদের সঙ্গে যুক্ত নয়।', 'एपिसोड उनके मालिकों के हैं, उन्हीं के सर्वर से चलते हैं और उनमें विज्ञापन हो सकते हैं। Mr. Robinho उनसे संबद्ध नहीं है।')}</p></div>`);
    loadCovers().then(() => document.querySelectorAll('[data-wd-cover]').forEach((n) => { const s = SHOWS.find((x) => x.s === n.dataset.wdCover); if (s?.art && !n.querySelector('img')) n.innerHTML = pic(s.art, 'cover'); }));
  }
  const FIRST = 5; let shown = FIRST, find = '';
  const rows = (sh, list) => { const q = find.toLowerCase(), l = list.filter((e) => !q || e.t.toLowerCase().includes(q)); return `<ul class="wd-l">${l.slice(0, shown).map((e) => { const n = (M.heard[e.id] || []).length; return `<li><a class="ep" href="#world/${sh.s}/${e.id}">${pic(e.art || sh.art)}<b>${esc(e.t)}${e.info ? `<small>${esc(e.info.length > 90 ? e.info.slice(0, 90).replace(/\s+\S*$/, '') + '…' : e.info)}</small>` : ''}</b><span>${e.sec ? mmss(e.sec) : ''}${n ? `<em>${n}/7</em>` : ''}</span></a></li>`; }).join('')}</ul>${l.length > shown ? `<button type="button" class="btn wd-more" data-wd="more">${L('حلقات أكتر', 'More episodes', 'আরও পর্ব', 'और एपिसोड')}${LANG === 'ar' ? ' <bdi class="en">More</bdi>' : ''} ↓</button>` : ''}${l.length ? '' : `<p class="mut">${L('مفيش حلقة بالاسم ده.', 'No episode with that name.', 'এই নামে কোনো পর্ব নেই।', 'इस नाम का कोई एपिसोड नहीं।')}</p>`}`; };
  async function show(sh) {
    const route = location.hash, top = `${back('#world', title())}<div class="wd-h"><span data-wd-cover="${sh.s}">${pic(sh.art, 'head', sh.n)}</span><div><h1 class="en">${esc(sh.n)}</h1><small class="mut"><bdi>${esc(sh.by)}</bdi></small></div></div><p>${sh.d()} <a href="${sh.site}" target="_blank" rel="noopener">${L('الموقع الرسمي', 'Official site', 'মূল ওয়েবসাইট', 'आधिकारिक साइट')} ↗</a></p>`;
    set(`<div class="wd" data-wd-page>${top}<p class="mut" role="status">${L('بنجيب أحدث الحلقات…', 'Getting the latest episodes…', 'সর্বশেষ পর্ব আনা হচ্ছে…', 'ताज़ा एपिसोड ला रहे हैं…')}</p></div>`);
    let r; try { r = await episodes(sh); } catch { if (location.hash === route) set(`<div class="wd" data-wd-page>${top}<p role="alert">${L('القائمة ما حمّلتش. دي أحدث حلقة من المشغّل الرسمي:', 'The list did not load. Here is the latest episode in the official player:', 'তালিকা লোড হয়নি। অফিসিয়াল প্লেয়ারে সর্বশেষ পর্ব:', 'सूची लोड नहीं हुई। आधिकारिक प्लेयर में ताज़ा एपिसोड:')}</p><iframe title="${esc(sh.n)}" src="https://embed.podcasts.apple.com/us/podcast/id${sh.id}" height="340" style="width:100%;border:0;border-radius:14px" allow="autoplay *; encrypted-media *" loading="lazy"></iframe></div>`); return; }
    if (location.hash !== route) return; shown = FIRST; find = ''; SH = { sh, list: r.list }; const c0 = pic(sh.art, 'head', sh.n);
    set(`<div class="wd" data-wd-page>${top.replace(/(data-wd-cover="[^"]*">).*?(<\/span>)(?=<div>)/, (_, a, b) => a + c0 + b)}<p class="mut sm">${L(`أحدث ${r.list.length} حلقة من ${r.total}`, `Latest ${r.list.length} of ${r.total} episodes`, `${r.total}টির মধ্যে সর্বশেষ ${r.list.length}টি পর্ব`, `${r.total} में से ताज़ा ${r.list.length} एपिसोड`)}</p><input class="inp" type="search" id="wd-find" dir="ltr" autocomplete="off" aria-label="${L('دوّر على حلقة', 'Find an episode', 'পর্ব খুঁজুন', 'एपिसोड खोजें')}" placeholder="${L('دوّر: food, travel, job…', 'Find: food, travel, job…', 'খুঁজুন: food, travel, job…', 'खोजें: food, travel, job…')}"><div id="wd-rows">${rows(sh, r.list)}</div></div>`);
    document.getElementById('wd-find').addEventListener('input', (e) => { find = e.target.value.trim(); shown = FIRST; document.getElementById('wd-rows').innerHTML = rows(sh, r.list); });
  }
  let SH = null;
  const missHtml = () => { const m = M.miss[E.id] || []; return m.length ? `<div class="wd-m">${m.map((t, i) => `<span><button type="button" data-wd="replay" data-i="${i}">▶ ${mmss(t)}</button><button type="button" data-wd="got" data-i="${i}" aria-label="${L('فهمتها', 'Got it now', 'বুঝেছি', 'समझ गया')} ${mmss(t)}">✓</button></span>`).join('')}</div>` : `<p class="mut sm">${L('لسه فاضية. اضغط الزرار وانت بتسمع.', 'Empty for now. Tap the button while you listen.', 'এখনো খালি। শুনতে শুনতে বোতাম চাপুন।', 'अभी ख़ाली है। सुनते समय बटन दबाएँ।')}</p>`; };
  const bankOf = (id) => M.bank.map((b, i) => ({ ...b, i })).filter((b) => !id || b.id === id);
  const bankHtml = (l, where) => l.length ? `<ul class="wd-l">${l.slice().reverse().map((b) => `<li style="display:flex;gap:8px;align-items:center;min-height:56px"><button type="button" class="btn sm" data-wd="bankplay" data-i="${b.i}" aria-label="${L('اسمعها في مكانها', 'Hear it in place', 'জায়গামতো শুনুন', 'वहीं सुनें')}">▶</button><b>${esc(b.p)}${where ? `<small class="mut" style="display:block;font-weight:400">${esc(b.t)}</small>` : ''}</b><button type="button" class="btn sm ghost" data-wd="bankdel" data-i="${b.i}" aria-label="${L('احذف', 'Delete', 'মুছুন', 'हटाएँ')} ${esc(b.p)}">✕</button></li>`).join('')}</ul>` : '';
  function player(sh, e) {
    if (!E || E.id !== e.id) { halt(); E = { ...e, sh }; au.src = e.url; const p = M.pos[e.id] || 0; if (p > 5) au.addEventListener('loadedmetadata', () => { if (E && E.id === e.id) au.currentTime = p; }, { once: true }); }
    au.preservesPitch = true; au.defaultPlaybackRate = au.playbackRate = M.rate;
    set(`<div class="wd" data-wd-page>${back('#world/' + sh.s, `<bdi>${esc(sh.n)}</bdi>`)}
<section class="wd-p"><div class="wd-ph">${pic(e.art || sh.art, 'play', '')}<div><h1>${esc(e.t)}</h1><p><bdi>${esc(sh.by)}</bdi></p></div></div>
<div class="wd-live"><input type="range" id="wd-seek" min="0" max="${e.sec || 600}" value="${M.pos[e.id] || 0}" step="1" aria-label="${L('مكانك في الحلقة', 'Position in the episode', 'পর্বে অবস্থান', 'एपिसोड में स्थान')}"><div class="wd-t"><span id="wd-now">${mmss(M.pos[e.id])}</span><span id="wd-len">${mmss(e.sec)}</span></div>
<div class="wd-k"><button type="button" data-wd="back" aria-label="${L('ارجع 5 ثواني', 'Back 5 seconds', '৫ সেকেন্ড পেছনে', '5 सेकंड पीछे')}">−5</button><button type="button" class="big" data-wd="play" aria-label="${L('شغّل', 'Play', 'চালান', 'चलाएँ')}">▶</button><button type="button" data-wd="fwd" aria-label="${L('قدّم 15 ثانية', 'Forward 15 seconds', '১৫ সেকেন্ড সামনে', '15 सेकंड आगे')}">+15</button></div>
<div id="wd-load" role="status"></div>
<button type="button" class="wd-miss" data-wd="miss">✋ ${L('دي ما فهمتهاش', 'I missed that', 'এটা বুঝিনি', 'यह समझ नहीं आया')}</button>
<div class="wd-r">${[.75, .85, 1, 1.15].map((r) => `<button type="button" data-wd="rate" data-r="${r}" aria-pressed="${M.rate === r}" dir="ltr">×${r}</button>`).join('')}<button type="button" data-wd="shadow" aria-pressed="${shadow}">${L('كرّر ورايا', 'Repeat after it', 'পিছু পিছু বলুন', 'पीछे-पीछे बोलें')}</button></div>
<div id="wd-hint" role="status"></div>
<div id="wd-shp" class="wd-shp"${shadow ? '' : ' hidden'}><p>${L('بيشغّل حتة صغيرة ويقف، وانت تقولها بصوت عالي زي ما سمعتها بالظبط.', 'It plays a short piece and stops; you say it out loud exactly as you heard it.', 'ছোট একটি অংশ চালিয়ে থামে; আপনি ঠিক যেমন শুনলেন তেমন জোরে বলুন।', 'यह छोटा हिस्सा चलाकर रुकता है; आप उसे ठीक वैसे ही ज़ोर से बोलें जैसे सुना।')}</p>
<div class="wd-r" role="group" aria-label="${L('طول الحتة', 'Piece length', 'অংশের দৈর্ঘ্য', 'हिस्से की लंबाई')}"><span class="wd-lab">${L('طول الحتة', 'Piece length', 'অংশের দৈর্ঘ্য', 'हिस्से की लंबाई')}</span>${PLS.map((n) => `<button type="button" data-wd="pl" data-n="${n}" aria-pressed="${plen() === n}"><bdi dir="ltr">${n}</bdi> ${L('ث', 's', 'সে', 'से')}</button>`).join('')}</div>
<div class="wd-r"><button type="button" data-wd="shagain">↺ ${L('تاني', 'Again', 'আবার', 'फिर से')}</button><button type="button" data-wd="shrec" aria-pressed="${!!M.shrec}">🎙 ${L('سجّلني', 'Record me', 'আমাকে রেকর্ড করুন', 'मुझे रिकॉर्ड करें')}</button><button type="button" data-wd="shnext">${L('اللي بعدها', 'Next', 'পরেরটি', 'अगला')} ⏭</button></div>
<p class="wd-more"><a href="rb-shadowing.html#practice">${L('عايز تمرين نطق أعمق بالنص والتقييم؟ روح لقسم الشادوينج', 'Want deeper pronunciation practice, with text and a score? Go to Shadowing', 'লেখা ও স্কোরসহ আরও গভীর উচ্চারণ অনুশীলন চান? শ্যাডোয়িং-এ যান', 'टेक्स्ट और स्कोर के साथ गहरा उच्चारण अभ्यास चाहिए? शैडोइंग पर जाएँ')}</a></p></div>
</div><div id="wd-alt"></div></section>
<section class="wd-s wd-tr"><h2>📄 ${L('نص الحلقة', 'The episode’s text', 'পর্বের লেখা', 'एपिसोड का टेक्स्ट')}</h2>${e.tr
  ? `${sh.frame ? `<button type="button" class="btn pri wd-trbtn" data-wd="trshow" aria-expanded="false">📖 ${L('اعرض النص هنا تحت الصوت', 'Show the text here, under the audio', 'লেখাটি এখানে, অডিওর নিচে দেখান', 'टेक्स्ट यहीं, ऑडियो के नीचे दिखाएँ')}</button><div id="wd-trbox" hidden></div>` : ''}<a class="btn ${sh.frame ? '' : 'pri'}" href="${esc(e.tr)}" target="_blank" rel="noopener">${L(`افتح النص الكامل على موقع <bdi>${esc(sh.by)}</bdi>`, `Open the full text on <bdi>${esc(sh.by)}</bdi>’s site`, `<bdi>${esc(sh.by)}</bdi>-এর সাইটে পুরো লেখা খুলুন`, `<bdi>${esc(sh.by)}</bdi> की साइट पर पूरा टेक्स्ट खोलें`)} ↗</a><p class="mut sm">${L('بيفتح في صفحة جديدة، والحلقة تفضل شغالة هنا. اقرا وانت بتسمع.', 'It opens in a new tab and the episode keeps playing here. Read while you listen.', 'নতুন ট্যাবে খুলবে, পর্বটি এখানে চলতে থাকবে। শুনতে শুনতে পড়ুন।', 'यह नए टैब में खुलेगा और एपिसोड यहीं चलता रहेगा। सुनते-सुनते पढ़ें।')}${sh.trPaid ? ' ' + L('ممكن الموقع يطلب اشتراك عشان النص الكامل.', 'The site may ask for a membership for the full text.', 'পুরো লেখার জন্য সাইটটি সদস্যপদ চাইতে পারে।', 'पूरे टेक्स्ट के लिए साइट सदस्यता माँग सकती है।') : ''}</p>`
  : `<p class="mut sm">${L('مالقيناش لينك النص للحلقة دي.', 'We did not find a text link for this episode.', 'এই পর্বের লেখার লিংক পাওয়া যায়নি।', 'इस एपिसोड के टेक्स्ट का लिंक नहीं मिला।')} <a href="${sh.site}" target="_blank" rel="noopener">${L('جرّب موقعهم الرسمي', 'Try their official site', 'তাঁদের মূল সাইটে দেখুন', 'उनकी आधिकारिक साइट देखें')} ↗</a></p>`}
${APPLE && e.page ? `<p class="sm">📱 ${L('على الآيفون: افتح الحلقة في تطبيق Apple Podcasts ودوس زرار النص 💬. غالبًا بيمشي مع الصوت سطر بسطر.', 'On iPhone: open the episode in the Apple Podcasts app and tap the transcript button 💬. It usually follows the audio line by line.', 'iPhone-এ: Apple Podcasts অ্যাপে পর্বটি খুলে লেখার বোতাম 💬 চাপুন। সাধারণত আওয়াজের সঙ্গে লাইন ধরে চলে।', 'iPhone पर: Apple Podcasts ऐप में एपिसोड खोलें और ट्रांसक्रिप्ट बटन 💬 दबाएँ। आम तौर पर यह आवाज़ के साथ लाइन-दर-लाइन चलता है।')} <a href="${esc(e.page)}" target="_blank" rel="noopener">${L('افتحها في Apple Podcasts', 'Open it in Apple Podcasts', 'Apple Podcasts-এ খুলুন', 'Apple Podcasts में खोलें')} ↗</a></p>` : ''}
<p class="xs mut">${L('النص ملك أصحاب البودكاست، فبنفتحه من عندهم بدل ما ننسخه.', 'The text belongs to the podcast’s makers, so we open it from them instead of copying it.', 'লেখাটি পডকাস্ট নির্মাতাদের, তাই কপি না করে তাঁদের সাইট থেকেই খুলি।', 'टेक्स्ट पॉडकास्ट बनाने वालों का है, इसलिए हम उसे कॉपी करने के बजाय उन्हीं की साइट से खोलते हैं।')}</p></section>
<section class="wd-s" id="wd-missbox"><h2>${L('اللحظات اللي وقّفتك', 'Moments you missed', 'যে মুহূর্তগুলো বুঝেননি', 'जो पल छूट गए')}</h2><p class="mut sm">${L('كل ضغطة بتحفظ المكان. ارجع له هنا أبطأ لحد ما تفهمه، وبعدين علّم ✓.', 'Each tap saves the place. Replay it slower here until it is clear, then tick ✓.', 'প্রতি চাপে জায়গাটা থাকে। এখানে আস্তে শুনুন, বুঝলে ✓ দিন।', 'हर टैप जगह सहेजता है। यहाँ धीमे सुनें, समझ आने पर ✓ करें।')}</p><div id="wd-missed">${missHtml()}</div></section>
<section class="wd-s"><h2>${L('سبع سمعات', 'Seven listens', 'সাতবার শোনা', 'सात बार सुनें')}</h2><p class="mut sm">${L('اسمع نفس الحلقة يوم ورا يوم. كل يوم تسمع فيه بيتعلّم لوحده.', 'Hear the same episode day after day. Each day is ticked for you.', 'একই পর্ব দিনের পর দিন শুনুন। প্রতিদিন নিজে থেকেই টিক পড়বে।', 'एक ही एपिसोड रोज़ सुनें। हर दिन अपने आप टिक लगेगा।')}</p><div class="wd-7" id="wd-seven">${seven(e.id)}</div><button type="button" class="btn sm" id="wd-tick" data-wd="heard" hidden>✓ ${L('سمعتها النهارده', 'I listened today', 'আজ শুনেছি', 'आज सुना')}</button></section>
<section class="wd-s"><h2>${L('عبارة عجبتك؟', 'Heard a phrase you like?', 'কোনো বাক্যাংশ ভালো লেগেছে?', 'कोई वाक्यांश पसंद आया?')}</h2><form class="wd-a" id="wd-add"><input class="inp" name="p" maxlength="120" lang="en" autocomplete="off" aria-label="${L('العبارة بالإنجليزي', 'The phrase in English', 'ইংরেজিতে বাক্যাংশ', 'अंग्रेज़ी में वाक्यांश')}" placeholder="by the way…"><button class="btn pri">★ ${L('احفظ', 'Save', 'রাখুন', 'सहेजें')}</button></form><div id="wd-bank">${bankHtml(bankOf(e.id))}</div></section>
<section class="wd-s" id="wd-speak"><h2>${L('قول اللي فهمته', 'Say what you understood', 'যা বুঝলেন বলুন', 'जो समझा वह बोलें')}</h2><p>${L('سجّل ملخصك بالإنجليزي واسمع نفسك. ارجع بعد كام يوم وسجّله تاني، وقارن صوتك.', 'Record your summary in English and hear yourself. Come back in a few days, record again and compare.', 'ইংরেজিতে সারাংশ রেকর্ড করে নিজেকে শুনুন। কয়েক দিন পর আবার রেকর্ড করে তুলনা করুন।', 'अंग्रेज़ी में सारांश रिकॉर्ड करके ख़ुद को सुनें। कुछ दिन बाद फिर रिकॉर्ड करें और तुलना करें।')}</p><p class="en wd-start" dir="ltr">This episode is about… · I liked the part where… · I learned that…</p>
<button type="button" class="btn pri wd-rec" data-wd="rec">● ${L('سجّل صوتي', 'Record my voice', 'আমার কণ্ঠ রেকর্ড করুন', 'मेरी आवाज़ रिकॉर्ड करें')}</button><div id="wd-tip" role="status"></div><div id="wd-recs"></div>
<details class="wd-w" ${M.sum[e.id] ? 'open' : ''}><summary>${L('أو اكتبه، ونقراه لك بصوت إنجليزي', 'Or write it, and hear it read in English', 'অথবা লিখুন, ইংরেজি কণ্ঠে শুনুন', 'या लिखें और अंग्रेज़ी आवाज़ में सुनें')}</summary><textarea class="inp en" id="wd-sum" dir="ltr" lang="en" rows="4" maxlength="800" aria-label="${L('ملخصك بالإنجليزي', 'Your summary in English', 'ইংরেজিতে আপনার সারাংশ', 'अंग्रेज़ी में आपका सारांश')}" placeholder="This episode is about…">${esc(M.sum[e.id] || '')}</textarea><div class="row mt"><button type="button" class="btn" data-wd="readsum">▶ ${L('اسمع اللي كتبته', 'Hear what I wrote', 'যা লিখেছি শুনুন', 'जो लिखा वह सुनें')}</button>${e.info ? `<button type="button" class="btn" data-wd="check">${L('قارن بالأصل', 'Compare with the original', 'মূলের সঙ্গে তুলনা', 'मूल से तुलना')}</button>` : ''}</div></details><div id="wd-cmp"></div></section>
<p class="sm">${e.page ? `<a href="${esc(e.page)}" target="_blank" rel="noopener">${L('الحلقة في Apple Podcasts', 'This episode on Apple Podcasts', 'Apple Podcasts-এ এই পর্ব', 'Apple Podcasts पर यह एपिसोड')} ↗</a> · ` : ''}<a href="${sh.site}" target="_blank" rel="noopener">${L('النص والمزيد في الموقع الرسمي', 'Transcript and more on the official site', 'মূল সাইটে লেখা ও আরও', 'आधिकारिक साइट पर टेक्स्ट और अधिक')} ↗</a></p></div>`);
    document.getElementById('wd-seek').addEventListener('input', (x) => { shadowOff(); stopAt = 0; au.currentTime = +x.target.value; });
    document.getElementById('wd-sum').addEventListener('input', (x) => { const v = x.target.value; if (v.trim()) M.sum[e.id] = v; else delete M.sum[e.id]; const k = Object.keys(M.sum); if (k.length > 80) delete M.sum[k[0]]; save(); });
    drawRecs();
    document.getElementById('wd-add').addEventListener('submit', (x) => { x.preventDefault(); const i = x.target.p, p = i.value.trim(); if (!p) return; M.bank.push({ p, id: e.id, s: sh.s, t: e.t, at: Math.max(0, Math.floor(au.currentTime - 6)) }); if (M.bank.length > 300) M.bank.shift(); save(); i.value = ''; document.getElementById('wd-bank').innerHTML = bankHtml(bankOf(e.id)); });
    if (E.alt) altMode(true, E.altWhy);                       // the page was drawn again (language change): keep Apple's player
    shDraw();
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
    if (a === 'more') { shown += 10; document.getElementById('wd-rows').innerHTML = rows(SH.sh, SH.list); return; }
    if (a === 'bankdel') { M.bank.splice(i, 1); save(); return E && document.getElementById('wd-bank') ? void (document.getElementById('wd-bank').innerHTML = bankHtml(bankOf(E.id))) : keepY(bank); }
    if (a === 'bankplay') {
      const x = M.bank[i];
      if (E && E.id === x.id) {
        if (E.alt) return void toast(L(`في مشغّل Apple، روح للدقيقة ${mmss(x.at)}`, `In Apple’s player, go to ${mmss(x.at)}`, `Apple-এর প্লেয়ারে ${mmss(x.at)}-এ যান`, `Apple के प्लेयर में ${mmss(x.at)} पर जाएँ`));
        shadowOff(); au.currentTime = x.at; stopAt = x.at + 10; return void go2();
      }
      return go(`world/${x.s}/${x.id}/${x.at}`);
    }
    if (!E) return;
    if (a === 'play') { if (shadow) return shadowOff(); stopAt = 0; if (au.paused) { au.playbackRate = M.rate; go2(); } else au.pause(); return; }
    if (a === 'alt') return altMode(true, 'manual');
    if (a === 'retry') {
      const p = M.pos[E.id] || 0; altMode(false); au.load();
      if (p > 5) au.addEventListener('loadedmetadata', () => { if (E) au.currentTime = p; }, { once: true });
      au.playbackRate = M.rate; return void go2();
    }
    if (a === 'trshow') {
      const box = document.getElementById('wd-trbox'); if (!box || !E.tr) return;
      const open = box.hidden;
      box.hidden = !open; b.setAttribute('aria-expanded', String(open));
      b.textContent = open ? '✕ ' + L('اقفل النص', 'Close the text', 'লেখা বন্ধ করুন', 'टेक्स्ट बंद करें') : '📖 ' + L('اعرض النص هنا تحت الصوت', 'Show the text here, under the audio', 'লেখাটি এখানে, অডিওর নিচে দেখান', 'टेक्स्ट यहीं, ऑडियो के नीचे दिखाएँ');
      if (!open) { box.innerHTML = ''; return; }
      box.innerHTML = `${E.alt ? '' : `<div class="wd-mini"><button type="button" data-wd="back" aria-label="${L('ارجع 5 ثواني', 'Back 5 seconds', '৫ সেকেন্ড পেছনে', '5 सेकंड पीछे')}">−5</button><button type="button" class="big" data-wd="play" aria-label="${au.paused ? L('شغّل', 'Play', 'চালান', 'चलाएँ') : L('وقّف', 'Pause', 'থামান', 'रोकें')}">${au.paused ? '▶' : '❚❚'}</button><span id="wd-now2" dir="ltr">${mmss(au.currentTime)}</span></div>`}<iframe class="wd-frame" src="${esc(E.tr)}" title="${esc(E.t)}" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe><p class="xs mut">${L(`النص من موقع <bdi>${esc(E.sh.by)}</bdi> نفسه. اسحب جوّه المربع عشان تكمّل القراءة، والصوت شغال فوق.`, `The text comes from <bdi>${esc(E.sh.by)}</bdi>’s own site. Scroll inside the box to read on; the audio keeps playing above.`, `লেখাটি <bdi>${esc(E.sh.by)}</bdi>-এর নিজের সাইট থেকে। পড়তে বাক্সের ভেতরে স্ক্রল করুন; অডিও ওপরে চলতে থাকবে।`, `टेक्स्ट <bdi>${esc(E.sh.by)}</bdi> की अपनी साइट से है। आगे पढ़ने के लिए बॉक्स के अंदर स्क्रॉल करें; ऑडियो ऊपर चलता रहेगा।`)}</p>`;
      return void box.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    if (a === 'heard') { heardToday(); save(); return void toast('✓ ' + L('اتعلّمت النهارده', 'Ticked for today', 'আজকের টিক দেওয়া হলো', 'आज का टिक लग गया')); }
    if (a === 'back') { shadowOff(); stopAt = 0; au.currentTime = Math.max(0, au.currentTime - 5); return; }
    if (a === 'fwd') { shadowOff(); stopAt = 0; au.currentTime += 15; return; }
    if (a === 'rate') { M.rate = +b.dataset.r; au.playbackRate = M.rate; save(); document.querySelectorAll('[data-wd=rate]').forEach((x) => x.setAttribute('aria-pressed', +x.dataset.r === M.rate)); return; }
    if (a === 'miss') { const t = Math.max(0, Math.floor(au.currentTime) - 5), m = M.miss[E.id] || (M.miss[E.id] = []); if (!m.some((x) => Math.abs(x - t) < 4)) { m.push(t); m.sort((x, y) => x - y); } const k = Object.keys(M.miss); if (k.length > 60) delete M.miss[k[0]]; save(); missed(); hint(L(`اتحفظت عند ${mmss(t)}. كمّل، وهترجع لها بعدين.`, `Saved at ${mmss(t)}. Keep going; come back to it later.`, `${mmss(t)}-এ রাখা হলো। শুনতে থাকুন, পরে ফিরবেন।`, `${mmss(t)} पर सहेजा। सुनते रहें, बाद में लौटें।`)); return; }
    if (a === 'replay') { shadowOff(); const t = (M.miss[E.id] || [])[i]; au.playbackRate = .75; au.currentTime = t; stopAt = t + 7; return void go2(); }
    if (a === 'got') { M.miss[E.id].splice(i, 1); if (!M.miss[E.id].length) delete M.miss[E.id]; save(); return missed(); }
    if (a === 'shadow') { if (shadow) return shadowOff(); shadow = true; ctx(); shDraw(); au.playbackRate = Math.min(M.rate, 1); return piece(au.currentTime); }
    if (a === 'pl') { M.pl = +b.dataset.n; save(); return shDraw(); }
    if (a === 'shagain') { if (!shadow) return; shCancel(); return piece(pieceAt); }
    if (a === 'shnext') { if (!shadow) return; const end = pieceAt + plen(); shCancel(); return piece(end); }
    if (a === 'shrec') {
      M.shrec = !M.shrec; save(); shDraw(); ctx();
      if (!M.shrec) return;
      const no = (m) => { M.shrec = false; save(); shDraw(); toast(m); };
      if (!canRec()) return no(L('المتصفح ده مش بيسجّل صوت. جرّب Safari أو Chrome.', 'This browser cannot record. Try Safari or Chrome.', 'এই ব্রাউজারে রেকর্ড হয় না। Safari বা Chrome ব্যবহার করুন।', 'इस ब्राउज़र में रिकॉर्डिंग नहीं होती। Safari या Chrome आज़माएँ।'));
      // ask for the microphone now, on the tap, and not in the middle of a turn
      return void navigator.mediaDevices.getUserMedia({ audio: true }).then((s) => s.getTracks().forEach((t) => t.stop()))
        .catch(() => no(L('محتاجين إذن الميكروفون عشان نسجّلك. فعّله من إعدادات المتصفح وجرّب تاني.', 'We need the microphone to record you. Allow it in the browser settings and try again.', 'রেকর্ড করতে মাইক্রোফোনের অনুমতি লাগবে। ব্রাউজারের সেটিংসে চালু করে আবার চেষ্টা করুন।', 'रिकॉर्ड करने के लिए माइक्रोफ़ोन की अनुमति चाहिए। ब्राउज़र सेटिंग में चालू करके फिर कोशिश करें।')));
    }
    if (a === 'rec') { shadowOff(); au.pause(); selfStop(); return void micToggle(b, (_, wav) => gotRec(wav), { max: 60, localOnly: true }); }
    if (a === 'recplay') return void recPlay(+b.dataset.k, b);
    if (a === 'recdel') return void recDel(+b.dataset.k);
    if (a === 'readsum') { const v = document.getElementById('wd-sum').value.trim(); shadowOff(); au.pause(); selfStop(); if (!v) return void document.getElementById('wd-sum').focus(); return readOut(v); }
    if (a === 'check') return compare(document.getElementById('wd-sum').value);
  });
  const missed = () => { const d = document.getElementById('wd-missed'); if (d) d.innerHTML = missHtml(); };
  function shadowOff() { if (!shadow && !gap && !mr && !src) return; shadow = false; shCancel(); micOff(); au.pause(); hint(''); shDraw(); }

  /* ---------- the learner's own voice: recorded, kept and replayed on this device only ---------- */
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((ok, no) => { const q = indexedDB.open('rb_world_voice', 1); q.onupgradeneeded = () => q.result.createObjectStore('r', { keyPath: 'k', autoIncrement: true }).createIndex('ep', 'ep'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }).catch((e) => { dbp = null; throw e; }));
  const tx = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('r', mode), q = fn(t.objectStore('r')); t.oncomplete = () => ok(q?.result); t.onerror = t.onabort = () => no(t.error); }); };
  const recsOf = (ep) => tx('readonly', (s) => s.index('ep').getAll(ep)).catch(() => []);
  let temp = [];                                              // private windows may refuse storage: keep it until the page closes
  const allRecs = async () => [...await recsOf(E.id), ...temp.filter((x) => x.ep === E.id)].sort((x, y) => x.at - y.at);
  const me = new Audio(); let meUrl = '', meBtn = null;
  function selfStop() { me.pause(); try { speechSynthesis.cancel(); } catch {} if (meBtn) { meBtn.textContent = '▶'; meBtn = null; } }
  me.addEventListener('ended', selfStop);
  addEventListener('hashchange', selfStop);
  async function voiceFacts(wav) {                             // measured from the recording itself: length, and the longest silence inside it
    const v = new Int16Array(await wav.slice(44).arrayBuffer()), n = 1600, e = [];
    for (let i = 0; i + n <= v.length; i += n) { let s = 0; for (let k = i; k < i + n; k++) s += v[k] * v[k]; e.push(Math.sqrt(s / n)); }
    const top = e.slice().sort((a, b) => b - a)[Math.floor(e.length * .1)] || 1; let gap = 0, run = 0;
    for (const x of e) { if (x < top * .09) { run++; gap = Math.max(gap, run); } else run = 0; }
    return { sec: v.length / 16000, pause: gap / 10 };
  }
  async function gotRec(wav) {
    const ep = E?.id; if (!ep || !wav) return; const f = await voiceFacts(wav), rec = { ep, at: Date.now(), sec: f.sec, pause: f.pause, wav };
    const old = await recsOf(ep);
    try { await tx('readwrite', (s) => s.add(rec)); if (old.length > 3) await tx('readwrite', (s) => s.delete(old.sort((x, y) => x.at - y.at)[1].k)); }   // the first one always stays, to compare with
    catch { temp.push({ ...rec, k: -Date.now() }); }
    if (E?.id !== ep) return; await drawRecs();
    const tip = document.getElementById('wd-tip'); if (tip) tip.innerHTML = `<p><b>${L(`اتكلمت ${Math.round(f.sec)} ثانية. أطول سكتة ${f.pause.toFixed(1)} ثانية.`, `You spoke for ${Math.round(f.sec)} seconds. Longest pause: ${f.pause.toFixed(1)} s.`, `আপনি ${Math.round(f.sec)} সেকেন্ড বলেছেন। দীর্ঘতম বিরতি ${f.pause.toFixed(1)} সে.।`, `आप ${Math.round(f.sec)} सेकंड बोले। सबसे लंबा विराम ${f.pause.toFixed(1)} से.।`)}</b><br>${f.sec < 12 ? L('المرة الجاية زوّد جملة تبدأ بـ I liked the part where.', 'Next time add a sentence starting “I liked the part where”.', 'পরের বার “I liked the part where” দিয়ে আরেকটি বাক্য যোগ করুন।', 'अगली बार “I liked the part where” से एक वाक्य और जोड़ें।') : f.pause > 2.5 ? L('لما تقف، قول well أو let me think بدل السكوت.', 'When you get stuck, say “well” or “let me think” instead of going silent.', 'আটকে গেলে চুপ না থেকে “well” বা “let me think” বলুন।', 'अटकें तो चुप रहने की जगह “well” या “let me think” कहें।') : L('كلامك ماشي من غير سكتات طويلة. سجّل تاني بعد يومين وقارن.', 'You kept going without long gaps. Record again in two days and compare.', 'লম্বা বিরতি ছাড়াই বলেছেন। দুই দিন পর আবার রেকর্ড করে তুলনা করুন।', 'आप बिना लंबे विराम के बोले। दो दिन बाद फिर रिकॉर्ड करके तुलना करें।')}</p>`;
    compare(null);
  }
  async function drawRecs() {
    if (!E) return; const ep = E.id, l = await allRecs(), box = document.getElementById('wd-recs'); if (!box || E?.id !== ep) return;
    box.innerHTML = l.length ? `<ul class="wd-l wd-v2">${l.map((x, i) => `<li><button type="button" class="btn sm" data-wd="recplay" data-k="${x.k}" aria-label="${L('اسمع تسجيلك', 'Play your recording', 'আপনার রেকর্ডিং চালান', 'अपनी रिकॉर्डिंग चलाएँ')} ${i + 1}">▶</button><span>${i === 0 && l.length > 1 ? L('أول مرة', 'First time', 'প্রথমবার', 'पहली बार') : i === l.length - 1 ? L('آخر تسجيل', 'Latest', 'সর্বশেষ', 'ताज़ा') : ''} <bdi>${new Date(x.at).toLocaleDateString(LOC(), { day: 'numeric', month: 'short' })}</bdi> · <bdi>${mmss(x.sec)}</bdi></span><button type="button" class="btn sm ghost" data-wd="recdel" data-k="${x.k}" aria-label="${L('احذف التسجيل', 'Delete recording', 'রেকর্ডিং মুছুন', 'रिकॉर्डिंग हटाएँ')} ${i + 1}">✕</button></li>`).join('')}</ul><p class="mut xs">${L('تسجيلاتك على جهازك بس. محدش غيرك بيسمعها.', 'Your recordings stay on this device. Nobody else hears them.', 'রেকর্ডিং শুধু আপনার ডিভাইসে থাকে। আর কেউ শোনে না।', 'रिकॉर्डिंग सिर्फ़ आपके डिवाइस पर रहती है। कोई और नहीं सुनता।')}</p>` : '';
  }
  function recPlay(k, b) {
    if (meBtn === b) return selfStop(); selfStop(); shadowOff(); au.pause();
    me.src = ''; meBtn = b; b.textContent = '❚❚';
    return allRecs().then((l) => { const x = l.find((y) => y.k === k); if (!x || meBtn !== b) return; if (meUrl) URL.revokeObjectURL(meUrl); me.src = meUrl = URL.createObjectURL(x.wav); return me.play(); }).catch(() => { selfStop(); toast(L('اضغط تاني عشان تسمع.', 'Tap again to listen.', 'শুনতে আবার চাপুন।', 'सुनने के लिए फिर दबाएँ।')); });
  }
  async function recDel(k) { selfStop(); temp = temp.filter((x) => x.k !== k); if (k > 0) await tx('readwrite', (s) => s.delete(k)).catch(() => {}); drawRecs(); }
  function readOut(v) {
    if (!('speechSynthesis' in window)) return toast(L('المتصفح ده ما عندوش صوت إنجليزي. افتح الصفحة في Chrome أو Safari.', 'This browser has no English voice. Open the page in Chrome or Safari.', 'এই ব্রাউজারে ইংরেজি কণ্ঠ নেই। Chrome বা Safari ব্যবহার করুন।', 'इस ब्राउज़र में अंग्रेज़ी आवाज़ नहीं है। Chrome या Safari में खोलें।'));
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(v); u.lang = 'en-US'; u.rate = .92; const en = speechSynthesis.getVoices().filter((x) => /^en/i.test(x.lang)); if (en.length) u.voice = en.find((x) => /natural|neural|samantha|google/i.test(x.name)) || en[0]; speechSynthesis.speak(u);
  }
  const STOP = new Set('about above after again also another around because been before being between both came come could does doing done down during each even ever every find first from gave give goes going have here hers himself into itself just know like look made make many more most much must never only other over people really said same says should show some such take talk tell than that their them then there these they thing things this those through told took two under until very want well were what when where which while will with would year years your episode spotlight podcast listen story stories learn english'.split(' '));
  const keys = (t) => [...new Set((String(t).toLowerCase().match(/[a-z][a-z']{3,}/g) || []).filter((w) => !STOP.has(w) && !w.includes("'")))];
  const stem = (w) => w.replace(/(ing|ed|es|s)$/, '');
  function compare(text) {                                     // after the learner has tried: the owner's own description, and the words shared with it
    const box = document.getElementById('wd-cmp'); if (!box || !E.info) return;
    let words = '';
    if (text !== null) {
      if (!String(text).trim()) return void document.getElementById('wd-sum').focus();
      const mine = new Set(keys(text).map(stem)), k = keys(E.info), hit = k.filter((w) => mine.has(stem(w))), miss = k.filter((w) => !mine.has(stem(w))).sort((x, y) => y.length - x.length).slice(0, 5);
      words = `${hit.length ? `<p>${L('كلمات من الحلقة استخدمتها:', 'Words from the episode you used:', 'পর্বের যে শব্দ ব্যবহার করেছেন:', 'एपिसोड के जो शब्द आपने इस्तेमाल किए:')} <b class="okc en" dir="ltr">${hit.map(esc).join(', ')}</b></p>` : ''}${miss.length ? `<p>${L('جرّب تزوّد منها:', 'Try adding some of these:', 'এগুলো থেকে যোগ করে দেখুন:', 'इनमें से कुछ जोड़कर देखें:')} <b class="en" dir="ltr">${miss.map(esc).join(', ')}</b></p>` : ''}`;
    }
    box.innerHTML = `<div class="wd-o"><h3>${L('قارن نفسك باللي كتبه صاحب الحلقة', 'Compare with the owner’s own words', 'মালিকের নিজের কথার সঙ্গে তুলনা করুন', 'मालिक के अपने शब्दों से तुलना करें')}</h3><p class="en" dir="ltr">${esc(E.info)}</p><p class="xs mut"><bdi>${esc(E.sh.by)}</bdi></p>${words}</div>`;
  }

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
