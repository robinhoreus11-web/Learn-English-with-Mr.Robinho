/* Mr. Robinho — «ساعة روبينيو» / Robinho Hour (#hour): one text of the platform a day, studied with every skill.
   The clock is the plan: 15, 30 or 60 minutes, shared between listening and reading, speaking and writing, words and mistakes, and fluency.
   What the learner misses in one step comes back in the next steps, and again after 1, 3, 7, 16 and 35 days.
   Texts, voices and pictures are the platform's own (epLibrary, index.json), plus the credited VOA episodes of «World podcasts» (rb-hour-voa.json).
   rb-hour-words.json holds the time of every spoken word. After the plan: a short video or a podcast episode, told back to the teacher (#hour/watch, #hour/pod).
   The AI teacher answers through the Worker (/plan, /stt). Progress and voice recordings stay on this device (rb_hour_v1, IndexedDB rb_hour). */
(() => {
  'use strict';
  if (window.rbHour) return;
  const L = (ar, en, bn, hi) => ({ ar, en, bn, hi })[LANG] || en;
  const AIL = () => ({ ar: 'Arabic', en: 'English', bn: 'Bengali', hi: 'Hindi' })[LANG] || 'English';
  const OWN = () => ({ ar: ['ar', 'عربي'], bn: ['bn', 'বাংলা'], hi: ['hi', 'हिन्दी'] })[LANG] || null;      // the learner's own language for the microphone
  const el = (id) => document.getElementById(id);
  const VER = '3';

  /* ---------- what is kept on the device ---------- */
  const KEY = 'rb_hour_v1';
  const M = Object.assign({ v: 1, cfg: { min: 60, lv: '', goal: 'hotel', weak: 'speak' }, used: [], deck: [], days: {}, run: null }, ls.get(KEY, {}));
  M.cfg = Object.assign({ min: 60, lv: '', goal: 'hotel', weak: 'speak' }, M.cfg);
  if (!M.cfg.lv) { const g = ls.get('rb_guest_level', ''); if (LEVELS.includes(g)) M.cfg.lv = g; }
  const save = () => ls.set(KEY, M);
  const day = (add = 0) => { const d = new Date(); d.setDate(d.getDate() + add); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
  const studied = () => Object.keys(M.days).sort();
  const mmss = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const avg = (a) => { a = a.filter((x) => x != null && isFinite(x)); return a.length ? a.reduce((n, x) => n + x, 0) / a.length : null; };
  const plain = (s) => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

  /* recordings of the learner's voice: the first one, and the latest few */
  const voices = {
    db: null,
    open() { return this.db || (this.db = new Promise((ok, no) => { const r = indexedDB.open('rb_hour', 1); r.onupgradeneeded = () => r.result.createObjectStore('voice', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }).catch((e) => { this.db = null; throw e; })); },
    async run(mode, fn) { const db = await this.open(); return new Promise((ok, no) => { const t = db.transaction('voice', mode), q = fn(t.objectStore('voice')); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); },
    async all() { try { return (await this.run('readonly', (s) => s.getAll())).sort((a, b) => a.d.localeCompare(b.d)); } catch { return []; } },
    async add(id, blob, info) { try { await this.run('readwrite', (s) => s.put({ id, blob, d: day(), ...info })); const a = (await this.all()).filter((x) => x.id !== 'first'); for (const x of a.slice(0, -5)) await this.run('readwrite', (s) => s.delete(x.id)); } catch { /* private mode: the comparison is simply not offered */ } },
    async clear() { try { await this.run('readwrite', (s) => s.clear()); } catch {} },
  };

  /* ---------- the split of the time ---------- */
  // i: listening and reading, o: speaking and writing, w: words and mistakes, f: fluency
  const KIND = { recall: 'w', listen: 'i', dict: 'w', read: 'i', shadow: 'f', talk: 'o', retell: 'f', write: 'o', report: 'w' };
  const SPLIT = {
    60: { recall: 6, listen: 7, dict: 5, read: 8, shadow: 7, talk: 8, retell: 8, write: 7, report: 4 },       // 15 minutes of each kind
    30: { recall: 3, listen: 5, read: 4, shadow: 4, talk: 5, retell: 3, write: 4, report: 2 },
    '15a': { recall: 2, listen: 4, shadow: 3, talk: 5, report: 1 },                                            // a short day hears and speaks, the next one reads and writes
    '15b': { recall: 2, read: 4, retell: 3, write: 5, report: 1 },
  };
  const SHIFT = {
    60: { speak: { talk: 2, retell: 1, read: -2, write: -1 }, listen: { listen: 2, dict: 1, read: -2, write: -1 }, read: { read: 3, dict: -1, shadow: -1, retell: -1 }, write: { write: 3, read: -1, shadow: -1, retell: -1 } },
    30: { speak: { talk: 1, retell: 1, read: -1, write: -1 }, listen: { listen: 2, read: -1, write: -1 }, read: { read: 2, shadow: -1, write: -1 }, write: { write: 2, listen: -1, shadow: -1 } },
  };
  const SKILL = { listen: ['listen', 'dict'], read: ['read'], speak: ['shadow', 'talk', 'retell'], write: ['write'] };
  // the skill that gets more minutes: measured over the last three days, or the learner's own word until then
  function weakest() {
    const last = studied().slice(-3).map((d) => M.days[d].sc || {});
    if (last.length >= 2) { const a = ['listen', 'read', 'speak', 'write'].map((k) => [k, avg(last.map((x) => x[k]))]).filter((x) => x[1] != null).sort((x, y) => x[1] - y[1]); if (a.length >= 2 && a[a.length - 1][1] - a[0][1] >= 8) return { k: a[0][0], score: Math.round(a[0][1]) }; }
    return { k: M.cfg.weak, score: null };
  }
  function split(min = M.cfg.min) {
    const w = weakest().k;
    if (min === 15) { const n = studied().length, second = ['read', 'write'].includes(w) ? 0 : 1; return Object.entries(SPLIT[n % 2 === second ? '15b' : '15a']); }
    const t = { ...SPLIT[min] }; for (const [k, v] of Object.entries(SHIFT[min][w] || {})) t[k] += v;
    return Object.entries(t);
  }
  const TALK_GOAL = { 15: 90, 30: 180, 60: 300 };                                                             // seconds of the learner's own voice

  /* ---------- today's text ---------- */
  let LIB = null, IDX = null, TIMES = null, VOA = new Map();
  const GOALS = {
    hotel: /\b(hotel|guests?|rooms?|reception(?:ist)?|book(?:ed|ing)?|check(?:ing|ed)?[- ]?(?:in|out)|bill|breakfast|luggage|suitcase|restaurant|waiter|customers?|complain\w*|housekeeping|menu|front desk|room service|late check)\b/gi,
    work: /\b(job|work\w*|office|boss|managers?|interview|colleagues?|meetings?|e-?mails?|team|company|project|report|customers?|experience)\b/gi,
    travel: /\b(airport|passport|taxi|bus|train|station|tickets?|flights?|suitcase|map|tourists?|travel\w*|trip|hotel|directions?|abroad|gate)\b/gi,
    daily: null,
  };
  const THEMES = { hotel: ['hotel', 'food', 'work', 'travel'], work: ['work', 'study', 'tech'], travel: ['travel', 'hotel', 'papers', 'emergency'] };
  const ready = async () => {
    [LIB, IDX] = await Promise.all([epLibrary(), nrecLoad()]);
    if (!TIMES) [TIMES, VOA] = await Promise.all([fetch('rb-hour-words.json?v=' + VER).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
      fetch('rb-hour-voa.json?v=' + VER).then((r) => (r.ok ? r.json() : [])).catch(() => []).then((a) => new Map(a.map((x) => [x.id, { id: x.id, type: 'voa', title: x.title, titleAr: '', level: x.level, art: '', credit: x.credit, w: x.words, s: x.sum, rows: x.rows.map((r) => [r[0], r[1]]), recorded: x.rows.map((r) => [x.file, r[2], r[3]]) }])))]);
  };
  const item = (id) => VOA.get(id) || LIB.get(id), srcOf = (f) => (typeof f === 'string' ? f : NREC.base + IDX.f[f]);   // a VOA row names its own file
  const built = new Map();
  /* rows with their recording, cut into short spoken pieces ("units") at real silences */
  function build(id) {
    if (built.has(id)) return built.get(id);
    const p = item(id); if (!p) return null;
    const rows = [], units = [], qa = [];
    p.rows.forEach(([who, text], i) => {
      const s = p.recorded?.[i] || IDX.m[nrecKey(text)]; if (!s) return;
      if (p.type === 'story' && who) { qa.push({ q: qa.length % 2 === 0, text, s }); return; }
      const tk = text.split(/\s+/).filter(Boolean), dur = s[2] - s[1], T = TIMES[nrecKey(text)];
      let w = null; if (T && T[0].length === tk.length + 1) { w = []; let c = 0; for (const x of T[0]) w.push((c += x) * 10); }
      if (!w) { const n = tk.map((x) => x.length + 2), all = n.reduce((a, b) => a + b, 0); let c = 0; w = [0]; for (const x of n) w.push(Math.round((c += x) / all * dur)); }
      const r = rows.push({ who, text, tk, w, f: s[0], a: s[1], b: s[2] }) - 1;
      const cut = T && T[1] ? T[1].reduce((a, x, k) => (k % 2 ? a[a.length - 1].push(x * 10) : a.push([x]), a), []) : [];
      let parts = [], from = 0, t = 0; for (const [k, ms] of [...cut, [tk.length, dur]]) { parts.push({ i0: from, i1: k, t0: t, t1: ms }); from = k; t = ms; }
      // "Yes!" or "Good dog." is too short to practise alone: it joins its neighbour
      for (let k = 0; k < parts.length; k++) { const x = parts[k]; if (x.i1 - x.i0 >= 4 || parts.length === 1) continue; const next = parts[k + 1], prev = parts[k - 1], len = (y) => y.i1 - y.i0;
        if (next && len(next) + len(x) <= 16) { next.i0 = x.i0; next.t0 = x.t0; parts.splice(k--, 1); } else if (prev && len(prev) + len(x) <= 18) { prev.i1 = x.i1; prev.t1 = x.t1; parts.splice(k--, 1); } }
      for (const x of parts) units.push({ r, ...x, f: s[0], a: s[1] + x.t0, b: s[1] + x.t1, last: x.i1 === tk.length, n: x.i1 - x.i0, text: tk.slice(x.i0, x.i1).join(' ') });
    });
    const V4 = (a) => L(...a), aid = p.type === 'voa' ? { words: [], expressions: [], summary: V4(p.s) } : epAids(p), D = window.RB_LIB, own = id.split(':')[1];
    const quiz = p.type === 'read' ? D?.reading.texts.find((x) => x.id === own)?.q : p.type === 'podcast' ? D?.listening.topics.find((x) => x.id === own)?.podcast.q : p.type === 'conversation' ? D?.listening.convos.find((x) => x.id === own)?.q : null;
    const text = rows.map((x) => x.text).join(' ');
    const inText = (x) => plain(' ' + text + ' ').includes(plain(x));
    const seen = new Set(), pairs = [...aid.words, ...(p.type === 'read' ? p.words || [] : []), ...aid.expressions].filter((x) => x && x[0] && inText(x[0]) && !seen.has(plain(x[0])) && seen.add(plain(x[0])));
    const T0 = p.type === 'read' ? D?.reading.texts.find((x) => x.id === own) : null, def = new Map((T0?.gloss || []).map((g) => [plain(g.w), g.en]));
    const E = { id, type: p.type, title: p.title, titleAr: p.titleAr, level: p.level || 'B1', art: epSafeArt(p.art), credit: p.credit || '', cover: p.type === 'voa' ? 'cover-voa.svg' : T0 ? CVP() + encodeURIComponent(own) + '.webp?v=' + (CVV[own] || BUILD) : '', rows, units, qa, quiz: (quiz || []).filter((x) => x && x.q && Array.isArray(x.o) && x.o.length >= 2 && Number.isInteger(x.c)), words: p.w ? p.w.map((x) => [x[0], x[1], x[4], { ar: x[1], bn: x[2], hi: x[3] }]) : pairs.map((x) => [x[0], x[1] || '', def.get(plain(x[0])) || '']), summary: aid.summary, sum: EP_META[id] || p.summary_en ? 1 : 0, talk: rows.some((x) => x.who), sec: Math.round(rows.reduce((n, x) => n + (x.b - x.a) / 1000, 0)), wc: rows.reduce((n, x) => n + x.tk.length, 0), text };
    built.set(id, E); return E;
  }
  /* every text that fits: the learner's level first, then his goal, then a change of kind from yesterday; every fourth day comes from «World podcasts» */
  let from = '';                                                                                              // 'world': he asked for a podcast episode today
  const WORLD = ['voa', 'original'];
  function pool() {
    const world = from === 'world', turn = studied().filter((d) => d !== day()).length % 4 === 3, lv = M.cfg.lv || 'B1', at = LEVELS.indexOf(lv), re = GOALS[M.cfg.goal], used = new Set(M.used), last = M.used.length ? String(M.used[M.used.length - 1]).split(':')[0] : '';
    const near = (x) => { const k = LEVELS.indexOf(x || 'B1'); return k < 0 ? 9 : k === at ? 0 : k < at ? at - k : (k - at) * 1.6; };
    const out = [];
    for (const p of [...LIB.values(), ...VOA.values()]) {
      if (!(world ? WORLD : ['read', 'story', 'podcast', 'conversation', 'topic-dialogue', 'original', 'voa']).includes(p.type)) continue;
      const d = near(p.level); if (d > (world ? 3 : 2)) continue;
      if (!p.rows.every((x, i) => p.recorded?.[i] || IDX.m[nrecKey(x[1])])) continue;
      const words = p.rows.filter((x) => p.type !== 'story' || !x[0]).map((x) => x[1]).join(' '), n = words.split(/\s+/).length; if (n < 45) continue;
      // how close it is to his goal: the topic of the platform first, then how much of the text really is about it
      const theme = (THEMES[M.cfg.goal] || []).indexOf(p.topic || ''), hit = re ? Math.min(5, new Set((words.match(re) || []).map((x) => x.toLowerCase())).size) + (theme === 0 ? 4 : theme > 0 ? 1.5 : 0) : 1;
      const h = strH(p.id + '|' + (M.start || '')) % 100 / 100;
      out.push({ id: p.id, s: d * 10 - hit * 1.9 + (p.id.split(':')[0] === last ? 3 : 0) + h * 3 - (turn && WORLD.includes(p.type) ? (p.type === 'voa' ? 16 : 12) : 0) + (used.has(p.id) ? 60 : 0) });
    }
    return out.sort((a, b) => a.s - b.s).map((x) => x.id);
  }
  const pic = (E, cls = '') => (E.cover ? `<img class="${cls} ph-cv" src="${esc(E.cover)}" alt="" decoding="async" onerror="this.remove()">` : E.art ? epArtTag(E.art, cls) : '');
  const sents = (n) => L(n === 1 ? 'جملة واحدة' : n === 2 ? 'جملتين' : n <= 10 ? n + ' جمل' : n + ' جملة', n === 1 ? 'one sentence' : n + ' sentences', n + 'টি বাক্য', n + ' वाक्य');
  let skip = 0;
  // a text needs at least five sentences of a comfortable length for writing, shadowing and retelling
  const textOfDay = () => { const a = pool(); for (let n = 0; n < a.length; n++) { const e = build(a[(skip + n) % a.length]); if (e && e.units.filter((u) => u.n >= 4 && u.n <= 17).length >= 5) { skip += n; return e.id; } } return a[0] || null; };
  const kindName = (t) => ({ read: L('قصة مصوّرة', 'Illustrated story', 'সচিত্র গল্প', 'सचित्र कहानी'), story: L('قصة قصيرة', 'Short story', 'ছোট গল্প', 'छोटी कहानी'), podcast: L('بودكاست', 'Podcast', 'পডকাস্ট', 'पॉडकास्ट'), conversation: L('محادثة', 'Conversation', 'কথোপকথন', 'बातचीत'), 'topic-dialogue': L('حوار من الحياة', 'Real-life dialogue', 'বাস্তব জীবনের সংলাপ', 'असल ज़िंदगी का संवाद'), original: L('حلقة من بودكاست العالم', 'Episode from World podcasts', 'বিশ্বের পডকাস্টের পর্ব', 'दुनिया के पॉडकास्ट का एपिसोड'), voa: L('حلقة VOA من بودكاست العالم', 'VOA episode from World podcasts', 'বিশ্বের পডকাস্ট থেকে VOA পর্ব', 'दुनिया के पॉडकास्ट से VOA एपिसोड') })[t] || '';
  // Arabic data of the platform in the learner's language ('' when there is none)
  const tr = (ar) => { if (!ar) return ''; if (LANG === 'ar') return ar; if (!/[\u0600-\u06ff]/.test(ar)) return LANG === 'en' ? '' : ar; if (LANG === 'en') return ''; const x = window.RBI18N?.t ? RBI18N.t(String(ar)) : ''; return x && !/[\u0600-\u06ff]/.test(x) ? x : ''; };

  /* ---------- playing the platform's recordings, piece by piece ---------- */
  async function play(E, from, to, o = {}) {
    stopSpeech(); const tok = SP.tok, old = SP.slow; setBusy(1); if (o.slow != null) SP.slow = o.slow;
    try {
      for (let i = from; i <= to && tok === SP.tok;) {
        const U = E.units; let j = i; while (j < to && U[j + 1].f === U[i].f && U[j + 1].a >= U[j].b - 40 && U[j + 1].a - U[j].b < 1500) j++;
        const seg = U.slice(i, j + 1).map((u) => [u.a / 1000 + (u.i0 ? .03 : 0), u.b / 1000 - (u.last ? 0 : .1)]), first = i;
        const n = await playRange(srcOf(U[i].f), seg, tok, { onSeg: (k) => o.onUnit?.(first + k), onProg: (k, f) => o.onTime?.(first + k, (seg[k][0] + f * (seg[k][1] - seg[k][0])) * 1000 - (U[first + k].a - U[first + k].t0)) });
        if (tok !== SP.tok) return false; if (n < seg.length) { voiceUnavailable(tok); return false; } i = j + 1;
      }
      return tok === SP.tok;
    } finally { SP.slow = old; if (tok === SP.tok) setBusy(-1); }
  }
  // one word exactly where it was said, a little slower
  async function playWord(E, r, k) { const x = E.rows[r], a = x.a + x.w[k], b = x.a + x.w[k + 1]; stopSpeech(); const tok = SP.tok, old = SP.slow; setBusy(1); SP.slow = true; try { await playRange(srcOf(x.f), [[Math.max(0, a / 1000 - .02), Math.max(b / 1000 - .06, a / 1000 + .16)]], tok, {}); } finally { SP.slow = old; if (tok === SP.tok) setBusy(-1); } }
  /* text whose words can be tapped and light up with the voice */
  const wordsHtml = (E, u) => { const x = E.units[u]; return E.rows[x.r].tk.slice(x.i0, x.i1).map((t, k) => `<span class="ph-t" data-r="${x.r}" data-k="${x.i0 + k}">${esc(t)}</span>`).join(' '); };
  function lightUp(root, E, u, ms) { const x = E.units[u], w = E.rows[x.r].w; root.querySelectorAll('.ph-t.on').forEach((n) => n.classList.remove('on')); let k = x.i0; while (k + 1 < x.i1 && w[k + 1] <= ms + 40) k++; root.querySelector(`.ph-t[data-r="${x.r}"][data-k="${k}"]`)?.classList.add('on'); }

  /* ---------- the microphone: text, seconds of real speech, time before the first word, long pauses ---------- */
  let REC = null;
  const onHour = () => /^#hour(\/|$)/.test(location.hash);
  const halt = () => { if (REC) { REC.stop('route'); REC = null; } stopSpeech(); };
  addEventListener('hashchange', () => { if (REC) halt(); }); addEventListener('pagehide', () => { if (REC) halt(); });
  function measure(pcm, sr) {
    const fr = Math.round(sr * .02), n = Math.floor(pcm.length / fr), db = new Float32Array(n);
    for (let f = 0; f < n; f++) { let s = 0; for (let k = f * fr; k < (f + 1) * fr; k++) s += pcm[k] * pcm[k]; db[f] = dbOf(Math.sqrt(s / fr)); }
    const o = [...db].sort((a, b) => a - b), thr = Math.max((o[Math.floor(n * .15)] ?? -90) + 8, (o[Math.floor(n * .97)] ?? -90) - 35, -55);
    let first = -1, last = -1, talk = 0, pauses = 0;
    for (let f = 0; f < n; f++) if (db[f] > thr) { if (first < 0) first = f; else { const g = f - last - 1; if (g >= 35) pauses++; else if (g > 0 && g < 15) talk += g; } last = f; talk++; }
    return { first: first < 0 ? null : first * 20, talk: talk * 20, pauses, span: first < 0 ? 0 : (last - first + 1) * 20 };
  }
  async function hearText(wav, lang) {
    if (Date.now() < STT.until) return '';
    const audio = await blobB64(wav);
    for (let i = 0; i < 2; i++) {
      const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 14000);
      try {
        const q = await fetch(AI_SITE + '/stt', { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ audio, lite: 1, lang }) });
        if (q.ok) { const j = await q.json(); return typeof j.text === 'string' ? cleanHeard(j.text) : ''; }
        if (q.status === 429) { STT.until = Date.now() + 60000; return ''; }
        if (q.status < 500) return '';
      } catch { /* once more */ } finally { clearTimeout(tm); }
    }
    return '';
  }
  const micSay = {
    none: () => L('المتصفح ده ما بيفتحش الميكروفون. جرّب Safari أو Chrome، أو اكتب بإيدك.', 'This browser cannot use the microphone. Try Safari or Chrome, or type instead.', 'এই ব্রাউজারে মাইক্রোফোন চলে না। Safari বা Chrome ব্যবহার করুন, বা লিখুন।', 'यह ब्राउज़र माइक्रोफ़ोन नहीं खोल पाता। Safari या Chrome आज़माएँ, या लिखिए।'),
    open: () => L('الميكروفون اتفتح. دوس عليه وابدأ.', 'The microphone is on. Press it and start.', 'মাইক্রোফোন চালু হয়েছে। চেপে শুরু করুন।', 'माइक्रोफ़ोन चालू हो गया। दबाइए और शुरू कीजिए।'),
    silent: () => L('ما سمعتش صوتك. قرّب الموبايل واتكلم.', 'I did not hear you. Hold the phone closer and speak.', 'আপনার কথা শোনা যায়নি। ফোনটা কাছে ধরে বলুন।', 'आपकी आवाज़ नहीं सुनाई दी। फ़ोन पास रखकर बोलिए।'),
    text: () => L('ما قدرتش أكتب كلامك المرة دي. جرّب تاني، أو اكتبه بإيدك.', 'I could not write down your words this time. Try again, or type them.', 'এবার আপনার কথা লেখা গেল না। আবার চেষ্টা করুন, বা লিখে দিন।', 'इस बार आपकी बात लिखी नहीं जा सकी। फिर कोशिश कीजिए, या लिख दीजिए।'),
  };
  /* The microphone's switch is in another place on every device, so the message says where it is (the owner himself could not find it). */
  const micNo = (e) => /NotAllowed|Permission|Security/i.test((e?.name || '') + (e?.message || ''));
  function micFail(e, say) {
    const n = (e?.name || '') + ' ' + (e?.message || ''), ua = navigator.userAgent, ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    if (!micNo(e)) {
      if (/NotFound|Overconstrained/i.test(n)) return L('مفيش ميكروفون متوصل بالجهاز. وصّل سماعة بمايك وجرّب تاني، أو اكتب بإيدك.', 'No microphone is connected. Connect a headset with a microphone and try again, or type instead.', 'কোনো মাইক্রোফোন যুক্ত নেই। মাইকসহ হেডসেট লাগিয়ে আবার চেষ্টা করুন, বা লিখুন।', 'कोई माइक्रोफ़ोन जुड़ा नहीं है। माइक वाला हेडसेट लगाकर फिर कोशिश कीजिए, या लिखिए।');
      if (/NotReadable|TrackStart|Abort/i.test(n)) return L('الميكروفون مش بيفتح. غالبًا برنامج تاني بيستخدمه: اقفله وجرّب تاني.', 'The microphone did not open. Another app is probably using it: close it and try again.', 'মাইক্রোফোন খুলছে না। সম্ভবত অন্য অ্যাপ সেটি ব্যবহার করছে: বন্ধ করে আবার চেষ্টা করুন।', 'माइक्रोफ़ोन नहीं खुला। शायद कोई दूसरा ऐप उसे इस्तेमाल कर रहा है: उसे बंद करके फिर कोशिश कीजिए।');
      return micSay.none();
    }
    // the moment the learner allows it, the page says so
    try { navigator.permissions.query({ name: 'microphone' }).then((p) => { p.onchange = () => { if (p.state === 'granted') { p.onchange = null; say?.(micSay.open()); } }; }, () => {}); } catch {}
    if (/FBAN|FBAV|FB_IAB|Instagram/.test(ua)) return L('المتصفح اللي جوه فيسبوك بيقفل الميكروفون. من القايمة فوق اختار «فتح في المتصفح»، وجرّب تاني.', 'The browser inside Facebook blocks the microphone. From the menu at the top choose “Open in browser”, and try again.', 'ফেসবুকের ভেতরের ব্রাউজার মাইক্রোফোন বন্ধ রাখে। উপরের মেনু থেকে “ব্রাউজারে খুলুন” বেছে নিয়ে আবার চেষ্টা করুন।', 'फ़ेसबुक के अंदर का ब्राउज़र माइक्रोफ़ोन बंद रखता है। ऊपर के मेन्यू से “ब्राउज़र में खोलें” चुनकर फिर कोशिश कीजिए।');
    if (/by system/i.test(n)) return L('الجهاز نفسه قافل الميكروفون على المتصفح. افتح إعدادات الجهاز، وبعدها الخصوصية، وبعدها الميكروفون، واسمح للمتصفح.', 'The device itself blocks the microphone for this browser. Open the device settings, then Privacy, then Microphone, and allow the browser.', 'ডিভাইস নিজেই এই ব্রাউজারের জন্য মাইক্রোফোন বন্ধ রেখেছে। ডিভাইসের সেটিংস, তারপর প্রাইভেসি, তারপর মাইক্রোফোনে গিয়ে ব্রাউজারকে অনুমতি দিন।', 'डिवाइस ने खुद इस ब्राउज़र के लिए माइक्रोफ़ोन बंद रखा है। डिवाइस की सेटिंग, फिर प्राइवेसी, फिर माइक्रोफ़ोन में जाकर ब्राउज़र को अनुमति दीजिए।');
    if (ios && /CriOS|FxiOS|EdgiOS/.test(ua)) return L('الميكروفون مقفول على المتصفح ده. افتح إعدادات الموبايل، واختار المتصفح، وافتح الميكروفون. وارجع دوس المايك هنا.', 'The microphone is off for this browser. Open the phone settings, choose the browser, and turn the microphone on. Then tap the microphone here again.', 'এই ব্রাউজারের জন্য মাইক্রোফোন বন্ধ আছে। ফোনের সেটিংসে ব্রাউজারটি বেছে মাইক্রোফোন চালু করুন। তারপর এখানে আবার মাইক চাপুন।', 'इस ब्राउज़र के लिए माइक्रोफ़ोन बंद है। फ़ोन की सेटिंग में ब्राउज़र चुनकर माइक्रोफ़ोन चालू कीजिए। फिर यहाँ माइक दोबारा दबाइए।');
    if (ios) return L('الميكروفون مقفول للموقع ده. في Safari: دوس على العلامة اللي جنب عنوان الموقع، وبعدها «إعدادات موقع الويب»، وخلي الميكروفون «سماح». وارجع دوس المايك هنا.', 'The microphone is off for this site. In Safari, tap the icon next to the address, then Website Settings, and set Microphone to Allow. Then tap the microphone here again.', 'এই সাইটের জন্য মাইক্রোফোন বন্ধ আছে। Safari-তে ঠিকানার পাশের চিহ্নে চাপুন, তারপর Website Settings, আর Microphone-এ Allow দিন। তারপর এখানে আবার মাইক চাপুন।', 'इस साइट के लिए माइक्रोफ़ोन बंद है। Safari में पते के पास वाले निशान को दबाइए, फिर Website Settings में Microphone को Allow कीजिए। फिर यहाँ माइक दोबारा दबाइए।');
    if (/Android/.test(ua)) return L('الميكروفون مقفول للموقع ده. دوس على العلامة اللي جنب عنوان الموقع، وبعدها «الأذونات»، وافتح الميكروفون. وارجع دوس المايك هنا.', 'The microphone is off for this site. Tap the icon next to the address, then Permissions, and turn the microphone on. Then tap the microphone here again.', 'এই সাইটের জন্য মাইক্রোফোন বন্ধ আছে। ঠিকানার পাশের চিহ্নে চাপুন, তারপর “অনুমতি”, আর মাইক্রোফোন চালু করুন। তারপর এখানে আবার মাইক চাপুন।', 'इस साइट के लिए माइक्रोफ़ोन बंद है। पते के पास वाले निशान को दबाइए, फिर “अनुमतियाँ” में माइक्रोफ़ोन चालू कीजिए। फिर यहाँ माइक दोबारा दबाइए।');
    return L('الميكروفون مقفول للموقع ده. فوق في المتصفح، جنب عنوان الموقع، فيه علامة مايك أو قفل: دوس عليها واختار «سماح». وارجع دوس المايك هنا.', 'The microphone is off for this site. At the top of the browser, next to the address, click the microphone or lock icon and choose Allow. Then press the microphone here again.', 'এই সাইটের জন্য মাইক্রোফোন বন্ধ আছে। ব্রাউজারের উপরে, ঠিকানার পাশে, মাইক বা তালার চিহ্নে ক্লিক করে “অনুমতি দিন” বেছে নিন। তারপর এখানে আবার মাইক চাপুন।', 'इस साइट के लिए माइक्रोफ़ोन बंद है। ब्राउज़र में ऊपर, पते के पास, माइक या ताले के निशान पर क्लिक करके “अनुमति दें” चुनिए। फिर यहाँ माइक दोबारा दबाइए।');
  }
  /* resolves to {text, wav, talk, lat, pauses, span} or {err}; null when the learner left */
  async function capture(b, o = {}) {
    if (REC) { REC.stop('user'); return null; }
    stopSpeech(); const say2 = (s) => o.status && (o.status.textContent = s);
    if (!navigator.mediaDevices?.getUserMedia) { say2(micSay.none()); return { err: 'none' }; }
    let gone = false; const my = REC = { stop: () => { gone = true; } }, at = location.hash, here = () => REC === my && !gone && location.hash === at && b.isConnected;
    const state = (s) => { b.dataset.s = s; b.setAttribute('aria-pressed', String(s === 'rec')); o.onState?.(s); };
    state('wait'); let r;
    const releaseAudio = window.rbRecordingAudioSession?.() || (() => {});
    try { r = await voxStart({ auto: o.auto !== false, max: o.max || 30, silence: o.silence, wait: o.wait || 9000, active: here, onLevel: (v) => b.style.setProperty('--lv', v.toFixed(2)), onTick: (ms) => { touch(); o.onTick?.(ms); } }); }
    catch (e) { releaseAudio(); if (REC === my) REC = null; state(''); if (gone) return null; say2(micFail(e, (t) => { if (b.isConnected) say2(t); })); return { err: micNo(e) ? 'denied' : 'none' }; }
    const live = Date.now(); if (!here()) { try { r.stop('route'); } finally { releaseAudio(); } if (REC === my) REC = null; return null; }
    my.stop = (w) => { if (w === 'route') gone = true; r.stop(w); }; state('rec'); let res; try { res = await r.done; } finally { releaseAudio(); } if (REC === my) REC = null; b.style.removeProperty('--lv');
    if (gone || location.hash !== at || !b.isConnected) return null;
    const c = res.started || res.reason === 'user' || res.reason === 'max' ? voxClean(res.pcm, res.sr) : null, m = measure(res.pcm, res.sr);
    if (!c || c.speechMs < 250) { state(''); say2(micSay.silent()); return { err: 'silent' }; }
    const wav = voxWav(c.pcm, c.sr); if (M.run && !o.extra) { M.run.speech = (M.run.speech || 0) + m.talk; save(); }
    let text = ''; if (!o.local) { state('busy'); text = await hearText(wav, o.lang || 'en'); if (location.hash !== at || !b.isConnected) return null; }
    state(''); if (!text && !o.local) say2(micSay.text());
    return { text, wav, talk: m.talk, pauses: m.pauses, span: m.span, lat: o.since && m.first != null ? Math.max(0, live - o.since) + m.first : null };
  }


  // The free-form "What I could not say" box needs text, not fluency timing.
  // Use the browser's recorder directly; keep the timed exercise engine unchanged.
  async function captureSay(b, o = {}) {
    if (!navigator.mediaDevices?.getUserMedia || typeof window.MediaRecorder !== 'function' ||
        !(window.AudioContext || window.webkitAudioContext)) return capture(b, o);
    if (REC) { REC.stop('user'); return null; }
    stopSpeech();
    const say2 = (s) => { if (b.isConnected) o.status.textContent = s; };
    const state = (s) => { if (!b.isConnected) return; b.dataset.s = s; b.setAttribute('aria-pressed', String(s === 'rec')); o.onState?.(s); };
    const at = location.hash;
    let cancelled = false, stream, rec, ctx, timer, stopTimer, complete, stopping = false, phase = 'MIC';
    const releaseAudio = window.rbRecordingAudioSession?.() || (() => {});
    const release = () => { try { stream?.getTracks().forEach(t => { try { t.stop(); } catch {} }); } finally { releaseAudio(); } };
    const here = () => REC === my && !cancelled && location.hash === at && b.isConnected;
    const my = REC = { stop(reason) {
      if (reason === 'route' || !rec) cancelled = true;
      if (stopping) return;
      if (!rec) { releaseAudio(); return; }
      stopping = true;
      clearTimeout(timer);
      if (rec.state !== 'inactive') {
        stopTimer = setTimeout(() => complete?.(new Error('Recording stop timed out')), 2500);
        try { rec.stop(); } catch (e) { complete?.(e); }
      } else complete?.();
    } };
    state('wait');
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (!here()) return null;
      phase = 'REC';
      rec = new window.MediaRecorder(stream);
      const chunks = [];
      const blob = await new Promise((resolve, reject) => {
        let ended = false;
        complete = (err) => {
          if (ended) return; ended = true; clearTimeout(timer); clearTimeout(stopTimer); release();
          if (err) reject(err); else resolve(new Blob(chunks, {type:rec.mimeType || chunks[0]?.type || 'audio/mp4'}));
        };
        rec.ondataavailable = e => { if (!ended && e.data?.size) chunks.push(e.data); };
        rec.onstop = () => complete();
        rec.onerror = e => complete(e.error || new Error('Recording failed'));
        try { rec.start(); } catch(e) { complete(e); return; }
        state('rec');
        say2(L('اتكلم، واضغط المايك تاني لما تخلص.', 'Speak, then tap the microphone again to finish.', 'বলুন, শেষ হলে আবার মাইক্রোফোন চাপুন।', 'बोलिए, फिर खत्म करने के लिए माइक्रोफ़ोन दबाइए।'));
        timer = setTimeout(() => my.stop('max'), (o.max || 40)*1000);
      });
      if (!here()) return null;
      if (!blob.size) { say2(micSay.silent()); return {err:'silent'}; }
      state('busy');
      phase = 'DECODE';
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
      const c = voxClean(decoded.getChannelData(0), decoded.sampleRate);
      if (!here()) return null;
      if (!c || c.speechMs < 250) { say2(micSay.silent()); return {err:'silent'}; }
      const wav = voxWav(c.pcm, c.sr);
      phase = 'TEXT';
      const result = await hearText(wav, o.lang || 'en');
      if (!here()) return null;
      if (!result) say2(micSay.text());
      return {text:result,wav};
    } catch(e) {
      if (!here()) return null;
      const denied = micNo(e);
      const kind = /^[A-Za-z]+Error$/.test(e?.name || '') ? e.name : 'Error';
      if (phase === 'MIC') { say2(micFail(e, say2) + (denied ? '' : ' (MIC-' + kind + ')')); return {err:denied ? 'denied' : 'recording'}; }
      const msg = L('التسجيل ما كملش. جرّب تاني.', 'Recording could not finish. Try again.', 'রেকর্ডিং শেষ হয়নি। আবার চেষ্টা করুন।', 'रिकॉर्डिंग पूरी नहीं हुई। फिर कोशिश करें।');
      say2(msg + ' (' + phase + '-' + kind + ')');
      return {err:denied ? 'denied' : 'recording'};
    } finally {
      clearTimeout(timer); clearTimeout(stopTimer); release();
      try { if (ctx) await ctx.close(); } catch {}
      if (REC === my) REC = null;
      if (location.hash === at && b.isConnected && (REC === null || REC === my)) state('');
    }
  }

  /* ---------- the AI teacher ---------- */
  class Off extends Error {}
  async function teacher(step, data, E, extra) {
    if (aiShare() >= AI_SHARE) throw new Off('mine');
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), step === 'paper' ? 60000 : 45000); let q = null;
    const body = { step, lang: AIL(), level: M.cfg.lv || 'B1', goal: M.cfg.goal, data, ...extra };
    if (E) body.story = { title: E.title, kind: E.type, lines: (extra?.byUnit ? E.units.map((u) => u.text) : E.rows.map((x) => (x.who ? x.who + ': ' : '') + x.text)) }; delete body.byUnit;
    try { q = await fetch(AI_SITE + '/plan', { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); } catch { /* handled below */ } finally { clearTimeout(tm); }
    if (q?.ok) { const j = await q.json().catch(() => null); if (j && !j.error) { aiShare(true); return j; } }
    let why = ''; try { why = (await q?.json())?.error || ''; } catch {}
    throw new Off(q?.status === 429 ? (why === 'quota' ? 'all' : 'slow') : 'busy');
  }
  const offText = (e) => ({
    mine: L('ردود المدرّس بتاعتك خلصت النهارده، وبترجع بكرة. كمّل الخطوة من غيرها.', 'You have used today’s teacher answers. They come back tomorrow. Go on without them.', 'আজকের শিক্ষকের উত্তর শেষ, কাল আবার পাবেন। এগুলো ছাড়াই এগিয়ে যান।', 'आज के शिक्षक के जवाब ख़त्म हो गए, कल फिर मिलेंगे। इनके बिना आगे बढ़िए।'),
    all: L('الرصيد المجاني للمدرّس خلص النهارده عند الكل. كمّل من غيره، وبيرجع الساعة 4 الفجر بتوقيت مسقط.', 'The free teacher allowance is used up for everyone today. Go on without it; it comes back at midnight UTC.', 'আজ সবার জন্য শিক্ষকের বিনামূল্যের সীমা শেষ। এটি ছাড়াই এগিয়ে যান; UTC মধ্যরাতে আবার চালু হবে।', 'आज सबके लिए शिक्षक की मुफ़्त सीमा ख़त्म हो गई। इसके बिना आगे बढ़िए; UTC आधी रात को फिर शुरू होगी।'),
    slow: L('الطلبات كتير دلوقتي. استنى دقيقة وجرّب تاني.', 'Too many requests right now. Wait a minute and try again.', 'এখন অনেক অনুরোধ আসছে। এক মিনিট পরে আবার চেষ্টা করুন।', 'अभी बहुत अनुरोध हैं। एक मिनट रुककर फिर कोशिश कीजिए।'),
    busy: L('المدرّس ما ردّش. جرّب تاني، أو كمّل من غيره.', 'The teacher did not answer. Try again, or go on without it.', 'শিক্ষক উত্তর দেননি। আবার চেষ্টা করুন, বা এটি ছাড়াই এগিয়ে যান।', 'शिक्षक ने जवाब नहीं दिया। फिर कोशिश कीजिए, या इसके बिना आगे बढ़िए।'),
  })[e instanceof Off ? e.message : 'busy'];

  /* ---------- the notebook of what must come back: after 1, 3, 7, 16 and 35 days ---------- */
  const GAPS = [1, 3, 7, 16, 35];
  function keep(k, q, a, more = {}) {
    a = String(a || '').trim(); q = String(q || '').trim(); if (!a || M.deck.some((c) => c.k === k && plain(c.a) === plain(a))) return;
    M.deck.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), k, q: q.slice(0, 240), a: a.slice(0, 240), lg: LANG, n: 0, due: day(1), d: day(), ...more });
    if (M.deck.length > 400) M.deck.splice(0, M.deck.length - 400);
  }
  const due = () => M.deck.filter((c) => c.n < GAPS.length && c.due <= day()).sort((a, b) => a.due.localeCompare(b.due));
  function graded(c, ok) { if (ok) { c.n++; c.due = day(GAPS[Math.min(c.n, GAPS.length - 1)]); } else { c.n = 0; c.due = day(1); } c.last = day(); }

  /* ---------- the look: a real clock face for the plan, a ruled page and a red pen for corrections ---------- */
  const css = document.createElement('style');
  css.textContent = `
.ph{--i:#00897b;--w:#c0392b;--o:#2f66c2;--f:#b97a08;--pen:#c0392b;--rule:#d3e2de;--margin:#e9b1a9;--hand:"Aref Ruqaa","IBM Plex Sans Arabic",serif;max-width:640px;margin:0 auto;color:var(--ink)}
:root[data-theme=dark] .ph{--i:#2fa89b;--w:#e2604f;--o:#5b8fe0;--f:#c98f22;--pen:#ff8d7c;--rule:#2b4442;--margin:#6d3a33}
html[lang=en] .ph,html[lang=hi] .ph{--hand:Kalam,"Hind Siliguri",cursive}html[lang=bn] .ph{--hand:Atma,"Hind Siliguri",cursive}
.ph h1{margin:.2em 0 .1em;font-size:32px;line-height:1.25}.ph h2{font-size:21px;margin:30px 0 8px}.ph p{margin:.4em 0}
.ph button{font-family:inherit}.ph :focus-visible{outline:3px solid var(--pri2);outline-offset:2px}.ph h1:focus,.ph h2:focus,.ph b:focus{outline:0}
.ph svg.ph-ic{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:-5px}
.ph [data-kind=i]{--k:var(--i)}.ph [data-kind=w]{--k:var(--w)}.ph [data-kind=o]{--k:var(--o)}.ph [data-kind=f]{--k:var(--f)}
.ph-lead{font-size:17px;color:var(--mut);max-width:34em}
.ph-pick{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.ph-pick button{flex:1 1 auto;min-height:46px;padding:8px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font-weight:600;font-size:15.5px;cursor:pointer}
.ph-pick button[aria-pressed=true]{background:var(--night);border-color:var(--night);color:#fffaf2}:root[data-theme=dark] .ph-pick button[aria-pressed=true]{background:var(--pri);border-color:var(--pri);color:#06201f}
.ph-dial{display:block;width:min(100%,330px);margin:6px auto 0;overflow:visible}.ph-dial text{font-family:var(--fe);fill:var(--mut)}.ph-dial .a{transition:opacity .3s}
.ph-dial .big{font:700 40px var(--fe);fill:var(--ink)}.ph-dial .sub{font:600 14px var(--fa);fill:var(--mut)}html[lang=bn] .ph-dial .sub,html[lang=hi] .ph-dial .sub{font-family:"Hind Siliguri","Noto Sans Devanagari",var(--fe)}
.ph-key{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 18px;list-style:none;margin:4px 0 0;padding:0;font-size:15px}.ph-key li{display:flex;align-items:center;gap:7px}.ph-key i{width:13px;height:13px;border-radius:4px;background:var(--k)}.ph-key b{font-variant-numeric:tabular-nums}
.ph-story{display:grid;grid-template-columns:112px 1fr;gap:14px;align-items:center;margin:20px 0 12px}.ph-story img{width:112px;height:84px;object-fit:cover;border-radius:12px;background:var(--soft)}.ph-story img.ph-cv{height:149px;border-radius:8px}.ph-story b{display:block;font:600 19px/1.3 var(--fe);direction:ltr;text-align:start;unicode-bidi:plaintext}[dir=rtl] .ph-story b{text-align:right}
.ph-link{background:none;border:0;padding:8px 0;min-height:44px;color:var(--pri);font-weight:600;font-size:15.5px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.ph-go{display:flex;width:100%;min-height:60px;align-items:center;justify-content:center;gap:10px;border:0;border-radius:16px;background:var(--pri);color:#fff;font-size:19px;font-weight:600;cursor:pointer;text-decoration:none}:root[data-theme=dark] .ph-go{color:#06201f}.ph-go[disabled]{opacity:.45;cursor:default}.ph-go:active{transform:translateY(1px)}
.ph-steps{list-style:none;padding:0;margin:0}.ph-steps li{display:grid;grid-template-columns:40px 1fr auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1.5px solid var(--line)}.ph-steps li>span:first-child{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--k);color:#fff}.ph-steps b{display:block;font-size:17px}.ph-steps small{color:var(--mut);font-size:14.5px;line-height:1.5;display:block}.ph-steps em{font:600 16px var(--fe);font-style:normal;white-space:nowrap}.ph-steps em small{display:inline;font-size:13px}
.ph-x2 li{grid-template-columns:40px 1fr}.ph-x2 a b.en{direction:inherit;text-align:start;unicode-bidi:plaintext}[dir=rtl] .ph-x2 a b.en{text-align:right}.ph-x2 a{color:inherit;text-decoration:none;display:block;min-height:44px}.ph-x2 a b{text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:5px;text-decoration-thickness:2px}
.ph-vid{position:relative;aspect-ratio:16/9;border-radius:18px;overflow:hidden;background:#0d1f22}.ph-vid.v{aspect-ratio:9/16;width:min(100%,290px);margin:0 auto}.ph-vid button{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:none;cursor:pointer;display:grid;place-items:center}.ph-vid img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ph-vid .ph-play{position:relative}.ph-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.ph-steps li.done>span:first-child{outline:2px solid var(--k);outline-offset:3px}
.ph-hand{font-family:var(--hand);font-size:22px;line-height:1.75;color:var(--pen)}html[lang=en] .ph-hand{font-size:21px;line-height:1.55}html[lang=hi] .ph-hand{font-size:20px}html[lang=bn] .ph-hand{font-size:20px;line-height:1.6}
.ph-note{position:relative;margin:16px 0;padding:14px 18px 14px;background:var(--card);border:1.5px solid var(--line);border-radius:4px 18px 18px 18px}[dir=rtl] .ph-note{border-radius:18px 4px 18px 18px}.ph-note .ph-hand{margin:0}.ph-note .ph-hand+.ph-hand{margin-top:6px}
.ph-days{display:grid;grid-template-columns:repeat(10,1fr);gap:7px;direction:ltr;margin:12px 0}[dir=rtl] .ph-days{direction:rtl}.ph-days svg{width:100%;display:block}
.ph-voices{display:grid;gap:8px;grid-template-columns:1fr 1fr}.ph-voices button{min-height:64px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;font-size:15px;line-height:1.4;padding:8px}.ph-voices b{display:block;font-size:16px}
.ph-chart{margin:14px 0}.ph-chart svg{width:100%;height:auto;display:block;overflow:visible}.ph-chart figcaption{font-weight:600}
.ph details{border-top:1.5px solid var(--line);margin-top:22px}.ph summary{min-height:52px;display:flex;align-items:center;font-weight:600;font-size:17px;cursor:pointer;list-style:none}.ph summary::-webkit-details-marker{display:none}.ph summary:after{content:"";margin-inline-start:auto;width:9px;height:9px;border:solid var(--mut);border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}.ph details[open] summary:after{transform:rotate(-135deg)}.ph details ul{padding-inline-start:20px;margin:6px 0}.ph details li{margin:7px 0;line-height:1.7}
.ph-in{width:100%;min-height:92px;border:1.5px solid var(--inpline);border-radius:14px;background:var(--card);color:var(--ink);padding:12px 14px;font-size:17px;line-height:1.6;resize:vertical}.ph-in.en{text-align:left}
.ph-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0}.ph-b{min-height:48px;padding:10px 16px;border-radius:12px;border:1.5px solid var(--night);background:var(--card);color:var(--ink);font-weight:600;font-size:16px;cursor:pointer;display:inline-flex;gap:8px;align-items:center;justify-content:center}:root[data-theme=dark] .ph-b{border-color:#4a6a67}.ph-b.pri{background:var(--pri);border-color:var(--pri);color:#fff}:root[data-theme=dark] .ph-b.pri{color:#06201f}.ph-b[disabled]{opacity:.5}.ph-b[aria-pressed=true]{background:var(--soft)}
.ph-st{min-height:26px;color:var(--mut);font-size:15.5px;margin:6px 0}.ph-err{border-inline-start:4px solid var(--w);padding:8px 14px;margin:12px 0;background:var(--card);border-radius:4px}
/* the session fills the screen: one thing at a time */
body.ph-on .top,body.ph-on .bnav,body.ph-on .rb-beta-tag,body.ph-on footer,body.ph-on .stopfab,body.ph-on #aiMore,.ph [hidden]{display:none!important}body.ph-on .wrap{padding-top:0;padding-bottom:calc(120px + env(safe-area-inset-bottom))}
.ph-top{position:sticky;top:0;z-index:30;background:var(--bg);padding:calc(8px + env(safe-area-inset-top)) 0 8px;margin:0 -4px}.ph-top>div{display:flex;align-items:center;gap:10px}.ph-top b{flex:1;font:400 22px var(--fd);min-width:0}html[lang=en] .ph-top b{font:600 18px var(--fe)}html[lang=bn] .ph-top b,html[lang=hi] .ph-top b{font-weight:600;font-size:19px;font-family:"Hind Siliguri","Noto Sans Devanagari",var(--fe)}
.ph-x{width:44px;height:44px;border:0;background:none;color:var(--ink);font-size:20px;cursor:pointer;flex:none}.ph-time{display:flex;align-items:center;gap:8px;font:600 16px var(--fe);font-variant-numeric:tabular-nums;direction:ltr;min-height:44px}.ph-time svg{width:34px;height:34px}.ph-time.over{color:var(--w)}.ph-time.off{color:var(--mut)}
.ph-line{display:flex;gap:3px;margin-top:4px}.ph-line i{height:7px;border-radius:4px;background:var(--k);opacity:.24;position:relative;overflow:hidden}.ph-line i.ok{opacity:1}.ph-line i.now{opacity:1;background:var(--track)}.ph-line i.now:after{content:"";position:absolute;inset:0;width:var(--p,0%);background:var(--k);inset-inline-start:0;border-radius:4px}
.ph-body{padding-top:14px;min-height:60vh}.ph-body h2:first-child{margin-top:4px}
.ph-foot{position:fixed;z-index:31;bottom:0;left:0;right:0;background:var(--bg);border-top:1.5px solid var(--line);padding:10px 16px calc(12px + env(safe-area-inset-bottom))}.ph-foot>div{max-width:640px;margin:0 auto;display:flex;gap:10px;align-items:center}.ph-foot .ph-go{min-height:54px;flex:1;font-size:18px}.ph-foot .ph-link{flex:none;padding:8px 6px}
.ph-art{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:18px;background:var(--soft);display:block}.ph-art.ph-cv{object-position:50% 36%}
.ph-bars{display:flex;align-items:flex-end;gap:4px;height:58px;direction:ltr;margin:18px 0 6px}.ph-bars button{flex:var(--g) 1 0;min-width:3px;height:var(--h);border:0;padding:0;border-radius:4px;background:var(--track);cursor:pointer;position:relative}.ph-bars button.ok{background:var(--i)}.ph-bars button.now{background:var(--ink)}.ph-bars button.miss:after{content:"";position:absolute;left:50%;bottom:-11px;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:var(--w)}
.ph-play{width:84px;height:84px;border-radius:50%;border:0;background:var(--night);color:#fffaf2;cursor:pointer;display:grid;place-items:center;flex:none}:root[data-theme=dark] .ph-play{background:var(--pri);color:#06201f}.ph-play svg{width:34px;height:34px;fill:currentColor}
.ph-mid{display:flex;justify-content:center;align-items:center;gap:16px;margin:18px 0 8px}.ph-mid .ph-b{min-width:92px}
.ph-mic{--lv:0;width:88px;height:88px;border-radius:50%;border:0;background:var(--pri);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;box-shadow:0 0 0 calc(var(--lv)*18px) color-mix(in srgb,var(--w) 26%,transparent);transition:box-shadow .08s}:root[data-theme=dark] .ph-mic{color:#06201f}.ph .ph-mic svg{width:38px;height:38px}.ph-mic[data-s=rec]{background:var(--w);color:#fff}.ph-mic[data-s=wait],.ph-mic[data-s=busy]{background:var(--mut);color:#fff}.ph-mic.sm{width:56px;height:56px}.ph .ph-mic.sm svg{width:26px;height:26px}
.ph-miss{display:block;width:100%;min-height:56px;border-radius:14px;border:1.5px dashed var(--w);background:none;color:var(--w);font-weight:600;font-size:17px;cursor:pointer}.ph-miss:disabled{opacity:.4}.ph-miss:active{background:var(--badbg)}
.ph-line1{font:600 25px/1.6 var(--fe);direction:ltr;text-align:left;margin:14px 0;overflow-wrap:anywhere}.ph-line1.c{text-align:center}.ph-line1 .no{color:var(--w);text-decoration:underline wavy 1.5px;text-underline-offset:6px;cursor:pointer}.ph-line1 .yes{color:var(--ok)}
.ph-tx{font:400 19px/1.95 var(--fe);direction:ltr;text-align:left}.ph-tx p{margin:0 0 14px}.ph-tx .who{display:block;font-weight:600;font-size:14.5px;color:var(--mut);line-height:1.4}.ph-t{cursor:pointer;border-radius:5px;padding:1px 0}.ph-t.on{background:var(--gold);color:#1e3433}.ph-t.mine{background:linear-gradient(transparent 58%,color-mix(in srgb,var(--f) 42%,transparent) 58% 90%,transparent 90%)}.ph-u.miss{border-bottom:2px solid var(--w)}.ph-u.proof{background:var(--good);border-radius:5px}
.ph-pop{position:fixed;z-index:60;width:min(340px,calc(100vw - 24px));background:var(--card);border:1.5px solid var(--night);border-radius:16px;padding:12px 14px;box-shadow:0 14px 34px -12px rgba(0,0,0,.4)}.ph-pop>div:first-child{display:flex;align-items:center;gap:10px}.ph-pop b.en{font-size:21px;flex:1}.ph-pop p{margin:4px 0;font-size:17px}.ph-pop .ph-b{min-height:44px;font-size:15px;padding:8px 12px}
.ph-words{list-style:none;padding:0;margin:0}.ph-words li{display:grid;grid-template-columns:44px 1fr auto;gap:10px;align-items:center;padding:9px 0;border-bottom:1.5px solid var(--line)}.ph-words b{font:600 18px/1.35 var(--fe);display:block;direction:ltr;text-align:start;unicode-bidi:plaintext}[dir=rtl] .ph-words b{text-align:right}.ph-words small{font-size:15px;color:var(--mut)}
.ph-ib{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;display:grid;place-items:center;flex:none}.ph-ib svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.ph-tag{min-height:40px;padding:6px 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font-size:14.5px;font-weight:600;cursor:pointer}.ph-tag[aria-pressed=true]{background:var(--f);border-color:var(--f);color:#fff}
.ph-num{font:700 46px/1 var(--fe);font-variant-numeric:tabular-nums}.ph-num small{font-size:20px}
.ph-q{margin:0 0 22px}.ph-q>b{display:block;font:600 18px/1.5 var(--fe);direction:ltr;text-align:left;margin-bottom:8px}.ph-q button.o{display:block;width:100%;min-height:50px;margin:7px 0;padding:10px 14px;border-radius:12px;border:1.5px solid var(--inpline);background:var(--card);color:var(--ink);font:500 16.5px/1.45 var(--fe);direction:ltr;text-align:left;cursor:pointer}.ph-q button.o.yes{border-color:var(--ok);background:var(--good)}.ph-q button.o.no{border-color:var(--w);background:var(--badbg)}.ph-q button.o:disabled{cursor:default}
.ph-chat{display:flex;flex-direction:column;gap:12px;margin:14px 0;direction:ltr}.ph-chat .m{max-width:88%;padding:11px 14px;border-radius:18px 18px 18px 4px;background:var(--soft);font:400 17.5px/1.55 var(--fe);text-align:left;align-self:flex-start}.ph-chat .m.me{align-self:flex-end;border-radius:18px 18px 4px 18px;background:var(--card);border:1.5px solid var(--line)}.ph-chat .fx{align-self:flex-end;max-width:92%;text-align:right}.ph-chat .fx .en{font:700 23px/1.25 Caveat,Kalam,cursive;color:var(--pen);display:block;text-align:left}.ph-chat .fx del{opacity:.75;margin-inline-end:8px}.ph-chat .fx small{display:block;font-size:14.5px;color:var(--mut);font-family:var(--fa);direction:rtl;unicode-bidi:plaintext;text-align:start}html[dir=ltr] .ph-chat .fx small{direction:ltr}.ph-chat .t{align-self:flex-end;font-size:13.5px;color:var(--mut)}
.ph-chips{display:flex;flex-wrap:wrap;gap:7px;direction:ltr;margin:8px 0}.ph-chips span{border:1.5px solid var(--line);border-radius:9px;padding:4px 10px;font:600 15px var(--fe);background:var(--card)}.ph-chips span.ok{border-color:var(--ok);color:var(--ok)}.ph-chips span.ok:after{content:" ✓"}
.ph-ring{width:150px;height:150px;position:relative;flex:none}.ph .ph-ring>svg{width:100%;height:100%;transform:rotate(-90deg)}.ph-ring>*:last-child{position:absolute;inset:0;margin:auto}
.ph-paper{direction:ltr;text-align:left;background:linear-gradient(90deg,transparent 30px,var(--margin) 30px 31.5px,transparent 31.5px),repeating-linear-gradient(transparent 0 calc(3.1em - 1.5px),var(--rule) calc(3.1em - 1.5px) 3.1em),var(--card);background-position:0 0,0 .55em,0 0;border:1.5px solid var(--line);border-radius:6px;padding:.75em 14px 1.2em 42px;font:400 20px/3.1em Kalam,"Patrick Hand",cursive;color:#27408b;overflow-wrap:anywhere;margin:14px 0}:root[data-theme=dark] .ph-paper{color:#a9c1ff}
.ph-paper .rp{display:inline-block;position:relative;line-height:1.2;white-space:nowrap}.ph-paper .rp del{text-decoration:none;background:linear-gradient(to bottom right,transparent 46%,var(--pen) 46% 54%,transparent 54%);background-size:100% 70%;background-position:0 50%;background-repeat:no-repeat}.ph-paper .rp ins{position:absolute;left:0;bottom:86%;text-decoration:none;font:700 24px/1 Caveat,Kalam,cursive;color:var(--pen);white-space:nowrap}.ph-paper .rp.add{min-width:14px;text-align:center}.ph-paper .rp.add:before{content:"‸";color:var(--pen);font-weight:700}
.ph-marks{list-style:none;padding:0;margin:0}.ph-marks li{padding:11px 0;border-bottom:1.5px solid var(--line)}.ph-marks .en{direction:ltr;text-align:start;display:block;font:600 17px/1.5 var(--fe);unicode-bidi:plaintext}.ph-marks del{color:var(--w);margin-inline-end:8px;font-weight:400}.ph-marks small{color:var(--mut);font-size:15.5px;line-height:1.6}
.ph-photo{width:100%;max-height:280px;object-fit:contain;border-radius:12px;background:var(--soft);display:block;margin:10px 0}
.ph-stats{display:grid;grid-template-columns:1fr 1fr;gap:0 18px;margin:12px 0}.ph-stats div{padding:12px 0;border-bottom:1.5px solid var(--line)}.ph-stats b{display:block;font:700 25px/1.2 var(--fe);font-variant-numeric:tabular-nums;direction:ltr;text-align:start;unicode-bidi:plaintext}[dir=rtl] .ph-stats b{text-align:right}.ph-stats span{font-size:14.5px;color:var(--mut);line-height:1.45;display:block}
.ph-goal{height:9px;border-radius:5px;background:var(--track);overflow:hidden;margin:6px 0}.ph-goal i{display:block;height:100%;background:var(--o);width:var(--p,0%)}
.ph-home{display:grid;grid-template-columns:92px 1fr;gap:14px;align-items:center;text-decoration:none;color:#fffaf2!important;background:var(--night);border-radius:22px;padding:14px 16px;margin:0 0 12px}.ph-home svg{width:92px;height:92px}.ph-home strong{display:block;font:400 25px/1.2 var(--fd)}html[lang=en] .ph-home strong,html[lang=bn] .ph-home strong,html[lang=hi] .ph-home strong{font-weight:600;font-size:21px}.ph-home small{font-size:15px;line-height:1.5;color:#d5e5e0;display:block}
@media (prefers-reduced-motion:no-preference){.ph-body>*{animation:phin .22s ease-out}@keyframes phin{from{opacity:.2}to{opacity:1}}}
@media (max-width:360px){.ph-line1{font-size:22px}.ph-days{gap:5px}}
`;
  document.head.appendChild(css);
  function fonts() {
    if (el('ph-fonts')) return; const l = document.createElement('link'); l.id = 'ph-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Kalam:wght@400' + (LANG === 'ar' ? '&family=Aref+Ruqaa:wght@400;700' : LANG === 'bn' ? '&family=Atma:wght@400;600' : '') + '&display=swap'; document.head.appendChild(l);
  }

  const PATHS = {
    recall: 'M4 10a8 8 0 0 1 14-4l2 2M20 4v4h-4M20 14a8 8 0 0 1-14 4l-2-2M4 20v-4h4', listen: 'M4 15v-2a8 8 0 0 1 16 0v2M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z',
    dict: 'M7 10a5 5 0 1 1 9.2 2.7c-1 1.6-2.7 2.2-2.7 4.5A2.8 2.8 0 0 1 8.4 19M9.8 10.4a2.2 2.2 0 1 1 3.7 1.6c-.9.8-1.7 1.3-1.7 2.5', read: 'M4 5c3-1 6-1 8 1v13c-2-2-5-2-8-1zM20 5c-3-1-6-1-8 1v13c2-2 5-2 8-1z',
    shadow: 'M12 4a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v3', talk: 'M6 4h3l2 5-2 1.5a11 11 0 0 0 4.5 4.5L15 13l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 6.2 2 2 0 0 1 6 4z',
    retell: 'M12 9v4.5l3 2M12 5.5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM10 2.5h4', write: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', report: 'M6 3h9l3 3v15H6zM9 13l2 2 4-4.5', camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 10.3a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z',
    film: 'M4 6h16v12H4zM10 9.5v5l4.5-2.5z', sound: 'M4 9.5v5h3.5L12 18V6L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11', star: 'M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8z', stop: 'M7 7h10v10H7z',
  };
  const ic = (k) => `<svg class="ph-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[k]}"/></svg>`;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  const micHtml = (id, cls = '') => `<button type="button" class="ph-mic ${cls}" id="${id}" aria-pressed="false" aria-label="${L('اتكلم', 'Speak', 'বলুন', 'बोलिए')}">${ic('shadow')}</button>`;

  const NAME = {
    recall: () => L('سخّن', 'Warm up', 'প্রস্তুতি', 'तैयारी'), listen: () => L('اسمع', 'Listen', 'শুনুন', 'सुनिए'), dict: () => L('امسك اللي فاتك', 'Catch what you missed', 'যা ফসকে গেছে ধরুন', 'जो छूटा उसे पकड़िए'),
    read: () => L('اقرا', 'Read', 'পড়ুন', 'पढ़िए'), shadow: () => L('قلّد', 'Shadow', 'অনুকরণ করুন', 'नकल कीजिए'), talk: () => L('كلّم بطل القصة', 'Talk to the hero', 'গল্পের চরিত্রের সঙ্গে কথা', 'कहानी के पात्र से बात'),
    retell: () => L('احكيها أسرع', 'Tell it faster', 'আরও দ্রুত বলুন', 'और तेज़ी से सुनाइए'), write: () => L('اكتب', 'Write', 'লিখুন', 'लिखिए'), report: () => L('كلمة المدرّس', 'The teacher’s note', 'শিক্ষকের কথা', 'शिक्षक की बात'),
  };
  const ABOUT = {
    recall: () => studied().length ? L('كلماتك وغلطاتك اللي جه ميعادها، وكلمات القصة', 'Your words and mistakes that are due, and the words of the story', 'আজ ফিরে দেখার শব্দ ও ভুল, আর গল্পের শব্দ', 'आज दोहराने वाले शब्द और ग़लतियाँ, और कहानी के शब्द') : L('سجّل صوتك أول مرة عشان نقارن بعد شهر، وخد كلمات القصة', 'Record your voice for the first time, to compare in a month, and meet the words of the story', 'প্রথমবার আপনার কণ্ঠ রেকর্ড করুন, এক মাস পরে তুলনা হবে; গল্পের শব্দও দেখুন', 'पहली बार अपनी आवाज़ रिकॉर्ड कीजिए, एक महीने बाद तुलना होगी; कहानी के शब्द भी देखिए'),
    listen: () => L('القصة من غير نص، وبعدها قول فهمت إيه', 'The story without its text, then say what you understood', 'লেখা ছাড়া গল্পটি শুনুন, তারপর বলুন কী বুঝলেন', 'बिना पाठ के कहानी सुनिए, फिर बताइए क्या समझे'),
    dict: () => L('اكتب الجمل اللي ودنك ما لقطتهاش', 'Write the sentences your ear did not catch', 'যে বাক্যগুলো কানে ধরা পড়েনি, সেগুলো লিখুন', 'जो वाक्य कान ने नहीं पकड़े, उन्हें लिखिए'),
    read: () => L('نفس القصة بالنص. أي كلمة أو جملة ليها شرح', 'The same story with its text. Any word or sentence can be explained', 'একই গল্প, এবার লেখাসহ। যেকোনো শব্দ বা বাক্যের ব্যাখ্যা পাবেন', 'वही कहानी, पाठ के साथ। हर शब्द या वाक्य समझाया जा सकता है'),
    shadow: () => L('اسمع الجملة وقولها ورا الصوت على طول', 'Hear a sentence and say it right after the voice', 'বাক্যটি শুনেই সঙ্গে সঙ্গে বলুন', 'वाक्य सुनते ही तुरंत बोलिए'),
    talk: () => L('مكالمة مع شخصية من القصة، بتسألك وبتصلّحلك', 'A call with a character from the story, who asks and corrects you', 'গল্পের একটি চরিত্রের সঙ্গে কল, সে প্রশ্ন করে ও ভুল ঠিক করে', 'कहानी के एक पात्र से कॉल, जो पूछता है और ग़लती सुधारता है'),
    retell: () => L('احكي القصة مرتين، والتانية في وقت أقل', 'Tell the story twice, the second time in less time', 'গল্পটি দুবার বলুন, দ্বিতীয়বার কম সময়ে', 'कहानी दो बार सुनाइए, दूसरी बार कम समय में'),
    write: () => L('هنا، أو على ورقة تصوّرها. والقلم الأحمر يصلّح', 'Here, or on paper with a photo. The red pen corrects it', 'এখানে, বা কাগজে লিখে ছবি তুলে। লাল কলম ঠিক করে দেবে', 'यहाँ, या काग़ज़ पर लिखकर फ़ोटो से। लाल कलम सुधारेगी'),
    report: () => L('عملت إيه النهارده، وبكرة نركّز على إيه', 'What you did today, and what to work on tomorrow', 'আজ কী করলেন, আর কাল কীসে মন দেবেন', 'आज क्या किया, और कल किस पर ध्यान दें'),
  };
  const KINDS = { i: () => L('سمع وقراءة', 'Listening and reading', 'শোনা ও পড়া', 'सुनना और पढ़ना'), w: () => L('كلمات وغلطات', 'Words and mistakes', 'শব্দ ও ভুল', 'शब्द और ग़लतियाँ'), o: () => L('كلام وكتابة', 'Speaking and writing', 'বলা ও লেখা', 'बोलना और लिखना'), f: () => L('طلاقة', 'Fluency', 'সাবলীলতা', 'प्रवाह') };
  const COLOR = { i: 'var(--i)', w: 'var(--w)', o: 'var(--o)', f: 'var(--f)' };
  const mins = (n) => L(n === 1 ? 'دقيقة' : n === 2 ? 'دقيقتين' : n <= 10 ? n + ' دقايق' : n + ' دقيقة', n + ' min', n + ' মিনিট', n + ' मिनट');

  /* the clock face: every minute of the plan has its place, so a quarter of an hour is a quarter of the dial */
  const at = (r, m) => { const a = m / 30 * Math.PI - Math.PI / 2; return (r * Math.cos(a)).toFixed(2) + ' ' + (r * Math.sin(a)).toFixed(2); };
  const arc = (m0, m1, r1, r2, gap = .3) => { const a = m0 + gap / 2, b = Math.max(a + .1, m1 - gap / 2), big = b - a > 30 ? 1 : 0; return `M${at(r2, a)}A${r2} ${r2} 0 ${big} 1 ${at(r2, b)}L${at(r1, b)}A${r1} ${r1} 0 ${big} 0 ${at(r1, a)}Z`; };
  function dial(steps, o = {}) {
    let m = 0; const total = steps.reduce((n, x) => n + x[1], 0), speak = steps.filter((x) => SKILL.speak.includes(x[0])).reduce((n, x) => n + x[1], 0);
    const body = steps.map(([k, n], i) => { const a = m, b = m += n, on = !o.run || i < o.run.i, mid = at(81, (a + b) / 2).split(' ').map(Number);
      return `<g class="a" opacity="${on ? 1 : i === o.run.i ? .75 : .25}"><path d="${arc(a, b, 62, 100)}" fill="${COLOR[KIND[k]]}"/>${n >= 3 && !o.small ? `<g transform="translate(${mid[0] - 9} ${mid[1] - 9}) scale(.75)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${PATHS[k]}"/></g>` : ''}</g>`; }).join('');
    const rest = total < 60 ? `<path d="${arc(total, 60, 62, 100)}" fill="${o.small ? '#ffffff22' : 'var(--track)'}" opacity="${o.small ? 1 : .55}"/>` : '';
    const ticks = o.small ? '' : Array.from({ length: 60 }, (_, i) => `<path d="M${at(105, i)}L${at(i % 5 ? 108 : 112, i)}" stroke="var(--mut)" stroke-width="${i % 5 ? 1 : 2}" opacity="${i % 5 ? .5 : .9}"/>`).join('') + [15, 30, 45, 60].map((n) => { const [x, y] = at(124, n).split(' ').map(Number); return `<text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="13" font-weight="600">${n}</text>`; }).join('');
    const label = steps.map(([k, n]) => NAME[k]() + ' ' + mins(n)).join('، ');
    return `<svg class="ph-dial" viewBox="${o.small ? '-104 -104 208 208' : '-134 -134 268 268'}" role="img" aria-label="${esc(label)}">${ticks}${rest}${body}${o.small ? `<path d="M0 0V-46M0 0L30 17" stroke="${o.hand || 'var(--ink)'}" stroke-width="9" stroke-linecap="round"/>` : `<text class="big" x="0" y="6" text-anchor="middle">${speak}</text><text class="sub" x="0" y="29" text-anchor="middle">${L('دقيقة كلام', 'min speaking', 'মিনিট বলা', 'मिनट बोलना')}</text>`}</svg>`;
  }
  // a small clock filled by the minutes studied that day
  const miniClock = (min, n) => `<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="18" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>${min ? (min >= 59 ? '<circle r="15" fill="var(--i)"/>' : `<path d="M0 0L${at(15, 0)}A15 15 0 ${min > 30 ? 1 : 0} 1 ${at(15, min)}Z" fill="var(--i)"/>`) : `<text y="5" text-anchor="middle" font-size="13" font-family="Inter,sans-serif" fill="var(--mut)">${n}</text>`}</svg>`;

  /* ---------- the plan page ---------- */
  const LVS = {
    A1: () => L('لسه ببدأ', 'I am just starting', 'একদম শুরু করছি', 'अभी शुरुआत है'), A2: () => L('بعرف أقول جمل بسيطة', 'I can say simple sentences', 'সহজ বাক্য বলতে পারি', 'सरल वाक्य आते हैं'),
    B1: () => L('بفهم كتير، وبقف وأنا بتكلم', 'I understand a lot, but I stop when I speak', 'অনেক কিছু বুঝি, কিন্তু বলতে গিয়ে থেমে যাই', 'समझ बहुत आता है, पर बोलते समय अटकना होता है'), B2: () => L('بتكلم عادي، وعايز أبقى أطلق', 'I speak fairly well and want to be more fluent', 'মোটামুটি ভালো বলি, আরও সাবলীল হতে চাই', 'ठीक-ठाक बोलना आता है, प्रवाह और चाहिए'),
    C1: () => L('بتكلم كويس، وعايز أبقى طبيعي', 'I speak well and want to sound natural', 'ভালো বলি, আরও স্বাভাবিক শোনাতে চাই', 'अच्छा बोलना आता है, और सहज लगना है'), C2: () => L('قريب من الإتقان، وعايز الدقة', 'I am almost fluent and want precision', 'প্রায় দক্ষ, এবার নিখুঁত হতে চাই', 'लगभग निपुण, अब बारीकी चाहिए'),
  };
  const AIMS = { hotel: () => L('الفندق والخدمة', 'Hotel and service', 'হোটেল ও সেবা', 'होटल और सेवा'), work: () => L('الشغل والمقابلات', 'Office and interviews', 'অফিস ও ইন্টারভিউ', 'दफ़्तर और इंटरव्यू'), travel: () => L('السفر', 'Travel', 'ভ্রমণ', 'यात्रा'), daily: () => L('الحياة اليومية', 'Everyday life', 'দৈনন্দিন জীবন', 'रोज़मर्रा') };
  const SKILLS = { speak: () => L('الكلام', 'Speaking', 'বলা', 'बोलना'), listen: () => L('السمع', 'Listening', 'শোনা', 'सुनना'), read: () => L('القراءة', 'Reading', 'পড়া', 'पढ़ना'), write: () => L('الكتابة', 'Writing', 'লেখা', 'लिखना') };
  const TITLE = () => L('ساعة روبينيو', 'Robinho Hour', 'রবিনহো আওয়ার', 'रोबिन्हो आवर');
  const pickRow = (name, opts, cur, label) => `<div class="ph-pick" role="group" aria-label="${esc(label)}">${opts.map(([k, t]) => `<button type="button" data-h="set" data-k="${name}" data-v="${k}" aria-pressed="${String(cur) === String(k)}">${esc(t)}</button>`).join('')}</div>`;

  let homeE = null;
  async function home() {
    fonts(); document.body.classList.remove('ph-on'); const at = location.hash;
    if (!LIB || !IDX || !TIMES) { set(`<div class="ph" data-ph-page><h1>${TITLE()}</h1><p class="ph-st" role="status">${L('بنجهّز خطة النهارده…', 'Preparing today’s plan…', 'আজকের পরিকল্পনা তৈরি হচ্ছে…', 'आज की योजना तैयार हो रही है…')}</p></div>`); await ready(); if (location.hash !== at) return; }
    if (M.run && M.run.d !== day()) settle();
    if (!M.start) { M.start = day(); save(); }
    drawHome();
  }
  function drawHome() {
    const run = M.run, steps = run ? run.plan : split(), W = weakest(), n = studied().length, today = M.days[day()];
    homeE = build(run ? run.id : textOfDay()); const e = homeE, first = !M.cfg.ok;
    const sum = {}; for (const [k, m] of steps) sum[KIND[k]] = (sum[KIND[k]] || 0) + m;
    const setup = `<h2>${first ? L('ظبّطها عليك', 'Make it yours', 'নিজের মতো করে নিন', 'अपने हिसाब से बनाइए') : L('ظبّط الخطة', 'Change the plan', 'পরিকল্পনা বদলান', 'योजना बदलिए')}</h2>
<p id="ph-lvq">${L('مستواك إيه؟', 'What is your level?', 'আপনার লেভেল কী?', 'आपका स्तर क्या है?')}</p>${pickRow('lv', LEVELS.map((x) => [x, x]), M.cfg.lv, L('المستوى', 'Level', 'লেভেল', 'स्तर'))}
<p class="mut">${M.cfg.lv ? esc(LVS[M.cfg.lv]()) : `<a href="#placement">${L('مش عارف؟ اعمل اختبار المستوى', 'Not sure? Take the level test', 'নিশ্চিত নন? লেভেল পরীক্ষা দিন', 'पक्का नहीं? स्तर की परीक्षा दीजिए')}</a>`}</p>
<p>${L('بتتعلم عشان إيه؟', 'What are you learning for?', 'কীসের জন্য শিখছেন?', 'किसके लिए सीख रहे हैं?')}</p>${pickRow('goal', Object.keys(AIMS).map((k) => [k, AIMS[k]()]), M.cfg.goal, L('الهدف', 'Goal', 'লক্ষ্য', 'लक्ष्य'))}
<p>${L('إيه أضعف حاجة عندك؟', 'What is your weakest skill?', 'আপনার সবচেয়ে দুর্বল দিক কোনটি?', 'आपका सबसे कमज़ोर हुनर कौन-सा है?')}</p>${pickRow('weak', Object.keys(SKILLS).map((k) => [k, SKILLS[k]()]), M.cfg.weak, L('أضعف مهارة', 'Weakest skill', 'সবচেয়ে দুর্বল দিক', 'सबसे कमज़ोर हुनर'))}`;
    const why = W.score != null ? L(`زوّدنا ${SKILLS[W.k]()} النهارده، لأن نتيجتك فيها هي الأقل: ${W.score}%.`, `${SKILLS[W.k]()} gets more minutes today, because it is your lowest score: ${W.score}%.`, `আজ ${SKILLS[W.k]()}-তে বেশি মিনিট, কারণ এতে আপনার নম্বর সবচেয়ে কম: ${W.score}%।`, `आज ${SKILLS[W.k]()} को ज़्यादा मिनट, क्योंकि इसमें आपका अंक सबसे कम है: ${W.score}%.`) : '';
    const startLabel = run ? L('كمّل من: ', 'Continue: ', 'চালিয়ে যান: ', 'जारी रखिए: ') + NAME[run.plan[run.i][0]]() : !M.cfg.lv ? L('اختار مستواك الأول', 'Choose your level first', 'আগে লেভেল বেছে নিন', 'पहले स्तर चुनिए') : today ? L('ابدأ واحدة كمان', 'Start another one', 'আরেকটি শুরু করুন', 'एक और शुरू कीजिए') : L('ابدأ', 'Start', 'শুরু করুন', 'शुरू कीजिए');
    set(`<div class="ph" data-ph-page>
<h1>${TITLE()}</h1><p class="ph-lead">${L('قصة واحدة كل يوم: تسمعها، وتقراها، وتكلّم بطلها، وتكتب عنها. واللي يفوتك يرجعلك.', 'One story a day: hear it, read it, talk to its hero and write about it. What you miss comes back to you.', 'প্রতিদিন একটি গল্প: শুনুন, পড়ুন, তার চরিত্রের সঙ্গে কথা বলুন, তা নিয়ে লিখুন। যা ফসকে যায়, তা আবার ফিরে আসে।', 'हर दिन एक कहानी: सुनिए, पढ़िए, उसके पात्र से बात कीजिए और उस पर लिखिए। जो छूटे, वह लौटकर आता है।')}</p>
${run ? '' : pickRow('min', [[15, mins(15)], [30, mins(30)], [60, mins(60)]], M.cfg.min, L('الوقت', 'Time', 'সময়', 'समय'))}
<div id="ph-dial">${dial(steps, { run })}</div>
<ul class="ph-key">${['i', 'o', 'w', 'f'].filter((k) => sum[k]).map((k) => `<li data-kind="${k}"><i></i>${KINDS[k]()} <b>${sum[k]}</b></li>`).join('')}</ul>${why ? `<p class="c mut sm">${esc(why)}</p>` : ''}
${first && !run ? setup : ''}
<div class="ph-story">${pic(e) || ic('read')}<div><small class="mut">${L('قصة النهارده', 'Today’s story', 'আজকের গল্প', 'आज की कहानी')}</small><b lang="en">${esc(e.title)}</b><small class="mut">${esc(kindName(e.type))} <bdi>${esc(e.level)}</bdi></small>${run ? '' : `<br><button type="button" class="ph-link" data-h="swap">${L('غيّر القصة', 'Change the story', 'গল্প বদলান', 'कहानी बदलिए')}</button><br><button type="button" class="ph-link" data-h="world">${from ? L('ارجع لقصص المنصة', 'Back to the site’s stories', 'সাইটের গল্পে ফিরুন', 'साइट की कहानियों पर लौटिए') : L('حلقة من بودكاست العالم', 'An episode from World podcasts', 'বিশ্বের পডকাস্টের একটি পর্ব', 'दुनिया के पॉडकास्ट का एपिसोड')}</button>`}</div></div>
<button type="button" class="ph-go" data-h="start"${!run && !M.cfg.lv ? ' data-need="1"' : ''}>${esc(startLabel)}</button>${run ? `<p class="c"><button type="button" class="ph-link" data-h="drop">${L('ابدأ من الأول بقصة تانية', 'Start again with another story', 'অন্য গল্প দিয়ে নতুন করে শুরু', 'दूसरी कहानी से नए सिरे से')}</button></p>` : ''}
${today && !run ? noteHtml(today) + extras() : ''}
<h2>${L('هتعمل إيه', 'What you will do', 'কী কী করবেন', 'आप क्या-क्या करेंगे')}</h2><ol class="ph-steps">${steps.map(([k, m], i) => `<li data-kind="${KIND[k]}"${run && i < run.i ? ' class="done"' : ''}><span>${ic(k)}</span><div><b>${NAME[k]()}</b><small>${ABOUT[k]()}</small></div><em>${m} <small>${L('د', 'min', 'মি', 'मि')}</small></em></li>`).join('')}</ol>
${today && !run ? '' : extras()}
<section id="ph-say" data-kind="o"></section>
${n ? `<section id="ph-way"></section>` : ''}
${first ? '' : `<details><summary>${L('ظبّط الخطة', 'Change the plan', 'পরিকল্পনা বদলান', 'योजना बदलिए')}</summary>${setup.replace(/^<h2>.*?<\/h2>/, '')}</details>`}
<details><summary>${L('ليه الدقايق متقسّمة كده؟', 'Why are the minutes shared like this?', 'মিনিটগুলো এভাবে ভাগ করা কেন?', 'मिनट ऐसे क्यों बाँटे गए हैं?')}</summary><ul>
<li>${L('ربع الوقت لكل نوع: سمع وقراءة، كلام وكتابة، كلمات وغلطات، وطلاقة. ده مبدأ «الأربع خيوط» للبروفيسور بول نيشن.', 'A quarter of the time for each kind: listening and reading, speaking and writing, words and mistakes, and fluency. These are Professor Paul Nation’s “four strands”.', 'প্রতিটি ধরনে সময়ের এক-চতুর্থাংশ: শোনা ও পড়া, বলা ও লেখা, শব্দ ও ভুল, আর সাবলীলতা। এটি অধ্যাপক পল নেশনের “ফোর স্ট্র্যান্ডস” নীতি।', 'हर तरह को एक-चौथाई समय: सुनना और पढ़ना, बोलना और लिखना, शब्द और ग़लतियाँ, और प्रवाह। यह प्रोफ़ेसर पॉल नेशन का “फ़ोर स्ट्रैंड्स” सिद्धांत है।')} <a href="https://core.ac.uk/download/357330216.pdf" target="_blank" rel="noopener">Nation 2007</a></li>
<li>${L('غلطاتك وكلماتك بترجعلك على فترات بتطول: يوم، 3، 7، 16، 35. المراجعة المتباعدة نفعت أكتر في تحليل جمع 48 تجربة.', 'Your mistakes and words come back after longer and longer gaps: 1, 3, 7, 16 and 35 days. Spaced review worked better in an analysis of 48 experiments.', 'আপনার ভুল ও শব্দগুলো ক্রমশ লম্বা বিরতিতে ফিরে আসে: ১, ৩, ৭, ১৬ ও ৩৫ দিন। ৪৮টি পরীক্ষার বিশ্লেষণে বিরতি দিয়ে পুনরাবৃত্তি বেশি কাজ করেছে।', 'आपकी ग़लतियाँ और शब्द बढ़ते अंतराल पर लौटते हैं: 1, 3, 7, 16 और 35 दिन। 48 प्रयोगों के विश्लेषण में अंतराल पर दोहराना ज़्यादा असरदार रहा।')} <a href="https://eld.bl.uk/catalog/100152978253_0x000001" target="_blank" rel="noopener">Kim & Webb 2022</a></li>
<li>${L('الحكاية بتتقال مرتين والتانية أسرع، لأن تكرار نفس الكلام في وقت أقل بيزوّد الطلاقة.', 'You tell the story twice, the second time faster, because repeating the same talk in less time builds fluency.', 'গল্পটি দুবার বলা হয়, দ্বিতীয়বার আরও দ্রুত, কারণ একই কথা কম সময়ে আবার বললে সাবলীলতা বাড়ে।', 'कहानी दो बार सुनाई जाती है, दूसरी बार तेज़, क्योंकि वही बात कम समय में दोहराने से प्रवाह बढ़ता है।')} <a href="https://www.lrdc.pitt.edu/perfettilab/pubpdfs/de%20Jong%20Language%20Learning.pdf" target="_blank" rel="noopener">de Jong & Perfetti 2011</a></li>
<li>${L('وأضعف مهارة عندك بتاخد كام دقيقة زيادة. دي قاعدة من عندنا. مفيش دراسة بتقول رقم دقايق مظبوط لكل واحد.', 'Your weakest skill gets a few extra minutes. That is our own rule: no study gives an exact number of minutes for everyone.', 'আপনার সবচেয়ে দুর্বল দিক কয়েক মিনিট বেশি পায়। এটি আমাদের নিজের নিয়ম: সবার জন্য নির্দিষ্ট মিনিটের সংখ্যা কোনো গবেষণাই দেয় না।', 'आपके सबसे कमज़ोर हुनर को कुछ मिनट ज़्यादा मिलते हैं। यह हमारा अपना नियम है: कोई शोध सबके लिए मिनटों की पक्की संख्या नहीं बताता।')}</li></ul></details>
<p class="mut sm">${L('صوتك وصورة ورقتك بيتبعتوا عشان يتقروا بس، ومش بنحفظهم عندنا. تقدّمك وتسجيلاتك على الجهاز ده.', 'Your voice and the photo of your page are sent only to be read; we do not keep them. Your progress and recordings stay on this device.', 'আপনার কণ্ঠ ও পাতার ছবি শুধু পড়ার জন্য পাঠানো হয়, আমরা রাখি না। অগ্রগতি ও রেকর্ডিং এই ডিভাইসেই থাকে।', 'आपकी आवाज़ और पन्ने की फ़ोटो सिर्फ़ पढ़ने के लिए भेजी जाती है, हम उसे नहीं रखते। आपकी प्रगति और रिकॉर्डिंग इसी डिवाइस पर रहती हैं।')}</p></div>`);
    epHydrate(); sayBox(el('ph-say')); if (n) way(el('ph-way'));
  }
  const noteHtml = (d) => (d.note && d.lg === LANG ? `<div class="ph-note"><p class="ph-hand">${esc(d.note)}</p>${d.focus ? `<p class="ph-hand">${esc(d.focus)}</p>` : ''}</div>` : '');

  /* thirty clocks, the voice then and now, and two honest numbers */
  async function way(box) {
    const ds = studied(), list = ds.map((d) => M.days[d]), total = list.reduce((n, x) => n + (x.speech || 0), 0) + M.ex.log.reduce((n, x) => n + (x.s || 0), 0), shown = Math.max(30, Math.ceil(ds.length / 10) * 10);
    box.innerHTML = `<h2>${L('رحلتك', 'Your way so far', 'আপনার পথচলা', 'आपका सफ़र')}</h2><p>${L(`خلصت ${ds.length} من 30 يوم، واتكلمت ${mmss(total / 1000)} بصوتك.`, `You have done ${ds.length} of 30 days and spoken for ${mmss(total / 1000)}.`, `৩০ দিনের মধ্যে ${ds.length} দিন হয়েছে, নিজের কণ্ঠে বলেছেন ${mmss(total / 1000)}।`, `30 में से ${ds.length} दिन पूरे हुए, और आपने ${mmss(total / 1000)} बोला।`)}</p>
<div class="ph-days">${Array.from({ length: shown }, (_, i) => miniClock(list[i] ? Math.max(6, Math.min(60, Math.round((list[i].sec || 0) / 60))) : 0, i + 1)).join('')}</div>
${chart(list.map((x) => x.lat), L('سرعة ردك: ثواني قبل أول كلمة (الأقل أحسن)', 'How fast you answer: seconds before your first word (lower is better)', 'কত দ্রুত উত্তর দেন: প্রথম শব্দের আগের সেকেন্ড (কম মানে ভালো)', 'कितनी जल्दी जवाब देते हैं: पहले शब्द से पहले के सेकंड (कम बेहतर है)'), (v) => (v / 1000).toFixed(1))}
${chart(list.map((x) => x.wpm), L('سرعة كلامك: كلمة في الدقيقة', 'How fast you speak: words a minute', 'কত দ্রুত বলেন: মিনিটে কত শব্দ', 'कितनी तेज़ बोलते हैं: प्रति मिनट शब्द'), (v) => String(Math.round(v)))}<div id="ph-vs"></div>`;
    const v = await voices.all(), host = el('ph-vs'); if (!host || v.length < 2) return;
    const a = v.find((x) => x.id === 'first') || v[0], b = v[v.length - 1], u = [a, b].map((x) => URL.createObjectURL(x.blob)); addEventListener('hashchange', () => u.forEach((x) => URL.revokeObjectURL(x)), { once: true });
    const btn = (x, i, t) => `<button type="button" data-playme="${u[i]}"><b>▶ ${t}</b><bdi>${esc(x.d)}</bdi></button>`;
    host.innerHTML = `<h3>${L('صوتك زمان وصوتك دلوقتي', 'Your voice then and now', 'আগের আপনার কণ্ঠ আর এখনকার', 'आपकी आवाज़ तब और अब')}</h3><div class="ph-voices">${btn(a, 0, L('أول مرة', 'The first time', 'প্রথমবার', 'पहली बार'))}${btn(b, 1, L('آخر مرة', 'The last time', 'শেষবার', 'पिछली बार'))}</div><button type="button" class="ph-link" data-h="forget">${L('امسح تسجيلاتي من الجهاز', 'Delete my recordings from this device', 'এই ডিভাইস থেকে আমার রেকর্ডিং মুছুন', 'इस डिवाइस से मेरी रिकॉर्डिंग हटाइए')}</button>`;
  }
  function chart(v, title, f) {
    const p = v.map((y, i) => [i, y]).filter((x) => x[1] != null && isFinite(x[1])).slice(-14); if (p.length < 2) return '';
    const lo = Math.min(...p.map((x) => x[1])), hi = Math.max(...p.map((x) => x[1])), k = (hi - lo) || 1, X = (i) => 14 + i * (292 / (p.length - 1)), Y = (y) => 62 - (y - lo) / k * 40, a = p[0], z = p[p.length - 1];
    return `<figure class="ph-chart"><figcaption>${esc(title)}</figcaption><svg viewBox="0 0 320 84" role="img" aria-label="${esc(title + ': ' + p.map((x) => f(x[1])).join('، '))}"><path d="M14 74H306" stroke="var(--line)" stroke-width="1.5"/><path d="${p.map((x, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(x[1]).toFixed(1)).join('')}" fill="none" stroke="var(--o)" stroke-width="2"/>${p.map((x, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(x[1]).toFixed(1)}" r="4" fill="var(--o)" stroke="var(--bg)" stroke-width="2"><title>${f(x[1])}</title></circle>`).join('')}<text x="14" y="${Y(a[1]) - 9}" font-size="14" font-weight="600" fill="var(--ink)" font-family="Inter,sans-serif" text-anchor="start">${f(a[1])}</text><text x="306" y="${Y(z[1]) - 9}" font-size="14" font-weight="600" fill="var(--ink)" font-family="Inter,sans-serif" text-anchor="end">${f(z[1])}</text></svg></figure>`;
  }

  /* «what I could not say»: a real moment becomes a sentence that comes back tomorrow */
  function sayBox(box) {
    if (!box) return; const own = OWN();
    box.innerHTML = `<h2>${L('اللي ما عرفتش أقوله', 'What I could not say', 'যা বলতে পারিনি', 'जो मैं कह नहीं पाया')}</h2><p>${L('موقف حصلك ووقفت في الكلام؟ احكيه بلغتك، وخد الجملة اللي كنت محتاجها.', 'A moment when you got stuck? Tell it in your own language and get the sentence you needed.', 'কোথাও কথা আটকে গিয়েছিল? নিজের ভাষায় বলুন, যে বাক্যটি দরকার ছিল সেটি পেয়ে যান।', 'कहीं बात अटक गई थी? अपनी भाषा में बताइए और वह वाक्य पाइए जिसकी ज़रूरत थी।')}</p>
<textarea class="ph-in" id="ph-sayt" rows="3" maxlength="700" dir="auto" aria-label="${L('احكي الموقف', 'Tell the moment', 'ঘটনাটি বলুন', 'घटना बताइए')}" placeholder="${L('مثال: ضيف قال إن الأوضة دوشة، وعايز أعتذرله وأغيّرها', 'Example: a guest said the room is noisy, and I wanted to apologise and change it', 'যেমন: অতিথি বললেন ঘরে শব্দ, আমি দুঃখ প্রকাশ করে ঘর বদলাতে চেয়েছিলাম', 'जैसे: मेहमान ने कहा कमरे में शोर है, और मुझे माफ़ी माँगकर कमरा बदलना था')}"></textarea>
<div class="ph-row">${micHtml('ph-saym', 'sm')}<button type="button" class="ph-b pri" id="ph-sayb">${L('هات الجملة', 'Give me the sentence', 'বাক্যটি দিন', 'वाक्य दीजिए')}</button></div><p class="ph-st" id="ph-says" role="status"></p><div id="ph-sayo"></div>`;
    const t = box.querySelector('#ph-sayt'), m = box.querySelector('#ph-saym'), st = box.querySelector('#ph-says'), out = box.querySelector('#ph-sayo'), go1 = box.querySelector('#ph-sayb');
    m.onclick = async () => { st.textContent = L('اتكلم…', 'Speak…', 'বলুন…', 'बोलिए…'); const r = await captureSay(m, { max: 40, silence: 2600, lang: own ? own[0] : 'en', status: st, onState: (s) => { if (s === 'busy') st.textContent = L('بكتب اللي قلته…', 'Writing down your words…', 'আপনার কথা লেখা হচ্ছে…', 'आपकी बात लिखी जा रही है…'); } }); if (r?.text) { t.value = (t.value.trim() + ' ' + r.text).trim(); st.textContent = ''; } };
    go1.onclick = async () => {
      const said = t.value.trim(); if (said.length < 5) { st.textContent = L('احكي الموقف الأول، ولو بكلمتين.', 'Tell the moment first, even in a few words.', 'আগে ঘটনাটি বলুন, কয়েক কথায় হলেও।', 'पहले घटना बताइए, चाहे कुछ शब्दों में।'); t.focus(); return; }
      go1.disabled = true; out.innerHTML = ''; st.textContent = L('بدوّر على الجملة…', 'Finding the sentence…', 'বাক্যটি খোঁজা হচ্ছে…', 'वाक्य ढूँढा जा रहा है…');
      try {
        const j = await teacher('say', { said }); if (!box.isConnected) return; st.textContent = '';
        keep('say', j.mean, j.en, { why: j.tip }); save();
        out.innerHTML = `<div class="ph-note"><p class="ph-line1" lang="en">${esc(j.en)}</p><p>${esc(j.mean)}</p><p class="ph-hand">${esc(j.tip)}</p>${j.soft ? `<p class="mut">${L('أو', 'Or', 'অথবা', 'या')}: <bdi class="en">${esc(j.soft)}</bdi></p>` : ''}<div class="ph-row"><button type="button" class="ph-b" data-say="${esc(j.en)}">${ic('sound')} ${L('اسمعها', 'Hear it', 'শুনুন', 'सुनिए')}</button>${micHtml('ph-saym2', 'sm')}<span class="ph-st" id="ph-says2" role="status">${L('دوس وقولها إنت', 'Tap and say it yourself', 'চেপে নিজে বলুন', 'दबाकर खुद बोलिए')}</span></div></div><p class="mut sm">${L('حفظناها، وهترجعلك في التسخين بكرة.', 'Saved. It comes back in tomorrow’s warm-up.', 'রাখা হলো। আগামীকালের প্রস্তুতিতে ফিরে আসবে।', 'सहेज लिया। कल की तैयारी में लौटेगा।')}</p>`;
        const m2 = out.querySelector('#ph-saym2'), s2 = out.querySelector('#ph-says2');
        m2.onclick = async () => { const r = await capture(m2, { max: 14, silence: 1300, status: s2 }); if (r?.text) { const x = pronCompare(j.en, r.text); out.querySelector('.ph-line1').innerHTML = marked(x.marked); s2.textContent = x.score >= 80 ? L('تمام كده.', 'Well said.', 'দারুণ হয়েছে।', 'बहुत बढ़िया।') : L('قولها كمان مرة، وركّز على الكلمات الحمرا.', 'Say it once more; look at the red words.', 'আরেকবার বলুন, লাল শব্দগুলোয় নজর দিন।', 'एक बार और बोलिए, लाल शब्दों पर ध्यान दीजिए।'); } };
      } catch (e) { if (box.isConnected) { st.textContent = ''; oops(out, e, () => go1.click()); } } finally { go1.disabled = false; }
    };
  }
  const marked = (a) => a.map((x) => `<span class="${x.ok ? 'yes' : 'no'}">${esc(x.w)}</span>`).join(' ');
  function oops(host, e, retry) {
    if (!(e instanceof Off)) console.error(e); const again = retry && !(e instanceof Off && ['mine', 'all'].includes(e.message));
    host.innerHTML = `<div class="ph-err" role="alert"><p>${esc(offText(e))}</p>${again ? `<button type="button" class="ph-b">${L('جرّب تاني', 'Try again', 'আবার চেষ্টা করুন', 'फिर कोशिश कीजिए')}</button>` : ''}</div>`;
    const b = host.querySelector('button'); if (b) b.onclick = () => { host.innerHTML = ''; retry(); };
  }

  /* ---------- after the plan: something real to watch or hear, then to tell ---------- */
  /* Nas Daily: nine films of its official channel on everyday topics, shown only in YouTube's own player. [id, title, seconds (0: a short), goal] */
  const FILMS = /\/beta\.html$/.test(location.pathname);                                                      // the main site shows them only after the owner says yes
  const CLIPS = [
    ['KAWhZL1IgSw', 'How to Kill Time at Airports and Make Friends', 61, 'travel'],
    ['Z2j8Phi5ULc', 'My Favorite Interview Question', 0, 'work'],
    ['AOjreE5AivA', 'Is this the shortest language?!', 67, 'daily'],
    ['WtGrY8jjls0', "World's Most Visited City", 224, 'hotel'],
    ['CLXjCJP4oPw', 'He is The Most Amazing Kid.', 68, 'daily'],
    ['I_vphgoAPV4', 'Billion dollar company with 0 offices?!', 0, 'work'],
    ['O6JseTWJCpY', 'How This Guy Cleaned a Lake!', 184, 'daily'],
    ['t4R2oE208qc', 'The Secret Chinese Emoji Language!', 0, 'travel'],
    ['SxeVB3gB0NA', 'The Exciting Journey of Trash!', 207, 'daily'],
  ];
  /* shows of «World podcasts» whose texts belong to their makers: heard there, told here */
  const PODS = { A1: ['easy-english', 'spotlight'], A2: ['spotlight', 'easy-english', 'easy-stories'], B1: ['6-minute', 'easy-stories', 'culips'], B2: ['all-ears', 'luke', 'curious-minds'], C1: ['curious-minds', 'american-life'], C2: ['american-life', 'curious-minds'] };
  const PODN = { 'easy-english': ['Learning Easy English', 'BBC Learning English'], spotlight: ['Spotlight English', 'Spotlight'], 'easy-stories': ['Easy Stories in English', 'Ariel Goodbody'], culips: ['Culips', 'Culips English Podcast'], '6-minute': ['6 Minute English', 'BBC Learning English'], 'all-ears': ['All Ears English', 'All Ears English'], luke: ['Luke’s English Podcast', 'Luke Thompson'], 'curious-minds': ['English Learning for Curious Minds', 'Leonardo English'], 'american-life': ['This American Life', 'This American Life'] };
  M.ex = Object.assign({ seen: [], log: [] }, M.ex);
  const WATCH = () => L('شوف فيديو واحكيه', 'Watch and tell', 'দেখুন, তারপর বলুন', 'देखिए और सुनाइए'), HEAR = () => L('اسمع حلقة واحكيها', 'Hear an episode and tell it', 'পর্ব শুনে বলুন', 'एपिसोड सुनकर सुनाइए');
  let X = null;                                                                                               // what he is telling now: { k: 'video' | 'pod', id, t, by, R: [turns] }
  const nextClip = () => CLIPS.map((c, i) => [c, M.ex.seen.lastIndexOf(c[0]) + 1, c[3] === M.cfg.goal ? 0 : 1, i]).sort((a, b) => a[1] - b[1] || a[2] - b[2] || a[3] - b[3])[0][0];

  const extras = () => {
    const p = PODS[M.cfg.lv || 'B1'][0], row = (h, k, t, s) => `<li data-kind="o"><span>${ic(k)}</span><a href="${h}"><b>${t}</b><small>${s}</small></a></li>`;
    return `<h2>${L('زيادة، لو عندك وقت', 'Extra, if you have time', 'সময় থাকলে আরও কিছু', 'समय हो तो कुछ और')}</h2><ol class="ph-steps ph-x2">${!FILMS ? '' : row('#hour/watch', 'film', WATCH(), L('فيديو قصير من <bdi>Nas Daily</bdi>، تحكيه بصوتك والمدرّس يصلّحلك', 'A short <bdi>Nas Daily</bdi> video: tell it in your own voice and get corrected', '<bdi>Nas Daily</bdi>-এর ছোট ভিডিও: নিজের কণ্ঠে বলুন, শিক্ষক ঠিক করে দেবেন', '<bdi>Nas Daily</bdi> का छोटा वीडियो: अपनी आवाज़ में सुनाइए, शिक्षक सुधारेंगे'))}${row('#hour/pod', 'listen', HEAR(), L(`من بودكاست العالم، على مستواك: <bdi>${esc(PODN[p][0])}</bdi>`, `From World podcasts, at your level: <bdi>${esc(PODN[p][0])}</bdi>`, `বিশ্বের পডকাস্ট থেকে, আপনার লেভেলে: <bdi>${esc(PODN[p][0])}</bdi>`, `दुनिया के पॉडकास्ट से, आपके स्तर पर: <bdi>${esc(PODN[p][0])}</bdi>`))}</ol>`;
  };
  function shell(title, html) {
    fonts(); halt(); pop(null); document.body.classList.add('ph-on');
    set(`<div class="ph" data-ph-page data-kind="o"><header class="ph-top"><div><button type="button" class="ph-x" data-h="exit" aria-label="${L('ارجع للخطة', 'Back to the plan', 'পরিকল্পনায় ফিরুন', 'योजना पर लौटिए')}">✕</button><b id="ph-h" tabindex="-1">${title}</b></div></header><section class="ph-body" id="ph-body">${html}</section></div>`);
    scrollTo(0, 0); el('ph-h').focus({ preventScroll: true });
  }

  function watch(id) {
    if (!FILMS) { location.hash = 'hour'; return; }
    const c = CLIPS.find((x) => x[0] === id) || CLIPS.find((x) => x[0] === X?.id && X.k === 'video') || nextClip(); if (X?.id !== c[0]) X = { k: 'video', id: c[0], t: c[1], by: 'Nas Daily', R: [] };
    shell(WATCH(), `<div class="ph-vid${c[2] ? '' : ' v'}" id="ph-vid" data-id="${c[0]}"></div>
<h2 class="en" lang="en" dir="ltr">${esc(c[1])}</h2><p class="mut"><a href="https://www.youtube.com/watch?v=${c[0]}" target="_blank" rel="noopener"><bdi>Nas Daily</bdi> ↗</a>${c[2] ? ` <bdi>${mmss(c[2])}</bdi>` : ''}</p>
<p>${L('اتفرج مرة من غير ما توقّف. لو سريع عليك، شغّله أبطأ. وبعدها احكيه.', 'Watch it once without stopping. If it is too fast, slow it down. Then tell it.', 'না থামিয়ে একবার দেখুন। খুব দ্রুত মনে হলে ধীরে চালান। তারপর বলুন।', 'बिना रोके एक बार देखिए। तेज़ लगे तो धीमा कीजिए। फिर सुनाइए।')}</p>
<div class="ph-row"><button type="button" class="ph-b" id="ph-vs" aria-pressed="false">${L('أبطأ', 'Slower', 'ধীরে', 'धीरे')}</button><button type="button" class="ph-link" data-h="clip">${L('فيديو تاني', 'Another video', 'অন্য ভিডিও', 'दूसरा वीडियो')}</button></div><section id="ph-tell"></section>`);
    const box = el('ph-vid'), slow = el('ph-vs'); let pl = null; const isSlow = () => slow.getAttribute('aria-pressed') === 'true', speed = () => { try { pl.setPlaybackRate(isSlow() ? .75 : 1); } catch {} };
    const bad = () => { pl = null; box.innerHTML = `<p>${L('الفيديو مش بيشتغل هنا. اتفرج عليه على يوتيوب وارجع احكيه.', 'The video does not play here. Watch it on YouTube, then come back and tell it.', 'ভিডিওটি এখানে চলছে না। YouTube-এ দেখে ফিরে এসে বলুন।', 'वीडियो यहाँ नहीं चल रहा। YouTube पर देखकर लौटिए और सुनाइए।')} <a href="https://www.youtube.com/watch?v=${c[0]}" target="_blank" rel="noopener">YouTube ↗</a></p>`; box.className = 'ph-err'; slow.hidden = true; };
    // before and after the film: its picture. When it ends the player goes away, so that no other video starts or is suggested
    const poster = () => { pl = null; box.innerHTML = `<button type="button" id="ph-vb" aria-label="${L('شغّل الفيديو', 'Play the video', 'ভিডিও চালান', 'वीडियो चलाइए')}"><img src="https://i.ytimg.com/vi/${c[0]}/hqdefault.jpg" alt="" decoding="async" onerror="this.remove()"><span class="ph-play">${PLAY}</span></button>`; el('ph-vb').onclick = run; };
    const ended = () => { try { YTP?.destroy(); } catch {} YTP = null; if (!box.isConnected) return; poster(); const s = el('ph-s'); if (!X.R.length && s) { s.textContent = L('دورك. احكي شفت إيه.', 'Your turn. Tell what you saw.', 'আপনার পালা। কী দেখলেন বলুন।', 'आपकी बारी। बताइए क्या देखा।'); s.scrollIntoView({ block: 'center', behavior: 'smooth' }); } };
    async function run() {
      const at = location.hash; try { await ytApi(); } catch { if (box.isConnected) bad(); return; } if (!box.isConnected || location.hash !== at) return; halt(); box.innerHTML = '<div id="ph-yt"></div>';
      pl = YTP = new YT.Player('ph-yt', { videoId: c[0], host: 'https://www.youtube-nocookie.com', playerVars: { playsinline: 1, rel: 0, autoplay: 1, cc_load_policy: 0, hl: LANG }, events: { onReady: (e) => { try { e.target.playVideo(); } catch {} speed(); }, onError: bad, onStateChange: (e) => { if (e.data === 0) ended(); } } });
    }
    slow.onclick = () => { slow.setAttribute('aria-pressed', String(!isSlow())); speed(); };
    poster(); X.stop = () => { try { pl?.pauseVideo(); } catch {} }; tellBox(el('ph-tell'));
  }

  function hear() {
    if (X?.k === 'pod' && X.t) { shell(HEAR(), `<h2 class="en" lang="en" dir="ltr">${esc(X.t)}</h2><p class="mut"><bdi>${esc(X.by)}</bdi></p><section id="ph-tell"></section>`); X.stop = null; tellBox(el('ph-tell')); return; }
    shell(HEAR(), `<p>${L('اختار برنامج، واسمع حلقة. ولما تخلص، دوس «احكيها للمدرّس» تحت في صفحة الحلقة.', 'Choose a show and hear an episode. When you finish, tap “Tell the teacher” further down on the episode’s page.', 'একটি অনুষ্ঠান বেছে একটি পর্ব শুনুন। শেষ হলে পর্বের পাতায় নিচে “শিক্ষককে বলুন” চাপুন।', 'एक शो चुनकर एपिसोड सुनिए। ख़त्म होने पर एपिसोड के पन्ने पर नीचे “शिक्षक को सुनाइए” दबाइए।')}</p>
<ol class="ph-steps ph-x2">${PODS[M.cfg.lv || 'B1'].map((k) => `<li data-kind="i"><span>${ic('listen')}</span><a href="#world/${k}"><b class="en" lang="en">${esc(PODN[k][0])}</b><small><bdi>${esc(PODN[k][1])}</bdi></small></a></li>`).join('')}</ol>`);
  }

  /* he tells it, the red pen corrects, and the teacher asks twice about what he said */
  function tellBox(h) {
    if (!h) return; const me = X, R = me.R, n = R.length, last = R[n - 1], over = n >= 3 && last.j, ask = n && last.j ? last.j.ask || ['What surprised you most?', 'Would you do the same? Why?'][n - 1] || '' : '', C = 2 * Math.PI * 68, sec = n ? 30 : 45;
    const starts = me.k === 'video' ? ['This video is about…', 'First… Then…', 'What surprised me was…'] : ['This episode is about…', 'They talked about…', 'I learned that…'];
    h.innerHTML = `${n ? `<div class="ph-chat" role="log" aria-live="polite">${R.map((x) => `${x.q ? `<div class="m" lang="en">${esc(x.q)}</div>` : ''}<div class="m me" lang="en">${esc(x.t)}</div>${(x.j?.fixes || []).map((f) => `<div class="fx"><span class="en" lang="en"><del>${esc(f.said)}</del>${esc(f.better)}</span><small>${esc(f.why)}</small></div>`).join('')}`).join('')}</div>` : ''}
${last?.j ? `<div class="ph-note"><p class="ph-hand">${esc(last.j.good)}</p><p><b>${L('كلامك بعد التصليح', 'Your words, corrected', 'সংশোধনের পর আপনার কথা', 'सुधार के बाद आपकी बात')}</b></p><div class="ph-row"><p class="en" dir="ltr" lang="en" style="flex:1">${esc(last.j.better)}</p>${hear2(last.j.better)}</div></div>` : ''}<div id="ph-o"></div>
${over ? `<p>${L(`اتكلمت ${mmss(R.reduce((a, x) => a + x.s, 0))} عن حاجة حقيقية، وتصحيحاتك هترجعلك في التسخين.`, `You spoke for ${mmss(R.reduce((a, x) => a + x.s, 0))} about something real. Your corrections come back in the warm-up.`, `বাস্তব একটি বিষয় নিয়ে ${mmss(R.reduce((a, x) => a + x.s, 0))} বলেছেন। সংশোধনগুলো প্রস্তুতিতে ফিরে আসবে।`, `आपने एक असली चीज़ पर ${mmss(R.reduce((a, x) => a + x.s, 0))} बोला। सुधार तैयारी में लौटेंगे।`)}</p><div class="ph-row"><a class="ph-b pri" href="#hour">${L('ارجع للخطة', 'Back to the plan', 'পরিকল্পনায় ফিরুন', 'योजना पर लौटिए')}</a></div>`
      : `${ask ? `<div class="ph-row"><p class="ph-line1" lang="en" style="flex:1">${esc(ask)}</p>${hear2(ask)}</div>` : n ? '' : `<h2>${L(`احكي في ${sec} ثانية`, `Tell it in ${sec} seconds`, `${sec} সেকেন্ডে বলুন`, `${sec} सेकंड में सुनाइए`)}</h2><p class="mut">${L('لو وقفت، ابدأ بواحدة من دول:', 'If you get stuck, start with one of these:', 'আটকে গেলে এগুলোর একটি দিয়ে শুরু করুন:', 'अटकें तो इनमें से एक से शुरू कीजिए:')}</p><div class="ph-chips">${starts.map((x) => `<span>${x}</span>`).join('')}</div>`}
<div class="ph-mid"><div class="ph-ring"><svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="68" fill="none" stroke="var(--track)" stroke-width="9"/><circle id="ph-c" cx="75" cy="75" r="68" fill="none" stroke="var(--o)" stroke-width="9" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg>${micHtml('ph-m')}</div></div><p class="ph-st c" id="ph-s" role="status">${n ? L('ردّ بصوتك', 'Answer with your voice', 'নিজের কণ্ঠে উত্তর দিন', 'अपनी आवाज़ में जवाब दीजिए') : L('دوس وابدأ على طول', 'Tap and start right away', 'চেপেই শুরু করুন', 'दबाते ही शुरू कीजिए')}</p>
<form class="ph-row" id="ph-f"><input class="ph-in" style="min-height:50px;flex:1;min-width:0" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="900" aria-label="${L('أو اكتب بالإنجليزي', 'Or type in English', 'অথবা ইংরেজিতে লিখুন', 'या अंग्रेज़ी में लिखिए')}" placeholder="${L('أو اكتب بالإنجليزي', 'Or type in English', 'অথবা ইংরেজিতে লিখুন', 'या अंग्रेज़ी में लिखिए')}"><button class="ph-b">${L('ابعت', 'Send', 'পাঠান', 'भेजिए')}</button></form>`}`;
    const live = () => X === me && h.isConnected; if (over) return; const m = el('ph-m'), s = el('ph-s'), c = el('ph-c');
    if (n && !last.j) { correct(); return; }
    m.onclick = async () => {
      if (REC) return REC.stop('user'); me.stop?.();
      const r = await capture(m, { extra: 1, auto: false, silence: 0, max: sec, status: s, onTick: (t) => { s.textContent = String(Math.max(0, Math.ceil(sec - t / 1000))); c.style.strokeDashoffset = C * Math.min(1, t / 1000 / sec); }, onState: (x) => { if (x === 'busy') s.textContent = L('بكتب اللي قلته…', 'Writing down your words…', 'আপনার কথা লেখা হচ্ছে…', 'आपकी बात लिखी जा रही है…'); } });
      if (!live() || !r) return; c.style.strokeDashoffset = 0; if (r.err || !r.text) return; push(r.text, r.talk);
    };
    el('ph-f').onsubmit = (e) => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); if (v.split(/\s+/).length < 3) { s.textContent = L('اكتب جملة كاملة.', 'Write a full sentence.', 'পুরো একটি বাক্য লিখুন।', 'पूरा वाक्य लिखिए।'); return; } halt(); push(v, 0); };
    function push(t, ms) {
      if (t.split(/\s+/).length < 3) { s.textContent = L('قول جملة كاملة على الأقل.', 'Say at least one full sentence.', 'অন্তত পুরো একটি বাক্য বলুন।', 'कम से कम एक पूरा वाक्य बोलिए।'); return; }
      R.push({ q: ask, t, s: ms / 1000 }); if (R.length === 1 && me.k === 'video' && !M.ex.seen.includes(me.id)) M.ex.seen.push(me.id);
      if (R.length === 1) M.ex.log.push({ d: day(), k: me.k, id: me.id, t: me.t.slice(0, 80), s: 0 }); const g = M.ex.log[M.ex.log.length - 1]; if (g) g.s += Math.round(ms); if (M.ex.log.length > 200) M.ex.log.shift(); save(); tellBox(h);
    }
    async function correct() {
      const o = el('ph-o'); m.disabled = true; wait(o); o.scrollIntoView({ block: 'center', behavior: 'smooth' });
      try { const j = await teacher('tell', { kind: me.k, title: me.t, turns: R.map((x) => ({ q: x.q, said: x.t })), end: n >= 3 }); if (!live()) return; last.j = j; j.fixes.forEach((f) => { const w = sentenceOf(j.better, f.better); keep('fix', around(last.t, f.said), w && w.split(' ').length <= 16 ? w : f.better, { why: f.why }); }); save(); tellBox(h); if (n < 3) { el('ph-m')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (j.ask) say(j.ask); } }
      catch (e) { if (!live()) return; m.disabled = false; oops(o, e, correct); s.textContent = ''; m.onclick = null; m.closest('.ph-mid').hidden = true; el('ph-f').hidden = true; }
    }
  }

  /* on an episode's page of «World podcasts»: the way to the teacher */
  function worldDoor() {
    if (!/^#world\/[\w-]+\/./.test(location.hash)) return; const at = location.hash; let n = 0;
    const t = setInterval(() => {
      if (location.hash !== at || ++n > 60) return clearInterval(t); const host = document.getElementById('wd-speak'), ep = window.rbWorld?.E; if (!host || !ep) return; clearInterval(t); if (host.querySelector('[data-tellit]')) return;
      const h2 = host.querySelector('h2'); if (!h2) return;
      h2.insertAdjacentHTML('afterend', `<p><a class="btn pri" data-tellit href="#hour/pod">${L('احكيها للمدرّس ويصلّحلك', 'Tell the teacher and get corrected', 'শিক্ষককে বলুন, ভুল ঠিক করে দেবেন', 'शिक्षक को सुनाइए, वे सुधारेंगे')}</a></p>`);
      host.querySelector('[data-tellit]').onclick = () => { try { window.rbWorld.quiet(); } catch {} X = { k: 'pod', id: String(ep.id || ''), t: String(ep.t || '').slice(0, 160), by: ep.sh?.by || ep.sh?.n || '', R: [] }; };
    }, 200);
  }

  /* ---------- the session ---------- */
  let E = null, TOK = 0, tick = 0, lastAct = Date.now(), idle = false;
  function touch() { lastAct = Date.now(); if (idle) { idle = false; clock(); } }
  for (const ev of ['pointerdown', 'keydown', 'input']) addEventListener(ev, touch, { passive: true, capture: true });
  const inRun = () => /^#hour\/go$/.test(location.hash) && !!M.run;
  const stepId = () => M.run.plan[M.run.i][0];
  setInterval(() => {
    if (!inRun() || document.visibilityState !== 'visible' || !el('ph-time')) return;
    if (SP.busy || REC) lastAct = Date.now();
    if (Date.now() - lastAct > 150000) { if (!idle) { idle = true; clock(); } return; }           // nobody is studying: the clock waits
    const k = stepId(); M.run.t[k] = (M.run.t[k] || 0) + 1; if (++tick % 5 === 0) save(); clock();
  }, 1000);
  function clock() {
    const t = el('ph-time'); if (!t || !M.run) return; const [k, m] = M.run.plan[M.run.i], s = M.run.t[k] || 0;
    t.className = 'ph-time' + (idle ? ' off' : s > m * 60 ? ' over' : '');
    t.querySelector('span').textContent = idle ? L('واقفة', 'paused', 'থেমে আছে', 'रुकी है') : mmss(s) + ' / ' + mmss(m * 60);
    const now = el('ph-line')?.querySelector('.now'); if (now) now.style.setProperty('--p', Math.min(100, s / (m * 60) * 100) + '%');
  }
  function start() {
    const id = textOfDay(); M.cfg.ok = 1;
    M.run = { d: day(), id, min: M.cfg.min, lv: M.cfg.lv, plan: split(), i: 0, t: {}, s: {}, speech: 0, miss: [], words: [], fixes: [] }; save(); location.hash = 'hour/go';
  }
  async function session() {
    if (!M.run) { location.hash = 'hour'; return; }
    fonts(); document.body.classList.add('ph-on'); const at = location.hash;
    if (!LIB || !IDX || !TIMES) { set(`<div class="ph" data-ph-page><p class="ph-st" role="status">${L('بنفتح الخطوة…', 'Opening the step…', 'ধাপটি খোলা হচ্ছে…', 'कदम खुल रहा है…')}</p></div>`); await ready(); if (location.hash !== at) return; }
    E = build(M.run.id); if (E) for (const [w, m] of Object.entries(M.run.found || {})) if (!E.words.some((x) => plain(x[0]) === w)) E.words.push([w, m]);
    if (!E) { M.run = null; save(); location.hash = 'hour'; return; } draw();
  }
  function draw() {
    const R = M.run, k = stepId(), my = ++TOK; halt(); lastAct = Date.now(); idle = false; pop(null);
    set(`<div class="ph" data-ph-page data-kind="${KIND[k]}"><header class="ph-top"><div><button type="button" class="ph-x" data-h="exit" aria-label="${L('اخرج، وتقدر تكمّل بعدين', 'Leave; you can continue later', 'বেরিয়ে যান, পরে চালিয়ে যেতে পারবেন', 'बाहर जाइए, बाद में जारी रख सकते हैं')}">✕</button><b id="ph-h" tabindex="-1">${NAME[k]()}</b><span class="ph-time" id="ph-time">${ic(k)}<span></span></span></div><div class="ph-line" id="ph-line" role="img" aria-label="${L(`الخطوة ${R.i + 1} من ${R.plan.length}`, `Step ${R.i + 1} of ${R.plan.length}`, `ধাপ ${R.i + 1} / ${R.plan.length}`, `कदम ${R.i + 1} / ${R.plan.length}`)}">${R.plan.map(([x, m], i) => `<i data-kind="${KIND[x]}" style="flex:${m}" class="${i < R.i ? 'ok' : i === R.i ? 'now' : ''}"></i>`).join('')}</div></header><section class="ph-body" id="ph-body"></section><div class="ph-foot"><div id="ph-foot"></div></div></div>`);
    clock(); scrollTo(0, 0); el('ph-h').focus({ preventScroll: true });
    const box = el('ph-body'), S1 = R.s[k] || (R.s[k] = {}), live = () => my === TOK && inRun() && box.isConnected;
    STEP[k](box, S1, live);
  }
  function foot(label, fn, o = {}) {
    const f = el('ph-foot'); if (!f) return;
    f.innerHTML = `${o.skip === false ? '' : `<button type="button" class="ph-link" data-h="skip">${o.skipLabel || L('عدّيها', 'Skip', 'এড়িয়ে যান', 'छोड़िए')}</button>`}<button type="button" class="ph-go" id="ph-next"${o.off ? ' disabled' : ''}>${esc(label)}</button>`;
    el('ph-next').onclick = () => { if (!el('ph-next').disabled) fn(); };
  }
  const NEXT = () => { const R = M.run, n = R.plan[R.i + 1]; return n ? L('التالي: ', 'Next: ', 'পরের ধাপ: ', 'आगे: ') + NAME[n[0]]() : L('خلصت', 'Finish', 'শেষ', 'समाप्त'); };
  function next() { const R = M.run; halt(); if (R.i + 1 < R.plan.length) { R.i++; save(); draw(); } else finish(); }
  const wait = (host, t) => { host.innerHTML = `<p class="ph-st" role="status">${esc(t || L('المدرّس بيراجع…', 'The teacher is checking…', 'শিক্ষক দেখছেন…', 'शिक्षक देख रहे हैं…'))}</p>`; };
  const hear2 = (t) => `<button type="button" class="ph-ib" data-say="${esc(t)}" aria-label="${L('اسمع', 'Listen', 'শুনুন', 'सुनिए')}">${ic('sound')}</button>`;
  // a wrong word alone ("is") says nothing tomorrow: his own words around it do
  function around(text, said, again) {
    const t = String(text || '').replace(/\s+/g, ' ').trim(), q = String(said || '').trim(), at = q ? new RegExp("(^|[^A-Za-z'’])" + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "(?![A-Za-z'’])", 'i').exec(t) : null, i = at ? at.index + at[1].length : -1; if (q.split(' ').length > 6) return q;
    if (i < 0) {      // "say and give": words of his that did not stand side by side. Only a sentence that holds them all will do
      const has = (z, x) => new RegExp("(^|[^A-Za-z'’])" + x + "(?![A-Za-z'’])", 'i').test(z), W = q.split(/[^A-Za-z'’]+/).filter((x) => x.length > 1); if (again || !W.length) return q;
      return W.filter((x) => has(t, x)).sort((a, b) => b.length - a.length).map((x) => around(t, x, 1)).find((z) => W.every((x) => has(z, x))) || q;
    }
    const a = Math.max(t.lastIndexOf('. ', i), t.lastIndexOf('? ', i), t.lastIndexOf('! ', i)) + 1, e = t.slice(i + q.length).search(/[.?!](\s|$)/), s = t.slice(a, e < 0 ? undefined : i + q.length + e + 1).trim(), w = s.split(' ');
    if (w.length <= 16) return s; const k = t.slice(a, i).trim().split(' ').filter(Boolean).length, n = q.split(' ').length;
    return (k > 5 ? '… ' : '') + w.slice(Math.max(0, k - 5), k + n + 5).join(' ') + (k + n + 5 < w.length ? ' …' : '');
  }
  const addFix = (f) => { if (!f || !f.better) return; const R = M.run; if (!R.fixes.some((x) => plain(x.better) === plain(f.better))) R.fixes.push(f); save(); };
  const missed = (u) => { const R = M.run; if (Number.isInteger(u) && u >= 0 && u < E.units.length && !R.miss.includes(u)) { R.miss.push(u); save(); } };
  const targets = () => (M.run.words.length ? M.run.words : E.words.slice(0, 4).map((x) => x[0]));
  /* sentences for writing, shadowing: first what was missed, then those with today's words, then clear ones */
  function lines(n) {
    const T = targets().map(plain), R = M.run;
    const s = E.units.map((u, i) => [i, (R.miss.includes(i) ? 100 : 0) + (T.some((w) => plain(' ' + u.text + ' ').includes(w)) ? 14 : 0) + (u.n >= 5 && u.n <= 13 ? 12 : u.n <= 17 && u.n >= 4 ? 5 : -60) + (strH(E.id + i + R.d) % 7)]);
    return s.sort((a, b) => b[1] - a[1]).slice(0, n).map((x) => x[0]).sort((a, b) => a - b);
  }
  const meaning = (x) => (LANG === 'en' ? x[2] || '' : x[3]?.[LANG] || tr(x[1]));
  const credit = () => (E.credit ? `<p class="mut sm">${L('الصوت والنص من', 'Sound and text from', 'কণ্ঠ ও লেখা:', 'आवाज़ और पाठ:')} <a href="${esc(E.credit)}" target="_blank" rel="noopener"><bdi>VOA Learning English</bdi> ↗</a></p>` : '');

  /* the little window of a tapped word */
  function pop(html, x, y) { document.querySelector('.ph-pop')?.remove(); if (!html) return null; const d = document.createElement('div'); d.className = 'ph-pop'; d.innerHTML = html; (document.querySelector('.ph') || document.body).appendChild(d); const w = d.offsetWidth, h = d.offsetHeight; d.style.left = Math.max(12, Math.min(x - w / 2, innerWidth - w - 12)) + 'px'; d.style.top = (y + 18 + h < innerHeight - 90 ? y + 18 : Math.max(12, y - h - 18)) + 'px'; return d; }
  async function wordPop(t, x, y) {
    const r = +t.dataset.r, k = +t.dataset.k, w = t.textContent.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ''); if (!w) return;
    const own = E.words.find((z) => plain(z[0]).split(' ').includes(plain(w)) && plain(E.rows[r].text).includes(plain(z[0]))), term = own ? own[0] : w, known = own ? meaning(own) : '';
    const ui = (m, extra) => `<div><b class="en" lang="en">${esc(term)}</b><button type="button" class="ph-ib" data-w aria-label="${L('اسمعها في القصة', 'Hear it in the story', 'গল্পে শুনুন', 'कहानी में सुनिए')}">${ic('sound')}</button></div><p>${m}</p>${extra || ''}<div class="ph-row"><button type="button" class="ph-b" data-mine aria-pressed="${M.run.words.some((q) => plain(q) === plain(term))}">${L('جديدة عليا', 'New to me', 'আমার কাছে নতুন', 'मेरे लिए नया')}</button><button type="button" class="ph-b" data-why>${ic('star')} ${L('اشرح الجملة', 'Explain the sentence', 'বাক্যটি বুঝিয়ে দিন', 'वाक्य समझाइए')}</button></div>`;
    let d = pop(ui(known ? esc(known) : '…'), x, y); const wire = () => {
      d.querySelector('[data-w]').onclick = () => playWord(E, r, k);
      d.querySelector('[data-mine]').onclick = (e) => { const a = M.run.words, i = a.findIndex((q) => plain(q) === plain(term)); i < 0 ? a.push(term) : a.splice(i, 1); if (i < 0 && !own) { const m = d.dataset.m || ''; E.words.push([term, m]); (M.run.found = M.run.found || {})[plain(term)] = m; } save(); e.currentTarget.setAttribute('aria-pressed', String(i < 0)); mineMarks(); };
      d.querySelector('[data-why]').onclick = () => { pop(null); explain(E.units.findIndex((u) => u.r === r && k >= u.i0 && k < u.i1)); };
    }; wire(); playWord(E, r, k); if (known) { d.dataset.m = own[1]; return; }
    const m = await lookup(w).catch(() => null); if (!d.isConnected) return; const text = m ? (LANG === 'en' ? m.en : m.ar || m.en) : ''; d.dataset.m = m?.ar || '';
    d.querySelector('p').innerHTML = text ? esc(text) : L('المعنى مش متاح دلوقتي. جرّب «اشرح الجملة».', 'No meaning right now. Try “Explain the sentence”.', 'এখন অর্থ পাওয়া যাচ্ছে না। “বাক্যটি বুঝিয়ে দিন” চেপে দেখুন।', 'अभी अर्थ नहीं मिला। “वाक्य समझाइए” आज़माइए।');
  }
  function mineMarks() { const W = M.run.words.map(plain); document.querySelectorAll('.ph-tx .ph-t').forEach((n) => n.classList.toggle('mine', W.some((w) => w.split(' ').includes(plain(n.textContent)) && (w.split(' ').length === 1 || plain(E.rows[+n.dataset.r].text).includes(w))))); }
  async function explain(u) {
    const host = el('ph-exp'); if (!host || u < 0) return; const x = E.units[u]; host.innerHTML = `<div class="ph-note"><p class="ph-line1" lang="en">${esc(x.text)}</p><div data-o></div></div>`; host.scrollIntoView({ block: 'center', behavior: 'smooth' }); const o = host.querySelector('[data-o]'); wait(o);
    const key = E.id + '|' + u + '|' + LANG; try { const j = explain.c.get(key) || await teacher('explain', { line: x.text }, E); explain.c.set(key, j); if (!o.isConnected) return; o.innerHTML = `<p>${esc(j.mean)}</p><ul class="ph-marks">${j.parts.map((p) => `<li><span class="en">${esc(p.en)}</span><small>${esc(p.is)}</small></li>`).join('')}</ul>${j.mine ? `<div class="ph-row"><bdi class="en" lang="en">${esc(j.mine)}</bdi>${hear2(j.mine)}</div>` : ''}`; } catch (e) { if (o.isConnected) oops(o, e, () => explain(u)); }
  }
  explain.c = new Map();
  document.addEventListener('click', (e) => { if (!onHour()) return; const p = document.querySelector('.ph-pop'); if (p && !p.contains(e.target) && !e.target.closest('.ph-t')) pop(null); const t = e.target.closest('.ph-tx .ph-t'); if (t && E) wordPop(t, e.clientX, e.clientY); });

  const STEP = {
    /* 1. warm up: the first voice print, what is due, the words of the story */
    async recall(box, R, live) {
      const run = M.run;
      if (!R.cards) R.cards = due().slice(0, { 60: 7, 30: 4, 15: 3 }[run.min]).map((c) => c.id);
      if (!R.print && (!M.print || daysBetween(M.print, day()) >= 30)) return print();
      if ((R.c || 0) < R.cards.length) return card();
      return words();
      function print() {
        const sec = run.min === 15 ? 30 : 45, again = !!M.print;
        box.innerHTML = `<h2>${again ? L('عدّى شهر. نفس السؤال تاني', 'A month has passed: the same question again', 'এক মাস হলো: আবার একই প্রশ্ন', 'एक महीना हुआ: वही सवाल फिर से') : L('صوتك في أول يوم', 'Your voice on day one', 'প্রথম দিনে আপনার কণ্ঠ', 'पहले दिन आपकी आवाज़')}</h2>
<p>${again ? L('احكي عن نفسك وشغلك، وبعدها قارن بأول تسجيل.', 'Talk about yourself and your work, then compare with your first recording.', 'নিজের ও কাজের কথা বলুন, তারপর প্রথম রেকর্ডিংয়ের সঙ্গে মেলান।', 'अपने और अपने काम के बारे में बोलिए, फिर पहली रिकॉर्डिंग से मिलाइए।') : L(`احكي بالإنجليزي عن نفسك وشغلك لحد ${sec} ثانية. الغلط عادي: التسجيل ده عشان تقارن بيه نفسك بعد شهر.`, `Talk in English about yourself and your work for up to ${sec} seconds. Mistakes are fine: this recording is there for you to compare with in a month.`, `ইংরেজিতে নিজের ও কাজের কথা বলুন, সর্বোচ্চ ${sec} সেকেন্ড। ভুল হলে ক্ষতি নেই: এক মাস পরে তুলনার জন্যই এই রেকর্ডিং।`, `अंग्रेज़ी में अपने और अपने काम के बारे में ${sec} सेकंड तक बोलिए। ग़लती चलेगी: यह रिकॉर्डिंग एक महीने बाद तुलना के लिए है।`)}</p>
<p class="ph-line1" lang="en">Who are you? What do you do every day? Why do you want better English?</p><div class="ph-mid">${micHtml('ph-m')}</div><p class="ph-st c" id="ph-s" role="status">${L('دوس على المايك وابدأ', 'Tap the microphone and start', 'মাইকে চেপে শুরু করুন', 'माइक दबाकर शुरू कीजिए')}</p><div id="ph-o"></div>`;
        const m = el('ph-m'), s = el('ph-s'), o = el('ph-o'); foot(L('كمّل', 'Continue', 'এগিয়ে যান', 'आगे बढ़िए'), () => { R.print = 1; save(); draw(); }, { off: true, skipLabel: L('بعدين', 'Later', 'পরে', 'बाद में') });
        el('ph-foot').querySelector('[data-h=skip]').onclick = (e) => { e.stopPropagation(); R.print = 1; save(); draw(); };
        m.onclick = async () => {
          const r = await capture(m, { max: sec, silence: 4500, status: s, onTick: (t) => { s.textContent = mmss(t / 1000) + ' / ' + mmss(sec); }, onState: (x) => { if (x === 'busy') s.textContent = L('بكتب اللي قلته…', 'Writing down your words…', 'আপনার কথা লেখা হচ্ছে…', 'आपकी बात लिखी जा रही है…'); } });
          if (!live() || !r || r.err) return; el('ph-next').disabled = false; s.textContent = '';
          const wpm = r.text ? Math.round(r.text.split(/\s+/).length / Math.max(1, r.span / 60000)) : null, firstOne = !(await voices.all()).some((v) => v.id === 'first'); await voices.add(firstOne ? 'first' : 'm-' + day(), r.wav, { wpm, text: r.text }); M.print = day(); save(); if (!live()) return;
          const u = URL.createObjectURL(r.wav); o.innerHTML = `<div class="ph-row"><button type="button" class="ph-b" data-playme="${u}">▶ ${L('اسمع نفسك', 'Hear yourself', 'নিজেকে শুনুন', 'खुद को सुनिए')}</button></div>${r.text ? `<p class="en" dir="ltr" lang="en">${esc(r.text)}</p>` : ''}<div data-t></div>`;
          if (r.text) { const h = o.querySelector('[data-t]'), ask1 = async () => { wait(h); try { const j = await teacher('start', { said: r.text }); if (!h.isConnected) return; if (j.fix) addFix({ ...j.fix, wr: around(r.text, j.fix.said) }); h.innerHTML = `<div class="ph-note"><p class="ph-hand">${esc(j.good)}</p>${fixHtml(j.fix)}<p class="ph-hand">${esc(j.tip)}</p></div>`; } catch (e) { if (h.isConnected) oops(h, e, ask1); } }; ask1(); }
        };
      }
      function card() {
        const i = R.c || 0, c = M.deck.find((x) => x.id === R.cards[i]); if (!c) { R.c = i + 1; save(); return draw(); }
        const mine = c.lg === LANG, gap = c.cx ? esc(c.cx).replace(new RegExp(c.a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '<b>_____</b>') : '';
        const Q = {
          word: () => `<p class="mut">${L('قول الكلمة بالإنجليزي', 'Say the word in English', 'শব্দটি ইংরেজিতে বলুন', 'शब्द अंग्रेज़ी में बोलिए')}</p>${mine && c.q ? `<h2>${esc(c.q)}</h2>` : ''}${gap ? `<p class="ph-line1" lang="en">${gap}</p>` : `<p class="ph-line1" lang="en">${esc(c.a[0])}…</p>`}`,
          fix: () => `<p class="mut">${L('قلت قبل كده كده. قولها صح:', 'You once said this. Say it right:', 'আগে আপনি এভাবে বলেছিলেন। এবার ঠিক করে বলুন:', 'पहले आपने यह कहा था। अब सही बोलिए:')}</p><p class="ph-line1" lang="en">${esc(c.q)}</p>${c.q.split(' ').length < 3 && c.a.split(' ').length > 5 ? `<p class="mut en" dir="ltr" lang="en">${esc(c.a.split(' ').slice(0, 4).join(' '))} …</p>` : ''}`,
          say: () => `<p class="mut">${L('ده موقف كنت محتاج تقول فيه:', 'In this moment you needed to say:', 'এই মুহূর্তে আপনার বলার দরকার ছিল:', 'इस पल में आपको कहना था:')}</p>${mine ? `<h2>${esc(c.q)}</h2>` : `<p class="ph-line1" lang="en">${esc(c.a.split(' ').slice(0, 3).join(' '))} …</p>`}`,
          drill: () => `<p class="mut">${L('جملة المدرّس ليك: اسمعها وقولها زيها', 'Your teacher’s sentence for you: hear it and say it', 'আপনার জন্য শিক্ষকের বাক্য: শুনে বলুন', 'आपके लिए शिक्षक का वाक्य: सुनकर बोलिए')}</p><p class="ph-line1" lang="en">${esc(c.a)}</p><div class="ph-mid"><button type="button" class="ph-play" data-l aria-label="${L('اسمع', 'Listen', 'শুনুন', 'सुनिए')}">${PLAY}</button></div>`,
          line: () => `<p class="mut">${L('الجملة دي فاتتك قبل كده. اسمعها وقولها:', 'You missed this sentence before. Hear it and say it:', 'এই বাক্যটি আগে ধরতে পারেননি। শুনে বলুন:', 'यह वाक्य पहले छूट गया था। सुनकर बोलिए:')}</p><div class="ph-mid"><button type="button" class="ph-play" data-l aria-label="${L('اسمع', 'Listen', 'শুনুন', 'सुनिए')}">${PLAY}</button></div>`,
        }[c.k];
        box.innerHTML = `<p class="mut"><bdi>${i + 1} / ${R.cards.length}</bdi></p>${Q()}<div class="ph-mid">${micHtml('ph-m')}</div><p class="ph-st c" id="ph-s" role="status"></p><form class="ph-row" id="ph-f"><input class="ph-in" style="min-height:50px;flex:1;min-width:0" dir="ltr" lang="en" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" aria-label="${L('أو اكتبها', 'Or type it', 'অথবা লিখুন', 'या लिखिए')}" placeholder="${L('أو اكتبها هنا', 'Or type it here', 'অথবা এখানে লিখুন', 'या यहाँ लिखिए')}"><button class="ph-b">${L('تأكد', 'Check', 'দেখুন', 'जाँचिए')}</button></form><div id="ph-o"></div>`;
        const m = el('ph-m'), s = el('ph-s'), hearIt = async () => { const P = c.ep && build(c.ep); if (P && P.units[c.u] && plain(P.units[c.u].text) === plain(c.a)) await play(P, c.u, c.u); else await say(c.a); };
        const pl = box.querySelector('[data-l]'); if (pl) { pl.onclick = hearIt; hearIt(); }
        const done = (said) => {
          const w = c.k === 'word', x = pronCompare(c.a, said), ok = w ? x.score === 100 || (' ' + plain(said) + ' ').includes(' ' + plain(c.a) + ' ') : x.score >= 78;
          const close = (good) => { graded(c, good); R.ok = (R.ok || 0) + (good ? 1 : 0); R.c = i + 1; save(); draw(); };
          el('ph-f').hidden = true; m.closest('.ph-mid').hidden = true; s.textContent = '';
          el('ph-o').innerHTML = `<p class="ph-line1" lang="en">${marked(x.marked)}</p>${ok ? `<p class="okc"><b>${L('صح', 'Right', 'ঠিক', 'सही')}</b></p>` : `<p class="mut">${L('سمعت منك:', 'We heard:', 'আমরা শুনেছি:', 'हमने सुना:')} <bdi class="en">${esc(said)}</bdi></p>`}${mine && c.why ? `<p class="ph-hand">${esc(c.why)}</p>` : ''}<div class="ph-row"><button type="button" class="ph-b" data-l2>${ic('sound')} ${L('اسمع الصح', 'Hear it right', 'ঠিকটা শুনুন', 'सही सुनिए')}</button>${ok ? '' : `<button type="button" class="ph-link" data-okk>${L('أنا قلتها صح', 'I did say it right', 'আমি ঠিকই বলেছি', 'मैंने सही कहा था')}</button>`}</div>`;
          el('ph-o').querySelector('[data-l2]').onclick = hearIt; const okk = el('ph-o').querySelector('[data-okk]'); if (okk) okk.onclick = () => close(true);
          foot(i + 1 < R.cards.length ? L('اللي بعدها', 'Next', 'পরেরটি', 'अगला') : L('كمّل', 'Continue', 'এগিয়ে যান', 'आगे बढ़िए'), () => close(ok), { skip: false });
        };
        foot(L('مش فاكر', 'I do not remember', 'মনে নেই', 'याद नहीं'), () => done('…'), { skip: true });
        m.onclick = async () => { s.textContent = L('اتكلم…', 'Speak…', 'বলুন…', 'बोलिए…'); const r = await capture(m, { max: 14, silence: 1200, status: s }); if (live() && r?.text) done(r.text); };
        el('ph-f').onsubmit = (e) => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); if (v) done(v); };
      }
      function words() {
        const W = E.words.slice(0, 6), old = R.cards.map((id) => M.deck.find((c) => c.id === id)).filter((c) => c && c.k === 'word').slice(0, 2);
        box.innerHTML = `<h2>${W.length ? L('كلمات هتقابلك في القصة', 'Words you will meet in the story', 'গল্পে যে শব্দগুলো পাবেন', 'कहानी में मिलने वाले शब्द') : esc(E.title)}</h2><p>${L('اسمع كل كلمة زي ما اتقالت في القصة. ودوس «جديدة» على اللي مش عارفها، وهتستخدمها في كل خطوة.', 'Hear each word as the story says it. Tap “New” on the ones you do not know: you will use them in every step.', 'প্রতিটি শব্দ গল্পে যেভাবে বলা হয়েছে, সেভাবে শুনুন। যেগুলো জানেন না তাতে “নতুন” চাপুন: প্রতিটি ধাপে সেগুলো ব্যবহার করবেন।', 'हर शब्द वैसे सुनिए जैसे कहानी में कहा गया है। जो नहीं जानते उन पर “नया” दबाइए: हर कदम में उनका इस्तेमाल होगा।')}</p>
<ul class="ph-words">${W.map((x, i) => `<li><button type="button" class="ph-ib" data-i="${i}" aria-label="${L('اسمع', 'Listen', 'শুনুন', 'सुनिए')}">${ic('sound')}</button><div><b lang="en">${esc(x[0])}</b><small data-m="${i}">${esc(meaning(x))}</small></div><button type="button" class="ph-tag" data-n="${i}" aria-pressed="${M.run.words.includes(x[0])}">${L('جديدة', 'New', 'নতুন', 'नया')}</button></li>`).join('')}</ul><div id="ph-o"></div>`;
        const find = (w) => { const n = plain(w).split(' '); for (let r = 0; r < E.rows.length; r++) { const t = E.rows[r].tk.map(plain); for (let k = 0; k + n.length <= t.length; k++) if (n.every((x, j) => t[k + j] === x)) return [r, k, n.length]; } return null; };
        box.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => { const w = W[+b.dataset.i][0], f = find(w); if (!f) return say(w); if (f[2] === 1) return playWord(E, f[0], f[1]); const u = E.units.findIndex((x) => x.r === f[0] && f[1] >= x.i0 && f[1] < x.i1); return play(E, u, u); }; });
        box.querySelectorAll('[data-n]').forEach((b) => { b.onclick = () => { const w = W[+b.dataset.n][0], a = M.run.words, i = a.indexOf(w); i < 0 ? a.push(w) : a.splice(i, 1); b.setAttribute('aria-pressed', String(i < 0)); save(); }; });
        W.forEach((x, i) => { const n = box.querySelector(`[data-m="${i}"]`); if (n && !n.textContent && /^[A-Za-z-]+$/.test(x[0])) lookup(x[0]).then((d) => { if (n.isConnected && d) n.textContent = LANG === 'en' ? d.en : (d.ar || d.en); }).catch(() => {}); });
        if (old.length === 2 && !R.use) useThem(old); foot(NEXT(), next);
      }
      function useThem(old) {
        const o = el('ph-o'), W = old.map((c) => c.a); o.innerHTML = `<h2>${L('جملة من عندك', 'A sentence of your own', 'আপনার নিজের একটি বাক্য', 'आपका अपना एक वाक्य')}</h2><p>${L('قول جملة واحدة فيها الكلمتين دول:', 'Say one sentence with these two words:', 'এই দুটি শব্দ দিয়ে একটি বাক্য বলুন:', 'इन दो शब्दों से एक वाक्य बोलिए:')}</p><div class="ph-chips">${W.map((w) => `<span>${esc(w)}</span>`).join('')}</div><div class="ph-row">${micHtml('ph-um', 'sm')}<span class="ph-st" id="ph-us" role="status"></span></div><div id="ph-uo"></div>`;
        const m = el('ph-um'), s = el('ph-us'), h = el('ph-uo'); m.onclick = async () => { const r = await capture(m, { max: 20, silence: 1800, status: s }); if (!live() || !r?.text) return; s.textContent = r.text; const check = async () => { wait(h); try { const j = await teacher('use', { words: W, said: r.text }); if (!h.isConnected) return; R.use = 1; if (!j.ok) addFix({ said: r.text, better: j.better, why: j.why }); h.innerHTML = `<div class="ph-note"><p class="ph-line1" lang="en">${esc(j.better)}</p><p class="ph-hand">${esc(j.why)}</p></div>`; } catch (e) { if (h.isConnected) oops(h, e, check); } }; check(); };
      }
    },

    /* 2. listen: no text on the screen; «I missed that» marks the exact sentence */
    listen(box, R, live) {
      if (R.tell) return tell();
      let pos = R.pos || 0, on = false; const U = E.units, long = Math.max(...U.map((u) => u.b - u.a));
      box.innerHTML = `${pic(E, 'ph-art')}<h2 class="en" lang="en" dir="ltr">${esc(E.title)}</h2>${credit()}
<div class="ph-bars" role="group" aria-label="${L('جمل القصة', 'Sentences of the story', 'গল্পের বাক্যগুলো', 'कहानी के वाक्य')}">${U.map((u, i) => `<button type="button" data-u="${i}" style="--g:${Math.max(1, u.n)};--h:${Math.round(34 + 66 * (u.b - u.a) / long)}%" aria-label="${L('جملة', 'Sentence', 'বাক্য', 'वाक्य')} ${i + 1}"></button>`).join('')}</div>
<div class="ph-mid"><button type="button" class="ph-b" data-back>${L('رجّع جملة', 'Back one', 'এক বাক্য পেছনে', 'एक वाक्य पीछे')}</button><button type="button" class="ph-play" id="ph-pl" aria-label="${L('شغّل', 'Play', 'চালান', 'चलाइए')}">${PLAY}</button><button type="button" class="ph-b" data-slow aria-pressed="${!!R.slow}">${L('أبطأ', 'Slower', 'ধীরে', 'धीरे')}</button></div>
<button type="button" class="ph-miss" id="ph-ms" disabled>${L('فاتتني الجملة دي', 'I missed that sentence', 'এই বাক্যটি ধরতে পারিনি', 'यह वाक्य छूट गया')}</button><p class="ph-st c" id="ph-s" role="status">${L('اسمع من غير نص. أول ما تفوتك جملة دوس الزرار الأحمر.', 'Listen without the text. When you miss a sentence, tap the red button.', 'লেখা ছাড়া শুনুন। কোনো বাক্য ফসকে গেলে লাল বোতামে চাপুন।', 'बिना पाठ के सुनिए। कोई वाक्य छूटे तो लाल बटन दबाइए।')}</p>`;
      epHydrate(box); const pl = el('ph-pl'), ms = el('ph-ms'), s = el('ph-s'), bars = [...box.querySelectorAll('.ph-bars button')];
      const paint = () => bars.forEach((b, i) => { b.className = (i < pos || R.n ? 'ok' : '') + (on && i === pos ? ' now' : '') + (M.run.miss.includes(i) ? ' miss' : ''); });
      let at = 0, seq = 0; const shown = (playing) => { on = playing; pl.innerHTML = playing ? PAUSE : PLAY; pl.setAttribute('aria-label', playing ? L('وقّف', 'Pause', 'থামান', 'रोकिए') : L('شغّل', 'Play', 'চালান', 'चलाइए')); paint(); };
      const go1 = async (from) => {
        const t = ++seq; pos = from; at = Date.now(); ms.disabled = false; shown(true);
        const ok = await play(E, from, U.length - 1, { slow: !!R.slow, onUnit: (i) => { if (t !== seq) return; if (i !== pos) at = Date.now(); pos = i; R.pos = i; paint(); } });
        if (!live() || t !== seq) return;
        if (ok) { R.n = (R.n || 0) + 1; R.pos = pos = 0; save(); s.textContent = R.n === 1 ? L('سمعتها مرة. اسمعها تاني، أو قول فهمت إيه.', 'You heard it once. Hear it again, or say what you understood.', 'একবার শুনলেন। আবার শুনুন, বা কী বুঝলেন বলুন।', 'एक बार सुन लिया। फिर सुनिए, या बताइए क्या समझे।') : L('تمام. قول فهمت إيه.', 'Good. Now say what you understood.', 'বেশ। এবার বলুন কী বুঝলেন।', 'ठीक। अब बताइए क्या समझे।'); }
        shown(false);
      };
      pl.onclick = () => { if (on) { seq++; stopSpeech(); shown(false); } else go1(pos >= U.length ? 0 : pos); };
      box.querySelector('[data-back]').onclick = () => go1(Math.max(0, pos - 1)); bars.forEach((b, i) => { b.onclick = () => go1(i); });
      box.querySelector('[data-slow]').onclick = (e) => { R.slow = !R.slow; e.currentTarget.setAttribute('aria-pressed', String(R.slow)); save(); if (on) go1(pos); };
      ms.onclick = () => { const u = Date.now() - at < 900 && pos > 0 ? pos - 1 : pos; missed(u); paint(); s.textContent = L(`علّمنا عليها. عندك ${sents(M.run.miss.length)} للرجوع.`, `Marked. ${M.run.miss.length} to come back to.`, `চিহ্ন দেওয়া হলো। ফিরে দেখার ${M.run.miss.length}টি।`, `निशान लगा दिया। लौटने के लिए ${M.run.miss.length}।`); };
      paint(); foot(L('قول فهمت إيه', 'Say what you understood', 'কী বুঝলেন বলুন', 'बताइए क्या समझे'), () => { halt(); R.tell = 1; save(); draw(); });

      function tell() {
        const own = OWN(), low = ['A1', 'A2'].includes(M.cfg.lv); let lang = R.lang || (low && own ? own[0] : 'en');
        box.innerHTML = `<h2>${L('فهمت إيه؟', 'What did you understand?', 'কী বুঝলেন?', 'क्या समझे?')}</h2><p>${L('احكي الفكرة في جملتين أو تلاتة. الغلط في الكلام مش محسوب هنا، الفهم بس.', 'Tell the idea in two or three sentences. Only understanding counts here, not your grammar.', 'দুই-তিন বাক্যে মূল কথাটি বলুন। এখানে শুধু বোঝাটাই দেখা হবে, ব্যাকরণ নয়।', 'दो-तीन वाक्यों में मुख्य बात बताइए। यहाँ सिर्फ़ समझ देखी जाएगी, व्याकरण नहीं।')}</p>
${own ? `<div class="ph-pick" role="group" aria-label="${L('لغة الكلام', 'Language', 'ভাষা', 'भाषा')}"><button type="button" data-g="en" aria-pressed="${lang === 'en'}">English</button><button type="button" data-g="${own[0]}" aria-pressed="${lang !== 'en'}">${own[1]}</button></div>` : ''}
<div class="ph-mid">${micHtml('ph-m')}</div><p class="ph-st c" id="ph-s" role="status"></p><textarea class="ph-in" id="ph-t" rows="3" maxlength="1500" dir="auto" aria-label="${L('فهمت إيه', 'What you understood', 'কী বুঝলেন', 'क्या समझे')}" placeholder="${L('أو اكتب هنا', 'Or type here', 'অথবা এখানে লিখুন', 'या यहाँ लिखिए')}">${esc(R.said || '')}</textarea><div class="ph-row"><button type="button" class="ph-b pri" id="ph-c">${L('راجع فهمي', 'Check my understanding', 'আমার বোঝা যাচাই করুন', 'मेरी समझ जाँचिए')}</button></div><div id="ph-o"></div>`;
        const m = el('ph-m'), s = el('ph-s'), t = el('ph-t'), o = el('ph-o'), c = el('ph-c');
        box.querySelectorAll('[data-g]').forEach((b) => { b.onclick = () => { lang = R.lang = b.dataset.g; box.querySelectorAll('[data-g]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); save(); }; });
        const show = (j) => { const li = (h, a, k) => a.length ? `<p><b>${h}</b></p><ul class="ph-marks">${a.map((x) => `<li><small class="${k}">${esc(x)}</small></li>`).join('')}</ul>` : '';
          o.innerHTML = `<p class="ph-num">${j.score}<small>%</small></p>${li(L('فهمت', 'You understood', 'বুঝেছেন', 'आप समझे'), j.got, 'okc')}${li(L('فاتك', 'You missed', 'ফসকে গেছে', 'छूट गया'), j.missed, '')}<p><b>${L('ممكن تقولها كده', 'You could say it like this', 'এভাবে বলতে পারেন', 'ऐसे कह सकते हैं')}</b></p><div class="ph-row"><p class="en" dir="ltr" lang="en" style="flex:1">${esc(j.better)}</p>${hear2(j.better)}</div>${M.run.miss.length ? `<p class="mut">${L(`${sents(M.run.miss.length)} هترجعلك في الخطوات الجاية.`, `${sents(M.run.miss.length)} will come back in the next steps.`, `${M.run.miss.length}টি বাক্য পরের ধাপগুলোতে ফিরে আসবে।`, `${M.run.miss.length} वाक्य अगले कदमों में लौटेंगे।`)}</p>` : ''}`; };
        const check = async () => { const said = t.value.trim(); if (said.length < 8) { s.textContent = L('قول جملة واحدة على الأقل.', 'Say at least one sentence.', 'অন্তত একটি বাক্য বলুন।', 'कम से कम एक वाक्य बोलिए।'); return; } R.said = said; c.disabled = true; wait(o);
          try { const j = await teacher('listen', { said }, E, { byUnit: true }); if (!live()) return; R.res = j; j.lines.slice(0, 3).forEach((n) => missed(n - 1)); save(); show(j); }
          catch (e) { if (!live()) return; oops(o, e, check); o.insertAdjacentHTML('beforeend', `<p><b>${L('قارن بنفسك', 'Compare for yourself', 'নিজে মিলিয়ে দেখুন', 'खुद मिलाइए')}</b></p><p dir="auto">${esc(E.summary)}</p>`); } finally { c.disabled = false; } };
        m.onclick = async () => { s.textContent = L('اتكلم…', 'Speak…', 'বলুন…', 'बोलिए…'); const r = await capture(m, { max: 60, silence: 3200, lang, status: s, onState: (x) => { if (x === 'busy') s.textContent = L('بكتب اللي قلته…', 'Writing down your words…', 'আপনার কথা লেখা হচ্ছে…', 'आपकी बात लिखी जा रही है…'); } }); if (live() && r?.text) { s.textContent = ''; t.value = (t.value.trim() + ' ' + r.text).trim(); check(); } };
        c.onclick = check; if (R.res) show(R.res); foot(NEXT(), next);
      }
    },

    /* 3. dictation of the sentences that were missed; every red word plays exactly as it was said */
    dict(box, R, live) {
      if (!R.l) { R.l = lines(4); R.r = []; save(); } const i = R.r.length;
      if (i >= R.l.length) return sum();
      const u = R.l[i], x = E.units[u], was = M.run.miss.includes(u);
      box.innerHTML = `<p class="mut"><bdi>${i + 1} / ${R.l.length}</bdi>${was ? ' ' + L('دي من اللي فاتوك', 'You missed this one', 'এটি আপনি ধরতে পারেননি', 'यह आपसे छूटा था') : ''}</p><h2>${L('اكتب اللي بتسمعه', 'Write what you hear', 'যা শুনছেন লিখুন', 'जो सुनें, लिखिए')}</h2><div class="ph-mid"><button type="button" class="ph-play" data-p aria-label="${L('اسمع', 'Listen', 'শুনুন', 'सुनिए')}">${PLAY}</button><button type="button" class="ph-b" data-sl>${L('ببطء', 'Slowly', 'ধীরে', 'धीरे')}</button></div>
<form id="ph-f"><textarea class="ph-in en" id="ph-t" rows="2" dir="ltr" lang="en" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" aria-label="${L('اكتب الجملة', 'Write the sentence', 'বাক্যটি লিখুন', 'वाक्य लिखिए')}"></textarea></form><div id="ph-o"></div>`;
      const t = el('ph-t'); const hearIt = (slow) => play(E, u, u, { slow }); box.querySelector('[data-p]').onclick = () => hearIt(false); box.querySelector('[data-sl]').onclick = () => hearIt(true); hearIt(false);
      foot(L('تأكد', 'Check', 'দেখুন', 'जाँचिए'), () => {
        const v = t.value.trim(); if (!v) { t.focus(); return; } const c = pronCompare(x.text, v); t.disabled = true; const words = E.rows[x.r].tk.slice(x.i0, x.i1);
        el('ph-o').innerHTML = `<p class="ph-line1" lang="en">${words.map((w, k) => c.marked[k]?.ok === false ? `<span class="no" role="button" tabindex="0" data-k="${x.i0 + k}">${esc(w)}</span>` : `<span class="yes">${esc(w)}</span>`).join(' ')}</p><p class="mut">${c.score === 100 ? L('مسكتها كلها.', 'You caught all of it.', 'পুরোটাই ধরেছেন।', 'आपने पूरा पकड़ लिया।') : L('دوس على الكلمة الحمرا تسمعها لوحدها.', 'Tap a red word to hear just that word.', 'লাল শব্দে চাপ দিয়ে শুধু সেটি শুনুন।', 'लाल शब्द दबाकर सिर्फ़ वही सुनिए।')}</p>`;
        el('ph-o').querySelectorAll('.no').forEach((n) => { n.onclick = () => playWord(E, x.r, +n.dataset.k); n.onkeydown = (e) => { if (e.key === 'Enter') n.click(); }; });
        if (c.score < 80) missed(u); foot(i + 1 < R.l.length ? L('اللي بعدها', 'Next', 'পরেরটি', 'अगला') : L('النتيجة', 'Result', 'ফলাফল', 'नतीजा'), () => { R.r.push({ u, sc: c.score, w: v }); save(); draw(); }, { skip: false });
      });
      el('ph-f').onsubmit = (e) => e.preventDefault(); t.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); el('ph-next').click(); } };
      function sum() {
        const a = Math.round(avg(R.r.map((z) => z.sc)) ?? 0), bad = R.r.filter((z) => z.sc < 100);
        box.innerHTML = `<h2>${L('ودنك لقطت', 'Your ear caught', 'আপনার কান ধরেছে', 'आपके कान ने पकड़ा')}</h2><p class="ph-num">${a}<small>%</small></p>${bad.length ? `<p>${L('اللي فاتك هيرجعلك في «قلّد» بعد شوية.', 'What you missed comes back in “Shadow” soon.', 'যা ফসকে গেছে, একটু পরেই “অনুকরণ করুন”-এ ফিরবে।', 'जो छूटा, वह थोड़ी देर में “नकल कीजिए” में लौटेगा।')}</p><button type="button" class="ph-b" id="ph-w">${ic('star')} ${L('ليه ودني ما مسكتهاش؟', 'Why did my ear miss it?', 'কান কেন ধরতে পারেনি?', 'कान ने क्यों नहीं पकड़ा?')}</button><div id="ph-o"></div>` : ''}`;
        const w = el('ph-w'); const show = (j) => { el('ph-o').innerHTML = `<div class="ph-note"><ul class="ph-marks">${j.items.map((z) => `<li><span class="en">${esc(z.part)} <span class="mut">${esc(z.sounds)}</span></span><small>${esc(z.why)}</small></li>`).join('')}</ul><p class="ph-hand">${esc(j.tip)}</p></div>`; };
        if (w) { w.onclick = async () => { w.disabled = true; wait(el('ph-o')); try { const j = await teacher('ear', { items: bad.map((z) => ({ said: E.units[z.u].text, wrote: z.w })) }, E); if (!live()) return; R.why = j; save(); show(j); w.hidden = true; } catch (e) { if (live()) { w.disabled = false; oops(el('ph-o'), e, () => w.click()); } } }; if (R.why) { show(R.why); w.hidden = true; } }
        foot(NEXT(), next, { skip: false });
      }
    },

    /* 4. read: every word and sentence can be opened; then questions proved by the text */
    read(box, R, live) {
      if (R.q) return quiz();
      box.innerHTML = `${M.run.plan[1][0] === 'read' ? pic(E, 'ph-art') : ''}<h2 class="en" lang="en" dir="ltr">${esc(E.title)}</h2>${tr(E.titleAr) ? `<p class="mut">${esc(tr(E.titleAr))}</p>` : ''}<div class="ph-row"><button type="button" class="ph-b" id="ph-pl">▶ ${L('اقرا مع الصوت', 'Read with the voice', 'কণ্ঠের সঙ্গে পড়ুন', 'आवाज़ के साथ पढ़िए')}</button></div><p class="mut">${L('دوس على أي كلمة لمعناها. اللي تحتها خط أحمر جمل فاتتك وإنت بتسمع.', 'Tap any word for its meaning. A red line marks the sentences you missed while listening.', 'যেকোনো শব্দে চাপ দিলে অর্থ দেখাবে। শোনার সময় যেগুলো ফসকে গেছে, তার নিচে লাল দাগ।', 'किसी भी शब्द को दबाकर अर्थ देखिए। सुनते समय छूटे वाक्यों के नीचे लाल रेखा है।')}</p>
<div class="ph-tx" lang="en">${E.rows.map((r, i) => `<p>${r.who ? `<span class="who">${esc(r.who)}</span>` : ''}${E.units.map((u, k) => (u.r === i ? `<span class="ph-u${M.run.miss.includes(k) ? ' miss' : ''}" data-u="${k}">${wordsHtml(E, k)}</span>` : '')).filter(Boolean).join(' ')}</p>`).join('')}</div>${credit()}<div id="ph-exp"></div>`;
      epHydrate(box); mineMarks(); const b = el('ph-pl'), tx = box.querySelector('.ph-tx'); let on = false;
      b.onclick = async () => { if (on) { on = false; stopSpeech(); return; } on = true; b.textContent = '⏸ ' + L('وقّف', 'Pause', 'থামান', 'रोकिए'); const from = Number(tx.dataset.at || 0); let lastU = -1; const ok = await play(E, from, E.units.length - 1, { onUnit: (u) => { tx.dataset.at = u; if (u !== lastU) { lastU = u; const n = tx.querySelector(`[data-u="${u}"]`), y = n?.getBoundingClientRect(); if (y && (y.top < 110 || y.bottom > innerHeight - 130)) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, onTime: (u, ms) => lightUp(tx, E, u, ms) }); if (!live()) return; on = false; tx.querySelectorAll('.on').forEach((n) => n.classList.remove('on')); if (ok) tx.dataset.at = 0; b.textContent = '▶ ' + L('اقرا مع الصوت', 'Read with the voice', 'কণ্ঠের সঙ্গে পড়ুন', 'आवाज़ के साथ पढ़िए'); };
      foot(L('خلصت القراءة', 'I have finished reading', 'পড়া শেষ', 'पढ़ लिया'), () => { halt(); R.q = 1; save(); draw(); });

      async function quiz() {
        if (!R.qs) {
          const own = E.quiz.slice(0, M.run.min === 60 ? 4 : 3);
          if (own.length >= 2) R.qs = own.map((q) => ({ q: q.q, o: q.o, c: q.c }));
          else { wait(box, L('المدرّس بيكتب أسئلة على القصة…', 'The teacher is writing questions about the story…', 'শিক্ষক গল্প নিয়ে প্রশ্ন লিখছেন…', 'शिक्षक कहानी पर सवाल लिख रहे हैं…')); foot(NEXT(), next);
            try { const j = await teacher('quiz', {}, E); if (!live()) return; R.qs = j.q.map((q) => { const n = q.o.map((t, k) => [t, k]).sort((a, b2) => strH(a[0] + M.run.d) - strH(b2[0] + M.run.d)); return { q: q.q, o: n.map((z) => z[0]), c: n.findIndex((z) => z[1] === q.c), proof: q.proof }; }); }
            catch (e) { if (!live()) return; if (E.qa.length >= 4) R.qs = null; oops(box, e, () => quiz()); if (E.qa.length >= 4) selfAsk(); return; } }
          R.a = []; save();
        }
        const A = R.a; box.innerHTML = `<h2>${L('أسئلة على القصة', 'Questions about the story', 'গল্প নিয়ে প্রশ্ন', 'कहानी पर सवाल')}</h2>${R.qs.map((q, i) => `<div class="ph-q" data-q="${i}"><b lang="en">${esc(q.q)}</b>${q.o.map((o, k) => `<button type="button" class="o ${A[i] != null ? (k === q.c ? 'yes' : k === A[i] ? 'no' : '') : ''}" data-o="${k}" ${A[i] != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}<div data-w></div></div>`).join('')}`;
        box.querySelectorAll('.ph-q').forEach((d) => { const i = +d.dataset.q, q = R.qs[i], w = d.querySelector('[data-w]');
          const after = () => { if (A[i] === q.c) { w.innerHTML = q.proof ? `<p class="mut">${L('الدليل من النص:', 'The proof in the text:', 'লেখায় প্রমাণ:', 'पाठ में सबूत:')} <bdi class="en">“${esc(q.proof)}”</bdi></p>` : ''; return; }
            w.innerHTML = `<button type="button" class="ph-b">${ic('star')} ${L('ليه؟', 'Why?', 'কেন?', 'क्यों?')}</button>`; w.querySelector('button').onclick = async () => { wait(w); try { const j = await teacher('why', { q: q.q, right: q.o[q.c], his: q.o[A[i]] }, E); if (w.isConnected) w.innerHTML = `<div class="ph-note"><p class="ph-hand">${esc(j.why)}</p>${j.proof ? `<p class="en" dir="ltr" lang="en">“${esc(j.proof)}”</p>` : ''}</div>`; } catch (e) { if (w.isConnected) oops(w, e, after); } }; };
          if (A[i] != null) after(); d.querySelectorAll('.o').forEach((b2) => { b2.onclick = () => { A[i] = +b2.dataset.o; save(); d.querySelectorAll('.o').forEach((z) => { z.disabled = true; const k = +z.dataset.o; if (k === q.c) z.classList.add('yes'); else if (k === A[i]) z.classList.add('no'); }); after(); foot(NEXT(), next, { skip: R.qs.some((_, k) => A[k] == null) }); }; }); });
        foot(NEXT(), next, { skip: R.qs.some((_, k) => A[k] == null) });
      }
      // no AI today: the story's own recorded questions, answered aloud and checked by the learner
      function selfAsk() { const Q = []; for (let k = 0; k + 1 < E.qa.length; k += 2) Q.push([E.qa[k], E.qa[k + 1]]); const pickQ = Q.filter((_, k) => k % 2 === 0).slice(0, 3); box.insertAdjacentHTML('beforeend', `<h2>${L('أسئلة القصة بالصوت', 'The story’s own questions', 'গল্পের নিজের প্রশ্ন', 'कहानी के अपने सवाल')}</h2><p>${L('جاوب بصوت عالي، وبعدها اكشف الإجابة.', 'Answer aloud, then open the answer.', 'জোরে উত্তর দিন, তারপর উত্তর দেখুন।', 'ज़ोर से जवाब दीजिए, फिर उत्तर देखिए।')}</p>${pickQ.map(([q, a]) => `<div class="ph-q"><div class="ph-row"><b class="en" lang="en" style="flex:1">${esc(q.text)}</b>${hear2(q.text)}</div><details><summary>${L('الإجابة', 'Answer', 'উত্তর', 'उत्तर')}</summary><p class="en" dir="ltr" lang="en">${esc(a.text)}</p></details></div>`).join('')}`); }
    },

    /* 5. shadowing: the voice, then you, sentence by sentence */
    shadow(box, R, live) {
      if (!R.l) { R.l = lines({ 60: 6, 30: 4, 15: 3 }[M.run.min]); R.r = []; save(); } const i = R.i || 0; if (i >= R.l.length) return sum();
      const u = R.l[i], x = E.units[u];
      box.innerHTML = `<p class="mut"><bdi>${i + 1} / ${R.l.length}</bdi>${M.run.miss.includes(u) ? ' ' + L('دي من اللي فاتوك', 'You missed this one', 'এটি আপনি ধরতে পারেননি', 'यह आपसे छूटा था') : ''}</p><p class="ph-line1 c" id="ph-l" lang="en">${wordsHtml(E, u)}</p><div class="ph-mid"><button type="button" class="ph-b" data-sl>${L('ببطء', 'Slowly', 'ধীরে', 'धीरे')}</button>${micHtml('ph-m')}<button type="button" class="ph-b" data-p>${L('اسمع', 'Listen', 'শুনুন', 'सुनिए')}</button></div><p class="ph-st c" id="ph-s" role="status"></p><div id="ph-o"></div>`;
      const m = el('ph-m'), s = el('ph-s'), l = el('ph-l'), o = el('ph-o'); let busy = 0;
      const hearIt = async (slow) => { const t = ++busy; s.textContent = L('اسمع…', 'Listen…', 'শুনুন…', 'सुनिए…'); const ok = await play(E, u, u, { slow, onTime: (k, ms) => lightUp(l, E, k, ms) }); if (!live() || t !== busy) return false; l.querySelectorAll('.on').forEach((n) => n.classList.remove('on')); s.textContent = ''; return ok; };
      const rec = async () => { const t = ++busy; s.textContent = L('دورك: قولها دلوقتي', 'Your turn: say it now', 'আপনার পালা: এখন বলুন', 'आपकी बारी: अब बोलिए'); const r = await capture(m, { max: Math.min(24, 6 + x.n), silence: 1200, wait: 7000, status: s, onState: (z) => { if (z === 'busy') s.textContent = L('بسمعك…', 'Listening to you…', 'আপনাকে শোনা হচ্ছে…', 'आपको सुन रहे हैं…'); } }); if (!live() || !r) return; const url = r.wav ? URL.createObjectURL(r.wav) : '';
        if (r.err) return; const again = `<button type="button" class="ph-b" data-playme="${url}">▶ ${L('اسمع نفسك', 'Hear yourself', 'নিজেকে শুনুন', 'खुद को सुनिए')}</button>`; if (!r.text) { o.innerHTML = `<div class="ph-row" style="justify-content:center">${again}</div>`; return; }
        s.textContent = ''; const c = pronCompare(x.text, r.text), k = R.r[i] || (R.r[i] = { u, first: c.score, best: 0, heard: r.text }); if (c.score >= k.best) { k.best = c.score; k.heard = r.text; } save();
        l.innerHTML = E.rows[x.r].tk.slice(x.i0, x.i1).map((w, q) => `<span class="ph-t ${c.marked[q]?.ok === false ? 'no' : 'yes'}" data-r="${x.r}" data-k="${x.i0 + q}">${esc(w)}</span>`).join(' '); l.querySelectorAll('.no').forEach((n) => { n.onclick = () => playWord(E, x.r, +n.dataset.k); });
        o.innerHTML = `<p class="ph-num c">${c.score}<small>%</small></p><p class="c">${c.score >= 85 ? L('زي الصوت. كمّل.', 'Just like the voice. Go on.', 'ঠিক কণ্ঠের মতো। এগিয়ে যান।', 'बिल्कुल आवाज़ जैसा। आगे बढ़िए।') : L('دوس على الكلمة الحمرا تسمعها، وقول الجملة تاني.', 'Tap a red word to hear it, then say the sentence again.', 'লাল শব্দে চেপে শুনুন, তারপর বাক্যটি আবার বলুন।', 'लाल शब्द दबाकर सुनिए, फिर वाक्य दोबारा बोलिए।')}${k.first < k.best ? ' ' + L(`بدأتها بـ ${k.first}% ووصلت ${k.best}%.`, `You started at ${k.first}% and reached ${k.best}%.`, `${k.first}% দিয়ে শুরু, এখন ${k.best}%।`, `${k.first}% से शुरू, अब ${k.best}%।`) : ''}</p><div class="ph-row" style="justify-content:center">${again}</div>`; };
      m.onclick = () => { if (REC) return REC.stop('user'); rec(); }; box.querySelector('[data-p]').onclick = () => hearIt(false); box.querySelector('[data-sl]').onclick = () => hearIt(true);
      (async () => { if (await hearIt(false)) rec(); })();
      foot(i + 1 < R.l.length ? L('الجملة اللي بعدها', 'Next sentence', 'পরের বাক্য', 'अगला वाक्य') : L('النتيجة', 'Result', 'ফলাফল', 'नतीजा'), () => { halt(); R.i = i + 1; save(); draw(); });
      function sum() {
        const D = R.r.filter(Boolean), a = D.length ? Math.round(avg(D.map((z) => z.best))) : null; box.innerHTML = D.length ? `<h2>${L('قربت من الصوت', 'How close you came to the voice', 'কণ্ঠের কতটা কাছে গেলেন', 'आवाज़ के कितने पास पहुँचे')}</h2><p class="ph-num">${a}<small>%</small></p><ul class="ph-marks">${D.map((z) => `<li><span class="en">${esc(E.units[z.u].text)}</span><small>${z.first === z.best ? z.best + '%' : `<bdi>${z.first}% ← ${z.best}%</bdi>`.replace('←', LANG === 'ar' ? '←' : '→')}</small></li>`).join('')}</ul><button type="button" class="ph-b" id="ph-w">${ic('star')} ${L('نصيحة لنطقي', 'Advice for my pronunciation', 'উচ্চারণের পরামর্শ', 'मेरे उच्चारण के लिए सलाह')}</button><div id="ph-o"></div>` : `<p>${L('ما سجّلتش جمل المرة دي. ممكن ترجعلها أو تكمّل.', 'You did not record a sentence this time. Go back to it, or go on.', 'এবার কোনো বাক্য রেকর্ড করেননি। ফিরে যান, বা এগিয়ে যান।', 'इस बार कोई वाक्य रिकॉर्ड नहीं हुआ। लौटिए या आगे बढ़िए।')}</p><button type="button" class="ph-b" data-re>${L('ارجع للجمل', 'Back to the sentences', 'বাক্যে ফিরুন', 'वाक्यों पर लौटिए')}</button>`;
        const re = box.querySelector('[data-re]'); if (re) re.onclick = () => { R.i = 0; save(); draw(); }; const w = el('ph-w');
        const show = (j) => { el('ph-o').innerHTML = `<div class="ph-note"><p class="ph-hand">${esc(j.habit)}</p><p>${esc(j.how)}</p><div class="ph-row">${j.words.map((z) => `<button type="button" class="ph-tag en" data-say="${esc(z)}">${esc(z)}</button>`).join('')}</div><div class="ph-row"><p class="ph-line1" lang="en" style="flex:1">${esc(j.line)}</p>${hear2(j.line)}</div></div>`; };
        if (w) { w.onclick = async () => { w.disabled = true; wait(el('ph-o')); try { const j = await teacher('shadow', { items: D.slice().sort((p, q) => p.first - q.first).map((z) => ({ line: E.units[z.u].text, heard: z.heard })) }, E); if (!live()) return; R.tip = j; save(); show(j); w.hidden = true; } catch (e) { if (live()) { w.disabled = false; oops(el('ph-o'), e, () => w.click()); } } }; if (R.tip) { show(R.tip); w.hidden = true; } }
        foot(NEXT(), next, { skip: false });
      }
    },

    /* 6. a call with somebody from the story */
    async talk(box, R, live) {
      const N = { 60: 6, 30: 4, 15: 4 }[M.run.min]; R.m = R.m || []; const said = () => R.m.filter((x) => x.r === 'me'), own = OWN();
      if (R.done) return over();
      if (R.local) return local();
      if (!R.m.length) {
        box.innerHTML = `${pic(E, 'ph-art')}<h2>${L('مكالمة من بطل القصة', 'A call from the hero of the story', 'গল্পের চরিত্রের কল', 'कहानी के पात्र का कॉल')}</h2><p>${L('هيحكيلك ويسألك. رد بسرعة وبصوتك، ولو غلطت هتلاقي التصحيح بالقلم الأحمر.', 'They will talk to you and ask you things. Answer quickly, with your voice. If you slip, the red pen shows the right way.', 'সে আপনাকে বলবে ও প্রশ্ন করবে। নিজের কণ্ঠে তাড়াতাড়ি উত্তর দিন; ভুল হলে লাল কলম ঠিকটা দেখাবে।', 'वह आपसे बात करेगा और पूछेगा। अपनी आवाज़ में जल्दी जवाब दीजिए; ग़लती होने पर लाल कलम सही दिखाएगी।')}</p>${chips()}${!VC.nat && window.RBVoice ? `<button type="button" class="ph-link" id="ph-nat">${L('خلّي صوته طبيعي أكتر (تنزيل 70 ميجا مرة واحدة)', 'Make the voice more natural (one 70 MB download)', 'কণ্ঠ আরও স্বাভাবিক করুন (একবার ৭০ এমবি ডাউনলোড)', 'आवाज़ और स्वाभाविक बनाइए (एक बार 70 MB डाउनलोड)')}</button>` : ''}`;
        epHydrate(box); const nat = el('ph-nat'); if (nat) nat.onclick = () => { nat.disabled = true; RBVoice.load((p) => { nat.textContent = L('بينزّل الصوت…', 'Downloading the voice…', 'কণ্ঠ ডাউনলোড হচ্ছে…', 'आवाज़ डाउनलोड हो रही है…') + ' ' + p + '%'; }).then(() => { VC.nat = true; saveVC(); nat.textContent = L('الصوت الطبيعي شغّال.', 'The natural voice is on.', 'স্বাভাবিক কণ্ঠ চালু।', 'स्वाभाविक आवाज़ चालू है।'); }, () => { nat.textContent = L('الصوت ما نزلش. هنكمّل بصوت الجهاز.', 'The voice did not download. We go on with the device voice.', 'কণ্ঠ ডাউনলোড হয়নি। ডিভাইসের কণ্ঠেই চলবে।', 'आवाज़ डाउनलोड नहीं हुई। डिवाइस की आवाज़ से चलेंगे।'); }); };
        foot(L('ردّ على المكالمة', 'Answer the call', 'কল ধরুন', 'कॉल उठाइए'), () => { frame(); turn(); }); return;
      }
      frame(); R.m[R.m.length - 1].r === 'me' ? turn() : ready2();

      function chips() { const T = targets(); if (!T.length) return ''; const mine = ' ' + said().map((x) => plain(x.t)).join(' ') + ' '; return `<p class="mut" style="margin-bottom:0">${L('حاول تستخدم', 'Try to use', 'ব্যবহার করে দেখুন', 'इस्तेमाल करके देखिए')}</p><div class="ph-chips" id="ph-w">${T.slice(0, 6).map((w) => `<span class="${used(w, mine) ? 'ok' : ''}">${esc(w)}</span>`).join('')}</div>`; }
      function frame() {
        box.innerHTML = `${chips()}<div class="ph-chat" id="ph-log" role="log" aria-live="polite"></div><p class="ph-st c" id="ph-s" role="status"></p><div class="ph-mid">${micHtml('ph-m')}</div><div id="ph-h2"></div><div class="ph-row" style="justify-content:center"><button type="button" class="ph-b" id="ph-hp">${L('مش عارف أقول إيه', 'I do not know what to say', 'কী বলব বুঝছি না', 'क्या कहूँ, समझ नहीं आ रहा')}</button>${own ? `<button type="button" class="ph-b" id="ph-ow">${L('قولها بالعربي', 'Say it in my language', 'বাংলায় বলি', 'हिन्दी में बोलूँ')}</button>` : ''}</div><form class="ph-row" id="ph-f"><input class="ph-in" style="min-height:50px;flex:1;min-width:0" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="400" aria-label="${L('أو اكتب ردك', 'Or type your answer', 'অথবা উত্তর লিখুন', 'या जवाब लिखिए')}" placeholder="${L('أو اكتب ردك', 'Or type your answer', 'অথবা উত্তর লিখুন', 'या जवाब लिखिए')}"><button class="ph-b">${L('ابعت', 'Send', 'পাঠান', 'भेजिए')}</button></form>`;
        log(); foot(L('اقفل المكالمة', 'End the call', 'কল শেষ করুন', 'कॉल ख़त्म कीजिए'), () => { halt(); R.done = 1; save(); draw(); }, { skip: false });
        el('ph-m').onclick = () => { if (REC) return REC.stop('user'); listen1(); }; el('ph-f').onsubmit = (e) => { e.preventDefault(); const i = e.target.querySelector('input'), v = i.value.trim(); if (!v || R.wait) return; i.value = ''; halt(); push({ r: 'me', t: v }); };
        el('ph-hp').onclick = () => { const H = R.help || []; el('ph-h2').innerHTML = H.length ? `<div class="ph-note"><p>${L('ممكن تقول واحدة من دول، أو غيّر فيها:', 'You could say one of these, or change it:', 'এগুলোর একটি বলতে পারেন, বা বদলে নিন:', 'इनमें से एक कह सकते हैं, या बदल लीजिए:')}</p>${H.map((h) => `<div class="ph-row"><bdi class="en" lang="en" style="flex:1">${esc(h)}</bdi>${hear2(h)}</div>`).join('')}</div>` : ''; };
        const o = el('ph-ow'); if (o) o.onclick = () => { if (REC) return REC.stop('user'); listen1(own[0]); };
      }
      function log() {
        const g = el('ph-log'); if (!g) return; g.innerHTML = R.m.map((x) => x.r === 'ai' ? `<div class="m" lang="en">${R.who ? `<b>${esc(R.who)}</b><br>` : ''}${esc(x.t)}</div>` : `<div class="m me" dir="auto">${esc(x.t)}</div>${x.lat != null ? `<span class="t">${L(`رديت بعد ${(x.lat / 1000).toFixed(1)} ث`, `You answered after ${(x.lat / 1000).toFixed(1)} s`, `${(x.lat / 1000).toFixed(1)} সেকেন্ডে উত্তর দিলেন`, `${(x.lat / 1000).toFixed(1)} सेकंड में जवाब दिया`)}</span>` : ''}${x.fix ? `<div class="fx"><span class="en" lang="en">${x.fix.said ? `<del>${esc(x.fix.said)}</del>` : ''}${esc(x.fix.better)}</span><small>${esc(x.fix.why)}</small></div>` : ''}`).join('');
        const w = el('ph-w'); if (w) { const mine = ' ' + said().map((x) => plain(x.t)).join(' ') + ' '; [...w.children].forEach((n) => n.classList.toggle('ok', used(n.textContent, mine))); }
        const st = el('ph-s'); st?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      function status(t) { const s = el('ph-s'); if (s) s.textContent = t; }
      function push(x) { R.m.push(x); save(); if (el('ph-h2')) el('ph-h2').innerHTML = ''; log(); turn(); }
      async function turn() {
        if (R.wait && !R.err) return; R.wait = 1; R.err = 0; const n = said().length, end = n >= N; status(n ? L('بيفكّر…', 'Thinking…', 'ভাবছে…', 'सोच रहा है…') : L('بيتصل…', 'Calling…', 'কল হচ্ছে…', 'कॉल लग रही है…')); el('ph-m').disabled = true;
        try {
          const j = await teacher('talk', { msgs: R.m.map(({ r, t, own: o }) => ({ r, t, own: o })), words: targets().slice(0, 6), who: R.who, end }, E); R.wait = 0; if (!live()) return;
          const me = R.m[R.m.length - 1]; if (me?.r === 'me' && j.fix) { me.fix = j.fix; if (me.own) keep('say', me.t, j.fix.better, { why: j.fix.why }); else addFix({ ...j.fix, wr: around(me.t, j.fix.said) }); }
          R.who = R.who || j.name; R.help = j.help; R.m.push({ r: 'ai', t: j.reply }); save(); log(); el('ph-m').disabled = false;
          status(L('بيتكلم…', 'Speaking…', 'কথা বলছে…', 'बोल रहा है…')); const ok = await say(j.reply); if (!live() || (ok === false && REC)) return;
          if (end) { R.done = 1; save(); foot(L('نتيجة المكالمة', 'How the call went', 'কল কেমন হলো', 'कॉल कैसी रही'), () => draw(), { skip: false }); status(''); el('ph-m').disabled = true; return; }
          if (ok === false) return ready2(); listen1();
        } catch (e) {
          R.wait = 0; if (!live()) return; el('ph-m').disabled = false; const h = el('ph-h2'); status('');
          oops(h, e, () => { R.err = 1; turn(); }); h.insertAdjacentHTML('beforeend', `<button type="button" class="ph-b" data-loc>${L('كمّل بحوار القصة من غير المدرّس', 'Go on with the story’s own dialogue', 'গল্পের নিজের সংলাপ দিয়ে চালিয়ে যান', 'कहानी के अपने संवाद से आगे बढ़िए')}</button>`); h.querySelector('[data-loc]').onclick = () => { R.local = 1; save(); draw(); };
        }
      }
      function ready2() { status(L('دورك. دوس على المايك ورد.', 'Your turn. Tap the microphone and answer.', 'আপনার পালা। মাইকে চেপে উত্তর দিন।', 'आपकी बारी। माइक दबाकर जवाब दीजिए।')); }
      async function listen1(lang) {
        if (R.wait) return; const m = el('ph-m'), since = Date.now(); status(lang ? L('قولها بالعربي، وهديك الإنجليزي.', 'Say it in your language; you will get the English.', 'বাংলায় বলুন, ইংরেজিটা পেয়ে যাবেন।', 'हिन्दी में बोलिए, अंग्रेज़ी मिल जाएगी।') : L('دورك، رد عليه…', 'Your turn, answer…', 'আপনার পালা, উত্তর দিন…', 'आपकी बारी, जवाब दीजिए…'));
        const r = await capture(m, { max: 45, silence: 2000, wait: 12000, lang: lang || 'en', since: lang ? 0 : since, status: el('ph-s'), onState: (s) => { if (s === 'busy') status(L('بسمعك…', 'Listening to you…', 'আপনাকে শোনা হচ্ছে…', 'आपको सुन रहे हैं…')); } });
        if (!live() || !r) return; if (r.err === 'silent') { status(L('خد وقتك. دوس على المايك لما تجهز، أو شوف اقتراح.', 'Take your time. Tap the microphone when you are ready, or see a suggestion.', 'সময় নিন। তৈরি হলে মাইকে চাপুন, বা পরামর্শ দেখুন।', 'समय लीजिए। तैयार हों तो माइक दबाइए, या सुझाव देखिए।')); return; } if (r.err || !r.text) return;
        push({ r: 'me', t: r.text, own: lang ? 1 : undefined, lat: lang ? null : r.lat, talk: r.talk });
      }
      function over() {
        const me = said(), fx = me.filter((x) => x.fix && !x.own), l = avg(me.map((x) => x.lat)), T = targets(), mine = ' ' + me.map((x) => plain(x.t)).join(' ') + ' ', u = T.filter((w) => used(w, mine));
        box.innerHTML = me.length ? `<h2>${L('نتيجة المكالمة', 'How the call went', 'কল কেমন হলো', 'कॉल कैसी रही')}</h2><div class="ph-stats"><div><b>${me.length}</b><span>${L('مرات رديت فيها', 'times you answered', 'বার উত্তর দিয়েছেন', 'बार जवाब दिया')}</span></div>${l != null ? `<div><b>${(l / 1000).toFixed(1)}</b><span>${L('ثانية في المتوسط قبل ما ترد', 'seconds on average before you answer', 'সেকেন্ড গড়ে উত্তর দিতে', 'सेकंड औसतन जवाब से पहले')}</span></div>` : ''}<div><b><bdi>${u.length} / ${T.length}</bdi></b><span>${L('من كلمات النهارده استخدمتها', 'of today’s words used', 'আজকের শব্দ ব্যবহার করেছেন', 'आज के शब्द इस्तेमाल किए')}</span></div><div><b>${fx.length}</b><span>${L('تصحيحات بالقلم الأحمر', 'corrections in red', 'লাল কলমের সংশোধন', 'लाल कलम के सुधार')}</span></div></div>${fx.length ? `<ul class="ph-marks">${fx.map((x) => `<li>${fixHtml(x.fix)}</li>`).join('')}</ul>` : `<p>${L('ولا تصحيح المرة دي.', 'No corrections this time.', 'এবার কোনো সংশোধন নেই।', 'इस बार कोई सुधार नहीं।')}</p>`}` : `<p>${L('المكالمة اتقفلت قبل ما ترد.', 'The call ended before you answered.', 'উত্তর দেওয়ার আগেই কল শেষ হয়েছে।', 'जवाब देने से पहले कॉल ख़त्म हो गई।')}</p>`;
        box.insertAdjacentHTML('beforeend', `<button type="button" class="ph-link" data-re>${L('كلّمه تاني', 'Call again', 'আবার কল করুন', 'फिर कॉल कीजिए')}</button>`); box.querySelector('[data-re]').onclick = () => { M.run.s.talk = {}; save(); draw(); }; foot(NEXT(), next, { skip: false });
      }
      /* without the AI: the recorded story plays one side, the learner says the other */
      function local() {
        if (!R.lq) { const Q = []; if (E.talk) { for (let i = 0; i + 1 < E.rows.length && Q.length < 5; i += 2) Q.push({ r: i, a: E.rows[i + 1].text, show: 1 }); } else if (E.qa.length) for (let i = 0; i + 1 < E.qa.length && Q.length < 5; i += 2) Q.push({ t: E.qa[i].text, a: E.qa[i + 1].text }); else for (const q of E.quiz.slice(0, 4)) Q.push({ t: q.q, a: q.o[q.c] }); if (!Q.length) for (const t of ['Who is in the story?', 'What was the problem?', 'How did it end?', 'What would you do?']) Q.push({ t, a: '' }); R.lq = Q; R.li = 0; save(); }
        const q = R.lq[R.li]; if (!q) { R.done = 1; save(); return over(); } const ask1 = () => (q.r != null ? play(E, E.units.findIndex((u) => u.r === q.r), E.units.length - 1 - [...E.units].reverse().findIndex((u) => u.r === q.r)) : say(q.t));
        box.innerHTML = `<p class="mut"><bdi>${R.li + 1} / ${R.lq.length}</bdi></p><p class="ph-line1" lang="en">${esc(q.r != null ? E.rows[q.r].text : q.t)}</p>${q.show ? `<p class="mut">${L('ردك:', 'You say:', 'আপনি বলবেন:', 'आप कहेंगे:')}</p><p class="ph-line1" lang="en" id="ph-l">${esc(q.a)}</p>` : ''}<div class="ph-mid"><button type="button" class="ph-b" data-p>${L('اسمع', 'Listen', 'শুনুন', 'सुनिए')}</button>${micHtml('ph-m')}</div><p class="ph-st c" id="ph-s" role="status"></p><div id="ph-o"></div>`;
        const m = el('ph-m'), s = el('ph-s'); box.querySelector('[data-p]').onclick = ask1; m.onclick = async () => { if (REC) return REC.stop('user'); const since = Date.now(), r = await capture(m, { max: 25, silence: 1600, status: s, since }); if (!live() || !r?.text) return; s.textContent = ''; R.m.push({ r: 'me', t: r.text, lat: r.lat, talk: r.talk }); save(); if (q.show) el('ph-l').innerHTML = marked(pronCompare(q.a, r.text).marked); else el('ph-o').innerHTML = `<p class="en" dir="ltr">${esc(r.text)}</p>${q.a ? `<p><b>${L('إجابة القصة:', 'The story’s answer:', 'গল্পের উত্তর:', 'कहानी का उत्तर:')}</b> <bdi class="en">${esc(q.a)}</bdi></p>` : ''}`; };
        foot(L('اللي بعدها', 'Next', 'পরেরটি', 'अगला'), () => { halt(); R.li++; save(); draw(); }); ask1();
      }
    },

    /* 7. the same story twice against the clock */
    retell(box, R, live) {
      const T = M.run.min === 60 ? [60, 40] : [45, 30]; R.r = R.r || []; const i = R.r.length;
      if (R.view != null) return after(R.view);
      if (i >= 2 && !R.more) return after(1);
      const sec = i < 2 ? T[i] : 30, keys = i === 0 ? clues() : [], C = 2 * Math.PI * 68;
      box.innerHTML = `<h2>${i === 0 ? L(`احكي القصة في ${sec} ثانية`, `Tell the story in ${sec} seconds`, `${sec} সেকেন্ডে গল্পটি বলুন`, `${sec} सेकंड में कहानी सुनाइए`) : L(`نفس القصة، بس ${sec} ثانية`, `The same story, now in ${sec} seconds`, `একই গল্প, এবার ${sec} সেকেন্ডে`, `वही कहानी, अब ${sec} सेकंड में`)}</h2><p>${i === 0 ? L('بكلامك إنت، مش حفظ. الكلمات دي بترتيب القصة لو نسيت.', 'In your own words, not by heart. These words follow the order of the story if you forget.', 'মুখস্থ নয়, নিজের কথায়। ভুলে গেলে এই শব্দগুলো গল্পের ক্রমে সাজানো আছে।', 'रटकर नहीं, अपने शब्दों में। भूल जाएँ तो ये शब्द कहानी के क्रम में हैं।') : L('قول نفس الأحداث بوقفات أقل. ما تجريش، بس ما تقفش.', 'Say the same events with fewer stops. Do not rush; just do not stop.', 'একই ঘটনা কম থেমে বলুন। তাড়াহুড়ো নয়, শুধু থামবেন না।', 'वही घटनाएँ कम रुककर सुनाइए। जल्दी नहीं, बस रुकिए मत।')}</p>${keys.length ? `<div class="ph-chips">${keys.map((w) => `<span>${esc(w)}</span>`).join('')}</div>` : pic(E, 'ph-art')}
<div class="ph-mid"><div class="ph-ring"><svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="68" fill="none" stroke="var(--track)" stroke-width="9"/><circle id="ph-c" cx="75" cy="75" r="68" fill="none" stroke="var(--f)" stroke-width="9" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg>${micHtml('ph-m')}</div></div><p class="ph-st c" id="ph-s" role="status">${L('دوس وابدأ على طول', 'Tap and start right away', 'চেপেই শুরু করুন', 'दबाते ही शुरू कीजिए')}</p>`;
      epHydrate(box); const m = el('ph-m'), s = el('ph-s'), c = el('ph-c'); foot(L('كمّل', 'Continue', 'এগিয়ে যান', 'आगे बढ़िए'), () => {}, { off: true });
      m.onclick = async () => {
        if (REC) return REC.stop('user'); const r = await capture(m, { auto: false, silence: 0, max: sec, status: s, onTick: (t) => { s.textContent = String(Math.max(0, Math.ceil(sec - t / 1000))); c.style.strokeDashoffset = C * Math.min(1, t / 1000 / sec); }, onState: (x) => { if (x === 'busy') s.textContent = L('بكتب حكايتك…', 'Writing down your story…', 'আপনার গল্প লেখা হচ্ছে…', 'आपकी कहानी लिखी जा रही है…'); } });
        if (!live() || !r) return; if (r.err) { c.style.strokeDashoffset = 0; return; }
        const w = r.text ? r.text.split(/\s+/).length : null; R.r.push({ t: r.text, w, wpm: w && r.span > 3000 ? Math.round(w / (r.span / 60000)) : null, p: r.pauses, s: Math.round(r.span / 1000), sec }); R.view = R.r.length - 1; R.more = 0; save(); if (R.view > 0) await voices.add('d-' + day(), r.wav, { wpm: R.r[R.view].wpm, text: r.text }); R.url = URL.createObjectURL(r.wav); if (live()) draw();
      };
      // a thread through the story: its key words in order, then names, then the longest words
      function clues() {
        const n = E.units.length, all = E.words.map((x) => x[0]), out = [], no = /^(that|this|with|have|from|they|them|were|when|then|what|your|will|would|could|there|their|about|very|said|says|does|just|because|which|been|into|than|some|only|never|always|after|before|where|every|really|other|another|again)$/i;
        const has = (x) => out.some((y) => plain(y).includes(plain(x)) || plain(x).includes(plain(y)));
        for (let k = 0; k < 6; k++) {
          const part = E.units.slice(Math.floor(k * n / 6), Math.max(Math.floor(k * n / 6) + 1, Math.floor((k + 1) * n / 6))), text = part.map((u) => u.text).join(' '), hay = ' ' + plain(text) + ' ';
          const w = all.find((x) => hay.includes(' ' + plain(x) + ' ') && !has(x)) || part.flatMap((u) => u.text.split(/\s+/).slice(1)).map((x) => x.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '').replace(/[’']s$/, '')).filter((x) => x.length > 3 && !no.test(x) && !has(x)).sort((p, q) => (/^[A-Z]/.test(q) - /^[A-Z]/.test(p)) || q.length - p.length)[0];
          if (w) out.push(w);
        }
        return out;
      }
      function after(v) {
        const a = R.r[v], b = R.r[0], url = R.url; const num = (x) => (x == null ? '–' : x);
        const cmp = v > 0 ? `<div class="ph-stats"><div><b><bdi>${num(b.wpm)} → ${num(a.wpm)}</bdi></b><span>${L('كلمة في الدقيقة', 'words a minute', 'মিনিটে শব্দ', 'शब्द प्रति मिनट')}</span></div><div><b><bdi>${b.p} → ${a.p}</bdi></b><span>${L('وقفات طويلة', 'long pauses', 'লম্বা বিরতি', 'लंबे ठहराव')}</span></div></div><p>${verdict(b, a)}</p>` : '';
        box.innerHTML = `<h2>${v > 0 ? L('الأولى قصاد التانية', 'The first time against the second', 'প্রথমবার বনাম দ্বিতীয়বার', 'पहली बार बनाम दूसरी बार') : L('حكايتك', 'Your story', 'আপনার গল্প', 'आपकी कहानी')}</h2>${cmp}<div class="ph-row">${url ? `<button type="button" class="ph-b" data-playme="${url}">▶ ${L('اسمع نفسك', 'Hear yourself', 'নিজেকে শুনুন', 'खुद को सुनिए')}</button>` : ''}</div>${a.t ? `<p class="en" dir="ltr" lang="en">${esc(a.t)}</p>` : `<p class="mut">${micSay.text()}</p>`}<div id="ph-o"></div>${v > 0 ? `<button type="button" class="ph-link" data-more>${L('مرة كمان في 30 ثانية', 'Once more in 30 seconds', 'আরেকবার, ৩০ সেকেন্ডে', 'एक बार और, 30 सेकंड में')}</button>` : ''}`;
        const o = el('ph-o'), mo = box.querySelector('[data-more]'); if (mo) mo.onclick = () => { R.view = null; R.more = 1; save(); draw(); };
        if (v === 0 && a.t) { const show = (j) => { o.innerHTML = `<div class="ph-note"><p class="ph-hand">${esc(j.good)}</p>${j.fixes.map(fixHtml).join('')}</div><p><b>${L('حكايتك بعد التصحيح', 'Your story, corrected', 'সংশোধনের পর আপনার গল্প', 'सुधार के बाद आपकी कहानी')}</b></p><div class="ph-row"><p class="en" dir="ltr" lang="en" style="flex:1">${esc(j.better)}</p>${hear2(j.better)}</div>`; };
          const ask1 = async () => { wait(o); try { const j = await teacher('retell', { said: a.t }, E); if (!live()) return; R.j = j; j.fixes.forEach((f) => addFix({ ...f, w: 1, cx: sentenceOf(j.better, f.better), wr: around(a.t, f.said) })); save(); show(j); } catch (e) { if (live()) oops(o, e, ask1); } }; if (R.j) show(R.j); else ask1(); }
        if (v === 0) foot(L(`المرة التانية: ${T[1]} ثانية`, `Second time: ${T[1]} seconds`, `দ্বিতীয়বার: ${T[1]} সেকেন্ড`, `दूसरी बार: ${T[1]} सेकंड`), () => { R.view = null; save(); draw(); }); else foot(NEXT(), next, { skip: false });
      }
      function verdict(b, a) { if (b.wpm == null || a.wpm == null) return ''; const up = Math.round((a.wpm / b.wpm - 1) * 100); return up >= 5 ? L(`اتكلمت أسرع بـ ${up}%.`, `You spoke ${up}% faster.`, `${up}% দ্রুত বলেছেন।`, `आप ${up}% तेज़ बोले।`) + (a.p < b.p ? ' ' + L('ووقفاتك قلّت.', 'And you stopped less.', 'থেমেছেনও কম।', 'और कम रुके।') : '') : up <= -5 ? L('المرة التانية كانت أهدى. عادي: بكرة قصة جديدة وفرصة جديدة.', 'The second time was slower. That is fine: tomorrow brings a new story.', 'দ্বিতীয়বার একটু ধীর ছিল। সমস্যা নেই: কাল নতুন গল্প।', 'दूसरी बार थोड़ी धीमी रही। कोई बात नहीं: कल नई कहानी है।') : L('السرعة قريبة من بعض. ركّز على إنك ما تقفش.', 'About the same speed. Work on not stopping.', 'গতি প্রায় একই। না থামার দিকে মন দিন।', 'गति लगभग वही रही। न रुकने पर ध्यान दीजिए।'); }
    },

    /* 8. writing: here, or on paper with a photo; then the red pen */
    write(box, R, live) {
      const kind = E.type === 'podcast' ? 'p' : E.talk ? 'd' : 's', lv = LEVELS.indexOf(M.cfg.lv), n = [3, 4, 5, 6, 7, 8][Math.max(0, lv)] || 5; if (R.k == null) R.k = strH(E.id + M.run.d) % 2;
      const TASK = { s: [[`Write a message to a friend from someone in the story. Say what happened and how you feel.`, L('اكتب رسالة لصاحبك كأنك شخص من القصة: إيه اللي حصل، وحاسس بإيه؟', 'Write a message to a friend from someone in the story. Say what happened and how you feel.', 'গল্পের একজন হয়ে বন্ধুকে বার্তা লিখুন: কী ঘটল, আর কেমন লাগছে?', 'कहानी के किसी पात्र की ओर से दोस्त को संदेश लिखिए: क्या हुआ और कैसा लग रहा है?')], [`Change the ending of the story. What happens instead?`, L('غيّر نهاية القصة. إيه اللي هيحصل بدالها؟', 'Change the ending of the story. What happens instead?', 'গল্পের শেষটা বদলে দিন। তার বদলে কী ঘটে?', 'कहानी का अंत बदल दीजिए। उसकी जगह क्या होता है?')]],
        d: [[`Write a short message to the other person after this conversation.`, L('اكتب رسالة قصيرة للطرف التاني بعد المحادثة دي.', 'Write a short message to the other person after this conversation.', 'এই কথোপকথনের পর অন্যজনকে একটি ছোট বার্তা লিখুন।', 'इस बातचीत के बाद दूसरे व्यक्ति को एक छोटा संदेश लिखिए।')], [`Something similar happened to you at work or on a trip. Tell the story.`, L('حصلك موقف شبه ده في الشغل أو السفر. احكيه.', 'Something similar happened to you at work or on a trip. Tell the story.', 'কাজে বা ভ্রমণে আপনার সঙ্গে এমন কিছু ঘটেছে। গল্পটি লিখুন।', 'काम पर या यात्रा में आपके साथ ऐसा कुछ हुआ। वह लिखिए।')]],
        p: [[`Do you agree with the speakers? Write your opinion and one reason.`, L('موافق على كلامهم؟ اكتب رأيك وسبب واحد.', 'Do you agree with the speakers? Write your opinion and one reason.', 'বক্তাদের সঙ্গে একমত? আপনার মত ও একটি কারণ লিখুন।', 'क्या आप उनसे सहमत हैं? अपनी राय और एक कारण लिखिए।')], [`Write a comment to the show about your own experience with this topic.`, L('اكتب تعليق للبرنامج عن تجربتك إنت مع الموضوع ده.', 'Write a comment to the show about your own experience with this topic.', 'এই বিষয়ে নিজের অভিজ্ঞতা নিয়ে অনুষ্ঠানকে একটি মন্তব্য লিখুন।', 'इस विषय पर अपने अनुभव के बारे में कार्यक्रम को टिप्पणी लिखिए।')]] }[kind][R.k];
      if (R.res) return result();
      const T = targets().slice(0, 4), paper = R.mode === 'paper';
      box.innerHTML = `<p class="ph-line1" lang="en">${esc(TASK[0])}</p>${LANG === 'en' ? '' : `<p>${esc(TASK[1])}</p>`}<p class="mut">${L(`حوالي ${sents(n)}`, `About ${n} sentences`, `প্রায় ${n}টি বাক্য`, `लगभग ${n} वाक्य`)}${T.length ? L('، واستخدم:', ', and use:', ', আর ব্যবহার করুন:', ', और इस्तेमाल कीजिए:') : ''}</p>${T.length ? `<div class="ph-chips" id="ph-w">${T.map((w) => `<span>${esc(w)}</span>`).join('')}</div>` : ''}
<div class="ph-pick" role="group" aria-label="${L('طريقة الكتابة', 'How to write', 'লেখার উপায়', 'लिखने का तरीका')}"><button type="button" data-md="type" aria-pressed="${!paper}">${L('هكتب هنا', 'Type here', 'এখানে লিখব', 'यहाँ लिखूँगा')}</button><button type="button" data-md="paper" aria-pressed="${paper}">${ic('camera')} ${L('على ورقة وأصوّرها', 'On paper, with a photo', 'কাগজে লিখে ছবি তুলব', 'काग़ज़ पर लिखकर फ़ोटो')}</button></div>
${paper ? `<div id="ph-pp">${R.txt == null ? `<p>${L('اكتب بخط واضح، سطر وسيب سطر، وصوّر الورقة من فوق في نور كويس.', 'Write clearly on every other line, then take the photo from above in good light.', 'স্পষ্ট করে এক লাইন বাদ দিয়ে লিখুন, তারপর ভালো আলোয় ওপর থেকে ছবি তুলুন।', 'साफ़ लिखिए, एक लाइन छोड़कर, फिर अच्छी रोशनी में ऊपर से फ़ोटो लीजिए।')}</p>` : ''}</div><div class="ph-row"><label class="ph-b pri" style="position:relative;overflow:hidden">${ic('camera')} ${R.txt == null ? L('صوّر الورقة أو اختار صورة', 'Take or choose a photo', 'ছবি তুলুন বা বেছে নিন', 'फ़ोटो लीजिए या चुनिए') : L('صورة تانية', 'Another photo', 'অন্য ছবি', 'दूसरी फ़ोटो')}<input type="file" accept="image/*" id="ph-file" style="position:absolute;inset:0;opacity:0;font-size:60px;cursor:pointer" aria-label="${L('صورة الورقة', 'Photo of the page', 'পাতার ছবি', 'पन्ने की फ़ोटो')}"></label></div><p class="ph-st" id="ph-s" role="status"></p><div id="ph-o"></div>` : ''}
<div id="ph-ed"${paper && R.txt == null ? ' hidden' : ''}>${paper ? `<p><b>${L('ده اللي قريته من ورقتك. صلّح أي كلمة أنا قريتها غلط، وسيب غلطاتك إنت زي ما هي.', 'This is what I read on your page. Fix any word I misread, and leave your own mistakes as they are.', 'আপনার পাতায় আমি এটাই পড়েছি। আমি কোনো শব্দ ভুল পড়লে ঠিক করুন, নিজের ভুলগুলো যেমন আছে রাখুন।', 'आपके पन्ने पर मैंने यह पढ़ा। जो शब्द मैंने ग़लत पढ़ा उसे ठीक कीजिए, अपनी ग़लतियाँ वैसी ही रहने दीजिए।')}</b></p>${(R.dbt || []).length ? `<p>${L('كتبتها إزاي بالظبط؟ دوس على اللي في ورقتك:', 'How did you spell it? Tap what is on your page:', 'ঠিক কীভাবে লিখেছেন? পাতায় যা আছে তাতে চাপুন:', 'आपने ठीक कैसे लिखा? पन्ने पर जो है उसे दबाइए:')}</p>${R.dbt.map((x, i) => `<div class="ph-row" style="direction:ltr;margin:6px 0">${['a', 'b'].map((k) => `<button type="button" class="ph-tag en" lang="en" data-db="${i}" data-k="${k}" aria-pressed="${x.on === k}">${esc(x[k])}</button>`).join('')}</div>`).join('')}` : ''}` : ''}<textarea class="ph-in en" id="ph-t" rows="7" dir="ltr" lang="en" maxlength="2800" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" aria-label="${L('اكتب هنا', 'Write here', 'এখানে লিখুন', 'यहाँ लिखिए')}" placeholder="${paper ? '' : 'Dear …'}">${esc((paper ? R.txt : R.typed) || '')}</textarea><p class="mut" id="ph-n"></p></div><div id="ph-r"></div>`;
      const t = el('ph-t'), cnt = () => { const v = t.value.trim(), k = (v.replace(/([^.!?])\s*\n\s*/g, '$1 ').match(/[^.!?\n]+[.!?]*/g) || []).filter((x) => /[a-z]/i.test(x)).length, w = v ? v.split(/\s+/).length : 0; el('ph-n').textContent = v ? L(`${sents(k)}، ${w} كلمة`, `${sents(k)}, ${w} words`, `${k}টি বাক্য, ${w}টি শব্দ`, `${k} वाक्य, ${w} शब्द`) : ''; const mine = ' ' + plain(v) + ' ', W = el('ph-w'); if (W) [...W.children].forEach((x) => x.classList.toggle('ok', used(x.textContent, mine))); el('ph-next') && (el('ph-next').disabled = w < 5); };
      t.oninput = () => { if (paper) R.txt = t.value; else R.typed = t.value; cnt(); clearTimeout(t._s); t._s = setTimeout(save, 400); };
      box.querySelectorAll('[data-md]').forEach((b) => { b.onclick = () => { if ((R.mode || 'type') !== b.dataset.md) { R.mode = b.dataset.md; save(); draw(); } }; });
      foot(L('صلّح بالقلم الأحمر', 'Correct with the red pen', 'লাল কলমে ঠিক করুন', 'लाल कलम से सुधारिए'), fix, { off: true }); cnt();
      box.querySelectorAll('[data-db]').forEach((b) => { b.onclick = () => { const x = R.dbt[+b.dataset.db], k = b.dataset.k; if (x.on === k) return; const old = x[x.on], re = new RegExp('(^|[^A-Za-z])' + old.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z])'); t.value = R.txt = t.value.replace(re, (_, p) => p + x[k]); x.on = k; save(); box.querySelectorAll(`[data-db="${b.dataset.db}"]`).forEach((z) => z.setAttribute('aria-pressed', String(z.dataset.k === k))); cnt(); }; });
      const f = el('ph-file'); if (f) f.onchange = async () => { const file = f.files?.[0]; f.value = ''; if (file) read1(file); };
      async function read1(file) {
        const s = el('ph-s'), o = el('ph-o'); o.innerHTML = ''; s.textContent = L('بجهّز الصورة…', 'Preparing the photo…', 'ছবি তৈরি হচ্ছে…', 'फ़ोटो तैयार हो रही है…'); let img; try { img = await shrink(file); } catch { s.textContent = L('الصورة دي مش بتتفتح. جرّب صورة JPG أو صوّر تاني.', 'This photo does not open. Try a JPG or take it again.', 'ছবিটি খুলছে না। JPG দিন বা আবার তুলুন।', 'यह फ़ोटो नहीं खुल रही। JPG दीजिए या फिर से लीजिए।'); return; }
        if (!live()) return; o.innerHTML = `<img class="ph-photo" src="${img}" alt="${L('ورقتك', 'Your page', 'আপনার পাতা', 'आपका पन्ना')}">`; s.textContent = L('بقرا خطك…', 'Reading your handwriting…', 'আপনার হাতের লেখা পড়া হচ্ছে…', 'आपकी लिखावट पढ़ी जा रही है…');
        try { const j = await teacher('paper', {}, null, { image: img }); if (!live()) return; if (!j.lines.length) { s.textContent = L('ما لقيتش كتابة في الصورة. قرّب أكتر ونوّر الورقة.', 'I found no handwriting in the photo. Move closer and use more light.', 'ছবিতে হাতের লেখা পাওয়া যায়নি। আরও কাছে গিয়ে আলোতে তুলুন।', 'फ़ोटो में लिखावट नहीं मिली। पास जाकर ज़्यादा रोशनी में लीजिए।'); return; }
          R.txt = j.lines.join('\n'); R.read = R.txt; R.photo = 1; R.dbt = (j.doubt || []).map((x) => ({ a: x.read, b: x.or, on: 'a' })); R.uns = j.unsure.filter((w) => !R.dbt.some((x) => plain(x.a) === plain(w) || plain(x.b) === plain(w))); save(); draw(); const o2 = el('ph-o'); if (o2) o2.innerHTML = `<img class="ph-photo" src="${img}" alt="${L('ورقتك', 'Your page', 'আপনার পাতা', 'आपका पन्ना')}">${R.uns.length ? `<p>${L('مش متأكد من:', 'I am not sure about:', 'নিশ্চিত নই:', 'पक्का नहीं:')} <bdi class="en">${esc(R.uns.join(', '))}</bdi></p>` : ''}`; }
        catch (e) { if (live()) { s.textContent = ''; el('ph-o').insertAdjacentHTML('beforeend', '<div data-e></div>'); oops(el('ph-o').querySelector('[data-e]'), e, () => read1(file)); el('ph-ed').hidden = false; } }
      }
      async function fix() {
        const text = t.value.trim().replace(/([^.!?,:;])[ \t]*\n\s*/g, '$1 ').replace(/\s*\n\s*/g, ' '); if (text.split(/\s+/).length < 5) return; const r = el('ph-r'), b = el('ph-next'); b.disabled = true; t.disabled = true; wait(r, L('القلم الأحمر شغّال…', 'The red pen is working…', 'লাল কলম কাজ করছে…', 'लाल कलम चल रही है…')); r.scrollIntoView({ block: 'center', behavior: 'smooth' });
        try { const j = await teacher('write', { task: TASK[0], text }, E); if (!live()) return; R.text = text; R.res = { score: j.score, good: j.good, marks: j.marks, clean: j.clean, next: j.next }; j.marks.slice(0, 3).forEach((m) => addFix({ said: m.said, better: m.better, why: m.why, w: 1, cx: sentenceOf(j.clean, m.better), wr: around(text, m.said) })); save(); draw(); }
        catch (e) { if (!live()) return; t.disabled = false; b.disabled = false; oops(r, e, fix); foot(NEXT(), next, { skip: false }); }
      }
      function result() {
        const j = R.res; box.innerHTML = `<h2>${L('ورقتك بعد القلم الأحمر', 'Your page after the red pen', 'লাল কলমের পর আপনার পাতা', 'लाल कलम के बाद आपका पन्ना')}</h2><div class="ph-paper" lang="en">${redPen(R.text, j.clean)}</div><p class="ph-num">${j.score}<small>%</small></p><div class="ph-note"><p class="ph-hand">${esc(j.good)}</p><p class="ph-hand">${esc(j.next)}</p></div>${j.marks.length ? `<ul class="ph-marks">${j.marks.map((m) => `<li>${fixHtml(m)}</li>`).join('')}</ul>` : ''}<h2>${L('اقراها بصوتك', 'Read it aloud', 'জোরে পড়ুন', 'ज़ोर से पढ़िए')}</h2><p>${L('النسخة الصح، بصوت عالي. كده الكتابة بتساعد الكلام.', 'The corrected version, aloud. This is how writing helps your speaking.', 'সংশোধিত লেখাটি জোরে পড়ুন। এভাবেই লেখা বলাকে সাহায্য করে।', 'सुधरा हुआ लेख ज़ोर से पढ़िए। ऐसे ही लिखना बोलने में मदद करता है।')}</p><p class="en" id="ph-cl" dir="ltr" lang="en" style="font-size:18px;line-height:1.8">${esc(j.clean)}</p><div class="ph-row">${hear2(j.clean)}${micHtml('ph-m', 'sm')}<span class="ph-st" id="ph-s" role="status"></span></div><button type="button" class="ph-link" data-re>${L('عدّل وابعت تاني', 'Edit and send again', 'বদলে আবার পাঠান', 'बदलकर फिर भेजिए')}</button>`;
        const m = el('ph-m'), s = el('ph-s'); m.onclick = async () => { if (REC) return REC.stop('user'); const r = await capture(m, { max: 60, silence: 3000, status: s }); if (!live() || !r?.text) return; const c = pronCompare(j.clean, r.text); R.aloud = c.score; save(); el('ph-cl').innerHTML = c.marked.map((x) => (x.ok ? esc(x.w) : `<span style="color:var(--w)">${esc(x.w)}</span>`)).join(' '); s.textContent = c.score + '%'; };
        box.querySelector('[data-re]').onclick = () => { R.res = null; if (R.mode === 'paper') R.txt = R.text; else R.typed = R.text; save(); draw(); }; foot(NEXT(), next, { skip: false });
      }
    },

    /* 9. the teacher's note, honest numbers, and what comes back tomorrow */
    report(box, R, live) {
      const s = stats(); commit(s); const f = (v, t) => (v == null || v === '' ? '' : `<div><b>${v}</b><span>${t}</span></div>`), goal = TALK_GOAL[M.run.min], back = M.deck.filter((c) => c.due === day(1) && c.n < GAPS.length).length;
      box.innerHTML = `<div id="ph-o"></div><h2>${L('أرقام النهارده', 'Today in numbers', 'আজকের হিসাব', 'आज के आँकड़े')}</h2><p>${L(`اتكلمت بصوتك ${mmss(s.speech / 1000)}، وهدف النهارده ${mmss(goal)}.`, `You spoke for ${mmss(s.speech / 1000)}; today’s goal is ${mmss(goal)}.`, `নিজের কণ্ঠে বলেছেন ${mmss(s.speech / 1000)}; আজকের লক্ষ্য ${mmss(goal)}।`, `आपने ${mmss(s.speech / 1000)} बोला; आज का लक्ष्य ${mmss(goal)} है।`)}</p><div class="ph-goal" style="--p:${Math.min(100, s.speech / 10 / goal)}%"><i></i></div>
<div class="ph-stats">${f(mmss(s.sec), L('وقت المذاكرة الفعلي', 'real study time', 'আসল পড়ার সময়', 'असल पढ़ाई का समय'))}${f(s.lat != null ? (s.lat / 1000).toFixed(1) : null, L('ثانية قبل ما ترد', 'seconds before you answer', 'সেকেন্ডে উত্তর দেন', 'सेकंड में जवाब देते हैं'))}${f(s.wpm, L('كلمة في الدقيقة', 'words a minute', 'মিনিটে শব্দ', 'शब्द प्रति मिनट'))}${f(s.sc.listen != null ? Math.round(s.sc.listen) + '%' : null, SKILLS.listen())}${f(s.sc.read != null ? Math.round(s.sc.read) + '%' : null, SKILLS.read())}${f(s.sc.speak != null ? Math.round(s.sc.speak) + '%' : null, SKILLS.speak())}${f(s.sc.write != null ? Math.round(s.sc.write) + '%' : null, SKILLS.write())}</div>
<p>${back ? L(`هيرجعلك بكرة: ${back} من غلطاتك وكلماتك.`, `Coming back tomorrow: ${back} of your mistakes and words.`, `কাল ফিরে আসবে: আপনার ${back}টি ভুল ও শব্দ।`, `कल लौटेंगे: आपकी ${back} ग़लतियाँ और शब्द।`) : L('مفيش حاجة للمراجعة بكرة لسه.', 'Nothing to review tomorrow yet.', 'কাল ফিরে দেখার কিছু এখনও নেই।', 'कल दोहराने को अभी कुछ नहीं।')}</p><section id="ph-say"></section>`;
      sayBox(el('ph-say')); foot(L('خلّصت النهارده', 'Done for today', 'আজকের মতো শেষ', 'आज के लिए बस'), finish, { skip: false });
      const o = el('ph-o'), show = (j) => { o.innerHTML = `<div class="ph-note"><p class="ph-hand">${esc(j.note)}</p><p class="ph-hand">${esc(j.focus)}</p><div class="ph-row"><p class="ph-line1" lang="en" style="flex:1">${esc(j.drill)}</p>${hear2(j.drill)}</div><p class="ph-hand" style="text-align:end">Mr. Robinho</p></div>`; };
      const ask1 = async () => { wait(o, L('المدرّس بيكتبلك…', 'The teacher is writing to you…', 'শিক্ষক আপনাকে লিখছেন…', 'शिक्षक आपको लिख रहे हैं…')); try { const j = await teacher('report', { data: forTeacher(s) }, E); if (!live()) return; R.j = j; const d = M.days[M.run.d]; if (d) Object.assign(d, { note: j.note, focus: j.focus, drill: j.drill, lg: LANG }); keep('drill', '', j.drill, { why: j.focus }); save(); show(j); } catch (e) { if (live()) oops(o, e, ask1); } };
      if (R.j) show(R.j); else ask1();
    },
  };

  const used = (w, hay) => { const p = plain(w); if (hay.includes(' ' + p + ' ')) return true; if (p.includes(' ')) return hay.includes(p); const stem = p.replace(/(ing|ed|es|s|e)$/, ''); return stem.length >= 4 && hay.split(' ').some((x) => x.startsWith(stem)); };
  const fixHtml = (f) => (f ? `<div class="ph-marks"><span class="en" lang="en">${f.said ? `<del>${esc(f.said)}</del>` : ''}${esc(f.better)}</span><small>${esc(f.why || '')}</small></div>` : '');
  const sentenceOf = (t, w) => (t.replace(/\s+/g, ' ').replace(/^\s*(dear|hi|hello|hey)\b[^,.!]{0,30}[,!]\s*/i, '').match(/[^.!?]+[.!?]*/g) || []).map((x) => x.trim()).find((x) => plain(x).includes(plain(w))) || '';

  /* the page before and after: what is crossed out and what is written above it always equals the corrected text */
  function redPen(a, b) {
    const A = a.trim().split(/\s+/), B = b.trim().split(/\s+/), n = A.length, m = B.length, d = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = A[i] === B[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    let out = [], i = 0, j = 0, del = [], ins = []; const flush = () => { if (!del.length && !ins.length) return; const k = Math.max(1, Math.min(del.length, ins.length));   // pair word by word, so each note stands over its own word
      if (del.length && ins.length) for (let q = 0; q < k; q++) { const D = q === k - 1 ? del.slice(q) : [del[q]], I = q === k - 1 ? ins.slice(q) : [ins[q]]; out.push(`<span class="rp" style="min-width:${Math.min(16, I.join(' ').length * .52).toFixed(1)}em"><del>${esc(D.join(' '))}</del><ins>${esc(I.join(' '))}</ins></span>`); }
      else if (del.length) out.push(`<span class="rp"><del>${esc(del.join(' '))}</del></span>`); else out.push(`<span class="rp add" style="min-width:${Math.min(16, ins.join(' ').length * .52).toFixed(1)}em"><ins>${esc(ins.join(' '))}</ins></span>`); del = []; ins = []; };
    while (i < n || j < m) { if (i < n && j < m && A[i] === B[j]) { flush(); out.push(esc(A[i])); i++; j++; } else if (j >= m || (i < n && d[i + 1][j] >= d[i][j + 1])) del.push(A[i++]); else ins.push(B[j++]); } flush();
    return out.join(' ');
  }
  /* a photo of a page: upright, at most 1600 px, grey with clear ink, about 200 to 400 KB */
  async function shrink(file) {
    const url = URL.createObjectURL(file); try {
      const im = new Image(); im.src = url; await (im.decode ? im.decode() : new Promise((ok, no) => { im.onload = ok; im.onerror = no; })); const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.round(im.naturalWidth * k), h = Math.round(im.naturalHeight * k); if (!w || !h) throw new Error('empty');
      const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
      const p = x.getImageData(0, 0, w, h), a = p.data, H = new Uint32Array(256); for (let i = 0; i < a.length; i += 4) { const g = (a[i] * 77 + a[i + 1] * 150 + a[i + 2] * 29) >> 8; a[i] = g; if (i % 16 === 0) H[g]++; }
      const all = a.length / 16; let lo = 0, hi = 255, s = 0; while (lo < 120 && (s += H[lo]) < all * .01) lo++; s = 0; while (hi > 130 && (s += H[hi]) < all * .1) hi--; const f = 255 / Math.max(40, hi - lo);
      for (let i = 0; i < a.length; i += 4) { const g = Math.max(0, Math.min(255, (a[i] - lo) * f)); a[i] = a[i + 1] = a[i + 2] = g; } x.putImageData(p, 0, 0);
      let q = .82, d = c.toDataURL('image/jpeg', q); while (d.length > 1.5e6 && q > .4) d = c.toDataURL('image/jpeg', q -= .14); return d;
    } finally { URL.revokeObjectURL(url); }
  }

  /* ---------- the end of the day ---------- */
  function stats() {
    const R = M.run, s = R.s, me = (s.talk?.m || []).filter((x) => x.r === 'me'), spoken = me.filter((x) => !x.own), sh = (s.shadow?.r || []).filter(Boolean), re = s.retell?.r || [], q = s.read;
    const talkScore = spoken.length && !s.talk.local ? 100 * spoken.filter((x) => !x.fix).length / spoken.length : null;
    return { sec: Object.values(R.t).reduce((a, b) => a + b, 0), speech: R.speech || 0, lat: avg(me.map((x) => x.lat)), wpm: re.length ? re[re.length - 1].wpm : null, first: re[0] || null, last: re[re.length - 1] || null,
      sc: { listen: avg([s.listen?.res?.score, s.dict?.r?.length ? avg(s.dict.r.map((x) => x.sc)) : null]), read: q?.qs && q.a?.length ? 100 * q.qs.filter((x, i) => q.a[i] === x.c).length / q.qs.length : null, speak: avg([sh.length ? avg(sh.map((x) => x.best)) : null, s.retell?.j?.score, talkScore]), write: s.write?.res?.score ?? null } };
  }
  function forTeacher(s) {
    const R = M.run, prev = studied().filter((d) => d !== R.d).slice(-1).map((d) => M.days[d])[0], r1 = (x) => (x == null ? undefined : Math.round(x));
    return { minutes_studied: r1(s.sec / 60), minutes_planned: R.min, seconds_he_spoke: r1(s.speech / 1000), seconds_goal: TALK_GOAL[R.min], seconds_before_he_answers: s.lat == null ? undefined : +(s.lat / 1000).toFixed(1), listening: r1(s.sc.listen), reading: r1(s.sc.read), speaking: r1(s.sc.speak), writing: r1(s.sc.write), wrote_on_paper: R.s.write?.photo ? true : undefined,
      retelling: s.first && s.last ? { first_words_per_minute: s.first.wpm, last_words_per_minute: s.last.wpm, first_long_pauses: s.first.p, last_long_pauses: s.last.p } : undefined, mistakes: R.fixes.slice(-7).map((f) => ({ said: f.said, right: f.better })), sentences_his_ear_missed: R.miss.slice(0, 3).map((u) => build(R.id).units[u]?.text), new_words: R.words.slice(0, 6), his_own_words: (R.s.talk?.m || []).filter((x) => x.r === 'me' && !x.own).slice(-3).map((x) => x.t),
      last_session: prev ? { speaking: r1(prev.sc?.speak), seconds_before_he_answers: prev.lat == null ? undefined : +(prev.lat / 1000).toFixed(1), words_per_minute: prev.wpm ?? undefined, seconds_he_spoke: r1((prev.speech || 0) / 1000) } : undefined };
  }
  function commit(s) {
    const R = M.run, e = build(R.id); if (!e) return; if (R.base === undefined) {
      R.base = M.days[R.d] || null; if (!M.used.includes(R.id)) M.used.push(R.id); if (M.used.length > 300) M.used.splice(0, 100);
      for (const w of R.words.slice(0, 8)) { const u = e.units.find((x) => plain(' ' + x.text + ' ').includes(plain(w))); const x = e.words.find((q) => plain(q[0]) === plain(w)), m = x ? meaning(x) : ''; keep('word', plain(m).split(' ').includes(plain(w)) ? '' : m, w, { cx: u ? u.text : '' }); }
      for (const f of R.fixes.slice(-5)) { const whole = f.w && f.cx && f.cx.split(' ').length <= 16 ? f.cx : f.better; keep('fix', f.wr || f.said, whole, { why: f.why }); }
      for (const x of (R.s.dict?.r || []).filter((x) => x.sc < 80).slice(0, 2)) keep('line', '', e.units[x.u].text, { ep: R.id, u: x.u });
      for (const x of (R.s.shadow?.r || []).filter((x) => x && x.best < 70).slice(0, 2)) keep('line', '', e.units[x.u].text, { ep: R.id, u: x.u });
    }
    const b = R.base || {}, sc = {}; for (const k of Object.keys(s.sc)) sc[k] = s.sc[k] ?? b.sc?.[k] ?? null;
    M.days[R.d] = { ...(M.days[R.d] || {}), n: (b.n || 0) + 1, id: R.id, title: e.title, sec: (b.sec || 0) + s.sec, speech: (b.speech || 0) + s.speech, lat: s.lat ?? b.lat ?? null, wpm: s.wpm ?? b.wpm ?? null, sc }; save();
  }
  // a day that was left in the middle still counts for what was done
  function settle() { const R = M.run; if (R && Object.values(R.t).reduce((a, b) => a + b, 0) >= 120) { try { commit(stats()); } catch (e) { console.error(e); } } M.run = null; save(); }
  function finish() { halt(); commit(stats()); M.run = null; skip = 0; from = ''; save(); location.hash = 'hour'; scrollTo(0, 0); }

  /* ---------- buttons, pages and the door on the home page ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-h]'); if (!b || !onHour()) return; const h = b.dataset.h;
    if (h === 'world') { from = from ? '' : 'world'; skip = 0; const y = scrollY; drawHome(); scrollTo(0, y); document.querySelector('[data-h=world]')?.focus({ preventScroll: true }); }
    else if (h === 'clip') { halt(); X = null; const i = CLIPS.findIndex((c) => c[0] === (location.hash.split('/')[2] || el('ph-vid')?.dataset.id)); location.hash = 'hour/watch/' + CLIPS[(i + 1) % CLIPS.length][0]; }
    else if (h === 'set') { const k = b.dataset.k, v = k === 'min' ? +b.dataset.v : b.dataset.v; if (M.cfg[k] === v && !(k === 'lv')) return; M.cfg[k] = v; if (k === 'lv' || k === 'goal') skip = 0; save(); const y = scrollY, open = [...document.querySelectorAll('.ph details')].map((d) => d.open), key = `[data-h=set][data-k="${k}"][data-v="${b.dataset.v}"]`; drawHome(); document.querySelectorAll('.ph details').forEach((d, i) => { d.open = !!open[i]; }); scrollTo(0, y); document.querySelector(key)?.focus({ preventScroll: true }); }
    else if (h === 'swap') { skip++; const y = scrollY; drawHome(); scrollTo(0, y); document.querySelector('[data-h=swap]')?.focus({ preventScroll: true }); }
    else if (h === 'start') { if (M.run) location.hash = 'hour/go'; else if (!M.cfg.lv) { el('ph-lvq')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); document.querySelector('[data-k=lv]')?.focus({ preventScroll: true }); } else start(); }
    else if (h === 'drop') { settle(); skip++; drawHome(); scrollTo(0, 0); }
    else if (h === 'exit') { halt(); save(); location.hash = 'hour'; }
    else if (h === 'skip') next();
    else if (h === 'forget') voices.clear().then(() => { M.print = null; save(); const w = el('ph-way'); if (w) way(w); });
  });
  addEventListener('hashchange', () => { pop(null); if (!/^#hour\/(go|watch|pod)/.test(location.hash)) document.body.classList.remove('ph-on'); });
  addEventListener('pagehide', () => { if (M.run) save(); }); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && M.run) save(); });
  V.hour = async (sub, id) => { try { await (sub === 'go' ? session() : sub === 'watch' ? watch(id) : sub === 'pod' ? hear() : home()); } catch (e) { console.error(e); if (onHour()) set(`<div class="ph" data-ph-page><div class="ph-err" role="alert"><p>${L('الخطة ما فتحتش. اتأكد من النت وجرّب تاني.', 'The plan did not open. Check your connection and try again.', 'পরিকল্পনা খোলেনি। ইন্টারনেট দেখে আবার চেষ্টা করুন।', 'योजना नहीं खुली। इंटरनेट देखकर फिर कोशिश कीजिए।')}</p><button type="button" class="ph-b" onclick="V.hour()">${L('جرّب تاني', 'Try again', 'আবার চেষ্টা করুন', 'फिर कोशिश कीजिए')}</button></div></div>`); } };
  const door = () => { const at = document.querySelector('#main .rb-listen-now'); const was = document.querySelector('#main .ph-home'); if (!at || (was && !('firstDoor' in was.dataset))) return; const r = M.run && M.run.d === day() ? M.run : null; const html = `<a class="ph-home ph" href="#hour">${dial(r ? r.plan : split(), { small: 1, hand: '#fffaf2', run: r })}<span><strong>${TITLE()}</strong><small>${r ? L('كمّل خطة النهارده من مكانك', 'Continue today’s plan', 'আজকের পরিকল্পনা চালিয়ে যান', 'आज की योजना जारी रखिए') : L('خطة يومك جاهزة: اسمع، واقرا، واتكلم، واكتب مع مدرّس ذكي', 'Your plan for today: listen, read, speak and write with an AI teacher', 'আজকের পরিকল্পনা তৈরি: এআই শিক্ষকের সঙ্গে শুনুন, পড়ুন, বলুন, লিখুন', 'आज की योजना तैयार है: एआई शिक्षक के साथ सुनिए, पढ़िए, बोलिए, लिखिए')}</small></span></a>`; if (was) was.outerHTML = html; else at.insertAdjacentHTML('beforebegin', html); };   // rbHome() draws a plain door first; this one knows today's plan
  const homeWas = V.home; V.home = (...a) => { const r = homeWas(...a); door(); return r; };
  const worldWas = V.world; if (worldWas) V.world = (...a) => { const r = worldWas(...a); worldDoor(); return r; };
  window.rbHour = { M, save, build, split, pool, ready, teacher, stats, shrink, redPen, measure, STEP, CLIPS, srcOf, around, get E() { return E; }, get X() { return X; } };
  worldDoor(); if (/^#?(home)?$/.test(location.hash.split('?')[0])) door();   // the page brings this file before it opens #hour, so #hour itself is drawn after this
})();
