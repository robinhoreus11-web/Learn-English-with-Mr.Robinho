/* Mr. Robinho — «غرفة الأذن» / The Ear Room (#ear).
   Trains listening with the platform's own recorded dialogues (epLibrary + index.json): nothing is copied from other sites.
   Listen (no text) → Catch the words → Understand → Take a role. It remembers on this device which words escaped the ear
   and why (linking, dropped sounds, weak forms, short forms), brings their original sentences back on later days,
   and finds the fastest speech the learner can follow. Uses the page's own helpers: V, S, set, esc, ls, LANG. */
(() => {
  'use strict';
  if (V.ear) return;
  const L = (ar, en, bn, hi) => ({ ar, en, bn, hi })[LANG] || en;
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const DAY = 864e5, today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY);

  /* ---------- memory on this device ---------- */
  const KEY = 'rb_ear_v1';
  const M = Object.assign({ rate: 0, right: 0, seen: 0, miss: {}, done: {}, noise: false, level: '' }, ls.get(KEY, {}));
  const save = () => ls.set(KEY, M);
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const rate = (lv) => M.rate || { A1: .8, A2: .85, B1: .9, B2: .95 }[lv] || 1;
  const times = (r) => '×' + (Math.round(r * 100) / 100).toFixed(2);
  const due = () => Object.values(M.miss).filter((x) => x.due <= today());

  /* ---------- sound: one player for the recordings, one quiet loop for café noise ---------- */
  const au = new Audio(); au.preload = 'auto';
  let tok = 0, files = null;
  const halt = () => { tok++; try { au.pause(); } catch {} cafe(false); };
  function play(seg, r = 1) {
    if (typeof stopSpeech === 'function') stopSpeech();
    const me = ++tok, start = seg[1] / 1000, end = seg[2] / 1000, src = new URL(NREC.base + files.f[seg[0]], location.href).href;
    if (M.noise) cafe(true);
    au.muted = true;
    if (au.src !== src) au.src = src;
    au.play()?.catch(() => {});               // called inside the tap, so phones allow the sound
    return new Promise((ok) => {
      let sought = false, ready = false; const t0 = Date.now();
      const stop = (v) => { clearInterval(iv); if (me === tok) { au.pause(); } ok(v); };
      const iv = setInterval(() => {
        if (me !== tok) return stop(false);
        if (!ready) {
          if (au.readyState >= 1 && !sought) { sought = true; au.currentTime = start; }
          else if (sought && !au.seeking && au.readyState >= 2 && Math.abs(au.currentTime - start) < .6) {
            ready = true; au.preservesPitch = true; au.playbackRate = r; au.muted = false;
            if (au.paused) au.play()?.catch(() => {});
          }
          if (Date.now() - t0 > 12000) return stop(null);
        } else if (au.currentTime >= end || au.ended) stop(true);
        else if (Date.now() - t0 > 15000 + (end - start) * 3000) stop(null);
      }, 25);
    });
  }
  const wait = (ms) => { const me = tok; return new Promise((ok) => setTimeout(() => ok(me === tok), ms)); };
  let ctx = null, gain = null, cafeP = null;
  function cafe(on) {                          // several of our own dialogues, mixed and muffled: real voices in the background
    if (!on) { if (gain) gain.gain.value = 0; return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = ctx || new AC(); if (ctx.state === 'suspended') ctx.resume();
    if (gain) { gain.gain.value = .22; return; }
    gain = ctx.createGain(); gain.gain.value = .22;
    const low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 1500; low.connect(gain); gain.connect(ctx.destination);
    cafeP = ['episode-b1-hobby.mp3', 'episode-b2-news.mp3', 'episode-a2-market.mp3'].map(async (f, i) => {
      try {
        const b = await ctx.decodeAudioData(await (await fetch(NREC.base + f)).arrayBuffer());
        const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = .94 + i * .06; s.connect(low); s.start(0, i * 3);
      } catch {}
    });
  }
  addEventListener('hashchange', () => { if (!/^#ear(\/|$)/.test(location.hash)) halt(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cafe(false); });

  /* ---------- dialogues ---------- */
  let LIST = null;
  async function dialogues() {
    if (LIST) return LIST;
    const [book, ix] = await Promise.all([epLibrary(), nrecLoad()]);
    if (!ix) throw new Error('no recordings');
    files = ix;
    const all = [];
    for (const p of book.values()) {
      if (!['lesson', 'topic-dialogue', 'original', 'podcast', 'conversation'].includes(p.type)) continue;
      const seg = p.recorded || p.rows.map((x) => ix.m[nrecKey(x[1])]);
      if (p.rows.length < 4 || seg.length !== p.rows.length || !seg.every(Boolean)) continue;
      const who = [...new Set(p.rows.map((x) => x[0]))];
      if (who.length < 2 || who.some((x) => !x)) continue;
      all.push({ id: p.id, lv: LV.includes(p.level) ? p.level : 'B1', en: p.title, ar: p.titleAr || p.title, type: p.type, who,
        rows: p.rows.map((x, i) => ({ who: x[0], t: x[1], seg: seg[i] })),
        words: (p.words || []).map((w) => [String(w[0] || ''), String(w[1] || '')]).filter((w) => w[0]) });
    }
    const order = { original: 0, conversation: 1, 'topic-dialogue': 2, podcast: 3, lesson: 4 };
    all.sort((a, b) => order[a.type] - order[b.type]);
    return (LIST = all);
  }
  const name = (d) => (LANG === 'ar' ? d.ar : d.en);

  /* ---------- why words escape the ear ---------- */
  const bare = (w) => String(w).replace(/[‘’]/g, "'").replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
  const low = (w) => bare(w).toLowerCase();
  const WEAK = { to: 'tə', of: 'əv', for: 'fə', and: 'ən', can: 'kən', at: 'ət', from: 'frəm', was: 'wəz', are: 'ə', a: 'ə', than: 'ðən', them: 'ðəm', as: 'əz', your: 'jə', you: 'jə' };
  const SHORT = { "'ll": 'will', "'re": 'are', "'ve": 'have', "'m": 'am', "n't": 'not', "'d": 'would / had' };
  const IS = new Set(['it', 'he', 'she', 'that', 'what', 'there', 'where', 'who', 'here', 'how']);
  const vowelStart = (w) => /^(hour|honest)/.test(w) || (/^[aeiou]/.test(w) && !/^(one|once|uni|use|usu|eu)/.test(w));
  const consEnd = (w) => /[bcdfgklmnpstvxz]$/.test(w) || (/[aeiou][a-z]*[bcdfgklmnpstvz]e$/.test(w) && w.length > 3);
  function notes(words, from, to) {
    const out = [];
    for (let i = from; i <= to && i < words.length; i++) {
      const a = low(words[i]), raw = words[i], b = i + 1 < words.length ? low(words[i + 1]) : '', see = (w) => w.replace(/^i(?=$|')/, 'I'), joined = b && !/[.,!?;:—–…]$/.test(raw);
      const sh = Object.keys(SHORT).find((k) => a.endsWith(k) && a.length > k.length);
      if (a === "let's") out.push({ k: 'short', w: i, x: "let's = let us" });
      else if (sh) out.push({ k: 'short', w: i, x: `${bare(raw)} = ${a.slice(0, -sh.length) === 'ca' ? 'can' : a === "won't" ? 'will' : bare(raw).slice(0, -sh.length)} ${SHORT[sh]}` });
      else if (a.endsWith("'s") && IS.has(a.slice(0, -2))) out.push({ k: 'short', w: i, x: `${bare(raw)} = ${bare(raw).slice(0, -2)} is / has` });
      if (joined && /[snkpfcx][td]$/.test(a) && /^[bcdfgjklmnpqstvwz]/.test(b)) out.push({ k: 'drop', w: i, x: `${see(a)} ${see(b)}`, c: a.slice(-1) });
      else if (joined && consEnd(a) && vowelStart(b)) out.push({ k: 'link', w: i, x: `${see(a)}‿${see(b)}` });
      if (WEAK[a] && joined) out.push({ k: 'weak', w: i, x: `${a} → /${WEAK[a]}/` });
    }
    return out;
  }
  const WHY = {
    link: () => L('الكلمتين بيتنطقوا كأنهم كلمة واحدة.', 'The two words are said as one.', 'দুটি শব্দ একসাথে উচ্চারিত হয়।', 'दोनों शब्द एक साथ बोले जाते हैं।'),
    drop: (n) => L(`حرف ${n.c} في آخر الكلمة بيضعف أو يختفي.`, `The final ${n.c} gets weak or disappears.`, `শেষের ${n.c} দুর্বল হয় বা হারিয়ে যায়।`, `आख़िरी ${n.c} हल्का हो जाता है या ग़ायब हो जाता है।`),
    weak: () => L('كلمة صغيرة بتتقال بسرعة وبصوت ضعيف.', 'A small word, said fast and softly.', 'ছোট শব্দ, দ্রুত ও আস্তে বলা হয়।', 'छोटा शब्द, जल्दी और धीमे से बोला जाता है।'),
    short: () => L('شكل مختصر، والجزء التاني بيتسمع بالعافية.', 'A short form; the second part is hard to hear.', 'সংক্ষিপ্ত রূপ; দ্বিতীয় অংশ শোনা কঠিন।', 'छोटा रूप; दूसरा हिस्सा मुश्किल से सुनाई देता है।')
  };
  const whyHtml = (ns) => ns.slice(0, 3).map((n) => `<li><bdi class="en" dir="ltr">${esc(n.x)}</bdi><span>${WHY[n.k](n)}</span></li>`).join('');

  /* ---------- making a "catch the words" question ---------- */
  const NEAR = ('live leave|bad bed|this these|want won\'t|can can\'t|walk work|where were|than then|three tree|think thing|very every|pack back|price prize|fifteen fifty|thirteen thirty|' +
    'fourteen forty|for from|of off|in on|a the|is was|i\'ll i\'d|he she|his her|at that|as has|and an|are or|did do|will would|could should|get got|take talk|light right|' +
    'long wrong|not no|now new|need meet|seat sit|feel fill|late let|some same|one when|we\'ll well|it\'s is|you your|there they|them then|to into|look book|' +
    'by my|had have|with which|much match|going doing|good could|time type|wait want|call cold|left lift|buy boy|eight it|old all').split('|').map((x) => x.split(' '));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function question(d, i, focus = -1) {
    const row = d.rows[i], words = row.t.split(/\s+/).filter((w) => bare(w)), size = Math.min({ A1: 3, A2: 4, B1: 4, B2: 5, C1: 5, C2: 6 }[d.lv], words.length);
    const all = notes(words, 0, words.length - 1);
    let best = 0, top = -1;
    for (let a = 0; a + size <= words.length; a++) {
      if (focus >= 0 && (focus < a || focus >= a + size)) continue;
      const cut = words.slice(a, a + size - 1).some((w) => /[.!?]$/.test(w)) ? 1.5 : 0;
      const v = all.filter((n) => n.w >= a && n.w < a + size).length - cut + Math.random();
      if (v > top) { top = v; best = a; }
    }
    const names = new Set(d.who.map((x) => x.toLowerCase()));
    const clean = (w, k) => { const b = bare(w); return k === 0 || /[.!?]$/.test(words[k - 1] || '') ? (/^I('|$)/.test(b) || names.has(b.toLowerCase()) ? b : b[0].toLowerCase() + b.slice(1)) : b; };
    const want = words.slice(best, best + size).map((w, k) => clean(w, best + k)), taken = new Set(want.map((w) => w.toLowerCase())), extra = [];
    for (const w of shuffle(want)) {
      const g = NEAR.find((x) => x.includes(w.toLowerCase())); if (!g) continue;
      const o = g.find((x) => x !== w.toLowerCase()); if (o && !taken.has(o) && extra.length < 3) { extra.push(o.replace(/^i(?=')/, 'I')); taken.add(o); }
    }
    for (const w of shuffle(d.rows.filter((_, k) => k !== i).flatMap((x) => x.t.split(/\s+/)).map(bare).filter((w) => /^[a-z][a-z']+$/.test(w)))) {
      if (extra.length >= (size > 3 ? 3 : 2)) break;
      if (!taken.has(w)) { extra.push(w); taken.add(w); }
    }
    return { d, i, row, words, from: best, want, tiles: shuffle([...want, ...extra]), put: [], first: null, ok: false, shown: false };
  }

  /* ---------- style ---------- */
  const css = document.createElement('style');
  css.textContent = `
.ear{max-width:760px;margin:0 auto}.ear h1{margin:.2em 0}
.ear-top{background:var(--night);color:#fffaf2;border-radius:22px;padding:20px}.ear-top p{margin:0 0 14px;color:#d5e5e0}.ear-top h1{color:#fffaf2}
.ear-num{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 16px}.ear-num div{border-inline-start:3px solid var(--gold);padding-inline-start:10px}
.ear-num b{display:block;font-size:24px;line-height:1.2;font-variant-numeric:tabular-nums}.ear-num small{color:#d5e5e0;font-size:13px;line-height:1.35;display:block}
.ear-top .btn{width:100%;border:0;background:#ffb98f;color:#1e3433;font-size:17px;min-height:52px}.ear-top .btn+.btn{margin-top:8px;background:transparent;color:#fffaf2;border:1px solid #6f8b87}
.ear-lv{display:flex;gap:6px;overflow-x:auto;margin:18px 0 12px;padding:3px}.ear-lv button{flex:1 0 48px;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-weight:700;cursor:pointer}
.ear-lv button[aria-pressed=true]{background:var(--pri);color:#fff;border-color:var(--pri)}:root[data-theme=dark] .ear-lv button[aria-pressed=true]{color:#0f1c1c}
.ear-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}.ear-list a{display:flex;gap:12px;align-items:center;min-height:60px;padding:8px 4px;border-bottom:1px solid var(--line);text-decoration:none;color:var(--ink)}
:root .ear .ear-list a{color:var(--ink)!important}.ear-list a>span:first-child{flex:1;min-width:0}.ear-list b{display:block}.ear-list .en{text-align:inherit}.ear-list small{color:var(--mut);font-size:14px}.ear-list .st{flex:none;font-weight:700;color:var(--ok);font-size:14px}
.ear-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0 16px;padding:0;list-style:none;font-size:13px;color:var(--mut)}.ear-steps li{border-top:4px solid var(--track);padding-top:5px}.ear-steps li.on{border-color:var(--pri2);color:var(--ink);font-weight:700}.ear-steps li.ok{border-color:var(--pri)}
.ear-stage{background:var(--night);color:#fffaf2;border-radius:22px;padding:22px 14px;text-align:center}
.ear-who{display:flex;justify-content:center;gap:26px;direction:ltr;flex-wrap:wrap}.ear-who div{width:92px;font-size:14px;color:#d5e5e0;overflow-wrap:anywhere}
.ear-who i{display:grid;place-items:center;width:72px;height:72px;margin:0 auto 8px;border-radius:50%;background:#2f4a48;font:700 26px var(--fe);color:#fffaf2;transition:background .2s,box-shadow .2s}
.ear-who .on i{background:#ffb98f;color:#1e3433;box-shadow:0 0 0 7px #ffb98f3d,0 0 0 15px #ffb98f1f}.ear-who .on{color:#fff;font-weight:700}
.ear-bar{height:6px;border-radius:6px;background:#2f4a48;margin:18px auto 0;max-width:420px;overflow:hidden;direction:ltr}.ear-bar i{display:block;height:100%;width:0;background:#ffb98f}
.ear-ctl{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin:14px 0}
.ear-say{font-size:21px;line-height:2.1;direction:ltr;text-align:left;margin:16px 0}.ear-gap{display:inline-flex;align-items:center;justify-content:center;min-width:62px;min-height:36px;line-height:1.3;padding:0 8px;margin:2px;border:0;border-bottom:3px solid var(--pri);background:var(--soft);color:var(--ink);border-radius:8px 8px 0 0;font:inherit;vertical-align:middle;cursor:pointer}
.ear-gap.good{background:var(--good);border-color:var(--ok)}.ear-gap.bad{background:var(--badbg);border-color:var(--bad)}
.ear-tiles{display:flex;flex-wrap:wrap;gap:8px;direction:ltr;justify-content:center;min-height:48px}.ear-tiles button{min-height:48px;padding:6px 16px;border-radius:12px;border:1px solid var(--inpline);background:var(--card);color:var(--ink);font:600 18px var(--fe);cursor:pointer}.ear-tiles button:disabled{opacity:.25}
.ear-why{background:var(--soft);border-radius:16px;padding:14px 16px;margin:14px 0}.ear-why h3{margin:0 0 6px}.ear-why ul{list-style:none;margin:0;padding:0}.ear-why li{display:flex;flex-wrap:wrap;gap:2px 12px;padding:7px 0}.ear-why li+li{border-top:1px solid var(--line)}.ear-why bdi{font-weight:700;font-size:18px}
.ear .op{width:100%;text-align:start;min-height:50px}.ear .op.en{text-align:left}
.ear-turn{font-size:23px;line-height:1.5;direction:ltr;margin:18px 0 4px;min-height:70px}.ear-turn.hide{filter:blur(9px)}
.ear button:focus-visible,.ear a:focus-visible{outline:3px solid var(--pri2);outline-offset:2px}
.ear-world a .go{flex:none;color:var(--mut)}
@media(prefers-reduced-motion:reduce){.ear *{transition:none!important}}`;
  document.head.appendChild(css);

  /* ---------- home of the Ear Room ---------- */
  const WORLD = [
    ['A1–A2', 'BBC Learning English', 'https://www.bbc.co.uk/learningenglish/'], ['A1–A2', 'Spotlight English', 'https://spotlightenglish.com/'],
    ['A2–B1', 'Culips', 'https://culips.com/'], ['B1–B2', 'Luke’s English Podcast', 'https://teacherluke.co.uk/'], ['B1–B2', 'All Ears English', 'https://www.allearsenglish.com/'],
    ['B2', 'Leonardo English', 'https://www.leonardoenglish.com/free-transcripts'], ['B2–C1', 'TED Talks', 'https://www.ted.com/talks'], ['C1', 'This American Life', 'https://www.thisamericanlife.org/']];
  const level = () => (LV.includes(M.level) ? M.level : LV.includes(startLevel()) ? startLevel() : 'A1');
  const href = (d) => '#ear/' + d.id;
  const nextOf = (lv, not) => { const l = LIST.filter((d) => d.lv === lv && d.id !== not); return l.find((d) => !M.done[d.id]) || l[Math.random() * l.length | 0]; };
  let more = false;
  function hub() {
    halt(); X = null;
    const lv = level(), list = LIST.filter((d) => d.lv === lv), n = nextOf(lv), dd = due().length, escaped = Object.keys(M.miss).length;
    set(`<div class="ear" data-ear-page><a href="#listen" class="sm">← ${L('الاستماع', 'Listening', 'শোনা', 'सुनना')}</a>
<section class="ear-top mt"><h1>${L('غرفة الأذن', 'The Ear Room', 'কানের ঘর', 'कान का कमरा')}</h1>
<p>${L('بتقرا الكلمة وتعرفها، بس لما تسمعها تهرب منك؟ هنا بنعرف ليه، ونرجّعها لك.', 'You know the word on paper, but miss it when people talk? Here you find out why, and get it back.', 'পড়লে শব্দটা চেনেন, কিন্তু শুনলে ধরতে পারেন না? এখানে কারণ জানবেন, আর শব্দটা ফিরে পাবেন।', 'पढ़ने पर शब्द पहचानते हैं, पर सुनने पर छूट जाता है? यहाँ वजह जानिए और उसे पकड़िए।')}</p>
<div class="ear-num"><div><b><bdi dir="ltr">${times(rate(lv))}</bdi></b><small>${L('سرعة أذنك', 'your ear speed', 'আপনার কানের গতি', 'आपके कान की रफ़्तार')}</small></div><div><b>${escaped}</b><small>${L('كلمات بتهرب منك', 'words that escape you', 'যে শব্দ ছুটে যায়', 'छूटने वाले शब्द')}</small></div><div><b>${Object.keys(M.done).length}</b><small>${L('حوارات خلصتها', 'dialogues finished', 'শেষ করা সংলাপ', 'पूरे संवाद')}</small></div></div>
${n ? `<a class="btn" href="${esc(href(n))}">${L('ابدأ تمرين النهارده', 'Start today’s practice', 'আজকের অনুশীলন শুরু করুন', 'आज का अभ्यास शुरू करें')}</a>` : ''}
${dd ? `<a class="btn" href="#ear/fix">${L(`رجّع الكلمات اللي هربت (${dd})`, `Catch the words that escaped (${dd})`, `ছুটে যাওয়া শব্দ ধরুন (${dd})`, `छूटे शब्द पकड़ें (${dd})`)}</a>` : ''}</section>
<div class="ear-lv" role="group" aria-label="${L('المستوى', 'Level', 'লেভেল', 'स्तर')}">${LV.map((x) => `<button type="button" data-ear-lv="${x}" aria-pressed="${x === lv}">${x}</button>`).join('')}</div>
<h2>${L(`${list.length} حوار في مستوى ${lv}`, `${list.length} dialogues at ${lv}`, `${lv} লেভেলে ${list.length}টি সংলাপ`, `${lv} स्तर पर ${list.length} संवाद`)}</h2>
<ul class="ear-list">${list.slice(0, more ? 999 : 8).map((d) => `<li><a href="${esc(href(d))}"><span><b>${esc(name(d))}</b>${LANG === 'ar' ? `<small class="en" dir="ltr">${esc(d.en)}</small>` : ''}</span>${M.done[d.id] ? `<span class="st">✓ ${M.done[d.id]}%</span>` : ''}</a></li>`).join('')}</ul>
${list.length > 8 && !more ? `<button type="button" class="btn mt" data-ear-more>${L('اعرض كل الحوارات', 'Show all dialogues', 'সব সংলাপ দেখুন', 'सभी संवाद दिखाएँ')}</button>` : ''}
<h2 class="mt">${L('اسمع برّه: بودكاست حسب المستوى', 'Listen outside: podcasts by level', 'বাইরে শুনুন: লেভেল অনুযায়ী পডকাস্ট', 'बाहर सुनें: स्तर के हिसाब से पॉडकास्ट')}</h2>
<p class="mut sm">${L('كل رابط بيفتح الموقع الرسمي لأصحابه. ممكن يكون عندهم محتوى إضافي بفلوس.', 'Each link opens the owner’s official site. Some of them also sell extras.', 'প্রতিটি লিংক মূল মালিকের ওয়েবসাইট খোলে। কারও কারও পেইড কনটেন্টও আছে।', 'हर लिंक मालिक की आधिकारिक साइट खोलता है। कुछ में पेड सामग्री भी है।')}</p>
<ul class="ear-list ear-world">${WORLD.map(([l, n2, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><span><b class="en" dir="ltr">${n2}</b></span><small class="en">${l}</small><span class="go" aria-hidden="true">↗</span></a></li>`).join('')}</ul></div>`);
  }

  /* ---------- a session ---------- */
  let X = null;
  const STEPS = () => [L('اسمع', 'Listen', 'শুনুন', 'सुनें'), L('القط', 'Catch', 'ধরুন', 'पकड़ें'), L('افهم', 'Understand', 'বুঝুন', 'समझें'), L('اتكلم', 'Speak', 'বলুন', 'बोलें')];
  const head = () => `<a href="#ear" class="sm">← ${L('غرفة الأذن', 'The Ear Room', 'কানের ঘর', 'कान का कमरा')}</a>${X.fix ? `<h1>${L('رجّع الكلمات اللي هربت', 'Catch the words that escaped', 'ছুটে যাওয়া শব্দ ধরুন', 'छूटे शब्द पकड़ें')}</h1>` :
    `<ol class="ear-steps mt">${STEPS().map((s, i) => `<li class="${i === X.step ? 'on' : i < X.step ? 'ok' : ''}"${i === X.step ? ' aria-current="step"' : ''}>${s}</li>`).join('')}</ol>`}`;
  const stage = (inner = '') => `<div class="ear-stage"><div class="ear-who">${X.d.who.slice(0, 4).map((w) => `<div data-ear-who="${esc(w)}"><i>${esc(w[0].toUpperCase())}</i><bdi>${esc(w.length < 3 ? '' : w)}</bdi></div>`).join('')}</div><div class="ear-bar"><i></i></div>${inner}</div>`;
  const light = (w) => document.querySelectorAll('[data-ear-who]').forEach((n) => n.classList.toggle('on', n.dataset.earWho === w));
  const bar = (f) => { const b = document.querySelector('.ear-bar i'); if (b) b.style.width = Math.round(f * 100) + '%'; };
  const noiseBtn = () => `<button type="button" class="btn sm" data-ear="noise" aria-pressed="${M.noise}">☕ ${M.noise ? L('دوشة الكافيه: شغّالة', 'Café noise: on', 'ক্যাফের শব্দ: চালু', 'कैफ़े का शोर: चालू') : L('جرّب وسط دوشة كافيه', 'Try with café noise', 'ক্যাফের শব্দে চেষ্টা করুন', 'कैफ़े के शोर में आज़माएँ')}</button>`;
  const bad = () => toast(L('الصوت ما اشتغلش. اتأكد من النت واضغط تاني.', 'The sound did not play. Check your connection and tap again.', 'শব্দ চলেনি। ইন্টারনেট দেখে আবার চাপুন।', 'आवाज़ नहीं चली। इंटरनेट जाँचकर फिर दबाएँ।'));
  const page = (html) => keepTop(() => set(`<div class="ear" data-ear-page>${head()}${html}</div>`));
  const keepTop = (fn) => { fn(); scrollTo(0, 0); };
  const next = (label) => `<button type="button" class="btn pri" data-ear="next" style="width:100%">${label || L('كمّل', 'Continue', 'এগিয়ে যান', 'आगे बढ़ें')}</button>`;

  function start(d) {
    halt();
    const pool = shuffle(d.rows.map((_, i) => i).filter((i) => d.rows[i].t.split(/\s+/).length >= 4)).slice(0, 5).sort((a, b) => a - b);
    const others = shuffle(LIST.filter((x) => x.lv === d.lv && x.id !== d.id && name(x) !== name(d)));
    const has = (w) => d.rows.findIndex((r) => (' ' + r.t.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ') + ' ').includes(' ' + w.toLowerCase() + ' '));
    const bank = others.flatMap((x) => x.words).filter((w) => w[1]);
    const mean = shuffle(d.words.filter((w) => has(w[0]) >= 0 && (LANG !== 'ar' || w[1]))).slice(0, 3).map((w) => {
      const ar = LANG === 'ar', right = ar ? w[1] : w[0], rest = [];
      for (const o of shuffle([...d.words, ...bank])) { const v = ar ? o[1] : o[0]; if (v && v.toLowerCase() !== right.toLowerCase() && !rest.includes(v) && rest.length < 2) rest.push(v); }
      return { w: w[0], i: has(w[0]), right, opts: shuffle([right, ...rest]), pick: null };
    });
    X = { d, step: 0, heard: false, gist: null, opts: shuffle([d, ...others.slice(0, 2)]), q: pool.map((i) => question(d, i)), at: 0, mean, r0: rate(d.lv), escaped: [], role: null, show: true };
    view();
  }
  function view() { [gist, catchView, meanView, roleView, result][X.step](); }
  function advance() {
    halt();
    if (X.step === 1 && X.at < X.q.length - 1) { X.at++; catchView(); return hear(); }
    if (X.step === 2 && X.at < X.mean.length - 1) { X.at++; meanView(); return hearMean(); }
    if (X.fix) { X.step = 4; return result(); }
    X.step++; if (X.step === 2 && !X.mean.length) X.step++;
    X.at = 0; view();
    if (X.step === 1) hear(); else if (X.step === 2) hearMean();
  }

  /* 1. listen without text */
  function gist() {
    const a = X.gist;
    page(`${stage()}<div class="ear-ctl"><button type="button" class="btn pri" data-ear="all">▶ ${X.heard ? L('اسمع تاني', 'Listen again', 'আবার শুনুন', 'फिर सुनें') : L('اسمع من غير نص', 'Listen without text', 'লেখা ছাড়া শুনুন', 'बिना पाठ के सुनें')}</button>${noiseBtn()}</div>
<h2>${L('الحوار عن إيه؟', 'What is it about?', 'সংলাপটি কী নিয়ে?', 'संवाद किस बारे में है?')}</h2><div class="col">${X.opts.map((o, i) => `<button type="button" class="op ${LANG === 'ar' ? '' : 'en'} ${a == null ? '' : o === X.d ? 'good' : i === a ? 'bad' : ''}" data-ear="gist" data-i="${i}" ${a == null ? '' : 'disabled'}>${esc(name(o))}</button>`).join('')}</div>${a == null ? '' : `<div class="mt">${next()}</div>`}`);
  }
  async function playAll() {
    const d = X.d, r = rate(d.lv), rows = d.rows.slice(0, 14); let ok = true; const me = X;
    for (let i = 0; i < rows.length; i++) {
      light(rows[i].who); bar(i / rows.length);
      ok = await play(rows[i].seg, r); if (!ok || me !== X) break;
      ok = await wait(220); if (!ok) break;
    }
    if (me !== X) return;
    if (ok === null) bad();
    if (ok) { light(''); bar(1); cafe(false); X.heard = true; }
  }

  /* 2. catch the words */
  const Q = () => X.q[X.at];
  function catchView() {
    const q = Q(), full = q.put.filter((x) => x != null).length === q.want.length, r = rate(q.d.lv);
    const used = new Set(q.put);
    const sentence = q.words.map((w, k) => {
      const g = k - q.from; if (g < 0 || g >= q.want.length) return esc(w);
      const tail = (w.match(/[^A-Za-z0-9]+$/) || [''])[0];
      if (q.shown) return `<span class="ear-gap good">${esc(q.want[g])}</span>${esc(tail)}`;
      const p = q.put[g], txt = p == null ? '' : q.tiles[p], mark = full ? (txt.toLowerCase() === q.want[g].toLowerCase() ? 'good' : 'bad') : '';
      return `<button type="button" class="ear-gap ${mark}" data-ear="undo" data-i="${g}" aria-label="${txt ? esc(txt) : L('خانة فاضية', 'empty place', 'খালি ঘর', 'खाली जगह')}">${esc(txt) || '&nbsp;'}</button>${esc(tail)}`;
    }).join(' ');
    const ns = notes(q.words, Math.max(0, q.from - 1), q.from + q.want.length - 1);
    page(`<div class="row"><b><bdi dir="ltr">${X.at + 1} / ${X.q.length}</bdi></b><span class="sp"></span><span class="mut sm">${L('سرعة أذنك', 'Ear speed', 'কানের গতি', 'कान की रफ़्तार')} <b dir="ltr">${times(r)}</b></span></div>
<div class="ear-ctl"><button type="button" class="btn pri" data-ear="hear">▶ ${L('اسمع', 'Listen', 'শুনুন', 'सुनें')}</button><button type="button" class="btn" data-ear="slow">${L('أبطأ', 'Slower', 'আস্তে', 'धीमे')}</button>${noiseBtn()}</div>
<p class="ear-say en">${sentence}</p>
${q.shown ? `<div class="ear-why" role="status"><h3>${q.first ? L('لقطتها من أول مرة', 'Caught first time', 'প্রথমবারেই ধরেছেন', 'पहली बार में पकड़ लिया') : L('ليه هربت منك؟', 'Why did it escape?', 'কেন ছুটে গেল?', 'क्यों छूट गया?')}</h3>${ns.length ? `<ul>${whyHtml(ns)}</ul>` : `<p>${L('مفيش حيلة في النطق هنا. اسمعها مرتين وهتثبت.', 'No pronunciation trick here. Hear it twice and it will stick.', 'এখানে উচ্চারণের কৌশল নেই। দুবার শুনলেই মনে থাকবে।', 'यहाँ उच्चारण की कोई चाल नहीं। दो बार सुनिए, याद रह जाएगा।')}</p>`}</div>${next()}`
      : `<div class="ear-tiles">${q.tiles.map((t, i) => `<button type="button" data-ear="tile" data-i="${i}" ${used.has(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>
${full ? `<p class="c mut" role="status">${L('قربت. اسمع أبطأ وصلّح الأحمر.', 'Close. Listen slower and fix the red words.', 'কাছাকাছি। আস্তে শুনে লালগুলো ঠিক করুন।', 'क़रीब हैं। धीमे सुनकर लाल शब्द ठीक करें।')}</p>` : ''}
<div class="c mt"><button type="button" class="btn sm ghost" data-ear="reveal">${L('ورّيني الإجابة', 'Show the answer', 'উত্তর দেখান', 'जवाब दिखाएँ')}</button></div>`}`);
  }
  const hear = async (k = 1) => { const q = Q(), me = X, r = await play(q.row.seg, clamp(rate(q.d.lv) * k, .55, 1.5)); if (r === null && me === X) bad(); if (r) cafe(false); };
  function remember(q, g) {
    const at = q.from + g, w = q.want[g].toLowerCase(), key = q.d.id + '|' + q.i + '|' + at;
    const n = notes(q.words, Math.max(0, at - 1), at).find((x) => x.w === at || ((x.k === 'link' || x.k === 'drop') && x.w === at - 1));
    M.miss[key] = { w, id: q.d.id, i: q.i, at, step: 0, due: today() + 1 };
    if (!X.escaped.some((e) => e.w === w)) X.escaped.push({ w, q, n });
    const keys = Object.keys(M.miss); if (keys.length > 120) delete M.miss[keys[0]];
  }
  function check(q) {
    const wrong = q.want.map((w, g) => (q.tiles[q.put[g]] || '').toLowerCase() === w.toLowerCase() ? -1 : g).filter((g) => g >= 0);
    if (q.first === null) score(q, wrong);
    if (!wrong.length) { q.shown = true; }
  }
  function score(q, wrong) {
    q.first = !wrong.length; M.seen++; if (q.first) M.right++;
    M.rate = clamp(Math.round((rate(q.d.lv) + (q.first ? .03 : -.03)) * 100) / 100, .7, 1.4);
    if (X.fix) {
      const m = M.miss[q.key];
      if (m) { const hit = !wrong.includes(m.at - q.from); if (hit) { m.step++; if (m.step > 3) delete M.miss[q.key]; else m.due = today() + [1, 3, 7, 21][m.step]; } else { m.step = 0; m.due = today() + 1; X.escaped.push({ w: m.w, q, n: null }); } }
    } else {                                    // keep the two most useful misses of a sentence, not all of them
      const ns = notes(q.words, q.from, q.from + q.want.length - 1), has = (g) => ns.some((n) => n.w === q.from + g);
      wrong.slice().sort((a, b) => has(b) - has(a) || q.want[b].length - q.want[a].length).slice(0, 2).sort((a, b) => a - b).forEach((g) => remember(q, g));
    }
    save();
  }

  /* 3. understand the key words */
  const hearMean = async () => { const m = X.mean[X.at]; if (m) { const r = await play(X.d.rows[m.i].seg, rate(X.d.lv)); if (r === null) bad(); } };
  function meanView() {
    const m = X.mean[X.at], ar = LANG === 'ar', t = X.d.rows[m.i].t, rx = new RegExp('(' + m.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'), parts = t.split(rx);
    const line = parts.map((p, k) => (k === 1 ? (ar || m.pick != null ? `<b class="ear-gap good">${esc(p)}</b>` : '<span class="ear-gap">&nbsp;</span>') : esc(p))).join('');
    page(`<div class="ear-ctl"><button type="button" class="btn pri" data-ear="hearmean">▶ ${L('اسمع', 'Listen', 'শুনুন', 'सुनें')}</button></div><p class="ear-say en">${line}</p>
<h2>${ar ? `<bdi class="en">${esc(m.w)}</bdi> معناها إيه هنا؟` : L('', 'Which word did you hear?', 'কোন শব্দটি শুনলেন?', 'कौन-सा शब्द सुना?')}</h2>
<div class="col">${m.opts.map((o, i) => `<button type="button" class="op ${ar ? '' : 'en'} ${m.pick == null ? '' : o === m.right ? 'good' : i === m.pick ? 'bad' : ''}" data-ear="mean" data-i="${i}" ${m.pick == null ? '' : 'disabled'}>${esc(o)}</button>`).join('')}</div>${m.pick == null ? '' : `<div class="mt">${next()}</div>`}`);
  }

  /* 4. take a role in the same conversation */
  function roleView() {
    if (!X.role) return page(`<h2>${L('ادخل الحوار بنفسك', 'Step into the conversation', 'নিজেই সংলাপে ঢুকুন', 'खुद संवाद में शामिल हों')}</h2><p>${L('اختار شخص. هنسكت صوته، وأنت تقول كلامه بصوتك. مفيش تسجيل ولا حد بيسمعك.', 'Pick a person. Their voice goes quiet and you say their lines out loud. Nothing is recorded.', 'একজনকে বেছে নিন। তার কণ্ঠ থামবে, আপনি তার কথা জোরে বলবেন। কিছুই রেকর্ড হয় না।', 'एक व्यक्ति चुनें। उसकी आवाज़ बंद होगी और आप उसकी बातें बोलेंगे। कुछ भी रिकॉर्ड नहीं होता।')}</p>
<div class="col">${X.d.who.slice(0, 4).map((w, i) => { const f = X.d.rows.find((r) => r.who === w); return `<button type="button" class="op en" data-ear="role" data-i="${i}"><b>${esc(w)}</b><br><small>${esc(f.t)}</small></button>`; }).join('')}</div>
<div class="c mt"><button type="button" class="btn ghost" data-ear="finish">${L('مش دلوقتي', 'Not now', 'এখন না', 'अभी नहीं')}</button></div>`);
    page(`${stage('<p class="ear-turn en" id="ear-line" aria-live="polite"></p><p id="ear-hint" style="min-height:1.6em;margin:0"></p>')}
<div class="ear-ctl"><button type="button" class="btn pri" data-ear="said" id="ear-said" disabled>${L('قلتها، كمّل', 'Said it, go on', 'বলেছি, এগোন', 'बोल दिया, आगे')}</button><button type="button" class="btn" data-ear="text" aria-pressed="${X.show}">${X.show ? L('خبّي كلامي', 'Hide my lines', 'আমার কথা লুকান', 'मेरी पंक्तियाँ छिपाएँ') : L('ورّيني كلامي', 'Show my lines', 'আমার কথা দেখান', 'मेरी पंक्तियाँ दिखाएँ')}</button></div><div class="c"><button type="button" class="btn ghost" data-ear="finish">${L('إنهاء', 'Finish', 'শেষ', 'समाप्त')}</button></div>`);
  }
  let said = null;
  async function roleRun() {
    const me = X, d = X.d, rows = d.rows.slice(0, 12), r = rate(d.lv), el = (id) => document.getElementById(id); let ok = true;
    for (let i = 0; i < rows.length && me === X && X.step === 3; i++) {
      const row = rows[i], mine = row.who === X.role, line = el('ear-line'); if (!line) return;
      light(row.who); bar(i / rows.length); line.textContent = mine ? row.t : ''; line.classList.toggle('hide', mine && !X.show);
      el('ear-hint').textContent = mine ? L('دورك. قولها بصوتك.', 'Your turn. Say it out loud.', 'আপনার পালা। জোরে বলুন।', 'आपकी बारी। ज़ोर से बोलिए।') : ''; el('ear-said').disabled = !mine;
      if (mine) {
        const me2 = ++tok; try { au.pause(); } catch {}
        ok = await new Promise((res) => { said = () => res(true); const iv = setInterval(() => { if (me2 !== tok) { clearInterval(iv); res(false); } }, 120); said.clear = () => clearInterval(iv); });
        said?.clear?.(); said = null;
      } else ok = await play(row.seg, r);
      if (ok === null) { bad(); return; }
      if (!ok) return;
      if (!await wait(160)) return;
    }
    if (me === X && X.step === 3) finish();
  }
  function finish() { halt(); X.step = 4; result(); }

  /* result */
  function result() {
    const q = X.q, got = q.filter((x) => x.first).length, pct = q.length ? Math.round(got / q.length * 100) : 100;
    if (!X.fix && !X.saved) { X.saved = true; M.done[X.d.id] = Math.max(M.done[X.d.id] || 0, pct); save(); window.rbStats?.done?.('ear/' + X.d.id, X.d.en); }
    const n = X.fix ? null : nextOf(X.d.lv, X.d.id), lv = X.d?.lv || level();
    keepTop(() => set(`<div class="ear" data-ear-page><section class="ear-top"><h1>${L(`لقطت ${got} من ${q.length} من أول مرة`, `You caught ${got} of ${q.length} first time`, `প্রথমবারে ${q.length}টির মধ্যে ${got}টি ধরেছেন`, `पहली बार में ${q.length} में से ${got} पकड़े`)}</h1>
<p>${L('سرعة أذنك', 'Ear speed', 'কানের গতি', 'कान की रफ़्तार')}: <b dir="ltr">${times(X.r0)} → ${times(rate(lv))}</b></p>
${n ? `<a class="btn" href="${esc(href(n))}">${L('الحوار التالي', 'Next dialogue', 'পরের সংলাপ', 'अगला संवाद')}: ${esc(name(n))}</a>` : ''}<a class="btn" href="#ear">${L('غرفة الأذن', 'The Ear Room', 'কানের ঘর', 'कान का कमरा')}</a></section>
${X.escaped.length ? `<div class="ear-why"><h3>${L('هربت منك، وهترجع لك بكرة', 'These escaped; they come back tomorrow', 'এগুলো ছুটে গেছে; কাল আবার আসবে', 'ये छूट गए; कल फिर आएँगे')}</h3><ul>${X.escaped.map((e, i) => `<li><button type="button" class="btn sm" data-ear="again" data-i="${i}" aria-label="${L('اسمع الجملة', 'Hear the sentence', 'বাক্যটি শুনুন', 'वाक्य सुनें')}: ${esc(e.w)}">▶</button><bdi class="en" dir="ltr">${esc(e.n ? e.n.x : e.w.replace(/^i(?=$|')/, 'I'))}</bdi><span>${e.n ? WHY[e.n.k](e.n) : ''}</span></li>`).join('')}</ul></div>` : `<p class="mt">${L('مفيش كلمة هربت منك. جرّب المرة الجاية مع دوشة الكافيه.', 'No word escaped. Next time, try it with café noise.', 'কোনো শব্দ ছুটে যায়নি। পরের বার ক্যাফের শব্দে চেষ্টা করুন।', 'कोई शब्द नहीं छूटा। अगली बार कैफ़े के शोर में आज़माएँ।')}</p>`}
${X.d && !X.fix ? `<details class="card mt"><summary><b>${L('نص الحوار كامل', 'Full transcript', 'পুরো সংলাপ', 'पूरा संवाद')}</b></summary><div dir="ltr" class="en" style="text-align:left">${X.d.rows.map((r) => `<p><b>${esc(r.who)}:</b> ${esc(r.t)}</p>`).join('')}</div></details>` : ''}</div>`));
  }

  /* bring back escaped words */
  function fix() {
    halt();
    const q = due().slice(0, 8).map((m) => {
      const d = LIST.find((x) => x.id === m.id), key = m.id + '|' + m.i + '|' + m.at;
      if (!d || !d.rows[m.i] || m.at >= d.rows[m.i].t.split(/\s+/).filter((w) => bare(w)).length) { delete M.miss[key]; return null; }
      return Object.assign(question(d, m.i, m.at), { key });
    }).filter(Boolean);
    save(); if (!q.length) return go('ear');
    X = { fix: true, d: q[0].d, step: 1, q, at: 0, mean: [], r0: rate(level()), escaped: [] };
    catchView();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest?.('[data-ear],[data-ear-lv],[data-ear-more]'); if (!t || !t.closest('[data-ear-page]')) return;
    if (t.dataset.earLv) { M.level = t.dataset.earLv; more = false; save(); return keepY(hub); }
    if ('earMore' in t.dataset) { more = true; return keepY(hub); }
    const i = Number(t.dataset.i), a = t.dataset.ear; if (!X) return;
    if (a === 'next') return advance();
    if (a === 'all') return void playAll();
    if (a === 'gist') { X.gist = i; return keepY(gist); }
    if (a === 'hear') return void hear();
    if (a === 'slow') return void hear(.75);
    if (a === 'hearmean') return void hearMean();
    if (a === 'mean') { X.mean[X.at].pick = i; keepY(meanView); return; }
    if (a === 'noise') { M.noise = !M.noise; save(); if (!M.noise) cafe(false); return keepY(view); }
    if (a === 'tile') { const q = Q(); if (q.shown) return; let g = 0; while (q.put[g] != null) g++; if (g >= q.want.length) return; q.put[g] = i; if (q.put.filter((x) => x != null).length === q.want.length) check(q); return keepY(catchView); }
    if (a === 'undo') { const q = Q(); delete q.put[i]; while (q.put.length && q.put[q.put.length - 1] == null) q.put.pop(); return keepY(catchView); }
    if (a === 'reveal') { const q = Q(); if (q.first === null) score(q, q.want.map((w, g) => ((q.tiles[q.put[g]] || '').toLowerCase() === w.toLowerCase() ? -1 : g)).filter((g) => g >= 0)); q.shown = true; return keepY(catchView); }
    if (a === 'role') { X.role = X.d.who[i]; roleView(); return void roleRun(); }
    if (a === 'said') return said?.();
    if (a === 'text') { X.show = !X.show; t.setAttribute('aria-pressed', X.show); t.textContent = X.show ? L('خبّي كلامي', 'Hide my lines', 'আমার কথা লুকান', 'मेरी पंक्तियाँ छिपाएँ') : L('ورّيني كلامي', 'Show my lines', 'আমার কথা দেখান', 'मेरी पंक्तियाँ दिखाएँ'); const l = document.getElementById('ear-line'); if (l) l.classList.toggle('hide', !X.show && l.textContent !== ''); return; }
    if (a === 'finish') return finish();
    if (a === 'again') { const x = X.escaped[i]; return void play(x.q.row.seg, .85); }
  });

  V.ear = async (id) => {
    const route = location.hash; set('<div class="empty" role="status">…</div>');
    try { await dialogues(); } catch { if (location.hash === route) set(`<div class="card" role="alert"><p>${L('التسجيلات ما حمّلتش. اتأكد من النت.', 'The recordings did not load. Check your connection.', 'রেকর্ডিং লোড হয়নি। ইন্টারনেট দেখুন।', 'रिकॉर्डिंग लोड नहीं हुई। इंटरनेट जाँचें।')}</p><a class="btn" href="#listen">${L('الاستماع', 'Listening', 'শোনা', 'सुनना')}</a></div>`); return; }
    if (location.hash !== route) return;
    if (!id) return hub();
    if (id === 'fix') return fix();
    const d = LIST.find((x) => x.id === id); return d ? start(d) : go('ear');
  };
  V.earCard = () => `<a class="card next mb" href="#ear" style="display:block;text-decoration:none"><h2 style="margin:4px 0">👂 ${L('غرفة الأذن', 'The Ear Room', 'কানের ঘর', 'कान का कमरा')}</h2><div>${L('اسمع حوار حقيقي، القط الكلمات اللي بتهرب منك، واعرف ليه.', 'Hear a real conversation, catch the words you miss, and find out why.', 'একটি সংলাপ শুনুন, ছুটে যাওয়া শব্দ ধরুন, আর কারণ জানুন।', 'एक बातचीत सुनें, छूटे शब्द पकड़ें और वजह जानें।')}</div></a>`;
  if (/^#(ear|listen)(\/|$)/.test(location.hash) && S.ready) render();
})();
