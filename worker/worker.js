/*
  Mr. Robinho — AI tutor proxy (Cloudflare Worker)
  The Gemini key is stored as a secret named GEMINI_API_KEY in Cloudflare, never in the website.
  Only the academy website may use it, and each visitor has a request limit.
  v4: speech recognition /stt (Workers AI Whisper large-v3-turbo, about 200 free minutes a day), the fast model first
      with a time limit per model, so a slow model can no longer keep a learner waiting.
  v2: faster answers (no "thinking" pause), natural voice endpoint /tts (Workers AI Deepgram Aura, free daily allowance),
      a free backup model when Gemini is busy,
      and a daily keep-alive ping so the free Supabase database does not go to sleep.
*/

import { partner, groqStt } from './partner.js';
import { plan } from './plan.js';
import { hear } from './hear.js';

const ALLOWED_ORIGINS = [
  'https://robinhoreus11-web.github.io',
];
const LIMIT_PER_IP = 40;            // requests per visitor...
const WINDOW_MS = 10 * 60 * 1000;   // ...every 10 minutes
const MAX_BODY = 4_500_000;         // about 4.5 MB (enough for a short voice recording)
const MAX_TURNS = 60;

const STT_LIMIT = 90;               // recognitions per visitor every 10 minutes
const STT_MAX_B64 = 2_800_000;      // about 60 seconds of 16 kHz mono WAV, base64
const STT_MODEL = '@cf/openai/whisper-large-v3-turbo';
const MODEL_TIMEOUT_MS = 15000;     // give up on one model after this and try the next
const TTS_LIMIT = 120;              // voice requests per visitor every 10 minutes
const TTS_MAX_CHARS = 1500;
const TTS_MODEL = '@cf/deepgram/aura-1';   // natural voice (MeloTTS was retired by Cloudflare on 2026-11-20)
const TTS_SPEAKER = 'asteria';
const TTS_SPEAKERS = ['asteria', 'luna', 'stella', 'athena', 'hera', 'orion', 'arcas', 'perseus', 'angus', 'orpheus', 'helios', 'zeus'];
const SUPABASE_URL = 'https://pjwtwuuvilqkybgzzvod.supabase.co';
const SUPABASE_PUBLIC_KEY = 'sb_publishable_Z8U9SBJiEk29cdy_eFI6Ww_VLPt8E2R'; // public key, safe to keep here

const GLOBAL_LIMIT = 900;           // all visitors together, every 10 minutes, per server (protects the free daily allowance)
const globalHits = [];
const hits = new Map();             // best-effort limit per Cloudflare server
const ttsHits = new Map();
const sttHits = new Map();
const partnerHits = new Map(), partnerDay = new Map(), paperHits = new Map();
const hearHits = new Map();
const HEAR_LIMIT = 60;              // My Day: one recording is one request, plus one for every change of language
const PAPER_LIMIT = 10;             // photos of handwriting per visitor every 10 minutes
const PARTNER_DAY = 200;            // and per day from one address (a whole hotel may share one); the page itself allows 30 per device
const PARTNER_LIMIT = 60;           // Mr. Robinho AI messages per visitor every 10 minutes
let MODEL = null;                   // cached working model
let MODEL_LIST = null, MODEL_LIST_AT = 0;
const BACKUP_MODEL = '@cf/google/gemma-4-26b-a4b-it';   // free Workers AI model, used only when Gemini is busy or down

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}
const json = (obj, status, origin) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...cors(origin) } });

function limited(ip, map = hits, max = LIMIT_PER_IP) {
  const now = Date.now();
  const list = (map.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (list.length >= max) { map.set(ip, list); return true; }
  list.push(now); map.set(ip, list);
  if (map.size > 5000) map.clear();
  return false;
}
// Workers AI gives a fresh free allowance every day at 00:00 UTC
function secsToUtcMidnight() { const n = new Date(); return Math.max(60, Math.ceil((Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + 1) - n.getTime()) / 1000)); }
function globalBusy() {
  const now = Date.now();
  while (globalHits.length && now - globalHits[0] > WINDOW_MS) globalHits.shift();
  if (globalHits.length >= GLOBAL_LIMIT) return true;
  globalHits.push(now); return false;
}
// read the request body but stop as soon as it is larger than allowed (does not buffer huge uploads)
async function readLimited(request, max) {
  const len = Number(request.headers.get('Content-Length') || 0);
  if (len > max) return null;
  if (!request.body) return '';
  const reader = request.body.getReader(); const chunks = []; let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > max) { try { await reader.cancel(); } catch (e) {} return null; }
    chunks.push(value);
  }
  const all = new Uint8Array(total); let o = 0; for (const c of chunks) { all.set(c, o); o += c.length; }
  return new TextDecoder().decode(all);
}
async function sha(text) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }

async function tts(request, env, origin, ctx) {
  if (!env.AI) return json({ error: 'Voice is not enabled on the server yet.' }, 501, origin);
  const rawTts = await readLimited(request, 8000);
  if (rawTts === null) return json({ error: 'Request too large.' }, 413, origin);
  let body; try { body = JSON.parse(rawTts); } catch (e) { return json({ error: 'Bad request.' }, 400, origin); }
  if (!body || typeof body !== 'object') return json({ error: 'Bad request.' }, 400, origin);
  const text = String(body.text || '').replace(/\s+/g, ' ').trim().slice(0, TTS_MAX_CHARS);
  if (!text) return json({ error: 'Bad request.' }, 400, origin);
  const speaker = TTS_SPEAKERS.includes(body.voice) ? body.voice : TTS_SPEAKER;
  const cacheKey = new Request('https://tts.cache/' + (await sha(TTS_MODEL + '|' + speaker + '|' + text)));
  const cache = caches.default;
  const hit = await cache.match(cacheKey);
  if (hit) { const h = new Headers(hit.headers); Object.entries(cors(origin)).forEach(([k, v]) => h.set(k, v)); return new Response(hit.body, { headers: h }); }
  const ip = request.headers.get('CF-Connecting-IP') || 'x';
  if (globalBusy() || limited(ip, ttsHits, TTS_LIMIT)) return json({ error: 'Too many voice requests. Please wait a few minutes.', retry: 90 }, 429, origin);
  let bytes;
  try {
    const r = await env.AI.run(TTS_MODEL, { text, speaker, encoding: 'mp3' }, { returnRawResponse: true });
    if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + (await r.text()).slice(0, 80));
    bytes = new Uint8Array(await r.arrayBuffer());
  } catch (e) {
    const m = String(e && e.message || e);
    if (/4006|neuron|daily free|allocation|quota/i.test(m)) return json({ error: 'Natural voice is resting until tomorrow.', retry: secsToUtcMidnight() }, 429, origin);
    return json({ error: 'Voice error: ' + m.slice(0, 120), retry: 0 }, 502, origin);
  }
  if (!bytes || bytes.length < 200) return json({ error: 'Voice error.' }, 502, origin);
  const headers = { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=31536000' };
  ctx && ctx.waitUntil(cache.put(cacheKey, new Response(bytes, { headers })));
  return new Response(bytes, { headers: { ...headers, ...cors(origin) } });
}

// speech to text: the browser sends a cleaned 16 kHz mono WAV as base64; Whisper writes down exactly what was said
// counts for the admin page (numbers only): public.ai_track in Supabase, never delays an answer
function track(ctx, kind) {
  if (!ctx || !kind) return;
  ctx.waitUntil(fetch(SUPABASE_URL + '/rest/v1/rpc/ai_track', { method: 'POST', headers: { apikey: SUPABASE_PUBLIC_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_kind: kind }) }).catch(() => {}));
}
const kindOf = m => { m = String(m || ''); return /^groq\//.test(m) ? (/120b/.test(m) ? 'groq_120b' : /20b/.test(m) ? 'groq_20b' : 'groq_qwen') : /^openrouter/.test(m) ? 'openrouter' : 'cloudflare'; };

const hearLang = l => (['ar', 'bn', 'hi'].includes(l) ? l : 'en');
async function stt(request, env, origin, ctx) {
  if (!env.AI) return json({ error: 'Speech recognition is not enabled on the server yet.' }, 501, origin);
  const raw = await readLimited(request, STT_MAX_B64 + 2000);
  if (raw === null) return json({ error: 'Recording too long.' }, 413, origin);
  let body; try { body = JSON.parse(raw); } catch (e) { return json({ error: 'Bad request.' }, 400, origin); }
  const audio = body && typeof body.audio === 'string' ? body.audio : '';
  if (audio.length < 2000 || !/^[A-Za-z0-9+/=]+$/.test(audio.slice(0, 400))) return json({ error: 'Bad request.' }, 400, origin);
  const ip = request.headers.get('CF-Connecting-IP') || 'x';
  if (globalBusy() || limited(ip, sttHits, STT_LIMIT)) return json({ error: 'Too many recordings. Please wait a few minutes.' }, 429, origin);
  // the site's exercises need only the text: Groq hears them first, so the Cloudflare allowance is kept for answers
  if (body.lite) { const t = await groqStt(audio, hearLang(body.lang), env); if (t !== null) { track(ctx, 'stt_groq'); return json({ text: t, words: [], model: 'groq/whisper' }, 200, origin); } }
  try {
    // a stuck model call must not keep the learner waiting: give up after 8 s (the browser then tries again)
    const r = await Promise.race([env.AI.run(STT_MODEL, { audio, task: 'transcribe', language: hearLang(body.lang) }), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 8000))]);
    const text = String((r && r.text) || '').replace(/\s+/g, ' ').trim();
    const words = [];
    for (const sg of (r && r.segments) || []) for (const w of sg.words || []) words.push([String(w.word || '').trim(), +w.start || 0, +w.end || 0]);
    track(ctx, 'stt');
    return json({ text, words: words.slice(0, 400), dur: r && r.transcription_info && r.transcription_info.duration, model: STT_MODEL }, 200, origin);
  } catch (e) {
    const m = String(e && e.message || e);
    const backup = await groqStt(audio, hearLang(body.lang), env);
    if (backup !== null) track(ctx, 'stt_groq');
    if (backup !== null) return json({ text: backup, words: [], model: 'groq/whisper-large-v3-turbo' }, 200, origin);
    if (/4006|neuron|daily free|allocation|quota/i.test(m)) return json({ error: 'Speech recognition is resting until tomorrow.', retry: secsToUtcMidnight() }, 429, origin);
    return json({ error: 'Speech error: ' + m.slice(0, 120), retry: 0 }, /limit|exceed|capacity/i.test(m) ? 429 : m === 'timeout' ? 504 : 502, origin);
  }
}

// When Gemini is busy, answer with a Workers AI model instead (text only; voice clips still need Gemini).
async function backupAnswer(env, contents, generationConfig) {
  if (!env.AI) return null;
  if (contents.some(c => (c.parts || []).some(p => !p.text))) return null;
  const messages = contents.map(c => ({ role: c.role === 'model' ? 'assistant' : 'user', content: (c.parts || []).map(p => p.text).join('\n') }));
  try {
    const r = await env.AI.run(BACKUP_MODEL, { messages, max_tokens: generationConfig.maxOutputTokens, temperature: generationConfig.temperature });
    const text = String((r && (r.response ?? r.choices?.[0]?.message?.content)) || '').trim();
    return text || null;
  } catch (e) { return null; }
}

async function pickModels(key, env) {
  // the light model always goes first (it answers a learner in 1–5 s); the last model that worked comes next
  const head = [...(env.GEMINI_MODEL ? [env.GEMINI_MODEL] : []), 'gemini-flash-lite-latest', ...(MODEL ? [MODEL] : [])];
  if (MODEL_LIST && Date.now() - MODEL_LIST_AT < 6 * 3600 * 1000) return [...new Set([...head, ...MODEL_LIST])];
  const list = [...head];
  list.push('gemini-flash-latest');
  try {
    const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=' + encodeURIComponent(key));
    if (r.ok) {
      const j = await r.json();
      const names = (j.models || [])
        .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
        .map(m => String(m.name || '').replace(/^models\//, ''))
        .filter(n => /gemini/i.test(n) && /flash/i.test(n) && !/image|tts|audio|live|embedding|thinking|exp/i.test(n));
      names.sort((a, b) => (/preview/.test(a) - /preview/.test(b)) || (/lite/.test(b) - /lite/.test(a)) || b.localeCompare(a, 'en', { numeric: true }));
      list.push(...names.slice(0, 4));
    }
  } catch (e) {}
  MODEL_LIST = [...new Set(list)]; MODEL_LIST_AT = Date.now();
  return MODEL_LIST;
}

// v19: "expression of the day" in the owner's own Telegram channel. Runs only when the owner has added
// TG_TOKEN (a secret, from @BotFather) and TG_CHAT (the channel, e.g. @robinho_english) in Cloudflare.
const SITE = 'https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/';
const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
async function postDaily(env) {
  if (!env.TG_TOKEN || !env.TG_CHAT) return;
  const L = await (await fetch(SITE + 'say/daily.json', { cf: { cacheTtl: 3600 } })).json();
  if (!Array.isArray(L) || !L.length) return;
  const day = Math.floor((Date.now() + 4 * 3600e3) / 864e5);          // the same day number as the admin tool (Muscat time)
  const x = L[day % L.length];
  const text = `🗣️ <b>تعبير اليوم</b>\n\n<b>${escH(x.en)}</b>\nيعني: ${escH(x.ar)}\n\nمثال: <i>${escH(x.ex)}</i>\n\n🔊 اسمع النطق واتدرّب ببلاش:\n${SITE}say/${x.slug}.html`;
  await fetch(`https://api.telegram.org/bot${env.TG_TOKEN}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TG_CHAT, text, parse_mode: 'HTML', disable_web_page_preview: false }) });
}

export default {
  // daily keep-alive: a tiny read so the free database stays awake
  async scheduled(event, env, ctx) {
    ctx.waitUntil(fetch(SUPABASE_URL + '/rest/v1/rpc/ping', { method: 'POST', headers: { apikey: SUPABASE_PUBLIC_KEY, 'Content-Type': 'application/json' }, body: '{}' }).catch(() => {}));
    ctx.waitUntil(postDaily(env).catch(() => {}));
  },
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const allowed = ALLOWED_ORIGINS.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/') {
      return new Response('Mr. Robinho AI tutor is running ✅', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    if (!allowed) return new Response('Forbidden', { status: 403 });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method === 'POST' && url.pathname === '/tts') return tts(request, env, origin, ctx);
    if (request.method === 'POST' && url.pathname === '/stt') return stt(request, env, origin, ctx);
    if (request.method === 'POST' && url.pathname === '/hear') {   // My Day: words with their times, see hear.js
      if (globalBusy() || limited(request.headers.get('CF-Connecting-IP') || 'x', hearHits, HEAR_LIMIT)) return json({ error: 'slow' }, 429, origin);
      const rawH = await readLimited(request, STT_MAX_B64 + 2000);
      if (rawH === null) return json({ error: 'big' }, 413, origin);
      const r = await hear(rawH, env, secsToUtcMidnight);
      track(ctx, r.status === 200 ? (/^groq/.test(r.body.model) ? 'stt_groq' : 'stt') : r.body.error === 'quota' ? 'quota' : '');
      return json(r.body, r.status, origin);
    }
    if (request.method === 'POST' && url.pathname === '/partner') {   // Mr. Robinho AI (/ai/ page), see partner.js
      if (globalBusy() || limited(request.headers.get('CF-Connecting-IP') || 'x', partnerHits, PARTNER_LIMIT)) return json({ error: 'slow' }, 429, origin);
      const dayKey = new Date().toISOString().slice(0, 10) + '|' + (request.headers.get('CF-Connecting-IP') || 'x'), dayN = (partnerDay.get(dayKey) || 0) + 1;
      if (partnerDay.size > 5000) partnerDay.clear();
      partnerDay.set(dayKey, dayN); if (dayN > PARTNER_DAY) return json({ error: 'quota', retry: secsToUtcMidnight() }, 429, origin);
      const rawP = await readLimited(request, 200_000);
      if (rawP === null) return json({ error: 'bad' }, 413, origin);
      const r = await partner(rawP, env, secsToUtcMidnight);
      track(ctx, r.body.cached ? '' : r.status === 200 ? kindOf(r.body.model) : r.body.error === 'quota' ? 'quota' : '');
      return json(r.body, r.status, origin);
    }
    if (request.method === 'POST' && url.pathname === '/plan') {   // Robinho Hour (#hour), see plan.js; it shares the limits of /partner
      const ipP = request.headers.get('CF-Connecting-IP') || 'x';
      if (globalBusy() || limited(ipP, partnerHits, PARTNER_LIMIT)) return json({ error: 'slow' }, 429, origin);
      const dayKey = new Date().toISOString().slice(0, 10) + '|' + ipP, dayN = (partnerDay.get(dayKey) || 0) + 1;
      if (partnerDay.size > 5000) partnerDay.clear();
      partnerDay.set(dayKey, dayN); if (dayN > PARTNER_DAY) return json({ error: 'quota', retry: secsToUtcMidnight() }, 429, origin);
      const photo = Number(request.headers.get('Content-Length') || 0) > 120_000;      // the page makes the photo small before it sends it
      if (photo && limited(ipP, paperHits, PAPER_LIMIT)) return json({ error: 'slow' }, 429, origin);
      const rawP = await readLimited(request, 2_400_000);
      if (rawP === null) return json({ error: 'big' }, 413, origin);
      const r = await plan(rawP, env, secsToUtcMidnight);
      track(ctx, r.status === 200 ? kindOf(r.body.model) : r.body.error === 'quota' ? 'quota' : '');
      return json(r.body, r.status, origin);
    }
    if (request.method !== 'POST' || url.pathname !== '/chat') return json({ error: 'Not found' }, 404, origin);

    const key = env.GEMINI_API_KEY;
    if (!key) return json({ error: 'The GEMINI_API_KEY secret is missing in Cloudflare.' }, 500, origin);

    const ip = request.headers.get('CF-Connecting-IP') || 'x';
    if (globalBusy() || limited(ip)) return json({ error: 'Too many requests. Please wait a few minutes.' }, 429, origin);

    const raw = await readLimited(request, MAX_BODY);
    if (raw === null) return json({ error: 'Request too large.' }, 413, origin);
    let body;
    try { body = JSON.parse(raw); } catch (e) { return json({ error: 'Bad request.' }, 400, origin); }
    const contents = Array.isArray(body.contents) ? body.contents.slice(-MAX_TURNS) : null;
    if (!contents || !contents.length || contents.some(c => !c || !Array.isArray(c.parts))) return json({ error: 'Bad request.' }, 400, origin);
    const t = Number(body.generationConfig && body.generationConfig.temperature);
    const generationConfig = { temperature: isFinite(t) ? Math.min(Math.max(t, 0), 1.2) : 0.65, maxOutputTokens: 2048 };

    let lastErr = '';
    for (const model of await pickModels(key, env)) {
      const call = async cfg => {
        const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), MODEL_TIMEOUT_MS);
        try {
          return await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(key), {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ac.signal,
            body: JSON.stringify({ contents, generationConfig: cfg }),
          });
        } catch (e) { return null; } finally { clearTimeout(tm); }
      };
      // answer straight away without a long "thinking" pause; fall back if a model does not accept the setting
      let r = await call({ ...generationConfig, thinkingConfig: { thinkingBudget: 0 } });
      if (r && r.status === 400) r = await call(generationConfig);   // some models refuse the setting: ask again without it
      if (!r) { lastErr = 'busy'; continue; }                       // too slow or unreachable: the next model is usually quick
      if (r.ok) {
        const j = await r.json();
        const parts = j.candidates?.[0]?.content?.parts || [];
        const text = parts.filter(p => p.text && !p.thought).map(p => p.text).join('').trim();
        if (text) { MODEL = model; return json({ text, model }, 200, origin); }
        lastErr = 'Empty answer';
        continue;
      }
      if (r.status === 429) { lastErr = 'busy'; continue; }   // try the next model, it has its own allowance
      try { const e = await r.json(); lastErr = e?.error?.message || ('HTTP ' + r.status); } catch (e) { lastErr = 'HTTP ' + r.status; }
    }
    const backup = await backupAnswer(env, contents, generationConfig);
    if (backup) return json({ text: backup, model: BACKUP_MODEL }, 200, origin);
    if (lastErr === 'busy') return json({ error: 'The tutor is busy right now. Please try again in a minute.' }, 429, origin);
    return json({ error: 'AI error: ' + String(lastErr).slice(0, 120) }, 502, origin);
  },
};
