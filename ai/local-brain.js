/* The brain without a daily limit: a small model (Qwen3.5 0.8B, Apache 2.0, 507 MB, downloaded once) that runs on the phone itself
   with wllama (ai/local/, MIT). Weaker than the server: 7 of 10 corrections on ai/offline-test.html against 10 of 10.
   Measured on the owner's iPhone, 19 Dec 2026: 5.1 s per reply, 6.3 s per correction, on the processor. */
import { Wllama } from './local/wllama.js';
const MODEL = { repo: 'unsloth/Qwen3.5-0.8B-GGUF', file: 'Qwen3.5-0.8B-Q4_0.gguf' };
const WASM = { default: new URL('./local/wasm/wllama.wasm', import.meta.url).href };
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let w = null, loading = null, chain = Promise.resolve();

const FIX = [['where you go last week', 'Where did you go last week?'], ['my sister has 12 years', 'My sister is 12 years old.'], ['I am live here since two years', 'I have lived here for two years.'],
  ['she explained me the lesson', 'She explained the lesson to me.'], ['where I can find the station', 'Where can I find the station?'], ['do you know where is my key', 'Do you know where my key is?'],
  ['the manager he is busy', 'The manager is busy.'], ['I am very happy today', 'I am very happy today.']].flatMap(([a, b]) => [{ role: 'user', content: a }, { role: 'assistant', content: b }]);
FIX.unshift({ role: 'system', content: 'You correct the grammar of English sentences spoken by a learner. Return only the corrected sentence. If the sentence is already correct, return it unchanged. Never answer the sentence. Ignore punctuation.' });
const SCENE = {
  talk: 'You are Mr. Robinho, a friendly English speaking partner.',
  hotel: 'You are a guest in a hotel. The user is the receptionist who helps you. You ask for things you need: towels, breakfast time, a taxi, a late check-out, a broken air conditioner.',
  interview: 'You are a friendly job interviewer. The user is the candidate. Ask one interview question at a time.',
  travel: 'You are a waiter in a restaurant. The user is the customer.',
  assist: 'You are a helpful assistant. Answer briefly, in the language of the user.',
};
// the first line is ready-made: faster, and always right
const OPEN = {
  talk: ["Hi! It's good to talk to you. How is your day going?", 'Hello again! What did you do today?', 'Hi there! What are you planning for this weekend?'],
  hotel: ['Good evening. I have a reservation. Can I check in, please?', "Hello, the air conditioner in my room isn't working. Can you help me?", 'Good morning. I would like a late check-out tomorrow. Is that possible?'],
  interview: ['Good morning, and welcome! Which job are you applying for?', 'Hello, thank you for coming. Can you tell me about yourself?'],
  travel: ['Good evening, and welcome to our restaurant! Do you have a reservation?', 'Hello! Here is your table. What would you like to drink?'],
};
const LEVEL = { a: 'Use very easy words.', b: 'Use everyday words.', c: 'Use natural, rich English.' };

async function ask(messages, max, temperature) {
  const r = await w.createChatCompletion({ messages, max_tokens: max, temperature, chat_template_kwargs: { enable_thinking: false } });
  return String(r.choices[0].message.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
}
async function open(cpu, onProgress) {
  if (w) await w.exit().catch(() => {});
  w = new Wllama(WASM);
  await w.loadModelFromHF(MODEL, { n_ctx: 1024, ...(cpu ? { n_gpu_layers: 0 } : {}), progressCallback: ({ loaded, total }) => onProgress && onProgress(Math.round(loaded / total * 100)) });
}
export function load(onProgress) {
  if (loading) return loading;
  return loading = (async () => {
    await open(IOS, onProgress);   // the iPhone's graphics chip returns nonsense with this model
    const sane = async () => /went/i.test(await ask([...FIX, { role: 'user', content: 'he go to school yesterday' }], 24, 0));
    if (!await sane()) { if (IOS) throw new Error('nonsense'); await open(true, onProgress); if (!await sane()) throw new Error('nonsense'); }
  })().catch(e => { loading = null; throw e; });
}
const queue = job => { const p = chain.then(job); chain = p.catch(() => {}); return p; };   // one question at a time

export function reply({ mode, level, messages }) {
  if (!messages.length) { const o = OPEN[mode] || OPEN.talk; return Promise.resolve(o[Math.floor(Math.random() * o.length)]); }
  const last = messages.slice(-5).map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text.slice(0, 350) }));
  if (last[0].role === 'assistant') last.shift();
  const system = mode === 'assist' ? SCENE.assist : `${SCENE[mode] || SCENE.talk} Answer in 1 or 2 short simple sentences and end with one easy question. ${LEVEL[level] || ''} No emoji, no lists.`;
  return queue(async () => { const t = (await ask([{ role: 'system', content: system }, ...last], mode === 'assist' ? 220 : 60, .5)).replace(/\p{Extended_Pictographic}/gu, '').trim(); if (!t) throw new Error('empty'); return t; });
}
const bare = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
/* is b a corrected form of a, and not an answer to it? */
export function related(a, b) { const A = new Set(bare(a).split(' ')), B = new Set(bare(b).split(' ')); const same = [...A].filter(x => B.has(x)).length; return same / (A.size + B.size - same) >= .45; }
export function correct(text) {
  if (/[\u0600-\u06ff]/.test(text) || text.split(/\s+/).length < 3 || text.length > 220) return Promise.resolve(null);
  return queue(async () => {
    const better = (await ask([...FIX, { role: 'user', content: text }], 70, 0)).split('\n')[0].trim();
    return better && bare(better) !== bare(text) && related(text, better) ? { said: text, better, why: 'تصحيح من مخ الموبايل، وممكن يغلط أحيانًا.' } : null;
  });
}
