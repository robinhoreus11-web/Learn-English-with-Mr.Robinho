(() => {
  'use strict';
  const script = document.currentScript;
  const key = 'rb.home.carefree.enabled.v1';
  const audio = new Audio();
  audio.preload = 'none';
  const SRC = new URL('carefree-soft-quiet.mp3', script.src).href;
  audio.src = SRC;
  audio.loop = true;
  let enabled = true, pending = false, leaving = false, attempted = false, run = 0;
  let state = '';
  try { enabled = localStorage.getItem(key) !== 'off'; } catch {}
  const isHome = () => ['', '#home'].includes(location.hash);
  const toggle = () => document.querySelector('[data-rbhm-toggle]');
  function paint() {
    const b = toggle(), out = document.querySelector('[data-rbhm-status]');
    if (!b || !out) return;
    const playing = pending || !audio.paused;
    b.textContent = '♫ ' + (playing ? b.dataset.off : b.dataset.on);
    out.textContent = state ? b.dataset[state] : '';
  }
  function stop() {
    ++run;
    pending = false;
    audio.pause();
    paint();
  }
  // The file is 2.4 MB. A phone that paused it goes on downloading it, and the next page waits: so leaving the home page lets go of it.
  let place = 0;
  function letGo() {
    if (!audio.getAttribute('src') || (audio.networkState !== 2 && audio.readyState === 0)) return;   // nothing was asked for
    const b = audio.buffered;
    if (b.length && b.end(b.length - 1) > audio.duration - 1) return;                                  // all of it is here already
    place = audio.currentTime;
    audio.removeAttribute('src');
    audio.load();
  }
  function takeAgain() {
    if (audio.getAttribute('src')) return;
    const at = place; place = 0;
    audio.src = SRC;
    if (at) audio.addEventListener('loadedmetadata', () => { try { audio.currentTime = at; } catch {} }, { once: true });
  }
  async function start() {
    if (!enabled || leaving || !isHome() || !toggle() || document.hidden || pending || !audio.paused) return;
    attempted = pending = true;
    state = '';
    const current = ++run;
    paint();
    takeAgain();
    try { await audio.play(); }
    catch (e) {
      if (current !== run) return;
      state = e.name === 'NotAllowedError' ? 'tap' : 'error';
      if (state === 'tap') attempted = false;
    } finally {
      if (current === run) { pending = false; paint(); }
    }
  }
  const editable = 'a,button,input,select,textarea,summary,label,[contenteditable="true"],[role="button"]';
  function gesture(e) {
    if (e.isTrusted && !e.defaultPrevented && !attempted && !e.target.closest?.(editable) &&
        (e.type !== 'keydown' || e.key === 'Enter' || e.key === ' ')) void start();
  }
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented) return;
    if (e.target.closest?.('[data-rbhm-toggle]')) {
      enabled = !(pending || !audio.paused);
      try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
      if (enabled) void start();
      else { state = ''; stop(); }
      return;
    }
    const link = e.target.closest?.('a[href]');
    if (link && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && isHome()) {
      const u = new URL(link.href, location.href);
      if (u.origin !== location.origin || u.pathname !== location.pathname || !['', '#home'].includes(u.hash)) {
        leaving = true;
        stop();
        letGo();
      }
    }
    gesture(e);
  });
  document.addEventListener('touchend', gesture, { passive: true });
  document.addEventListener('keydown', gesture);
  window.addEventListener('hashchange', () => {
    leaving = false;
    attempted = false;
    if (!isHome()) { state = ''; stop(); letGo(); }
    else void start();
  });
  window.addEventListener('pagehide', () => { leaving = true; stop(); });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) { leaving = false; attempted = false; void start(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (attempted) void start();
  });
  audio.addEventListener('playing', paint);
  audio.addEventListener('pause', paint);
  const main = document.getElementById('main');
  if (main) new MutationObserver(() => {
    if (toggle()) { paint(); if (!attempted && !state) void start(); }
  }).observe(main, {childList: true});
  paint();
  void start();
})();
