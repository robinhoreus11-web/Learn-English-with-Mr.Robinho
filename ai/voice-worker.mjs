/* Natural voice on the phone itself: Kokoro-82M (Apache 2.0), the engine the diary page already uses. No daily limit, no server.
   in:  {type:'load'} | {type:'say', job, i, text, voice}
   out: {type:'progress', p} | {type:'init'} | {type:'ready'} | {type:'failed'} | {type:'clip', job, i, buf, ms, sec} | {type:'noclip', job, i} */
let engine, latest = 0, chain = Promise.resolve();
function load() {
  if (!engine) engine = import('../rb-diary-kokoro.mjs').then(({ KokoroTTS, env }) => {
    env.wasmPaths = new URL('../', import.meta.url).href;
    let told = false;
    return KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { device: 'wasm', dtype: 'q8', progress_callback: x => {
      if (!/\.onnx/.test(x.file || '')) return;
      if (x.status === 'progress') postMessage({ type: 'progress', p: Math.round(x.progress || 0) });
      if (x.status === 'done' && !told) { told = true; postMessage({ type: 'init' }); }
    } });
  }).catch(e => { engine = null; throw e; });
  return engine;
}
function wav(a, rate) {
  const buf = new ArrayBuffer(44 + a.length * 2), v = new DataView(buf), s = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
  s(0, 'RIFF'); v.setUint32(4, 36 + a.length * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, a.length * 2, true);
  for (let i = 0; i < a.length; i++) { const y = Math.max(-1, Math.min(1, a[i])); v.setInt16(44 + i * 2, y < 0 ? y * 32768 : y * 32767, true); }
  return buf;
}
self.onmessage = ({ data: d }) => {
  if (d.type === 'load') { load().then(() => postMessage({ type: 'ready' }), e => postMessage({ type: 'failed', why: String(e && e.message || e).slice(0, 200) })); return; }
  latest = Math.max(latest, d.job);
  chain = chain.then(async () => {
    await new Promise(r => setTimeout(r));            // let a newer request arrive first
    if (d.job < latest) return;
    const t = performance.now();
    try {
      const out = await (await load()).generate(d.text, { voice: d.voice, speed: 1 });
      if (!out || !out.audio || !out.audio.length) throw Error('empty');
      const rate = out.sampling_rate || 24000, buf = wav(out.audio, rate);
      postMessage({ type: 'clip', job: d.job, i: d.i, buf, ms: performance.now() - t, sec: out.audio.length / rate }, [buf]);
    } catch (e) { postMessage({ type: 'noclip', job: d.job, i: d.i }); }
  });
};
