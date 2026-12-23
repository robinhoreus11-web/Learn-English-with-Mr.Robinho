/* The one door to the microphone, for every page of the site.

   iPhone: our pages put Safari's sound in "playback" mode, so that the voices are heard with the silent switch on. In that mode Safari
   refuses the microphone (InvalidStateError), and it keeps the mode when the learner goes on to another of our pages, although "type"
   reads "auto" there. So a recorder worked when its page was opened directly and failed when it was opened from the home page.
   Here every request for the microphone first switches to "play-and-record", keeps that while somebody records, whatever a voice player
   asks for in between, and then gives the old mode back. A phone that opens the microphone without sound, or cannot open it the first
   time, is asked once more. Computers and Android have no such mode, so nothing changes for them. */
(() => {
  'use strict';
  const media = navigator.mediaDevices;
  if (window.RBMic || !media || typeof media.getUserMedia !== 'function') return;
  const ask = media.getUserMedia.bind(media), session = navigator.audioSession || null, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let trail = [];
  const step = (s) => { trail.push(s); if (trail.length > 12) trail.shift(); };

  /* the sound mode */
  let slot = null; try { slot = session && Object.getOwnPropertyDescriptor(Object.getPrototypeOf(session), 'type'); } catch {}
  const read = () => { try { return slot && slot.get ? slot.get.call(session) : session ? session.type : ''; } catch { return ''; } };
  const put = (t) => { try { if (slot && slot.set) slot.set.call(session, t); else if (session) session.type = t; } catch {} };
  const uses = new Set(); let back = 'auto';
  const settle = () => { for (const u of [...uses]) if (u.tracks && u.tracks.every((t) => t.readyState === 'ended')) u.end(); };   // a track that ended without telling
  if (slot && slot.set) try {
    Object.defineProperty(session, 'type', { configurable: true, enumerable: true, get: read, set(t) { settle(); if (uses.size && t !== 'play-and-record') back = t; else put(t); } });
  } catch {}
  function hold() {
    settle();
    if (!uses.size) { const now = read(); back = !now || now === 'play-and-record' ? 'auto' : now; }
    const use = { tracks: null, end() { if (uses.delete(use) && !uses.size) put(back); } };
    uses.add(use); put('play-and-record');
    return use;
  }
  addEventListener('pagehide', () => { if (uses.size) put(back); });   // the next page may only want to play a voice
  addEventListener('pageshow', (e) => { if (e.persisted) settle(); });

  /* the request */
  const AGAIN = /^(InvalidStateError|AbortError|NotReadableError|TrackStartError|UnknownError)$/;
  const fresh = async (c) => { put('auto'); await sleep(400); put('play-and-record'); step('again'); return ask(c); };
  const deaf = (s) => new Promise((ok) => {   // open, but the phone gives no sound: another call or app holds it, or it woke up late
    const t = s.getAudioTracks()[0]; if (!t || !t.muted) return ok(false);
    const done = () => { clearTimeout(clock); t.removeEventListener('unmute', done); ok(t.muted); }, clock = setTimeout(done, 1200);
    t.addEventListener('unmute', done);
  });
  async function open(c) {
    trail = []; step(read() || 'none'); const use = hold();
    try {
      let s; try { s = await ask(c); } catch (e) { step(e && e.name || 'error'); if (!AGAIN.test(e && e.name || '')) throw e; s = await fresh(c); }   // the first request is made inside the tap
      if (await deaf(s)) { step('muted'); s.getTracks().forEach((t) => t.stop()); s = await fresh(c); if (await deaf(s)) step('muted'); }
      use.tracks = s.getTracks();
      for (const t of use.tracks) { const stop = t.stop.bind(t); t.stop = () => { stop(); settle(); }; t.addEventListener('ended', settle); }
      step('open'); return s;
    } catch (e) { step('failed ' + (e && e.name || '')); use.end(); throw e; }
  }
  media.getUserMedia = (c) => (c && c.audio ? open(c) : ask(c));
  window.RBMic = { trail: () => trail.join(' > '), mode: read };
})();
