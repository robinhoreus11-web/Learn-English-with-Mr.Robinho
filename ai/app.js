/* Mr. Robinho AI — standalone English speaking partner.
   Brain: POST /partner on the academy's own Cloudflare Worker (worker/partner.js). No key is ever in this page.
   Ears: /stt (Whisper). Voice (set.say): 'p:…' Phonon, made on the phone (phonon/, no limit, the best choice), 'n:…' natural voice made on the phone (voice-worker.mjs, no limit), 'c:…' natural voice from
   the server (/tts, uses the daily allowance), 'd:…' the phone's own voice.
   Everything the learner says is stored only in this browser (localStorage). Test without a server: ?mock=1 */
'use strict';
const API = 'https://robinho-ai.robinhoreus11.workers.dev';
const MOCK = new URLSearchParams(location.search).has('mock');
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const btn = (text, fn, cls) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
/* interface language: ar, en, bn, hi (rb-i18n.v32.js swaps the Arabic texts of this page, see i18n.js) */
const UI = (window.RBI18N && RBI18N.lang) || 'ar', LNAME = { ar: 'Arabic', en: 'English', bn: 'Bengali', hi: 'Hindi' }[UI], OWN = { bn: 'bn', hi: 'hi' }[UI] || 'ar';   // OWN: the learner's own language at the microphone
const tongue = s => /[\u0980-\u09ff]/.test(s) ? 'bn-IN' : /[\u0900-\u097f]/.test(s) ? 'hi-IN' : /[\u0600-\u06ff]/.test(s) ? 'ar-SA' : '';
const MODES = {
  talk: ['محادثة حرة', 'اتكلم في أي موضوع، وهو يسألك ويرد عليك'],
  hotel: ['شغل الفندق', 'هو ضيف وإنت موظف الاستقبال'],
  interview: ['مقابلة شغل', 'أسئلة مقابلة حقيقية، سؤال ورا سؤال'],
  travel: ['مواقف يومية', 'مطعم، مطار، صيدلية، تاكسي'],
  assist: ['مساعد عام', 'إيميلات، ترجمة، أفكار، وأي سؤال بالعربي أو الإنجليزي'],
};

/* ---------- saved state ---------- */
const KEY = 'rb-ai-v1';
const DEF = { level: 'b', speed: 1, auto: true, say: 'd:', code: '', brain: 'server' };
let st = { set: { ...DEF }, chats: [], fixes: [], day: null };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.chats)) st = { set: { ...DEF, ...s.set }, chats: s.chats, fixes: s.fixes || s.chats.flatMap(c => c.msgs.filter(m => m.fix).map(m => ({ ...m.fix, ok: 0, due: 0 }))), day: s.day || null, used: s.used, phone: s.phone }; } catch (e) {}
/* my mistakes: a corrected sentence comes back after 1, 3 and 7 days, until it was said right three times */
const DAY = 864e5, GOAL = 10, GAP = [1, 3, 7];
const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / DAY); };
function addFix(f) {
  const old = st.fixes.find(x => x.better === f.better);
  if (old) { old.ok = 0; old.due = 0; if (f.said) old.said = f.said; } else st.fixes.unshift({ ...f, ok: 0, due: 0 });
  st.fixes = st.fixes.slice(0, 150);
}
const dueFixes = () => st.fixes.filter(f => f.due <= today());
/* sentences spoken aloud today, and days in a row on which the goal was reached */
function dayNow() { const t = today(); if (!st.day || st.day.d !== t) st.day = { d: t, n: 0, run: st.day && st.day.d === t - 1 && st.day.n >= GOAL ? st.day.run : 0 }; return st.day; }
function spoke() { const d = dayNow(); d.n++; if (d.n === GOAL) { d.run++; toast('برافو! قلت ' + GOAL + ' جمل النهارده.'); } save(); }
function save() {
  st.chats = st.chats.slice(0, 40);
  for (;;) {
    try { localStorage.setItem(KEY, JSON.stringify(st)); return; }
    catch (e) { if (st.chats.length < 2) return; st.chats.pop(); }   // storage full: drop the oldest conversation
  }
}
let chat = null, busy = false, live = false, micLang = 'en', turn = 0;

let toastT; function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3800); }
function status(text, cls) { $('state').textContent = text; $('dot').className = cls || ''; }

/* ---------- server ---------- */
class ApiError extends Error { constructor(kind, retry) { super(kind); this.kind = kind; this.retry = retry; } }
async function post(path, body, ms) {
  const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), ms);
  let r; try { r = await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ac.signal }); }
  catch (e) { throw new ApiError(navigator.onLine === false ? 'offline' : 'busy'); } finally { clearTimeout(tm); }
  if (r.ok) return r;
  let j = {}; try { j = await r.json(); } catch (e) {}
  if (r.status === 429 && j.retry > 600) spent.until = Date.now() + j.retry * 1000;
  throw new ApiError(r.status === 401 ? 'code' : r.status === 429 ? (j.retry > 600 ? 'quota' : 'slow') : 'busy', j.retry);
}
async function brain(body) {
  if (MOCK) return mock(body);
  const phone = st.set.brain !== 'server' && !body.task;   // the report and the translation need the server
  if (phone && (st.set.brain === 'phone' || Date.now() < spent.until)) return phoneBrain(body);
  if (mineToday() >= SHARE && !st.set.owner) { if (phone) return phoneBrain(body); throw new ApiError('share'); }
  try { const a = await (await post('/partner', { ...body, lang: LNAME, code: st.set.code || undefined }, 75000)).json(); used.n++; save(); const u = document.getElementById('unlimited'); if (u) u.hidden = true; return a; }
  catch (e) { if (!phone || !/quota|offline|busy/.test(e.kind)) throw e; return phoneBrain(body); }
}
/* the server's free allowance is one for everybody: each device gets a fair share of it per day (the owner's device, opened once with ?owner=1, does not count) */
const SHARE = 30; let used = { d: 0, n: 0 };
function mineToday() { used = st.used = st.used && st.used.d === today() ? st.used : { d: today(), n: 0 }; return used.n; }
/* --- the brain on the phone (local-brain.js): 'backup' = when the server's daily allowance is used up, 'phone' = always --- */
const spent = { until: 0, told: false };
const LB = 'rb-ai-local';   // 'init' while the model starts or answers for the first time; still 'init' on the next visit = the phone closed the page
const lbFlag = v => { try { if (v === undefined) return localStorage.getItem(LB); localStorage.setItem(LB, v); } catch (e) {} return null; };
let local = null;
async function phoneLoad(onP) {
  local = local || await import('./local-brain.js?v=1');
  if (lbFlag() !== 'ok') lbFlag('get');
  await local.load(p => { if (p >= 100 && lbFlag() !== 'ok') lbFlag('init'); onP && onP(p); });
}
/* the unlimited brain is answering now: a line stays on the page, and the admin page counts it (a number only) */
function phoneOn() {
  let b = document.getElementById('unlimited'); if (!b) { b = document.createElement('div'); b.id = 'unlimited'; b.setAttribute('role', 'status'); document.body.append(b); }
  b.textContent = '♾️ شغّال من الموبايل، من غير حد'; b.hidden = false;
  st.phone = st.phone && st.phone.d === today() ? { d: today(), n: st.phone.n + 1 } : { d: today(), n: 1 }; save();
  if (!MOCK) fetch('https://pjwtwuuvilqkybgzzvod.supabase.co/rest/v1/rpc/ai_track', { method: 'POST', headers: { apikey: 'sb_publishable_Z8U9SBJiEk29cdy_eFI6Ww_VLPt8E2R', 'Content-Type': 'application/json' }, body: '{"p_kind":"phone"}' }).catch(() => {});
}
async function phoneBrain(body) {
  if (!spent.told) { spent.told = true; toast(st.set.brain === 'phone' ? 'بيرد من مخ الموبايل.' : 'كمّلت معاك على مخ الموبايل. أبطأ شوية وتصحيحه أضعف، بس من غير حد.'); }
  try {
    if (!body.messages.length) { phoneLoad().catch(() => {}); return { text: await (local = local || await import('./local-brain.js?v=1')).reply(body), local: true, model: 'qwen3.5-0.8b' }; }
    status('مخ الموبايل بيفكر…', 'busy'); await phoneLoad(p => p < 100 && status('بيجهّز مخ الموبايل… ' + p + '%', 'busy'));
    status('مخ الموبايل بيفكر…', 'busy'); const text = await local.reply(body); lbFlag('ok'); phoneOn(); return { text, local: true, model: 'qwen3.5-0.8b' };
  } catch (e) { console.warn('phone brain', e); throw new ApiError('phone'); }
}
const errText = e => ({
  offline: 'مفيش إنترنت دلوقتي. كلامك محفوظ، وصّل النت وجرّب تاني.',
  share: 'خلصت ردود السيرفر بتاعتك النهارده (30 رد). تقدر تكمّل من غير حد لو نزّلت مخ الموبايل، أو ترجع بكرة.',
  phone: 'مخ الموبايل ما اشتغلش المرة دي. جرّب تاني، أو اقفل صفحات تانية مفتوحة.',
  code: 'المنصة محمية بكود. اكتبه في الإعدادات.',
  quota: 'الحصة المجانية بتاعة النهارده خلصت. هتتجدد الساعة ' + new Date(Date.now() + (e.retry || 3600) * 1000).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' }) + '.',
  slow: 'طلبات كتير ورا بعض. استنى كام دقيقة وجرّب تاني.',
}[e.kind] || 'السيرفر ما ردّش. جرّب تاني.');

/* ---------- voice output ---------- */
const synth = window.speechSynthesis;
const player = new Audio(); let speakId = 0, unlocked = false, speakDone = null;
const SILENCE = URL.createObjectURL(voxWav(new Float32Array(1600), 8000));
// iPhone lets a page speak later only if it made a sound during a tap. Tried again on every tap until it worked.
function unlock() {
  if (!unlocked && synth) { unlocked = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) {} }
  if (unlock.ok || !player.paused) return;
  try { player.src = SILENCE; const p = player.play(); p && p.then(() => { unlock.ok = true; }, () => {}); } catch (e) {}
}
const GOOD = [/premium/i, /enhanced/i, /natural/i, /siri/i, /^ava|^zoe|^evan|^nathan/i, /samantha/i, /google us/i, /daniel|karen/i];
// Phonon 31M by Gradium (Apache 2.0): voices from the public catalogue, pinned to one version
const PH_URL = 'https://huggingface.co/gradium/phonon-voices/resolve/0ee17205f254b5abc43b266c8a0f215565c352f7/voices/';
const PHON = {
  'qIxlZ7Ei8KvWlyQH': 'بريستون · أمريكي، هادي وواضح', '6MFfc37kq0sBjBjy': 'ستيرلنج · أمريكي، دافي', 'd9XCyhjo4JhkHF1d': 'مايلز · أمريكي، قوي',
  'JOW0vchyswkQUMDS': 'سبنسر · بريطاني، بطيء وصبور', 'YyKcxPG7iIgS3jsK': 'هيو · بريطاني، ناعم',
  'bXwrkHhURL1VFJdG': 'هادلي · أمريكية، واضحة', 'nGzMHMPAWGaJFHOo': 'ديليا · أمريكية، هادية', 'gfP44RlHwr2kEwk7': 'برايوني · بريطانية، هادية',
  'gSgG5Tor0GPEnqzC': 'الساحر ألدريك · عجوز حكيم (زي سانتا)', 'cYtsRSxV5q9IMehn': 'الغول جراب · شخصية كرتون',
};
const NAT = { am_santa: 'سانتا', am_michael: 'مايكل · أمريكي', am_fenrir: 'فينرير · أمريكي', am_puck: 'بَك · أمريكي', af_heart: 'هارت · أمريكية (الأنقى)', af_bella: 'بيلا · أمريكية', bm_george: 'جورج · بريطاني', bf_emma: 'إيما · بريطانية' };
const CLOUD = { orion: 'أوريون · أمريكي', arcas: 'أركاس · أمريكي', asteria: 'أستيريا · أمريكية', luna: 'لونا · أمريكية', helios: 'هيليوس · بريطاني', athena: 'أثينا · بريطانية' };
const JUNK = /albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
function enVoices() {
  const rank = v => { const i = GOOD.findIndex(r => r.test(v.name)); return (i < 0 ? 20 : i) + (/US|GB/.test(v.lang) ? 0 : 5); };
  return (synth ? synth.getVoices() : []).filter(v => /^en/i.test(v.lang) && !JUNK.test(v.name)).sort((a, b) => rank(a) - rank(b));
}
function stopVoice() { speakId++; try { synth && synth.cancel(); } catch (e) {} player.onended = player.onerror = null; player.pause(); nat.job++; nat.waits.clear(); if (ph.stop) { ph.stop.abort(); ph.stop = null; } document.querySelectorAll('.acts .on').forEach(b => b.classList.remove('on')); if (speakDone) { const d = speakDone; speakDone = null; d(false); } }
/* --- natural voice on the phone --- */
const FLAG = 'rb-ai-nat';   // 'init' while the engine starts; still 'init' on the next visit means the phone closed the page
const flag = v => { try { if (v === undefined) return localStorage.getItem(FLAG); localStorage.setItem(FLAG, v); } catch (e) {} return null; };
const nat = { w: null, ready: false, loading: null, waits: new Map(), clips: new Map(), job: 0, slow: 0, told: false };
function natLoad(onP) {
  nat.onP = onP || nat.onP; if (nat.ready) return Promise.resolve(); if (nat.loading) return nat.loading;
  return nat.loading = new Promise((ok, no) => {
    const bad = () => { nat.loading = null; nat.ready = false; flag('no'); try { nat.w.terminate(); } catch (e) {} nat.w = null; nat.waits.forEach(f => f(null)); nat.waits.clear(); no(new Error('voice')); };
    try { nat.w = new Worker('voice-worker.mjs?v=1', { type: 'module' }); } catch (e) { return bad(); }
    nat.w.onerror = bad;
    nat.w.onmessage = ({ data: d }) => {
      if (d.type === 'progress') nat.onP && nat.onP(d.p);
      else if (d.type === 'init') { flag('init'); nat.onP && nat.onP(100); }
      else if (d.type === 'ready') { nat.ready = true; nat.loading = null; flag('ok'); ok(); }
      else if (d.type === 'failed') bad();
      else { const k = d.job + '/' + d.i, f = nat.waits.get(k); nat.waits.delete(k); if (d.type === 'clip') { nat.slow = nat.slow * .6 + d.ms / 1000 / d.sec * .4; nat.last = { ms: Math.round(d.ms), sec: d.sec }; } f && f(d.buf ? new Blob([d.buf], { type: 'audio/wav' }) : null); }
    };
    nat.w.postMessage({ type: 'load' });
  });
}
function natClip(job, i, text, voice) {
  const key = voice + '|' + text; if (nat.clips.has(key)) return Promise.resolve(nat.clips.get(key));
  return new Promise(res => {
    nat.waits.set(job + '/' + i, b => { if (b) { nat.clips.set(key, b); if (nat.clips.size > 40) nat.clips.delete(nat.clips.keys().next().value); } res(b); });
    nat.w.postMessage({ type: 'say', job, i, text, voice });
  });
}
/* --- Phonon: the same job, lighter and faster --- */
const ph = { tts: null, loading: null, stop: null, slow: 0, fails: 0 };
function phLoad(onP) {
  ph.onP = onP || ph.onP; if (ph.tts) return Promise.resolve(); if (ph.loading) return ph.loading;
  return ph.loading = import('./phonon/index.js?v=1').then(({ PhononTTS }) => PhononTTS.load({
    lang: 'en', threads: 1, device: st.set.cpu ? 'cpu' : 'auto',
    onProgress: ({ file, loaded, total }) => { if (total > 2e7) { ph.onP && ph.onP(Math.round(loaded / total * 100)); if (loaded >= total) flag('init'); } },
  })).then(t => { ph.tts = t; ph.loading = null; ph.added = new Set(); flag('ok'); }, e => { ph.loading = null; flag('no'); console.warn('voice', e); throw e; });
}
async function phClip(text, voice, signal) {
  const key = 'p' + voice + '|' + text; if (nat.clips.has(key)) return nat.clips.get(key);
  if (!ph.added.has(voice)) { await ph.tts.addVoice(voice, PH_URL + voice + '.safetensors'); ph.added.add(voice); }
  if (signal.aborted) throw new Error('stopped');
  const t = performance.now(), pcm = await ph.tts.synth(text, { voice, signal });
  if (signal.aborted) throw new Error('stopped');
  if (!pcm || !pcm.length) throw new Error('empty');
  ph.slow = (performance.now() - t) / 1000 / (pcm.length / ph.tts.sampleRate);
  const b = voxWav(pcm, ph.tts.sampleRate); nat.clips.set(key, b); if (nat.clips.size > 40) nat.clips.delete(nat.clips.keys().next().value); return b;
}
async function phSpeak(text, voice, live) {
  const P = pieces(text); let i = 0;
  try {
    await giveUp(phLoad(), 15000); if (!live()) return;
    const ac = ph.stop = new AbortController(); let nextOne = phClip(P[0], voice, ac.signal);
    for (; i < P.length; i++) {
      const b = await giveUp(nextOne, 12000); if (!live()) return;
      if (i + 1 < P.length) { nextOne = phClip(P[i + 1], voice, ac.signal); nextOne.catch(() => {}); }   // prepared while this one is heard
      if ((await playBlob(b, 'الموبايل')) === false) throw new Error('voice'); if (!live()) return;
    }
    ph.fails = 0;
  } catch (e) { if (ph.stop) ph.stop.abort(); e.rest = P.slice(i).join(' '); throw e; }
}
/* short first piece, so the voice starts sooner; the rest is prepared while it speaks */
function pieces(t) {
  const out = []; t.split(/\n+|(?<=[.!?])\s+/).forEach(x => {
    x = x.trim(); while (x.length > 180) { let c = x.lastIndexOf(', ', 170); if (c < 40) c = x.lastIndexOf(' ', 170); if (c < 40) c = 170; out.push(x.slice(0, c + 1).trim()); x = x.slice(c + 1).trim(); } if (/[a-z0-9]/i.test(x)) out.push(x);
  });
  if (out[0] && out[0].length > 70) { const c = out[0].indexOf(', ', 15); if (c > 0 && c < out[0].length - 12) out.splice(0, 1, out[0].slice(0, c + 1), out[0].slice(c + 2)); }
  return out;
}
/* plays one recording; true = finished, false = the phone did not play it (a stopped one never answers) */
function playBlob(blob, via) {
  return new Promise(res => {
    const id = speakId, url = URL.createObjectURL(blob); let over = false, at = -1, stuck = 0;
    const end = ok => { if (over) return; over = true; clearInterval(w); if (id === speakId) player.onended = player.onerror = null; URL.revokeObjectURL(url); res(ok); };
    // events of an earlier sound must not end this one
    player.onended = () => player.src === url && end(true); player.onerror = () => player.src === url && end(false);
    player.src = url; player.preservesPitch = true; player.defaultPlaybackRate = player.playbackRate = st.set.speed;
    const go = () => { const p = player.play(); p && p.catch(e => { if (id === speakId && e.name !== 'AbortError') end(false); }); }; go();
    const w = setInterval(() => {   // some phones accept the sound and stay silent: try once more, then use another voice
      if (id !== speakId) return end(null);
      if (player.currentTime > 0) heard(via);
      if (player.currentTime !== at) { at = player.currentTime; stuck = 0; return; }
      if (++stuck === 4) go(); else if (stuck > 9) end(at > 0 && at >= (player.duration || 0) - .3);
    }, 250);
  });
}
/* how long the learner waited for the first sound */
const wait = { t0: 0, ms: 0, via: '' };
function heard(via) { if ($('state').textContent === 'بيجهّز الصوت…') status('بيتكلم…', 'busy'); if (wait.t0) { wait.ms = Date.now() - wait.t0; wait.via = via; wait.t0 = 0; } }
const giveUp = (p, ms) => { let t; return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Error('slow')), ms); })]).finally(() => clearTimeout(t)); };
/* natural voice from the server: the sentences are asked for together, the first one is played as soon as it arrives */
async function cloudSpeak(text, voice, live) {
  const P = pieces(text.slice(0, 1400)), get = t => {
    const key = 'c' + voice + '|' + t, had = nat.clips.get(key); if (had) return Promise.resolve(had);
    return post('/tts', { text: t, voice }, 12000).then(r => r.blob()).then(b => { nat.clips.set(key, b); if (nat.clips.size > 40) nat.clips.delete(nat.clips.keys().next().value); return b; });
  };
  const clips = P.map(get); clips.forEach(c => c.catch(() => {}));
  let i = 0;
  try { for (; i < P.length; i++) { const b = await clips[i]; if (!live()) return; if ((await playBlob(b, 'السيرفر')) === false) throw new Error('voice'); if (!live()) return; } }
  catch (e) { e.rest = P.slice(i).join(' '); throw e; }
}
async function natSpeak(text, voice, live) {   // live() is false once this speech was stopped
  const P = pieces(text); let i = 0;
  try {
    if (!nat.ready) { await giveUp(natLoad(), 6000); if (!live()) return; }
    const job = ++nat.job, clips = P.map((t, k) => natClip(job, k, t, voice));
    for (; i < P.length; i++) { const b = await giveUp(clips[i], 7000); if (!live()) return; if (!b || (await playBlob(b, 'الموبايل')) === false) throw new Error('voice'); if (!live()) return; }
  } catch (e) { e.rest = P.slice(i).join(' '); throw e; }
}

/* resolves true when the whole text was spoken, false when it was stopped */
function speak(text, mark) {
  stopVoice(); const id = speakId; mark && mark.classList.add('on');
  return new Promise(resolve => {
    const fin = ok => { if (speakDone !== fin) return; speakDone = null; mark && mark.classList.remove('on'); if (id === speakId && !busy && !rec) status('جاهز'); resolve(ok); };
    speakDone = fin;
    const clean = text.replace(/[*_`#>]/g, '').replace(/\b(Mr|Mrs|Ms|Dr)\.\s/g, '$1 '), on = () => id === speakId;
    const kind = st.set.say[0], name = st.set.say.slice(2); wait.t0 = Date.now(); status('بيجهّز الصوت…', 'busy');
    const device = say => {
      if (!on()) return; if (!synth) return fin(true);
      const parts = say.split(/\n+|(?<=[.!?؟])\s+/).filter(x => x.trim());
      const vs = enVoices(), pickV = (kind === 'd' && vs.find(v => v.voiceURI === name)) || vs[0];
      const next = i => {
        if (!on()) return; if (i >= parts.length) return fin(true);
        const u = new SpeechSynthesisUtterance(parts[i]); const ar = tongue(parts[i]);
        if (ar) u.lang = ar; else if (pickV) { u.voice = pickV; u.lang = pickV.lang; } else u.lang = 'en-US';
        u.rate = st.set.speed; let went = false; const go = () => { if (!went) { went = true; clearTimeout(w); next(i + 1); } };
        // some phones never report the end of a sentence
        const w = setTimeout(go, 3000 + parts[i].length * 130 / st.set.speed);
        u.onstart = () => heard('الجهاز'); u.onend = go; u.onerror = go; speak.u = u; synth.speak(u);
      }; next(0);
    };
    const cloud = (say, v) => cloudSpeak(say, v, on).then(() => on() && fin(true), e => {
      if (!on()) return; if (e.kind === 'quota') toast('صوت السيرفر حصته خلصت النهارده. هكمّل بصوت الجهاز.'); device(e.rest || say);
    });
    if (kind === 'd' || tongue(clean)) return device(clean);   // the natural voices speak English only
    if (kind === 'c') return void cloud(clean, name);
    if (kind === 'p') return void phSpeak(clean, name, on).then(() => on() && fin(true), e => {
      if (!on()) return; console.warn('voice', e);
      if (++ph.fails > 1) { st.set.say = 'c:orion'; save(); toast('الصوت ده ما اشتغلش على الموبايل ده، فحوّلتك لصوت السيرفر.'); }
      cloud(e.rest || clean, 'orion');
    });
    natSpeak(clean, name, on).then(() => on() && fin(true), e => {
      if (!on()) return; st.set.say = 'c:orion'; save();   // too slow or silent on this phone: the server voice from now on
      toast('الصوت ده تقيل على الموبايل ده، فحوّلتك لصوت السيرفر السريع.'); cloud(e.rest || clean, 'orion');
    });
  });
}
const HELLO = "Hello! I'm Mr. Robinho. Let's practise your English together.";
/* choose a voice; a phone-made voice is downloaded the first time */
async function setVoice(v, note) {
  unlock(); const was = st.set.say; st.set.say = v; save();
  if ((v[0] === 'n' && !nat.ready) || (v[0] === 'p' && !ph.tts)) {
    stopVoice(); note.textContent = 'بيحضّر الصوت…';
    try { await (v[0] === 'p' ? phLoad : natLoad)(p => { note.textContent = p < 100 ? `بينزّل الصوت… ${p}% · سيب الصفحة مفتوحة` : 'بيشغّل الصوت… ثواني'; }); }
    catch (e) { note.textContent = 'الصوت ما اشتغلش على الموبايل ده. جرّب صوت من السيرفر.'; st.set.say = /[np]/.test(was[0]) ? 'd:' : was; save(); return false; }
  }
  if (st.set.say !== v) return false;   // another voice was chosen while this one was loading
  note.textContent = 'اسمع التجربة…'; await speak(HELLO);
  if (v[0] === 'p' && ph.tts && ph.tts.device === 'webgpu' && ph.slow > .8 && !st.set.cpu) {   // on some phones the processor is faster than the graphics chip
    const gpu = ph.slow; st.set.cpu = true; ph.tts.dispose(); ph.tts = null; nat.clips.clear();
    try { await phLoad(); await phClip('One moment, please.', v.slice(2), new AbortController().signal); if (ph.slow > gpu) { st.set.cpu = false; ph.tts.dispose(); ph.tts = null; await phLoad(); } } catch (e) {}
  }
  save(); note.textContent = ''; return true;
}

/* ---------- microphone ---------- */
const WORKLET = `class C extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0]&&i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice(0));this.n=0}}return true}}registerProcessor('rb-ai-cap',C)`;
let actx = null, rec = null, opening = false;
function audioCtx() {   // one context, opened during a tap and kept, so continuous mode can listen again without a tap
  if (!actx || actx.state === 'closed') actx = new (window.AudioContext || window.webkitAudioContext)();
  if (actx.state !== 'running') actx.resume().catch(() => {});
  return actx;
}
const route = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} };   // iPhone: use the loudspeaker, also with the silent switch on
async function record(b, { wait = 9000, quiet = 1400, max = 55 } = {}) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('nomic');
  const ctx = audioCtx();
  route('play-and-record');
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
  let src, node; const mute = ctx.createGain(); mute.gain.value = 0;
  const chunks = []; let resolve, stopped = false; const done = new Promise(r => resolve = r);
  let floor = null, started = false, above = 0, silent = 0, last = Date.now(); const t0 = last;
  const onData = f => {
    if (stopped) return; chunks.push(f); let s = 0; for (const v of f) s += v * v;
    const db = dbOf(Math.sqrt(s / f.length)), now = Date.now(), dt = now - last, t = now - t0; last = now;
    if (t < 260) floor = floor === null ? db : Math.min(floor, db);
    const sp = db > Math.max((floor === null ? -60 : floor) + 11, -52);
    if (t >= 260) floor = db < floor ? floor * .7 + db * .3 : Math.min(floor + dt * (sp ? .0004 : .003), -25);
    if (sp) { above += dt; if (above > 90) { started = true; silent = 0; } } else { above = 0; if (started) silent += dt; }
    b.style.setProperty('--lv', Math.max(0, Math.min(1, (db + 60) / 45)).toFixed(2));
    if (t > max * 1000) stop('max'); else if (!started && t > wait) stop('none'); else if (started && silent > quiet) stop('auto');
  };
  function stop(why) {
    if (stopped) return; stopped = true; clearTimeout(guard);
    try { src.disconnect(); node.disconnect(); mute.disconnect(); } catch (e) {}
    stream.getTracks().forEach(t => t.stop()); route('playback'); b.style.removeProperty('--lv');
    let n = 0; chunks.forEach(c => n += c.length); const pcm = new Float32Array(n); let o = 0; chunks.forEach(c => { pcm.set(c, o); o += c.length; });
    resolve({ pcm, sr: ctx.sampleRate, why, started });
  }
  const guard = setTimeout(() => stop('max'), (max + 3) * 1000);   // if the phone stops sending sound
  try {
    if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 1500))]);
    src = ctx.createMediaStreamSource(stream);
    try {
      if (!ctx.rbReady) { const u = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' })); await ctx.audioWorklet.addModule(u); URL.revokeObjectURL(u); ctx.rbReady = true; }
      node = new AudioWorkletNode(ctx, 'rb-ai-cap'); node.port.onmessage = e => onData(e.data);
    } catch (e) { node = ctx.createScriptProcessor(4096, 1, 1); node.onaudioprocess = e => onData(new Float32Array(e.inputBuffer.getChannelData(0))); }
    src.connect(node); node.connect(mute); mute.connect(ctx.destination);
  } catch (e) { stop('error'); throw e; }
  return { stop, done };
}
const cleanHeard = t => { t = String(t || '').replace(/\s+/g, ' ').trim(); return /^(thank you\.?|thanks for watching!?|you\.?|\[.*\]|\(.*\))$/i.test(t) ? '' : t; };
const AppleSR = /iPhone|iPad|iPod/.test(navigator.userAgent) ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
function appleListen(b, lang) {
  return new Promise(res => {
    stopVoice(); const sr = new AppleSR(); let text = '', over = false; sr.lang = lang === 'ar' ? { bn: 'bn-BD', hi: 'hi-IN' }[UI] || 'ar-EG' : 'en-US'; sr.interimResults = true; sr.continuous = false;
    const end = v => { if (over) return; over = true; clearTimeout(t); rec = null; b.classList.remove('rec'); status('جاهز'); res(v); };
    const t = setTimeout(() => { try { sr.stop(); } catch (e) {} setTimeout(() => end(text), 800); }, 45000);
    sr.onresult = e => { text = [...e.results].map(x => x[0].transcript).join(' ').trim(); };
    sr.onerror = e => { if (/not-allowed|service/.test(e.error)) { toast('مايك الآيفون مش مسموح هنا. اكتب، أو استخدم مايك الكيبورد.'); end(null); } }; sr.onend = () => end(text);
    rec = { stop: why => { if (why === 'cancel') { end(null); try { sr.abort(); } catch (e) {} } else try { sr.stop(); } catch (e) {} } };
    route('play-and-record'); try { sr.start(); } catch (e) { return end(null); } b.classList.add('rec'); status('بسمعك… اضغط تاني لما تخلص', 'bad');
  }).finally(() => route('playback'));
}
/* one recording → text ('' when nothing was heard, null when cancelled) */
async function listen(b, lang, hint) {
  if (rec) { rec.stop('user'); return null; }
  if (AppleSR && Date.now() < spent.until) return appleListen(b, lang);
  if (opening) return null; opening = true; stopVoice();
  try { rec = await record(b); }
  catch (e) {
    opening = false; setLive(false);
    toast(/NotAllowed|Permission|Security/i.test(e.name + e.message) ? 'اسمح للموقع يستخدم الميكروفون من إعدادات المتصفح' : 'مش قادر أفتح الميكروفون. اقفل أي تطبيق تاني بيستخدمه وجرّب تاني.');
    return null;
  }
  opening = false; b.classList.add('rec'); status(hint || 'بسمعك… اضغط تاني لما تخلص', 'bad');
  const r = await rec.done; rec = null; b.classList.remove('rec');
  if (r.why === 'cancel') { status('جاهز'); return null; }
  const c = r.started || r.why === 'user' ? voxClean(r.pcm, r.sr) : null;
  if (!c || c.speechMs < 250) { status('جاهز'); return ''; }
  status('بكتب اللي قلته…', 'busy'); b.disabled = true;
  try {
    if (MOCK) return 'Yesterday I go to the beach with my friend';
    const audio = await blobB64(voxWav(c.pcm, c.sr));
    const j = await (await post('/stt', { audio, lang: lang === 'ar' ? OWN : 'en' }, 12000).catch(e => { if (e.kind !== 'busy') throw e; return post('/stt', { audio, lang: lang === 'ar' ? OWN : 'en' }, 12000); })).json();
    return cleanHeard(j.text);
  } finally { b.disabled = false; status('جاهز'); }
}

/* ---------- conversation ---------- */
function setLive(on) { live = on; const b = $('bLive'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'إيقاف المتواصلة' : 'محادثة متواصلة'; }
function setLang(l) { micLang = l; $('bLang').textContent = 'المايك: ' + (l === 'ar' ? 'عربي' : 'English'); }
function leave() { turn++; busy = false; setLive(false); if (rec) rec.stop('cancel'); stopVoice(); status('جاهز'); $('bMic').disabled = false; }

async function start(mode) {
  leave(); chat = { id: Date.now(), mode, level: st.set.level, msgs: [], ts: Date.now() };
  setLang(mode === 'assist' ? 'ar' : 'en'); render();
  if (mode !== 'assist') await reply();
}
function keep() { chat.ts = Date.now(); if (!st.chats.includes(chat)) st.chats.unshift(chat); st.chats.sort((a, b) => b.ts - a.ts); save(); }

async function send(text) {
  text = text.trim(); if (!text || busy || !chat) return;
  stopVoice(); chat.msgs.push({ role: 'me', text }); delete chat.report; keep(); render(); await reply();
}
async function reply() {
  const my = ++turn, c = chat; busy = true; status('بيفكر…', 'busy'); render();
  let m;
  try {
    const r = await brain({ mode: c.mode, level: c.level, messages: c.msgs.map(x => ({ role: x.role === 'me' ? 'me' : 'ai', text: x.text })) });
    if (my !== turn) return;
    if (!r || !r.text) throw new ApiError('busy');
    const last = c.msgs[c.msgs.length - 1]; if (r.fix && last && last.role === 'me') { last.fix = r.fix; addFix(r.fix); }
    m = { role: 'ai', text: r.text }; c.msgs.push(m);
    if (c.msgs.length > 1) keep();
    // the phone answers first; its correction comes while the answer is heard
    if (r.local && last && last.role === 'me' && c.mode !== 'assist') local.correct(last.text).then(f => { if (!f) return; last.fix = f; addFix(f); save(); if (c === chat && !busy && !rec && !opening) render(); }).catch(() => {});
  } catch (e) {
    if (my !== turn) return; busy = false; setLive(false); status('مشكلة في الاتصال', 'bad'); render(e); return;
  }
  busy = false; status('جاهز'); render();
  if (st.set.auto || live) {
    const ok = await speak(m.text, document.querySelector('.m.ai:last-of-type .say'));
    if (my === turn && live && ok) { status('جاهز'); setTimeout(() => my === turn && live && !rec && talk(), 250); }
  }
}
async function talk() {
  if (busy) return; unlock(); audioCtx(); const my = turn, c = chat;
  let t; try { t = await listen($('bMic'), micLang); } catch (e) { setLive(false); toast(e.kind === 'quota' ? (AppleSR ? 'حصة السمع خلصت. اضغط المايك تاني وهسمعك بمايك الآيفون.' : 'حصة السمع خلصت النهارده. اكتب، أو استخدم مايك الكيبورد.') : errText(e)); return; }
  if (t === null || my !== turn || c !== chat) return;
  if (!t) { toast(live ? 'ما سمعتش حاجة، فوقفت المتواصلة. اضغطها تاني لما تبقى جاهز.' : 'ما سمعتش صوتك. قرّب الموبايل واتكلم بوضوح.'); setLive(false); return; }
  if (c.mode !== 'assist' && micLang === 'en') spoke();
  await send(t);
}

/* ---------- say it again correctly ---------- */
const words = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
function compare(target, said) {
  const T = target.split(/\s+/).filter(x => words(x).length), a = T.map(x => words(x).join('')), b = words(said);
  const d = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const ok = a.map(() => false); let i = 0, j = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { ok[i++] = true; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
  return T.map((w, k) => ({ w, ok: ok[k] }));
}
function fixCard(fix, done) {
  const f = el('div', 'fix');
  if (fix.said) f.append(el('span', 'en no', fix.said));
  f.append(el('span', 'en yes', fix.better)); if (fix.why) f.append(el('p', '', fix.why));
  const res = el('div', 'res');
  const b = btn('قولها صح بصوتك', async () => {
    if (busy && !rec) return; unlock(); audioCtx(); setLive(false); if (!rec) res.textContent = '';
    if (rec && !b.classList.contains('rec')) return;
    let t; const was = b.textContent; if (!rec) b.textContent = 'بسمعك… اضغط لما تخلص';
    try { t = await listen(b, 'en'); } catch (e) { toast(errText(e)); t = null; } finally { if (!rec) b.textContent = was; }
    if (t === null) return; if (!t) return toast('ما سمعتش صوتك. جرّب تاني.');
    const r = compare(fix.better, t); res.textContent = '';
    r.forEach(x => { res.append(el('span', x.ok ? 'g' : 'w', x.w), ' '); });
    const n = r.filter(x => !x.ok).length; spoke(); done && done(n / r.length <= .15); const p = el('p', '', n ? 'الكلام الأحمر ما اتسمعش صح. اسمعها وعيدها.' : 'ممتاز، قلتها صح!'); p.dir = 'auto'; res.append(p);
  });
  const hear = btn('اسمعها', () => { unlock(); speak(fix.better); });
  const row = el('div'); row.append(b, ' ', hear); f.append(row, res); return f;
}

/* one mistake at a time: hear it, say it right, go on */
function review() {
  const list = dueFixes(); let i = 0, good = 0;
  const show = () => sheet('راجع أخطاءك', B => {
    if (i >= list.length) {
      B.append(el('h3', '', good ? `قلت ${good} من ${list.length} صح` : 'خلصت المراجعة'), el('p', 'sub', 'اللي قلته صح هيرجعلك بعد كام يوم عشان يثبت، واللي لسه هيرجعلك المرة الجاية.'), btn('يلا محادثة', () => { $('dlg').close(); start('talk'); }, 'btn pri')); return;
    }
    const f = list[i]; let told = false;
    B.append(el('p', 'sub', `${i + 1} من ${list.length}`));
    B.append(fixCard(f, ok => {
      if (!ok || told) return; told = true; good++; next.textContent = 'اللي بعدها'; next.className = 'btn pri';
      f.ok++; if (f.ok > GAP.length - 1) st.fixes = st.fixes.filter(x => x !== f); else f.due = today() + GAP[f.ok - 1]; save();
    }));
    const next = btn('عدّيها', () => { stopVoice(); if (rec) rec.stop('cancel'); i++; show(); }, 'btn'), e = el('div', 'end'); e.append(next); B.append(e);
  });
  show();
}
/* ---------- screens ---------- */
function rich(text, into) {   // small, safe markdown: builds elements, never HTML from the model
  const inline = (s, p) => s.split(/(\*\*[^*]+\*\*)/).forEach(x => p.append(/^\*\*.+\*\*$/.test(x) ? el('b', '', x.slice(2, -2)) : x));
  let list = null, pre = null;
  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) { pre = pre ? null : into.appendChild(el('pre')); list = null; continue; }
    if (pre) { pre.append(line + '\n'); continue; }
    const li = line.match(/^\s*(?:([-*•])|(\d+)[.)])\s+(.*)/);
    if (li) { const tag = li[1] ? 'UL' : 'OL'; if (!list || list.tagName !== tag) { list = el(tag); list.dir = 'auto'; if (li[2]) list.start = +li[2]; into.append(list); } const x = el('li'); x.dir = 'auto'; inline(li[3], x); list.append(x); continue; }
    if (!line.trim()) continue; list = null;   // a blank line inside a list keeps the list
    const p = el('p'); p.dir = 'auto'; const h = line.match(/^#{1,4}\s+(.*)/); inline(h ? '**' + h[1].replace(/\*/g, '') + '**' : line, p); into.append(p);
  }
}
function bubble(m) {
  const assist = chat.mode === 'assist', w = el('div', 'm ' + m.role + (assist && m.role === 'ai' ? ' rich' : '')), b = el('div', 'b'); b.dir = 'auto';
  if (assist && m.role === 'ai') rich(m.text, b); else b.textContent = m.text;
  w.append(b);
  if (m.role === 'ai') {
    const a = el('div', 'acts');
    const say = btn('▶ اسمع', () => { unlock(); if (say.classList.contains('on')) { setLive(false); stopVoice(); status('جاهز'); } else speak(m.text, say); }, 'say'); a.append(say);
    if (assist) a.append(btn('نسخ', () => navigator.clipboard.writeText(m.text).then(() => toast('اتنسخ'), () => toast('مش قادر أنسخ من المتصفح ده'))));
    else {
      const tr = el('div', 'tr'); tr.dir = 'auto'; tr.hidden = !m.open; tr.textContent = m.ar || '';
      const t = btn('ترجمة', async () => {
        if (m.ar) { m.open = !m.open; tr.hidden = !m.open; return; }
        t.disabled = true; try { m.ar = (await brain({ task: 'translate', text: m.text })).text; m.open = true; tr.textContent = m.ar; tr.hidden = false; save(); } catch (e) { toast(errText(e)); } t.disabled = false;
      }); a.append(t); w.append(tr);
    }
    w.append(a);
  } else if (m.fix) w.append(fixCard(m.fix));
  return w;
}
function render(err) {
  const M = $('main'); M.textContent = ''; $('foot').hidden = !chat;
  if (!chat) return home(M);
  $('bReport').hidden = $('bLang').hidden = false; $('bReport').hidden = chat.mode === 'assist';
  if (chat.mode === 'assist' && !chat.msgs.length) M.append(el('h1', '', 'أساعدك في إيه؟'), el('p', 'sub', 'اكتب أو اتكلم، بالعربي أو بالإنجليزي. ما بيدخلش على النت، فراجع الأخبار والأسعار من مصدرها.'));
  chat.msgs.forEach(m => M.append(bubble(m)));
  if (busy) { const w = el('div', 'm ai'), b = el('div', 'b think'); b.append(el('i'), el('i'), el('i')); w.append(b); M.append(w); }
  if (err) { const x = el('div', 'err'); x.append(el('p', '', errText(err)), err.kind === 'code' ? btn('افتح الإعدادات', settings, 'btn') : /share|quota/.test(err.kind) && st.set.brain === 'server' ? btn('كمّل من غير حد', () => getPhone(x), 'btn pri') : btn('جرّب تاني', () => { unlock(); reply(); }, 'btn')); M.append(x); }
  M.scrollTop = M.scrollHeight;
}
/* the learner's allowance is used up: offer the brain that has no limit, in the same place */
async function getPhone(box) {
  unlock(); box.textContent = ''; const t = el('p', '', ''), e = el('div', 'end'); box.append(t, e);
  t.textContent = 'هينزل مخ صغير على موبايلك: حوالي 507 ميجا مرة واحدة، والأحسن واي فاي. بعدها الكلام من غير حد يومي، بس أبطأ وتصحيحه أضعف. ممكن ما يشتغلش على الموبايلات الضعيفة.';
  const go = btn('نزّله', async () => {
    e.textContent = '';
    try { await phoneLoad(p => { t.textContent = p < 100 ? `بينزّل المخ… ${p}% · سيب الصفحة مفتوحة` : 'بيشغّله… ممكن ياخد دقيقة'; }); lbFlag('ok'); st.set.brain = 'backup'; save(); if (chat && !busy) reply(); }
    catch (x) { console.warn('phone brain', x); t.textContent = 'ما اشتغلش على الموبايل ده. ارجع بكرة لما الردود تتجدد.'; }
  }, 'btn pri'); e.append(go, btn('مش دلوقتي', () => { chat = null; render(); }, 'btn'));
}
function seg(val, opts, on) { const s = el('div', 'seg'); opts.forEach(([v, t]) => { const b = btn(t, () => { [...s.children].forEach(x => x.setAttribute('aria-pressed', x === b)); on(v); }); b.setAttribute('aria-pressed', v === val); s.append(b); }); return s; }
const LV = [['a', 'مبتدئ A1–A2'], ['b', 'متوسط B1–B2'], ['c', 'متقدم C1']];
function today_() {
  const d = dayNow(), n = Math.min(d.n, GOAL), w = el('div', 'goal'), bar = el('div', 'bar'), fill = el('i'); fill.style.width = n / GOAL * 100 + '%'; bar.append(fill);
  w.append(el('p', '', d.n >= GOAL ? `هدف النهارده تم: ${d.n} جملة بصوتك` + (d.run > 1 ? ` · ${d.run} أيام ورا بعض` : '') : `هدف النهارده: ${d.n} من ${GOAL} جمل بصوتك`), bar);
  const k = dueFixes().length; if (k) w.append(btn(`راجع أخطاءك (${k})`, review, 'btn')); return w;
}
function home(M) {
  M.append(el('h1', '', 'يلا نتكلم إنجليزي'), el('p', 'sub', 'اتكلم بصوتك، وهو يرد عليك ويصلّح أهم غلطة.'), today_(), el('p', 'lbl', 'مستواك في الكلام'), seg(st.set.level, LV, v => { st.set.level = v; save(); }));
  const g = el('div', 'modes');
  Object.entries(MODES).forEach(([k, [t, d]]) => { const b = btn('', () => { unlock(); start(k); }, 'mode' + (k === 'talk' ? ' main' : '')); b.append(el('b', '', t), el('span', '', d)); g.append(b); });
  if (st.set.say[0] !== 'p' && !st.set.seen) {
    const c = el('div', 'nat'), note = el('p', 'sub'); note.setAttribute('role', 'status');
    const quick = btn('نزّل الصوت الجديد', async () => { quick.disabled = true; const ok = await setVoice('p:qIxlZ7Ei8KvWlyQH', note); quick.disabled = false; if (ok && !chat) render(); }, 'btn pri');
    const go = btn('لأ، سيب الصوت الحالي', () => { st.set.seen = true; save(); render(); }, 'btn');
    const w = el('div', 'end'); w.append(quick, go);
    c.append(el('b', '', 'جديد: صوت طبيعي من غير حد يومي'), el('p', 'sub', 'بينزل مرة واحدة (حوالي 70 ميجا، الأحسن واي فاي) وبعدها بيشتغل على موبايلك نفسه. في الإعدادات 10 أصوات تختار منهم.'), w, note); M.append(c);
  }
  M.append(g, el('p', 'sub foot', 'صوتك وكلامك بيتبعتوا لخدمة ذكاء اصطناعي عشان ترد عليك. ما تقولش كلمات سر ولا بيانات شخصية ليك أو لحد غيرك.'));
}

/* ---------- sheets ---------- */
function sheet(title, fill) { $('dTitle').textContent = title; const B = $('dBody'); B.textContent = ''; fill(B); if (!$('dlg').open) $('dlg').showModal(); $('dlg').scrollTop = 0; }
const row = (label, small, ctl) => { const r = el('label', 'row'), l = el('span', '', label); if (small) l.append(el('small', '', small)); r.append(l, ctl); return r; };
function settings() {
  sheet('الإعدادات', B => {
    const put = (k, v) => { st.set[k] = v; save(); };
    const check = k => { const c = el('input'); c.type = 'checkbox'; c.checked = st.set[k]; c.onchange = () => put(k, c.checked); return c; };
    B.append(el('p', 'lbl', 'سرعة الصوت'), seg(st.set.speed, [[.8, 'بطيء'], [1, 'عادي'], [1.2, 'سريع']], v => put('speed', v)));
    B.append(row('اقرا الرد بصوت', '', check('auto')));
    const v = el('select'), note = el('p', 'sub'); note.setAttribute('role', 'status');
    const group = (t, list) => { const g = el('optgroup'); g.label = t; list.forEach(([k, n]) => g.append(new Option(n, k))); v.append(g); };
    group('الأحسن · على الموبايل ومن غير حد يومي', Object.entries(PHON).map(([k, n]) => ['p:' + k, n]));
    group('سريع من السيرفر · له حصة يومية', Object.entries(CLOUD).map(([k, n]) => ['c:' + k, n]));
    group('سانتا ومجموعته · تحميل كبير وبطيء', Object.entries(NAT).map(([k, n]) => ['n:' + k, n]));
    group('صوت الجهاز', [['d:', 'تلقائي'], ...enVoices().map(x => ['d:' + x.voiceURI, x.name])]);
    v.value = st.set.say; if (v.selectedIndex < 0) v.value = 'd:';
    v.onchange = async () => { await setVoice(v.value, note); v.value = st.set.say; };
    B.append(row('صوت المدرس', 'المجموعة الأولى بتنزل مرة واحدة، حوالي 70 ميجا', v), note);
    const br = el('select'), bn = el('p', 'sub'); bn.setAttribute('role', 'status');
    [['server', 'السيرفر بس'], ['backup', 'السيرفر، ولما يخلص الموبايل'], ['phone', 'الموبايل دايمًا · من غير حد']].forEach(([k, n]) => br.append(new Option(n, k))); br.value = st.set.brain;
    br.onchange = async () => {
      const v = br.value; if (v === 'server') { put('brain', v); bn.textContent = ''; return; }
      br.disabled = true; bn.textContent = 'بيحضّر…';
      try { await phoneLoad(p => { bn.textContent = p < 100 ? `بينزّل المخ… ${p}% · سيب الصفحة مفتوحة` : 'بيشغّله… ممكن ياخد دقيقة'; }); lbFlag('ok'); put('brain', v); spent.told = false; bn.textContent = 'جاهز.'; }
      catch (e) { console.warn('phone brain', e); br.value = st.set.brain; bn.textContent = 'ما اشتغلش على الموبايل ده. المنصة هتفضل على السيرفر.'; } br.disabled = false;
    };
    B.append(row('المخ', 'مخ الموبايل بينزل مرة واحدة، حوالي 507 ميجا، والأحسن واي فاي', br), bn);
    const out = el('p', 'sub'); out.setAttribute('role', 'status');
    const chk = btn('افحص الصوت والسرعة', async () => {
      unlock(); chk.disabled = true; out.textContent = 'بيفحص…'; const sec = x => (x / 1000).toFixed(1) + ' ث';
      try {
        const t = Date.now(), r = await brain({ mode: 'talk', level: st.set.level, messages: [{ role: 'me', text: 'I am happy today.' }] }), ai = Date.now() - t; wait.ms = 0; wait.via = '';
        out.textContent = 'الرد: ' + sec(ai) + ' · بيجرّب الصوت…'; await speak(r.text);
        out.textContent = `الرد: ${sec(ai)} · أول صوت بعده: ${wait.ms ? sec(wait.ms) + ' من ' + wait.via : 'ما اشتغلش'} · ${(r.model || '').split('/').pop()}`;
      } catch (e) { out.textContent = errText(e); } chk.disabled = false;
    }, 'btn'); B.append(chk, out);
    const c = el('input'); c.type = 'password'; c.autocomplete = 'off'; c.dir = 'ltr'; c.value = st.set.code; c.onchange = () => put('code', c.value.trim()); B.append(row('كود الدخول', 'سيبه فاضي لو مفيش كود', c));
    B.append(el('p', 'sub', 'محادثاتك محفوظة على الجهاز ده بس. كلامك بيتبعت لسيرفر الذكاء الاصطناعي عشان يرد، فما تكتبش كلمات سر أو بيانات بنوك.'));
    const e = el('div', 'end');
    e.append(btn('نزّل محادثاتي', () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(st.chats, null, 1)], { type: 'application/json' })); a.download = 'robinho-ai-chats.json'; a.click(); }, 'btn'));
    const del = btn('امسح محادثاتي وأخطائي', () => { if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = 'متأكد؟ اضغط تاني للمسح'; return; } leave(); st.chats = []; st.fixes = []; chat = null; save(); render(); $('dlg').close(); toast('المحادثات والأخطاء اتمسحت'); }, 'btn del'); e.append(del);
    const a = el('a', '', 'موقع تعلم الإنجليزية مع Mr. Robinho'); a.href = '../'; a.style.cssText = 'color:var(--gold);display:block;margin-top:18px'; B.append(e, a);
  });
}
function history() {
  sheet('محادثاتي', B => {
    B.append(btn('محادثة جديدة', () => { leave(); chat = null; render(); $('dlg').close(); }, 'btn pri'));
    if (!st.chats.length) B.append(el('p', 'sub', 'لسه مفيش محادثات محفوظة.'));
    st.chats.forEach(c => {
      const r = el('div', 'hrow'), first = c.msgs.find(m => m.role === 'me');
      const o = btn('', () => { leave(); chat = c; setLang(c.mode === 'assist' ? 'ar' : 'en'); render(); $('dlg').close(); }, 'o'), b = el('b', '', first ? first.text : MODES[c.mode][0]); b.dir = 'auto';
      o.append(b, el('small', '', MODES[c.mode][0] + ' · ' + new Date(c.ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' })));
      const x = btn('مسح', () => { if (!x.dataset.sure) { x.dataset.sure = 1; x.textContent = 'متأكد؟'; return; } st.chats = st.chats.filter(y => y !== c); if (chat === c) { leave(); chat = null; render(); } save(); history(); }, 'btn del');
      r.append(o, x); B.append(r);
    });
  });
}
async function report() {
  const mine = chat.msgs.filter(m => m.role === 'me').length;
  if (mine < 3) return toast('اتكلم 3 مرات على الأقل الأول، عشان التقرير يبقى له معنى.');
  if (busy) return; leave(); const c = chat;
  if (!c.report) {
    sheet('تقرير المحادثة', B => B.append(el('p', 'sub', 'بيراجع كلامك… ثواني.')));
    try { c.report = (await brain({ task: 'report', mode: c.mode, messages: c.msgs })).report; c.report.mistakes.forEach(addFix); keep(); } catch (e) { $('dlg').close(); return toast(errText(e)); }
  }
  if (!$('dlg').open || c !== chat) return; const r = c.report;
  sheet('تقرير المحادثة', B => {
    const s = el('div', 'score'); [['القواعد', r.grammar], ['المفردات', r.vocab], ['الاسترسال', r.flow]].forEach(([t, n]) => { const d = el('div', '', t); d.prepend(el('b', '', n + '/10')); s.append(d); }); B.append(s);
    B.append(el('p', 'sub', (r.level ? 'مستوى تقريبي في المحادثة دي: ' + r.level + '. ' : '') + 'التقييم على الكلام المكتوب، مش على النطق.'));
    if (r.good) B.append(el('h3', '', 'اللي عملته كويس'), el('p', '', r.good));
    if (r.mistakes.length) { B.append(el('h3', '', 'صلّح دول')); r.mistakes.forEach(m => B.append(fixCard(m))); }
    if (r.phrases.length) { B.append(el('h3', '', 'تعبيرات أحسن')); r.phrases.forEach(p => { const d = el('div', 'ph'); d.append(el('b', '', p.en), el('span', '', p.ar)); B.append(d); }); }
    if (r.next) B.append(el('h3', '', 'المرة الجاية'), el('p', '', r.next));
  });
}

/* ---------- test answers (?mock=1) ---------- */
async function mock(b) {
  await new Promise(r => setTimeout(r, 400));
  if (b.task === 'translate') return { text: 'أهلًا! يومك كان عامل إيه؟' };
  if (b.task === 'report') return { report: { grammar: 6, vocab: 7, flow: 7, level: 'B1', good: 'جاوبت على كل الأسئلة بجمل كاملة.', mistakes: [{ said: 'Yesterday I go', better: 'Yesterday I went to the beach.', why: 'الماضي من go هو went.' }], phrases: [{ en: 'I had a blast', ar: 'انبسطت جدًا' }], next: 'احكي قصة قصيرة بالماضي.' } };
  if (b.mode === 'assist') return { text: 'دي **نسخة تجريبية**:\n\n- Dear guest,\n- We are sorry <b>x</b>' };
  const n = b.messages.filter(m => m.role === 'me').length;
  return { text: n ? 'That sounds lovely! What did you enjoy most about it?' : "Hi there! I'm Mr. Robinho. How was your day?", fix: n === 1 ? { said: 'Yesterday I go to the beach', better: 'Yesterday I went to the beach with my friend.', why: 'الكلام عن إمبارح، فبنستخدم الماضي: went.' } : null };
}

/* ---------- wiring ---------- */
$('bMic').onclick = talk;
$('bLive').onclick = () => { unlock(); audioCtx(); if (live) { setLive(false); if (rec) rec.stop('cancel'); stopVoice(); status('جاهز'); } else { setLive(true); if (!busy && !rec) talk(); } };
$('bLang').onclick = () => setLang(micLang === 'en' ? 'ar' : 'en');
$('bReport').onclick = report; $('bSet').onclick = settings; $('bHist').onclick = history;
$('dClose').onclick = () => $('dlg').close(); $('dlg').onclick = e => { if (e.target === $('dlg')) $('dlg').close(); };
$('dlg').addEventListener('close', () => { if (rec && !$('bMic').classList.contains('rec')) rec.stop('cancel'); if (!chat) render(); });
const inp = $('inp'); const grow = () => { inp.style.height = 'auto'; inp.style.height = inp.scrollHeight + 2 + 'px'; };
inp.oninput = grow;
inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(pointer:fine)').matches) { e.preventDefault(); $('form').requestSubmit(); } };
$('form').onsubmit = e => { e.preventDefault(); if (busy) return; unlock(); if (rec) rec.stop('cancel'); const t = inp.value; if (!t.trim()) return; inp.value = ''; grow(); send(t); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (rec) rec.stop('cancel'); setLive(false); } });   // never listen in the background
if (synth) { synth.getVoices(); synth.onvoiceschanged = () => {}; }
const back = m => { st.set.say = 'c:orion'; save(); flag('no'); toast(m); };
if (/[np]/.test(st.set.say[0]) && flag() === 'init') {   // the phone closed the page while the voice was starting
  if (st.set.say[0] === 'p' && !st.set.cpu) { st.set.cpu = true; save(); flag('no'); } else back('الصوت كان تقيل على الموبايل وقفل الصفحة، فحوّلتك لصوت السيرفر.');
}
if (st.set.say[0] === 'n') natLoad().catch(() => {}); else if (st.set.say[0] === 'p') phLoad().catch(() => {});
if (st.set.brain !== 'server' && lbFlag() === 'init') {   // the phone closed the page while its brain was starting: first free some memory, then give up
  lbFlag('no'); if (st.set.say[0] === 'p' || st.set.say[0] === 'n') { st.set.say = 'd:'; toast('الموبايل ما استحملش المخ والصوت مع بعض، فرجّعت صوت الجهاز.'); } else { st.set.brain = 'server'; toast('مخ الموبايل كان تقيل وقفل الصفحة، فرجعت للسيرفر بس.'); } save();
}
if (new URLSearchParams(location.search).has('owner')) { st.set.owner = true; save(); toast('الجهاز ده اتسجل كجهاز المالك: من غير حد الـ 30 رد.'); }
route('playback');
render();
