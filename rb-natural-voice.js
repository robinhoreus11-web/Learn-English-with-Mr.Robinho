/* Natural voice made on the learner's own device, for sentences that have no recording. No server, no daily limit.
   Uses the Phonon engine of the /ai/ page (ai/phonon, model Phonon 31M by Gradium, Apache 2.0); downloaded once (about 70 MB), only when the learner asks for it. */
(() => {
  'use strict';
  const BASE = new URL('ai/phonon/index.js', document.currentScript.src).href;
  const VOICE_URL = 'https://huggingface.co/gradium/phonon-voices/resolve/0ee17205f254b5abc43b266c8a0f215565c352f7/voices/';
  const VOICE = { us: 'qIxlZ7Ei8KvWlyQH', gb: 'JOW0vchyswkQUMDS' };   // Preston, Spencer
  const FLAG = 'rb_natural_voice';                                     // 'starting' while the engine starts: still there on the next visit = it closed the page
  const get = () => { try { return localStorage.getItem(FLAG); } catch { return null; } }, put = v => { try { localStorage.setItem(FLAG, v); } catch {} };
  let engine = null, loading = null; const clips = new Map(), added = new Set();
  const crashed = get() === 'starting' || get() === 'crashed'; if (crashed) put('crashed');
  function load(onProgress) {
    if (engine) return Promise.resolve(); if (loading) return loading;
    return loading = import(BASE).then(({ PhononTTS }) => PhononTTS.load({ lang: 'en', threads: 1, device: crashed ? 'cpu' : 'auto',
      onProgress: ({ loaded, total }) => { if (total > 2e7) { onProgress && onProgress(Math.round(loaded / total * 100)); if (loaded >= total) put('starting'); } } }))
      .then(t => { engine = t; loading = null; put('ready'); }, e => { loading = null; put('failed'); throw e; });
  }
  function wav(pcm, sr) {
    const b = new ArrayBuffer(44 + pcm.length * 2), v = new DataView(b), w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 32767, true);
    return new Blob([b], { type: 'audio/wav' });
  }
  /* an object URL of the spoken text; rejects after 12 seconds so that the device voice can take over */
  async function clip(text, accent) {
    const voice = /gb/i.test(accent || '') ? VOICE.gb : VOICE.us, key = voice + '|' + text; if (clips.has(key)) return clips.get(key);
    const make = async () => {
      await load(); if (!added.has(voice)) { await engine.addVoice(voice, VOICE_URL + voice + '.safetensors'); added.add(voice); }
      const pcm = await engine.synth(text, { voice }); if (!pcm || !pcm.length) throw new Error('empty');
      const url = URL.createObjectURL(wav(pcm, engine.sampleRate)); clips.set(key, url);
      if (clips.size > 60) { const k = clips.keys().next().value; URL.revokeObjectURL(clips.get(k)); clips.delete(k); }
      return url;
    };
    let t; return Promise.race([make(), new Promise((_, no) => { t = setTimeout(() => no(new Error('slow')), 12000); })]).finally(() => clearTimeout(t));
  }
  window.RBVoice = { load, clip, get ready() { return !!engine; } };
})();
