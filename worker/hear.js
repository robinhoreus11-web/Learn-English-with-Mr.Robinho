// My Day (my-day/): a recording becomes words with their times. When no language is asked for, the model finds it, and
// speech in another language comes back as a gap that the page sends again on its own. Nothing is stored here.
import { resting } from './partner.js';
const MODEL = '@cf/openai/whisper-large-v3-turbo', GROQ = ['whisper-large-v3-turbo', 'whisper-large-v3'];
const LANGS = ['ar', 'en', 'bn', 'hi'], CODES = { arabic: 'ar', english: 'en', bengali: 'bn', hindi: 'hi' };
const late = ms => new Promise((_, no) => setTimeout(() => no(new Error('timeout')), ms));
// a line of the text: where it starts and ends, and how sure the model is of it (0 is best, below -0.5 is a guess)
const lines = list => (list || []).slice(0, 60).map(s => [+s.start || 0, +s.end || 0, Math.round(100 * (+s.avg_logprob || 0)) / 100, Math.round(100 * (+s.no_speech_prob || 0)) / 100, String(s.text || '').trim().slice(0, 40)]);
const sure = (g, least) => g.lines.length > 0 && g.lines.every(l => l[2] >= least);
const tidy = t => String(t || '').replace(/\s+/g, ' ').trim();

async function cloudflare(audio, lang, env) {
  const r = await Promise.race([env.AI.run(MODEL, { audio, task: 'transcribe', condition_on_previous_text: false, ...(lang ? { language: lang } : {}) }), late(12000)]);   // the first call after a quiet hour takes 8 seconds; an invented first line must not lead the rest astray
  const words = [];
  for (const s of (r && r.segments) || []) for (const w of s.words || []) words.push([String(w.word || ''), +w.start || 0, +w.end || 0, Math.round(100 * (w.probability ?? 1)) / 100]);   // a word keeps its leading space; the last number is how sure the model is
  return { text: tidy(r && r.text), words: words.slice(0, 400), lines: lines(r && r.segments), lang: String((r && r.transcription_info && r.transcription_info.language) || lang), model: 'cloudflare/whisper' };
}
async function groq(audio, lang, env, models = GROQ) {
  if (!env.GROQ_API_KEY) return null;
  for (const model of models) {
    if ((resting.get(model) || 0) > Date.now()) continue;
    try {
      const f = new FormData();
      f.append('file', new Blob([Uint8Array.from(atob(audio), c => c.charCodeAt(0))], { type: 'audio/wav' }), 'a.wav');
      f.append('model', model); if (lang) f.append('language', lang);
      f.append('response_format', 'verbose_json'); f.append('timestamp_granularities[]', 'word'); f.append('timestamp_granularities[]', 'segment');
      const r = await Promise.race([fetch('https://api.groq.com/openai/v1/audio/transcriptions', { method: 'POST', headers: { Authorization: 'Bearer ' + env.GROQ_API_KEY }, body: f }), late(6000)]);
      if (r.status === 429) resting.set(model, Date.now() + Math.min(Math.max(+r.headers.get('retry-after') || 60, 5), 3600) * 1000);
      if (!r.ok) continue;
      const j = await r.json(), l = String(j.language || '').toLowerCase();
      return { text: tidy(j.text), words: (j.words || []).slice(0, 400).map(w => [' ' + tidy(w.word), +w.start || 0, +w.end || 0]), lines: lines(j.segments), lang: CODES[l] || l || lang, model: 'groq/whisper' };
    } catch (e) { /* the next one */ }
  }
  return null;
}
/* returns { status, body } */
export async function hear(raw, env, secsLeft) {
  let b; try { b = JSON.parse(raw); } catch (e) { return { status: 400, body: { error: 'bad' } }; }
  const audio = b && typeof b.audio === 'string' ? b.audio : '', lang = LANGS.includes(b && b.lang) ? b.lang : '';
  if (audio.length < 2000 || !/^[A-Za-z0-9+/=]+$/.test(audio.slice(0, 400))) return { status: 400, body: { error: 'bad' } };
  // Groq answers in half a second, Cloudflare in 2 to 5. When a recording mixes languages Groq sometimes translates a part
  // instead of writing it, and then it is less sure of its lines (-0.4 to -1; a good answer is -0.03 to -0.2): Cloudflare hears those again.
  // fast 2 is a short piece in one language, where a lower number only means a difficult word; with fast 3 the page decides itself
  let guess = null;
  if (b.fast && lang !== 'bn') { guess = await groq(audio, lang, env); if (guess && (lang || b.fast === 3 || sure(guess, b.fast === 2 ? -0.6 : -0.2))) return { status: 200, body: guess }; }
  // the full model writes Bengali better than the light one
  if (lang === 'bn') { const g = await groq(audio, lang, env, ['whisper-large-v3']); if (g && g.text) return { status: 200, body: g }; }
  let why = 'off';
  if (env.AI) try { return { status: 200, body: await cloudflare(audio, lang, env) }; } catch (e) { why = String(e && e.message || e); }
  const g = guess || await groq(audio, lang, env); if (g) return { status: 200, body: g };
  if (/4006|neuron|daily free|allocation|quota/i.test(why)) return { status: 429, body: { error: 'quota', retry: secsLeft() } };
  return { status: /limit|exceed|capacity/i.test(why) ? 429 : 502, body: { error: 'down' } };
}
