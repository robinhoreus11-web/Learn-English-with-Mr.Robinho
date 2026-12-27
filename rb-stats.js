/* Mr. Robinho — private, free visit counter (Supabase, free plan).
   Sends only: a random number made on this device, the page, what was played (and whether it was heard for 8 seconds or more), whether the visitor really touched the page,
   the interface language, the device type (phone / tablet / computer) and where the visit came from.
   No names, e-mails or anything typed, and no address is stored. The owner's own device is never counted.
   Link checkers (Facebook, Google) and pages opened only in the background are kept out of the numbers: a page is sent
   only once it is on screen, and the server marks automatic visits (src/db/migration-15-real-visitors.sql). */
(() => {
  'use strict';
  if (window.rbStats) return;
  const API = 'https://pjwtwuuvilqkybgzzvod.supabase.co/rest/v1/rpc/';
  const KEY = 'sb_publishable_Z8U9SBJiEk29cdy_eFI6Ww_VLPt8E2R';   // public key: safe to publish (tables are locked)
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const testing = get('rb_stats_test') === '1';
  const onSite = /(^|\.)github\.io$/.test(location.hostname);
  const owner = () => get('rb_admin') === '1' || get('skipgc') === 't';
  const off = () => owner() || (!testing && (!onSite || navigator.webdriver));

  const base = (() => { try { return new URL('.', document.currentScript.src).pathname; } catch { return '/'; } })();
  const raw = () => {
    let p = location.pathname;
    p = p.startsWith(base) ? p.slice(base.length) : p.replace(/^\//, '');
    return '/' + p.replace(/index\.html$/, '').replace(/\.html$/, '');
  };
  const phrases = () => /^\/say(\/|$)/.test(raw());   // the 1,248 expression pages are one section; each page is an item
  const page = () => (phrases() ? '/say/' : raw());
  const spa = () => /^\/(beta)?$/.test(page());
  const route = () => {
    let h = '';
    try { h = decodeURIComponent(location.hash.slice(1)); } catch {}
    return /[=&]|token/i.test(h) ? '' : h.split('?')[0];   // never send sign-in links or tokens
  };
  const seg = () => route().split('/')[0];
  const pathKey = () => page() + (seg() ? '#' + seg() : '');
  const books = () => /^\/learn-through-books\/?$/.test(page());
  const routeItem = () => {
    if (phrases()) { const n = raw().slice(5); return /^[\w-]{1,120}$/.test(n) ? 'say/' + n : null; }
    if (books()) { const b = new URLSearchParams(location.search).get('book'); return 'learn-through-books/' + (b && /^[\w-]{1,60}$/.test(b) ? b : 'harbor'); }
    if (/^\/learn-through-books\//.test(page())) return null;
    const r = route().split('/').filter(Boolean);
    if (r.length > 1) return r.slice(0, 2).join('/');
    const book = spa() ? null : new URLSearchParams(location.search).get('book');   // novels: ?book=…
    if (book && /^[\w-]{1,60}$/.test(book)) { const p = page().replace(/^\//, ''); return p + (p.endsWith('/') ? '' : '/') + book; }
    return null;
  };

  const uuid = () => {
    if (crypto.randomUUID) return crypto.randomUUID();
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  };
  let vid = get('rb_vid');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(vid || '')) { vid = uuid(); put('rb_vid', vid); }

  const lang = () => {
    let l = '';
    try { l = JSON.parse(get('rb_lang') || '""'); } catch {}
    if (spa() || !l) l = document.documentElement.lang || l;
    l = String(l || '').slice(0, 2);
    return ['ar', 'en', 'bn', 'hi'].includes(l) ? l : null;
  };
  const device = (() => {
    try {
      const small = Math.min(screen.width, screen.height);
      return matchMedia('(pointer:coarse)').matches ? (small >= 600 ? 't' : 'm') : 'd';
    } catch { return null; }
  })();
  const zone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch { return null; } })();
  let landing = (() => {
    const q = new URLSearchParams(location.search);
    const r = q.get('ref') || q.get('utm_source');
    if (r) return r.toLowerCase().slice(0, 40);
    if (q.has('fbclid')) return 'facebook';
    let h = '';
    try { h = document.referrer ? new URL(document.referrer).hostname : ''; } catch {}
    if (!h) return 'direct';
    if (h === location.hostname) return null;   // moving inside the site
    const known = [[/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/, 'facebook'], [/(^|\.)instagram\.com$/, 'instagram'],
      [/(^|\.)google\./, 'google'], [/(^|\.)bing\.com$/, 'bing'], [/(^|\.)(t\.co|twitter\.com|x\.com)$/, 'x'],
      [/whatsapp/, 'whatsapp'], [/(^|\.)(t\.me|telegram\.org)$/, 'telegram'], [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
      [/(^|\.)tiktok\.com$/, 'tiktok'], [/(^|\.)claude\.ai$/, 'claude']];
    for (const [re, name] of known) if (re.test(h)) return name;
    return h.replace(/^www\./, '').slice(0, 40);
  })();

  let fails = 0;
  const send = (fn, body) => {
    if (off() || fails >= 3) return Promise.resolve();
    return fetch(API + fn, { method: 'POST', keepalive: true, headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then((r) => { fails = r.ok ? 0 : fails + 1; })
      .catch(() => { fails++; });
  };
  const titleNow = () => {
    const el = document.querySelector('#book-title, #track-title, .cover-copy h2') || document.querySelector('#main h1, main h1, h1');
    const t = (el?.textContent || document.title || '').replace(/\s+/g, ' ').trim();
    return t.slice(0, 160) || null;
  };

  /* page views: once per page or story, a moment after it opens (skips quick redirects) */
  let shown = 0, lastView = '', viewTimer = 0, waiting = false;
  const view = (_, tries = 0) => {
    clearTimeout(viewTimer);
    viewTimer = setTimeout(() => {
      // opened in the background (Facebook prepares pages nobody has tapped yet): count it when it is really seen
      if (document.hidden) { waiting = true; return; }
      waiting = false;
      // a story opened directly on a slow phone: give its title a few seconds to appear
      if (tries < 4 && routeItem() && document.readyState !== 'complete' && !document.querySelector('#main h1, main h1, h1')) { view(_, tries + 1); return; }
      const key = pathKey() + '|' + (routeItem() || '');
      if (key === lastView) return;
      lastView = key; lastPing = Date.now(); pings = 0;
      const sent = send('site_track', { p_vid: vid, p_kind: 'view', p_path: pathKey(), p_item: routeItem(),
        p_title: routeItem() ? titleNow() : null, p_lang: lang(), p_device: device, p_ref: shown++ ? null : landing, p_tz: zone });
      sent.then(() => { saved = true; tellHuman(); });
    }, 1200);
  };

  /* a real person: the first touch, scroll, key or mouse movement on the page (what was touched is not sent) */
  let saved = false, human = false, told = false, mouse = null;
  const tellHuman = () => {
    if (!human || !saved || told) return;
    told = true;
    send('site_ping', { p_vid: vid, p_path: pathKey(), p_human: true });
  };
  const HUMAN = ['pointerdown', 'touchmove', 'wheel', 'keydown', 'mousemove'];
  const onHuman = (e) => {
    if (!e.isTrusted) return;
    if (e.type === 'mousemove') {   // a still mouse can send one event when a page opens
      if (!mouse) { mouse = [e.screenX, e.screenY]; return; }
      if (Math.abs(e.screenX - mouse[0]) + Math.abs(e.screenY - mouse[1]) < 6) return;
    }
    human = true;
    for (const k of HUMAN) removeEventListener(k, onHuman, true);
    tellHuman();
  };
  for (const k of HUMAN) addEventListener(k, onHuman, { capture: true, passive: true });
  addEventListener('hashchange', view);
  // start as soon as the page is readable, not after every picture and sound has loaded (slow phones were missed)
  if (document.readyState !== 'loading') view(); else document.addEventListener('DOMContentLoaded', () => view(), { once: true });

  /* "online now" and time on the site: a signal after about 25 seconds, then every minute while the page is open
     on screen, and one when the visitor switches away (best effort on closing; the server ignores signals closer than 20 seconds) */
  let lastPing = 0, pings = 0, visibleAt = document.hidden ? 0 : Date.now();
  const signal = () => { lastPing = Date.now(); pings++; send('site_ping', { p_vid: vid, p_path: pathKey() }); };
  const ping = () => {
    if (document.hidden || !shown || Date.now() - lastPing < (pings ? 55000 : 22000)) return;
    signal();
  };
  const leave = () => {
    if (visibleAt && shown && Date.now() - Math.max(visibleAt, lastPing) >= 21000) signal();
    visibleAt = 0;
  };
  setInterval(ping, 5000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) leave(); else { visibleAt = Date.now(); if (waiting) view(); ping(); }
  });
  addEventListener('pagehide', leave);

  /* listening: a sound or video that begins is a 'start'; heard long enough, it is a 'play' (an expression is short, so 2 seconds is enough there): 8 seconds or more of a story, episode, lesson or podcast counts as one listen (background music never counts) */
  const MUSIC = /carefree|rb-music-|ambience\//;
  const active = new Set(), watched = new WeakSet();
  const watch = (el) => {
    if (!el || watched.has(el)) return;
    watched.add(el);
    el.addEventListener('playing', () => { if (!MUSIC.test(el.currentSrc || el.src || '')) active.add(el); });
    for (const ev of ['pause', 'ended', 'emptied', 'error']) el.addEventListener(ev, () => active.delete(el));
  };
  try {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (...a) { try { watch(this); } catch {} return play.apply(this, a); };
  } catch {}
  document.addEventListener('playing', (e) => { if (e.target instanceof HTMLMediaElement) { watch(e.target); if (!MUSIC.test(e.target.currentSrc || '')) active.add(e.target); } }, true);
  try {
    const B = window.AudioBufferSourceNode;
    if (B) {
      const start = B.prototype.start;
      B.prototype.start = function (...a) {
        try { if (!this.loop) { active.add(this); this.addEventListener('ended', () => active.delete(this)); } } catch {}
        return start.apply(this, a);
      };
    }
  } catch {}
  // YouTube lessons play inside YouTube's own frame, which reports its state to this page
  let film = false;
  addEventListener('message', (e) => {
    if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
    try {
      const m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      const st = m && (m.event === 'onStateChange' ? m.info : m.info && m.info.playerState);
      if (typeof st === 'number') film = st === 1;
    } catch {}
  });
  const srcItem = () => {
    for (const el of active) {
      const s = el instanceof HTMLMediaElement ? (el.currentSrc || el.src || '') : '';
      if (!s || /^(data|blob):/.test(s)) continue;
      const name = decodeURIComponent(s.split(/[?#]/)[0].split('/').pop() || '').replace(/\.\w+$/, '');
      const slug = name.replace(/^audio-/, '').replace(/--.*$/, '').replace(/-\d+$/, '');
      const p = page().replace(/^\//, '');
      if (slug) return p + (p.endsWith('/') ? '' : '/') + slug;
    }
    return null;
  };
  const playItem = () => (phrases() ? (routeItem() || 'say') : spa() ? (routeItem() || seg() || 'home') : books() ? routeItem() : (srcItem() || page().replace(/^\//, '')));
  const heard = new Map(), counted = new Map(), started = new Map();
  setInterval(() => {
    if (film && !document.querySelector('iframe[src*="youtube"]')) film = false;   // the video page was left
    let on = film;
    for (const el of active) {
      if (el instanceof HTMLMediaElement) {
        if (!el.paused && !el.ended && !el.muted) on = true; else active.delete(el);
      } else if (el.context?.state === 'running') on = true;
    }
    try { if (!on && window.speechSynthesis?.speaking) on = true; } catch {}
    if (!on || off()) return;
    const item = playItem();
    if (Date.now() - (started.get(item) || 0) > 600000) {
      started.set(item, Date.now());
      send('site_track', { p_vid: vid, p_kind: 'start', p_path: pathKey(), p_item: item, p_title: titleNow(),
        p_lang: lang(), p_device: device, p_ref: null, p_tz: zone });
    }
    const s = (heard.get(item) || 0) + 1;
    heard.set(item, s);
    if (s >= (phrases() ? 2 : 8) && Date.now() - (counted.get(item) || 0) > 600000) {
      counted.set(item, Date.now()); heard.set(item, 0);
      send('site_track', { p_vid: vid, p_kind: 'play', p_path: pathKey(), p_item: item, p_title: titleNow(),
        p_lang: lang(), p_device: device, p_ref: null, p_tz: zone });
    }
  }, 1000);

  /* finished: a story read aloud to its last line, or a book's last page heard to the end */
  const done = (item, title) => {
    const it = item || routeItem();
    if (!it || Date.now() - (counted.get('done:' + it) || 0) < 600000) return;
    counted.set('done:' + it, Date.now());
    send('site_track', { p_vid: vid, p_kind: 'done', p_path: pathKey(), p_item: it, p_title: title || titleNow(),
      p_lang: lang(), p_device: device, p_ref: null, p_tz: zone });
  };
  if (books()) document.addEventListener('ended', (e) => {
    if (e.target && e.target.id === 'voice' && document.getElementById('next')?.disabled) done();
  }, true);

  window.rbStats = { off, vid: () => vid, view, done };
})();
